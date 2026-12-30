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
  if (!o.nohair) s += E(320, 850, 26, 20, "#4a3020", 2.4);
  var hx = o.sw ? 22 * o.sw : 0, hair = "M320 846 C" + f(318 + hx) + " 700 " + f(322 - hx) + " 560 320 " + f(SF(320, o) + 6) + (o.nohair ? "" : " C320 " + f(SF(320, o) - 60) + " 338 " + f(SF(320, o) - 130) + " 372 " + f(SF(320, o) - 190));
  var ins = "", m = Math.round(70 * (o.seb || 0)); for (i = 0; i < m; i++) { var p = folIn(o, i); ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1], 9 + hash(i) * 7, i % 3 ? SEB : "#f7d978", false, 1.6); }
  if (o.pus) { var top = SF(320, o), lv = lerp(862, top - 10, o.pus); ins += '<rect x="100" y="' + f(lv) + '" width="440" height="700" fill="' + PUS + '" opacity=".95"/>'; for (i = 0; i < 46; i++) { p = folIn(o, i + 90); if (p[1] > lv) ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1] + 2 * Math.cos(t * 1.7 + i), 8 + hash(i) * 6, i % 2 ? "#fffbe6" : PUSD, false, 1.6); } }
  if (!o.nohair) ins += P_(hair, INK, 13) + P_(hair, "#4a3020", 9);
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
  if (bl > 0.5) return '<g transform="scale(' + d + ' 1)">' + s + fp("M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", "#efbf9f") + P_("M-40 7 C-20 20 24 16 44 -6", "#1c1210", 4.4) + fp("M-38 -45 C-16 -56 18 -60 54 -36 C22 -51 -8 -47 -36 -38 C-41 -38 -42 -43 -38 -45 Z", "#3b261b") + '</g>';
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
function bg2(wall, flo, y) { return paper() + bgC(wall) + R(-600, y, 1840, 1200, flo, 0) + '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, y, 1240, y, INK, 3); }
function pill(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; var w = text.length * sz * (/[ضصشس]/.test(text) ? 0.64 : 0.57) + 44; return G(x, y, k, R(-w / 2 + 4, -sz * 0.78 + 6, w, sz * 1.5, INK, 0, sz * 0.75) + R(-w / 2, -sz * 0.78, w, sz * 1.5, col, 3, sz * 0.75) + T(text, 0, sz * 0.36, sz, "#fff", 900)); }
// ══ رسومات المكياج: مكياج على وش الست رقم ٢ mkO()، العين الكبيرة bigE()، السرير bedTop()/sideS()، طبقة المكياج على الجلد mkL() ══
PJ = "#cc7c83"; PJD = "#a85c64"; MAUVE = "#c8303c";
var HOTM = "#d8382c", OKM = "#5f8a3a", MASC = "#17120f", FOUND = "#c98a5e", NAVY = "#2b3a5c";
var MDEFS = '<defs><radialGradient id="mSm"><stop offset="0" stop-color="#15100e" stop-opacity=".85"/><stop offset=".55" stop-color="#241a18" stop-opacity=".45"/><stop offset="1" stop-color="#241a18" stop-opacity="0"/></radialGradient><radialGradient id="mBl"><stop offset="0" stop-color="#e2476a" stop-opacity=".6"/><stop offset="1" stop-color="#e2476a" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mW" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#fbf4ec"/><stop offset="1" stop-color="#e2c9bd"/></radialGradient><radialGradient id="mIr"><stop offset="0" stop-color="#3a200f"/><stop offset=".45" stop-color="#8a5630"/><stop offset=".82" stop-color="#b57b45"/><stop offset="1" stop-color="#40230f"/></radialGradient>'
  + '<linearGradient id="mSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfb0"/><stop offset=".5" stop-color="#f2bf9c"/><stop offset="1" stop-color="#f6cfb0"/></linearGradient><radialGradient id="mRed"><stop offset="0" stop-color="#d8382c" stop-opacity=".7"/><stop offset="1" stop-color="#d8382c" stop-opacity="0"/></radialGradient></defs>';
// مكياج فوق وش headB: mk كمية، sm سيحان المسكرة، off = 0..1 العين الشمال اتمسحت
function mkO(t, o) {
  var a = o.mk || 0, sm = o.sm2 || 0, s = MDEFS, bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992;
  [-1, 1].forEach(function (d) {
    var A = a * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), S = sm * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), g = "", i;
    g += op(0.62 * A, fp(bl ? "M-42 6 C-30 -30 22 -38 50 -12 C30 12 -16 18 -42 6 Z" : "M-43 6 C-28 -20 10 -29 44 -12 L58 -26 C34 -44 -24 -40 -43 6 Z", "#84508f"));
    if (S > 0) { g += el(0, 27, 48, 19 + 6 * S, "mSm", S); [[-20, 60], [4, 96], [24, 74]].forEach(function (q, j) { var L = q[1] * S; g += op(0.75 * S, P_("M" + q[0] + " 18 q" + (3 - 4 * j) + " " + f(L * 0.5) + " " + (j - 2) * 2 + " " + f(L), "#1d1513", 5 - j)) + op(S, '<circle cx="' + (q[0] + (j - 2) * 2) + '" cy="' + f(18 + L) + '" r="' + f(4.6 - j * 0.6) + '" fill="#1d1513" opacity=".8"/>'); }); }
    if (A > 0) { var L = ""; for (i = 0; i < 8; i++) { var x = -30 + i * 10.4, yy = bl ? 8 + 5 * Math.sin((i + 0.6) / 8 * 3.1) - i * 1.4 : -4 - 13 * Math.sin((i + 0.8) / 8 * 2.8), dy = bl ? 17 : -17 - i * 0.9; L += "M" + f(x) + " " + f(yy) + " q" + f((i - 2.5) * 0.7) + " " + f(dy * 0.6) + " " + f((i - 2.5) * 2) + " " + f(dy); } g += op(A, P_(L, MASC, 3.4) + P_(bl ? "M-40 7 C-20 20 24 16 46 -7" : "M-42 8 C-30 -20 10 -30 44 -12 L58 -22", MASC, 5)); }
    s += '<g transform="translate(' + 70 * d + ' 0) scale(' + d + ' 1)">' + g + '</g>' + el(d * 88, 82, 50, 36, "mBl", 0.8 * a);
  });
  if (a) s += op(0.62 * a, fp("M-60 146 C-42 136 -24 126 -15 127 C-8 127 -5 131 0 131 C5 131 8 127 15 127 C24 126 42 136 60 146 C44 164 24 172 0 172 C-24 172 -44 164 -60 146 Z", "#b5122e")) + P_("M-58 146 C-36 147 -18 142 -14 145 C-6 147 -4 150 0 150 C4 150 6 147 14 145 C18 142 36 147 58 146", "#5e0f1c", 2);
  return s + (o.ex || "");
}
function HM(x, y, s, t, o, k) { return GB(x, y, s, lwk(BDEFS + '<g>' + headB(t, o) + mkO(t, o) + '</g>', k || 1)); }
function BM(x, y, s, t, o, k) { var h = bustB(t, o) + mkO(t, o); if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 '); if (o.pj) h = h.replace(/url\(#bBl\)/g, "#a9bfe0").replace(/#a85c64/g, "#7d97c0"); if (o.hair) h = h.replace(/url\(#bHair\)/g, o.hair[0]).replace(/#8a5f42/g, o.hair[1]).replace(/#3b261b/g, o.hair[2]); if (o.top) h = h.replace(/url\(#bBl\)/g, o.top[0]).replace(/#a85c64/g, o.top[1]); return GB(x, y, s, lwk(h, k || 1)); }

// ── السرير من فوق ──
function bedTop(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 5, dy = o.dy || 0, s = bgC("#c9d0e4"), i;
  s += R(-600, -600, 1840, 760, "#7d5a42", 0) + '<rect x="-600" y="-600" width="1840" height="760" fill="url(#hatch)" opacity=".5"/>' + line(-600, 160, 1240, 160, INK, 4) + R(-60, 136, 760, 26, "#96704f", 3, 8);
  s += P_("M20 700 q60 40 40 120 M610 690 q-50 60 -30 130", "#a9b2cc", 4);
  s += shape("M-20 760 C-60 560 -50 300 10 230 C180 190 460 190 630 230 C690 300 700 560 660 760 C460 800 180 800 -20 760 Z", "#f7f2e6", true, 3.6) + P_("M34 300 q40 60 20 150 M606 300 q-40 60 -20 150 M60 700 q40 -40 90 -40", "#d3c9b0", 4);
  s += BM(320, 470 + dy, 0.98, t, o, 1) + (o.over || "");
  s += shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V1500 H-80 Z", TEAL, true, 3.6) + shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V" + f(912 + br) + " C540 " + f(868 - br) + " 100 " + f(868 - br) + " -80 " + f(912 + br) + " Z", "#dcebe7", false, 3);
  return s;
}
// ── نايمة على جنبها من مستوى المخدة. lift رفعت راسها 0..1، st بقعة المخدة ──
function sideS(t, o) {
  var L = o.lift || 0, s = bgC(o.day ? "#f3dfc0" : NAVY), i, br = 5 * Math.sin(t * 1.6);
  if (!o.day) for (i = 0; i < 9; i++) s += op(0.4 + 0.5 * Math.abs(Math.sin(t * 1.4 + i * 2)), dot(40 + hash(i) * 560, 170 + hash(i + 20) * 130, 3, "#fff8d8"));
  s += o.day ? sunS(530, 230, 50, t) : moon(530, 230, 42);
  s += R(-600, 830, 1840, 900, "#dfe3ee", 3.4) + R(-600, 930, 1840, 800, "#7d5a42", 3) + '<rect x="-600" y="930" width="1840" height="800" fill="url(#hatch)" opacity=".5"/>';
  var dent = 34 * (1 - L);
  s += shape("M-20 850 C-60 780 -40 690 60 " + f(672) + " C150 " + f(660 + dent) + " 360 " + f(660 + dent) + " 470 680 C560 700 580 790 540 850 Z", "#f7f2e6", true, 3.6) + P_("M10 780 q60 20 90 -10 M500 780 q-40 20 -80 0", "#d3c9b0", 4);
  if (o.st > 0) s += op(o.st, '<ellipse cx="260" cy="730" rx="150" ry="46" fill="' + FOUND + '" opacity=".6"/><ellipse cx="230" cy="726" rx="80" ry="26" fill="#d9486a" opacity=".45"/>' + el(150, 726, 62, 26, "mSm", 1) + P_("M112 708 l-10 -16 M132 702 l-6 -18 M152 700 l0 -18 M172 702 l8 -16", MASC, 5) + '<ellipse cx="350" cy="742" rx="34" ry="15" fill="#b5122e" opacity=".75"/>');
  s += '<g transform="translate(' + f(250 - 10 * L) + ' ' + f(545 - 170 * L + br * 0.3) + ') rotate(' + f(-82 + 26 * L) + ')">' + BM(0, 0, 0.95, t, o, 1) + '</g>';
  s += shape("M" + f(500) + " " + f(560 - 40 * L + br) + " C560 " + f(420 + br) + " 680 400 800 420 V1000 H480 C470 900 470 700 500 " + f(560 - 40 * L + br) + " Z", TEAL, true, 3.6) + P_("M" + f(503) + " " + f(560 - 40 * L + br) + " C478 700 474 860 488 990", "#dcebe7", 20);
  return s;
}

