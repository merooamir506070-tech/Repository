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
// ══ دعامة العضو الهيدروليكية (نسخة ٢): ستايل «شاشة أشعة» غامق، خطوط مضيئة. العالم 640×1045، النص (320, 522) ══
var CY = "#2a2622", CYD = "#46698a", AMB = "#c4532c", RED = "#c8463c", REDD = "#7c2531", GRN = "#6b7d3c", YEL = "#e0a92e", SAL = "#6fa8d6", SIL = "#e3e6e6", DIM = "#8a8070", DK = "#2a2622", WALLN = "#eadfc8", FLOORN = "#d9c6a2", BODYC = "#f5e2d2", SKINP = "#efc6ae", SCRC = "#e9bd9e", BLADC = "#f1d98a", DEV = "#eef4f6";
function lineO(d, col, w) { return pth(d, INK, w + 2.6) + pth(d, col, w); }
function neon(inner) { return inner; }
function pth(d, stroke, w, fill, ex) { return '<path d="' + d + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" fill="' + (fill || "none") + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function glow(x, y, r, id, o) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (id || "glowC") + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
// كروت وتاجات بالستايل الغامق
function xMark(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, '<circle r="44" fill="#f8e1dc" stroke="' + INK + '" stroke-width="3"/>' + pth("M-18 -18 L18 18 M18 -18 L-18 18", RED, 9))); }
function scanBg(t) { return paper(); }
function frameHudX(x, y, w, h, col) { col = col || CY; var c = 26, d = "M" + x + " " + (y + c) + " V" + y + " H" + (x + c) + " M" + (x + w - c) + " " + y + " H" + (x + w) + " V" + (y + c) + " M" + (x + w) + " " + (y + h - c) + " V" + (y + h) + " H" + (x + w - c) + " M" + (x + c) + " " + (y + h) + " H" + x + " V" + (y + h - c); return neon(pth(d, col, 3)); }

