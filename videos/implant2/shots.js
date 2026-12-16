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
// ══ دعامة العضو الهيدروليكية (نسخة ٢): ستايل «شاشة أشعة» غامق، خطوط مضيئة. العالم 640×1045، النص (320, 522) ══
INK = "#d6ecf5"; PAPER = "#0d1824"; ORANGE = "#ffb547"; BLUE = "#4fd1e8"; OLIVE = "#7be08a"; PUTTY = "#33495b"; SKIN = "#d9a184"; BONE = "#e9f3f8"; GREY = "#8aa3b5";
var CY = "#4fd1e8", CYD = "#1f6f85", AMB = "#ffc24a", RED = "#ff5d6c", REDD = "#7c2531", GRN = "#7be08a", YEL = "#ffe066", SAL = "#6fe3ff", SIL = "#cfe9f5", DIM = "#5c7a90", DK = "#101a24", WALLN = "#14283a", FLOORN = "#0f2030";
function neon(inner) { return '<g filter="url(#neon)">' + inner + '</g>'; }
function pth(d, stroke, w, fill, ex) { return '<path d="' + d + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" fill="' + (fill || "none") + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function glow(x, y, r, id, o) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (id || "glowC") + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
// كروت وتاجات بالستايل الغامق
function card(x, y, w, h, fill) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="14" fill="' + (fill || "rgba(8,18,28,.92)") + '" stroke="' + CY + '" stroke-width="2.4" filter="url(#neon)"/>'; }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 44; col = col || AMB; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.9) + '" rx="' + f(sz * 0.95) + '" fill="rgba(8,18,28,.94)" stroke="' + col + '" stroke-width="2.6" filter="url(#neon)"/>' + T(text, 0, sz * 0.36, sz, col, 800)); }
function check(x, y, k) { return pbub(x, y, k, glow(0, 0, 80, "glowC", 0.6) + circle(0, 0, 44, "#0f3a2c", false, 0) + '<circle r="44" fill="none" stroke="' + GRN + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-20 2 L-6 16 L22 -14", GRN, 9)); }
function xMark(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, '<circle r="44" fill="#3a1218" stroke="' + RED + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-18 -18 L18 18 M18 -18 L-18 18", RED, 9))); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), glow(0, 0, 90, "glowA", 0.7) + '<circle r="50" fill="rgba(8,18,28,.9)" stroke="' + AMB + '" stroke-width="3.5" filter="url(#neon)"/>' + T("؟", 0, 30, 84, AMB, 900), Math.sin((t || 0) * 3) * 8); }
function scanBg(t) { var s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".6"/>'; for (var i = 0; i < 26; i++) { var y = ((hash(i) * 1100 - t * (12 + hash(i + 4) * 20)) % 1100 + 1100) % 1100 - 30; s += '<circle cx="' + f(-60 + hash(i + 2) * 760) + '" cy="' + f(y) + '" r="' + f(1.2 + hash(i + 5) * 2) + '" fill="' + CY + '" opacity="' + f(0.15 + 0.25 * hash(i + 9)) + '"/>'; } var sy = ((t * 120) % 1300) - 120; return s + '<rect x="-600" y="' + f(sy) + '" width="1840" height="3" fill="' + CY + '" opacity=".18"/>'; }
function frameHud(x, y, w, h, col) { col = col || CY; var c = 26, d = "M" + x + " " + (y + c) + " V" + y + " H" + (x + c) + " M" + (x + w - c) + " " + y + " H" + (x + w) + " V" + (y + c) + " M" + (x + w) + " " + (y + h - c) + " V" + (y + h) + " H" + (x + w - c) + " M" + (x + c) + " " + (y + h) + " H" + x + " V" + (y + h - c); return neon(pth(d, col, 3)); }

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
  s += '<path d="' + body + '" fill="url(#skinX)"/>' + neon(pth(body, CY, 2.4, "none", ' opacity=".75"'));
  s += E(320, 330, 7, 10, "none", 2, ' opacity=".7"');
  // العضم (الحوض)
  var bn = function (d) { return '<path d="' + d + '" fill="' + BONE + '" fill-opacity=".06" stroke="' + BONE + '" stroke-opacity=".3" stroke-width="2"/>'; };
  s += bn("M300 455 C268 418 222 392 196 414 C176 440 186 500 214 540 C236 570 262 598 282 628 L300 612 C296 560 304 500 300 455 Z");
  s += bn("M340 455 C372 418 418 392 444 414 C464 440 454 500 426 540 C404 570 378 598 358 628 L340 612 C344 560 336 500 340 455 Z");
  s += bn("M298 452 L342 452 L336 560 L320 600 L304 560 Z");
  s += bn("M244 610 C268 600 300 606 316 628 L316 660 C296 668 268 674 250 666 C238 650 236 624 244 610 Z") + bn("M396 610 C372 600 340 606 324 628 L324 660 C344 668 372 674 390 666 C402 650 404 624 396 610 Z");
  s += E(272, 640, 12, 16, PAPER, 1.2, ' opacity=".35"') + E(368, 640, 12, 16, PAPER, 1.2, ' opacity=".35"');
  s += bn("M214 600 A26 26 0 1 1 214 601 Z") + bn("M426 600 A26 26 0 1 1 426 601 Z") + bn("M196 620 L226 618 L238 1100 L204 1100 Z") + bn("M444 620 L414 618 L402 1100 L436 1100 Z");
  // الشرايين والأعصاب
  if (o.art) { var ac = o.artBad ? mix("#ff5d6c", "#6a3a44", 0.55 + 0.25 * Math.sin(t * 5)) : RED, aw = o.artBad ? 2.6 : 5;
    var A1 = [[320, 300], [314, 380], [270, 450], [262, 540], [296, 626], [312, 672]], A2 = [[320, 300], [326, 380], [370, 450], [378, 540], [344, 626], [328, 672]];
    s += op(o.art, neon(pth(smooth(A1), ac, aw) + pth(smooth(A2), ac, aw)) + (o.artBad ? "" : flow(A1, t, 6, "#ffd0d5", 0.5, 3.4, 1, "none") + flow(A2, t + 0.3, 6, "#ffd0d5", 0.5, 3.4, 1, "none")));
    if (o.artBad) [[268, 470], [374, 470], [290, 610], [350, 610]].forEach(function (p, i) { s += op(o.art, E(p[0], p[1], 7, 5, "#c9a35a", 1.4)); }); }
  if (o.nerve) { var N1 = [[316, 470], [300, 540], [296, 600], [306, 650], [316, 672]], N2 = [[324, 470], [340, 540], [344, 600], [334, 650], [324, 672]], nc = o.nerveBad ? "#8a7a3a" : YEL;
    var dash = o.nerveBad ? ' stroke-dasharray="14 10"' : "";
    s += op(o.nerve, neon(pth(smooth(N1), nc, 3.2, "none", dash) + pth(smooth(N2), nc, 3.2, "none", dash)));
    if (!o.nerveBad) { var q1 = along(N1, (t * 0.6) % 1), q2 = along(N2, (t * 0.6 + 0.5) % 1); s += op(o.nerve, glow(q1[0], q1[1], 16, "glowA") + glow(q2[0], q2[1], 16, "glowA")); }
    else { for (var z = 0; z < 4; z++) { var zz = along(N1, 0.3 + z * 0.15); s += op(o.nerve * (0.5 + 0.5 * Math.sin(t * 14 + z)), pth("M" + f(zz[0] - 8) + " " + f(zz[1]) + " l6 -6 l4 8 l6 -6", AMB, 2)); } } }
  // المثانة
  s += (o.hl == "blad" ? glow(320, 575, 90, "glowA", 0.6) : "") + E(320, 575, 52, 40, "#c9a23a", 2, ' fill-opacity=".28" stroke="' + AMB + '" stroke-opacity=".8"');
  // الكيس والخصيتين
  s += E(320, 800, 80, 60, "url(#skinX)", 2, ' stroke="' + CY + '" stroke-opacity=".65"') + E(282, 796, 18, 25, "#e7a3b0", 1.6, ' fill-opacity=".25" stroke-opacity=".6"') + E(358, 778, 17, 23, "#e7a3b0", 1.6, ' fill-opacity=".25" stroke-opacity=".6"');
  // الخزان
  var dv = o.dev == null ? 0 : o.dev, rk = clamp(o.res == null ? dv : o.res), pk = clamp(o.pump == null ? dv : o.pump), ck = clamp(o.cyl == null ? dv : o.cyl), tk = clamp(o.tubes == null ? dv : o.tubes);
  if (tk > 0) s += op(tk, neon(pth(smooth(TUBE_RP), SIL, 3.4) + pth(smooth(TUBE_PC1), SIL, 3) + pth(smooth(TUBE_PC2), SIL, 3)));
  if (o.flow && tk > 0) { var fw = o.flow > 0; var P1 = fw ? TUBE_RP : TUBE_RP.slice().reverse(), P2 = fw ? TUBE_PC1 : TUBE_PC1.slice().reverse(), P3 = fw ? TUBE_PC2 : TUBE_PC2.slice().reverse();
    s += flow(P1, t, 5, SAL, 0.9, 5, 1, "none") + flow(P2, t, 4, SAL, 0.9, 4.4, 1, "none") + flow(P3, t + 0.12, 4, SAL, 0.9, 4.4, 1, "none"); }
  if (rk > 0) { var lv = 1 - fill * 0.85; s += op(rk, (o.hl == "res" ? glow(412, 560, 90, "glowC", 0.9) : "") + G(412, 560, pop(rk), circle(0, 0, 34, "#0e3346", false, 0) + clipD("M-34 0 A34 34 0 1 0 34 0 A34 34 0 1 0 -34 0 Z", '<path d="M-40 ' + f(34 - 68 * lv + Math.sin(t * 3) * 2) + ' q20 ' + f(-5 * Math.sin(t * 4)) + ' 40 0 t40 0 V40 H-40 Z" fill="' + SAL + '" opacity=".75"/>') + '<circle r="34" fill="none" stroke="' + SIL + '" stroke-width="3" filter="url(#neon)"/>' + E(-12, -14, 8, 5, "#fff", 0, ' opacity=".45"'))); }
  if (pk > 0) { var sq = clamp(o.press || 0); s += op(pk, (o.hl == "pump" ? glow(378, 826, 70, "glowC", 0.9) : "") + G(378, 826, pop(pk), E(0, 2, 16 * (1 - 0.3 * sq), 18, "#0e3346", 3, ' stroke="' + SIL + '" filter="url(#neon)"') + R(-7, -22, 14, 8, AMB, 1.4, 2) + E(-5, -4, 4, 6, "#fff", 0, ' opacity=".4"'))); }
  // العضو
  var sy = lerp(1, -0.62, e) * lerp(1, 1.12, e), sx = lerp(1, 1.14, e), Lp = 150;
  var pen = "M-29 0 C-31 60 -30 110 -26 " + (Lp - 20) + " C-22 " + (Lp + 8) + " 22 " + (Lp + 8) + " 26 " + (Lp - 20) + " C30 110 31 60 29 0 Z";
  var inner = '<path d="' + pen + '" fill="#163248" fill-opacity=".75"/>' + neon(pth(pen, CY, 2.4)) + pth("M-25 " + (Lp - 26) + " Q0 " + (Lp - 14) + " 25 " + (Lp - 26), CY, 1.6, "none", ' opacity=".6"');
  var nat = o.nat == null ? (ck > 0 ? 1 - ck : 1) : o.nat, bl = clamp(o.blood || 0);
  if (nat > 0) inner += op(nat, R(-24, 6, 21, Lp - 36, mix("#5a3440", "#ff4d5e", bl), 1.4, 10, ' stroke-opacity=".6" fill-opacity="' + f(0.35 + 0.5 * bl) + '"') + R(3, 6, 21, Lp - 36, mix("#5a3440", "#ff4d5e", bl), 1.4, 10, ' stroke-opacity=".6" fill-opacity="' + f(0.35 + 0.5 * bl) + '"') + (bl > 0.05 ? dots(t, -22, 10, 44, Lp - 44, Math.round(14 * bl), "#ffd0d5", 18) : ""));
  if (ck > 0) { var cyl = function (x0) { var h = Lp - 34, fh = h * fill; return '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="#0e3346"/>' + '<rect x="' + f(x0 + 2) + '" y="' + f(8 + h - fh) + '" width="16" height="' + f(Math.max(0, fh - 4)) + '" rx="8" fill="' + SAL + '" opacity=".85"/>' + '<rect x="' + f(x0) + '" y="6" width="20" height="' + f(h) + '" rx="10" fill="none" stroke="' + SIL + '" stroke-width="2.2"/>'; };
    inner += op(ck, (o.hl == "cyl" ? '<rect x="-34" y="0" width="68" height="' + (Lp - 20) + '" rx="30" fill="url(#glowC)"/>' : "") + G(0, 0, 1, cyl(-24) + cyl(4)) ); }
  s += '<g transform="translate(' + BASE[0] + ' ' + BASE[1] + ') scale(' + f(sx) + ' ' + f(sy) + ')">' + inner + '</g>';
  if (Math.abs(sy) < 0.35) s += op(1 - Math.abs(sy) / 0.35, E(320, 672 + sy * 60, 30 * sx, 24, "#163248", 2.4, ' stroke="' + CY + '" filter="url(#neon)"'));
  if (o.inc) s += op(o.inc, neon(pth("M300 " + f(706) + " Q320 714 342 706", RED, 3, "none", ' stroke-dasharray="7 6"')));
  return s;
}

// ══ الدعامة لوحدها (رسم هندسي): o.fill o.flow o.parts([1,1,1]) ══
function deviceBP(x, y, s, t, o) {
  o = o || {}; var P = o.parts || [1, 1, 1], fill = clamp(o.fill || 0), g = "";
  var R1 = [[110, -96], [132, -20], [120, 60], [96, 132]], C1 = [[70, 172], [-10, 180], [-80, 150], [-90, 118]], C2 = [[70, 172], [-40, 200], [-118, 160], [-128, 118]];
  var tb = o.tubes == null ? 1 : clamp(o.tubes); if (tb > 0) g += op(tb, neon(pth(smooth(R1), SIL, 4.5) + pth(smooth(C1), SIL, 4) + pth(smooth(C2), SIL, 4)));
  if (o.flow) { var fw = o.flow > 0; g += flow(fw ? R1 : R1.slice().reverse(), t, 5, SAL, 0.8, 6, 1, "none") + flow(fw ? C1 : C1.slice().reverse(), t, 4, SAL, 0.8, 5, 1, "none") + flow(fw ? C2 : C2.slice().reverse(), t + 0.1, 4, SAL, 0.8, 5, 1, "none"); }
  if (P[0]) { var cyl = function (x0) { var h = 300, fh = h * fill; return G(0, 0, pop(P[0]), '<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="#0e3346"/><rect x="' + (x0 + 4) + '" y="' + f(-186 + h - fh) + '" width="26" height="' + f(Math.max(0, fh - 8)) + '" rx="13" fill="' + SAL + '" opacity=".85"/>' + neon('<rect x="' + x0 + '" y="-190" width="34" height="' + h + '" rx="17" fill="none" stroke="' + SIL + '" stroke-width="3"/>') + '<path d="M' + (x0 + 8) + ' -170 V60" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>'); }; g += cyl(-145) + cyl(-107); }
  if (P[1]) { var lv = 1 - fill * 0.85; g += G(110, -160, pop(P[1]), glow(0, 0, 110, "glowC", 0.5) + circle(0, 0, 64, "#0e3346", false, 0) + clipD("M-64 0 A64 64 0 1 0 64 0 A64 64 0 1 0 -64 0 Z", '<path d="M-70 ' + f(64 - 128 * lv + Math.sin(t * 3) * 3) + ' q35 ' + f(-8 * Math.sin(t * 4)) + ' 70 0 t70 0 V70 H-70 Z" fill="' + SAL + '" opacity=".75"/>') + neon('<circle r="64" fill="none" stroke="' + SIL + '" stroke-width="3.4"/>') + E(-22, -26, 14, 8, "#fff", 0, ' opacity=".4"')); }
  if (P[2]) g += G(90, 170, pop(P[2]), pumpShape(0, 0, 0.62, t, { sq: o.sq || 0 }));
  return G(x, y, s, g);
}
// المضخة (شكل البلحة): o.sq عصر / o.btn ضغط الزرار / o.hlBtn
function pumpShape(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += R(-40, -96, 80, 56, "#173a50", 2.6, 14, ' stroke="' + SIL + '"');
  g += (o.hlBtn ? glow(0, -104, 56, "glowA", 0.9) : "") + R(-22, -112 + 8 * b, 44, 18, AMB, 2.2, 6);
  var w = 62 * (1 - 0.34 * sq), bulb = "M" + f(-w * 0.75) + " -44 C" + f(-w) + " 0 " + f(-w) + " 70 0 96 C" + f(w) + " 70 " + f(w) + " 0 " + f(w * 0.75) + " -44 Z";
  g += '<path d="' + bulb + '" fill="#0e3346"/>' + clipD(bulb, '<rect x="-80" y="' + f(-40 + 60 * sq) + '" width="160" height="160" fill="' + SAL + '" opacity=".7"/>') + neon(pth(bulb, SIL, 3));
  for (var i = 0; i < 4; i++) g += pth("M" + f(-w * 0.7) + " " + (14 + i * 18) + " Q0 " + (22 + i * 18) + " " + f(w * 0.7) + " " + (14 + i * 18), SIL, 1.4, "none", ' opacity=".35"');
  g += E(-18, -8, 8, 16, "#fff", 0, ' opacity=".3"');
  return G(x, y, s, g);
}
// صباع (من الجنب): (x,y) طرفه، ang اتجاهه بالدرجات
function finger(x, y, ang, s) { var g = E(196, 6, 62, 52, SKIN, 2.4) + pth("M150 -30 Q190 -46 236 -30", "#9c6a52", 2) + '<path d="M0 -20 C40 -22 110 -26 160 -24 V26 C110 26 40 22 0 20 A20 20 0 0 1 0 -20 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M2 -12 h22 a8 8 0 0 1 0 16 h-22" fill="#f3d0bd" stroke="' + INK + '" stroke-width="1.4" opacity=".9"/>' + pth("M70 -20 q6 20 0 40 M110 -20 q6 20 0 40", "#9c6a52", 1.6); return G(x, y, s || 1, g, ang); }
// إيد بتمسك وتعصر: o.sq
function pumpClose(x, y, s, t, o) {
  o = o || {}; var sq = clamp(o.sq || 0), b = clamp(o.btn || 0), g = "";
  g += glow(0, 0, 260, "glowC", 0.35);
  g += neon(pth("M-14 -112 C-20 -180 -60 -230 -120 -260 M14 -112 C30 -190 80 -230 140 -262", SIL, 6));
  if (o.flow) { var Pa = [[-14, -112], [-20, -170], [-60, -222], [-120, -260]], Pb = [[14, -112], [30, -180], [80, -230], [140, -262]]; g += flow(o.flow > 0 ? Pa.slice().reverse() : Pa, t, 4, SAL, 0.9, 6, 1, "none") + flow(o.flow > 0 ? Pb : Pb.slice().reverse(), t, 4, SAL, 0.9, 6, 1, "none"); }
  g += pumpShape(0, 0, 1.6, t, { sq: sq, btn: b, hlBtn: o.hlBtn });
  if (o.fingers) { var gap = lerp(112, 74, sq); g += op(o.fingers, finger(-gap, 66, 180, 1.1) + finger(gap, 66, 0, 1.1)); }
  if (o.top) g += op(o.top, finger(0, -196 + 14 * b, -90, 1.1));
  return G(x, y, s, g);
}

// ══ الشخصيات (جديدة، من قدام) ══ o: shirt pants hair("short","grey","hijab") beard expr("worry","smile","happy","calm") coat mask arm("press","hip","wave","heart") glasses dress
function person(x, y, s, t, o) {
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
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + WALLN + '"/>' + '<rect x="-600" y="820" width="1840" height="900" fill="' + FLOORN + '"/>' + neon(pth("M-600 820 H1240", CY, 2, "none", ' opacity=".45"'));
  s += R(400, 150, 170, 220, "#0a1622", 3, 8, ' stroke="' + CY + '" stroke-opacity=".5"') + pth("M485 150 V370 M400 260 H570", CY, 2, "none", ' opacity=".4"') + circle(530, 200, 22, "#f3f0d8", false, 0) + circle(540, 194, 20, "#0a1622", false, 0);
  for (var i = 0; i < 7; i++) s += circle(410 + hash(i) * 150, 160 + hash(i + 3) * 190, 1.6, "#fff", false, 0);
  s += glow(110, 330, 160, "glowA", 0.35 + 0.05 * Math.sin(t * 3)) + pth("M110 330 V820", "#3a4a58", 5) + shape("M70 330 L150 330 L130 270 L90 270 Z", "#e0b04a", false, 2);
  return s;
}
function orRoom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#10232f"/>' + '<rect x="-600" y="860" width="1840" height="900" fill="#0c1b25"/>' + neon(pth("M-600 860 H1240", GRN, 2, "none", ' opacity=".4"'));
  s += glow(320, 170, 300, "glowW", 0.25) + pth("M320 -100 V110", "#5d7180", 6) + shape("M220 110 H420 L390 170 H250 Z", "#c7d3db", false, 2.4) + E(320, 172, 70, 10, "#fff8dc", 0, ' opacity=".9"');
  // مونيتور
  s += R(470, 330, 140, 100, "#06121a", 3, 8, ' stroke="' + GRN + '" stroke-opacity=".6"');
  var d = ""; for (var i = 0; i <= 60; i++) { var xx = 478 + i * 2.1, ph = ((i / 60) * 2 + t * 1.2) % 1, yy = 390 - (ph > 0.45 && ph < 0.5 ? 34 : ph > 0.5 && ph < 0.55 ? -14 : 0); d += (i ? " L" : "M") + f(xx) + " " + f(yy); }
  return s + neon(pth(d, GRN, 2.4));
}

// ══ أيقونات ══
function pills(x, y, s, t) { var g = R(-46, -60, 92, 120, "#d06b3a", 2.6, 12) + R(-52, -92, 104, 36, "#e9f3f8", 2.4, 8) + R(-32, -26, 64, 48, "#e9f3f8", 1.8, 4) + T("Rx", 0, 8, 26, DK, 900); [[-80, 70], [70, 64], [92, 40]].forEach(function (p, i) { g += G(p[0], p[1], 1, R(-16, -8, 32, 16, i ? "#7be0d0" : "#e9f3f8", 2, 8) + line(0, -8, 0, 8, INK, 1.4), 30 + i * 40 + Math.sin(t * 2 + i) * 6); }); return G(x, y, s, g); }
function syringe(x, y, s, rot, push) { push = push || 0; var g = R(-80, -18, 124, 36, "#173a50", 2.6, 6) + R(-76 + 60 * push, -14, 116 - 60 * push, 28, SAL, 0, 4, ' opacity=".6"') + pth("M44 0 H110", INK, 3) + R(-92 + 60 * push, -7, 16, 14, "#8aa3b5", 1.6) + R(-126 + 60 * push, -22, 30, 44, "#8aa3b5", 2, 4) + pth("M" + (-92 + 60 * push) + " 0 H" + (-126 + 60 * push), INK, 6); for (var i = 0; i < 5; i++) g += pth("M" + (-46 + i * 18) + " -18 V-6", INK, 1.6); return G(x, y, s, g, rot); }
function grape(x, y, s) { var g = pth("M0 -62 q8 -18 26 -20", "#8fbf6a", 5) + shape("M4 -66 C30 -90 60 -70 40 -52 C30 -60 16 -62 4 -66 Z", "#5f8f3a", false, 2); [[0, -40], [-22, -26], [22, -26], [0, -10], [-18, 8], [18, 8], [0, 28]].forEach(function (p) { g += circle(p[0], p[1], 17, "#7d4a9a", false, 2) + circle(p[0] - 5, p[1] - 6, 4, "#c6a6d6", false, 0); }); return G(x, y, s, g); }
function balloon(x, y, s, k, t) { var w = lerp(20, 62, k), h = lerp(40, 86, k), g = pth("M0 " + f(h) + " q10 30 -6 60", INK, 2) + '<ellipse cx="0" cy="0" rx="' + f(w) + '" ry="' + f(h) + '" fill="' + RED + '" fill-opacity=".85" stroke="' + INK + '" stroke-width="2.4"/>' + E(-w * 0.35, -h * 0.4, w * 0.18, h * 0.16, "#fff", 0, ' opacity=".5"'); return G(x, y, s, g, Math.sin(t * 2) * 5); }
function sugarCube(x, y, s) { var c = function (cx, cy) { return shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy - 18) + " L" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " Z", "#f4f8fa", false, 2) + shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx - 20) + " " + (cy + 16) + " Z", "#cfdbe2", false, 2) + shape("M" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx + 20) + " " + (cy + 16) + " Z", "#9fb2be", false, 2); }; return G(x, y, s, c(-22, 10) + c(22, 10) + c(0, -18)); }
function clockW(x, y, r, frac, t) { var a = frac * 6.283 - Math.PI / 2, g = glow(0, 0, r * 1.6, "glowC", 0.4) + '<circle r="' + r + '" fill="#0a1824" stroke="' + CY + '" stroke-width="4" filter="url(#neon)"/>'; for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * r * 0.82, Math.sin(q) * r * 0.82, Math.cos(q) * r * 0.94, Math.sin(q) * r * 0.94, CY, 3); } g += '<path d="M0 0 L' + f(Math.cos(a) * r * 0.8) + ' ' + f(Math.sin(a) * r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 0 0 ' + f(-r * 0.8) + ' Z" fill="' + AMB + '" opacity=".25"/>'; g += line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, AMB, 5) + line(0, 0, 0, -r * 0.5, INK, 6) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, g); }
function calPage(x, y, txt, sub, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, R(-80, -90, 160, 180, "#0d2232", 3, 10, ' stroke="' + CY + '" filter="url(#neon)"') + R(-80, -90, 160, 44, CYD, 0, 10) + circle(-40, -90, 7, INK, false, 0) + circle(40, -90, 7, INK, false, 0) + T(sub || "أسبوع", 0, -58, 22, "#fff", 800) + T(txt, 0, 46, 66, AMB, 900)); }
function bacterium(x, y, s, t, i) { var g = ""; for (var k = 0; k < 6; k++) { var a = k / 6 * 6.283 + Math.sin(t * 3 + k) * 0.2; g += pth("M" + f(Math.cos(a) * 26) + " " + f(Math.sin(a) * 20) + " q" + f(Math.cos(a) * 16) + " " + f(Math.sin(a) * 6) + " " + f(Math.cos(a) * 24) + " " + f(Math.sin(a) * 18), "#9be07b", 2.4); } g += E(0, 0, 30, 22, "#3b8a3c", 2.4, ' stroke="#9be07b"') + circle(-8, -4, 4, "#9be07b", false, 0) + circle(10, 6, 3, "#9be07b", false, 0); return G(x + Math.sin(t * 2 + (i || 0)) * 6, y + Math.cos(t * 1.7 + (i || 0)) * 6, s, g, t * 20 + (i || 0) * 40); }
function shield(x, y, s, k) { return pbub(x, y, k, G(0, 0, s || 1, glow(0, 0, 90, "glowC", 0.6) + '<path d="M0 -60 L50 -40 C50 10 30 40 0 60 C-30 40 -50 10 -50 -40 Z" fill="#0e3346" stroke="' + CY + '" stroke-width="4" filter="url(#neon)"/>' + pth("M-18 0 L-4 14 L22 -16", GRN, 7))); }
function ruler(x, y, h, k) { if (k <= 0) return ""; var g = R(-18, 0, 36, h * k, "#2c4a5e", 2.4, 4, ' stroke="' + AMB + '"'); for (var i = 0; i * 20 < h * k; i++) g += line(-18, i * 20, i % 5 ? -6 : 4, i * 20, AMB, 2); return G(x, y, 1, g); }
function magnifier(x, y, s, t) { return G(x, y, s, glow(0, 0, 90, "glowC", 0.4) + '<circle r="56" fill="rgba(79,209,232,.12)" stroke="' + INK + '" stroke-width="8"/><circle r="56" fill="none" stroke="' + CY + '" stroke-width="3" filter="url(#neon)"/>' + pth("M40 40 L100 100", "#8a6a4a", 16) + E(-18, -22, 12, 8, "#fff", 0, ' opacity=".35"'), -10 + Math.sin(t * 2) * 6); }
function bar(x, yB, w, h, col, k, lbl, val) { var hh = h * ease(k); var g = '<rect x="' + f(x - w / 2) + '" y="' + f(yB - hh) + '" width="' + w + '" height="' + f(hh) + '" rx="8" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="3" filter="url(#neon)"/>'; if (k > 0.2) g += T(val, x, yB - hh - 18, 40, col, 900); return g + T(lbl, x, yB + 44, 26, INK, 800); }
function implantIcon(x, y, s, on) { var c = on ? SAL : "#3a5163"; return G(x, y, s, R(-26, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + R(-8, -40, 14, 70, c, 2, 7, ' fill-opacity=".7"') + circle(22, -26, 13, c, false, 2) + E(16, 42, 9, 11, c, 2)); }

// ══ كارت الصفحة (مشهد المتابعة) بالستايل الغامق ══
var FBB = "#1877f2";
function pageCardN(t, followed, k) {
  if (k <= 0) return ""; var ink0 = INK; INK = "#1b222b"; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += '<rect x="40" y="150" width="560" height="780" rx="26" fill="#ffffff" stroke="' + CY + '" stroke-width="3" filter="url(#neon)"/>';
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#f2dfe4", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#fff6f6") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  var av = '<circle r="80" fill="#cfe3ec"/>' + person(-34, 190, 0.5, t, mixo(MAN, { expr: "happy" })) + person(36, 190, 0.48, t, mixo(WIFE, { expr: "happy" }));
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
function callout(n, x, y, k) { return pbub(x, y, k, glow(0, 0, 50, "glowA", 0.7) + '<circle r="26" fill="rgba(8,18,28,.95)" stroke="' + AMB + '" stroke-width="3" filter="url(#neon)"/>' + T(n, 0, 10, 28, AMB, 900)); }
// ══ المشاهد (0 لـ23) ══
function K(u, a, b) { return clamp((u - a) / ((b || 0.6))); }
function pulse(u, per) { return Math.max(0, Math.sin(u / per * Math.PI * 2)); }

// 0: الراجل قلقان، وزرار بيتداس بصباع
shot(0, camPush(320, 560, 1, 1.07), function (u, d, t) {
  var s = nightRoom(t), pr = pulse(u - 0.6, 1.1);
  s += person(200, 940, 1.3, t, mixo(MAN, { expr: u > 3 ? "calm" : "worry" }));
  s += qMark(200, 330, K(u, 0.3), t, 0.9);
  var bx = 470, by = 600, rp = (u * 0.9) % 1;
  s += op(K(u, 0.2), glow(bx, by, 170, "glowC", 0.5 + 0.4 * pr) + '<circle cx="' + bx + '" cy="' + by + '" r="' + f(70 + rp * 90) + '" fill="none" stroke="' + CY + '" stroke-width="3" opacity="' + f(1 - rp) + '"/>' + '<circle cx="' + bx + '" cy="' + by + '" r="70" fill="#0a1824" stroke="' + CY + '" stroke-width="5" filter="url(#neon)"/>' + '<circle cx="' + bx + '" cy="' + f(by + 4 * pr) + '" r="48" fill="' + mix("#1f6f85", "#6fe3ff", pr) + '" stroke="' + INK + '" stroke-width="3"/>');
  s += op(K(u, 0.4), finger(bx, by - 52 + 18 * pr, -90, 1.1));
  return s + tag("بضغطة صباع؟", 320, 160, K(u, 2.6, 0.5), AMB, 40);
});
// 1: فين الدعامة؟ صورة أشعة وعلامات استفهام
shot(1, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { art: 0.5 }) + frameHud(70, 90, 500, 920);
  s += qMark(412, 560, K(u, 0.2), t, 0.6) + qMark(320, 760, K(u, 0.7), t + 1, 0.6) + qMark(420, 860, K(u, 1.2), t + 2, 0.55);
  return s + T("SCAN", 110, 130, 26, CY, 800, "start");
});
// 2: الانتصاب الطبيعي: دم بيملا الاسطوانتين، زي البلونة
shot(2, camMove([320, 640, 1.08], [330, 600, 1.15]), function (u, d, t) {
  var bl = ease(K(u, 0.8, 2.2)), e = 0.3 * ease(K(u, 1.6, 2.2));
  var s = scanBg(t) + bodyScan(t, { art: 1, blood: bl, e: e });
  s += label(310, 720, 190, 860, "اسطوانتين", AMB, K(u, 0.4, 0.8));
  s += inset(520, 300, 95, balloon(0, -10, 0.85, bl, t), K(u, 1.6));
  return s + tag("دم", 160, 360, K(u, 0.6), RED, 34);
});
// 3: الشرايين والأعصاب تعبانة
shot(3, camMove([320, 560, 1.05], [320, 590, 1.1]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { art: 1, artBad: u > 0.6, nerve: K(u, 1.2), nerveBad: 1, blood: 0.18 + 0.08 * Math.sin(t * 3) });
  s += label(268, 470, 200, 400, "الشرايين", RED, K(u, 0.3, 0.8)) + label(300, 560, 200, 520, "الأعصاب", YEL, K(u, 1.3, 0.8));
  s += pbub(520, 300, K(u, 2.2), sugarCube(0, 0, 1.2)) + tag("السكر", 520, 400, K(u, 2.4), AMB, 28);
  s += tag("البروستاتا", 500, 700, K(u, 3.4), AMB, 28) + op(K(u, 3.4), neon(pth("M440 690 Q380 650 340 630", AMB, 3, "none", ' stroke-dasharray="6 6"')));
  return s + xMark(160, 860, K(u, 4.6), 0.9);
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
shot(6, camMove([320, 700, 1.3], [320, 720, 1.5]), function (u, d, t) {
  var k = ease(K(u, 0.8, 1.6));
  var s = scanBg(t) + bodyScan(t, { cyl: k, nat: 1 - k, hl: k > 0.5 ? "cyl" : "", tubes: 0 });
  s += op(K(u, 0.5) * (1 - k), neon(pth("M220 760 L270 760", AMB, 4) + pth("M262 752 L274 760 L262 768", AMB, 4)));
  return s + label(338, 760, 420, 860, "سيليكون", SAL, K(u, 1.8, 0.8), 20);
});
// 7: الخزان جنب المثانة
shot(7, camMove([330, 650, 1.25], [350, 600, 1.4]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { cyl: 1, res: K(u, 0.3, 1), tubes: 0, hl: u > 2 ? "blad" : "res" });
  s += label(440, 548, 470, 450, "خزان", SAL, K(u, 0.9, 0.8), 20) + label(290, 580, 250, 470, "المثانة", AMB, K(u, 2.2, 0.8), 20);
  return s + op(K(u, 1.4), tag("محلول ملح", 440, 680, 1, SAL, 20));
});
// 8: المضخة في الكيس، قد حباية العنب
shot(8, camMove([340, 740, 1.3], [350, 780, 1.45]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { cyl: 1, res: 1, pump: K(u, 0.3, 1), tubes: 0, hl: "pump" });
  s += label(394, 836, 450, 920, "مضخة", AMB, K(u, 0.8, 0.8), 20);
  return s + inset(470, 660, 66, grape(0, 6, 0.9), K(u, 1.8));
});
// 9: بيضغط على المضخة بصوابعه كذا مرة
shot(9, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var sq = u > 0.5 ? pulse(u - 0.5, 0.85) : 0, n = u < 0.5 ? 0 : Math.min(3, Math.floor((u - 0.5) / 0.85) + 1);
  var s = scanBg(t) + pumpClose(320, 600, 1.15, t, { sq: sq, fingers: K(u, 0.1, 0.4), flow: 1 });
  return s + tag("ضغطة " + ar(n), 320, 970, n > 0 ? 1 : 0, AMB, 34);
});
// 10: كل ضغطة بتسحب من الخزان وتدفع في الاسطوانتين
shot(10, camMove([350, 700, 1.25], [340, 690, 1.3]), function (u, d, t) {
  var fl = 0.55 * ease(u / d), pr = pulse(u, 0.8);
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: fl, flow: 1, press: pr, hl: pr > 0.6 ? "pump" : "" });
  s += label(446, 560, 470, 450, "خزان", SAL, K(u, 0.3, 0.6), 20) + label(306, 760, 270, 880, "اسطوانتين", SAL, K(u, 1.8, 0.6), 20);
  return s;
});
// 11: يتملوا ويبقوا جامدين
shot(11, camMove([330, 640, 1.15], [330, 600, 1.2]), function (u, d, t) {
  var k = ease(K(u, 0.2, 2.4));
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: lerp(0.55, 1, k), e: k, flow: k < 1 ? 1 : 0, hl: k > 0.9 ? "cyl" : "" });
  s += R(500, 340, 34, 360, "#0a1824", 2.4, 17, ' stroke="' + CY + '"') + R(504, 344 + 352 * (1 - k), 26, 352 * k, SAL, 0, 13, ' opacity=".8"');
  return s + T(ar(Math.round(100 * k)) + "٪", 517, 320, 32, SAL, 900) + tag("جامدين", 320, 200, K(u, 2.4), SAL, 36);
});
// 12: الزرار في المضخة
shot(12, camPush(320, 560, 1.02, 1.08), function (u, d, t) {
  var b = u > 1 ? pulse(u - 1, 1.2) : 0;
  var s = scanBg(t) + pumpClose(320, 640, 1.1, t, { btn: b, top: K(u, 0.3, 0.5), hlBtn: 1 });
  return s + label(340, 516, 520, 400, "زرار", AMB, K(u, 0.6, 0.8));
});
// 13: الصمام يفتح والمحلول يرجع للخزان
shot(13, camMove([330, 620, 1.15], [340, 660, 1.22]), function (u, d, t) {
  var k = ease(K(u, 0.4, 3.2));
  var s = scanBg(t) + bodyScan(t, { dev: 1, fill: 1 - k, e: 1 - k, flow: k < 1 ? -1 : 0, hl: u < 1.2 ? "pump" : "res" });
  s += label(370, 806, 450, 930, "الصمام", AMB, K(u, 0.2, 0.6), 20);
  return s + op(K(u, 1.5), neon(pth("M470 760 Q500 650 460 590", SAL, 4) + pth("M452 600 L460 588 L470 602", SAL, 4)));
});
// 14: محدش يشوفها من برّه
shot(14, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var s = nightRoom(t) + person(320, 990, 1.45, t, mixo(MAN, { expr: "smile", arm: "hip" }));
  var my = lerp(640, 780, (Math.sin(u * 2.4) + 1) / 2);
  s += op(K(u, 0.2) * (1 - K(u, 2.1, 0.3)), magnifier(lerp(380, 300, (Math.sin(u * 1.7) + 1) / 2), my, 1, t));
  return s + check(500, 300, K(u, 2.2)) + tag("مش باينة", 320, 160, K(u, 2.3), GRN, 36);
});
// 15: العملية حوالي ساعة تحت البنج، جرح صغير
shot(15, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = orRoom(t) + person(170, 960, 1.15, t, mixo(DOC, { mask: 1, arm: "press" }));
  s += clockW(470, 560, 70, 0.85 * ease(u / d), t) + tag("ساعة", 470, 680, K(u, 0.6), AMB, 30);
  var mini = G(0, 0, 1.5, G(-320, -710, 1, bodyScan(t, { dev: 1, inc: K(u, 2) })));
  return s + inset(470, 850, 100, mini, K(u, 1.6)) + op(K(u, 2.6), T("جرح صغير", 470, 980, 24, RED, 800));
});
// 16: بعد ٤–٦ أسابيع الدكتور بيعلّمه
shot(16, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = scanBg(t), wk = Math.min(6, 1 + Math.floor(ease(u / (d * 0.75)) * 5.99));
  s += calPage(320, 360, ar(wk), "أسبوع", K(u, 0.1));
  s += person(170, 1000, 1.05, t, mixo(DOC, { arm: "wave", expr: "smile" })) + person(470, 1000, 1.05, t, mixo(MAN, { expr: "smile" }));
  return s + tag("من ٤ لـ٦ أسابيع", 320, 560, K(u, 2.8), AMB, 30);
});
// 17: الإحساس والقذف بيفضلوا، والأعصاب سليمة
shot(17, camMove([320, 600, 1.08], [320, 620, 1.14]), function (u, d, t) {
  var s = scanBg(t) + bodyScan(t, { dev: 1, nerve: K(u, 0.2, 1), art: 0.6 });
  s += label(300, 560, 210, 470, "الأعصاب", YEL, K(u, 1.2, 0.8));
  return s + check(500, 330, K(u, 2.4)) + tag("سليمة", 500, 440, K(u, 2.8), GRN, 30);
});
// 18: مش بتطوّل، وخطر الالتهاب ٢٪
shot(18, camPush(320, 600, 1, 1.05), function (u, d, t) {
  var h = d * 0.45, s = scanBg(t);
  if (u < h + 0.4) s += op(1 - K(u, h, 0.4), bodyScan(t, { dev: 1 }) + ruler(240, 672, 150, K(u, 0.4, 0.8)) + tag("نفس الطول", 320, 220, K(u, 1, 0.5), AMB, 34));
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
  st.forEach(function (q, i) { var k = K(u, 0.2 + i * 0.5, 0.5); if (k <= 0) return; s += op(k, '<rect x="' + (q[0] - 80) + '" y="' + q[1] + '" width="160" height="' + (1000 - q[1]) + '" fill="#0e2a3c" stroke="' + (i == 2 ? AMB : CY) + '" stroke-width="3" filter="url(#neon)"/>' + T(q[3], q[0], q[1] + 50, 28, i == 2 ? AMB : INK, 800)); });
  s += pbub(150, 760, K(u, 0.3), pills(0, 0, 0.6, t)) + pbub(320, 610, K(u, 0.8), syringe(0, 0, 0.7, -30, 0.5)) + pbub(490, 440, K(u, 1.3), glow(0, 0, 90, "glowA", 0.8) + implantIcon(0, 0, 1.5, 1));
  return s + op(K(u, 1.8), sparkle(490, 440, t, 1, 6, 110)) + tag("أعلى رضا", 470, 250, K(u, 2.4), AMB, 36);
});
// 21: ٩٠٪ راضيين، أكتر من الحبوب
shot(21, camPush(320, 580, 1, 1.04), function (u, d, t) {
  var s = scanBg(t) + R(80, 880, 480, 3, CY, 0);
  s += bar(200, 880, 120, 470, SAL, K(u, 0.3, 1.4), "الدعامة", ar(counter(u, 0.3, 1.7, 0, 90)) + "٪") + bar(410, 880, 120, 300, GREY, K(u, 1.8, 1.2), "الحبوب", "أقل");
  return s + pbub(470, 330, K(u, 2.6), glow(0, 0, 90, "glowA", 0.7) + person(0, 150, 0.6, t, mixo(MAN, { expr: "happy", arm: "wave" })));
});
// 22: الزوجات كمان، حياتهم اتحسنت
shot(22, camPush(320, 600, 1, 1.06), function (u, d, t) {
  var s = nightRoom(t) + glow(320, 560, 300, "glowA", 0.35 * K(u, 0.6));
  s += person(230, 990, 1.3, t, mixo(MAN, { expr: "happy" })) + person(410, 990, 1.26, t, mixo(WIFE, { expr: "happy", arm: "heart" }));
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + hash(i)) % 1; s += op(K(u, 0.8) * Math.sin(p * Math.PI), heart(200 + hash(i + 3) * 240, 520 - p * 300, 0.9 + hash(i) * 0.6, i % 2 ? RED : "#ff8fa3")); }
  return s + tag("اتحسنت", 320, 170, K(u, 2.4), AMB, 38);
});
// 23: مشهد المتابعة: لايك + متابعة
shot(23, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var tap = u > 2.35, s = scanBg(t) + pageCardN(t, u > 2.5, K(u, 0, 0.5));
  s += likeIconN(150, 230, K(u, 1.8, 0.5), t);
  var hk = K(u, 1.9, 0.4) * (1 - K(u, 2.9, 0.4));
  s += op(hk, tapHand(470, 690, 1.1, tap && u < 2.6 ? 1 : 0));
  return s + op(K(u, 2.6), sparkle(450, 655, t, 1, 6, 150));
});