// ══ العين الكبيرة. o: c قفلة، gx/gy، mk مسكرة على الرموش، sm سيحان، red احمرار، scr خربشة، gl غدد، oil زيت طالع، plug سدد، cyst كيس، dry جفاف، ev قلب الجفن، lumps كام كتلة، scar ندوب ══
function bz(P, k) { var a = 1 - k, q = [0, 1].map(function (j) { return a * a * a * P[0][j] + 3 * a * a * k * P[1][j] + 3 * a * k * k * P[2][j] + k * k * k * P[3][j]; }), d = [0, 1].map(function (j) { return 3 * a * a * (P[1][j] - P[0][j]) + 6 * a * k * (P[2][j] - P[1][j]) + 3 * k * k * (P[3][j] - P[2][j]); }), n = Math.hypot(d[0], d[1]) || 1; return [q[0], q[1], d[1] / n, -d[0] / n]; }
var ELO = [[-230, 30], [-90, 128], [150, 100], [240, -30]];
function EUP(c) { return [[-230, 30], [lerp(-150, -90, c), lerp(-120, 128, c)], [lerp(60, 150, c), lerp(-165, 100, c)], [240, -30]]; }
var LMP = [[0.24, 58, 17], [0.36, 84, 23], [0.47, 50, 19], [0.55, 96, 26], [0.64, 58, 21], [0.75, 82, 18], [0.42, 118, 15], [0.83, 50, 14]];
function LP(i) { var q = bz(EUP(0), LMP[i][0]); return [q[0] + q[2] * LMP[i][1], q[1] + q[3] * LMP[i][1]]; }
function lump(x, y, r, i) { var P = []; for (var j = 0; j < 8; j++) { var a = j / 8 * 6.283, q = r * (0.8 + 0.36 * hash(i * 9 + j)); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.82]); } return shape(closed(P), "#1b1512", false, 2.4) + P_("M" + f(x - r * 0.4) + " " + f(y - r * 0.35) + " q" + f(r * 0.3) + " " + f(-r * 0.2) + " " + f(r * 0.6) + " 0", "#7b6d66", 3); }
function gland(x, y, nx, ny, len, k, o, i, t) {
  var g = "", n = 7, pl = o.plug || 0, w = 1 + 0.12 * pl, q = [x + nx * len * k, y + ny * len * k];
  for (var j = 1; j <= n; j++) { var p = j / n * 0.95; if (p > k) break; [-1, 1].forEach(function (d) { g += '<circle cx="' + f(x + nx * len * p + d * -ny * 7.5) + '" cy="' + f(y + ny * len * p + d * nx * 7.5) + '" r="' + f(7.4 * w) + '" fill="' + (pl ? mix("#f6d76c", "#e9a23a", pl) : "#f6d76c") + '" stroke="#a87a1e" stroke-width="1.8"/>'; }); }
  return g + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#a87a1e", 7) + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#ffeeb0", 4);
}
function bigE(x, y, s, t, o) {
  o = o || {}; var c = o.c || 0, U = EUP(c), up = "M" + U[0] + " C" + U[1] + " " + U[2] + " " + U[3], D = up + " C" + ELO[2] + " " + ELO[1] + " " + ELO[0] + " Z", g = "", i, q, ev = o.ev || 0, red = o.red || 0;
  // جفن وتجاويف
  g += el(0, -110, 330, 130, "bShade", 0.55) + el(-10, 130, 300, 80, "bShade", 0.35) + (red ? el(0, 0, 340, 210, "mRed", 0.55 * red) : "");
  if (o.mk) g += op(0.5 * o.mk * (1 - ev), fp("M-236 26 C-170 -200 100 -260 262 -60 L240 -30 C60 -165 -150 -120 -230 30 Z", "#84508f"));
  g += P_("M-215 -30 C-150 -205 90 -250 258 -80", "#a7654a", 5) + P_("M-190 92 C-90 178 110 168 210 70", "#c98d6b", 4) + fp("M-250 -250 C-130 -360 110 -390 300 -240 C120 -330 -100 -310 -236 -218 C-262 -214 -266 -238 -250 -250 Z", "#3b261b");
  if (o.sm) { g += el(0, 110, 230, 60 + 30 * o.sm, "mSm", o.sm); [[-120, 150], [-30, 230], [70, 190], [140, 120]].forEach(function (p, j) { g += op(0.8 * o.sm, P_("M" + p[0] + " " + (92 - Math.abs(j - 1.5) * 12) + " q" + (j * 6 - 10) + " " + f(p[1] * 0.5 * o.sm) + " " + (j * 3 - 4) + " " + f(p[1] * o.sm), "#1d1513", 11 - j)); }); }
  // الكورة
  var ix = 10 + (o.gx || 0) * 60, iy = -34 + (o.gy || 0) * 30, ins = '<rect x="-260" y="-200" width="540" height="360" fill="url(#mW)"/>';
  if (red) for (i = 0; i < 12; i++) { var sd = i % 2 ? 1 : -1, yy = -70 + (i >> 1) * 28; ins += op(red, P_("M" + sd * 250 + " " + yy + " q" + -sd * 40 + " " + f(20 * (hash(i) - 0.5)) + " " + -sd * 70 + " " + f(26 * (hash(i + 5) - 0.5)) + " q" + -sd * 20 + " " + f(16 * (hash(i + 3) - 0.5)) + " " + -sd * 46 + " " + f(30 * (hash(i + 8) - 0.5)), "#d5382f", 3.6)); }
  ins += circle(ix, iy, 104, "url(#mIr)", false, 4) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="74" fill="none" stroke="#d39a5c" stroke-width="30" stroke-dasharray="3 7" opacity=".55"/>' + circle(ix, iy, 42 + 3 * Math.sin(t * 1.2), "#0f0a08", false, 0) + dot(ix + 34, iy - 38, 20, "#fff") + dot(ix - 34, iy + 36, 9, "#fff");
  if (o.scr) { var S = ["M-52 -20 L18 -52 L58 -40", "M-40 14 L30 -8 L74 -14", "M-20 46 L34 26 L66 30"]; S.forEach(function (d, j) { ins += op(clamp(o.scr * 3 - j), '<g transform="translate(' + f(ix) + ' ' + f(iy) + ')">' + P_(d, "#fff", 11) + P_(d, HOTM, 6) + '</g>'); }); }
  if (o.scar) [[-44, -20, 26], [20, 30, 34], [44, -34, 20]].forEach(function (p, j) { ins += op(o.scar, '<ellipse cx="' + f(ix + p[0]) + '" cy="' + f(iy + p[1]) + '" rx="' + p[2] + '" ry="' + f(p[2] * 0.42) + '" fill="#f4f7f7" stroke="#9fb0b5" stroke-width="2.5" transform="rotate(' + (j * 40 - 30) + ' ' + f(ix + p[0]) + ' ' + f(iy + p[1]) + ')"/>' + P_("M" + f(ix + p[0] - p[2]) + " " + f(iy + p[1] + 6) + " l" + p[2] * 2 + " -12", "#fff", 5)); });
  if (o.tear) { ins += op(0.5 * o.tear, '<rect x="-260" y="-200" width="540" height="360" fill="#a9e0f2" opacity=".5"/>') + op(o.tear, P_("M-150 " + f(-40 + 6 * Math.sin(t * 2)) + " C-90 -90 -60 -96 -20 -106 M" + f(150 + 6 * Math.sin(t * 2)) + " 30 C170 10 184 -4 196 -24", "#fff", 10)); }
  if (o.dry) ins += op(0.75 * o.dry, P_("M-190 20 l40 -26 l18 24 l34 -30 M-150 -6 l-6 -34 M150 40 l22 -34 l28 10 M172 6 l-10 -34 M-60 82 l20 -30 l30 8", "#a8564a", 4));
  ins += fp("M-260 -220 H280 V-40 " + "C60 -122 -110 -92 -232 44 Z", "#6b3b28", 0.16) + E(-218, 30, 20, 16, "#e79a8c", 0) + (o.ins || "");
  g += c > 0.97 ? "" : clipD(D, ins) + '<path d="' + D + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  if (c > 0) g += clipD("M" + EUP(0)[0] + " C" + EUP(0)[1] + " " + EUP(0)[2] + " " + EUP(0)[3] + " L" + U[3] + " C" + U[2] + " " + U[1] + " " + U[0] + " Z", '<rect x="-260" y="-200" width="540" height="360" fill="' + (o.mk ? mix("#efbf9f", "#a8789c", 0.6 * o.mk) : "#efbf9f") + '"/>') + '<path d="' + up + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  // قلب الجفن: بطانة وردية
  var H = 150 * ev, A = [], B = []; for (i = 0; i <= 20; i++) { q = bz(U, i / 20); var h = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * i / 20)), 0.6); A.push([q[0], q[1]]); B.unshift([q[0] + q[2] * h, q[1] + q[3] * h]); }
  if (ev > 0.02) { var Pd = smooth(A) + " L" + smooth(B).slice(1) + " Z"; g += shape(Pd, "#e9898a", false, 4) + clipD(Pd, [0.2, 0.32, 0.44, 0.56, 0.68, 0.8].map(function (k, j) { var p = bz(U, k); return P_("M" + f(p[0]) + " " + f(p[1]) + " q" + (j % 2 ? 14 : -12) + " -50 " + (j % 2 ? -8 : 10) + " -150", "#c2494c", 4); }).join("") + P_(smooth(A.map(function (p) { return [p[0], p[1] - 14]; })), "#f7b9b4", 9));
    for (i = 0; i < Math.min(LMP.length, o.lumps == null ? 8 : o.lumps); i++) { q = LP(i); g += op((ev - 0.6) * 4, '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1] + 4) + '" rx="' + LMP[i][2] * 1.6 + '" ry="' + LMP[i][2] * 1.25 + '" fill="#b8302a" opacity=".45"/>' + lump(q[0], q[1], LMP[i][2], i)); }
    if (o.scar) g += op(o.scar, LMP.slice(0, 6).map(function (m, j) { var p = LP(j); return P_("M" + f(p[0] - 18) + " " + f(p[1] + 4) + " q18 -14 36 0 M" + f(p[0] - 4) + " " + f(p[1] - 14) + " l6 24", "#fde6e2", 6); }).join("")); }
  // الغدد
  if (o.gl) { [0, 1].forEach(function (lo) { var n = lo ? 13 : 15; for (var j = 0; j < n; j++) { var k = (j + 0.9) / (n + 0.8), p = lo ? bz(ELO, k) : bz(U, k), kk = clamp(o.gl * 2 - k), nx = p[2] * (lo ? -1 : 1), ny = p[3] * (lo ? -1 : 1), len = (lo ? 74 : 122) * (0.55 + 0.45 * Math.sin(Math.PI * k)); if (kk <= 0) continue; g += gland(p[0] + nx * 9, p[1] + ny * 9, nx, ny, len, kk, o, j, t);
      if (o.oil) { var w = wrap(t * 0.55 + hash(j + lo * 30), 0, 1); g += op(o.oil * Math.sin(w * 3.14), circle(p[0] + nx * lerp(30, -26, w), p[1] + ny * lerp(30, -26, w), 7, "#ffd23f", false, 1.8)); }
      if (o.plug > 0) g += op(clamp(o.plug * 2 - k), lump(p[0] + nx * 4, p[1] + ny * 4, 10, j)); } }); }
  // الرموش بالمسكرة
  for (i = 0; i < 19; i++) { var k = (i + 0.8) / 19.6, p = bz(U, k), h2 = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * k)), 0.6), bx = p[0] + p[2] * h2, by = p[1] + p[3] * h2, dn = clamp(c * 1.4 - 0.2), dx = lerp(p[2] + (k - 0.42) * 0.7, (k - 0.45) * 0.7, dn), dy = lerp(p[3], 1, dn), L = (o.gl ? 0.45 : 1) * (66 + 34 * k) * (1 + 0.1 * Math.sin(i * 2.4)) * (1 - 0.25 * ev), ex = bx + dx * L, ey = by + dy * L, m = o.mk || 0; if (o.gl) { dy = lerp(dy, -dy * 0.5, 0); }
    var pd = "M" + f(bx) + " " + f(by) + " Q" + f(bx + dx * L * 0.65 - 8 * (0.5 - k)) + " " + f(by + dy * L * 0.45) + " " + f(ex) + " " + f(ey); if (!(o.gl)) g += P_(pd, MASC, 5 + 5 * m); if (m && !o.gl) { if (i % 2) g += circle(lerp(bx, ex, 0.62), lerp(by, ey, 0.58), 6.5 * m, MASC, false, 0); if (i % 3 === 0) g += circle(ex, ey, 6 * m, MASC, false, 0); } }
  if (o.gl) g += P_(up, "#8a5136", 7);
  if (c < 0.6 && !o.gl) for (i = 0; i < 13; i++) { p = bz(ELO, (i + 1) / 14); g += P_("M" + f(p[0]) + " " + f(p[1]) + " q" + f((i - 6) * 0.6) + " 14 " + f((i - 6) * 2.4) + " 28", MASC, 3 + 3 * (o.mk || 0)); }
  if (o.cyst) { q = [70, -178]; var r = 58 * o.cyst * (1 + 0.03 * Math.sin(t * 5)); g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(r * 1.7) + '" fill="url(#mRed)"/>' + circle(q[0], q[1], r, "#ef9a86", false, 4) + E(q[0] - r * 0.1, q[1] - r * 0.05, r * 0.62, r * 0.55, "#f7e29a", 2.6) + E(q[0] - r * 0.35, q[1] - r * 0.45, r * 0.24, r * 0.13, "#fff", 0); }
  return G(x, y, s, g + (o.ex || ""));
}
function skinBg() { return BDEFS + MDEFS + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#mSk)"/>'; }
function crumb(x, y, r, a, i) { return G(x, y, 1, shape("M" + f(-r) + " " + f(-r * 0.3) + " L" + f(-r * 0.2) + " " + f(-r * (0.8 + 0.3 * hash(i))) + " L" + f(r) + " " + f(-r * 0.2) + " L" + f(r * 0.5) + " " + f(r * 0.8) + " L" + f(-r * 0.6) + " " + f(r * 0.6) + " Z", MASC, false, 1.4), a); }

// ══ طبقة المكياج فوق قطاع الجلد sec() ══
function sky(o, col, k) { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - 2]); return '<path d="' + poly(a) + ' V-600 H-300 Z" fill="' + col + '" opacity="' + f(k) + '"/>'; }
function mkL(t, o, k, h, dirt) { if (k <= 0) return ""; h = (h || 34) * k; var s = sfBand(o, -h, 3, FOUND, true), i; for (i = 0; i < 46; i++) { var x = -40 + hash(i + 60) * 720, y = SF(x, o) - h * (0.2 + 0.6 * hash(i + 12)) + 2 * Math.sin(t * 2 + i); if (hash(i + 5) > (dirt || 0)) continue; s += i % 3 === 0 ? circle(x, y, 7, SEB, false, 1.6) : i % 3 === 1 ? circle(x, y, 6.5, "#8fcbe6", false, 1.6) : crumb(x, y, 7, i * 50, i).replace(MASC, "#6d5a48"); } return s + P_(poly((function () { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - h + 7]); return a; })()), "#f0bd94", 4, ' opacity=".8"'); }
// ماسكرا: عصاية وعلبة. الطرف (0,0) لفوق
function wand(x, y, s, rot) { var g = line(0, 40, 0, 190, INK, 11) + line(0, 40, 0, 190, "#8d8d95", 5) + shape("M-9 0 C-14 30 -14 70 -9 104 H9 C14 70 14 30 9 0 Z", MASC, false, 2); for (var i = 0; i < 12; i++) g += P_("M-19 " + (8 + i * 8.6) + " L19 " + (3 + i * 8.6), MASC, 4); return G(x, y, s, g + R(-21, 186, 42, 190, "#d14d72", 3.4, 8) + R(-21, 196, 42, 14, "#e9c15a", 2.4) + P_("M-10 226 V350", "#f0a3b8", 6), rot); }
function tubeM(x, y, s, rot, see, n, t) { var g = R(-38, -140, 76, 300, see ? "#f6e3ea" : "#d14d72", 4, 12) + R(-24, -176, 48, 40, "#e9c15a", 3.4, 4); if (see) { g += R(-28, -110, 56, 260, MASC, 0, 9).replace("/>", ' opacity=".82"/>'); for (var i = 0; i < n; i++) g += rod(-16 + hash(i) * 32 + 3 * Math.sin(t * 4 + i), -96 + hash(i + 40) * 230 + 4 * Math.cos(t * 3 + i), 0.95, hash(i + 9) * 360 + 20 * Math.sin(t * 5 + i)); } else g += P_("M-20 -110 V130", "#f0a3b8", 8) + '<g transform="rotate(90)">' + T("MASCARA", 14, 9, 34, "#fff", 900) + '</g>'; return G(x, y, s, g, rot); }
function padH(x, y, s, rot, m, dirty) { return pointH(x, y + 6, s, rot, m) + E(x, y, 62 * s, 50 * s, "#fdfcf8", 3.6) + E(x, y, 50 * s, 39 * s, "none", 2).replace("/>", ' stroke-dasharray="5 6"/>') + (dirty ? op(dirty, el(x, y, 44 * s, 30 * s, "mSm", 1) + E(x + 14 * s, y + 10 * s, 20 * s, 10 * s, "#84508f", 0, ' opacity=".5"')) : ""); }
function stopW(x, y, s, k, txt) { var a = 6.283 * clamp(k); return G(x, y, s, R(-14, -108, 28, 26, "#aab2b8", 3, 4) + circle(0, 0, 84, "#f8f2e4", false, 5) + (a > 0.02 ? '<path d="M0 0 L0 -70 A70 70 0 ' + (a > 3.1416 ? 1 : 0) + ' 1 ' + f(70 * Math.sin(Math.min(a, 6.27))) + ' ' + f(-70 * Math.cos(Math.min(a, 6.27))) + ' Z" fill="#8fc0dd"/>' : "") + T(txt, 0, 24, 66, INK, 900)); }
function dot(x, y, r, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"/>'; }
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
// ══ رسومات فيديو الدش المهبلي: القطاع المشترك orgS()، البكتيريا rg()/bd()، العبوة dou()، مقياس الحموضة phBar() ══
var GRN = "#7fae4e", GRND = "#4f7a2c", PUR = "#8f62ab", ACID = "#f3d048", WALLV = "#e58f92", LUM = "#fbe1dc", TIS = "#f6d9c6", WTR = "#7cc4e4", CY = 740;
// بكتيريا نافعة: عصاية خضرا بوش مبسوط. o.sad، o.sh درع
function rg(x, y, s, rot, o) {
  o = o || {}; var g = R(-34, -14, 68, 28, o.col || GRN, 3, 14) + P_("M-22 -7 H12", "#d9efb9", 4.5);
  g += circle(10, -1, 2.8, INK, false, 0) + circle(23, -1, 2.8, INK, false, 0) + P_(o.sad ? "M11 9 q6 -6 12 0" : "M11 5 q6 6 12 0", INK, 2.4);
  return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + g + '</g>');
}
// بكتيريا ضارة: كورة بنفسجي بشوك
function bd(x, y, s, t, o) {
  o = o || {}; var g = "", i; for (i = 0; i < 9; i++) { var a = i * 0.698 + t * 0.4, r = 31 + 3 * Math.sin(t * 6 + i * 2); g += line(Math.cos(a) * 18, Math.sin(a) * 18, Math.cos(a) * r, Math.sin(a) * r, INK, 3.4) + dot(Math.cos(a) * r, Math.sin(a) * r, 3.4, INK); }
  g += circle(0, 0, 22, o.col || PUR, false, 3) + P_("M-13 -10 L-4 -5 M13 -10 L4 -5", INK, 3) + dot(-7, -1, 3.2, "#fff") + dot(7, -1, 3.2, "#fff") + dot(-7, -1, 1.6, INK) + dot(7, -1, 1.6, INK) + P_(o.sad ? "M-7 12 q7 -7 14 0" : "M-8 8 q8 7 16 0", INK, 2.6);
  return GB(x, y, s, g);
}
function hw(y) { return lerp(76, 48, ease(clamp((y - 830) / 130))) + 4.5 * Math.sin(y / 30 * 6.283); }
var LUMD = (function () { var a = [[276, 505]], b = [], y; for (y = 560; y <= 965; y += 6) { a.push([320 - hw(y), y]); b.unshift([320 + hw(y), y]); } b.push([364, 505]); return "M" + a.concat(b).map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z"; })();
var HIPS = "M112 60 C104 260 62 450 46 640 C36 780 60 1000 92 1400 L318 1400 L319 1010 L321 1010 L322 1400 L548 1400 C580 1000 604 780 594 640 C578 450 536 260 528 60 Z";
// القطاع: رحم وأنابيب ومبايض ومهبل بجدار متعرج. o.acid درجة الحمض 0..1، o.inf التهاب طالع 0..1، o.red احمرار الجدار، o.in رسم جوه القناة، o.body
function orgS(t, o) {
  o = o || {}; var s = "", UT = "#dd8f88", inf = o.inf || 0;
  s += '<defs><linearGradient id="oW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9696f"/><stop offset=".22" stop-color="#ea9da0"/><stop offset=".78" stop-color="#ea9da0"/><stop offset="1" stop-color="#c9696f"/></linearGradient><radialGradient id="oU" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#f0b0a6"/><stop offset=".6" stop-color="#dd8f88"/><stop offset="1" stop-color="#b9625f"/></radialGradient><radialGradient id="oR"><stop offset="0" stop-color="#e02a1e" stop-opacity=".85"/><stop offset="1" stop-color="#e02a1e" stop-opacity="0"/></radialGradient></defs>';
  s += o.body ? fs(HIPS, TIS, 4) + fp(HIPS, "url(#hatch)", 0.2) : bgC(TIS) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".16"/>';
  var side = P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", INK, 30) + P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", UT, 24) + P_("M396 288 C440 232 520 236 538 300 C546 334 530 356 516 366", "#a84a4c", 6) + P_("M516 362 l-22 12 M516 362 l-8 24 M518 362 l12 22", INK, 11) + P_("M516 362 l-22 12 M516 362 l-8 24 M518 362 l12 22", UT, 6) + E(474, 404, 34, 23, "#f3d3a6", 3) + dot(464, 400, 6, "#d9a968") + dot(482, 408, 7, "#d9a968");
  s += side + flip(320, side);
  s += fs("M262 470 C222 500 204 560 206 640 C206 760 212 870 236 965 L404 965 C428 870 434 760 434 640 C436 560 418 500 378 470 Z", "url(#oW)", 3.4);
  if (o.red) s += op(o.red, fp("M262 470 C222 500 204 560 206 640 C206 760 212 870 236 965 L404 965 C428 870 434 760 434 640 C436 560 418 500 378 470 Z", "#d8261c", 0.5));
  s += fs(LUMD, LUM, 2.6, "#a84a4c") + clipD(LUMD, '<rect x="200" y="490" width="240" height="490" fill="' + ACID + '" opacity="' + f(0.42 * (o.acid || 0)) + '"/>' + (o.red ? '<rect x="200" y="490" width="240" height="490" fill="#e02a1e" opacity="' + f(0.22 * o.red) + '"/>' : ""));
  s += fs("M320 236 C424 230 448 300 416 366 C392 420 372 450 368 510 C366 552 274 552 272 510 C268 450 248 420 224 366 C192 300 216 230 320 236 Z", "url(#oU)", 3.4) + fs("M320 326 C350 318 376 290 388 298 C378 350 336 420 328 540 L312 540 C304 420 262 350 252 298 C264 290 290 318 320 326 Z", "#a84a4c", 2);
  if (inf > 0) { var P = [[320, 930], [320, 760], [320, 600], [320, 430], [320, 345]], Q = [[330, 335], [388, 298], [440, 246], [520, 256], [536, 330]], a = clamp(inf / 0.55), b = clamp((inf - 0.55) / 0.45), i, q; for (i = 0; i <= 14 * a; i++) { q = along(P, Math.min(0.999, i / 14)); s += el(q[0], q[1], 62, 48, "oR", 0.6 + 0.2 * Math.sin(t * 6 + i)); } for (i = 0; i <= 9 * b; i++) { q = along(Q, Math.min(0.999, i / 9)); [q[0], 640 - q[0]].forEach(function (x) { s += el(x, q[1], 44, 38, "oR", 0.65 + 0.2 * Math.sin(t * 6 + i)); }); } }
  return s + (o.in ? clipD(LUMD, o.in) : "") + (o.top || "");
}
function zoomO(t, o, c) { c = c || [320, CY, 2.3]; return camG(c, 320, 560, orgS(t, o)); }
// مكان بكتيريا نافعة رقم i على الجدار
function gp(i, n, t) { var y = 562 + (i + 0.5) / n * 385, d = i % 2 ? 1 : -1; return [320 + d * (hw(y) - 15 - 34 * hash(i + 4)) + 2 * Math.sin(t * 1.6 + i), y + 2 * Math.cos(t * 1.3 + i), 80 * hash(i + 7) - 40 + 6 * Math.sin(t * 2 + i)]; }
function goods(t, n, k, o) { var s = "", i, p; for (i = 0; i < n; i++) { p = gp(i, n, t); var q = pop(k * 1.6 - i / n * 0.8); if (q > 0) s += rg(p[0], p[1], 0.34 * q, p[2], o); } return s; }
// عبوة الغسول: بلاستيك وردي ببوز رفيع ووردة
function flw(x, y, s, c) { var g = "", i; for (i = 0; i < 6; i++) { var a = i * 1.047; g += circle(Math.cos(a) * 13, Math.sin(a) * 13, 9.5, c || "#f7a8c4", false, 2.2); } return G(x, y, s, g + circle(0, 0, 8, "#f2c14e", false, 2)); }
function dou(x, y, s, rot, o) {
  o = o || {}; var c = o.c || "#ef8fb0", c2 = o.c2 || "#c95f86";
  return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + fs("M-9 -96 L-6 -186 Q0 -196 6 -186 L9 -96 Z", "#fbf6ec", 3.4) + R(-24, -104, 48, 26, c2, 3.4, 6) + fs("M-26 -78 H26 C52 -66 60 -44 60 -14 V84 Q60 108 36 108 H-36 Q-60 108 -60 84 V-14 C-60 -44 -52 -66 -26 -78 Z", c, 3.6) + P_("M-44 -20 V74", "#fff", 7, ' opacity=".55"') + R(-34, -22, 76, 100, "#fff8f0", 2.6, 12) + flw(4, 6, 1.1) + T("غسول", 4, 58, 21, INK, 900) + '</g>');
}
function smk(x, y, t, k, s) { var g = "", i; for (i = 0; i < 4; i++) { var q = wrap(t * 0.45 + i / 4, 0, 1); g += op(k * Math.sin(q * 3.14), G(x + (i - 1.5) * 34 * (s || 1) + 8 * Math.sin(t * 2 + i), y - 90 * q * (s || 1), s || 1, P_("M0 0 q-16 -20 0 -40 t0 -40", "#7d9a35", 10))); } return g; }
function fire(x, y, s, t) { var w = 5 * Math.sin(t * 9); return G(x, y, s, fs("M0 44 C-44 32 -38 -10 -15 -32 C-12 -15 -3 -15 " + f(w) + " -62 C24 -32 42 0 32 24 C26 38 12 44 0 44 Z", "#ef6a2c", 3.4) + fs("M0 42 C-20 32 -15 6 " + f(w * 0.5) + " -12 C15 6 20 30 0 42 Z", "#f6d36a", 2)); }
function fishS(x, y, s, t) { var w = 8 * Math.sin(t * 5); return G(x, y, s, fs("M56 0 L" + f(100) + " " + f(-32 + w) + " L88 " + f(w / 2) + " L100 " + f(32 + w) + " Z", "#7f9db0", 3.2) + fs("M-80 0 C-46 -46 26 -44 66 0 C26 44 -46 46 -80 0 Z", "#a9c3d1", 3.4) + P_("M-42 -26 q16 26 0 52 M-14 -14 q10 14 0 28 M12 -13 q10 13 0 26", INK, 2.6) + circle(-58, -7, 5, INK, false, 0)); }
function itchS(x, y, s, t) { var g = ""; for (var i = 0; i < 3; i++) g += P_("M" + f(-30 + i * 30 + 4 * Math.sin(t * 13 + i)) + " -36 l12 16 l-17 14 l12 18 l-14 16", HOTM, 9); return G(x, y, s, g); }
function bub(x, y, r, k, inner, col) { return pbub(x, y, k, circle(5, 7, r, INK, false, 0) + circle(0, 0, r, col || "#f8f2e4", false, 4) + inner); }
// مقياس الحموضة من ٠ لـ١٤، v القيمة
function phBar(x, y, v, t) {
  var C = ["#d8382c", "#e2582c", "#ea7f2e", "#f0a431", "#f3c43c", "#dccb48", "#a9bf4b", "#6ea84f", "#4a9a72", "#418f98", "#3f7ba8", "#4365a6", "#4d549c", "#5b468f"], s = R(-251, -36, 502, 72, INK, 0, 12), i;
  for (i = 0; i < 14; i++) s += R(-245 + i * 35, -30, 35, 60, C[i], 0); s += R(-245, -30, 490, 60, "none", 3.4, 8);
  [0, 4, 7, 14].forEach(function (n) { s += line(-245 + n * 35, 30, -245 + n * 35, 46, INK, 4) + T(ar(n), -245 + n * 35, 82, 34, INK, 900); });
  var px = -245 + v * 35 + 2 * Math.sin(t * 7); s += fs("M" + f(px) + " -38 L" + f(px - 24) + " -80 H" + f(px + 24) + " Z", INK, 3) + circle(px, -104, 36, "#f8f2e4", false, 4) + T("pH", px, -94, 29, INK, 900);
  return G(x, y, 1, s);
}
function juice(x, y, s, t) { var w = 3 * Math.sin(t * 3); return G(x, y, s, P_("M30 -150 L8 90", INK, 15) + P_("M30 -150 L8 90", "#f8f2e4", 9) + '<path d="M-70 -90 L-54 110 H54 L70 -90 Z" fill="#eef7fa" fill-opacity=".5"/>' + fs("M-66 " + f(-48 + w) + " Q0 " + f(-60 - w) + " 66 " + f(-48 - w) + " L54 110 H-54 Z", "#d9402c", 3) + fs("M-70 -90 L-54 110 H54 L70 -90 Z", "none", 4) + P_("M-46 -30 L-38 80", "#fff", 7, ' opacity=".5"')); }
function tomato(x, y, s) { return G(x, y, s, fs("M0 -36 C52 -56 74 -4 58 30 C44 60 -44 60 -58 30 C-74 -4 -52 -56 0 -36 Z", "#e0452f", 3.6) + fs("M0 -34 L-30 -44 L-12 -26 L-22 -8 L0 -22 L22 -8 L12 -26 L30 -44 Z", "#5f8a3a", 2.6) + P_("M0 -34 q2 -16 12 -22", "#4a6e2c", 7) + P_("M-40 4 q-2 18 12 28", "#fff", 6, ' opacity=".6"')); }
function shieldS(x, y, s, k, cr) { return G(x, y, s, fs("M0 -72 C24 -54 46 -50 64 -50 C68 16 44 62 0 86 C-44 62 -68 16 -64 -50 C-46 -50 -24 -54 0 -72 Z", mix("#b9b2a4", "#7fae4e", k), 4.4) + (cr > 0 ? op(cr, P_("M-8 -66 L10 -30 L-14 0 L12 30 L-4 78 M10 -30 L42 -40 M-14 0 L-50 12 M12 30 L40 38", INK, 6)) : P_("M-24 2 L-6 22 L28 -18", "#fff", 12))); }
function bigDrop(x, y, s, c, t) { return G(x, y, s, fs("M0 -84 C36 -34 56 -2 56 26 A56 56 0 0 1 -56 26 C-56 -2 -36 -34 0 -84 Z", c, 4) + P_("M-32 22 a34 34 0 0 0 24 34", "#fff", 8) + dot(20, 0, 6, "#fff"), 4 * Math.sin(t * 2)); }
function noS(x, y, r, k) { return pbub(x, y, k, circle(0, 0, r, "none", false, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="13"').replace(/stroke="[^"]*"/, 'stroke="' + HOTM + '"') + P_("M" + f(-r * 0.7) + " " + f(-r * 0.7) + " L" + f(r * 0.7) + " " + f(r * 0.7), HOTM, 13)); }
function lys(x, y, s, rot, o) { return GB(x, y, s, '<g transform="rotate(' + f(rot || 0) + ')">' + R(-20, -150, 40, 30, "#2a2018", 3.4, 5) + fs("M-18 -120 H18 V-86 C54 -76 60 -56 60 -30 V104 Q60 116 48 116 H-48 Q-60 116 -60 104 V-30 C-60 -56 -54 -76 -18 -86 Z", "#7a4622", 3.8) + P_("M-46 -24 V94", "#c98a52", 6, ' opacity=".8"') + R(-46, -26, 96, 104, "#f1e2be", 3, 4) + '<text x="2" y="20" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="32" fill="' + INK + '">Lysol</text>' + P_("M-30 36 H34 M-30 50 H34 M-20 64 H24", "#8a6a48", 3.4) + '</g>'); }
function skullS(x, y, s) { return G(x, y, s, P_("M-52 34 L52 78 M52 34 L-52 78", INK, 20) + P_("M-52 34 L52 78 M52 34 L-52 78", "#f8f2e4", 13) + fs("M0 -62 C46 -62 58 -28 50 4 C46 18 32 20 30 38 H-30 C-32 20 -46 18 -50 4 C-58 -28 -46 -62 0 -62 Z", "#f8f2e4", 4) + E(-20, -8, 14, 16, INK, 0) + E(20, -8, 14, 16, INK, 0) + fp("M0 8 L-7 22 H7 Z", INK) + P_("M-14 28 V38 M0 28 V38 M14 28 V38", INK, 3.4)); }
// ══ رسومات فيديو الحجامة: قطاع الجلد والكاس skinC()، الضهر من فوق backT()، راجل من قدام manB()، جسم كامل bodyX()، أدوات ومباني ══
var HS1 = "#eab892", HS2 = "#c98d66", BRU = "#8a3350", BLD = "#c03a34", BLDD = "#7c241b", GLV = "#8fc4d6", SY = 640;
function cap(P, w, col, sw) { var d = poly(P); return P_(d, INK, w + 2 * (sw || 3)) + P_(d, col, w); }
// ── قطاع الجلد. o: h ارتفاع القبة، w وسع الشعيرات 0..1، leak كدمة، cut 0..1 خدوش، ooze نزول دم، lvl مستوى الدم، cup رسم الكاس، vac 0..1 شفط الهوا، pump، red، mus شد العضلة، sp سرعة الدم
function dsp(x, d, h) { var q = (x - 320) / 165; return Math.abs(q) >= 1 ? 0 : h * Math.pow(Math.cos(q * 1.5708), 2) * Math.exp(-d / 150); }
function SP(x, d, h) { return [x, SY + d - dsp(x, d, h)]; }
function layer(d, h, wv, col, hat) { var P = []; for (var x = -40; x <= 680; x += 8) { var q = SP(x, d + (wv ? wv * Math.sin(x / 9) : 0), h); P.push(q); } var p = poly(P) + " L680 1700 L-40 1700 Z"; return fs(p, col, 3) + (hat ? '<path d="' + p + '" fill="url(#hatch)" opacity=".35"/>' : ""); }
function rbc(x, y, r, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')"><ellipse rx="' + f(r) + '" ry="' + f(r * 0.72) + '" fill="' + BLD + '" stroke="' + BLDD + '" stroke-width="' + f(Math.max(1, r * 0.13)) + '"/><ellipse rx="' + f(r * 0.45) + '" ry="' + f(r * 0.28) + '" fill="#96281f"/></g>'; }
var CUTX = [232, 276, 320, 364, 408];
function skinC(t, o) {
  o = o || {}; var h = o.h || 0, w = o.w || 0, s = "", i, x, sp = o.sp || 0.35, m = o.mus == null ? 0 : o.mus;
  s += layer(0, h, 0, mix("#f0c6a2", "#e58a78", (o.red || 0) * 0.7)) + layer(28, h, 5, mix("#f3b9a6", "#e88f84", (o.red || 0) * 0.8), 1) + layer(158, h, 3, "#f6dc98") ;
  for (i = 0; i < 24; i++) { x = -20 + i * 30; var q = SP(x, 190 + (i % 2) * 34, h); s += circle(q[0], q[1], 19, "#f9e7b4", false, 2); }
  s += layer(262, h, 0, "#c4615a");
  for (i = 0; i < 9; i++) { var P = []; for (x = -40; x <= 680; x += 20) P.push([x, SY + 288 + i * 24 - dsp(x, 280, h) + (m ? Math.sin(x / 26 + i) * 9 * m : 0) - m * 30 * Math.exp(-Math.pow((x - 320) / 90, 2)) * (4 - i) / 4]); s += P_(poly(P), i % 2 ? "#a3443f" : "#dc8a80", 6); }
  if (m > 0.05) s += op(m, '<ellipse cx="320" cy="' + (SY + 350) + '" rx="150" ry="80" fill="url(#glowO)"/>');
  if (o.leak) s += op(o.leak, '<ellipse cx="320" cy="' + f(SY + 78 - h * 0.6) + '" rx="150" ry="62" fill="' + BRU + '" opacity=".45"/>');
  // شرايين وأوردة وشعيرات
  var A = [], V = []; for (x = -40; x <= 680; x += 16) { A.push(SP(x, 136, h)); V.push(SP(x, 112, h)); }
  s += P_(poly(V), INK, 17) + P_(poly(V), "#5f7fb0", 12) + P_(poly(A), INK, 19) + P_(poly(A), "#d0473c", 14) + flow(A, t, 14, "#ffd0c4", sp * 0.6, 4, 1, BLDD);
  for (i = 0; i < 11; i++) {
    x = 20 + i * 60; var near = Math.max(0, 1 - Math.pow((x - 320) / 190, 2)), W = 6 + 9 * w * near, L_ = [SP(x - 13, 136, h), SP(x - 14, 90, h), SP(x - 11, 58, h), SP(x, 46, h), SP(x + 11, 58, h), SP(x + 14, 85, h), SP(x + 13, 112, h)], dd = smooth(L_);
    s += P_(dd, INK, W + 5) + P_(dd, mix("#d9604f", "#e2382c", w * near), W) + flow(L_, t + i * 0.3, 3 + Math.round(3 * w * near), "#8f241c", sp, 2.6 + 2.6 * w * near, 1, "#5e1710");
  }
  if (o.leak) for (i = 0; i < 34; i++) { x = 190 + hash(i) * 260; var q2 = SP(x, 36 + hash(i + 40) * 92, h); s += op(clamp(o.leak * 2 - hash(i + 9)), rbc(q2[0] + 2 * Math.sin(t * 2 + i), q2[1], 6.5, i * 40)); }
  if (o.cut) CUTX.forEach(function (cx, j) { var k = clamp(o.cut * 5 - j); if (k <= 0) return; var a = SP(cx - 7, 0, h), b = SP(cx + 7, 0, h), c = SP(cx, 62 * k, h); s += fs("M" + f(a[0]) + " " + f(a[1] - 3) + " L" + f(c[0]) + " " + f(c[1]) + " L" + f(b[0]) + " " + f(b[1] - 3) + " Z", BLDD, 2);
    if (o.ooze) { var tp = SP(cx, 0, h); s += circle(tp[0], tp[1] - 5, 9 + 3 * Math.sin(t * 3 + j), BLD, false, 2.4); for (var g = 0; g < 2; g++) { var u = wrap(t * 0.55 + j * 0.23 + g / 2, 0, 1), sd = cx < 320 ? -1 : cx > 320 ? 1 : (g ? 1 : -1), xx = cx + sd * u * 90; xx = Math.max(176, Math.min(464, xx)); var yy = SP(xx, 0, h); s += circle(yy[0], yy[1] - 6, 7, BLD, false, 2); } } });
  if (o.lvl) { var Lv = SY - o.lvl, B = []; for (x = 160; x <= 480; x += 8) B.push([x, Math.max(SP(x, 0, h)[1], Lv)]); s += fp("M160 " + f(Lv) + " L480 " + f(Lv) + " L" + B.reverse().map(function (b) { return f(b[0]) + " " + f(b[1]); }).join(" L") + " Z", BLD, 0.92); }
  if (o.cup != null) s += '<g transform="translate(0 ' + f(-o.cup) + ')">' + cupS(t, o) + '</g>';
  return s;
}
function cupS(t, o) {
  var s = "", v = o.vac || 0, i, h = o.h || 0, D = "M152 632 V460 C152 356 232 332 292 330 V296 H348 V330 C408 332 488 356 488 460 V632 Z";
  if (o.air !== 0) for (i = 0; i < 30; i++) { var out = clamp(v * 1.5 - hash(i + 5) * 0.8), x = 175 + hash(i) * 290, y = lerp(365, 600 - h * 0.9, hash(i + 20)); if (out < 1) s += op(1 - out * out, circle(lerp(x, 320, out) + 4 * Math.sin(t * 2 + i), lerp(y, 260, out) + 4 * Math.cos(t * 2.3 + i), 7, "#fff", false, 2)); }
  s += fp(D, "#a9d3e2", 0.3) + P_(D, INK, 6) + P_("M178 600 V470 C180 400 214 372 254 362", "#fff", 9, ' opacity=".85"') + R(136, 622, 368, 20, "#9fc6d4", 4, 9) + R(288, 292, 64, 16, "#d8903c", 3.4, 4) + R(304, 262, 32, 30, "#e7a552", 3.4, 6);
  if (o.pump != null) { var p = 34 * (0.5 + 0.5 * Math.sin(o.pump * 9)); s += R(284, 176, 72, 92, "#e9e4d6", 4, 8) + R(312, 120 - p, 16, 70, STEEL, 3) + fs("M356 190 H440 C462 190 466 214 446 220 L420 224 L432 286 C434 304 404 308 400 290 L388 226 H356 Z", "#5b7f96", 4) + R(270, 104 - p, 100, 22, "#5b7f96", 4, 10); for (i = 0; i < 4; i++) { var q = wrap(t * 1.4 + i / 4, 0, 1), sd = i % 2 ? 1 : -1; s += op(1 - q, circle(320 + sd * (50 + 80 * q), 236 - 30 * q, 7 + 5 * q, "#fff", false, 2)); } }
  return s;
}
function dialP(x, y, s, v) { var g = circle(4, 6, 76, INK, false, 0) + circle(0, 0, 76, "#f8f2e4", false, 5), i; for (i = 0; i <= 8; i++) { var a = (150 + i * 30) * 0.01745; g += line(Math.cos(a) * 56, Math.sin(a) * 56, Math.cos(a) * 66, Math.sin(a) * 66, INK, 4); } var b = (150 + 240 * v) * 0.01745; g += P_("M-48 28 A56 56 0 0 1 -56 -4", HOTM, 8) + line(0, 0, Math.cos(b) * 52, Math.sin(b) * 52, HOTM, 7) + dot(0, 0, 8, INK) + T("ضغط", 0, 48, 24, INK, 800); return G(x, y, s, g); }
// مشرط، قطنة، إيد بجوانتي ماسكة
function scalpel(x, y, s, rot) { return G(x, y, s, fs("M0 0 C-4 -26 -4 -44 8 -62 L22 -58 L14 -20 Z", "#dfe5e8", 3) + R(4, -84, 22, 28, STEEL, 3, 3) + R(3, -230, 24, 150, "#7fa35c", 3.4, 7) + P_("M9 -100 H21 M9 -112 H21 M9 -124 H21 M9 -136 H21", "#4c6b34", 3), rot); }
function gauze(x, y, s, dirty) { return GB(x, y, s, fs("M-60 -34 C-40 -50 40 -50 62 -32 C74 -8 70 28 54 40 C20 52 -30 50 -56 38 C-74 20 -74 -16 -60 -34 Z", "#fffdf6", 4) + P_("M-40 -20 C-10 -30 20 -28 44 -16 M-44 4 C-10 -6 20 -4 50 6 M-36 24 C-6 16 20 18 40 24", "#cfc8b6", 3) + (dirty ? op(dirty, '<ellipse cx="4" cy="6" rx="36" ry="20" fill="' + BLD + '" opacity=".6"/>') : "")); }
// إيد بجوانتي: جاية من تحت يمين، صوابعها فوق (0,0)
function glove(x, y, s, rot, col) { col = col || GLV; var g = cap([[60, 150], [120, 330]], 92, "#f4f3ec") + cap([[34, 84], [62, 160]], 88, col) + R(20, 132, 1, 1, col, 0); g += cap([[-14, 70], [-62, 26], [-54, -8]], 25, col); [[4, 60, -22, -20], [22, 54, 8, -34], [44, 58, 38, -30], [62, 70, 66, -14]].forEach(function (a) { g += cap([[a[0], a[1]], [a[2], a[3]]], 25, col); }); g += fp("M-10 60 C0 40 60 40 76 66 L98 130 L30 150 Z", col); return G(x, y, s, g, rot); }
// ── الضهر من فوق ──
var CP = [[320, 440], [222, 500], [418, 500], [236, 650], [404, 650]];
function markT(x, y, r, k, cuts, bl) { var s = k <= 0 ? "" : op(k, circle(x, y, r, "#a8485a", false, 0).replace(/stroke="[^"]*"/, "") + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.8) + '" fill="' + BRU + '" opacity=".7"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r - 2) + '" fill="none" stroke="#7a2a40" stroke-width="4"/>'); if (cuts) for (var i = 0; i < 9; i++) { var cx = x + (i % 3 - 1) * r * 0.42, cy = y + (Math.floor(i / 3) - 1) * r * 0.42; s += P_("M" + f(cx - 3) + " " + f(cy - 6) + " L" + f(cx + 3) + " " + f(cy + 6), BLDD, 4) + (bl ? op(bl, dropS(cx, cy + 8, 0.3 * r / 46, BLD)) : ""); } return s; }
function cupT(x, y, r, k, o) { o = o || {}; k = pop(k); if (k <= 0) return ""; var g = circle(5, 8, r, INK, false, 0) + circle(0, 0, r, "#e2a48c", false, 4) + '<circle r="' + f(r * 0.74) + '" fill="#d2705f"/><circle r="' + f(r * 0.42) + '" fill="#dd8a78"/>' + (o.blood ? op(o.blood, fp("M" + f(-r * 0.86) + " " + f(r * 0.1) + " A" + f(r * 0.88) + " " + f(r * 0.88) + " 0 0 0 " + f(r * 0.86) + " " + f(r * 0.1) + " C" + f(r * 0.4) + " " + f(r * 0.4) + " " + f(-r * 0.4) + " " + f(r * 0.4) + " " + f(-r * 0.86) + " " + f(r * 0.1) + " Z", "#a5281f")) : "") + '<circle r="' + f(r - 2) + '" fill="#bfe2ee" opacity=".34"/><circle r="' + f(r - 9) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>' + circle(0, 0, r * 0.24, "#e7a552", false, 3) + dot(0, 0, r * 0.09, INK) + P_("M" + f(-r * 0.66) + " " + f(-r * 0.2) + " A" + f(r * 0.7) + " " + f(r * 0.7) + " 0 0 1 " + f(-r * 0.2) + " " + f(-r * 0.66), "#fff", r * 0.13); return G(x, y, k, g); }
function backT(t, o) {
  o = o || {}; var s = bgC("#cfdedb"), i, b = 3 * Math.sin(t * 1.8); for (i = -4; i < 11; i++) s += line(i * 110, -600, i * 110, 1700, "#e6efed", 4) + line(-600, i * 110, 1240, i * 110, "#e6efed", 4);
  s += R(66, 120, 520, 1500, INK, 0, 40) + R(56, 108, 520, 1500, "#6f9aa8", 5, 40) + R(76, 128, 480, 1460, "#82aebb", 0, 30);
  s += R(196, 176, 248, 190, "#f7f3e8", 4, 40) + P_("M220 210 q20 20 0 50 M420 210 q-20 20 0 50", "#cfc8b6", 4);
  // دراعات
  [-1, 1].forEach(function (d) { s += '<g transform="translate(320 0) scale(' + d + ' 1)">' + P_("M176 470 C216 560 212 680 200 860 L196 930", INK, 84) + P_("M176 470 C216 560 212 680 200 860 L196 930", HS1, 77) + P_("M206 560 C226 640 222 720 212 820", HS2, 5, ' opacity=".6"') + '</g>'; });
  // جذع
  var TD = "M250 386 C240 400 170 408 140 440 C118 470 134 560 158 640 C176 710 170 790 160 880 V1000 H480 V880 C470 790 464 710 482 640 C506 560 522 470 500 440 C470 408 400 400 390 386 Z";
  s += fs(TD, HS1, 5) + '<path d="' + TD + '" fill="url(#hatch)" opacity=".25"/>';
  s += P_("M320 420 C316 560 324 700 320 870", HS2, 7, ' opacity=".75"') + P_("M200 470 C190 530 220 590 272 596 M440 470 C450 530 420 590 368 596", HS2, 5, ' opacity=".7"') + P_("M284 800 q-14 22 -8 46 M356 800 q14 22 8 46", HS2, 5, ' opacity=".7"');
  // رقبة وراس (من ورا)
  s += fs("M272 330 C270 380 262 392 240 404 H400 C378 392 370 380 368 330 Z", HS1, 4) + E(236, 276, 14, 24, HS1, 4) + E(404, 276, 14, 24, HS1, 4);
  s += fs("M236 280 C226 180 280 160 320 160 C360 160 414 180 404 280 C402 330 380 352 320 354 C260 352 238 330 236 280 Z", "#2f2622", 5) + P_("M320 200 q-34 10 -44 50 M330 200 q36 12 46 56 M320 230 q-10 40 -30 70 M326 236 q14 40 34 64", "#57463c", 4);
  s += fs("M112 " + f(880 + b) + " C200 862 440 862 528 " + f(880 + b) + " L548 1600 H92 Z", "#f4f0e2", 5) + P_("M104 930 H536 M102 950 H538", "#6f9aa8", 8) + P_("M200 980 q20 60 0 130 M430 980 q-20 70 0 140", "#d5cdb9", 5);
  if (o.red) s += op(o.red, CP.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="78" fill="#e0523c" opacity=".35"/>'; }).join(""));
  return s + (o.on || "");
}
// ── راجل من قدام: راس (0,0). o: hair, hc, beard, gl نضارة, shirt, coat, sm, worry, gx, gy, pale, l/r إيد [كوع، إيد]
function manB(x, y, s, t, o) {
  o = o || {}; var sk = o.pale ? "#e9d8c4" : o.skin || HS1, sd = o.pale ? "#c5ad95" : HS2, hc = o.hc || "#2f2622", g = "", b = 3 * Math.sin(t * 2), gx = (o.gx || 0) * 7, gy = (o.gy || 0) * 6, bl = wrap(t * 0.31 + (o.ph || 0), 0, 1) > 0.965;
  var sh = o.coat ? "#f6f4ec" : o.shirt || "#c9883e", BD = "M-64 128 C-90 150 -178 156 -204 214 C-222 270 -226 420 -226 640 H226 C226 420 222 270 204 214 C178 156 90 150 64 128 Z";
  var arm = function (a, d) { return a ? cap([[d * 184, 236], a[0], a[1]], 74, sh, 4) + cap([[lerp(a[0][0], a[1][0], 0.86), lerp(a[0][1], a[1][1], 0.86)], a[1]], 44, sk, 4) + circle(a[1][0], a[1][1], 34, o.glv || sk, false, 4) : ""; };
  g += o.bare ? fs(BD, sk, 5) + P_("M-90 210 q50 24 82 8 M90 210 q-50 24 -82 8", sd, 5) : fs(BD, sh, 5) + '<path d="' + BD + '" fill="url(#hatch)" opacity=".35"/>';
  if (o.coat) g += fs("M-58 132 L0 260 L58 132 L30 118 H-30 Z", "#7fb0a8", 4) + fs("M-64 128 L-100 230 L-60 236 L-40 330 L0 262 Z", "#fffdf6", 4) + fs("M64 128 L100 230 L60 236 L40 330 L0 262 Z", "#fffdf6", 4) + P_("M0 262 V640", INK, 4);
  else if (!o.bare) g += P_("M-66 134 C-40 176 40 176 66 134", INK, 5);
  g += fs("M-44 70 V126 C-44 160 44 160 44 126 V70 Z", sk, 5) + P_("M-40 104 C-14 126 14 126 40 104", sd, 7, ' opacity=".7"');
  var H = E(-88, 4, 16, 26, sk, 5) + E(88, 4, 16, 26, sk, 5) + fs("M-86 -20 C-90 -110 90 -110 86 -20 C88 50 62 104 0 110 C-62 104 -88 50 -86 -20 Z", sk, 5);
  if (o.beard) H += fs("M-86 0 C-82 70 -58 116 0 122 C58 116 82 70 86 0 C74 26 60 34 40 34 C18 24 -18 24 -40 34 C-60 34 -74 26 -86 0 Z", o.beard === 1 ? hc : o.beard, 4);
  if (o.bald) H += P_("M-84 -20 C-80 -60 -76 -70 -66 -78 M84 -20 C80 -60 76 -70 66 -78", hc, 16); else H += fs("M-92 -8 C-108 -120 -40 -140 10 -134 C86 -138 104 -80 92 -8 C84 -30 80 -48 70 -60 C30 -46 -20 -50 -56 -72 C-72 -56 -84 -34 -92 -8 Z", hc, 5) + P_("M-60 -100 C-30 -118 20 -118 56 -102", "#6a564a", 5);
  [-1, 1].forEach(function (d) { H += bl ? P_("M" + (d * 36 - 17) + " -6 q17 9 34 0", INK, 5) : E(d * 36, -6, 18, 13, "#fff", 3.4) + dot(d * 36 + gx, -5 + gy, 8.6, "#4a2f20") + dot(d * 36 + gx + 3, -8 + gy, 2.6, "#fff"); var w = (o.worry || 0) * 10; H += P_("M" + d * 18 + " " + f(-32 - w) + " Q" + d * 38 + " -42 " + d * 58 + " " + f(-30 + w * 0.4), hc, 8); });
  if (o.gl) H += circle(-36, -5, 27, "none", false, 5) + circle(36, -5, 27, "none", false, 5) + P_("M-9 -7 Q0 -13 9 -7 M-63 -8 L-86 -12 M63 -8 L86 -12", INK, 5);
  H += P_("M4 2 C10 18 16 26 6 32 C0 34 -6 32 -8 30", sd, 5.5);
  if (o.stache) H += fs("M0 44 C-14 36 -34 42 -42 56 C-24 60 -10 58 0 54 C10 58 24 60 42 56 C34 42 14 36 0 44 Z", hc, 3);
  H += o.talk ? fs("M-20 58 Q0 " + f(64) + " 20 58 Q14 " + f(76 + 9 * Math.abs(Math.sin(t * 11))) + " 0 " + f(78 + 9 * Math.abs(Math.sin(t * 11))) + " Q-14 76 -20 58 Z", "#7d2f2a", 3.4) : P_(o.worry ? "M-18 70 Q0 58 18 68" : o.sm ? "M-26 56 Q0 82 26 56" : "M-18 64 Q0 70 18 64", "#7d2f2a", 6);
  g += '<g transform="translate(0 ' + f(b) + ') rotate(' + f((o.tilt || 0)) + ' 0 90)">' + H + '</g>';
  return GB(x, y, s, g + (o.ex || "") + arm(o.l, -1) + arm(o.r, 1));
}
var DOCH = { coat: 1, gl: 1, hc: "#4a3527", stache: 1 }, PAT = { hc: "#2a211d", beard: 1, shirt: "#5f8f6a" };
function ob(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
// ── جسم كامل من قدام بأعضاء: x 0، الراس عند y=0 بمقاس manB*0.62، الطول ~ 1000
function bodyX(t, o) {
  o = o || {}; var s = "", d, hot_ = o.org || 0, p = 1 + 0.03 * Math.sin(t * 6);
  [-1, 1].forEach(function (d) { s += cap([[d * 128, 176], [d * 176, 330], [d * 182, 480]], 46, HS1, 4) + circle(d * 184, 506, 25, HS1, false, 4) + cap([[d * 58, 560], [d * 60, 760], [d * 58, 960]], 78, HS1, 4) + E(d * 70, 1000, 42, 20, HS1, 4); });
  var TD = "M-40 108 C-60 124 -130 124 -146 160 C-150 220 -112 300 -108 380 C-106 440 -114 500 -116 560 H116 C114 500 106 440 108 380 C112 300 150 220 146 160 C130 124 60 124 40 108 Z";
  s += fs(TD, HS1, 5) + '<path d="' + TD + '" fill="#fbeee0" opacity=".55"/>' + fs("M-118 520 H118 L112 690 H12 L0 600 L-12 690 H-112 Z", "#4d6a86", 5);
  s += fs("M-14 166 C-70 160 -106 250 -98 306 C-70 320 -30 306 -16 290 Z", "#efb9b4", 3.4) + fs("M14 166 C70 160 106 250 98 306 C70 320 40 306 34 270 Z", "#efb9b4", 3.4) + fs("M-8 232 C-14 214 24 206 40 236 C48 268 24 296 12 304 C-10 290 -16 260 -8 232 Z", "#c9433c", 4);
  s += P_("M-90 446 C-94 400 90 400 90 446 V500", "#c99284", 16) + P_("M-60 440 q20 -16 40 0 t40 0 t40 0 M-60 466 q20 -16 40 0 t40 0 t40 0 M-46 492 q20 -14 36 0 t40 0", "#dd9d90", 14) + fs("M22 330 C40 316 92 320 86 360 C80 398 34 402 14 384 C30 370 30 350 22 330 Z", "#e2a07c", 3.6);
  if (hot_) s += op(hot_, '<ellipse cx="-40" cy="344" rx="' + f(110 * p) + '" ry="70" fill="url(#glowO)"/><ellipse cx="-62" cy="424" rx="54" ry="60" fill="url(#glowO)"/><ellipse cx="62" cy="424" rx="54" ry="60" fill="url(#glowO)"/>');
  s += P_("M0 304 V520", "#d0473c", 11) + P_("M-14 312 V520", "#5f7fb0", 9) + P_("M0 420 H48 M0 420 H-48", "#d0473c", 7) + flow([[0, 304], [0, 420], [-46, 420]], t, 5, "#ffd0c4", 0.6, 4, 1, BLDD) + flow([[0, 304], [0, 420], [46, 420]], t, 5, "#ffd0c4", 0.6, 4, 1, BLDD);
  s += fs("M-98 330 C-80 306 10 306 36 326 C30 352 -20 356 -50 380 C-80 396 -104 372 -98 330 Z", mix("#9a4a36", "#b5442c", hot_), 4.4);
  [-1, 1].forEach(function (d) { s += '<g transform="translate(' + d * 60 + ' 424) scale(' + f(d) + ' 1)">' + fs("M-12 -32 C14 -44 30 -20 28 4 C28 30 8 42 -8 32 C-18 20 4 8 -4 -4 C-10 -12 -22 -18 -12 -32 Z", mix("#a5524a", "#c4382c", hot_), 4) + '</g>'; });
  return s;
}
function headOnly(x, y, s, t, o) { return manB(x, y, s, t, o); }
// ── أدوات صغيرة ──
function cupG(x, y, s, o) { o = o || {}; var g = (o.blood ? fp("M-66 " + f(70 - 90 * o.blood) + " H66 L70 74 H-70 Z", BLD, 0.95) : "") + fp("M-74 76 V-14 C-74 -66 -40 -78 -18 -80 V-98 H18 V-80 C40 -78 74 -66 74 -14 V76 Z", "#a9d3e2", 0.42) + P_("M-74 76 V-14 C-74 -66 -40 -78 -18 -80 V-98 H18 V-80 C40 -78 74 -66 74 -14 V76 Z", INK, 5) + P_("M-54 56 V-8 C-54 -36 -40 -50 -26 -56", "#fff", 7, ' opacity=".85"') + R(-84, 70, 168, 14, "#9fc6d4", 4, 7) + R(-24, -108, 48, 14, "#e7a552", 4, 5); return G(x, y, s, g, o.rot || 0); }
function pillB(x, y, s) { return GB(x, y, s, R(-46, -50, 92, 120, "#d8783a", 4, 12) + R(-52, -78, 104, 34, "#f8f2e4", 4, 8) + R(-46, -14, 92, 52, "#fffdf6", 3) + P_("M-18 12 H18 M0 -6 V30", HOTM, 9)); }
function steth(x, y, s) { return GB(x, y, s, P_("M-50 -70 C-60 10 -30 40 0 40 C30 40 60 10 50 -70 M0 40 V80 C0 120 60 120 62 76", INK, 17) + P_("M-50 -70 C-60 10 -30 40 0 40 C30 40 60 10 50 -70 M0 40 V80 C0 120 60 120 62 76", "#3f5a70", 10) + circle(62, 58, 24, STEEL, false, 5) + circle(62, 58, 11, "#f8f2e4", false, 3)); }
function palm(x, y, s, t) { var a = 3 * Math.sin(t * 1.4 + x), g = fs("M-10 0 C-8 -90 -4 -160 4 -220 H20 C14 -160 14 -90 16 0 Z", "#8d6a44", 4) + P_("M-6 -40 H14 M-4 -80 H15 M-2 -120 H15 M0 -160 H16", "#5e452b", 3.4); [-160, -125, -90, -55, -20, 15, 195].forEach(function (d, i) { var r = (d + a * (i % 2 ? 1 : -1)) * 0.01745, ex = 12 + Math.cos(r) * 110, ey = -222 + Math.sin(r) * 80 + 34; g += fs("M12 -224 Q" + f(12 + Math.cos(r) * 62) + " " + f(-250 + Math.sin(r) * 70) + " " + f(ex) + " " + f(ey) + " Q" + f(12 + Math.cos(r) * 50) + " " + f(-222 + Math.sin(r) * 50) + " 12 -214 Z", i % 2 ? "#6b8a44" : "#587537", 3); }); return G(x, y, s, g + dot(0, -206, 7, "#8a4a22") + dot(12, -202, 7, "#8a4a22") + dot(24, -206, 7, "#8a4a22")); }
function mud(x, y, w, h, col) { var s = R(x, y - h, w, h, col, 4) + '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".5"/>'; for (var i = 0; i < Math.floor(w / 34); i++) s += circle(x + 18 + i * 34, y - h + 16, 5, "#6d4a2c", false, 1.6); return s + fs("M" + (x + w / 2 - 20) + " " + y + " V" + (y - 58) + " Q" + (x + w / 2) + " " + (y - 80) + " " + (x + w / 2 + 20) + " " + (y - 58) + " V" + y + " Z", "#5e432b", 3.4) + R(x + 14, y - h + 38, 20, 24, "#5e432b", 3); }
function dates(x, y, s) { var g = "", i; for (i = 0; i < 26; i++) { var r = i < 9 ? 0 : i < 17 ? 1 : i < 23 ? 2 : 3, c = [9, 8, 6, 3][r], j = i - [0, 9, 17, 23][r]; g += '<ellipse cx="' + f((j - (c - 1) / 2) * 27) + '" cy="' + (-46 - r * 18) + '" rx="17" ry="11" transform="rotate(' + (i * 37 % 50 - 25) + ' ' + f((j - (c - 1) / 2) * 27) + ' ' + (-46 - r * 18) + ')" fill="' + (i % 3 ? "#7a3f1e" : "#9a5a2a") + '" stroke="' + INK + '" stroke-width="2.6"/>'; } return G(x, y, s, g + fs("M-140 -40 H140 C136 30 110 80 80 90 H-80 C-110 80 -136 30 -140 -40 Z", "#d3a75f", 5) + P_("M-134 -8 H134 M-124 24 H124 M-108 56 H108 M-90 -38 L-60 88 M-30 -38 L-20 88 M30 -38 L20 88 M90 -38 L60 88", "#8d6530", 4)); }
function honey(x, y, s, t) { var g = fs("M-60 -40 C-84 -10 -84 60 -56 84 H56 C84 60 84 -10 60 -40 Z", "#e79a22", 5) + P_("M-54 -10 C-62 20 -58 50 -46 66", "#ffd98a", 9) + R(-62, -62, 124, 26, "#f8f2e4", 4, 8), q = wrap(t * 0.8, 0, 1); g += cap([[70, -190], [16, -120]], 11, "#a8794a") + E(6, -106, 22, 26, "#c98a3c", 4) + P_("M-14 -112 H26 M-12 -100 H24", "#7d5326", 3.4) + R(2, -84, 8, 26, "#e79a22", 0) + dropS(6, -76 + 24 * q, 0.35, "#e79a22"); return G(x, y, s, g); }
function hcard(L_, y, sz, k, w, col) { k = pop(k); if (k <= 0) return ""; w = w || 560; var lh = sz * 1.75, h = L_.length * lh + 56, g = R(-w / 2 + 6, 8, w, h, INK, 0, 20) + R(-w / 2, 0, w, h, "#fbf5e4", 5, 20) + '<rect x="' + (-w / 2 + 11) + '" y="11" width="' + (w - 22) + '" height="' + (h - 22) + '" rx="13" fill="none" stroke="' + (col || "#b98a2c") + '" stroke-width="4"/>'; L_.forEach(function (q, i) { g += T(q, 0, 28 + lh * (i + 0.68), sz, "#2f4a34", 800); }); return G(320, y, k, g); }
function lantern(x, y, s, t) { return G(x, y, s, '<circle cy="10" r="' + f(120 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".8"/>' + P_("M0 -170 V-70", INK, 5) + fs("M-34 -50 Q0 -92 34 -50 Z", "#b98a2c", 4) + fs("M-38 -50 H38 L30 52 H-30 Z", "#ffdf8e", 4) + P_("M-14 -50 L-10 52 M14 -50 L10 52", "#8a6420", 4) + R(-36, 52, 72, 14, "#b98a2c", 4, 4) + dropS(0, 14, 0.7, "#f08a2a"), 3 * Math.sin(t * 1.6)); }
function horn(x, y, s, rot) { return G(x, y, s, fs("M-52 -20 C-46 10 -10 60 66 74 C80 78 84 62 70 56 C30 36 34 0 40 -26 Z", "#cdb58c", 5) + E(-6, -23, 47, 15, "#6d5434", 4.4) + P_("M-30 4 C-14 26 10 44 40 54", "#8d734a", 4), rot || 0); }
function duskSky(t, a, b) { var s = "", i; for (i = 0; i < 12; i++) s += R(-600, -600 + (i ? 500 + i * 70 : 0), 1840, i ? 1200 : 700, mix(a, b, i / 11), 0); return s; }
function lens(x, y, r, inner, k) { return pbub(x, y, k, cap([[r * 0.72, r * 0.72], [r * 1.3, r * 1.3]], 34, "#8a5a34", 5) + clipD("M" + -r + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + -r + " 0 Z", inner) + circle(0, 0, r, "none", false, 12) + P_("M" + f(-r * 0.75) + " " + f(-r * 0.3) + " A" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(-r * 0.3) + " " + f(-r * 0.75), "#fff", 9, ' opacity=".8"')); }
// الحجامة: مشهد لكل سطر (0 لـ33). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
function C0(z) { return camMove([320, 522, 1.0], [320, 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function room(t, wall, flo, y) { return bg2(wall || "#e7dcc6", flo || "#c9b28c", y || 820); }
function sec(t, o, c) { return camG(c || [320, 522, 1], 320, 522, bgC("#eee3cb") + skinC(t, o)); }
var KP = ["#5f8a3a", "#3f7fa3", "#b06a2a"];
// 0: كاسات بتتحط على الضهر
shot(0, camMove([320, 560, 1.0], [320, 560, 1.13]), function (u, d, t) {
  var on = CP.map(function (p, i) { var k = (u - 0.1 - i * 0.24) / 0.35; return cupT(p[0], p[1] - 60 * (1 - E0(k * 1.4)), 52 + 1.5 * Math.sin(t * 3 + i), k); }).join("");
  return backT(t, { red: E0((u - 0.6) / 1), on: on }) + qMark(512, 300, nk(u, 0, "بيحصل"), t, 1) + pill("الحجامة", 320, 925, nk(u, 0, "حجامة"), HOTM, 54);
});
// 1: شفط، خدوش، دم
shot(1, C0(1.04), function (u, d, t) {
  var s = bgC("#e7dcc6"), y, a = nk(u, 1, "كاسات"), b = nk(u, 1, "وخدوش"), c = nk(u, 1, "ودم"), q = nk(u, 1, "طب");
  var pan = function (y, k, inner) { k = E0(k); return k <= 0 ? "" : '<g transform="translate(' + f((1 - k) * 700) + ' 0)">' + R(34, y + 7, 580, 246, INK, 0, 18) + clipD("M30 " + y + " h580 v246 h-580 Z", inner) + R(30, y, 580, 246, "none", 5, 4) + '</g>'; };
  s += pan(140, a, '<g transform="translate(76 -140) scale(.76)">' + bgC("#dfeaea") + skinC(t, { h: 78 * E0(u / 0.9), w: 0.7, cup: 0, vac: 1 }) + '</g>') + pill("شفط", 520, 190, a, "#3f7fa3", 40);
  s += pan(406, b, bgC(HS1) + '<rect x="0" y="380" width="640" height="300" fill="url(#hatch)" opacity=".4"/><circle cx="270" cy="530" r="104" fill="' + BRU + '" opacity=".5"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { var k = clamp((u - cue(1, "وخدوش")) / 0.6 * 6 - i), x = 205 + (i % 3) * 65, yy = 496 + Math.floor(i / 3) * 66; return k > 0 ? P_("M" + x + " " + (yy - 17) + " l" + f(10 * k) + " " + f(34 * k), BLDD, 8) : ""; }).join("") + scalpel(300 + 60 * Math.sin(t * 5), 540, 0.95, 38)) + pill("خدوش", 520, 456, b, "#b06a2a", 40);
  s += pan(672, c, bgC(HS1) + '<rect x="0" y="660" width="640" height="300" fill="url(#hatch)" opacity=".4"/>' + [0, 1, 2].map(function (i) { var p = wrap(t * 0.5 + i / 3, 0, 1); return P_("M" + (150 + i * 110) + " 716 V" + f(716 + 130 * p), BLD, 11) + dropS(150 + i * 110, 730 + 130 * p, 0.95, BLD); }).join("")) + pill("دم", 520, 722, c, HOTM, 40);
  return s + pill("بيفيد في إيه؟", 320, 968, q, INK, 46);
});
// 2: جافة ورطبة
shot(2, C0(1.05), function (u, d, t) {
  var a = nk(u, 2, "جافة"), b = nk(u, 2, "ورطبة"), w = nk(u, 2, "خدوش"), n = nk(u, 2, "من");
  var s = bgC(HS1) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".35"/>';
  s += R(-600, 560, 1840, 1200, "#e0a585", 0) + '<rect x="-600" y="560" width="1840" height="1200" fill="url(#hatch)" opacity=".4"/>' + line(-600, 560, 1240, 560, INK, 7);
  s += cupT(250, 345, 128 + 3 * Math.sin(t * 3), 1) + cupT(250, 790, 128 + 3 * Math.sin(t * 3 + 1), E0((u + 0.2) / 0.5), {});
  if (w > 0) s += markT(250, 790, 90, 0, 1, E0(w)) + op(E0(w), cupT(250, 790, 128, 1, { blood: 1 }));
  return s + pill("جافة", 505, 255, a, "#3f7fa3", 58) + pbub(505, 395, n, dropS(0, 0, 1.5, BLD)) + noS(505, 395, 68, n) + pill("رطبة", 505, 690, b, HOTM, 58) + pbub(470, 840, w, scalpel(0, 60, 0.75, 25)) + pbub(570, 850, w, dropS(0, 0, 1.5, BLD));
});
// 3: المعالج والأدوات
shot(3, camMove([320, 522, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = room(t), k = nk(u, 3, "الرطبة");
  s += R(80, 170, 180, 220, "#f8f2e4", 5, 6) + T("+", 170, 330, 170, "#7fb0a8", 900) + R(430, 210, 150, 12, WOOD, 3) + cupG(470, 172, 0.42) + cupG(548, 172, 0.42);
  s += manB(300, 440, 0.98, t, ob(DOCH, { talk: 1, gx: 0.5 * Math.sin(t * 2), r: [[262, 372], [268 + 10 * Math.sin(t * 5), 190]], glv: GLV }));
  s += R(-600, 790, 1840, 40, WOOD, 5) + R(-600, 830, 1840, 700, "#b98a5a", 4) + R(60, 745, 520, 48, STEEL, 5, 12);
  s += cupG(130, 700, 0.62) + cupG(240, 700, 0.62) + pbub(345, 720, k, G(0, 0, 1, scalpel(-60, 20, 0.6, 78))) + gauze(500, 722, 0.75);
  return s + pill("الحجامة الرطبة", 320, 930, k, HOTM, 52) + sparkle(320, 700, t, E0(k), 6, 250);
});
// 4: تعقيم وتحط الكاس
shot(4, camMove([320, 560, 1.18], [320, 560, 1.26]), function (u, d, t) {
  var b = cue(4, "ويحط") - 0.1, k = E0((u - b) / 0.8), s, on = "", i, x = 320 + 105 * Math.sin(u * 5), y = 560 + 55 * Math.sin(u * 10);
  for (i = 0; i < 9; i++) on += op(0.55 * E0((u - 0.4) / 0.5) * (0.5 + 0.5 * Math.sin(t * 4 + i)), star(215 + hash(i) * 220, 470 + hash(i + 9) * 200, 13, "#fff"));
  if (u < b) on += gauze(x, y, 0.95) + glove(x + 14, y - 14, 0.95, 14);
  else { var yy = lerp(640, 560, k); on += '<ellipse cx="326" cy="570" rx="62" ry="58" fill="#000" opacity="' + f(0.15 + 0.1 * k) + '"/>' + cupT(320, yy - 40 * (1 - k), lerp(86, 66, k), 1) + glove(352, yy + 10, 0.95, 10); }
  return backT(t, { on: on }) + pill("تعقيم", 200, 850, nk(u, 4, "بيعقّم") * (u < b ? 1 : 0), "#3f7fa3", 50) + pill("الكاس", 200, 850, (u - b - 0.2) / 0.35, "#b06a2a", 50);
});
// 5–6: القطاع: سحب الهوا والقبة
shot(5, C0(1.04), function (u, d, t) {
  var v = clamp((u - 0.35) / 1.2);
  return sec(t, { h: 30 * E0(v), w: 0.15, cup: 0, vac: v, pump: u }) + pill("الهوا بيتسحب", 320, 925, nk(u, 5, "الهوا"), "#3f7fa3", 50) + arrow(108, 560, 108, 400 + 12 * Math.sin(t * 6), "#3f7fa3", 14, E0((u - 0.4) / 0.5)) + arrow(532, 560, 532, 400 + 12 * Math.sin(t * 6), "#3f7fa3", 14, E0((u - 0.4) / 0.5));
});
shot(6, C0(1.08), function (u, d, t) {
  var v = E0((u - 0.2) / 1.0), k = E0((u - cue(6, "والجلد")) / 1.2), h = lerp(30, 150, k) + (k >= 1 ? 3 * Math.sin(t * 4) : 0);
  var s = sec(t, { h: h, w: 0.15 + 0.35 * k, cup: 0, vac: 1, red: 0.5 * k }) + dialP(112, 240, 1.0, 1 - 0.85 * v);
  [250, 320, 390].forEach(function (x, i) { s += op(k, arrow(x, 850, x, 740 - 10 * Math.sin(t * 5 + i), HOTM, 14, k)); });
  return s + pill("الضغط بيقل", 440, 215, nk(u, 6, "يقل"), "#3f7fa3", 40) + pill("زي القبة", 320, 925, nk(u, 6, "القبة") , HOTM, 54);
});
// 7: الشعيرات بتوسع
shot(7, C0(1.0), function (u, d, t) {
  var a = cue(7, "بيوسّع") - 0.1, w = E0((u - a) / 1.1), c = camK(u, [[0, 320, 522, 1.0], [0.9, 320, 560, 1.75], [d + 0.3, 320, 565, 1.95]]);
  return sec(t, { h: 150, w: 0.4 + 0.75 * w, cup: 0, vac: 1, red: 0.5 + 0.4 * w, sp: 0.35 + 0.1 * w, leak: 0.75 * E0((u - cue(7, "والدم")) / 1.2) }, c) + pill("الشعيرات بتوسع", 320, 230, nk(u, 7, "الشعيرات"), HOTM, 46) + pill("الدم بيتجمع", 320, 925, nk(u, 7, "يتجمع"), BRU, 50);
});
// 8: الاحمرار والدواير
shot(8, camMove([320, 570, 1.12], [320, 560, 1.2]), function (u, d, t) {
  var b = cue(8, "وبتظهر"), on = CP.map(function (p, i) { var q = E0((u - 0.15 - i * 0.12) / 0.45), k = E0((u - b - i * 0.1) / 0.8); return markT(p[0], p[1], 52, 0.4 * q + 0.6 * k) + op(1 - q, cupT(p[0], p[1] - 90 * q, 52 + 20 * q, 1)); }).join("");
  return backT(t, { red: E0(u / 0.8), on: on }) + pill("الدايرة الغامقة", 320, 880, nk(u, 8, "الدايرة"), BRU, 46) + (u > b ? ring(418, 500, 62, t, E0((u - b - 0.4) / 0.6)) : "");
});
// 9: سباح (شخصية عامة من ورا، من غير ملامح)
shot(9, camMove([320, 522, 1.0], [320, 515, 1.07]), function (u, d, t) {
  var s = bgC("#8fcbe0"), i, k = nk(u, 9, "كتف"), b = 6 * Math.sin(t * 2);
  for (i = 0; i < 26; i++) s += circle(hash(i) * 680 - 20, 150 + hash(i + 7) * 110, 22, ["#d98c6a", "#7a9ab0", "#d9b56a", "#8fa47e"][i % 4], false, 2.4);
  s += R(-600, 262, 1840, 46, "#f8f2e4", 4) + R(-600, 308, 1840, 1400, "#4fa9c9", 4); for (i = 0; i < 5; i++) for (var j = 0; j < 14; j++) s += R(-60 + j * 58, 352 + i * 150 + 4 * Math.sin(t * 3 + j), 44, 16, j % 2 ? "#e9533c" : "#fff", 2.6, 8);
  s += '<g transform="translate(320 ' + f(520 + b) + ')">' + [-1, 1].map(function (q) { var w = Math.sin(t * 2.4 + q) * 14; return P_("M" + q * 190 + " 130 C" + q * 280 + " 230 " + q * 270 + " 330 " + f(q * 300 + w) + " 440", INK, 92) + P_("M" + q * 190 + " 130 C" + q * 280 + " 230 " + q * 270 + " 330 " + f(q * 300 + w) + " 440", HS1, 82); }).join("");
  s += fs("M-62 60 C-80 96 -190 80 -232 140 C-250 250 -196 360 -178 620 H178 C196 360 250 250 232 140 C190 80 80 96 62 60 Z", HS1, 5) + P_("M0 110 C-4 260 4 400 0 600", HS2, 8) + P_("M-150 170 C-150 260 -110 310 -50 310 M150 170 C150 260 110 310 50 310", HS2, 6) + E(-94, -28, 15, 26, HS1, 5) + E(94, -28, 15, 26, HS1, 5) + fs("M-90 -20 C-98 -150 98 -150 90 -20 C88 50 50 84 0 84 C-50 84 -88 50 -90 -20 Z", HS1, 5) + fs("M-92 -14 C-100 -156 100 -156 92 -14 C40 6 -40 6 -92 -14 Z", "#2f4f8a", 5) + P_("M-60 -96 C-30 -118 20 -122 50 -106", "#7f9fd6", 8) + P_("M-92 4 H92", INK, 13);
  [[-150, 150], [-78, 190], [146, 148], [84, 196], [160, 240]].forEach(function (p, i) { s += markT(p[0], p[1], 34, E0((k - i * 0.35) * 1.2)); });
  s += '</g>'; for (i = 0; i < 4; i++) s += P_("M-60 " + (850 + i * 60) + Array(9).join(" q22 -20 44 0 t44 0").replace(/^/, ""), i % 2 ? "#bfe6f2" : "#2f87a8", 9, ' transform="translate(' + f(20 * Math.sin(t * 2 + i)) + ' 0)"');
  s = s.replace(/__/g, ""); s += op(0.55, R(-600, 840, 1840, 900, "#4fa9c9", 0));
  return s + pill("ريو 2016", 320, 925, nk(u, 9, "أولمبياد"), "#c9952a", 56);
});
// 10–11: خدوش سطحية، والكاس يرجع
shot(10, C0(1.05), function (u, d, t) {
  var a = cue(10, "يشيل") - 0.1, up = E0((u - a) / 0.6), b = cue(10, "ويعمل"), k = clamp((u - b) / 1.5), h = lerp(140, 26, up), i = Math.min(4, Math.floor(k * 5)), q = k * 5 - i, x = CUTX[i] + 26 * (k >= 1 ? 1 : 0), y = SP(x, 30 * Math.min(1, q), h)[1];
  var c = camK(u, [[b - 0.2, 320, 522, 1.0], [b + 0.7, 320, 600, 1.55]]);
  var s = sec(t, { h: h, w: 0.8, leak: 0.8, red: 0.7, cut: k, cup: up < 1 ? 620 * up : null, vac: 1 }, c);
  if (u > b - 0.4) s += G(320 + (x - 320) * c[2], 522 + (y - c[1]) * c[2] - 160 * (1 - E0((u - b + 0.4) / 0.4)), 1, scalpel(0, 0, 1.5, 24 + 6 * Math.sin(u * 14)) );
  if (u < a) s += wallClock(110, 260, 70, t * 3, 2);
  return s + pill("خدوش سطحية", 320, 925, nk(u, 10, "سطحية"), "#b06a2a", 52) + pill("مشرط معقّم", 215, 225, nk(u, 10, "بمشرط"), "#4c6b34", 38);
});
shot(11, C0(1.03), function (u, d, t) {
  var a = E0((u - 0.1) / 0.6), b = cue(11, "يسحب"), h = lerp(26, 130, E0((u - 0.7) / 0.9)), c = camK(u, [[0.8, 320, 522, 1.0], [2.2, 320, 560, 1.4]]);
  return sec(t, { h: h, w: 0.8, leak: 0.7, red: 0.7, cut: 1, ooze: u > b - 0.3 ? 1 : 0, lvl: 60 * E0((u - b) / 1.7), cup: 620 * (1 - a), vac: 1, sp: 0.5 }, c) + pill("شفط", 520, 215, nk(u, 11, "فالشفط"), "#3f7fa3", 50) + pill("شوية دم", 320, 925, nk(u, 11, "شوية"), HOTM, 54);
});
// 12: ينضف ويغطي
shot(12, camMove([320, 560, 1.25], [320, 560, 1.32]), function (u, d, t) {
  var a = cue(12, "يشيل") - 0.1, b = cue(12, "ينضف") - 0.1, c = cue(12, "ويغطيه") - 0.12, up = E0((u - a) / 0.55), w = clamp((u - b) / 0.9), x = 320 + 58 * Math.sin((u - b) * 9), y = 560 + 34 * Math.sin((u - b) * 14), p = E0((u - c) / 0.35);
  var on = markT(320, 560, 74, 1, 1, up * (1 - w)) + (up < 1 ? op(1 - up * up, cupT(320 + 40 * up, 560 - 170 * up, 74 + 30 * up, 1, { blood: 1 })) : "");
  if (u > b && u < c) on += gauze(x, y, 0.9, w) + glove(x + 14, y - 10, 0.9, 14);
  if (p > 0) on += G(320, 560 - 90 * (1 - p), 1, R(-98, -88, 196, 176, "#f3e3c6", 5, 18) + R(-66, -58, 132, 116, "#fffdf6", 4, 8) + P_("M-50 -40 L50 40 M-50 0 L10 48 M-10 -48 L50 0", "#e4dcc8", 4) + [-84, 84].map(function (q) { return dot(q, -50, 4, "#c9a878") + dot(q, 0, 4, "#c9a878") + dot(q, 50, 4, "#c9a878"); }).join("")) + sparkle(320, 560, t, p, 7, 150);
  return backT(t, { on: on }) + pill("تنضيف", 200, 835, u < c ? (u - b) / 0.35 : 0, "#3f7fa3", 48) + pill("ضمادة", 320, 845, (u - c) / 0.35, OKM, 48);
});
// 13: العلامات بتروح
shot(13, camMove([320, 522, 1.05], [320, 540, 1.1]), function (u, d, t) {
  var k = clamp((u - 0.2) / (d - 0.5)), n = Math.min(7, 1 + Math.floor(k * 7)), on = CP.map(function (p) { return markT(p[0], p[1], 52, 1 - 0.96 * k); }).join("");
  var s = backT(t, { on: on, red: 0.6 * (1 - k) }), q = wrap(k * 7, 0, 1);
  return s + G(510, 280, 1, R(-84, -84, 176, 190, INK, 0, 14) + R(-90, -92, 176, 190, "#fbf5e4", 5, 14) + R(-90, -92, 176, 52, HOTM, 4, 14) + T("يوم", -2, -53, 36, "#fff", 900) + T(String(n), -2, 62, 104, INK, 900), 3 * Math.sin(q * 6.28)) + pill("بتروح لوحدها", 320, 925, nk(u, 13, "بتروح"), OKM, 52);
});
// 14: دم فاسد؟
shot(14, C0(1.07), function (u, d, t) {
  var k = nk(u, 14, "دم"), s = room(t, "#e3d6c2", "#bfa47c", 880);
  s += manB(180, 470, 0.66, t, { hc: "#3a2a20", shirt: "#8a5a7a", worry: 0.6, gx: 0.8, stache: 1, talk: u % 1.2 < 0.7 }) + manB(480, 455, 0.66, t, { bald: 1, hc: "#a9a39a", beard: "#c9c4ba", shirt: "#6d7f8f", worry: 0.4, gx: -0.8, ph: 0.4 });
  s += manB(320, 600, 0.95, t, ob(PAT, { worry: 1, gx: 0.5, gy: 0.9, r: [[250, 330], [150, 290]] })) + cupG(440, 800, 1.1, { blood: 0.5 }) + [0, 1, 2, 3].map(function (i) { return cap([[492, 836 + i * 21], [424, 840 + i * 21]], 18, HS1, 3.4); }).join("");
  return s + cloud(320, 235, 1.35, "", k) + pbub(320, 262, k, T("دم فاسد؟", 0, 0, 58, HOTM, 900));
});
// 15: دم من الشعيرات
shot(15, C0(1.05), function (u, d, t) {
  var s = bgC(HS1) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>' + cupG(300, 790, 1.5, { blood: 0.55 }), i, g = bgC("#f7c9bd"), k = u / 0.4;
  for (i = 0; i < 26; i++) { var x = wrap(hash(i) * 520 + t * (22 + 20 * hash(i + 3)), 0, 560) - 280, y = hash(i + 11) * 500 - 250 + 8 * Math.sin(t * 1.6 + i); g += rbc(x, y, 34 + 8 * hash(i + 5), i * 31 + t * 12); }
  g += circle(-60 + 10 * Math.sin(t), 40, 50, "#eef0f7", false, 5) + dot(-74, 30, 17, "#8a86b8") + dot(-46, 40, 19, "#8a86b8") + dot(-62, 58, 14, "#8a86b8") + [0, 1, 2, 3].map(function (j) { return circle(90 + 30 * j, -120 + 50 * j + 6 * Math.sin(t * 2 + j), 9, "#f2dc9a", false, 3); }).join("");
  s += lens(290, 420, 232, g, k);
  return s + pill("دم فاسد", 495, 800, (u - 0.2) / 0.3, "#8a8070", 38) + crossMark(495, 796, 1.35, (u - 0.6) / 0.3) + pill("دم من الشعيرات", 320, 925, nk(u, 15, "الشعيرات"), HOTM, 50);
});
// 16: الكبد والكلى
shot(16, C0(1.0), function (u, d, t) {
  var a = cue(16, "الكبد"), b = cue(16, "والكلى"), k = E0((u - a + 0.6) / 0.6), c = camK(u, [[0.5, 320, 600, 0.88], [1.8, 320, 560, 1.7], [d + 0.3, 320, 565, 1.78]]), i, g = bgC("#dce6dc");
  var bd_ = '<g transform="translate(320 230) scale(.8)">' + bodyX(t, { org: k }) + '</g>' + manB(320, 230, 0.56, t, { hc: "#2a211d", beard: 1, bare: 1, sm: 1 }).replace(/(<g transform="translate\([^)]*\) scale\([^)]*\)">)<path[^>]*\/><path[^>]*\/>/, "$1");
  g += bd_;
  for (i = 0; i < 10; i++) { var q = wrap(t * 0.5 + i / 10, 0, 1); g += op(Math.sin(q * 3.14), circle(lerp(320 + 40 * Math.sin(i * 2), i % 2 ? 288 : 272 + (i % 4) * 46, q), lerp(390, 540, q), 5, q < 0.6 ? "#8a7a3a" : "#cfe6a0", false, 1.6)); }
  var s = camG(c, 320, 522, g);
  return s + lab(320 + (288 - c[0]) * c[2], 522 + (505 - c[1]) * c[2], 120, 250, "الكبد", HOTM, nk(u, 16, "الكبد"), 48) + lab(320 + (368 - c[0]) * c[2], 522 + (569 - c[1]) * c[2], 530, 800, "الكلى", HOTM, nk(u, 16, "والكلى"), 48) + pill("بينضّفوا جسمك", 320, 925, nk(u, 16, "السموم"), OKM, 50);
});
// 17: أمال الفايدة فين؟
shot(17, camMove([320, 522, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var s = room(t, "#d9e4dc", "#b98a5a", 760), i; for (i = 0; i < 14; i++) { var a = i / 14 * 6.283 + t * 0.2; s += op(0.4, fp("M320 600 L" + f(320 + 800 * Math.cos(a)) + " " + f(600 + 800 * Math.sin(a)) + " L" + f(320 + 800 * Math.cos(a + 0.22)) + " " + f(600 + 800 * Math.sin(a + 0.22)) + " Z", "#fff6d8")); }
  s += E(320, 842, 210, 34, "#8d6a44", 5) + cupG(320, 670, 2.0, { rot: 3 * Math.sin(t * 3) });
  return s + qMark(320, 290 + 12 * Math.sin(t * 4), u / 0.3, t, 1.75) + qMark(120, 430, (u - 0.2) / 0.3, t + 1, 0.8) + qMark(520, 430, (u - 0.35) / 0.3, t + 2, 0.8) + pill("الفايدة فين؟", 320, 925, nk(u, 17, "الفايدة"), INK, 56);
});
// 18: الدورة الدموية والعضلات
shot(18, C0(1.0), function (u, d, t) {
  var a = cue(18, "ويرخي") - 0.25, m = 1 - E0((u - a - 0.3) / 0.9), w = E0((u - cue(18, "ينشّط")) / 0.8), c = camK(u, [[0, 320, 590, 1.25], [a, 320, 700, 1.4], [a + 0.7, 320, 900, 1.35]]);
  var s = sec(t, { h: 40 + 40 * w, w: 0.2 + 0.7 * w, sp: 0.25 + 0.55 * w, red: 0.6 * w, mus: m, cup: 0, vac: 1 }, c);
  return s + pill("الدورة الدموية", 320, 230, u < a + 0.3 ? nk(u, 18, "الدورة") : 0, HOTM, 48) + pill("ممكن", 520, 320, u < a + 0.3 ? nk(u, 18, "ممكن") : 0, "#8a8070", 34) + pill("العضلات بترتخي", 320, 925, nk(u, 18, "العضلات"), OKM, 48);
});
// 19: تنضيف الكدمة ومواد بتهدي
function macro(x, y, s, t) { var P = [], i; for (i = 0; i < 12; i++) { var a = i / 12 * 6.283, r = 46 + 8 * Math.sin(t * 3 + i * 1.9); P.push([Math.cos(a) * r, Math.sin(a) * r]); } P.push(P[0]); return GB(x, y, s, fs(smooth(P) + " Z", "#f3f0fb", 4.4) + circle(8, 4, 19, "#a79fd0", false, 3) + dot(-20, -12, 4, INK) + dot(-4, -16, 4, INK) + P_("M-20 0 q8 7 16 0", INK, 3.4)); }
shot(19, C0(1.03), function (u, d, t) {
  var b = cue(19, "بيطلّع") - 0.1, e = cue(19, "تهدية"), k = clamp((u - 0.5) / (b + 0.4)), calm = E0((u - e) / 0.9), g = bgC(mix("#f0a596", "#f6cdb8", calm)), i, s;
  g += '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".35"/>' + op(1 - 0.8 * calm, '<circle cx="320" cy="560" r="' + f(330 + 12 * Math.sin(t * 5)) + '" fill="' + BRU + '" opacity=".35"/><circle cx="320" cy="560" r="' + f(210 + 10 * Math.sin(t * 5)) + '" fill="#d8382c" opacity=".3"/>');
  var M = [[190, 430], [450, 480], [260, 720], [470, 760]].map(function (p, i) { return [p[0] + 34 * Math.sin(t * 0.9 + i * 2), p[1] + 26 * Math.cos(t * 1.1 + i)]; });
  for (i = 0; i < 36; i++) { var x = 70 + hash(i) * 500, y = 300 + hash(i + 20) * 580, m = M[i % 4], q = E0(k * 1.5 * 2 - hash(i + 3) * 2); if (q < 1) g += op(1 - q * q, rbc(lerp(x, m[0], q), lerp(y, m[1], q), 19 * (1 - 0.5 * q), i * 40)); }
  M.forEach(function (m, i) { g += macro(m[0], m[1], 1.5, t + i); if (u > b) for (var j = 0; j < 6; j++) { var q = wrap((u - b) * 0.45 + j / 6, 0, 1), a = j * 1.05 + i; g += op(E0((u - b) / 0.5) * (1 - q), circle(m[0] + Math.cos(a) * (60 + 130 * q), m[1] + Math.sin(a) * (60 + 130 * q), 11, "#7fc26a", false, 3)); } });
  return g + pill("الكدمة", 320, 225, nk(u, 19, "الكدمة"), BRU, 48) + pill("مواد", 540, 330, nk(u, 19, "مواد"), "#5f9a4a", 40) + pill("ممكن تهدّي الالتهاب", 320, 925, nk(u, 19, "الالتهاب") + (u > e ? 0.3 : 0), OKM, 44);
});
// 20: وجع الضهر والرقبة، والأدلة
shot(20, C0(1.04), function (u, d, t) {
  var b = cue(20, "بس") - 0.15, k = E0((u - cue(20, "تخفف")) / 1.0), s, i;
  if (u < b) { var pu = 1 + 0.08 * Math.sin(t * 7); s = backT(t, { on: op(1 - 0.75 * k, [[320, 410, 95], [320, 800, 120]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(p[2] * pu) + '" fill="#e0321f" opacity=".5"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(p[2] * 0.55 * pu) + '" fill="#ffcf6a" opacity=".55"/>'; }).join("")) + cupT(222, 520, 46, 1) + cupT(418, 520, 46, 1) + cupT(236, 680, 46, 1) + cupT(404, 680, 46, 1) }); return s + pill("الرقبة", 520, 330, nk(u, 20, "والرقبة،"), HOTM, 44) + pill("الضهر", 500, 800, nk(u, 20, "الضهر"), HOTM, 44) + pill("ممكن تخفف", 320, 925, nk(u, 20, "تخفف"), OKM, 50); }
  var q = u - b; s = room(t, "#dfe6e4", "#b98a5a", 850);
  for (i = 0; i < 5; i++) s += G(200 + (i % 2) * 14, 800 - i * 74, pop((q - i * 0.07) / 0.3) || 0.01, R(-140, -34, 280, 66, "#fbf5e4", 4, 4) + P_("M-116 -14 H60 M-116 2 H90 M-116 18 H20", "#b9b2a4", 5), (i % 2 ? 3 : -3));
  s += lens(420 + 18 * Math.sin(t * 3), 560 + 12 * Math.cos(t * 3), 120, bgC("#fffdf6") + P_("M-80 -50 H80 M-80 -14 H40 M-80 22 H70 M-80 58 H10", INK, 9), q / 0.35);
  s += R(90, 240, 460, 62, "#fbf5e4", 5, 31) + R(98, 248, Math.max(1, 200 * E0((q - 0.2) / 0.6) + 6 * Math.sin(t * 5)), 46, "#e2a03a", 0, 23) + T("قوة الأدلة", 320, 215, 40, INK, 900);
  return s + pill("محتاجة أبحاث أقوى", 320, 925, nk(u, 20, "محتاجة"), "#b06a2a", 46);
});
// 21: مش بديل
shot(21, C0(1.05), function (u, d, t) {
  var k = E0((u - cue(21, "مش") + 0.1) / 0.6), a = -7 * (1 - k) * Math.sin(t * 2) + 9 * k + Math.sin(t * 3) * k, s = room(t, "#dbe6e2", "#b9a27c", 900), rr = a * 0.01745;
  s += fs("M296 880 L308 400 H332 L344 880 Z", "#b98a2c", 5) + R(210, 872, 220, 34, "#b98a2c", 5, 8) + G(320, 400, 1, R(-202, -12, 404, 24, "#d9a93c", 5, 12) + circle(0, 0, 24, "#b98a2c", false, 5), a);
  [[-1, 0], [1, 1]].forEach(function (p) { var x = 320 + p[0] * 196 * Math.cos(rr), y = 400 + p[0] * 196 * Math.sin(rr); s += P_("M" + f(x) + " " + f(y) + " L" + f(x - 74) + " " + f(y + 230) + " M" + f(x) + " " + f(y) + " L" + f(x + 74) + " " + f(y + 230), INK, 4) + (p[1] ? steth(x - 34, y + 170, 0.85) + pillB(x + 52, y + 178, 0.72) : cupG(x, y + 170, 0.78)) + fs("M" + f(x - 92) + " " + f(y + 228) + " H" + f(x + 92) + " C" + f(x + 80) + " " + f(y + 286) + " " + f(x - 80) + " " + f(y + 286) + " " + f(x - 92) + " " + f(y + 228) + " Z", "#e2b85a", 5); });
  return s + pill("ممكن تساعد", 155, 790, nk(u, 21, "تساعد"), OKM, 32) + pill("الدكتور والعلاج", 430, 270, nk(u, 21, "الدكتور"), "#3f7fa3", 34) + pill("مش بديل!", 320, 925, nk(u, 21, "بديل"), HOTM, 58);
});
// 22: مين يسأل الدكتور الأول
shot(22, C0(1.04), function (u, d, t) {
  var s = bgC("#e4dccb") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#grid)"/>', e = nk(u, 22, "اسأل"), i;
  var C = [["أنيميا", nk(u, 22, "أنيميا"), "#b8483e"], ["سيولة", nk(u, 22, "سيولة،"), "#a83a5a"], ["دوا سيولة", nk(u, 22, "أدوية"), "#b06a2a"], ["حامل", nk(u, 22, "حامل"), "#7a62a8"]];
  C.forEach(function (c, i) { var x = i % 2 ? 170 : 470, y = i < 2 ? 330 : 690, g = "";
    if (i === 0) { g = rbc(-40, -40, 38, 20) + op(0.55, rbc(44, -10, 34, -20)) + op(0.35, rbc(-26, 34, 30, 50)); }
    if (i === 1) { g = dropS(0, -34, 1.9, BLD); for (var j = 0; j < 3; j++) { var q = wrap(t * 0.8 + j / 3, 0, 1); g += op(1 - q, dropS((j - 1) * 46, 20 + 40 * q, 0.6, BLD)); } }
    if (i === 2) g = pillB(-34, -20, 0.95) + G(56, 20, 1, R(-34, -16, 68, 32, "#f8f2e4", 4, 16) + R(0, -16, 34, 32, HOTM, 4, 16), 28 + 5 * Math.sin(t * 3));
    if (i === 3) g = G(0, -14, 0.82, E(0, -92, 34, 38, "#f2c7a6", 4) + fs("M-42 -84 C-50 -146 50 -146 42 -84 C54 -50 40 -40 32 -70 C10 -100 -10 -100 -30 -72 C-40 -40 -54 -50 -42 -84 Z", "#4a2f22", 4) + fs("M-34 -52 C-70 -36 -60 20 -58 96 H70 C100 60 90 0 48 -8 C46 -30 44 -46 34 -52 Z", "#8f78bd", 5) + heart(38, 34, 0.9 + 0.12 * Math.sin(t * 6), "#e9707a") + P_("M-44 -20 C-50 30 -10 52 30 58", "#6d579a", 15));
    s += pbub(x, y, c[1], card(-138, -150, 276, 316) + R(-138, 92, 276, 74, c[2], 4, 14) + T(c[0], 0, 144, 40, "#fff", 900) + g); });
  if (e > 0) s += pbub(320, 520, e, circle(5, 7, 92, INK, false, 0) + circle(0, 0, 92, "#cfe3e0", false, 6) + clipD("M-89 0 A89 89 0 1 0 89 0 A89 89 0 1 0 -89 0 Z", manB(0, -8, 0.58, t, ob(DOCH, { sm: 1 })))) ;
  return s + pill("اسأل الدكتور الأول", 320, 925, e, "#3f7fa3", 44);
});
// 23: مش على جلد مجروح
shot(23, C0(1.06), function (u, d, t) {
  var a = nk(u, 23, "جرح"), b = nk(u, 23, "التهاب"), n = (u - 0.35) / 0.3, s = bgC(HS1) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>', i;
  s += '<ellipse cx="210" cy="560" rx="120" ry="150" fill="#d8583f" opacity=".45"/>' + fs("M176 440 C214 490 190 560 236 610 C250 640 232 676 246 700 C206 664 214 620 184 576 C160 530 186 490 176 440 Z", "#a5281f", 5) + P_("M166 470 l52 -14 M160 540 l60 -10 M184 600 l58 -16 M206 660 l52 -14", "#6d1a14", 5);
  s += op(0.55 + 0.2 * Math.sin(t * 5), '<circle cx="452" cy="570" r="150" fill="#e0402c" opacity=".6"/>'); for (i = 0; i < 16; i++) s += circle(452 + Math.cos(i * 2.4) * (24 + i * 7), 570 + Math.sin(i * 2.4) * (24 + i * 7), 9 + 5 * hash(i), "#c9342a", false, 2.6);
  s += cupG(330, 285 + 16 * Math.sin(t * 5), 1.15) + noS(330, 280, 128, n);
  return s + pill("جرح", 200, 790, a, HOTM, 52) + pill("التهاب", 460, 790, b, HOTM, 52) + pill("بلاش هنا", 320, 925, n, INK, 56);
});
// 24: متكررهاش
shot(24, C0(1.04), function (u, d, t) {
  var b = cue(24, "لأن"), k = clamp((u - 0.1) / (b - 0.2)), z = clamp((u - b) / 2.0), s = room(t, "#ecdfca", "#c2a479", 960), i;
  s += card(40, 150, 560, 300) + R(40, 150, 560, 56, HOTM, 4, 12) + T("جدول الشهر", 320, 192, 36, "#fff", 900);
  for (i = 0; i < 12; i++) { var x = 90 + (i % 6) * 92, y = 268 + Math.floor(i / 6) * 112; s += R(x - 38, y - 44, 76, 94, "#fffdf6", 3, 8) + pbub(x, y + 8, k * 5 - i * 0.36, cupG(0, 0, 0.36, { blood: 0.4 })); }
  s += manB(195, 640, 0.92, t, ob(PAT, { pale: z > 0.35, worry: z > 0.35 ? 1 : 0.2, lid: 1, tilt: -8 * z, gy: z }));
  s += R(430, 520, 130, 370, "#eaf3f4", 5, 26) + R(438, lerp(545, 780, z), 114, 337 - lerp(545, 780, z) + 545, BLD, 0, 16) + R(430, 520, 130, 370, "none", 5, 26); for (i = 0; i < 4; i++) s += line(430, 600 + i * 70, 460, 600 + i * 70, INK, 4);
  if (z > 0) for (i = 0; i < 3; i++) { var q = wrap(t * 0.9 + i / 3, 0, 1); s += op(1 - q, dropS(495, 910 + 90 * q, 0.75, BLD)); }
  return s + crossMark(320, 320, 2.6, nk(u, 24, "بعض،")) + pill("أنيميا", 320, 925, nk(u, 24, "أنيميا"), HOTM, 58);
});
// 25: معالج متدرب، مشرط جديد، كاسات مرة واحدة
shot(25, C0(1.05), function (u, d, t) {
  var a = cue(25, "ومشرط") - 0.12, b = cue(25, "وكاسات") - 0.12, s, q, k;
  if (u < a) { s = room(t, "#d8e5e1", "#b9a27c", 900) + R(400, 180, 190, 150, "#fbf5e4", 6, 4) + T("شهادة", 495, 236, 38, "#8a6420", 900) + P_("M430 262 H560 M430 284 H540", "#b9b2a4", 5) + circle(560, 312, 20, "#d9a93c", false, 4) + manB(290, 470, 1.2, t, ob(DOCH, { sm: 1, r: [[270, 380], [150, 300 + 8 * Math.sin(t * 4)]], glv: GLV })); s += R(200, 800, 110, 66, "#fbf5e4", 4, 8) + T("معالج", 255, 845, 32, INK, 900); return s + check(105, 270, nk(u, 25, "متدرب")) + pill("معالج متدرب", 320, 925, nk(u, 25, "متدرب"), OKM, 54); }
  if (u < b) { q = u - a; k = E0((q - 0.5) / 0.6); s = bgC("#dfe8ea") + G(320, 580 - 90 * k, 1, scalpel(-16, 170, 1.7, 0)); s += fs("M200 " + f(520) + " H440 V900 H200 Z", "#f8f6ee", 5) + R(200, 640, 240, 90, "#7fb0a8", 0) + T("معقّم", 320, 700, 54, "#fff", 900) + P_("M200 640 H440 M200 730 H440", INK, 4); s += '<g transform="translate(' + f(-60 * k) + ' ' + f(-30 * k) + ') rotate(' + f(-34 * k) + ' 200 520)">' + fs("M200 520 V360 H440 V520 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 Z", "#f8f6ee", 5) + '</g>'; return s + glove(430, 800, 1.1, -30) + sparkle(320, 420, t, k, 7, 190) + pill("مشرط جديد قدامك", 320, 925, nk(u, 25, "جديد"), OKM, 50); }
  q = u - b; k = clamp((q - 0.55) / 0.8); s = room(t, "#e4e0d2", "#b9a27c", 900);
  s += (k >= 1 ? G(330, 600, 1, cupG(0, 0, 0.95, { blood: 0.35 }), 160) : "") + (k < 1 ? G(lerp(250, 320, k), 330 + 60 * k - 130 * Math.sin(k * 3.14) + 380 * k * k, 1, cupG(0, 0, 0.95, { blood: 0.35 }), 160 * k) : "") + fs("M200 640 H440 L416 930 H224 Z", "#e2b23c", 6) + R(184, 610, 272, 38, "#c9952a", 6, 8) + T("⚠", 320, 830, 110, INK, 900) + (k >= 1 ? "" : "");
  return s + pbub(520, 300, nk(u, 25, "لمرة"), circle(0, 0, 76, HOTM, false, 6) + T("1", 0, 34, 96, "#fff", 900)) + pill("مرة واحدة بس", 320, 925, nk(u, 25, "واحدة"), OKM, 54);
});
// 26: المدينة قديمًا (أماكن بس، من غير أشخاص)
function madina(t) {
  var s = duskSky(t, "#e98f5a", "#f9dfa8") + '<circle cx="320" cy="560" r="190" fill="url(#glowW)" opacity=".9"/>' + circle(320, 560, 74, "#fff0b8", false, 0).replace(/stroke="[^"]*"/, ""), i;
  s += fs("M-100 690 C40 560 150 600 240 660 C360 560 470 540 760 680 V1100 H-100 Z", "#c98f62", 4) + fs("M-100 740 C100 670 400 700 760 730 V1300 H-100 Z", "#d9ab74", 4);
  s += palm(70, 780, 1.15, t) + palm(570, 770, 1.3, t + 1) + mud(120, 800, 130, 120, "#cf9e6c") + mud(390, 800, 140, 130, "#c79462") + palm(330, 800, 0.95, t + 2) + mud(20, 890, 170, 150, "#dbad7a") + mud(440, 900, 180, 165, "#d5a570") + mud(210, 870, 150, 100, "#cf9e6c");
  for (i = 0; i < 4; i++) { var x = wrap(t * 22 + i * 90, 0, 760) - 60, y = 330 + i * 34 + 8 * Math.sin(t * 2 + i), w = 9 * Math.sin(t * 9 + i); s += P_("M" + f(x - 16) + " " + f(y - w) + " Q" + f(x - 6) + " " + f(y - 6) + " " + f(x) + " " + f(y) + " Q" + f(x + 6) + " " + f(y - 6) + " " + f(x + 16) + " " + f(y - w), INK, 4); }
  return s + fs("M-100 940 C200 900 460 930 760 910 V1500 H-100 Z", "#e3bc86", 4);
}
shot(26, camMove([320, 500, 1.0], [320, 560, 1.12]), function (u, d, t) { return madina(t) + pill("هل النبي ﷺ عمل الحجامة؟", 320, 235, nk(u, 26, "النبي"), "#2f5a45", 35); });
// 27: صحيح البخاري وصاع التمر
shot(27, C0(1.05), function (u, d, t) {
  var b = cue(27, "فأمر") - 0.12, k = E0((u - 0.2) / 0.5), s = bgC("#3d4a3e") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>', i;
  if (u < b) {
    s += lantern(110, 300, 0.9, t) + lantern(530, 300, 0.9, t + 1) + R(-600, 800, 1840, 900, "#7d5a38", 6) + E(320, 830, 250, 40, "#6a4a2c", 0);
    s += G(320, 590, 1.05 + 0.02 * Math.sin(t * 2), R(-168, -218, 350, 440, INK, 0, 12) + R(-150, -206, 316, 414, "#f8f0dc", 4, 6) + P_("M160 -190 V196 M154 -190 V196", "#cdbf9f", 3) + R(-176, -222, 336, 440, "#2f6a4c", 6, 12) + '<rect x="-154" y="-200" width="292" height="396" rx="8" fill="none" stroke="#d9b14a" stroke-width="6"/>' + G(-8, -4, 1, circle(0, 0, 118, "#f3e6c0", false, 5) + T("صحيح", 0, -14, 62, "#2f4a34", 900) + T("البخاري", 0, 58, 58, "#2f4a34", 900)) + [[-128, -172], [112, -172], [-128, 168], [112, 168]].map(function (p) { return star(p[0], p[1], 15, "#d9b14a"); }).join(""), 2 * Math.sin(t * 1.4));
    return s + check(320, 260, nk(u, 27, "ثابت")) + pill("ثابت", 320, 925, nk(u, 27, "ثابت"), OKM, 60);
  }
  var q = u - b; s = bgC("#e9d3a5") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>' + palm(80, 800, 1.5, t) + palm(560, 800, 1.5, t + 1) + R(-600, 790, 1840, 900, "#d0a06a", 5) + E(320, 860, 250, 40, "#b98a5a", 0) + dates(320, 740, 1.5);
  for (i = 0; i < 7; i++) { var p = clamp((q - i * 0.12) / 0.5); if (p < 1) s += E(230 + i * 30, lerp(250, 640, p * p), 22, 14, i % 2 ? "#7a3f1e" : "#9a5a2a", 3); }
  return s + pill("صاع من تمر", 320, 925, nk(u, 27, "بصاع"), "#7a4a22", 56) + sparkle(320, 660, t, E0(q / 0.5), 7, 270);
});
// 28: وهو محرم
shot(28, camMove([320, 500, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = duskSky(t, "#7fb4cf", "#f3e3bd"), k = nk(u, 28, "راسه"), i;
  s += fs("M-100 560 C20 400 130 420 220 520 C330 400 460 380 760 560 V1000 H-100 Z", "#b9946c", 4) + fs("M-100 620 C160 570 460 580 760 610 V1300 H-100 Z", "#e6cfa0", 4);
  s += fs("M226 400 L352 372 L430 404 V608 L352 640 L226 612 Z", "#22201f", 5) + fp("M352 372 L430 404 V608 L352 640 Z", "#343130") + P_("M226 452 L352 430 L430 456", "#d9b14a", 13) + R(286, 520, 32, 88, "#d9b14a", 3, 2) + P_("M352 372 V640", INK, 4);
  s += mud(20, 690, 120, 80, "#cf9e6c") + mud(500, 690, 130, 90, "#cf9e6c") + palm(120, 710, 0.7, t);
  s += fs("M40 800 L600 780 L660 1200 H-20 Z", "#8a3f35", 5) + P_("M64 830 L586 812 M56 864 L594 846", "#e2b85a", 7);
  s += G(190, 900, 1, R(-120, -46, 240, 44, "#fffdf6", 5, 14) + R(-126, -4, 252, 50, "#f6f2e6", 5, 14) + P_("M-90 -24 H80 M-94 20 H84", "#d5cdb9", 4)) + horn(450, 880 + 3 * Math.sin(t * 2), 1.35, -8);
  return s + pill("مُحرِم", 190, 800, nk(u, 28, "مُحرِم"), "#2f5a45", 44) + pill("احتجم في راسه من وجع", 320, 235, k, "#2f5a45", 36);
});
// 29: الحديث الأول
function hbg(t) { var s = bgC("#25473a") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".6"/>', i; for (i = 0; i < 12; i++) s += op(0.25 + 0.2 * Math.sin(t * 2 + i), star(hash(i) * 640, 140 + hash(i + 30) * 880, 12, "#e2c26a")); return s; }
shot(29, C0(1.05), function (u, d, t) {
  var k = nk(u, 29, "«إن"), h = nk(u, 29, "الحجامة»."), s = hbg(t) + lantern(110, 300, 0.95, t) + lantern(530, 300, 0.95, t + 1.3);
  s += pbub(320, 250, nk(u, 29, "صلى"), circle(0, 0, 84, "#fbf5e4", false, 6) + T("ﷺ", 0, 30, 96, "#2f4a34", 700));
  s += hcard(["«إنَّ أمثلَ ما", "تداويتُم به", "الحجامةُ…»"], 420, 62, k, 540) + E(320, 990, 300, 44, "#1b362c", 0) + horn(200, 900, 1.15, -6) + cupG(440, 900, 1.0 + 0.05 * Math.sin(t * 4) * (h > 0 ? 1 : 0)) + sparkle(440, 890, t, E0(h), 6, 100);
  return s;
});
// 30: الشفاء في ثلاثة
shot(30, C0(1.04), function (u, d, t) {
  var a = nk(u, 30, "شربة"), b = nk(u, 30, "وشرطة"), c = nk(u, 30, "وكيّة"), n = nk(u, 30, "وأنهى"), s = hbg(t);
  s += hcard(["«الشفاءُ في ثلاثة»"], 150, 56, nk(u, 30, "«الشفاء"), 520);
  var pan = function (y, k, col, tx, inner) { return pbub(320, y, k, R(-274, -98, 560, 208, INK, 0, 22) + R(-280, -106, 560, 208, "#fbf5e4", 5, 22) + R(-280, -106, 190, 208, col, 5, 22) + '<g transform="translate(-185 0)">' + inner + '</g>' + T(tx, 95, 22, 54, INK, 900)); };
  s += pan(425, a, "#f7dfa4", "شربة عسل", honey(-10, 44, 0.62, t)) + pan(660, b, "#e9c0a8", "شرطة محجم", cupG(-20, 14, 0.8, { blood: 0.4 }) + scalpel(50, 62, 0.62, 16)) + pan(895, c, "#f3b98a", "كيّة نار", fire(0, 26, 1.9, t));
  return s + (n > 0 ? noS(135, 895, 82, n) + pill("نهى عن الكي", 415, 982, n, HOTM, 40) : "");
});
// 31: من أفضل ما كانوا بيتداووا بيه
shot(31, C0(1.07), function (u, d, t) {
  var k = nk(u, 31, "أفضل"), s = bgC("#cf9e6c") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>' + fs("M90 1100 V420 Q90 170 320 170 Q550 170 550 420 V1100 Z", "#8d6440", 7), i;
  [470, 760, 1000].forEach(function (y) { s += R(96, y, 448, 24, "#5e432b", 5, 4); });
  s += honey(190, 420, 0.6, t) + dates(430, 420, 0.6) + G(180, 690, 1, fs("M-46 -40 C-66 0 -60 60 -40 70 H40 C60 60 66 0 46 -40 Z", "#7f9a6a", 5) + R(-34, -62, 68, 24, "#b98a5a", 4, 5) + T("أعشاب", 0, 30, 28, "#fff", 900)) + G(460, 690, 1, fs("M-46 -40 C-66 0 -60 60 -40 70 H40 C60 60 66 0 46 -40 Z", "#6a86a0", 5) + R(-34, -62, 68, 24, "#b98a5a", 4, 5) + T("زيت", 0, 30, 34, "#fff", 900));
  s += '<circle cx="320" cy="700" r="' + f(150 + 12 * Math.sin(t * 4)) + '" fill="url(#glowW)" opacity="' + f(E0(k)) + '"/>' + horn(320, 690 - 20 * E0(k), 1.0 + 0.45 * E0(k), 4 * Math.sin(t * 2)) + sparkle(320, 670, t, E0(k), 8, 140);
  s += horn(190, 945, 0.9, 0) + cupG(330, 940, 0.75) + gauze(465, 965, 0.8);
  return s + lantern(320, 330, 0.75, t) + pill("من أفضل العلاجات", 320, 600, k, "#2f5a45", 42).replace("translate(320.0 600.0)", "translate(320.0 860.0)");
});
// 32: سنة، واعملها صح
shot(32, C0(1.06), function (u, d, t) {
  var s = room(t, "#d8e5dc", "#b9a27c", 900), a = nk(u, 32, "سُنّة"), b = nk(u, 32, "اعملها"), c = nk(u, 32, "أمينة"), y = 740 + 7 * Math.sin(t * 6);
  
  s += manB(150, 500, 0.92, t, ob(PAT, { sm: 1, gx: 0.8 })) + manB(490, 480, 0.92, t, ob(DOCH, { sm: 1, gx: -0.8, ph: 0.5 }));
  s += cap([[60, 830], [170, 850], [312, y]], 66, "#5f8f6a", 4) + cap([[582, 820], [490, 850], [356, y]], 66, "#f6f4ec", 4) + cap([[292, y + 4], [330, y]], 46, HS1, 4) + cap([[372, y + 2], [322, y + 12]], 44, "#e3ab85", 4) + P_("M318 " + f(y - 12) + " l16 30 M334 " + f(y - 14) + " l16 30", HS2, 4);
  return s + pill("سُنّة عن النبي ﷺ", 320, 235, a, "#2f5a45", 46) + check(320, 350, b) + pill("اعملها صح", 175, 925, b, OKM, 42) + pill("إيد أمينة", 485, 925, c, "#3f7fa3", 42) + sparkle(320, 740, t, E0(c), 6, 110);
});
// 33: المتابعة
shot(33, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(33, "لايك") - 0.15, tap = cue(33, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