// ══ القطاع المشترك: صورة أشعة أمامية لنص الجسم التحتاني ══
// o: dev(إظهار الدعامة) cyl res pump tubes / fill(مليان المحلول جوه الاسطوانتين) / e(الانتصاب 0..1) / blood(دم طبيعي) / flow(+1 للأمام، -1 للرجوع)
//    art artBad nerve nerveBad / hl("res","pump","cyl","blad") / press / inc(جرح) / nat(إظهار الاسطوانتين الطبيعيين)
var BASE = [320, 672];
var TUBE_RP = [[410, 594], [432, 652], [428, 730], [402, 792], [384, 812]];
var TUBE_PC1 = [[372, 818], [352, 772], [336, 716], [330, 684]];
var TUBE_PC2 = [[372, 818], [344, 778], [318, 722], [310, 684]];
function bodyScan(t, o) {
  o = o || {}; var s = "", e = clamp(o.e || 0), fill = clamp(o.fill == null ? 0 : o.fill);
  // الجسم
  var body = "M200 100 C196 220 190 300 186 360 C178 430 150 500 148 580 C148 700 160 820 176 1100 L300 1100 C304 900 310 800 320 760 C330 800 336 900 340 1100 L464 1100 C480 820 492 700 492 580 C490 500 462 430 454 360 C450 300 444 220 440 100 Z";
  s += '<path d="' + body + '" fill="' + BODYC + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + body + '" fill="url(#hatch)" opacity=".35"/>';
  s += E(320, 330, 7, 10, "none", 2, ' opacity=".7"');
  // العضم (الحوض)
  var bn = function (d) { return '<path d="' + d + '" fill="' + BONE + '" stroke="' + INK + '" stroke-opacity=".75" stroke-width="1.8"/><path d="' + d + '" fill="url(#hatch)" opacity=".5"/>'; };
  s += bn("M300 455 C268 418 222 392 196 414 C176 440 186 500 214 540 C236 570 262 598 282 628 L300 612 C296 560 304 500 300 455 Z");
  s += bn("M340 455 C372 418 418 392 444 414 C464 440 454 500 426 540 C404 570 378 598 358 628 L340 612 C344 560 336 500 340 455 Z");
  s += bn("M298 452 L342 452 L336 560 L320 600 L304 560 Z");
  s += bn("M244 610 C268 600 300 606 316 628 L316 660 C296 668 268 674 250 666 C238 650 236 624 244 610 Z") + bn("M396 610 C372 600 340 606 324 628 L324 660 C344 668 372 674 390 666 C402 650 404 624 396 610 Z");
  s += E(272, 640, 12, 16, BODYC, 1.4) + E(368, 640, 12, 16, BODYC, 1.4);
  s += bn("M214 600 A26 26 0 1 1 214 601 Z") + bn("M426 600 A26 26 0 1 1 426 601 Z") + bn("M196 620 L226 618 L238 1100 L204 1100 Z") + bn("M444 620 L414 618 L402 1100 L436 1100 Z");
  // الشرايين والأعصاب
  if (o.art) { var ac = o.artBad ? mix("#c8463c", "#e6c8c0", 0.45 + 0.25 * Math.sin(t * 5)) : RED, aw = o.artBad ? 2.6 : 5;
    var A1 = [[320, 300], [314, 380], [270, 450], [262, 540], [296, 626], [312, 672]], A2 = [[320, 300], [326, 380], [370, 450], [378, 540], [344, 626], [328, 672]];
    s += op(o.art, lineO(smooth(A1), ac, aw) + lineO(smooth(A2), ac, aw) + (o.artBad ? "" : flow(A1, t, 6, "#ffe1dc", 0.5, 2.6, 1, "none") + flow(A2, t + 0.3, 6, "#ffe1dc", 0.5, 2.6, 1, "none")));
    if (o.artBad) [[268, 470], [374, 470], [290, 610], [350, 610]].forEach(function (p, i) { s += op(o.art, E(p[0], p[1], 7, 5, "#c9a35a", 1.4)); }); }
  if (o.nerve) { var N1 = [[316, 470], [300, 540], [296, 600], [306, 650], [316, 672]], N2 = [[324, 470], [340, 540], [344, 600], [334, 650], [324, 672]], nc = o.nerveBad ? "#c9b98a" : YEL;
    var dash = o.nerveBad ? ' stroke-dasharray="14 10"' : "";
    s += op(o.nerve, pth(smooth(N1), INK, 5.6, "none", dash) + pth(smooth(N2), INK, 5.6, "none", dash) + pth(smooth(N1), nc, 3.2, "none", dash) + pth(smooth(N2), nc, 3.2, "none", dash));
    if (!o.nerveBad) { var q1 = along(N1, (t * 0.6) % 1), q2 = along(N2, (t * 0.6 + 0.5) % 1); s += op(o.nerve, glow(q1[0], q1[1], 16, "glowA") + glow(q2[0], q2[1], 16, "glowA")); }
    else { for (var z = 0; z < 4; z++) { var zz = along(N1, 0.3 + z * 0.15); s += op(o.nerve * (0.5 + 0.5 * Math.sin(t * 14 + z)), pth("M" + f(zz[0] - 8) + " " + f(zz[1]) + " l6 -6 l4 8 l6 -6", AMB, 2)); } } }
  // المثانة
  s += (o.hl == "blad" ? glow(320, 575, 90, "glowA", 0.6) : "") + E(320, 575, 52, 40, BLADC, 2.4) + '<ellipse cx="320" cy="575" rx="52" ry="40" fill="url(#hatch)" opacity=".5"/>';
  // الكيس والخصيتين
  s += E(320, 800, 80, 60, SCRC, 2.4) + '<ellipse cx="320" cy="800" rx="80" ry="60" fill="url(#hatch)" opacity=".45"/>' + E(282, 796, 18, 25, "#efcfb8", 1.8) + E(358, 778, 17, 23, "#efcfb8", 1.8);
  // الخزان
  var dv = o.dev == null ? 0 : o.dev, rk = clamp(o.res == null ? dv : o.res), pk = clamp(o.pump == null ? dv : o.pump), ck = clamp(o.cyl == null ? dv : o.cyl), tk = clamp(o.tubes == null ? dv : o.tubes);
  if (tk > 0) s += op(tk, lineO(smooth(TUBE_RP), SIL, 4) + lineO(smooth(TUBE_PC1), SIL, 3.4) + lineO(smooth(TUBE_PC2), SIL, 3.4));
  if (o.flow && tk > 0) { var fw = o.flow > 0; var P1 = fw ? TUBE_RP : TUBE_RP.slice().reverse(), P2 = fw ? TUBE_PC1 : TUBE_PC1.slice().reverse(), P3 = fw ? TUBE_PC2 : TUBE_PC2.slice().reverse();
    s += flow(P1, t, 5, SAL, 0.9, 5, 1, "none") + flow(P2, t, 4, SAL, 0.9, 4.4, 1, "none") + flow(P3, t + 0.12, 4, SAL, 0.9, 4.4, 1, "none"); }
  if (rk > 0) { var lv = 1 - fill * 0.85; s += op(rk, (o.hl == "res" ? glow(412, 560, 90, "glowC", 0.9) : "") + G(412, 560, pop(rk), circle(0, 0, 34, DEV, false, 0) + clipD("M-34 0 A34 34 0 1 0 34 0 A34 34 0 1 0 -34 0 Z", '<path d="M-40 ' + f(34 - 68 * lv + Math.sin(t * 3) * 2) + ' q20 ' + f(-5 * Math.sin(t * 4)) + ' 40 0 t40 0 V40 H-40 Z" fill="' + SAL + '" opacity=".75"/>') + '<circle r="34" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + E(-12, -14, 8, 5, "#fff", 0, ' opacity=".45"'))); }
  if (pk > 0) { var sq = clamp(o.press || 0); s += op(pk, (o.hl == "pump" ? glow(378, 826, 70, "glowC", 0.9) : "") + G(378, 826, pop(pk), E(0, 2, 16 * (1 - 0.3 * sq), 18, SAL, 2.4) + R(-7, -22, 14, 8, ORANGE, 1.6, 2) + E(-5, -4, 4, 6, "#fff", 0, ' opacity=".4"'))); }
  // العضو
  var sy = lerp(1, -0.62, e) * lerp(1, 1.12, e), sx = lerp(1, 1.14, e), Lp = 150;
  var pen = "M-29 0 C-31 60 -30 110 -26 " + (Lp - 20) + " C-22 " + (Lp + 8) + " 22 " + (Lp + 8) + " 26 " + (Lp - 20) + " C30 110 31 60 29 0 Z";
  var inner = '<path d="' + pen + '" fill="' + SKINP + '"/><path d="' + pen + '" fill="url(#hatch)" opacity=".35"/>' + pth("M-25 " + (Lp - 26) + " Q0 " + (Lp - 14) + " 25 " + (Lp - 26), INK, 1.6, "none", ' opacity=".6"');
  var nat = o.nat == null ? (ck > 0 ? 1 - ck : 1) : o.nat, bl = clamp(o.blood || 0);
  if (nat > 0) inner += op(nat, R(-24, 6, 21, Lp - 36, mix("#ecc0b8", "#c8463c", bl), 1.6, 10) + R(3, 6, 21, Lp - 36, mix("#ecc0b8", "#c8463c", bl), 1.6, 10) + (bl > 0.05 ? dots(t, -22, 10, 44, Lp - 44, Math.round(14 * bl), "#ffe1dc", 18) : ""));
  if (ck > 0) { var cyl = function (x0) { var h = Lp - 34, fh = h * fill; return '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="' + DEV + '"/>' + '<rect x="' + f(x0 + 2) + '" y="' + f(8 + h - fh) + '" width="16" height="' + f(Math.max(0, fh - 4)) + '" rx="8" fill="' + SAL + '" opacity=".85"/>' + '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="none" stroke="' + INK + '" stroke-width="2"/>'; };
    inner += op(ck, (o.hl == "cyl" ? '<rect x="-34" y="0" width="68" height="' + (Lp - 20) + '" rx="30" fill="url(#glowC)"/>' : "") + G(0, 0, 1, cyl(-24) + cyl(4)) ); }
  s += '<g transform="translate(' + BASE[0] + ' ' + BASE[1] + ') scale(' + f(sx) + ' ' + f(sy) + ')">' + inner + pth(pen, INK, 2.6 / Math.max(0.3, Math.abs(sy))) + '</g>';
  if (Math.abs(sy) < 0.35) s += op(1 - Math.abs(sy) / 0.35, E(320, 672 + sy * 60, 30 * sx, 24, SKINP, 2.4));
  if (o.inc) s += op(o.inc, neon(pth("M300 " + f(706) + " Q320 714 342 706", RED, 3, "none", ' stroke-dasharray="7 6"')));
  return s;
}

// ══ الدعامة لوحدها (رسم هندسي): o.fill o.flow o.parts([1,1,1]) ══
function deviceBP(x, y, s, t, o) {
  o = o || {}; var P = o.parts || [1, 1, 1], fill = clamp(o.fill || 0), g = "";
  var R1 = [[110, -96], [132, -20], [120, 60], [96, 132]], C1 = [[70, 172], [-10, 180], [-80, 150], [-90, 118]], C2 = [[70, 172], [-40, 200], [-118, 160], [-128, 118]];
  var tb = o.tubes == null ? 1 : clamp(o.tubes); if (tb > 0) g += op(tb, lineO(smooth(R1), SIL, 6) + lineO(smooth(C1), SIL, 5) + lineO(smooth(C2), SIL, 5));
  if (o.flow) { var fw = o.flow > 0; g += flow(fw ? R1 : R1.slice().reverse(), t, 5, SAL, 0.8, 6, 1, "none") + flow(fw ? C1 : C1.slice().reverse(), t, 4, SAL, 0.8, 5, 1, "none") + flow(fw ? C2 : C2.slice().reverse(), t + 0.1, 4, SAL, 0.8, 5, 1, "none"); }
  if (P[0]) { var cyl = function (x0) { var h = 300, fh = h * fill; return G(0, 0, pop(P[0]), '<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="' + DEV + '"/><rect x="' + (x0 + 4) + '" y="' + f(-186 + h - fh) + '" width="26" height="' + f(Math.max(0, fh - 8)) + '" rx="13" fill="' + SAL + '" opacity=".85"/>' + '<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="M' + (x0 + 8) + ' -170 V60" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>'); }; g += cyl(-145) + cyl(-107); }
  if (P[1]) { var lv = 1 - fill * 0.85; g += G(110, -160, pop(P[1]), glow(0, 0, 110, "glowC", 0.5) + circle(0, 0, 64, DEV, false, 0) + clipD("M-64 0 A64 64 0 1 0 64 0 A64 64 0 1 0 -64 0 Z", '<path d="M-70 ' + f(64 - 128 * lv + Math.sin(t * 3) * 3) + ' q35 ' + f(-8 * Math.sin(t * 4)) + ' 70 0 t70 0 V70 H-70 Z" fill="' + SAL + '" opacity=".75"/>') + '<circle r="64" fill="none" stroke="' + INK + '" stroke-width="2.8"/>' + E(-22, -26, 14, 8, "#fff", 0, ' opacity=".4"')); }
  if (P[2]) g += G(90, 170, pop(P[2]), pumpShape(0, 0, 0.62, t, { sq: o.sq || 0 }));
  return G(x, y, s, g);
}
// المضخة (شكل البلحة): o.sq عصر / o.btn ضغط الزرار / o.hlBtn
function pumpShape(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += R(-40, -96, 80, 56, "#cfd6da", 2.6, 14) + '<rect x="-40" y="-96" width="80" height="56" rx="14" fill="url(#hatch)"/>';
  g += (o.hlBtn ? glow(0, -104, 56, "glowA", 0.9) : "") + R(-22, -112 + 8 * b, 44, 18, ORANGE, 2.2, 6);
  var w = 62 * (1 - 0.34 * sq), bulb = "M" + f(-w * 0.75) + " -44 C" + f(-w) + " 0 " + f(-w) + " 70 0 96 C" + f(w) + " 70 " + f(w) + " 0 " + f(w * 0.75) + " -44 Z";
  g += '<path d="' + bulb + '" fill="' + DEV + '"/>' + clipD(bulb, '<rect x="-80" y="' + f(-40 + 60 * sq) + '" width="160" height="160" fill="' + SAL + '" opacity=".7"/>') + pth(bulb, INK, 2.8);
  for (var i = 0; i < 4; i++) g += pth("M" + f(-w * 0.7) + " " + (14 + i * 18) + " Q0 " + (22 + i * 18) + " " + f(w * 0.7) + " " + (14 + i * 18), INK, 1.2, "none", ' opacity=".3"');
  g += E(-18, -8, 8, 16, "#fff", 0, ' opacity=".3"');
  return G(x, y, s, g);
}
// صباع (من الجنب): (x,y) طرفه، ang اتجاهه بالدرجات
function finger(x, y, ang, s) { var g = E(196, 6, 62, 52, SKIN, 2.4) + pth("M150 -30 Q190 -46 236 -30", "#9c6a52", 2) + '<path d="M0 -20 C40 -22 110 -26 160 -24 V26 C110 26 40 22 0 20 A20 20 0 0 1 0 -20 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M2 -12 h22 a8 8 0 0 1 0 16 h-22" fill="#f3d0bd" stroke="' + INK + '" stroke-width="1.4" opacity=".9"/>' + pth("M70 -20 q6 20 0 40 M110 -20 q6 20 0 40", "#9c6a52", 1.6); return G(x, y, s || 1, g, ang); }
// إيد بتمسك وتعصر: o.sq
function pumpClose(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += glow(0, 0, 260, "glowC", 0.35);
  g += lineO("M-14 -112 C-20 -180 -60 -230 -120 -260 M14 -112 C30 -190 80 -230 140 -262", SIL, 7);
  if (o.flow) { var Pa = [[-14, -112], [-20, -170], [-60, -222], [-120, -260]], Pb = [[14, -112], [30, -180], [80, -230], [140, -262]]; g += flow(o.flow > 0 ? Pa.slice().reverse() : Pa, t, 4, SAL, 0.9, 6, 1, "none") + flow(o.flow > 0 ? Pb : Pb.slice().reverse(), t, 4, SAL, 0.9, 6, 1, "none"); }
  g += pumpShape(0, 0, 1.6, t, { sq: sq, btn: b, hlBtn: o.hlBtn });
  if (o.fingers) { var gap = lerp(112, 74, sq); g += op(o.fingers, finger(-gap, 66, 180, 1.1) + finger(gap, 66, 0, 1.1)); }
  if (o.top) g += op(o.top, finger(0, -196 + 14 * b, -90, 1.1));
  return G(x, y, s, g);
}

// ══ الشخصيات (جديدة، من قدام) ══ o: shirt pants hair("short","grey","hijab") beard expr("worry","smile","happy","calm") coat mask arm("press","hip","wave","heart") glasses dress
function personF(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.1 + x) * 1.6, sk = o.skin || "#d8a07f", sh = o.shirt || "#2f8f9d", pa = o.pants || "#2a3550", hc = o.hairC || "#1d1714";
  var lw = function (d, w, col) { return pth(d, INK, w + 5) + pth(d, col, w); };
  // رجلين
  if (o.dress) g += shape("M-46 -176 L-58 -14 H58 L46 -176 Z", o.dress, false, 2.4);
  else g += lw("M-17 -172 L-19 -14", 26, pa) + lw("M17 -172 L19 -14", 26, pa);
  g += E(-24, -8, 22, 10, "#1b222b", 2.2) + E(24, -8, 22, 10, "#1b222b", 2.2);
  // دراعات
  var armL = "M-58 -282 Q-74 -220 -70 -160", armR = "M58 -282 Q74 -220 70 -160", hR = [70, -160], hL = [-70, -160];
  if (o.arm == "press") { armR = "M58 -282 Q96 -250 120 -280"; hR = [122, -284]; }
  if (o.arm == "wave") { armR = "M58 -282 Q100 -320 96 -380"; hR = [96, -384]; }
  if (o.arm == "hip") { armL = "M-58 -282 Q-96 -230 -50 -190"; hL = [-50, -190]; armR = "M58 -282 Q96 -230 50 -190"; hR = [50, -190]; }
  if (o.arm == "heart") { armL = "M-58 -282 Q-80 -230 -20 -236"; hL = [-18, -238]; armR = "M58 -282 Q80 -230 20 -236"; hR = [18, -238]; }
  var slv = o.coat ? "#eef3f6" : sh;
  g += lw(armL, 22, slv) + lw(armR, 22, slv) + circle(hL[0], hL[1], 12, sk, false, 2.2) + circle(hR[0], hR[1], 12, sk, false, 2.2);
  // جسم
  var torso = "M-62 -290 C-66 -250 -52 -200 -46 -168 H46 C52 -200 66 -250 62 -290 C30 -304 -30 -304 -62 -290 Z";
  g += shape(torso, o.coat ? "#eef3f6" : sh, false, 2.4);
  if (o.coat) g += shape("M-16 -296 L0 -250 L16 -296 Z", sh, false, 1.8) + pth("M0 -250 V-172", "#9fb4c2", 2) + (o.steth ? pth("M-24 -292 Q-30 -240 -6 -226 Q16 -240 24 -292", "#3a4a58", 3) + circle(-6, -224, 6, "#9aa7b2", false, 1.6) : "");
  else g += pth("M-16 -296 Q0 -280 16 -296", INK, 2);
  if (o.dress && !o.coat) g += shape("M-46 -176 H46 L46 -168 H-46 Z", o.dress, false, 0);
  // راس
  g += R(-11, -318, 22, 22, sk, 2.2, 4);
  var hy = -350;
  if (o.hair == "hijab") g += shape("M-50 " + (hy + 6) + " C-54 " + (hy - 56) + " 54 " + (hy - 56) + " 50 " + (hy + 6) + " C54 " + (hy + 44) + " 40 " + (hy + 66) + " 0 " + (hy + 74) + " C-40 " + (hy + 66) + " -54 " + (hy + 44) + " -50 " + (hy + 6) + " Z", o.hijab || "#8c3a5a", false, 2.4);
  g += E(0, hy, 34, 40, sk, 2.4);
  if (o.hair != "hijab") g += E(-35, hy + 2, 6, 10, sk, 2) + E(35, hy + 2, 6, 10, sk, 2);
  if (o.hair == "hijab") g += pth("M-36 " + (hy - 16) + " Q0 " + (hy - 44) + " 36 " + (hy - 16), o.hijab2 || "#6d2c46", 7);
  else if (o.hair == "grey") g += shape("M-36 " + (hy - 6) + " C-38 " + (hy - 30) + " -26 " + (hy - 42) + " -10 " + (hy - 40) + " L-6 " + (hy - 30) + " C-20 " + (hy - 30) + " -30 " + (hy - 20) + " -32 " + (hy + 4) + " Z", "#c9d0d6", false, 1.8) + shape("M36 " + (hy - 6) + " C38 " + (hy - 30) + " 26 " + (hy - 42) + " 10 " + (hy - 40) + " L6 " + (hy - 30) + " C20 " + (hy - 30) + " 30 " + (hy - 20) + " 32 " + (hy + 4) + " Z", "#c9d0d6", false, 1.8);
  else g += shape("M-35 " + (hy - 2) + " C-40 " + (hy - 44) + " 30 " + (hy - 58) + " 38 " + (hy - 14) + " L34 " + (hy - 4) + " C26 " + (hy - 26) + " 0 " + (hy - 22) + " -16 " + (hy - 30) + " C-22 " + (hy - 18) + " -30 " + (hy - 14) + " -35 " + (hy - 2) + " Z", hc, false, 2);
  if (o.beard) g += shape("M-33 " + (hy + 4) + " C-30 " + (hy + 40) + " -10 " + (hy + 48) + " 0 " + (hy + 48) + " C10 " + (hy + 48) + " 30 " + (hy + 40) + " 33 " + (hy + 4) + " C26 " + (hy + 22) + " 14 " + (hy + 26) + " 0 " + (hy + 22) + " C-14 " + (hy + 26) + " -26 " + (hy + 22) + " -33 " + (hy + 4) + " Z", o.beard, false, 1.6);
  // الوش
  var ex = o.expr || "calm", blink = (t % 3.7) < 0.12 ? 0.2 : 1;
  g += E(-13, hy - 4, 3.6, 4.6 * blink, "#1b222b", 0) + E(13, hy - 4, 3.6, 4.6 * blink, "#1b222b", 0);
  var br = ex == "worry" ? "M-21 " + (hy - 12) + " L-7 " + (hy - 17) + " M21 " + (hy - 12) + " L7 " + (hy - 17) : "M-21 " + (hy - 15) + " Q-14 " + (hy - 19) + " -7 " + (hy - 15) + " M21 " + (hy - 15) + " Q14 " + (hy - 19) + " 7 " + (hy - 15);
  g += pth(br, o.hair == "grey" ? "#9aa3aa" : "#1d1714", 3);
  if (o.glasses) g += '<rect x="-25" y="' + (hy - 12) + '" width="20" height="15" rx="4" fill="none" stroke="#1b222b" stroke-width="2.4"/><rect x="5" y="' + (hy - 12) + '" width="20" height="15" rx="4" fill="none" stroke="#1b222b" stroke-width="2.4"/>' + pth("M-5 " + (hy - 5) + " H5", "#1b222b", 2.4);
  g += pth("M0 " + (hy - 2) + " L-4 " + (hy + 10) + " H3", "#9c6a52", 2);
  if (o.mask) g += shape("M-30 " + (hy + 6) + " Q0 " + (hy + 2) + " 30 " + (hy + 6) + " L26 " + (hy + 30) + " Q0 " + (hy + 40) + " -26 " + (hy + 30) + " Z", "#8fd3e0", false, 1.8);
  else if (ex == "worry") g += pth("M-10 " + (hy + 22) + " Q0 " + (hy + 15) + " 10 " + (hy + 22), "#7a3b32", 3);
  else if (ex == "happy") g += shape("M-13 " + (hy + 15) + " Q0 " + (hy + 32) + " 13 " + (hy + 15) + " Z", "#7a3b32", false, 1.8);
  else if (ex == "smile") g += pth("M-11 " + (hy + 16) + " Q0 " + (hy + 25) + " 11 " + (hy + 16), "#7a3b32", 3);
  else g += pth("M-9 " + (hy + 19) + " H9", "#7a3b32", 3);
  return G(x, y + b, s, g);
}
var MAN = { shirt: "#2f8f9d", pants: "#2a3550", beard: "#2a211c" };
var WIFE = { hair: "hijab", hijab: "#b34a6a", hijab2: "#8e3553", dress: "#d9a441", shirt: "#d9a441", skin: "#e2ad8c" };
var DOC = { hair: "grey", coat: 1, shirt: "#3d7ea6", pants: "#34495e", glasses: 1, steth: 1, skin: "#d29b7c" };
function mixo(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }

// ══ خلفيات ══
function nightRoom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + WALLN + '"/>' + '<rect x="-600" y="820" width="1840" height="900" fill="' + FLOORN + '"/>' + pth("M-600 820 H1240", INK, 3) + '<rect x="-600" y="820" width="1840" height="900" fill="url(#hatch)" opacity=".4"/>';
  s += R(400, 150, 170, 220, "#cfe0ea", 3, 4) + pth("M485 150 V370 M400 260 H570", INK, 3) + shape("M392 140 H430 C420 220 426 300 410 380 H392 Z", "#c4532c", true, 2) + shape("M578 140 H540 C550 220 544 300 560 380 H578 Z", "#c4532c", true, 2);
  
  s += glow(110, 330, 160, "glowA", 0.35 + 0.05 * Math.sin(t * 3)) + pth("M110 330 V820", "#3a4a58", 5) + shape("M70 330 L150 330 L130 270 L90 270 Z", "#e0b04a", false, 2);
  return s;
}
function orRoom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#dfe9e4"/>' + '<rect x="-600" y="860" width="1840" height="900" fill="#c9d6cf"/>' + pth("M-600 860 H1240", INK, 3);
  s += glow(320, 170, 300, "glowW", 0.25) + pth("M320 -100 V110", INK, 6) + shape("M220 110 H420 L390 170 H250 Z", "#c7d3db", false, 2.4) + E(320, 172, 70, 10, "#fff8dc", 0, ' opacity=".9"');
  // مونيتور
  s += R(470, 330, 140, 100, "#06121a", 3, 8, ' stroke="' + GRN + '" stroke-opacity=".6"');
  var d = ""; for (var i = 0; i <= 60; i++) { var xx = 478 + i * 2.1, ph = ((i / 60) * 2 + t * 1.2) % 1, yy = 390 - (ph > 0.45 && ph < 0.5 ? 34 : ph > 0.5 && ph < 0.55 ? -14 : 0); d += (i ? " L" : "M") + f(xx) + " " + f(yy); }
  return s + neon(pth(d, GRN, 2.4));
}

