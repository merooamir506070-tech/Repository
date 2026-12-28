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
// ── رسومات الشعر الكيرلي: راس من ورا، خصلة، قطاع، قشور، إيد، جهاز الرطوبة ──
var hsh = hash, GOLD = "#e2b23c", METALD = "#8b939b";
var CORAL = "#cf5f47", CORALD = "#a8452f", WETH = "#4d3a38", WETL = "#a08f98", DRYH = "#7d523a", DRYL = "#b98660", DRYD = "#4a2e20", WATER = "#5f9cc4", WATERL = "#a9d0e6", GEL = "#e0ac3c", BRSK = "#c98d68", BRSD = "#a66d4b";
// خصلة ملولوة رفيعة (خط متموّج بإطار ولمعة)
function curlLock(x0, y0, x1, y1, amp, wl, w, col, hi, t, ph) {
  var len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(6, Math.round(len / (wl / 5))), P = [], H = "";
  for (var i = 0; i <= n; i++) { var q = i / n, a = q * len / wl * 6.283 + ph, sw = Math.sin(t * 1.3 + ph) * 5 * q * q; P.push([lerp(x0, x1, q * q * 0.6 + q * 0.4) + Math.sin(a) * amp * Math.min(1, q * 4) + sw, lerp(y0, y1, q)]); }
  var d = smooth(P);
  if (amp > 1) for (i = 1; i < n; i++) { if (Math.cos((i / n) * len / wl * 6.283 + ph) > 0.55) H += "M" + f(P[i][0] - w * 0.22) + " " + f(P[i][1] - w * 0.3) + " l" + f(w * 0.44) + " " + f(w * 0.45) + " "; } else H = d;
  return P_(d, INK, w + 4) + P_(d, col, w) + (H ? P_(H, hi, amp > 1 ? w * 0.26 : 1.6, ' opacity=".8"') : "");
}
// سحابة شعر هايش: بتترسم مرة واحدة وتتكبر
var CLOUD = (function () {
  var B = "", n = 46; for (var i = 0; i <= n; i++) { var a = i / n * 6.283, r = 178 + 16 * Math.sin(i * 2.7) + 10 * hsh(i % n); B += (i ? "L" : "M") + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r * 0.98) + " "; }
  function st(n0, n1, rmin, rmax, len) { var d = ""; for (var i = n0; i < n1; i++) { var a = hsh(i) * 6.283, r = lerp(rmin, rmax, Math.sqrt(hsh(i + 999))), x = Math.cos(a) * r, y = Math.sin(a) * r, b = a + 1.57 + (hsh(i + 55) - 0.5) * 2.2, l = len * (0.6 + hsh(i + 77) * 0.8), c = (hsh(i + 31) - 0.5) * l * 1.2, ux = Math.cos(b), uy = Math.sin(b); d += "M" + f(x) + " " + f(y) + " q" + f(ux * l * 0.3 - uy * c) + " " + f(uy * l * 0.3 + ux * c) + " " + f(ux * l * 0.6) + " " + f(uy * l * 0.6) + " t" + f(ux * l * 0.4 + uy * c * 0.3) + " " + f(uy * l * 0.4 - ux * c * 0.3) + " "; } return d; }
  function out(n0, n1) { var d = ""; for (var i = n0; i < n1; i++) { var a = i / (n1 - n0) * 6.283 + hsh(i), r = 165, l = 30 + 38 * hsh(i + 5), ux = Math.cos(a), uy = Math.sin(a), c = (hsh(i + 8) - 0.5) * 60; d += "M" + f(ux * r) + " " + f(uy * r) + " q" + f(ux * l * 0.6 - uy * c) + " " + f(uy * l * 0.6 + ux * c) + " " + f(ux * l) + " " + f(uy * l) + " "; } return d; }
  return P_(out(0, 120), INK, 1.8) + '<path d="' + B + 'Z" fill="' + DRYH + '" stroke="none"/>' + P_(st(0, 150, 10, 170, 62), DRYD, 3.2) + P_(st(200, 380, 10, 178, 56), DRYL, 2.6) + P_(st(400, 500, 10, 180, 50), INK, 1.5) + P_(out(500, 590), DRYL, 1.6);
})();
function cloud(x, y, s, t) { return G(x, y, s * (1 + 0.012 * Math.sin(t * 2.2)), CLOUD, Math.sin(t * 0.9) * 1.6); }
// الراس من ورا. o.wet شعر مبلول، o.frizz من 0 لـ1، o.dry كيرلي محدد ناشف، o.straight شعر ناعم
function backHead(x, y, s, t, o) {
  o = o || {}; var fz = clamp(o.frizz || 0), g = "", col = o.dry ? DRYH : o.straight ? "#4b3328" : mix(WETH, DRYH, fz), hi = o.dry ? DRYL : o.straight ? "#94694c" : mix(WETL, DRYL, fz);
  g += shape("M-34 -70 L-36 -8 C-70 14 -150 26 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 70 14 36 -8 L34 -70 Z", BRSK, false, 3);
  g += shape("M-48 -4 C-80 18 -150 28 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 80 18 48 -4 C24 16 -24 16 -48 -4 Z", CORAL, true, 3) + P_("M-48 4 C-24 26 24 26 48 4", CORALD, 3) + P_("M-150 170 C-140 250 -146 330 -150 440 M150 170 C140 250 146 330 150 440", CORALD, 3) + P_("M-90 110 C-60 130 -44 170 -40 210 M90 110 C60 130 44 170 40 210", CORALD, 2.4);
  if (fz > 0.02) g += op(fz * 3, cloud(0, -190, lerp(0.62, o.big || 1.1, ease(fz)), t));
  if (fz < 0.98) {
    var h = shape("M-98 -190 C-104 -330 104 -330 98 -190 C100 -110 60 -70 0 -66 C-60 -70 -100 -110 -98 -190 Z", col, false, 3), st = o.straight, ly = st ? 3 : 4, nn = st ? 13 : 10;
    for (var L0 = 0; L0 < ly; L0++) for (var i = 0; i < nn; i++) {
      var a = ((i + (L0 % 2) * 0.5) / (nn - 0.5) - 0.5) * 2, j = L0 * 20 + i, w0 = 96 * Math.sqrt(1 - Math.pow(0.78 - L0 * 0.26, 2)), sx = a * w0, sy = -190 - 112 * (0.8 - L0 * 0.25) * (1 - a * a * 0.5), spread = st ? 1.02 : 1.42 + fz * 0.5, ex = a * 100 * spread, ey = (st ? 84 : 36) - a * a * (st ? 18 : 62) + hsh(j) * (st ? 6 : 34) + (o.down || 0) * 34 - fz * 60;
      h += curlLock(sx, sy, ex, ey, st ? 0.4 : 9 + fz * 8, 44 + hsh(j + 3) * 12, st ? 15 : 14, col, hi, t, hsh(j + 9) * 6.28);
    }
    g += op(1 - Math.max(0, fz - 0.45) * 2, h);
  }
  if (o.wet && fz < 0.5) for (var q = 0; q < 9; q++) { var p = (t * 0.45 + hsh(q + 3)) % 1, dx = (hsh(q + 40) - 0.5) * 230; g += op(1 - p, dropS(dx, lerp(20, 270, p * p), 0.34, WATER)); }
  return G(x, y, s, g);
}
// خصلة كبيرة ملفوفة شريط. o.wet/o.gel غلاف، o.frizz انفكاك
function bigLock(x, y0, len, w, t, o) {
  o = o || {}; var n = o.n || 6, p = len / n, h = p * 0.74, sl = p * 0.42, back = "", front = "", lines = "", hl = "", fz = clamp(o.frizz || 0), col = mix(DRYH, "#4a3230", o.wet || 0), hiC = mix(DRYL, "#9fb9c9", o.wet || 0), g = "";
  function X(yy) { return x + Math.sin(t * 1.2 + yy * 0.004) * 7 * (yy - y0) / len; }
  for (var i = 0; i < n; i++) {
    var y = y0 + i * p, W = w * (i === n - 1 ? 0.8 : 1), X0 = X(y), l = X0 - W, r = X0 + W, by = y + p, c = 16;
    if (i < n - 1) back += "M" + f(r) + " " + f(y + sl) + " L" + f(r) + " " + f(y + sl + h) + " L" + f(l) + " " + f(by + h * (i === n - 2 ? 0.25 : 0.9)) + " L" + f(l) + " " + f(by) + " Z ";
    if (i === n - 1) front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " C" + f(r) + " " + f(y + h) + " " + f(X0 + W * 0.2) + " " + f(y + p) + " " + f(X0 + W * 0.7) + " " + f(y + p * 1.25) + " C" + f(X0 - W * 0.3) + " " + f(y + p * 1.2) + " " + f(l) + " " + f(y + h) + " " + f(l) + " " + f(y) + " Z ";
    else front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " Q" + f(r + 9) + " " + f(y + sl + h / 2) + " " + f(r) + " " + f(y + sl + h) + " C" + f(X0 + W * 0.4) + " " + f(y + sl + h + c) + " " + f(X0 - W * 0.4) + " " + f(y + h + c) + " " + f(l) + " " + f(y + h) + " Q" + f(l - 9) + " " + f(y + h / 2) + " " + f(l) + " " + f(y) + " Z ";
    if (i < n - 1) for (var k = 1; k < 7; k++) { var yy = y + h * k / 7, d = "M" + f(l + 3) + " " + f(yy) + " C" + f(X0 - W * 0.4) + " " + f(yy + c) + " " + f(X0 + W * 0.4) + " " + f(yy + sl + c) + " " + f(r - 3) + " " + f(yy + sl) + " "; if (k === 3 || k === 4) hl += "M" + f(X0 - W * 0.45) + " " + f(yy + c * 0.75 + sl * 0.12) + " Q" + f(X0) + " " + f(yy + sl * 0.5 + c * 0.9) + " " + f(X0 + W * 0.4) + " " + f(yy + sl * 0.82 + c * 0.62) + " "; else lines += d; }
  }
  if (fz < 0.95) {
    var all = back + front, b = "";
    if (o.wet || o.gel) { var cc = o.gel ? GEL : WATER, ka = o.gel || o.wet; b += op(ka, '<path d="' + all + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + all + '" fill="' + cc + '" stroke="' + (o.gel ? "#f0cd7a" : WATERL) + '" stroke-width="25" stroke-linejoin="round"/>'); }
    b += shape(back, mix(col, "#1d1512", 0.55), false, 2.6) + shape(front, col, false, 2.8) + P_(lines, mix(col, "#1d1512", 0.5), 1.5) + P_(hl, hiC, 3.4);
    if (o.wet) b += op(o.wet * 0.38, '<path d="' + front + '" fill="' + WATER + '"/>');
    g += op(1 - Math.max(0, fz - 0.3) * 1.5, b);
  }
  if (fz > 0.02) {
    var D = ["", "", ""]; for (var j = 0; j < 72; j++) { var P = [], ph = hsh(j) * 6.28, fr = 9 + hsh(j + 20) * 12, a0 = (hsh(j + 50) - 0.5) * 2; for (i = 0; i <= 14; i++) { var q = i / 14, sp = w * (0.55 + fz * (0.35 + 1.15 * q)); P.push([x + a0 * sp + Math.sin(q * fr + ph + t * (0.5 + hsh(j) * 0.6)) * (8 + 26 * fz) * Math.min(1, q * 5 + 0.2), y0 + q * len * (0.86 + hsh(j + 70) * 0.18)]); } D[j % 3] += smooth(P) + " "; }
    g += op(fz * 5, P_(D[0], INK, 2.2) + P_(D[1], DRYH, 3.4) + P_(D[2], DRYL, 2.6));
  }
  return g;
}
// قطاع الشعرات: k من 0 (بعيد) لـ1 (حزمة)، wet سمك المية، gel
var XS = [[0, 0], [-190, -170], [30, -215], [205, -120], [-215, 60], [195, 110], [-20, 215]];
function strands7(x, y, s, t, o) {
  var k = o.k || 0, P = XS.map(function (p, i) { var a = i ? (i - 1) / 6 * 6.283 + 0.3 : 0, r = i ? 96 : 0, wob = 5 * (1 - k * 0.6); return [lerp(p[0], Math.cos([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.sin(t * 1.7 + i * 2) * wob, lerp(p[1], Math.sin([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.cos(t * 1.5 + i * 3) * wob]; }), g = "";
  function goo(pad, col, th) { var d = ""; for (var i = 0; i < 7; i++) { d += '<circle cx="' + f(P[i][0]) + '" cy="' + f(P[i][1]) + '" r="' + f(42 + pad) + '" fill="' + col + '"/>'; for (var j = 0; j < i; j++) { var D = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), w = th * clamp((190 - D) / 70); if (w > 4) d += '<path d="M' + f(P[i][0]) + ' ' + f(P[i][1]) + ' L' + f(P[j][0]) + ' ' + f(P[j][1]) + '" stroke="' + col + '" stroke-width="' + f(w + (col === INK ? 7 : 0)) + '"/>'; } } return d; }
  if (o.wet > 0.02) g += goo(26 * o.wet + 3.5, INK, 84 * o.wet) + goo(26 * o.wet, WATER, 84 * o.wet);
  if (o.gel > 0.02) g += goo(30 * o.gel + 3.5, INK, 100) + goo(30 * o.gel, GEL, 100);
  P.forEach(function (p, i) { g += circle(p[0], p[1], 42, DRYH, true, 3) + circle(p[0], p[1], 9, DRYD, false, 1.6) + P_("M" + f(p[0] - 26) + " " + f(p[1] - 14) + " Q" + f(p[0] - 16) + " " + f(p[1] - 30) + " " + f(p[0] + 2) + " " + f(p[1] - 31), DRYL, 4); });
  return G(x, y, s, g);
}
// بخار
function steam(x, y, t, k, n, w) { var s = ""; for (var i = 0; i < (n || 5); i++) { var p = (t * 0.5 + hsh(i + 2)) % 1, xx = x + (i / Math.max(1, (n || 5) - 1) - 0.5) * (w || 200), yy = y - p * 170; s += op(k * Math.sin(p * 3.14), P_("M" + f(xx) + " " + f(yy) + " q18 -18 0 -38 t0 -38", "#8fb6cc", 5)); } return s; }
function gauge(x, y, v, txt) { var H = 300; return R(x - 24, y, 48, H, "#f8f2e4", 3, 24) + clipD("M" + (x - 20) + " " + (y + 4) + " h40 v" + (H - 8) + " h-40 Z", R(x - 20, y + 4 + (H - 8) * (1 - v), 40, (H - 8) * v + 2, WATER, 0)) + [0.25, 0.5, 0.75].map(function (q) { return line(x + 24, y + H * q, x + 38, y + H * q, INK, 2.4); }).join("") + T(txt || "مية", x, y + H + 44, 32, BLUE, 900); }
function clockS(x, y, r, a, k) { return pbub(x, y, k == null ? 1 : k, circle(5, 6, r, INK, false, 0) + circle(0, 0, r, "#f8f2e4", false, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * 0.5236; return line(Math.cos(b) * r * 0.8, Math.sin(b) * r * 0.8, Math.cos(b) * r * 0.9, Math.sin(b) * r * 0.9, INK, 2.6); }).join("") + line(0, 0, Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7, ORANGE, 4.5) + line(0, 0, Math.sin(a / 12 + 1) * r * 0.45, -Math.cos(a / 12 + 1) * r * 0.45, INK, 5.5) + circle(0, 0, 5, INK, false, 0)); }
function xMark(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, P_("M-60 -60 L60 60 M60 -60 L-60 60", INK, 27) + P_("M-60 -60 L60 60 M60 -60 L-60 60", ORANGE, 19)); }
// إيد جاية من اليمين. pose: point / flat
function handR(x, y, s, rot, pose) {
  var g = shape("M70 -36 C140 -42 300 -56 620 -62 L620 74 C300 62 140 46 70 40 Z", BRSK, true, 3), pt = pose === "point";
  if (pt) g += tube([[60, 34], [22, 38], [30, 50]], 24, BRSD) + shape("M20 -34 C50 -52 110 -46 120 0 C116 46 60 58 26 44 C6 30 4 -20 20 -34 Z", BRSK, false, 3) + tube([[56, -26], [0, -30], [-74, -26]], 23, BRSK) + tube([[52, 0], [14, -4], [16, 8], [40, 10]], 21, BRSK) + tube([[52, 20], [18, 17], [20, 29], [42, 30]], 20, BRSK) + P_("M-72 -31 L-60 -31", "#f3d9c4", 7) + tube([[84, -28], [52, -44], [26, -46]], 20, BRSK);
  else g += shape("M20 -40 C50 -58 110 -48 120 0 C116 48 60 62 22 46 C4 30 4 -24 20 -40 Z", BRSK, false, 3) + [[-32, -66], [-11, -84], [11, -82], [32, -62]].map(function (q) { return tube([[46, q[0]], [0, q[0] * 1.1], [q[1], q[0] * 1.15 + 6]], 21, BRSK) + P_("M" + q[1] + " " + f(q[0] * 1.15 + 2) + " l9 -2", "#f3d9c4", 7); }).join("") + tube([[88, -34], [50, -62], [10, -68]], 22, BRSK);
  return G(x, y, s, g, rot);
}
// شعرة متكبرة بقشورها. o.lift رفع القشور، o.swell انتفاخ
function shaft(x, y, s, t, o) {
  o = o || {}; var lf = clamp(o.lift || 0), W = 150 * (1 + 0.28 * (o.swell || 0)), g = "", pit = 84, col = o.col || "#b57a55";
  g += R(-W, -720, W * 2, 1440, DRYD, 3, 0);
  for (var r = 8; r >= -8; r--) for (var q = 0; q < 7; q++) { var c = [-3, 3, -2, 2, -1, 1, 0][q] + (r & 1 ? 0.5 : 0); if (c > 3) c = -3.5; var a = c * 0.42, cx = W * Math.sin(a), hw = W * 0.27 * Math.cos(a) + 13, j = (r + 9) * 9 + q, hh = 122 + hsh(j) * 14, up = lf * (0.55 + 0.9 * hsh(j + 5)), rot = -Math.sin(a) * 34 * up + (hsh(j + 2) - 0.5) * 22 * up + Math.sin(t * 3 + j) * 2.4 * lf;
    var y0 = r * pit - 40, hx = hsh(j + 7) * 10, d = "M" + f(-hw) + " 0 L" + f(hw) + " 0 L" + f(hw * 1.03) + " " + f(hh - 16 - hx) + " Q" + f(hw * 0.4) + " " + f(hh + 10) + " 0 " + f(hh) + " Q" + f(-hw * 0.5) + " " + f(hh + 12) + " " + f(-hw * 1.03) + " " + f(hh - 18) + " Z";
    g += G(cx, y0, 1, (up > 0.05 ? '<path d="' + d + '" transform="translate(' + f(-9 * up) + ' ' + f(14 * up) + ')" fill="#2a1a12" opacity=".6"/>' : "") + shape(d, mix(mix(col, "#e0b48e", hsh(j + 11) * 0.45), "#6b452f", Math.abs(c) * 0.12 + lf * 0.12), true, 2.4) + P_("M" + f(-hw * 0.4) + " " + f(hh * 0.62) + " l0 " + f(hh * 0.25) + " M" + f(hw * 0.25) + " " + f(hh * 0.55) + " l0 " + f(hh * 0.3), "#6b452f", 1.6), rot); }
  return G(x, y, s, g, o.rot || 0);
}
// البنت الكيرلي من قدام
function girlF(x, y, s, t, o) {
  o = o || {}; var fz = o.frizz || 0, col = o.wet ? WETH : DRYH, hi = o.wet ? WETL : DRYL, g = "", bl = (t % 3.4) < 0.13 ? 0.1 : 1, i, a;
  if (fz > 0.02) g += op(fz * 2, cloud(0, -20, 0.7 + 0.35 * fz, t));
  else { g += E(0, -40, 122, 116, col, 3); for (i = 0; i < 14; i++) { a = (i / 13 - 0.5) * 2; g += curlLock(a * 104, -60 - 40 * (1 - a * a), a * 168, 140 + 26 * hsh(i) - Math.abs(a) * 26, 10, 46, 16, col, hi, t, hsh(i + 4) * 6); } }
  g += shape("M-30 60 L-30 140 C-90 152 -168 166 -186 236 L-196 420 L196 420 L186 236 C168 166 90 152 30 140 L30 60 Z", BRSK, false, 3) + shape("M-52 142 C-104 156 -168 168 -186 236 L-196 420 L196 420 L186 236 C168 168 104 156 52 142 C30 180 -30 180 -52 142 Z", CORAL, true, 3) + P_("M-28 92 C-12 108 12 108 28 92", BRSD, 6);
  g += shape("M-82 -30 C-84 -110 84 -110 82 -30 C82 40 44 96 0 98 C-44 96 -82 40 -82 -30 Z", BRSK, false, 3);
  g += G(-34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -8 Q0 -20 18 -7", INK, 3.4)) + G(34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -7 Q0 -20 18 -8", INK, 3.4));
  g += P_("M-54 -34 Q-34 -46 -16 -36 M54 -34 Q34 -46 16 -36", DRYD, 5) + P_("M2 -4 C6 14 14 24 2 28 Q-4 30 -8 26", BRSD, 3) + E(-50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"') + E(50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"');
  g += o.sad ? P_("M-20 64 Q0 48 20 64", "#8c3a30", 4.5) : shape("M-26 46 Q0 58 26 46 Q18 76 0 76 Q-18 76 -26 46 Z", "#fff", false, 2.6) + P_("M-26 46 Q0 58 26 46", "#8c3a30", 4);
  if (fz > 0.02) g += clipD("M-120 -160 L120 -160 L120 -40 Q0 -100 -120 -40 Z", cloud(0, -46, 0.52, t));
  else { for (i = 0; i < 7; i++) { a = (i / 6 - 0.5) * 2; g += curlLock(a * 30, -122, a * 114, -72 + a * a * 190, 8, 40, 15, col, hi, t, i * 1.3); } }
  return G(x, y, s, g);
}
function mirrorG(x, y, inner) { var d = "M" + (x - 210) + " " + y + " a210 270 0 1 0 420 0 a210 270 0 1 0 -420 0 Z"; return E(x + 7, y + 9, 232, 292, INK, 0) + E(x, y, 232, 292, "#b98a4e", 3.4) + E(x, y, 212, 272, "#dfe9ea", 3) + clipD(d, inner) + P_("M" + (x - 160) + " " + (y - 60) + " q10 -90 70 -140 M" + (x - 176) + " " + (y + 10) + " l2 -30", "#fff", 9, ' opacity=".7"'); }
// أنبوبة كريم، فوطة، تيشيرت، مشط
function cream(x, y, s, rot) { return G(x, y, s, shape("M-52 -170 L52 -170 L44 70 L-44 70 Z", "#f8f2e4", true, 3) + R(-54, -186, 108, 20, OLIVE, 2.6, 4) + R(-24, 70, 48, 36, OLIVE, 2.6, 6) + T("كريم", 0, -50, 34, OLIVE, 900) + G(0, 10, 0.9, P_("M-16 -20 q16 12 0 24 t0 24 M8 -20 q16 12 0 24 t0 24", DRYH, 4)), rot); }
function towelS(x, y, s, rot) { return G(x, y, s, shape("M-100 -140 Q0 -164 100 -140 L112 130 Q84 152 56 134 Q28 156 0 136 Q-28 158 -56 136 Q-84 152 -110 130 Z", "#f8f2e4", true, 3.2) + P_("M-101 -84 Q0 -106 102 -84 M-103 -54 Q0 -76 105 -54", CORAL, 11) + P_("M-50 -20 q8 60 -4 120 M10 -26 q-8 60 4 120 M62 -20 q6 60 -4 110", GREY, 2.4), rot); }
function teeS(x, y, s, rot) { return G(x, y, s, shape("M-60 -130 C-40 -104 40 -104 60 -130 L150 -86 L122 -10 L88 -26 L92 140 L-92 140 L-88 -26 L-122 -10 L-150 -86 Z", "#e6edf0", true, 3.2) + P_("M-60 -130 C-40 -94 40 -94 60 -130", BLUE, 4) + P_("M-40 0 q20 50 0 120 M46 -4 q-16 50 0 120", GREY, 2.4) + T("قطن", 0, 50, 44, BLUE, 900), rot); }
function comb(x, y, s, rot) { var d = R(-110, -26, 220, 34, OLIVE, 3, 10); for (var i = 0; i < 13; i++) d += R(-104 + i * 16.4, 8, 9, 62, OLIVE, 2, 4); return G(x, y, s, d, rot); }
// العالم السويسري
function sci(x, y, s, t) {
  var g = shape("M-34 60 L-40 130 C-120 140 -178 170 -190 240 L-200 800 L200 800 L190 240 C178 170 120 140 40 130 L34 60 Z", "#56697c", true, 3) + R(-33, 60, 66, 80, SKINS, 2.8), i, bl = (t % 3) < 0.13 ? 0.1 : 1;
  g += shape("M-40 124 L0 300 L40 124 Q0 150 -40 124 Z", "#f8f2e4", false, 2.6) + shape("M-26 120 Q0 134 26 120 L34 170 Q14 160 8 196 Q0 168 -8 196 Q-14 160 -34 170 Z", "#fff", false, 2.6) + P_("M-44 126 L-70 250 L0 330 L70 250 L44 126", INK, 3) + [360, 410, 460].map(function (yy) { return circle(26, yy, 8, GOLD, false, 2); }).join("") + line(0, 330, 0, 800, INK, 2.6);
  g += E(0, -50, 104, 92, "#efeadd", 3) + shape("M-72 -24 C-74 -104 74 -104 72 -24 C72 46 40 92 0 94 C-40 92 -72 46 -72 -24 Z", SKINB, false, 3);
  for (i = 0; i < 3; i++) g += E(-90, 0 + i * 36, 32, 20, "#efeadd", 2.8) + P_("M-108 " + (i * 36) + " q18 -12 34 0", GREY, 2.2) + E(90, i * 36, 32, 20, "#efeadd", 2.8) + P_("M74 " + (i * 36) + " q18 -12 34 0", GREY, 2.2);
  g += shape("M-84 -40 C-80 -124 80 -124 84 -40 C50 -84 -50 -84 -84 -40 Z", "#efeadd", true, 2.8);
  g += [-28, 28].map(function (ex) { return E(ex, -8, 13, 11 * bl, "#fff", 2.2) + (bl > 0.5 ? circle(ex + 4, -6, 6, "#3a4a58", false, 1) : "") + P_("M" + (ex - 18) + " -30 q18 -10 36 0", GREY, 5); }).join("") + P_("M2 -4 C10 18 18 28 2 32", SKINS, 3.4) + P_("M-20 56 Q2 70 24 54", "#8c3a30", 4);
  return G(x, y, s, g);
}
// جهاز قياس الرطوبة بشعرة: h من 0 (جفاف) لـ1 (رطوبة)
function hygro(x, y, s, t, h) {
  var a = lerp(-0.95, 0.95, h), W = "#a9773f", g = E(0, 372, 190, 18, INK, 0, ' opacity=".18"') + R(-170, 330, 340, 38, W, 3, 6) + R(-150, -360, 26, 692, W, 3, 4) + R(124, -360, 26, 692, W, 3, 4) + R(-170, -384, 340, 32, W, 3, 6);
  g += shape("M-112 252 A150 150 0 0 1 112 252 L84 270 A114 114 0 0 0 -84 270 Z", "#f8f2e4", false, 2.6);
  for (var i = 0; i <= 8; i++) { var b = lerp(-0.8, 0.8, i / 8); g += line(Math.sin(b) * 128, 352 - Math.cos(b) * 128 - 0, Math.sin(b) * 146, 352 - Math.cos(b) * 146, INK, i % 4 ? 2 : 4); }
  g += R(-26, -356, 34, 26, GOLD, 2.6, 4);
  var wy = lerp(10, 92, h); g += P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", INK, 7) + P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", DRYL, 3.6);
  g += line(26, 60, 26, wy + 40, INK, 2.6) + shape("M12 " + f(wy + 40) + " h28 l8 44 h-44 Z", METALD, true, 2.6);
  g += circle(8, 60, 19, GOLD, false, 3) + circle(8, 60, 5, INK, false, 0);
  g += G(0, 330, 1, P_("M0 0 L0 -130", INK, 9) + P_("M0 0 L0 -130", ORANGE, 5) + shape("M-9 -122 L0 -146 L9 -122 Z", ORANGE, false, 1.6), a * 48) + circle(0, 330, 12, GOLD, false, 3);
  return G(x, y, s, g);
}
function cloudW(x, y, s, t) { var g = shape("M-90 30 C-130 30 -130 -26 -88 -26 C-84 -74 -14 -84 4 -46 C40 -72 88 -46 80 -8 C118 -4 114 32 84 32 Z", "#dfe8ec", true, 3); for (var i = 0; i < 6; i++) { var p = (t * 0.8 + hsh(i)) % 1; g += op(1 - p, dropS(-70 + i * 28, 56 + p * 90, 0.36, WATER)); } return G(x, y, s, g); }
// ══ المكواة والشعر المجعّد: البنت girlI()، الخصلة lockI()، المكواة ironI()، قطاع جوه الشعرة ker()، المغناطيس magS()، المسمار nailS() ══
var HB = "#6b3f28", HBL = "#b57b4e", HBD = "#3d2215", TEAL = "#3f8a8c", TEALD = "#2c6668", SULF = "#efbf3a", KER = "#d08a5f", KERD = "#9a5a3a", KERL = "#f0bf94", CUT = "#7a4a30", MRED = "#d8483c", MBLU = "#3f78b5", WTR = "#5f9cc4", WTRL = "#b5d9ec", SKB = "#f1c3a1", SKD = "#cf8f6c";
// خصلة شعر تخينة على مسار، c تجعيدة من 0 لـ1
function lockP(P, w, c, wl, ph, t, col, amp) {
  var n = 44, C = crv(P, n), A = [], B = [], len = 0, S = [0], i, H = "", D = ""; for (i = 1; i <= n; i++) { len += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); S.push(len); }
  var M = C.map(function (p, i) { var a = C[Math.min(n, i + 1)], b = C[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, q = i / n, o = Math.sin(S[i] / wl * 6.283 + ph) * (amp || 20) * c * Math.min(1, q * 3.2), sw = 5 * Math.sin(t * 1.5 + ph) * q * q; return [p[0] - dy / l * o + sw, p[1] + dx / l * o]; });
  function off(k, i) { var a = M[Math.min(n, i + 1)], b = M[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, q = i / n, W = w / 2 * Math.min(1, 0.5 + q * 2) * (q > 0.82 ? 1 - (q - 0.82) * 4.6 : 1) * (1 + 0.16 * c * Math.sin(S[i] / wl * 12.566 + ph)); return [M[i][0] - dy / l * W * k, M[i][1] + dx / l * W * k]; }
  for (i = 0; i <= n; i++) { A.push(off(1, i)); B.unshift(off(-1, i)); }
  function ln(k, a, b) { var Q = []; for (var i = a; i <= b; i++) Q.push(off(k, i)); return smooth(Q) + " "; }
  D = ln(-0.45, 2, n - 3) + ln(0.5, 5, n - 5); H = ln(-0.12, 3, n - 8) + ln(0.22, 8, n - 4);
  return shape(smooth(A) + " L" + smooth(B).slice(1) + " Z", col || HB, false, 3) + P_(D, HBD, 2.2, ' opacity=".75"') + P_(H, HBL, 2.6, ' opacity=".85"');
}
// البنت من قدام. (x,y) = نص الوش. o: cL,cR تجعيد كل جنب، fz هيشان، mouth smile|sad|o، brow، gx، gy، lid، wet، top
function girlI(x, y, s, t, o) {
  o = o || {}; var g = "", cl = o.cL == null ? 1 : o.cL, cr = o.cR == null ? 1 : o.cR, fz = o.fz || 0, l = o.lid || 0, br = o.brow || 0, col = mix(HB, "#3a2620", o.wet || 0), i, tp = o.top || TEAL, W;
  if ((t % 3.7) < 0.13) l = 1;
  function side(d, c, back) { var r = "", q; W = 1 + 0.42 * c + 0.3 * fz; var L = back ? [[60, 232, 420], [104, 262, 470], [150, 276, 430]] : [[126, 206, 400], [150, 236, 350]];
    L.forEach(function (z, j) { var x1 = d * z[0], x2 = d * lerp(z[1] * 0.86, z[1] * W * 0.86, 0.6); r += lockP([[d * 10, -272], [x1 * 0.95, -246 + j * 14], [d * ((back ? 176 : 158) + j * 12) * lerp(1, W, 0.3), -110], [x2, 90], [d * (z[1] * 0.8) * W, 260], [d * (z[1] * 0.74 + j * 6) * W, lerp(z[2], z[2] - 60, c)]], back ? 92 : 64, c, 122, j * 1.7 + (d > 0 ? 0.8 : 0), t, back ? mix(col, HBD, 0.35) : col, 24); }); return r; }
  if (fz > 0) g += op(fz * 2, fuzz(0, -20, 300, 330, t, fz));
  g += side(-1, cl, 1) + side(1, cr, 1);
  g += shape("M-270 620 C-262 430 -180 372 -74 350 L74 350 C180 372 262 430 270 620 L270 1100 L-270 1100 Z", tp, true, 3.4) + shape("M-54 200 L-58 352 C-36 410 36 410 58 352 L54 200 Z", "#e2ab88", true, 3) + '<path d="M-54 214 C-30 270 30 270 54 214 L56 262 C24 306 -24 306 -56 262 Z" fill="' + SKD + '" opacity=".55"/>' + shape("M-78 338 C-44 404 44 404 78 338 L96 366 C48 442 -48 442 -96 366 Z", o.topD || TEALD, false, 3) + P_("M-176 470 C-160 560 -168 640 -168 900 M176 470 C160 560 168 640 168 900", TEALD, 4);
  var sk = "M-166 -40 C-172 40 -160 116 -118 182 C-82 234 -38 262 0 262 C38 262 82 234 118 182 C160 116 172 40 166 -40 C178 -180 126 -262 0 -264 C-126 -262 -178 -180 -166 -40 Z";
  g += shape(sk, SKB, false, 3.4) + '<path d="M162 -70 C172 40 162 116 118 182 C82 234 38 262 0 262 C62 238 122 160 132 -30 Z" fill="' + SKD + '" opacity=".34"/><ellipse cx="-94" cy="92" rx="36" ry="25" fill="#ee8f7c" opacity=".34"/><ellipse cx="94" cy="92" rx="36" ry="25" fill="#ee8f7c" opacity=".34"/>';
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-46 + 2 * br) + " C" + d * 98 + " " + f(-74 + 6 * br) + " " + d * 62 + " " + f(-72 + 4 * br) + " " + d * 40 + " " + f(-58 - 14 * br), HBD, 9); });
  g += eyeF(-76, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(76, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 });
  [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 138 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 127 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", "#c8564f", 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", "#c8564f", false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", "#c8564f", 6) : shape("M-48 154 C-20 160 20 160 48 154 C32 194 -32 194 -48 154 Z", "#fff", false, 3) + P_("M-48 154 C-20 162 20 162 48 154", "#c8564f", 6) + P_("M-36 176 C-14 190 14 190 36 176", "#c8564f", 6);
  // غطا الراس والخصل القدامية
  var cap = "M0 -226 C-70 -220 -138 -150 -160 -40 C-176 -50 -196 -60 -198 -40 C-206 -190 -130 -300 0 -304 C130 -300 206 -190 198 -40 C196 -60 176 -50 160 -40 C138 -150 70 -220 0 -226 Z", hs = "";
  g += side(-1, cl, 0) + side(1, cr, 0) + shape(cap, col, false, 3.2);
  for (i = 1; i < 6; i++) hs += [-1, 1].map(function (d) { return "M" + d * 4 + " " + (-230 - i * 12) + " C" + d * (62 + i * 6) + " " + (-226 - i * 11) + " " + d * (134 + i * 6) + " " + (-150 - i * 8) + " " + d * (160 + i * 6) + " -46 "; }).join("");
  g += clipD(cap, P_(hs, HBL, 2.6, ' opacity=".8"')) + P_("M0 -227 V-302", "#e2ab88", 4);
  if (fz > 0) g += op(fz * 2, wisps(0, -40, 230, 280, t, 46, fz));
  if (o.wet) for (i = 0; i < 8; i++) { var p = (t * 0.6 + hash(i)) % 1; g += op(1 - p, dropS((i % 2 ? 1 : -1) * (180 + 60 * hash(i + 4)), 200 + p * 260, 0.6, WTR)); }
  return G(x, y, s, g + (o.ex || ""));
}
function wisps(x, y, rx, ry, t, n, k) { var d = "", h = ""; for (var i = 0; i < n; i++) { var a = -3.6 + i / (n - 1) * 4.06, ux = Math.cos(a), uy = Math.sin(a), l = (46 + 70 * hash(i + 3)) * k, c = (hash(i + 8) - 0.5) * 90 + 8 * Math.sin(t * 2 + i), q = "M" + f(x + ux * rx * 0.92) + " " + f(y + uy * ry * 0.92) + " q" + f(ux * l * 0.6 - uy * c) + " " + f(uy * l * 0.6 + ux * c) + " " + f(ux * l) + " " + f(uy * l) + " "; if (i % 3) d += q; else h += q; } return P_(d, HBD, 3) + P_(h, HBL, 2.6); }
function fuzz(x, y, rx, ry, t, k) { return wisps(x, y, rx * 0.92, ry * 0.92, t, 70, k) + wisps(x, y + 30, rx * 0.8, ry * 0.9, t + 3, 50, k); }
// ── خصلة نازلة من الفروة. yi مكان المكواة: فوقه مفرود وتحته مجعّد. o: c تجعيد عام، wet، fz، cut (تقصف)، limp ──
function lockI(t, o) {
  o = o || {}; var dry = o.dry || 0, yi = o.yi == null ? -999 : o.yi, c0 = o.c == null ? 1 : o.c, N = 25, Y0 = o.y0 == null ? 60 : o.y0, Y1 = o.y1 || 960, X = o.x || 300, W = o.w || 92, s = "", i, Ls = [], col = mix(mix(HB, "#38251d", o.wet || 0), "#a07d5c", dry * 0.7), hc = mix(HBL, "#a9b6bf", o.wet || 0), fz = o.fz || 0;
  function cx(k, y) { var q = clamp((y - Y0) / 260), cc = c0 * ease((y - yi) / 90) * q, lp_ = o.limp ? 1 - 0.75 * ease((y - 330) / 220) * o.limp : 1, bul = (1 - 0.12 * (1 - cc)), fr = fz * (hash(k * 40 + 60) - 0.5) * 130 * Math.pow(q, 1.4) + fz * Math.sin(y / (40 + 20 * hash(k * 9 + 3)) + k * 9) * 13; return X + k * W * lerp(0.7, 1, q) * bul + Math.sin((y - Y0) / 205 * 6.283 * 0.92 + t * 0.7 * 0 + k * 0.35) * 46 * cc * lp_ + 7 * Math.sin(t * 1.3 + k) * Math.pow((y - Y0) / 900, 2) + fr; }
  for (i = 0; i < N; i++) { var k = i / (N - 1) * 2 - 1, P = [], ye = Y1 - 40 * Math.abs(k) + 26 * hash(i + 2); for (var y = Y0; y <= ye; y += 30) P.push([cx(k, y), y]); Ls.push(P); }
  if (fz < 0.5) { var A = Ls[0], B = Ls[N - 1].slice().reverse(), d = smooth(A) + " L" + Ls.map(function (p) { return p[p.length - 1]; }).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L" + smooth(B).slice(1) + " Z"; s += (o.wet ? '<path d="' + d + '" fill="' + WTR + '" stroke="' + INK + '" stroke-width="22" stroke-linejoin="round"/><path d="' + d + '" fill="' + WTR + '" stroke="' + WTRL + '" stroke-width="16" stroke-linejoin="round"/>' : "") + shape(d, col, false, 3.6); }
  var a = "", b = "", h = ""; Ls.forEach(function (p, i) { var q = smooth(p) + " "; if (i % 4 === 1) h += q; else if (i % 2) a += q; else b += q; });
  if (fz >= 0.5) s += P_(a + b + h, INK, 9) ;
  s += P_(b, mix(col, "#1d120c", 0.45), fz >= 0.5 ? 5 : 2.6) + P_(a, mix(col, HBL, 0.35), fz >= 0.5 ? 5 : 3) + P_(h, hc, fz >= 0.5 ? 4 : 3.6);
  if (o.cut) { var e = ""; Ls.forEach(function (p, i) { var z = p[p.length - 1]; e += "M" + f(z[0]) + " " + f(z[1] - 8) + " q" + f(-10 - 8 * hash(i)) + " 20 " + f(-20 - 10 * hash(i)) + " " + f(44 + 20 * hash(i + 1)) + " M" + f(z[0]) + " " + f(z[1] - 8) + " q" + f(10 + 8 * hash(i)) + " 20 " + f(14 + 14 * hash(i + 5)) + " " + f(48 + 14 * hash(i + 2)) + " "; }); s += op(o.cut, P_(e, INK, 6.4) + P_(e, "#c9986c", 3.4)); }
  if (o.wet) for (i = 0; i < 7; i++) { var p = (t * 0.55 + i / 7) % 1; s += op(o.wet * (1 - p * p), dropS(X + (hash(i) - 0.5) * 2 * W, 400 + p * 560, 0.62, WTRL)); }
  return s;
}
function scalp(x, y, s) { var D = "M-360 -260 L360 -260 L360 -20 C300 60 190 96 90 80 C30 70 -40 70 -100 84 C-200 100 -300 60 -360 -10 Z", a = "", b = ""; for (var i = 0; i < 34; i++) { var u = i / 33 * 2 - 1, q = "M" + f(u * 60) + " -150 C" + f(u * 140) + " -90 " + f(u * 260) + " -20 " + f(u * 330) + " " + f(70 - 60 * u * u) + " "; if (i % 2) a += q; else b += q; } return G(x, y, s, shape(D, HB, false, 4) + clipD(D, P_(a, HBL, 3, ' opacity=".7"') + P_(b, HBD, 3))); }
// ── المكواة: دراع ورا الشعر ودراع قدامه. (x,y)=وسط اللوحين، gap الفتحة ──
function ironB(x, y, s, gap, rot, hot) { return G(x, y, s, G(210, 0, 1, G(-210, 0, 1, armI(-1, hot)), -(gap || 0) * 9 - 2), rot); }
function ironF(x, y, s, gap, rot, hot, t) {
  var g = G(210, 0, 1, G(-210, 0, 1, armI(1, hot)), (gap || 0) * 5 + 1);
  g += circle(232, 6, 17, "#c9ccd0", false, 3) + circle(232, 6, 6, INK, false, 0) + circle(284, 14, 8, hot ? "#ff6a3a" : "#8a8f94", false, 2.4);
  if (hot) g += '<circle cx="284" cy="14" r="26" fill="url(#glowO)" opacity="' + f(0.5 + 0.4 * Math.sin((t || 0) * 7)) + '"/>';
  // إيد
  g += shape("M420 -58 C470 -76 560 -80 900 -88 L900 96 C560 92 480 88 430 66 Z", SKB, true, 3.4) + [0, 1, 2, 3].map(function (i) { return tube([[352 + i * 33, 60], [342 + i * 33, 30], [344 + i * 33, -8], [360 + i * 33, -34]], 31, SKB) + P_("M" + (337 + i * 33) + " 14 q10 -5 20 0", SKD, 2.6); }).join("") + tube([[452, -56], [404, -70], [352, -64]], 32, SKB) + shape("M340 -76 C352 -84 370 -82 374 -72 C370 -60 352 -56 340 -62 Z", "#d86a5c", false, 2.2);
  return G(x, y, s, g, rot);
}
function armI(k, hot) {
  var g = k > 0 ? shape("M-196 -20 C-206 0 -200 30 -176 34 L180 38 C250 44 300 34 520 40 L520 0 C300 -4 240 -14 190 -20 Z", "#3a3f47", false, 3.4) + P_("M-176 6 L176 8", "#6d747e", 6, ' opacity=".8"') + R(-186, -28, 366, 12, hot ? "#ff8a4a" : "#c98f78", 2.6, 4)
    : shape("M-190 -46 C-200 -20 -196 -8 -176 -4 L190 -4 C300 0 400 -10 520 -6 L520 -40 C400 -44 260 -44 190 -52 Z", "#2b2f36", false, 3.4) + R(-184, -10, 364, 12, hot ? "#ff8a4a" : "#c98f78", 2.6, 4);
  return g + (hot ? '<ellipse cx="0" cy="-20" rx="230" ry="46" fill="url(#glowO)" opacity=".5"/>' : "");
}
// ── مغناطيس صغير ومسمار ──
function magS(x, y, s, rot, pole) { return G(x, y, s, shape("M-17 -13 H5 V13 H-17 Q-22 13 -22 8 V-8 Q-22 -13 -17 -13 Z", pole ? MRED : MBLU, false, 2.6) + R(5, -13, 11, 26, "#eef0f1", 2.6, 2) + P_("M-15 -6 H1", "#fff", 3, ' opacity=".55"'), rot); }
function horse(x, y, s, rot) { return G(x, y, s, shape("M-60 60 V-10 A60 60 0 0 1 60 -10 V60 H24 V-10 A24 24 0 0 0 -24 -10 V60 Z", MRED, true, 3.4) + shape("M0 -70 A60 60 0 0 1 60 -10 V60 H24 V-10 A24 24 0 0 0 0 -34 Z", MBLU, true, 3.4) + R(-60, 36, 36, 26, "#eef0f1", 3) + R(24, 36, 36, 26, "#eef0f1", 3) + P_("M-34 82 V98 M-50 78 L-60 92 M34 82 V98 M50 78 L60 92", ORANGE, 5), rot); }
function nailS(a, b, k, gl) { var L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, o = (1 - k) * 90; return G(a[0], a[1], 1, (gl ? '<ellipse cx="' + f(L / 2) + '" cy="0" rx="' + f(L * 0.72) + '" ry="36" fill="url(#glowO)" opacity="' + f(gl) + '"/>' : "") + G(-o, 0, 1, shape("M-14 -6 H" + f(L + 4) + " L" + f(L + 20) + " 0 L" + f(L + 4) + " 6 H-14 Z", SULF, false, 2.8) + R(-24, -17, 12, 34, "#d99a1e", 2.8, 4) + P_("M-8 -2 H" + f(L), "#fff2b8", 2.6)), r); }
// ══ قطاع جوه الشعرة ══ محور الشعرة cx(q)، 4 حبال كيراتين، مسامير ثابتة NL ومغناطيسات MG
// o: c تجعيد 0..1، nails 0..1، nk دخول المسمار، mags 0..1، br فك 0..1، nw مكان جديد 0..1، heat، gl وهج المسامير، crack، wat، in (بلاش غلاف)
var KY0 = -190, KY1 = 1240;
function kAx(q, c, t) { var a = q * 6.283 * 1.36 - 0.2; return [320 + Math.sin(a) * 118 * c, lerp(KY0, KY1, q)]; }
function kPt(i, q, c, t) { var p = kAx(q, c), e = kAx(q + 0.004, c), dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy), o = (i - 1.5) * 96; return [p[0] + dy / l * o + 1.6 * Math.sin(t * 1.8 + i * 2 + q * 9), p[1] - dx / l * o]; }
var NL = [[0, 0.26], [1, 0.35], [2, 0.44], [0, 0.52], [1, 0.6], [2, 0.69], [0, 0.77]];
var MG = (function () { var A = [], s = 1; for (var r = 0; r < 17; r++) for (var i = 0; i < 3; i++) { var q = 0.07 + r * 0.053 + i * 0.018; if (NL.some(function (n) { return n[0] === i && Math.abs(n[1] - q) < 0.023; })) continue; A.push([i, q, hash(s++)]); } return A; })();
function rope(P, t, w, heat, cr) {
  var d = smooth(P), g = P_(d, INK, w + 6) + P_(d, mix(KER, "#e8603a", (heat || 0) * 0.65), w), a = "", b = "";
  for (var i = 1; i < P.length - 1; i++) { var p = P[i], e = P[i + 1], dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w * 0.46, ny = dx / l * w * 0.46; a += "M" + f(p[0] - nx) + " " + f(p[1] - ny) + " Q" + f(p[0] + dx * 0.55) + " " + f(p[1] + dy * 0.2) + " " + f(p[0] + nx + dx * 1.1) + " " + f(p[1] + ny + dy * 1.1) + " "; b += "M" + f(p[0] - nx * 0.5 + dx * 0.55) + " " + f(p[1] - ny * 0.5 + dy * 0.55) + " L" + f(p[0] + nx * 0.2 + dx * 0.8) + " " + f(p[1] + ny * 0.2 + dy * 0.8) + " "; }
  g += P_(a, mix(KERD, "#a63a20", heat || 0), 4) + P_(b, KERL, 4);
  return g;
}
function kEdge(sd, c, w) { var P = []; for (var j = 0; j <= 36; j++) { var q = j / 36, p = kAx(q, c), e = kAx(q + 0.004, c), dx = e[0] - p[0], dy = e[1] - p[1], l = Math.hypot(dx, dy); P.push([p[0] + dy / l * w * sd, p[1] - dx / l * w * sd]); } return P; }
function ker(t, o) {
  o = o || {}; var c = o.c == null ? 1 : o.c, g = "", h = o.heat || 0, i, j, W = 214, Lf = kEdge(-1, c, W), Rt = kEdge(1, c, W), body = smooth(Lf) + " L" + smooth(Rt.slice().reverse()).slice(1) + " Z";
  if (!o.bare) {
    g += [-1, 1].map(function (sd) { var E_ = kEdge(sd, c, W + 4), r = ""; for (j = 34; j >= 0; j -= 2) { var p = E_[j], e = E_[j + 2], dx = e[0] - p[0], dy = e[1] - p[1], a = Math.atan2(dy, dx) * 57.3 - 90, lf = (o.lift || 0) * (0.7 + 0.5 * hash(j + sd)) * 20; r += G(p[0], p[1], 1, shape("M" + (-sd * 14) + " -10 L" + sd * 16 + " -4 C" + sd * 34 + " 26 " + sd * 34 + " 58 " + sd * 26 + " 84 L" + (-sd * 12) + " 78 Z", mix(CUT, "#a8704a", hash(j) * 0.7), true, 3), a - sd * lf); } return r; }).join("");
    g += shape(body, mix("#f6dfc0", "#ffc08a", h * 0.7), false, 3.6) + clipD(body, '<rect x="-200" y="-100" width="1040" height="1300" fill="url(#hatch)" opacity=".5"/>' + (h ? '<ellipse cx="320" cy="' + f(o.hy || 520) + '" rx="360" ry="' + (o.hy ? 260 : 620) + '" fill="url(#glowO)" opacity="' + f(h * 0.75) + '"/>' : ""));
  }
  if (o.ghost) { var gd = [0, 1, 2, 3].map(function (i) { var P = []; for (j = 0; j <= 30; j++) P.push(kPt(i, j / 30, 1, t)); return smooth(P); }).join(" "); g += op(o.ghost, P_(gd, ORANGE, 8, ' stroke-dasharray="20 16" stroke-dashoffset="' + f(-t * 30) + '"')); }
  // المية جوه
  if (o.wat) for (i = 0; i < 26; i++) { var q = 0.08 + hash(i + 50) * 0.86, k = Math.floor(hash(i + 9) * 3), a = kPt(k, q, c, t), b = kPt(k + 1, q, c, t), z = lp(a, b, 0.5), en = clamp(o.wat * 2.2 - hash(i + 4) * 1.2), out = o.out ? clamp(o.out * 2 - hash(i + 14)) : 0, sd = i % 2 ? 1 : -1, ex = out ? 0 : 1 - ease(en); g += op(Math.min(1, en * 4) * (1 - out), dropS(z[0] + sd * 330 * ex + 7 * Math.sin(t * 2.4 + i) + sd * 200 * out, z[1] - 120 * out + 7 * Math.cos(t * 2 + i), 0.72, WTR)); }
  // المغناطيسات (ورا الحبال)
  var ms = "", rp = "", nl = "", br = o.br || 0, nm = Math.round((o.mags == null ? 1 : o.mags) * MG.length);
  MG.forEach(function (m, i) { var ord = o.ord ? m[2] * 0.99 : i / MG.length; if (ord * MG.length >= nm) return; if (o.only != null && i !== o.only && !(o.rest > m[2])) return;
    var b_ = clamp(br * 1.8 - m[2] * 0.8), nw = o.nw || 0, a = kPt(m[0], m[1], c, t), b = kPt(m[0] + 1, m[1] + 0.004 + 0.034 * (nw ? -1 : 1) * (nw || 1), c, t), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, r = Math.atan2(dy, dx) * 57.3, ux = dx / l, uy = dy / l, md = lp(a, b, 0.5), gp = 13 + b_ * 2, dv = b_ * 17, sp = b_ * 55 * (hash(i) - 0.5), jig = (b_ ? 3 * Math.sin(t * 9 + i) : 0), kk = o.pp == null ? 1 : pop((o.pp - m[2]) / 0.35);
    if (kk <= 0) return;
    ms += G(md[0], md[1], kk, magS(-ux * gp + jig, -uy * gp - dv, 0.78, r - 50 * b_ + sp, 1) + magS(ux * gp, uy * gp + jig + dv, 0.78, r + 180 - 50 * b_ - sp, 0) + (b_ > 0.1 && b_ < 0.75 ? P_("M0 -20 l-6 -14 M6 18 l6 14", ORANGE, 4) : "")); });
  for (i = 0; i < 4; i++) { var P = []; for (j = 0; j <= 46; j++) P.push(kPt(i, j / 46, c, t)); if (o.draw != null) P = P.slice(0, Math.max(3, Math.round(47 * clamp(o.draw * 1.6 - i * 0.2)))); var R0 = rope(P, t, 36, h); if (o.crack) { [0.24, 0.42, 0.6, 0.78].forEach(function (q, z) { var qq = q + 0.05 * hash(i * 4 + z), k_ = clamp(o.crack * 2 - hash(i * 7 + z)); if (k_ <= 0) return; var p = kPt(i, qq, c, t); R0 += G(p[0], p[1], k_, shape("M-24 -12 L-8 -4 L-14 6 L4 0 L24 12 L22 -6 L8 -10 L12 -18 L-6 -12 Z", mix("#f6dfc0", "#ffc08a", h * 0.7), false, 2.8) + P_("M-26 -14 l-12 -10 M26 14 l12 10 M-18 12 l-10 12", INK, 3)); }); } rp += R0; }
  NL.forEach(function (n, i) { var k = clamp((o.nails == null ? 9 : o.nails * NL.length) - i); if (k <= 0) return; var a = kPt(n[0], n[1], c, t), b = kPt(n[0] + 1, n[1], c, t); nl += op(k * 3, nailS(a, b, ease(k), (o.gl || 0) * (0.65 + 0.35 * Math.sin(t * 5 + i)))); });
  return g + ms + rp + nl + (o.ex || "");
}
function thermI(x, y, k, v, t) { k = pop(k); if (k <= 0) return ""; var H = 250, h = H * clamp(v / 230); return G(x, y, k, R(-26 + 5, -H - 14 + 7, 52, H + 40, INK, 0, 26) + R(-26, -H - 14, 52, H + 40, "#f8f2e4", 3.4, 26) + circle(0, 40, 42, "#f8f2e4", false, 3.4) + circle(0, 40, 30, ORANGE, false, 0) + R(-11, 20 - h, 22, h + 10, ORANGE, 0, 9) + [0, 1, 2, 3, 4].map(function (i) { return line(26, 6 - i * 56, 38, 6 - i * 56, INK, 3); }).join("") + G(0, 126, 1, card(-88, -40, 176, 80) + T(ar(Math.round(v)) + "°", 0, 20, 58, ORANGE, 900))); }
function steamI(x, y, t, k, n, w, col) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.6 + hash(i + 2)) % 1, xx = x + (n > 1 ? i / (n - 1) - 0.5 : 0) * w; s += op(k * Math.sin(p * 3.14), P_("M" + f(xx) + " " + f(y - p * 190) + " q24 -22 0 -46 t0 -46", col || "#9db8c6", 9)); } return s; }
function sponge(x, y, s, t, k) { var g = shape("M-90 -46 Q-96 -60 -78 -62 L78 -62 Q96 -60 92 -44 L96 48 Q94 64 78 62 L-80 62 Q-98 62 -94 44 Z", mix("#f0c64a", "#9fc6cf", k * 0.75), true, 3.4); for (var i = 0; i < 13; i++) g += E(-70 + hash(i) * 140, -44 + hash(i + 5) * 88, 6 + 7 * hash(i + 2), 5 + 5 * hash(i + 3), "#c9962a", 1.8); return G(x, y, s, g); }
function sprayI(x, y, s, t, on) { var g = R(-58, -90, 116, 260, "#f8f2e4", 3.4, 22) + R(-58, -10, 116, 120, OLIVE, 3, 4) + T("واقي", 0, 40, 36, "#fff", 900) + T("حرارة", 0, 86, 36, "#fff", 900) + R(-24, -122, 48, 34, "#4a5360", 3, 5) + shape("M-60 -176 H30 V-122 H-26 L-44 -100 L-56 -106 L-44 -140 L-60 -146 Z", "#4a5360", false, 3.4); if (on > 0) for (var i = 0; i < 26; i++) { var p = (t * 1.3 + hash(i)) % 1; g += op(on * (1 - p), circle(-66 - p * 220, -160 + (hash(i + 5) - 0.5) * 230 * p, 5 + 5 * hash(i + 2), WTRL, false, 1.8)); } return G(x, y, s, g); }
function sprayBottle(x, y, s, t, k) { var g = shape("M-56 -20 C-60 -60 -30 -70 -26 -96 H26 C30 -70 60 -60 56 -20 L60 170 Q60 186 44 186 H-44 Q-60 186 -60 170 Z", WTRL, true, 3.4) + shape("M-57 50 H57 L60 170 Q60 186 44 186 H-44 Q-60 186 -60 170 Z", WTR, false, 2.6) + R(-28, -122, 56, 30, "#4a5360", 3, 5) + shape("M-70 -176 H36 V-122 H-26 L-46 -96 L-58 -104 L-46 -140 L-70 -146 Z", "#4a5360", false, 3.4); for (var i = 0; i < 20; i++) { var p = (t * 1.2 + hash(i)) % 1; g += op(k * Math.min(1, (1 - p) * 3), dropS(-80 - p * 210, -160 + (hash(i + 5) - 0.5) * 300 * p + 120 * p * p, 0.5 + 0.3 * hash(i), WTR)); } return G(x, y, s, g); }
function cloudBig(x, y, s, t) { return G(x + 8 * Math.sin(t), y, s, shape("M-190 60 C-260 60 -256 -30 -186 -30 C-180 -110 -70 -120 -40 -70 C10 -140 130 -110 126 -36 C200 -50 230 60 160 60 Z", "#dfe8ec", true, 3)); }
function lens(x, y, r, inner, rot) { var id = "ln" + (++CLIPN); return G(x, y, 1, G(0, 0, 1, P_("M" + f(r * 0.72) + " " + f(r * 0.72) + " L" + f(r * 1.45) + " " + f(r * 1.45), INK, 34) + P_("M" + f(r * 0.76) + " " + f(r * 0.76) + " L" + f(r * 1.43) + " " + f(r * 1.43), "#b98a4e", 26), rot || 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath>' + circle(0, 0, r + 9, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + P_("M" + f(-r * 0.7) + " " + f(-r * 0.3) + " a" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(r * 0.45) + " " + f(-r * 0.45), "#fff", 7, ' opacity=".8"')); }
function zap(x, y, s, k, t, rot) { return k <= 0 ? "" : G(x, y, s * pop(k) * (1 + 0.1 * Math.sin(t * 14)), shape("M10 -60 L-26 8 L-2 8 L-14 60 L30 -14 L6 -14 L22 -60 Z", "#f2c14e", false, 3.4), rot); }
// ── المشاهد ──
// 0: البنت والمكواة، وبعدها الخصلة من قريب
shot(0, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = nk(u, 0, "بتقدر", 1) - 0.1, s = paper();
  if (b < 0) { var y = 880 + 14 * Math.sin(u * 2); return s + girlI(300, 470, 1.0, t, { cL: 1, cR: 1, mouth: "o", gx: 0.1, gy: 0.75, brow: 0.5 }) + ironB(330, y, 0.66, 1.6, -4, 1) + ironF(330, y, 0.66, 1.6, -4, 1, t) + qMark(110, 175, nk(u, 0, "إزاي"), t, 1.1) + steamI(290, y - 40, t, nk(u, 0, "سخنة"), 3, 120); }
  var p = ease((u - cue(0, "بتقدر")) / (cue(0, "ثواني") - cue(0, "بتقدر") + 0.3)), yi = lerp(230, 800, p);
  s += ironB(240, yi, 0.8, 0.1, 0, 1) + lockI(t, { yi: yi, x: 240 }) + scalp(240, 10, 1) + ironF(240, yi, 0.8, 0.1, 0, 1, t) + steamI(240, yi - 40, t, 1, 5, 220);
  return s + tag("مجعّد", 480, 940, nk(u, 0, "مجعّد"), ORANGE, 40) + tag("مفرود", 480, 330, nk(u, 0, "لمفرود"), OLIVE, 40);
});
// 1: شوية مية وترجع تلف
shot(1, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(1, "شوية"), k = ease((u - cue(1, "يرجع") + 0.1) / 1.1), s = paper() + lockI(t, { yi: lerp(1100, -200, k), wet: 0.6 * ease((u - a) / 0.8) * (1 - 0.6 * k) }) + scalp(300, 10, 1), i;
  if (u > a - 0.3 && k < 1) s += sprayBottle(556, 380, 0.9, t, 1 - k);
  if (k > 0.1 && k < 1) s += P_("M150 " + f(lerp(900, 300, k)) + " q-50 30 0 60 t0 60 M452 " + f(lerp(900, 300, k)) + " q50 30 0 60 t0 60", ORANGE, 8);
  return s + tag("رجع تاني!", 465, 900, nk(u, 1, "تاني"), ORANGE, 40) + qMark(545, 640, nk(u, 1, "حصلت"), t, 0.9);
});
// 2: عدسة على شعرة واحدة
shot(2, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var z = ease((u - 0.25) / 1.1), r = lerp(90, 270, z);
  return paper() + op(1 - 0.35 * z, girlI(320, 470, 1.0, t, { cL: 1, cR: 1, gx: -0.6, gy: 0.3 })) + lens(lerp(140, 300, z), lerp(620, 540, z), r, R(-400, -400, 800, 800, "#f8f2e4", 0) + shaft(0, 0, lerp(0.35, 0.98, z), t, { rot: 12, col: "#a8704a" }), 0) + tag("شعرة واحدة", 320, 170, nk(u, 2, "الشعرة"), OLIVE, 44);
});
// 3: شباك في الشعرة وتظهر الخيوط
shot(3, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var o = ease((u - 0.5) / 1.2), b = nk(u, 3, "زي"), s = paper();
  s += shaft(320, 540, 1.38, t, { col: "#a8704a", lift: 0.25 * o });
  var ry = 430 * o, rx = 232 * o; if (o > 0.02) s += E(326, 548, rx + 8, ry + 8, INK, 0) + clipD("M" + f(320 - rx) + " 540 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0 Z", ker(t, { c: 0.2, mags: 0, nails: 0, draw: (u - 0.8) / 2.0 })) + '<ellipse cx="320" cy="540" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="none" stroke="#f3dcc0" stroke-width="12"/><ellipse cx="320" cy="540" rx="' + f(rx + 7) + '" ry="' + f(ry + 7) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  s += tag("كيراتين", 320, 180, nk(u, 3, "الكيراتين"), OLIVE, 46);
  return s + pbub(505, 860, b, circle(6, 8, 122, INK, false, 0) + circle(0, 0, 122, "#f8f2e4", false, 3.4) + clipD("M-120 0 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0 Z", rope([-170, -120, -70, -20, 30, 80, 130, 180].reduce(function (A, x) { return A.concat([[x, 12 * Math.sin(x / 50 + t * 2)], [x + 25, 12 * Math.sin((x + 25) / 50 + t * 2)]]); }, []), t, 62, 0).replace(/#d08a5f/g, "#d9b27a").replace(/#9a5a3a/g, "#8f6a3a")) + circle(0, 0, 122, "none", false, 5));
});
// 4..: القطاع المشترك
shot(4, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(4, "ماسكة"), k1 = nk(u, 4, "بنوعين"), s = paper() + ker(t, { c: 0.8, nails: (u - a) / 0.9, pp: (u - a - 0.5) / 0.9 });
  function leg(x, k, n, ic, col) { return pbub(x, 905, k, card(-125, -62, 250, 124) + circle(80, 0, 34, col, false, 3) + T(n, 80, 16, 44, "#fff", 900) + ic); }
  return s + leg(470, k1 - 0.2, "١", G(-90, 0, 1.15, nailS([0, 0], [82, 0], 1)), ORANGE) + leg(170, k1 - 1.1, "٢", magS(-68, 0, 1.6, 0, 1) + magS(-12, 0, 1.6, 180, 0), BLUE);
});
// 5: مسامير الكبريت
shot(5, camMove([320, 540, 1.06], [320, 520, 1.42]), function (u, d, t) {
  var a = cue(5, "قوية") - 0.2, n = (u - a) / 2.4, H = NL[1], s = paper() + ker(t, { c: 0.8, mags: 0, nails: n, gl: nk(u, 5, "المسامير", 0.5) > 0 ? 0.9 : 0.25 });
  var i = Math.floor(clamp(n) * NL.length), h = NL[Math.min(6, i)], p = kPt(h[0], h[1], 0.8, t), sw = n > 0 && n < 1 ? Math.abs(Math.sin(n * 7 * 3.14)) : 0.8;
  if (n > -0.1 && n < 1.08) s += G(p[0] - 34, p[1] + 8, 1.15, G(-34 * sw, 0, 1, R(-46, -30, 46, 60, "#6d747e", 3.4, 6) + shape("M-34 30 H-12 V170 H-34 Z", "#b98a4e", true, 3.2)), 14 * sw);
  return s + tag("كبريت", 320, 260, nk(u, 5, "الكبريت"), "#a87412", 38) + tag("زي المسامير", 320, 775, nk(u, 5, "المسامير"), ORANGE, 34);
});
// 6: نفس المسامير بشكلين
shot(6, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = paper(), A = clipD("M-300 -60 H314 V1200 H-300 Z", '<g transform="translate(-58 0) scale(.66 .95)">' + ker(t, { c: 1, mags: 0, gl: 0.6 }) + "</g>"), B = clipD("M326 -60 H940 V1200 H326 Z", '<g transform="translate(270 0) scale(.66 .95)">' + ker(t, { c: 0, mags: 0, gl: 0.6 }) + "</g>");
  s += A + B + R(314, -60, 12, 1260, "#f8f2e4", 3);
  return s + tag("مجعّد", 158, 190, nk(u, 6, "مجعّد"), ORANGE, 44) + tag("مفرود", 482, 190, nk(u, 6, "مفرود"), OLIVE, 44) + tag("المسامير بتحدد الشكل", 320, 930, nk(u, 6, "شكل"), "#a87412", 36);
});
// 7: المغناطيسات
shot(7, camMove([320, 540, 1.3], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + ker(t, { c: 0.8, pp: (u - cue(7, "روابط")) / 1.4 });
  s += tag("روابط هيدروجينية", 320, 210, nk(u, 7, "الهيدروجينية"), BLUE, 38);
  return s + pbub(500, 830, nk(u, 7, "المغناطيس"), circle(6, 8, 122, INK, false, 0) + circle(0, 0, 122, "#f8f2e4", false, 3.6) + horse(0, -8 + 4 * Math.sin(t * 5), 1.05, 0)) + tag("ضعيفة", 170, 860, nk(u, 7, "ضعيفة"), ORANGE, 36);
});
// 8: واحد ضعيف، كتير قوي
var OI = MG.reduce(function (b, m, i) { return m[0] === 1 && Math.abs(m[1] - 0.52) < Math.abs(MG[b][1] - 0.52) + (MG[b][0] === 1 ? 0 : 9) ? i : b; }, 0), Z8 = lp(kPt(1, MG[OI][1], 0.8, 0), kPt(2, MG[OI][1] + 0.03, 0.8, 0), 0.5);
shot(8, function (u, d) { var k = ease((u - cue(8, "بس") + 0.1) / 0.8); return [lerp(Z8[0], 320, k), lerp(Z8[1], 540, k), lerp(1.9, 1.0, k)]; }, function (u, d, t) {
  var b = cue(8, "بس"), k = nk(u, 8, "عددها", 1.2), pull = u < b ? ease((u - 0.5) / 0.5) : 0, oi = OI, m = MG[oi], a = kPt(m[0], m[1], 0.8, t), e = kPt(m[0] + 1, m[1] + 0.038, 0.8, t), z = lp(a, e, 0.5), s = paper();
  if (u < b) { s += ker(t, { c: 0.8, only: oi, br: pull * 0.9 }); return s + ring(z[0], z[1], 62, t, ease(u / 0.4)) + tag("ضعيف", z[0], z[1] - 120, nk(u, 8, "ضعيفة"), ORANGE, 26); }
  s += ker(t, { c: 0.8, only: oi, rest: clamp(k * 1.1), nails: 9 });
  return s + tag("كتير جدًا", 320, 210, nk(u, 8, "كبير"), OLIVE, 44) + (k > 0.8 ? arrow(20, 560, 84, 560, OLIVE, 11, ease((u - cue(8, "فبتمسك")) / 0.4)) + arrow(620, 560, 556, 560, OLIVE, 11, ease((u - cue(8, "فبتمسك")) / 0.4)) : "") + tag("ماسكة الشكل", 320, 910, nk(u, 8, "فبتمسك"), OLIVE, 38);
});
// 9: المكواة على القطاع
function plates(y, g, t, h) { return [-1, 1].map(function (d) { var x = 320 + d * (222 + g); return R(d > 0 ? x : x - 210, y - 150, 210, 300, "#3a3f47", 3.6, 18) + R(d > 0 ? x : x - 26, y - 138, 26, 276, h ? "#ff8a4a" : "#c98f78", 3, 5) + (h ? '<ellipse cx="' + f(x) + '" cy="' + y + '" rx="110" ry="210" fill="url(#glowO)" opacity="' + f(h * (0.7 + 0.15 * Math.sin(t * 8))) + '"/>' : ""); }).join(""); }
shot(9, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(9, "تعدّي"), k = ease((u - a + 0.5) / 0.7), h = ease((u - a) / 1.6);
  return paper() + ker(t, { c: 0.8, heat: h, hy: 430 }) + plates(430, lerp(260, 0, k) + 10, t, 1) + thermI(320, 820, nk(u, 9, "حرارتها"), lerp(25, 200, ease((u - cue(9, "حرارتها")) / 1.7)), t);
});
// 10: المية تطلع والمغناطيسات تفك
shot(10, camPush(320, 540, 1.02, 1.08), function (u, d, t) {
  var a = cue(10, "بتطرد"), b = cue(10, "وبتفك"), s = paper() + ker(t, { c: 0.8, heat: 1, wat: 1, out: (u - a) / 1.6, br: ease((u - b) / 0.8) }) + steamI(320, 330, t, ease((u - a) / 0.5), 6, 500, "#8fb0c0") + steamI(320, 700, t + 0.6, ease((u - a) / 0.5), 6, 560, "#8fb0c0");
  return s + tag("المية بتطير", 320, 190, u > b ? 0 : nk(u, 10, "بتطرد"), BLUE, 42) + tag("الروابط بتفك!", 320, 190, nk(u, 10, "وبتفك"), ORANGE, 42);
});
// 11: شد وفرد
shot(11, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(11, "المكواة"), k = ease((u - a) / 1.5), y = lerp(200, 830, k), s = paper() + ker(t, { c: lerp(0.8, 0, k), heat: 1, hy: y, br: 1 }) + plates(y, 8, t, 1);
  return s + arrow(320, 860, 320, 1000, ORANGE, 16, u > a ? 0.5 + 0.5 * Math.abs(Math.sin(t * 3)) : 0) + tag("شد + حرارة", 320, 190, nk(u, 11, "بتشد"), ORANGE, 42);
});
// 12: بتبرد وتمسك على المفرود
shot(12, camPush(320, 540, 1.08, 1.0), function (u, d, t) {
  var a = cue(12, "تبرد"), b = cue(12, "تمسك"), h = 1 - ease((u - 0.4) / 1.2), k = ease((u - cue(12, "المغناطيسات")) / 1.0), s = paper() + ker(t, { c: 0, heat: h, br: 1 - k, nw: 1 });
  if (u < b + 0.6) s += [[110, 330], [535, 470], [120, 700]].map(function (p, i) { return op(ease((u - a + 0.2) / 0.4) * (1 - ease((u - b) / 0.5)), G(p[0], p[1] + 14 * Math.sin(t * 2 + i), 1.1, snow(0, 0, 40, 0), t * 30)); }).join("");
  return s + tag("بتبرد", 320, 190, u > b ? 0 : nk(u, 12, "تبرد"), BLUE, 44) + tag("مسكت على المفرود", 320, 190, nk(u, 12, "بس"), OLIVE, 40) + check(320, 880, nk(u, 12, "المفرود"));
});
// 13: ختم مؤقت
shot(13, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var k = (u - cue(13, "مؤقت") + 0.25) / 0.25, z = lerp(2.2, 1, ease(k)), s = paper() + girlI(320, 460, 1.05, t, { cL: 0, cR: 0, gx: 0.4 * Math.sin(t * 1.4) }) + sparkle(320, 420, t, ease(u / 0.5) * (k > 0 ? 0 : 1), 7, 290);
  if (k > 0) s += op(k * 2, G(320, 850, z, R(-190, -70, 380, 140, "#f8f2e4", 0, 16, ' opacity=".94"') + '<rect x="-190" y="-70" width="380" height="140" rx="16" fill="none" stroke="' + ORANGE + '" stroke-width="10"/><rect x="-174" y="-54" width="348" height="108" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + T("مؤقت", 0, 30, 88, ORANGE, 900), -8));
  return s;
});
// 14: المسامير فاكرة الشكل الأصلي
shot(14, camMove([320, 540, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var g = ease((u - cue(14, "وفاكرة")) / 0.6), s = paper() + ker(t, { c: 0.05 * Math.sin(t * 5) * g + 0.03, nw: 1, gl: 1, ghost: g * 0.95 });
  return s + tag("المسامير لسه مكانها", 320, 190, g > 0.3 ? 0 : nk(u, 14, "مسامير"), "#a87412", 38) + tag("فاكرة الشكل الأصلي", 320, 190, nk(u, 14, "الشكل"), ORANGE, 38);
});
// 15: المية جاية
shot(15, camMove([320, 500, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.9), s = paper() + ker(t, { c: 0, nw: 1 });
  s += cloudBig(320, 170, 1.5, t); for (var i = 0; i < 12; i++) { var p = (t * 0.9 + hash(i)) % 1; s += op(k * Math.min(1, (1 - p) * 4), dropS(50 + hash(i + 3) * 540, 270 + p * 560, 0.9 + 0.5 * hash(i + 6), WTR)); }
  return s + tag("المية", 320, 170, nk(u, 15, "المية"), BLUE, 58);
});
// 16: القشور بتشرب من الهوا، وزي الإسفنجة
shot(16, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var l = ease((u - 0.3) / 1.0), s = paper() + shaft(320, 540, 1.05, t, { col: "#a8704a", lift: 0.6 * l, rot: 0, swell: 0.6 * ease((u - 1.2) / 2) });
  for (var i = 0; i < 26; i++) { var p = (t * 0.5 + hash(i)) % 1, sd = i % 2 ? 1 : -1, y = 130 + hash(i + 9) * 820; s += op(l * Math.min(1, (1 - p) * 4, p * 6), dropS(lerp(320 + sd * 380, 320 + sd * 150, p), y + 12 * Math.sin(t * 2 + i), 0.75, WTR)); }
  s += pbub(478, 850, nk(u, 16, "زي") - 0.1, circle(6, 8, 128, INK, false, 0) + circle(0, 0, 128, "#f8f2e4", false, 3.6) + sponge(0, 18, 1.0 + 0.05 * Math.sin(t * 5), t, ease((u - cue(16, "الإسفنجة")) / 0.8)) + [0, 1, 2].map(function (i) { var p = (t * 0.9 + i / 3) % 1; return op(1 - p, dropS(-40 + i * 40, -100 + p * 70, 0.7, WTR)); }).join(""));
  return s + tag("رطوبة الهوا", 320, 180, nk(u, 16, "الرطوبة"), BLUE, 44);
});
// 17: المية بين الخيوط
shot(17, camMove([320, 540, 1.0], [320, 540, 1.16]), function (u, d, t) {
  var b = cue(17, "وتفك"), s = paper() + ker(t, { c: 0.02, nw: 1, wat: (u + 0.1) / 1.4, br: ease((u - b) / 0.9), lift: ease(u / 0.6) });
  return s + tag("المية دخلت", 320, 215, u > b ? 0 : nk(u, 17, "بين"), BLUE, 40) + tag("المغناطيسات فكت", 320, 215, nk(u, 17, "المغناطيسات"), ORANGE, 38);
});
// 18: المسامير ترجّع التجعيدة
shot(18, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(18, "تشد"), e = cue(18, "لتجعيدتها"), k = ease((u - a) / 1.3); if (u < e) { var s = paper() + ker(t, { c: k * (1 + 0.12 * Math.sin((u - a) * 9) * (1 - k)), nw: 1 - k, wat: 1, br: 1, gl: 1 });
    return s + (u > a ? arrow(70, 300, 180, 300, ORANGE, 13, k) + arrow(570, 640, 460, 640, ORANGE, 13, k) : "") + tag("المسامير بتشد", 320, 190, nk(u, 18, "تشد"), "#a87412", 42); }
  var q = ease((u - e) / 0.7); return paper() + lockI(t, { yi: lerp(1100, -200, q) }) + scalp(300, 10, 1) + tag("رجعت لطبيعتها", 440, 930, nk(u, 18, "الطبيعية"), OLIVE, 36) + sparkle(300, 540, t, q, 6, 250);
});
// 19: يوم رطب
shot(19, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var k = ease((u - cue(19, "ينفش") + 0.1) / 0.9), b = nk(u, 19, "نقطة"), s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="#cfdfe4" opacity=".6"/>', i;
  s += [[40, 420, 150, 700], [170, 520, 120, 600], [400, 460, 130, 660], [530, 380, 160, 740]].map(function (r, i) { var w = ""; for (var a = 0; a < 3; a++) for (var c = 0; c < 6; c++) w += R(r[0] + 18 + a * r[2] / 3.4, r[1] + 26 + c * 62, 22, 32, "#e9eef0", 1.6); return op(0.5, R(r[0] - 30, r[1], r[2], r[3], "#a9bcc4", 2.6) + w); }).join("");
  s += girlI(320, 510, 0.92, t, { cL: 0.35 + 0.65 * k, cR: 0.35 + 0.65 * k, fz: k, mouth: k > 0.4 ? "sad" : "smile", brow: k, gy: -0.7 * k, gx: 0.3 * Math.sin(t * 2) });
  for (i = 0; i < 5; i++) { var x = wrap(i * 190 + t * 34, -260, 900), y = 300 + i * 160; s += op(0.62, P_("M" + f(x - 170) + " " + y + " q60 -26 120 0 t120 0 t120 0", "#f4f8f9", 26)); }
  for (i = 0; i < 18; i++) s += op(0.75, circle(wrap(hash(i) * 640 + 14 * Math.sin(t + i), 0, 640), wrap(hash(i + 5) * 1000 - t * 16, 40, 1020), 6 + 4 * hash(i + 2), WTRL, false, 1.8));
  return s + tag("رطوبة عالية", 170, 190, u > cue(19, "من") ? 0 : nk(u, 19, "رطب"), BLUE, 34) + pbub(520, 210, b, circle(6, 8, 84, INK, false, 0) + circle(0, 0, 84, "#f8f2e4", false, 3.4) + dropS(0, 4, 1.6, WTR) + xMark(0, 0, 0.75, (b - 1) * 1));
});
// 20: تكرار الحرارة
shot(20, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var a = cue(20, "الحرارة"), r = cue(20, "مع"), b = cue(20, "بتكسّر"), y = u < r ? 300 : lerp(250, 830, (Math.sin((u - r) * 5 - 1.5) + 1) / 2), k = ease((u - b + 0.2) / 1.0), s = paper() + ker(t, { c: 0.3, heat: ease((u - a) / 0.6), crack: k, br: 0.6 * k }) + (u > a - 0.3 ? plates(y, lerp(200, 8, ease((u - a + 0.3) / 0.4)), t, 1) : "");
  return s + (u < a + 0.4 ? pbub(320, 520, (u - 0.1) / 0.3, warnSign(0, 0, 4.2, t)) : "") + tag("كل يوم × كل يوم", 320, 190, u > b ? 0 : nk(u, 20, "التكرار"), ORANGE, 40) + tag("الكيراتين بيتكسّر!", 320, 190, nk(u, 20, "الكيراتين"), ORANGE, 40);
});
// 21: تجعيدة مرخية وأطراف مقصفة
shot(21, function (u, d) { var k = ease((u - cue(21, "والشعرة")) / 0.9); return [lerp(320, 300, k), lerp(540, 790, k), lerp(1, 1.5, k)]; }, function (u, d, t) {
  var b = cue(21, "والشعرة"), k = ease((u - 0.8) / 1.2), dr = ease((u - b) / 0.8), s = paper() + lockI(t, { limp: k, cut: dr, dry: dr, y1: 900, w: 92 }) + scalp(300, 10, 1);
  return s + tag("مرتخية", 505, 560, u > b ? 0 : nk(u, 21, "ترجعش"), ORANGE, 40) + tag("ناشفة", 440, 700, nk(u, 21, "ناشفة"), "#a87412", 28) + tag("بتتقصف", 170, 700, nk(u, 21, "وتتقصف"), ORANGE, 28);
});
// 22: شعر مبلول والمية بتغلي
function boil(t, k, br) {
  var g = "", o = 70 * br, i, D = "M-150 -700 H150 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-150 -14 Z", D2 = "M-150 700 H150 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-150 -14 Z", bb = "", jg = P_("M-150 -14 L-96 16 L-40 -22 L14 18 L60 -26 L104 14 L150 -20", INK, 5);
  for (i = 0; i < 17; i++) { var p = (t * 0.25 + hash(i)) % 1, r = (12 + 34 * hash(i + 3)) * k * (0.6 + 0.4 * Math.sin(t * 5 + i)), x = (hash(i + 8) - 0.5) * 220, y = -380 + hash(i + 12) * 760; bb += circle(x + 4 * Math.sin(t * 13 + i), y, Math.max(1, r), "#e6f5fb", false, 3) + E(x - r * 0.35, y - r * 0.35, r * 0.24, r * 0.16, "#fff", 0); }
  var inr = R(-150, -700, 300, 1400, CUT, 3.6) + R(-116, -700, 232, 1400, mix("#cfe3e6", "#f6b48a", k * 0.7), 3) + bb;
  function sc(d) { var r = ""; for (var j = -6; j < 7; j++) r += shape("M" + d * 146 + " " + (j * 76) + " l" + d * 26 + " 10 l" + d * 6 + " 66 l" + -d * 32 + " 0 Z", mix(CUT, "#a8704a", hash(j + 20)), true, 3); return r; }
  inr = sc(1) + sc(-1) + inr;
  return br > 0 ? G(0, -o, 1, clipD("M-300 -900 H300 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-300 -14 Z", inr) + jg, 5 * br) + G(0, o, 1, clipD("M-300 900 H300 V-20 L104 14 L60 -26 L14 18 L-40 -22 L-96 16 L-300 -14 Z", inr) + jg, -4 * br) : inr;
}
shot(22, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(22, "المية") - 0.1, c = cue(22, "تكسر"), s = paper();
  if (u < b) { var y = 470; return s + ironB(240, y, 0.8, 0.2, 0, 1) + lockI(t, { wet: 1, c: 0.7, x: 240 }) + scalp(240, 10, 1) + ironF(240, y, 0.8, 0.2, 0, 1, t) + steamI(240, y - 40, t, ease((u - 0.8) / 0.5), 7, 330) + xMark(240, 730, 1.5, nk(u, 22, "مبلول")) + tag("مبلول", 480, 880, nk(u, 22, "مبلول"), BLUE, 40); }
  var k = ease((u - cue(22, "بتغلي") + 0.3) / 1.6), br = ease((u - c - 0.1) / 0.4);
  s += G(320, 540, 1, boil(t, 0.12 + 0.88 * k, br)) + '<ellipse cx="320" cy="540" rx="420" ry="520" fill="url(#glowO)" opacity="' + f(0.35 * k) + '"/>' + steamI(320, 300, t, k, 6, 560);
  if (br > 0) s += [[110, 480], [545, 560], [120, 640]].map(function (p, i) { return zap(p[0], p[1], 1.1, br, t + i, i * 40); }).join("");
  return s + tag("المية بتغلي", 320, 180, u > cue(22, "فقاعات") ? 0 : nk(u, 22, "بتغلي"), ORANGE, 44) + tag("فقاعات", 320, 180, u > c ? 0 : nk(u, 22, "فقاعات"), BLUE, 48) + tag("الشعرة بتتكسر!", 320, 180, nk(u, 22, "الشعرة"), ORANGE, 44);
});
// 23: تلات خطوات
function dial(x, y, s, v, t) { var a = lerp(-120, 120, v), g = circle(8, 12, 150, INK, false, 0) + circle(0, 0, 150, "#f8f2e4", false, 4); for (var i = 0; i <= 10; i++) { var b = (lerp(-120, 120, i / 10) - 90) / 57.3; g += line(Math.cos(b) * 122, Math.sin(b) * 122, Math.cos(b) * 140, Math.sin(b) * 140, i > 6 ? ORANGE : OLIVE, 10); } return G(x, y, s, g + circle(0, 0, 92, "#3a3f47", false, 4) + G(0, 0, 1, R(-9, -84, 18, 52, lerp(0, 1, v) > 0.5 ? ORANGE : "#a9c27a", 2.6, 6), a) + T("أقل", -84, 196, 34, OLIVE, 900) + T("أعلى", 84, 196, 34, ORANGE, 900)); }
shot(23, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(23, "وحطي") - 0.1, c = cue(23, "وخلي") - 0.1, s = paper();
  function step(n, k) { return pbub(560, 180, k, circle(5, 6, 50, INK, false, 0) + circle(0, 0, 50, ORANGE, false, 3.4) + T(n, 0, 22, 62, "#fff", 900)); }
  if (u < b) { var w = 1 - ease((u - 0.3) / 1.0), sq = Math.sin(t * 6); return s + lockI(t, { wet: w, c: 0.9 }) + scalp(300, 10, 1) + G(300 + 5 * sq, 560 + 30 * sq, 1.35, towelS(0, 0, 1, 0)) + step("١", u / 0.3) + tag("نشّفيه كويس", 320, 920, nk(u, 23, "كويس"), BLUE, 44); }
  if (u < c) return s + lockI(t, { x: 215, c: 0.9 }) + scalp(215, 10, 1) + sprayI(500, 640, 1.25, t, ease((u - b - 0.2) / 0.3)) + step("٢", (u - b) / 0.3) + tag("واقي حرارة", 215, 930, nk(u, 23, "واقي"), OLIVE, 44);
  var v = lerp(0.95, 0.22, ease((u - cue(23, "على") + 0.1) / 0.9));
  s += girlI(320, 830, 0.98, t, { cL: 0, cR: 0, gy: -0.7 }) + dial(320, 290, 0.92, v, t) + step("٣", (u - c) / 0.3);
  return s + check(110, 300, nk(u, 23, "تنفع"));
});