// ══ أيقونات ══
function pills(x, y, s, t) { var g = R(-46, -60, 92, 120, "#d06b3a", 2.6, 12) + R(-52, -92, 104, 36, "#e9f3f8", 2.4, 8) + R(-32, -26, 64, 48, "#e9f3f8", 1.8, 4) + T("Rx", 0, 8, 26, DK, 900); [[-80, 70], [70, 64], [92, 40]].forEach(function (p, i) { g += G(p[0], p[1], 1, R(-16, -8, 32, 16, i ? "#7be0d0" : "#e9f3f8", 2, 8) + line(0, -8, 0, 8, INK, 1.4), 30 + i * 40 + Math.sin(t * 2 + i) * 6); }); return G(x, y, s, g); }
function syringe(x, y, s, rot, push) { push = push || 0; var g = R(-80, -18, 124, 36, DEV, 2.6, 6) + R(-76 + 60 * push, -14, 116 - 60 * push, 28, SAL, 0, 4, ' opacity=".6"') + pth("M44 0 H110", INK, 3) + R(-92 + 60 * push, -7, 16, 14, "#8aa3b5", 1.6) + R(-126 + 60 * push, -22, 30, 44, "#8aa3b5", 2, 4) + pth("M" + (-92 + 60 * push) + " 0 H" + (-126 + 60 * push), INK, 6); for (var i = 0; i < 5; i++) g += pth("M" + (-46 + i * 18) + " -18 V-6", INK, 1.6); return G(x, y, s, g, rot); }
function grape(x, y, s) { var g = pth("M0 -62 q8 -18 26 -20", "#8fbf6a", 5) + shape("M4 -66 C30 -90 60 -70 40 -52 C30 -60 16 -62 4 -66 Z", "#5f8f3a", false, 2); [[0, -40], [-22, -26], [22, -26], [0, -10], [-18, 8], [18, 8], [0, 28]].forEach(function (p) { g += circle(p[0], p[1], 17, "#7d4a9a", false, 2) + circle(p[0] - 5, p[1] - 6, 4, "#c6a6d6", false, 0); }); return G(x, y, s, g); }
function balloon(x, y, s, k, t) { var w = lerp(20, 62, k), h = lerp(40, 86, k), g = pth("M0 " + f(h) + " q10 30 -6 60", INK, 2) + '<ellipse cx="0" cy="0" rx="' + f(w) + '" ry="' + f(h) + '" fill="' + RED + '" fill-opacity=".85" stroke="' + INK + '" stroke-width="2.4"/>' + E(-w * 0.35, -h * 0.4, w * 0.18, h * 0.16, "#fff", 0, ' opacity=".5"'); return G(x, y, s, g, Math.sin(t * 2) * 5); }
function sugarCube(x, y, s) { var c = function (cx, cy) { return shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy - 18) + " L" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " Z", "#f4f8fa", false, 2) + shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx - 20) + " " + (cy + 16) + " Z", "#cfdbe2", false, 2) + shape("M" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx + 20) + " " + (cy + 16) + " Z", "#9fb2be", false, 2); }; return G(x, y, s, c(-22, 10) + c(22, 10) + c(0, -18)); }
function clockW(x, y, r, frac, t) { var a = frac * 6.283 - Math.PI / 2, g = glow(0, 0, r * 1.6, "glowC", 0.4) + '<circle r="' + r + '" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3.4"/>'; for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * r * 0.82, Math.sin(q) * r * 0.82, Math.cos(q) * r * 0.94, Math.sin(q) * r * 0.94, INK, 3); } g += '<path d="M0 0 L' + f(Math.cos(a) * r * 0.8) + ' ' + f(Math.sin(a) * r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 0 0 ' + f(-r * 0.8) + ' Z" fill="' + AMB + '" opacity=".25"/>'; g += line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, AMB, 5) + line(0, 0, 0, -r * 0.5, INK, 6) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, g); }
function calPage(x, y, txt, sub, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, R(-80, -90, 160, 180, "#f8f2e4", 3, 10) + R(-80, -90, 160, 44, ORANGE, 3, 10) + circle(-40, -90, 7, INK, false, 0) + circle(40, -90, 7, INK, false, 0) + T(sub || "أسبوع", 0, -58, 22, "#fff", 800) + T(txt, 0, 46, 66, INK, 900)); }
function bacterium(x, y, s, t, i) { var g = ""; for (var k = 0; k < 6; k++) { var a = k / 6 * 6.283 + Math.sin(t * 3 + k) * 0.2; g += pth("M" + f(Math.cos(a) * 26) + " " + f(Math.sin(a) * 20) + " q" + f(Math.cos(a) * 16) + " " + f(Math.sin(a) * 6) + " " + f(Math.cos(a) * 24) + " " + f(Math.sin(a) * 18), "#9be07b", 2.4); } g += E(0, 0, 30, 22, "#3b8a3c", 2.4, ' stroke="#9be07b"') + circle(-8, -4, 4, "#9be07b", false, 0) + circle(10, 6, 3, "#9be07b", false, 0); return G(x + Math.sin(t * 2 + (i || 0)) * 6, y + Math.cos(t * 1.7 + (i || 0)) * 6, s, g, t * 20 + (i || 0) * 40); }
function shield(x, y, s, k) { return pbub(x, y, k, G(0, 0, s || 1, glow(0, 0, 90, "glowC", 0.6) + '<path d="M0 -60 L50 -40 C50 10 30 40 0 60 C-30 40 -50 10 -50 -40 Z" fill="#dbe8ee" stroke="' + INK + '" stroke-width="3"/>' + pth("M-18 0 L-4 14 L22 -16", GRN, 7))); }
function ruler(x, y, h, k) { if (k <= 0) return ""; var g = R(-18, 0, 36, h * k, "#f2d48a", 2.4, 4); for (var i = 0; i * 20 < h * k; i++) g += line(-18, i * 20, i % 5 ? -6 : 4, i * 20, INK, 2); return G(x, y, 1, g); }
function magnifier(x, y, s, t) { return G(x, y, s, glow(0, 0, 90, "glowC", 0.4) + '<circle r="56" fill="rgba(79,209,232,.12)" stroke="' + INK + '" stroke-width="8"/><circle r="56" fill="none" stroke="' + CY + '" stroke-width="3"/>' + pth("M40 40 L100 100", "#8a6a4a", 16) + E(-18, -22, 12, 8, "#fff", 0, ' opacity=".35"'), -10 + Math.sin(t * 2) * 6); }
function bar(x, yB, w, h, col, k, lbl, val) { var hh = h * ease(k); var g = '<rect x="' + f(x - w / 2) + '" y="' + f(yB - hh) + '" width="' + w + '" height="' + f(hh) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>'; if (k > 0.2) g += T(val, x, yB - hh - 18, 40, col, 900); return g + T(lbl, x, yB + 44, 26, INK, 800); }
function implantIcon(x, y, s, on) { var c = on ? SAL : "#cfd6da"; return G(x, y, s, R(-26, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + R(-8, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + circle(22, -26, 13, c, false, 2) + E(16, 42, 9, 11, c, 2)); }

// ══ كارت الصفحة (مشهد المتابعة) بالستايل الغامق ══
var FBB = "#1877f2";
function pageCardN(t, followed, k) {
  if (k <= 0) return ""; var ink0 = INK; INK = "#1b222b"; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, "#1b222b", 0, 26) + '<rect x="40" y="150" width="560" height="780" rx="26" fill="#ffffff" stroke="#1b222b" stroke-width="3"/>';
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#f2dfe4", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#fff6f6") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#cfe3ec"/>' + personF(-34, 190, 0.5, t, mixo(MAN, { expr: "happy" })) + personF(36, 190, 0.48, t, mixo(WIFE, { expr: "happy" }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="#b9c2ca" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="#1b222b" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, "#1b222b", 900) + T("منشئ محتوى ريلز", 270, 515, 24, "#6b7680", 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, "#1b222b", 800);
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? "#1b222b" : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, "#1b222b", 800);
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, "#6b7680", 700) + T("ريلز", 290, 767, 26, "#6b7680", 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  INK = ink0;
  return G(320, 540, k, G(-320, -540, 1, g));
}
function likeIconN(x, y, k, t) { return pbub(x, y, k, glow(0, 0, 100, "glowC", 0.7) + '<circle r="54" fill="' + FBB + '" stroke="#fff" stroke-width="3"/>' + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), '<path d="M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z" fill="#fff" stroke="#fff" stroke-width="2"/>')); }
function tapHand(x, y, s, press) { return G(x, y + 10 * press, s, '<path d="M-14 0 C-14 -20 14 -20 14 0 V60 C40 50 60 64 56 90 L46 150 H-30 L-52 80 C-60 60 -40 52 -26 70 L-14 84 Z" fill="' + SKIN + '" stroke="#1b222b" stroke-width="3"/>' + '<path d="M-6 4 h12" stroke="#9c6a52" stroke-width="2"/>'); }
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hx(a), B = hx(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function callout(n, x, y, k) { return pbub(x, y, k, '<circle r="26" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + T(n, 0, 10, 28, ORANGE, 900)); }

function frameHud() { return ""; }
// دعامة العضو الذكري: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمة مشتركة: قطاع طبي جانبي للحوض sec() (المثانة، البروستاتا، عضمة العانة، الجسمين الكهفيين، الشريان والوريد، الصفن)، وعليه الدعامة بنوعيها والخزان والمضخة.
var BLAD = "#f1d98a", PROS = "#d99aa6", RECTC = "#d7a58e", SIL = "#e3e6e6", SILD = "#b3bcc1", FLU = "#6fa8d6", FLUD = "#4a86b8", ART = "#c8463c", VEIN = "#4f6fae", NERV = "#f2c14e";
var GLANS = "#e3a19c", SPE = "#efd3ca", SPF = "#c0453c", TES = "#efcfb8", SCR = "#e9bd9e", BODYF = "#f5e2d2", URE = "#f0c4c4", WIRE = "#7d848a", CART = "#cfe6e0", SEPB = "#e6d3ad";
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hx(a), B = hx(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function rr(x, y, w, h, r, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(Math.max(0, w)) + '" height="' + f(h) + '" rx="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }

// ══ القطاع الجانبي (الوش ناحية اليمين) ══
var BX = 446, BY = 650;                          // قاعدة العضو
var RV = [434, 446], PM = [452, 800];            // الخزان والمضخة
function shAng(k) { return lerp(80, -32, k); }
function shLen(k) { return lerp(150, 212, k); }
function shW(k) { return lerp(46, 56, k); }
function SPt(k, u, v) { var a = shAng(k) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [BX + u * c - v * s, BY + u * s + v * c]; }
// مكان جوه الجسم الكهفي (u من 0 لـ1 على طوله)
function CPt(k, u) { var L0 = shLen(k), W = shW(k); return SPt(k, lerp(-40, L0 - 40, u), -W * 0.16); }

// o: k (0 مرتخي → 1 منتصب)، fill (الدم 0..1)، sponge (الإسفنج ظاهر 0..1)، pro ("mal" أو "inf")، cyl (الدعامة ظاهرة 0..1)، slide (الأسطوانة داخلة 0..1)
//    infl (المحلول في الأسطوانات)، res (الخزان ظاهر)، resV (المحلول في الخزان)، pump، tubes، flow (1 للأسطوانات، -1 راجع)، art (عرض الشريان 0..1)، aflow، vein (0 مفتوح، 1 مقفول)
//    nerve (الخط بيترسم 0..1)، sig (نبضة الإشارة)، press، btn، drip، ghost (حدود الإسفنج القديم متقطعة)، hlC (توهج الجسم الكهفي)، hlB (المثانة)، hlP (البروستاتا)
function sec(t, o) {
  o = o || {}; var k = o.k || 0, s = "", L0 = shLen(k), W = shW(k), a = shAng(k);
  var sp = o.sponge == null ? 1 : o.sponge;
  // الصفن والخصية (ورا العضو)
  s += E(436, 758, 50, 64, SCR, 2.4) + '<ellipse cx="436" cy="758" rx="50" ry="64" fill="url(#hatch)" opacity=".5"/>';
  s += E(424, 770, 26, 34, TES, 2) + '<path d="M406 752 q14 -10 30 4" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".5"/>';
  // جلد العضو (من بره)
  var g = rr(-6, -W / 2, L0 + 6, W, W / 2, SKINB, 2.4) + '<rect x="-6" y="' + f(-W / 2) + '" width="' + f(L0 + 6) + '" height="' + f(W) + '" rx="' + f(W / 2) + '" fill="url(#hatch)" opacity=".35"/>';
  s += '<g transform="translate(' + BX + ' ' + BY + ') rotate(' + f(a) + ')">' + g + '</g>';
  // الجسم (قطاع من الوسط لتحت)
  var body = "M118 130 L478 130 C486 250 496 380 472 500 C462 560 456 610 450 650 C446 680 436 700 418 712 C380 736 320 752 270 744 C240 740 216 752 196 748 C150 740 112 690 104 600 C98 480 106 300 118 130 Z";
  s += shape(body, BODYF, false, 2.6) + '<path d="M118 130 L478 130" stroke="' + INK + '" stroke-width="2" stroke-dasharray="10 8"/>';
  // الفخد من الجنب (ورا)
  // العمود الفقري والعجز
  for (var i = 0; i < 7; i++) s += rr(140, 150 + i * 50, 40, 40, 8, BONE, 2);
  s += shape("M142 500 C150 560 170 620 210 660 L224 646 C196 610 180 556 182 500 Z", BONE, true, 2);
  // المستقيم
  s += tube([[236, 430], [222, 520], [232, 610], [250, 690], [246, 742]], 34, RECTC);
  // المثانة والبروستاتا
  s += op(o.hlB || 0, '<circle cx="330" cy="466" r="' + f(96 + 4 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>');
  s += E(330, 466, 74, 62, BLAD, 2.6) + '<ellipse cx="330" cy="466" rx="74" ry="62" fill="url(#hatch)" opacity=".4"/>';
  s += op(o.hlP || 0, '<circle cx="324" cy="566" r="' + f(58 + 4 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>');
  s += E(324, 566, 32, 26, PROS, 2.2);
  // مجرى البول: من المثانة للبروستاتا لحد قاعدة العضو
  s += tube([[328, 526], [330, 590], [350, 640], [400, 668], SPt(k, -6, W * 0.28)], 5, URE);
  // عضمة العانة
  s += G(404, 580, 1, E(0, 0, 24, 50, BONE, 2.4) + '<ellipse rx="24" ry="50" fill="url(#hatch)" opacity=".5"/>', -18);
  // العصب (من فوق على طول الضهر لقاعدة العضو)
  var NP = [[196, 140], [200, 360], [212, 560], [300, 620], [392, 650], SPt(k, 10, -W * 0.16)];
  if (o.nerve) {
    var nc = crPts(NP, 8), m = Math.max(2, Math.round(nc.length * clamp(o.nerve)));
    s += '<path d="' + smooth(nc.slice(0, m)) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + smooth(nc.slice(0, m)) + '" stroke="' + NERV + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (o.sig != null && o.sig > 0 && o.sig < 1) { var q = along(nc, o.sig); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="22" fill="url(#glowO)"/>' + circle(q[0], q[1], 8, "#fff3b0", false, 2); }
    if (o.nerveCut) s += crossMark(300, 620, 0.5, o.nerveCut);
  }
  // الشريان: جاي من ورا لقاعدة العضو
  var AW = 3 + 5 * (o.art == null ? 0.5 : o.art);
  s += '<path d="' + smooth([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)]) + '" stroke="' + INK + '" stroke-width="' + f(AW + 3) + '" fill="none" stroke-linecap="round"/><path d="' + smooth([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)]) + '" stroke="' + ART + '" stroke-width="' + f(AW) + '" fill="none" stroke-linecap="round"/>';
  if (o.aflow) s += flow([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)], t, 6, "#e8665a", 0.5 * o.aflow, 3 + AW * 0.3);
  if (o.plaque) for (var pq = 0; pq < 5; pq++) { var pp = along([[270, 520], [330, 630], [400, 660]], 0.15 + pq * 0.17); s += op(o.plaque, circle(pp[0] + 2, pp[1] - 3, 4, "#f2d27a", false, 1.2)); }
  // جوه العضو
  var cu0 = -40, cu1 = L0 - 40, cv0 = -W / 2 + 5, cv1 = W / 2 - 15, inner = "";
  // الجسم الإسفنجي ومجرى البول (تحت)
  inner += rr(-10, W / 2 - 15, L0 - 18, 11, 5.5, URE, 1.6) + line(-10, W / 2 - 9.5, L0 - 30, W / 2 - 9.5, "#b8706e", 1.4);
  // الجسم الكهفي (الإسفنج)
  var cP = "M" + f(cu0 + 10) + " " + f(cv0) + " L" + f(cu1 - 10) + " " + f(cv0) + " Q" + f(cu1) + " " + f(cv0) + " " + f(cu1) + " " + f((cv0 + cv1) / 2) + " Q" + f(cu1) + " " + f(cv1) + " " + f(cu1 - 10) + " " + f(cv1) + " L" + f(cu0 + 10) + " " + f(cv1) + " Q" + f(cu0) + " " + f((cv0 + cv1) / 2) + " " + f(cu0 + 10) + " " + f(cv0) + " Z";
  if (sp > 0) {
    var fc = mix(SPE, SPF, o.fill || 0), tex = "";
    for (var uu = cu0; uu < cu1; uu += 11) for (var vv = cv0 + 4; vv < cv1; vv += 8.5) tex += '<circle cx="' + f(uu + ((vv * 7) % 6)) + '" cy="' + f(vv) + '" r="2.8" fill="none" stroke="' + INK + '" stroke-width=".7" opacity=".45"/>';
    inner += op(sp, '<path d="' + cP + '" fill="' + fc + '" stroke="' + INK + '" stroke-width="2"/>' + clipD(cP, tex));
    if (o.hlC) inner += op(o.hlC * sp, '<path d="' + cP + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 + 2 * Math.sin(t * 6)) + '" opacity=".8"/>');
  }
  if (o.ghost) inner += op(o.ghost, '<path d="' + cP + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="7 6"/>');
  // الدعامة
  if (o.pro && (o.cyl || 0) > 0) {
    var off = (1 - (o.slide == null ? 1 : o.slide)) * (L0 + 60), y0 = cv0 + 2, h = cv1 - cv0 - 4, cyl = "";
    if (o.pro === "mal") {
      cyl += rr(cu0 + 4, y0, cu1 - cu0 - 8, h, h / 2, SILD, 2) + '<rect x="' + f(cu0 + 4) + '" y="' + f(y0) + '" width="' + f(cu1 - cu0 - 8) + '" height="' + f(h) + '" rx="' + f(h / 2) + '" fill="url(#hatch)" opacity=".5"/>';
      var zz = "M" + f(cu0 + 14) + " " + f(y0 + h / 2); for (var z = cu0 + 14; z < cu1 - 16; z += 8) zz += " L" + f(z + 4) + " " + f(y0 + h / 2 + ((z / 8) % 2 ? -h * 0.22 : h * 0.22));
      cyl += '<path d="' + zz + '" stroke="' + WIRE + '" stroke-width="2.4" fill="none"/>';
    } else {
      var inf = o.infl || 0, hh = h * (0.7 + 0.3 * inf);
      cyl += rr(cu0 + 4, y0 + (h - hh) / 2, cu1 - cu0 - 8, hh, hh / 2, mix(SIL, FLU, inf), 2.2) + line(cu0 + 14, y0 + (h - hh) / 2 + 4, cu1 - 18, y0 + (h - hh) / 2 + 4, "#fff", 2.4, ' opacity=".7"');
    }
    inner += op(o.cyl, '<g transform="translate(' + f(-off) + ' 0)">' + cyl + '</g>');
  }
  // الوريد (فوق)
  var vc = o.vein || 0;
  inner += line(-30, -W / 2 + 4, L0 - 40, -W / 2 + 4, INK, 6.5 - 2.5 * vc) + line(-30, -W / 2 + 4, L0 - 40, -W / 2 + 4, VEIN, 4 - 2.5 * vc);
  if (vc > 0.3) for (var c = 0; c < 4; c++) inner += op(vc, '<path d="M' + f(10 + c * (L0 - 60) / 3) + ' ' + f(-W / 2 - 3) + ' l6 7 l6 -7" stroke="' + ORANGE + '" stroke-width="2.2" fill="none"/>');
  // الشريان جوه الإسفنج
  if (sp > 0.2) inner += op(sp, line(cu0, (cv0 + cv1) / 2, cu1 - 16, (cv0 + cv1) / 2, ART, 1.4 + 2.2 * (o.art == null ? 0.5 : o.art)));
  // الحشفة
  inner += E(L0 - 20, 0, 26, W / 2 + 3, GLANS, 2.2) + '<path d="M' + f(L0 - 2) + ' 4 q4 0 4 -4" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  s += '<g transform="translate(' + BX + ' ' + BY + ') rotate(' + f(a) + ')">' + inner + '</g>';
  if (o.aflow && sp > 0.2) for (var j = 0; j < 5; j++) { var pu = ((t * 0.4 * o.aflow + j / 5) % 1), q2 = CPt(k, pu); s += circle(q2[0], q2[1], 3.6, "#e8665a", false, 1); }
  if (o.drip) for (var dj = 0; dj < 3; dj++) { var dp = (t * 0.7 + dj / 3) % 1, q3 = along([[330, 630], [400, 660], SPt(k, -30, -W * 0.16)], dp); s += op(o.drip * (1 - dp), circle(q3[0], q3[1], 4, "#e8665a", false, 1)); }
  // المواسير والخزان والمضخة
  var T1 = [[RV[0], RV[1] + 24], [456, 540], [452, 610], [462, 700], [PM[0], PM[1] - 22]], T2 = [[PM[0] - 6, PM[1] - 20], [430, 720], SPt(k, -26, -W * 0.16)];
  if (o.tubes) {
    var tb = function (P) { var cp = crPts(P, 8), m2 = Math.max(2, Math.round(cp.length * clamp(o.tubes))); return '<path d="' + smooth(cp.slice(0, m2)) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + smooth(cp.slice(0, m2)) + '" stroke="' + SIL + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; };
    s += tb(T1) + tb(T2);
    if (o.flow) { var fl = o.flow > 0 ? 1 : -1, P1 = fl > 0 ? T1 : T1.slice().reverse(), P2 = fl > 0 ? T2 : T2.slice().reverse(); s += flow(crPts(P1, 8), t, 6, FLU, 0.8, 4.5, 1, FLUD) + flow(crPts(P2, 8), t, 4, FLU, 0.8, 4.5, 1, FLUD); }
  }
  if (o.res) {
    var rk = pop(o.res), rv = o.resV == null ? 1 : o.resV;
    if (rk > 0) s += G(RV[0], RV[1], rk * (0.8 + 0.2 * rv), circle(0, 0, 26, SIL, false, 2.4) + clipD("M-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 Z", R(-30, 26 - 52 * rv + Math.sin(t * 3) * 2, 60, 60, FLU, 0)) + circle(0, 0, 26, "none", false, 2.4) + '<path d="M-12 -14 q6 -6 14 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>');
  }
  if (o.pump) {
    var pk = pop(o.pump), pr = o.press || 0, bt = o.btn || 0;
    if (pk > 0) s += G(PM[0], PM[1], pk, E(0, 0, 12 * (1 - 0.25 * pr), 18, SIL, 2.2) + E(0, 2, 7 * (1 - 0.3 * pr), 11, mix(SIL, FLU, 0.6), 1.2) + rr(-7, -30 + 3 * bt, 14, 9, 3, bt > 0.3 ? ORANGE : SILD, 1.8));
  }
  return s;
}
function SEC(t, o) { return paper() + sec(t, o); }
// ══ المشاهد (0 لـ23) ══
function K(u, a, b) { return clamp((u - a) / ((b || 0.6))); }
function pulse(u, per) { return Math.max(0, Math.sin(u / per * Math.PI * 2)); }

// 0: الراجل قلقان، وزرار بيتداس بصباع
shot(0, camPush(320, 560, 1, 1.07), function (u, d, t) {
  var s = nightRoom(t), pr = pulse(u - 0.6, 1.1);
  s += person(200, 679, 2.9, POSE.THINK, { who: "zizo" });
  s += qMark(200, 330, K(u, 0.3), t, 0.9);
  var bx = 470, by = 600, rp = (u * 0.9) % 1;
  s += op(K(u, 0.2), glow(bx, by, 170, "glowC", 0.5 + 0.4 * pr) + '<circle cx="' + bx + '" cy="' + by + '" r="' + f(70 + rp * 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - rp) + '"/>' + '<circle cx="' + bx + '" cy="' + by + '" r="70" fill="#cfd6da" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="' + bx + '" cy="' + f(by + 4 * pr) + '" r="48" fill="' + mix("#c4532c", "#e88a5c", pr) + '" stroke="' + INK + '" stroke-width="3"/>');
  s += op(K(u, 0.4), finger(bx, by - 52 + 18 * pr, -90, 1.1));
  return s + tag("بضغطة صباع؟", 320, 160, K(u, 2.6, 0.5), AMB, 40);
});
// 1: فين الدعامة؟ صورة أشعة وعلامات استفهام
shot(1, camPush(360, 560, 1.05, 1.1), function (u, d, t) {
  var s = SEC(t, { k: 0, art: 0.5 }) + frameHud(70, 110, 500, 760);
  s += qMark(500, 610, K(u, 0.2), t, 0.6) + qMark(560, 420, K(u, 0.7), t + 1, 0.55) + qMark(540, 800, K(u, 1.2), t + 2, 0.55);
  return s;
});
// 2: الانتصاب الطبيعي: دم بيملا الاسطوانتين، زي البلونة
shot(2, camMove([370, 600, 1.15], [400, 580, 1.25]), function (u, d, t) {
  var bl = ease(K(u, 0.8, 2.2)), e = ease(K(u, 1.4, 2.4));
  var s = SEC(t, { k: e, fill: bl, aflow: 1, art: 0.8, hlC: K(u, 0.4, 0.6) * (1 - bl) });
  var q = CPt(e, 0.55);
  s += label(q[0], q[1], 560, 470, "اسطوانتين", AMB, K(u, 0.4, 0.8));
  s += inset(540, 300, 80, balloon(0, -10, 0.75, bl, t), K(u, 1.6));
  return s + tag("دم", 250, 300, K(u, 0.6), RED, 34) + op(K(u, 0.6), pth("M260 330 Q262 420 272 500", RED, 3, "none", ' stroke-dasharray="6 6"'));
});
// 3: الشرايين والأعصاب تعبانة
shot(3, camMove([350, 540, 1.08], [350, 560, 1.14]), function (u, d, t) {
  var s = SEC(t, { k: 0, art: u > 0.6 ? 0.15 : 0.5, plaque: K(u, 0.6, 0.8), nerve: K(u, 1.2), nerveCut: K(u, 3.6), fill: 0.15 + 0.06 * Math.sin(t * 3), hlP: K(u, 3.4) * 0.8 });
  s += label(268, 520, 210, 640, "الشرايين", RED, K(u, 0.3, 0.8)) + label(200, 300, 300, 200, "الأعصاب", YEL, K(u, 1.3, 0.8));
  s += pbub(540, 260, K(u, 2.2), sugarCube(0, 0, 1.1)) + tag("السكر", 540, 360, K(u, 2.4), AMB, 28);
  s += tag("البروستاتا", 230, 860, K(u, 3.4), AMB, 28) + op(K(u, 3.4), pth("M250 830 Q290 700 318 590", AMB, 3, "none", ' stroke-dasharray="6 6"'));
  return s + xMark(560, 560, K(u, 4.6), 0.9);
});
// 4: الحبوب والحقن مانفعوش، فبييجي دور الدعامة
shot(4, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = scanBg(t), fd = 1 - K(u, 1.8, 0.5);
  s += op(fd, pbub(190, 420, K(u, 0.1), pills(0, 0, 1.25, t)) + pbub(450, 430, K(u, 0.5), syringe(0, 0, 1.2, -30, 0.5 + 0.4 * Math.sin(t * 3))) + xMark(190, 420, K(u, 0.9), 1.3) + xMark(450, 430, K(u, 1.3), 1.3));
  var k = K(u, 1.9, 0.7);
  if (k > 0) s += op(k, glow(320, 560, 330, "glowC", 0.6) + deviceBP(330, 560, 1.15 * (0.8 + 0.2 * ease(k)), t, { fill: 0.3, flow: 1 }) + sparkle(320, 560, t, k, 7, 260));
  return s + tag("الدعامة", 320, 900, K(u, 2.3), AMB, 40);
});
// 5: تلات أجزاء متوصلين بخراطيم
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = scanBg(t) + frameHud(60, 150, 520, 760);
  var P = [K(u, 0.2, 1), K(u, 0.7, 1), K(u, 1.2, 1)];
  s += deviceBP(330, 540, 1.25, t, { parts: P, tubes: K(u, 1.8), flow: u > 2.2 ? 1 : 0, fill: 0.2 });
  s += callout("١", 120, 260, K(u, 0.3)) + callout("٢", 560, 240, K(u, 0.8)) + callout("٣", 560, 800, K(u, 1.3));
  s += label(250, 790, 200, 900, "خراطيم", CY, K(u, 2.2, 0.8));
  return s;
});
// 6: الاسطوانتين السيليكون مكان الطبيعيين
shot(6, camMove([410, 640, 1.35], [420, 660, 1.45]), function (u, d, t) {
  var k = ease(K(u, 0.6, 1.8)), sp = 1 - ease(K(u, 0.3, 0.8));
  var s = SEC(t, { k: 0, sponge: sp, ghost: 1 - sp, pro: "inf", cyl: K(u, 0.6, 0.3), slide: k, infl: 0 });
  var q = CPt(0, 0.6);
  return s + label(q[0], q[1], 400, 880, "سيليكون", SAL, K(u, 2.2, 0.8), 22);
});
// 7: الخزان جنب المثانة
shot(7, camMove([360, 520, 1.3], [360, 500, 1.4]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: K(u, 0.3, 0.6), resV: 1, hlB: K(u, 2.2, 0.5) * (0.6 + 0.4 * Math.sin(t * 5)) });
  s += label(452, 430, 490, 330, "خزان", SAL, K(u, 0.9, 0.8), 22) + label(300, 470, 270, 330, "المثانة", AMB, K(u, 2.2, 0.8), 22);
  return s + op(K(u, 1.4), tag("محلول ملح", 490, 270, 1, SAL, 22));
});
// 8: المضخة في الكيس، قد حباية العنب
shot(8, camMove([430, 740, 1.35], [440, 770, 1.55]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: K(u, 0.3, 0.5), tubes: ease(K(u, 1.2, 1.2)) });
  s += op(K(u, 0.5), '<circle cx="452" cy="800" r="' + f(34 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>');
  s += label(456, 820, 420, 920, "مضخة", AMB, K(u, 0.8, 0.8), 22);
  return s + inset(560, 620, 56, grape(0, 6, 0.75), K(u, 1.8));
});
// 9: بيضغط على المضخة بصوابعه كذا مرة
shot(9, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var sq = u > 0.5 ? pulse(u - 0.5, 0.85) : 0, n = u < 0.5 ? 0 : Math.min(3, Math.floor((u - 0.5) / 0.85) + 1);
  var s = scanBg(t) + pumpClose(320, 600, 1.15, t, { sq: sq, fingers: K(u, 0.1, 0.4), flow: 1 });
  return s + tag("ضغطة " + ar(n), 320, 970, n > 0 ? 1 : 0, AMB, 34);
});
// 10: كل ضغطة بتسحب من الخزان وتدفع في الاسطوانتين
shot(10, camMove([420, 640, 1.2], [420, 640, 1.28]), function (u, d, t) {
  var g = 0.5 * ease(u / d), pr = pulse(u, 0.8);
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: 1, press: pr });
  s += hand(499, 800 + 4 * pr, 0.6, -90);
  s += label(452, 430, 540, 340, "خزان", SAL, K(u, 0.3, 0.6), 22);
  var q = CPt(g, 0.6); return s + label(q[0], q[1], 580, 560, "اسطوانتين", SAL, K(u, 1.8, 0.6), 22);
});
// 11: يتملوا ويبقوا جامدين
shot(11, camMove([400, 620, 1.15], [410, 600, 1.2]), function (u, d, t) {
  var k = ease(K(u, 0.2, 2.4)), g = lerp(0.5, 1, k);
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: k < 1 ? 1 : 0 });
  s += R(580, 250, 34, 220, "#f8f2e4", 2.4, 17) + R(584, 254 + 212 * (1 - k), 26, 212 * k, SAL, 0, 13, ' opacity=".8"');
  return s + T(ar(Math.round(100 * k)) + "٪", 597, 232, 28, SAL, 900) + tag("جامدين", 360, 200, K(u, 2.4), SAL, 36);
});
// 12: الزرار في المضخة
shot(12, camPush(320, 560, 1.02, 1.08), function (u, d, t) {
  var b = u > 1 ? pulse(u - 1, 1.2) : 0;
  var s = scanBg(t) + pumpClose(320, 640, 1.1, t, { btn: b, top: K(u, 0.3, 0.5), hlBtn: 1 });
  return s + label(340, 516, 520, 400, "زرار", AMB, K(u, 0.6, 0.8));
});
// 13: الصمام يفتح والمحلول يرجع للخزان
shot(13, camMove([400, 640, 1.18], [370, 600, 1.24]), function (u, d, t) {
  var k = ease(K(u, 0.4, 3.2)), g = 1 - k;
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: k < 1 && u > 0.4 ? -1 : 0, btn: u < 1.2 ? pulse(u, 0.9) : 0 });
  s += label(452, 772, 560, 880, "الصمام", AMB, K(u, 0.2, 0.6), 22);
  return s + op(K(u, 1.5), pth("M500 720 Q520 600 480 470", SAL, 4) + pth("M472 482 L480 468 L492 480", SAL, 4));
});
// 14: محدش يشوفها من برّه
shot(14, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var s = nightRoom(t) + person(320, 729, 2.9, POSE.SMILE, { who: "zizo" });
  var my = lerp(640, 780, (Math.sin(u * 2.4) + 1) / 2);
  s += op(K(u, 0.2) * (1 - K(u, 2.1, 0.3)), magnifier(lerp(380, 300, (Math.sin(u * 1.7) + 1) / 2), my, 1, t));
  return s + check(500, 300, K(u, 2.2)) + tag("مش باينة", 320, 160, K(u, 2.3), GRN, 36);
});
// 15: العملية حوالي ساعة تحت البنج، جرح صغير
shot(15, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = orRoom(t) + person(190, 699, 2.9, POSE.REACH, { who: "fikri", coat: true });
  s += clockW(470, 560, 70, 0.85 * ease(u / d), t) + tag("ساعة", 470, 680, K(u, 0.6), AMB, 30);
  var mini = G(0, 0, 1.3, G(-430, -700, 1, sec(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, res: 1, resV: 1, pump: 1, tubes: 1 }) + op(K(u, 2), pth("M404 716 Q422 726 440 716", RED, 5))));
  return s + inset(470, 850, 100, mini, K(u, 1.6)) + op(K(u, 2.6), T("جرح صغير", 470, 980, 24, RED, 800));
});
// 16: بعد ٤–٦ أسابيع الدكتور بيعلّمه
shot(16, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), wk = Math.min(6, 1 + Math.floor(ease(u / (d * 0.75)) * 5.99));
  s += calPage(320, 360, ar(wk), "أسبوع", K(u, 0.1));
  s += person(170, 739, 2.9, POSE.REACH, { who: "fikri", coat: true }) + person(480, 739, 2.9, POSE.SMILE, { who: "zizo", flip: true });
  return s + tag("من ٤ لـ٦ أسابيع", 320, 160, K(u, 2.8), AMB, 30);
});
// 17: الإحساس والقذف بيفضلوا، والأعصاب سليمة
shot(17, camMove([340, 560, 1.08], [350, 580, 1.14]), function (u, d, t) {
  var s = SEC(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1, nerve: K(u, 0.2, 1), sig: ((u - 1.2) * 0.5) % 1, art: 0.6 });
  s += label(200, 300, 300, 200, "الأعصاب", YEL, K(u, 1.2, 0.8));
  return s + check(540, 330, K(u, 2.4)) + tag("سليمة", 540, 440, K(u, 2.8), GRN, 30);
});
// 18: مش بتطوّل، وخطر الالتهاب ٢٪
shot(18, camPush(380, 580, 1, 1.05), function (u, d, t) {
  var h = d * 0.45, s = scanBg(t);
  if (u < h + 0.4) s += op(1 - K(u, h, 0.4), sec(t, { k: 1, sponge: 0, pro: "inf", cyl: 1, infl: 1, res: 1, resV: 0.25, pump: 1, tubes: 1 }) + ruler(560, 480, 150, K(u, 0.4, 0.8)) + tag("نفس الطول", 320, 220, K(u, 1, 0.5), AMB, 34));
  var k2 = K(u, h, 0.5);
  if (k2 > 0) { s += op(k2, shield(320, 560, 1.6, K(u, h + 1.4)));
    for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + t * 0.4, r = lerp(260, 170, ease(K(u, h, 1.2))); s += op(k2, bacterium(320 + Math.cos(a) * r, 560 + Math.sin(a) * r * 0.9, 1.1, t, i)); }
    s += tag("الالتهاب ~٢٪", 320, 230, K(u, h + 0.6), RED, 34); }
  return s;
});
// 19: ٨٠٪ شغالة بعد ١٠ سنين
shot(19, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), yr = counter(u, 0.2, d * 0.7, 0, 10);
  s += T("بعد " + ar(yr) + " سنين", 320, 240, 44, INK, 900);
  for (var i = 0; i < 10; i++) { var x = 140 + (i % 5) * 90, y = 470 + Math.floor(i / 5) * 170, on = i < 8 ? 1 : 0, k = K(u, 0.4 + i * 0.12, 0.4); s += pbub(x, y, k, (on ? glow(0, 0, 60, "glowC", 0.6) : "") + implantIcon(0, 0, 0.95, on)); }
  return s + tag("+٨٠٪ شغالة", 320, 860, K(u, 2.6), SAL, 40);
});
// 20: آخر حل بس من أعلى العلاجات في الرضا (سلّم)
shot(20, camPush(320, 580, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), st = [[150, 840, pills, "الحبوب"], [320, 680, null, "الحقن"], [490, 520, null, "الدعامة"]];
  st.forEach(function (q, i) { var k = K(u, 0.2 + i * 0.5, 0.5); if (k <= 0) return; s += op(k, '<rect x="' + (q[0] - 80) + '" y="' + q[1] + '" width="160" height="' + (1000 - q[1]) + '" fill="' + (i == 2 ? "#f3e2b0" : "#f8f2e4") + '" stroke="' + INK + '" stroke-width="2.6"/><rect x="' + (q[0] - 80) + '" y="' + q[1] + '" width="160" height="' + (1000 - q[1]) + '" fill="url(#hatch)"/>' + T(q[3], q[0], q[1] + 50, 28, i == 2 ? AMB : INK, 800)); });
  s += pbub(150, 760, K(u, 0.3), pills(0, 0, 0.6, t)) + pbub(320, 610, K(u, 0.8), syringe(0, 0, 0.7, -30, 0.5)) + pbub(490, 440, K(u, 1.3), glow(0, 0, 90, "glowA", 0.8) + implantIcon(0, 0, 1.5, 1));
  return s + op(K(u, 1.8), sparkle(490, 440, t, 1, 6, 110)) + tag("أعلى رضا", 470, 250, K(u, 2.4), AMB, 36);
});
// 21: ٩٠٪ راضيين، أكتر من الحبوب
shot(21, camPush(320, 580, 1, 1.04), function (u, d, t) {
  var s = scanBg(t) + R(80, 880, 480, 3, INK, 0);
  s += bar(200, 880, 120, 470, SAL, K(u, 0.3, 1.4), "الدعامة", ar(counter(u, 0.3, 1.7, 0, 90)) + "٪") + bar(410, 880, 120, 300, GREY, K(u, 1.8, 1.2), "الحبوب", "أقل");
  return s + pbub(470, 330, K(u, 2.6), glow(0, 0, 90, "glowA", 0.7) + person(0, 110, 1.6, POSE.SMILE, { who: "zizo" }));
});
// 22: الزوجات كمان، حياتهم اتحسنت
shot(22, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = nightRoom(t) + glow(320, 560, 300, "glowA", 0.35 * K(u, 0.6));
  s += person(230, 729, 2.9, POSE.SMILE, { who: "zizo" }) + flip(430, mom(430, 1001, 1.0, t, { smile: 1, hand: [26, -200] }));
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + hash(i)) % 1; s += op(K(u, 0.8) * Math.sin(p * Math.PI), heart(200 + hash(i + 3) * 240, 520 - p * 300, 0.9 + hash(i) * 0.6, i % 2 ? RED : "#ff8fa3")); }
  return s + tag("اتحسنت", 320, 170, K(u, 2.4), AMB, 38);
});
// 23: مشهد المتابعة: لايك + متابعة
shot(23, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var tap = u > 2.35, s = paper() + pageCard(t, u > 2.5, pop(u / 0.5));
  s += likeIcon(150, 230, (u - 1.8) / 0.5, t);
  var hk = K(u, 1.9, 0.4) * (1 - K(u, 2.9, 0.4));
  s += op(hk, tapHand(470, 690, 1.1, tap && u < 2.6 ? 1 : 0));
  return s + op(K(u, 2.6), sparkle(450, 655, t, 1, 6, 150));
});
