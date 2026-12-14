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
// إزاي بنوا برج خليفة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمة واحدة مشتركة: قطاع جانبي للبرج من تحت الأرض لحد القمة (site): رمل ومية مالحة وأعمدة ولبشة، والبرج فوقهم بيتبني.
// المقياس: ١ متر = ٤ وحدات. الأرض y=700، آخر الخرسانة (٥٨٥ م) y=-1640، آخر السن (٨٢٨ م) y=-2612.
// كارت الصفحة (مشهد المتابعة) من lib.js.

// ══════════════ أدوات الفيديو ده ══════════════
var CX = 320, GY = 700, MM = 4, CTOP = GY - 585 * MM, STOP = GY - 828 * MM, PTOP = GY + 40, PBOT = GY + 330, WY = GY + 110;
var SAND = "#e8d6a8", SANDD = "#d9c28c", WATER = "#8fb8cf", GLASS = "#a9c8d8", GLASSD = "#7fa6bd", STEELC = "#a9adb2", RUST = "#b0582e", SKY = "#f3e3c2", NIGHT = "#26303f";
// ٢٧ تراجع: كل جنب (شمال، يمين، الجناح اللي في النص) بياخد ٩، بالتبادل وهو طالع
var SETS = [];
(function () { for (var k = 0; k < 27; k++) SETS.push({ y: GY - (110 + k * 17) * MM, side: k % 3, j: Math.floor(k / 3) + 1 }); })();
function wingW(side, y) { var j = 0; SETS.forEach(function (s) { if (s.side === side && y < s.y) j = s.j; }); return side === 2 ? 110 - j * 9.5 : 170 - j * 15; }
// حدود البرج (شمال أو يمين) كمسار درجات
function edgePts(side) {
  var P = [], dir = side === 0 ? -1 : 1, w = wingW(side, GY);
  P.push([CX + dir * w, GY]);
  SETS.forEach(function (s) { if (s.side !== side) return; P.push([CX + dir * w, s.y]); w = wingW(side, s.y - 1); P.push([CX + dir * w, s.y]); });
  P.push([CX + dir * w, CTOP]);
  return P;
}
var EDGE_L = edgePts(0), EDGE_R = edgePts(1);
function bodyD() { var d = "M" + EDGE_L.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " L" + EDGE_R.slice().reverse().map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; return d; }
function midD() { var P = [], w = wingW(2, GY); P.push([CX - w, GY]); SETS.forEach(function (s) { if (s.side !== 2) return; P.push([CX - w, s.y]); w = wingW(2, s.y - 1); P.push([CX - w, s.y]); }); P.push([CX - w, CTOP]); var d = "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); P.reverse().forEach(function (p) { d += " L" + f(2 * CX - p[0]) + " " + f(p[1]); }); return d + " Z"; }
var BODY = bodyD(), MID = midD();
function spireD(dy) { return "M" + f(CX - 26) + " " + f(CTOP + dy) + " L" + f(CX - 4) + " " + f(STOP + dy) + " L" + f(CX + 4) + " " + f(STOP + dy) + " L" + f(CX + 26) + " " + f(CTOP + dy) + " Z"; }
function rectD(x, y, w, h) { return "M" + f(x) + " " + f(y) + " h" + f(w) + " v" + f(h) + " h" + f(-w) + " Z"; }

// البرج: o.h نسبة الخرسانة المبنية (0..1)، o.glass نسبة الزجاج، o.spire رفع السن (0..1، أو null من غير سن)، o.night، o.sw تخانة الخط، o.sway مرجحة القمة
// o.xspire يورّي السن جوه البرج بخط متقطّع، o.pipe ماسورة الخرسانة، o.lit ضي غروب (y اللي فوقه منوّر)
function tower(t, o) {
  o = o || {}; var sw = o.sw || 1, h = o.h == null ? 1 : o.h, yCut = GY - h * 585 * MM, g = "";
  var bodyCol = o.night ? "#3a4456" : CONC;
  var clipB = function (inner) { return clipD(rectD(0, yCut, 640, GY - yCut + 2), inner); };
  var tw = clipB(shape(BODY, bodyCol, !o.night, 2.4 * sw) + shape(MID, o.night ? "#4a556a" : "#dcd5c6", !o.night, 1.8 * sw));
  g += tw;
  // الزجاج
  var gl = o.glass || 0;
  if (gl > 0) {
    var yG = GY - gl * 585 * MM; if (yG < yCut) yG = yCut;
    var glIn = '<path d="' + BODY + '" fill="' + (o.night ? "#2c3a52" : GLASS) + '"/><path d="' + MID + '" fill="' + (o.night ? "#34445e" : "#c3dbe6") + '"/>';
    if (!o.night) for (var r = 0; r < 14; r++) { var ry = GY - r * 190 - ((t * 60) % 190); glIn += '<path d="M' + f(CX - 200) + ' ' + f(ry) + ' L' + f(CX + 200) + ' ' + f(ry - 260) + '" stroke="#fff" stroke-width="' + f(10 * sw) + '" opacity=".35"/>'; }
    g += clipD(rectD(0, yG, 640, GY - yG + 2), clipD(BODY, glIn)) + '<path d="' + BODY + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.4 * sw) + '"/>' ;
  }
  // الأدوار (خطوط) والشبابيك المنوّرة بالليل
  var fl = "";
  for (var y = GY - 40; y > Math.max(yCut, CTOP); y -= 40) { var wl = Math.max(wingW(0, y), wingW(1, y)); fl += '<path d="M' + f(CX - wl + 4) + ' ' + f(y) + ' H' + f(CX + wl - 4) + '" stroke="' + (o.night ? "#1c2230" : INK) + '" stroke-width="' + f(0.9 * sw) + '" opacity=".35"/>'; }
  if (o.night) for (var i = 0; i < 160; i++) { var yy = GY - 20 - hash(i) * (GY - CTOP - 40), ww = Math.max(wingW(0, yy), wingW(1, yy)) - 10, xx = CX - ww + hash(i + 50) * 2 * ww, on = Math.sin(t * (0.8 + hash(i + 9)) + i) > -0.2; if (yy > yCut) fl += '<rect x="' + f(xx) + '" y="' + f(yy) + '" width="' + f(10 * sw) + '" height="' + f(8 * sw) + '" fill="#f6d98a" opacity="' + (on ? 0.95 : 0.25) + '"/>'; }
  g += clipD(BODY, fl);
  // السن
  if (o.spire != null) {
    var dy = (1 - o.spire) * (CTOP - STOP), sp = spireD(dy), spIn = shape(sp, o.night ? "#5a6478" : STEELC, false, 2.2 * sw);
    for (var k = 1; k < 8; k++) { var yk = CTOP + dy - k * 120, wk = lerp(26, 4, k * 120 / (CTOP - STOP)); spIn += '<path d="M' + f(CX - wk) + ' ' + f(yk) + ' H' + f(CX + wk) + '" stroke="' + INK + '" stroke-width="' + f(1.2 * sw) + '"/>'; }
    g += clipD(rectD(0, -4000, 640, 4000 + CTOP), spIn);
    if (o.xspire && dy > 2) g += clipD(rectD(0, CTOP, 640, 2000), '<path d="' + sp + '" fill="' + STEELC + '" opacity=".55" stroke="' + ORANGE + '" stroke-width="' + f(2.4 * sw) + '" stroke-dasharray="' + f(10 * sw) + ' ' + f(7 * sw) + '"/>');
    if (o.night) g += '<circle cx="' + CX + '" cy="' + f(STOP + dy - 6) + '" r="' + f(8 * sw) + '" fill="#ff5a4a" opacity="' + f(0.5 + 0.5 * Math.sin(t * 5)) + '"/>';
  }
  // ضي الغروب: اللي فوق o.lit منوّر برتقالي، واللي تحته في الضل
  if (o.lit != null) {
    g += clipD(BODY, '<rect x="0" y="' + f(o.lit) + '" width="640" height="' + f(GY - o.lit + 10) + '" fill="#1d2433" opacity=".55"/><rect x="0" y="-3000" width="640" height="' + f(o.lit + 3000) + '" fill="#f2a65a" opacity=".45"/>');
    if (o.spire != null) g += clipD(spireD(0), '<rect x="0" y="-3000" width="640" height="' + f(Math.min(o.lit, CTOP) + 3000) + '" fill="#f2a65a" opacity=".55"/>');
  }
  var s0 = o.sway || 0;
  if (s0) { var H = GY - STOP, c = -s0 / H, e = s0 * GY / H; g = '<g transform="matrix(1 0 ' + c.toFixed(5) + ' 1 ' + f(e) + ' 0)">' + g + '</g>'; }
  return g;
}

// الأرض من تحت: رمل ومية مالحة وأعمدة ولبشة. o.piles (0..1)، o.raft (0..1)، o.rust، o.protect، o.grip، o.hi (عمود متعلّم)
function under(t, o) {
  o = o || {}; var g = "";
  g += R(-600, GY, 1840, 1200, SAND, 0) + '<rect x="-600" y="' + GY + '" width="1840" height="1200" fill="url(#soilDots)"/>';
  // حبيبات رمل بتتحرك
  for (var i = 0; i < 40; i++) { var x = -40 + hash(i) * 720 + Math.sin(t * 1.4 + i) * 4, y = GY + 14 + hash(i + 3) * (WY - GY - 20); g += circle(x, y, 3 + hash(i + 7) * 3, SANDD, false, 1); }
  // المية المالحة
  var wv = "M-600 " + WY; for (var xw = -600; xw <= 1240; xw += 40) wv += " Q" + f(xw + 20) + " " + f(WY - 8 + Math.sin(t * 2 + xw * 0.03) * 5) + " " + f(xw + 40) + " " + WY;
  g += '<path d="' + wv + ' V1900 H-600 Z" fill="' + WATER + '" opacity=".55"/><path d="' + wv + '" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>';
  for (var b = 0; b < 12; b++) { var p = (t * 0.25 + hash(b)) % 1, bx = -20 + hash(b + 4) * 680; g += op(1 - p, circle(bx + Math.sin(p * 9) * 6, lerp(GY + 500, WY + 10, p), 4, "#d8ecf4", false, 1)); }
  // الأعمدة
  var np = 11, pk = o.piles == null ? 1 : o.piles;
  for (var j = 0; j < np; j++) {
    var px = CX - 200 + j * 40, kk = clamp(pk * np - j); if (kk <= 0) continue;
    var yb = lerp(PTOP, PBOT, ease(kk)), hi = o.hi && j === 5;
    g += R(px - 9, PTOP, 18, yb - PTOP, hi ? "#e3dccd" : CONC, hi ? 2.6 : 1.8) + '<rect x="' + f(px - 9) + '" y="' + PTOP + '" width="18" height="' + f(yb - PTOP) + '" fill="url(#hatch)"/>';
    if (o.rust != null) { for (var r = 0; r < 6; r++) { var ry = PTOP + 40 + r * 46; g += line(px - 4, ry, px + 4, ry + 20, STEELC, 2.4); } }
    if (o.grip) for (var a = 0; a < 5; a++) { var ay = PTOP + 50 + a * 55, ph = (t * 1.5 + a * 0.3 + j * 0.2) % 1; g += op(o.grip * (1 - ph), arrow(px - 22, ay + 18 - ph * 14, px - 22, ay - 6 - ph * 14, OLIVE, 3, 1) + arrow(px + 22, ay + 18 - ph * 14, px + 22, ay - 6 - ph * 14, OLIVE, 3, 1)); }
  }
  // اللبشة
  var rk = o.raft || 0;
  if (rk > 0) {
    g += R(CX - 222, GY - 2, 444, 44, "#f0e8d8", 2.2) ;
    var ry0 = GY + 42 - 44 * clamp(rk);
    g += R(CX - 222, ry0, 444, GY + 42 - ry0, CONC, 2.2) + '<rect x="' + f(CX - 222) + '" y="' + f(ry0) + '" width="444" height="' + f(GY + 42 - ry0) + '" fill="url(#hatch)"/>';
    for (var q = 0; q < 3; q++) g += '<path d="M' + f(CX - 214) + ' ' + f(GY + 8 + q * 13) + ' H' + f(CX + 214) + '" stroke="' + RUST + '" stroke-width="2" stroke-dasharray="14 6" opacity=".7"/>';
  }
  return g;
}
// خلفية السما والأرض
function sky(t, col) { return '<rect x="-3000" y="-6000" width="7000" height="' + f(6000 + GY) + '" fill="' + (col || SKY) + '"/><rect x="-3000" y="-6000" width="7000" height="' + f(6000 + GY) + '" fill="url(#grid)" opacity=".6"/>'; }
function cloud(x, y, s) { return G(x, y, s, shape("M-80 20 C-100 20 -100 -10 -70 -12 C-66 -40 -20 -46 -6 -22 C10 -48 60 -40 60 -10 C96 -12 98 22 70 22 Z", "#fbf7ee", false, 2.4)); }
function city(t, night, sw) { var g = ""; sw = sw || 1; for (var i = 0; i < 26; i++) { var w = 60 + hash(i) * 70, h = 80 + hash(i + 3) * 280, x = -900 + i * 95 + hash(i + 5) * 20; if (x > CX - 260 && x < CX + 200) continue; g += R(x, GY - h, w, h, night ? "#3c4556" : "#ddd0b6", 1.8 * sw, 2); if (night) for (var k = 0; k < 6; k++) { var on = Math.sin(t * (1 + hash(i * 6 + k)) + k + i) > 0; g += '<rect x="' + f(x + 10 + (k % 2) * (w / 2 - 6)) + '" y="' + f(GY - h + 20 + Math.floor(k / 2) * h / 3.3) + '" width="16" height="14" fill="#f6d98a" opacity="' + (on ? 0.9 : 0.2) + '"/>'; } } return g; }
function rulerV(x, y0, y1, txt, k, sw, sz) { k = clamp(k); if (k <= 0) return ""; sw = sw || 1; var yy = lerp(y0, y1, ease(k)); return '<path d="M' + f(x) + ' ' + f(y0) + ' V' + f(yy) + ' M' + f(x - 14 * sw) + ' ' + f(y0) + ' h' + f(28 * sw) + ' M' + f(x - 14 * sw) + ' ' + f(yy) + ' h' + f(28 * sw) + '" stroke="' + ORANGE + '" stroke-width="' + f(4 * sw) + '" stroke-linecap="round"/>' + (k > 0.7 ? numBox(txt, x, (y0 + yy) / 2, (k - 0.7) / 0.3, sz || 22) : ""); }
function swirl(x, y, r, t, col, dir, sw) { var a = t * 3 * (dir || 1); return '<path d="M' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 1 ' + f(x + Math.cos(a + 4.5) * r * 0.5) + ' ' + f(y + Math.sin(a + 4.5) * r * 0.5) + '" stroke="' + (col || BLUE) + '" stroke-width="' + (sw || 3) + '" fill="none" stroke-linecap="round"/>'; }
// المسقط من فوق: حرف Y بتلات أجنحة حوالين قلب. o.hl رقم الجناح المنوّر، o.core توهج القلب، o.steps درجات التراجع
function topY(x, y, s, t, o) {
  o = o || {}; var g = "";
  for (var i = 0; i < 3; i++) {
    var a = -90 + i * 120, on = o.hl != null && (o.hl === i || o.hl === 3);
    var wing = R(0, -44, 230, 88, on ? "#e9d39e" : CONC, 2.8, 40) + '<rect x="0" y="-44" width="230" height="88" rx="40" fill="url(#hatch)"/>';
    if (o.steps) for (var k = 1; k <= 3; k++) wing += R(230 - k * 50, -44 + k * 6, 2, 88 - k * 12, INK, 0) ;
    g += '<g transform="rotate(' + a + ')">' + wing + '</g>';
  }
  g += '<circle r="' + f(70 + (o.core || 0) * 6 * Math.sin(t * 5)) + '" fill="' + (o.core ? "#e9d39e" : "#dcd5c6") + '" stroke="' + INK + '" stroke-width="2.8"/><path d="M-26 -15 L0 -30 L26 -15 L26 15 L0 30 L-26 15 Z" fill="' + CONC + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-26 -15 L0 -30 L26 -15 L26 15 L0 30 L-26 15 Z" fill="url(#hatch)"/>';
  return G(x, y, s, g, o.rot || 0);
}
// وردة صحراوية (هايمنوكاليس): ست بتلات رفيعة وطويلة وكاس في النص. k الفتح
function flower(x, y, s, t, k) {
  var g = "", kk = ease(k); g += '<path d="M0 220 Q-10 120 0 40" stroke="' + OLIVE + '" stroke-width="7" fill="none"/>' + G(-6, 150, 1, shape("M0 0 C-60 -20 -90 -70 -110 -120 C-60 -90 -20 -60 0 0 Z", "#8fa86a", false, 2.2));
  for (var i = 0; i < 6; i++) { var a = -90 + i * 60 + Math.sin(t * 1.5 + i) * 3, L0 = 40 + 120 * kk; g += '<g transform="rotate(' + f(a) + ')">' + shape("M0 -6 C" + f(L0 * 0.4) + " -10 " + f(L0 * 0.8) + " -5 " + f(L0) + " 0 C" + f(L0 * 0.8) + " 5 " + f(L0 * 0.4) + " 10 0 6 Z", "#fbf7ee", false, 2) + '</g>'; }
  g += circle(0, 0, 30 * (0.5 + 0.5 * kk), "#fbf7ee", false, 2.2) + circle(0, 0, 12, "#e6c86a", false, 1.6);
  for (var j = 0; j < 6; j++) { var b = (j * 60 + 30) * Math.PI / 180; g += line(0, 0, Math.cos(b) * 46 * kk, Math.sin(b) * 46 * kk, OLIVE, 2) + circle(Math.cos(b) * 46 * kk, Math.sin(b) * 46 * kk, 4, "#e6c86a", false, 1); }
  return G(x, y, s, g);
}
// حامل تلاتي (ستاند كاميرا)
function tripod(t) { var g = ""; [[-80, 120], [0, 130], [80, 120]].forEach(function (p) { g += line(0, -40, p[0], p[1], WOOD, 9) + line(0, -40, p[0], p[1], INK, 1.4, ' opacity=".4"'); }); return g + R(-34, -80, 68, 44, "#5b5450", 2.4, 6) + circle(0, -58, 14, "#9fb3c2", false, 2); }
// مسمار في خشب
function nailWood(t) { var g = R(-120, -10, 240, 120, "#c9965e", 2.6) + '<path d="M-120 20 Q0 10 120 26 M-120 60 Q0 50 120 70 M-120 92 Q0 86 120 98" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".4"/>'; g += R(-8, -70, 16, 140, STEELC, 2.4, 3) + R(-28, -82, 56, 14, STEELC, 2.4, 4); for (var a = 0; a < 3; a++) { var ph = (t * 1.5 + a / 3) % 1; g += op(1 - ph, arrow(-24, 70 - ph * 30, -24, 40 - ph * 30, OLIVE, 3, 1) + arrow(24, 70 - ph * 30, 24, 40 - ph * 30, OLIVE, 3, 1)); } return g; }
function iceCube(x, y, s, rot) { return G(x, y, s, R(-20, -20, 40, 40, "#e4f3fa", 2.4, 6) + line(-12, -12, 0, -12, "#fff", 4), rot); }
function burst(x, y, t, t0, col, n, r0) { var p = ((t - t0) % 2.2 + 2.2) % 2.2 / 2.2; if (p > 0.85) return ""; var g = "", r = (r0 || 120) * ease(p / 0.6); for (var i = 0; i < (n || 12); i++) { var a = i / (n || 12) * 6.283; g += line(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, x + Math.cos(a) * r, y + Math.sin(a) * r, col, 6); } return op(1 - p / 0.85, g); }
function signBoard(x, y, s, txt) { return G(x, y, s, R(-6, 0, 12, 80, "#5b5450", 2) + R(-150, -70, 300, 76, "#f8f2e4", 3, 10) + T(txt, 0, -18, 40, INK, 900)); }
function mixerBig(x, y, s, t) { var a = t * 120, g = R(-170, 40, 340, 30, "#7b6f5f", 2.4, 4) + R(110, -40, 90, 82, "#e6d8bd", 2.4, 8) + R(132, -30, 50, 30, "#9fb3c2", 2, 3); g += '<g transform="translate(-30 -40) rotate(-12)"><ellipse rx="140" ry="74" fill="' + CONC + '" stroke="' + INK + '" stroke-width="3"/><ellipse rx="140" ry="74" fill="url(#hatch)"/>'; for (var i = 0; i < 4; i++) { var xx = ((i * 80 + a) % 320) - 160; if (Math.abs(xx) < 130) g += '<path d="M' + f(xx) + ' -70 Q' + f(xx + 30) + ' 0 ' + f(xx) + ' 70" stroke="' + INK + '" stroke-width="3" fill="none" opacity=".45"/>'; } g += '</g>' + shape("M-180 -90 L-120 -60 L-140 -40 L-200 -70 Z", "#7b6f5f", false, 2.4); [-120, 20, 140].forEach(function (cx) { g += circle(cx, 72, 28, "#3b3f46", false, 2.6) + circle(cx, 72, 10, "#9aa0a6", false, 1.6); }); return G(x, y, s, g); }
function thermo(x, y, s, k, txt) { return G(x, y, s, R(-16, -120, 32, 160, "#fbf7ee", 2.6, 16) + R(-8, -110 + 140 * (1 - k), 16, 140 * k, ORANGE, 0, 8) + circle(0, 50, 28, ORANGE, false, 2.6) + T(txt, 60, -60, 34, ORANGE, 900, "start")); }
function moonFull(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * 2) + '" fill="url(#glowW)" opacity=".4"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#efe6cf" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x + r * 0.4) + '" cy="' + f(y - r * 0.3) + '" r="' + f(r * 0.9) + '" fill="' + NIGHT + '"/>'; }
function dates(x, y) { var g = ""; for (var i = 0; i < 5; i++) g += E(x - 40 + i * 20, y - (i % 2) * 8, 11, 7, "#6b3a22", 1.4); return g; }
function table(x, y, s, t) { return G(x, y, s, R(-150, 0, 300, 16, WOOD, 2.4, 4) + R(-130, 16, 12, 70, WOOD, 2) + R(118, 16, 12, 70, WOOD, 2) + E(-60, -8, 50, 10, "#fbf7ee", 2) + dates(-60, -16) + R(30, -50, 34, 50, "#cfe3ee", 2.2, 4) + R(80, -40, 30, 40, "#f2c14e", 2, 4)); }
function crescent(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f2c14e" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x + r * 0.45) + '" cy="' + f(y - r * 0.2) + '" r="' + f(r * 0.85) + '" fill="#f8f2e4"/>'; }
var WOOD = "#9a6a3e";

// ══ برج خليفة بشكل أقرب للحقيقة (مشهد 0): درجات حقيقية للأجنحة، زجاج فضي مزرق بتدرج، خطوط رأسية، والسن بشبكته ══
// الأرقام بالمتر: ارتفاع كل تراجع، ونص عرض الجناح بعده
var RL = { h: [0, 110, 200, 270, 335, 390, 440, 480, 515, 545, 585], w: [210, 186, 162, 138, 115, 95, 77, 61, 47, 34, 26] };
var RR = { h: [0, 140, 230, 300, 360, 410, 460, 495, 530, 560, 585], w: [204, 180, 156, 132, 110, 90, 72, 57, 44, 32, 26] };
var RC = { h: [0, 170, 250, 320, 375, 425, 470, 505, 540, 585], w: [118, 104, 90, 77, 64, 53, 43, 35, 28, 24] };
function stepD(P, mirror) {   // مسار جناح: من تحت لفوق بدرجات، وبعدين يرجع على النص
  var d = "", x0 = function (w) { return mirror ? CX + w : CX - w; };
  for (var i = 0; i < P.h.length - 1; i++) { var y0 = GY - P.h[i] * MM, y1 = GY - P.h[i + 1] * MM; d += (i ? " L" : "M") + f(x0(P.w[i])) + " " + f(y0) + " L" + f(x0(P.w[i] * 0.97)) + " " + f(y1 + 6); if (i < P.h.length - 2) d += " Q" + f(x0(P.w[i] * 0.97)) + " " + f(y1) + " " + f(x0(P.w[i + 1])) + " " + f(y1); }
  return d + " L" + f(CX) + " " + f(GY - P.h[P.h.length - 1] * MM) + " L" + f(CX) + " " + f(GY) + " Z";
}
var RLD = stepD(RL, false), RRD = stepD(RR, true), RCD = stepD(RC, false) + stepD(RC, true).replace("M", " M");
function realTower(t, o) {
  o = o || {}; var sw = o.sw || 1, n = o.night, g = "";
  g += '<defs><linearGradient id="rtL" x1="0" x2="1"><stop offset="0" stop-color="' + (n ? "#1b2a44" : "#6f8ea6") + '"/><stop offset="1" stop-color="' + (n ? "#3a5578" : "#b9cfdc") + '"/></linearGradient>'
     + '<linearGradient id="rtR" x1="0" x2="1"><stop offset="0" stop-color="' + (n ? "#4a6a90" : "#dce9f0") + '"/><stop offset="1" stop-color="' + (n ? "#22334f" : "#8eaabd") + '"/></linearGradient>'
     + '<linearGradient id="rtC" x1="0" x2="1"><stop offset="0" stop-color="' + (n ? "#2d4466" : "#a7c0cf") + '"/><stop offset=".5" stop-color="' + (n ? "#6b8fb8" : "#f2f7fa") + '"/><stop offset="1" stop-color="' + (n ? "#2a3f60" : "#9db7c8") + '"/></linearGradient>'
     + '<linearGradient id="rtS" x1="0" x2="1"><stop offset="0" stop-color="#8a96a6"/><stop offset=".45" stop-color="#eef2f5"/><stop offset="1" stop-color="#7d8898"/></linearGradient></defs>';
  // السن: جزء تحت أتخن بشبكة، وفوق رفيع جداً
  var sb = CTOP + 10, sm = GY - 700 * MM, sp = "M" + f(CX - 24) + " " + f(sb) + " L" + f(CX - 9) + " " + f(sm) + " L" + f(CX - 2.5) + " " + f(STOP) + " L" + f(CX + 2.5) + " " + f(STOP) + " L" + f(CX + 9) + " " + f(sm) + " L" + f(CX + 24) + " " + f(sb) + " Z";
  g += '<path d="' + sp + '" fill="url(#rtS)" stroke="' + INK + '" stroke-width="' + f(1.6 * sw) + '"/>';
  var lat = ""; for (var y = sb - 40; y > sm; y -= 46) { var w1 = lerp(24, 9, (sb - y) / (sb - sm)), w2 = lerp(24, 9, (sb - y + 46) / (sb - sm)); lat += "M" + f(CX - w2) + " " + f(y + 46) + " L" + f(CX + w1) + " " + f(y) + " M" + f(CX + w2) + " " + f(y + 46) + " L" + f(CX - w1) + " " + f(y); }
  g += '<path d="' + lat + '" stroke="' + INK + '" stroke-width="' + f(0.8 * sw) + '" opacity=".55" fill="none"/>';
  // الأجنحة: الشمال في الضل، اليمين منوّر، واللي في النص قدام
  g += '<path d="' + RLD + '" fill="url(#rtL)" stroke="' + INK + '" stroke-width="' + f(1.8 * sw) + '"/><path d="' + RRD + '" fill="url(#rtR)" stroke="' + INK + '" stroke-width="' + f(1.8 * sw) + '"/>';
  g += '<path d="' + RCD + '" fill="url(#rtC)" stroke="' + INK + '" stroke-width="' + f(1.6 * sw) + '"/>';
  // خطوط رأسية (الزعانف المعدن) وخطوط الأدوار
  var v = "", hz = "";
  [RL, RR, RC].forEach(function (P, k) { var dir = k === 1 ? 1 : -1; for (var i = 0; i < P.h.length - 1; i++) { var y0 = GY - P.h[i] * MM, y1 = GY - P.h[i + 1] * MM, w = P.w[i]; for (var j = 1; j < 5; j++) { var xx = CX + dir * w * (k === 2 ? j / 5 : 0.4 + j * 0.12); v += "M" + f(xx) + " " + f(y0) + " V" + f(y1 + 4); if (k === 2) v += " M" + f(2 * CX - xx) + " " + f(y0) + " V" + f(y1 + 4); } } });
  for (var yy = GY - 24; yy > CTOP; yy -= 24) { var wl = 0; [RL, RR].forEach(function (P) { for (var i = 0; i < P.h.length - 1; i++) if (yy <= GY - P.h[i] * MM && yy > GY - P.h[i + 1] * MM) wl = Math.max(wl, P.w[i]); }); hz += "M" + f(CX - wl + 3) + " " + f(yy) + " H" + f(CX + wl - 3); }
  g += '<path d="' + v + '" stroke="' + (n ? "#9fc4ea" : "#ffffff") + '" stroke-width="' + f(1.1 * sw) + '" opacity="' + (n ? ".45" : ".7") + '" fill="none"/>';
  g += clipD(RLD + " " + RRD, '<path d="' + hz + '" stroke="' + (n ? "#0e1626" : INK) + '" stroke-width="' + f(0.6 * sw) + '" opacity=".35"/>');
  // انعكاس ضي على الزجاج
  if (!n) g += clipD(RRD + " " + RCD, '<rect x="' + f(CX + 20) + '" y="' + f(STOP) + '" width="' + f(40 * sw) + '" height="4000" fill="#fff" opacity=".35" transform="rotate(4 ' + CX + ' ' + GY + ')"/>');
  if (n) {   // بالليل: خطوط نور رأسية على أطراف الأجنحة، وشبابيك منوّرة، ولمبة حمرا فوق
    var lt = ""; [RL, RR, RC].forEach(function (P, k) { for (var i = 0; i < P.h.length - 1; i++) { var y0 = GY - P.h[i] * MM, y1 = GY - P.h[i + 1] * MM, x = k === 1 ? CX + P.w[i] * 0.95 : CX - P.w[i] * 0.95; lt += "M" + f(x) + " " + f(y0 - 4) + " V" + f(y1 + 8); if (k === 2) lt += " M" + f(2 * CX - x) + " " + f(y0 - 4) + " V" + f(y1 + 8); } });
    g += '<path d="' + lt + '" stroke="#e8f3ff" stroke-width="' + f(3 * sw) + '" opacity="' + f(0.75 + 0.2 * Math.sin(t * 2)) + '" fill="none"/><path d="' + lt + '" stroke="#9fd0ff" stroke-width="' + f(9 * sw) + '" opacity=".18" fill="none"/>';
    var wd = ""; for (var i2 = 0; i2 < 260; i2++) { var y2 = GY - 10 - hash(i2) * (GY - CTOP - 30), w3 = 0; [RL, RR].forEach(function (P) { for (var q = 0; q < P.h.length - 1; q++) if (y2 <= GY - P.h[q] * MM && y2 > GY - P.h[q + 1] * MM) w3 = Math.max(w3, P.w[q]); }); var x2 = CX - w3 * 0.9 + hash(i2 + 40) * w3 * 1.8, on = Math.sin(t * (0.5 + hash(i2 + 9)) + i2) > -0.3; wd += '<rect x="' + f(x2) + '" y="' + f(y2) + '" width="' + f(5 * sw) + '" height="' + f(3 * sw) + '" fill="#ffe6a8" opacity="' + (on ? 0.85 : 0.2) + '"/>'; }
    g += wd + '<circle cx="' + CX + '" cy="' + f(STOP - 4) + '" r="' + f(7 * sw) + '" fill="#ff4a3a" opacity="' + f(0.4 + 0.6 * Math.abs(Math.sin(t * 3))) + '"/><circle cx="' + CX + '" cy="' + f(STOP - 4) + '" r="' + f(22 * sw) + '" fill="#ff4a3a" opacity="' + f(0.15 * Math.abs(Math.sin(t * 3))) + '"/>';
  }
  return g;
}
// سما الليل بتدرج، ومدينة، والبحيرة اللي تحت البرج بتعكسه
function dubaiNight(t) {
  var g = '<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1626"/><stop offset=".7" stop-color="#25304d"/><stop offset="1" stop-color="#5a4a6a"/></linearGradient></defs><rect x="-3000" y="-6000" width="7000" height="' + f(6000 + GY) + '" fill="url(#nsky)"/>';
  for (var i = 0; i < 120; i++) g += '<circle cx="' + f(-1200 + hash(i) * 3000) + '" cy="' + f(-3600 + hash(i + 7) * 3200) + '" r="' + f(2 + hash(i + 2) * 3) + '" fill="#efe6cf" opacity="' + f(0.2 + 0.6 * Math.abs(Math.sin(t * (0.6 + hash(i)) + i))) + '"/>';
  // المدينة: عماير بارتفاعات مختلفة وشبابيك
  for (var b = 0; b < 30; b++) { var w = 70 + hash(b) * 80, h = 120 + hash(b + 3) * 420, x = -1000 + b * 92 + hash(b + 5) * 20; if (x > CX - 260 && x < CX + 230) continue; g += R(x, GY - h, w, h, "#1c2436", 2, 2); for (var k = 0; k < 10; k++) { var on = Math.sin(t * (0.6 + hash(b * 9 + k)) + k + b) > -0.1; g += '<rect x="' + f(x + 10 + (k % 3) * (w / 3 - 2)) + '" y="' + f(GY - h + 24 + Math.floor(k / 3) * h / 4.2) + '" width="14" height="12" fill="#f6d98a" opacity="' + (on ? 0.85 : 0.15) + '"/>'; } }
  return g;
}
function lake(t, inner) {   // البحيرة: انعكاس البرج متموّج وغامق
  var g = '<rect x="-3000" y="' + GY + '" width="7000" height="1400" fill="#141c2c"/>';
  g += '<g opacity=".35" transform="translate(0 ' + f(2 * GY) + ') scale(1 -1)">' + inner + '</g>';
  for (var i = 0; i < 26; i++) { var y = GY + 20 + i * 24, x = -900 + hash(i) * 2200 + Math.sin(t * 1.5 + i) * 40; g += '<path d="M' + f(x) + ' ' + f(y) + ' h' + f(160 + hash(i + 3) * 300) + '" stroke="#9fb8d8" stroke-width="4" opacity=".35" stroke-linecap="round"/>'; }
  return g + '<path d="M-3000 ' + GY + ' H4000" stroke="#0a0f18" stroke-width="6"/>';
}
// الكاميرا على البرج كله
var FULL = [320, (GY + STOP) / 2 + 60, 0.29];

// ══════════════ المشاهد ══════════════
// 0: دبي بالليل، البرج كله منوّر، والسحاب بيعدّي من نصه، ومسطرة ٨٢٨ متر
shot(0, camMove([320, -2000, 0.62], FULL), function (u, d, t) {
  var tw = realTower(t, { night: 1, sw: 2.6 });
  var s = dubaiNight(t) + moonFull(-260, -2800, 110) + lake(t, tw) + tw;
  s += op(0.35, cloud(-300 + ((t * 60) % 1400), -900, 3.2) + cloud(900 - ((t * 45) % 1500), -1450, 2.6));
  s += rulerV(CX + 330, GY, STOP, "٨٢٨ م", (u - 1.6) / 1.2, 3, 60);
  return s;
});
// 1: ريح جامدة على البرج، ورمل طاير تحت، وعلامة استفهام
shot(1, camMove([320, -700, 0.36], [320, -600, 0.4]), function (u, d, t) {
  var s = sky(t) + R(-3000, GY, 7000, 1500, SAND, 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="6"/>' + city(t, false, 2.4);
  s += tower(t, { glass: 1, spire: 1, sw: 2.6, sway: 10 * Math.sin(t * 2.4) });
  for (var i = 0; i < 16; i++) { var yy = -2400 + hash(i) * 3000, L0 = 260, xx = -1400 + ((t * 900 + hash(i + 7) * 3400) % 3400); s += '<path d="M' + f(xx) + ' ' + f(yy) + ' q' + f(L0 * 0.5) + ' -30 ' + L0 + ' 0 q40 12 24 -30" stroke="#8a8070" stroke-width="9" fill="none" stroke-linecap="round"/>'; }
  for (var j = 0; j < 30; j++) { var p = (t * 0.8 + hash(j)) % 1; s += circle(-600 + p * 1800, GY - 20 - Math.sin(p * 6 + j) * 60 - hash(j + 3) * 80, 8, SANDD, false, 2); }
  s += qMark(CX + 360, -1300, (u - 1.0) / 0.4, t, 3.4);
  return s;
});
// 2: الأرض فاضية سنة ٢٠٠٤: رمل ضعيف وتحته مية مالحة
shot(2, camMove([320, 800, 1.0], [320, 840, 1.06]), function (u, d, t) {
  var s = sky(t) + under(t, { piles: 0 }) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += numBox("٢٠٠٤", 320, 420, (u - 0.3) / 0.4, 36);
  s += label(200, GY + 60, 90, GY - 110, "رمل ضعيف", OLIVE, ease((u - 2.0) / 0.8), 22);
  s += label(420, WY + 80, 520, WY + 240, "مية مالحة", BLUE, ease((u - 3.0) / 0.8), 22);
  return s;
});
// حفّار الخوازيق: جنزير، وكابينة، وصاري طويل، وبريمة بتلف وبتنزل في الأرض لعمق dep (y)
function rig(x, dep, t, spin) {
  var g = "", top = GY - 330, sh = spin ? Math.sin(t * 40) * 1.2 : 0;
  // البريمة والعمود اللي شايلها (الكيلي)
  g += R(x - 5, top + 20, 10, dep - top - 30, "#8a8f96", 1.8);
  var ag = ""; for (var yy = Math.max(GY - 60, dep - 160); yy < dep - 10; yy += 18) { var ph = (t * 8 + yy * 0.08) % 1; ag += '<path d="M' + f(x - 16) + ' ' + f(yy + ph * 18) + ' L' + f(x + 16) + ' ' + f(yy + ph * 18 + 9) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  g += R(x - 16, Math.max(GY - 60, dep - 160), 32, dep - Math.max(GY - 60, dep - 160), "#b9bcc0", 2) + ag + shape("M" + f(x - 16) + " " + f(dep) + " L" + f(x) + " " + f(dep + 22) + " L" + f(x + 16) + " " + f(dep) + " Z", "#8a8f96", false, 2);
  // الصاري
  g += R(x - 9, top, 18, GY - 40 - top, "#e0a63a", 2.2) + members(latV(x - 9, x + 9, top, GY - 40, 18), 1.6, "#b07f2e") + R(x - 14, top - 14, 28, 18, "#e0a63a", 2.2, 3);
  // الجسم والكابينة والجنزير
  g += G(sh, 0, 1, shape("M" + f(x + 6) + " " + f(GY - 120) + " L" + f(x + 40) + " " + f(GY - 210) + " L" + f(x + 52) + " " + f(GY - 205) + " L" + f(x + 26) + " " + f(GY - 112) + " Z", "#e0a63a", false, 2)
    + R(x + 10, GY - 100, 150, 52, "#e0a63a", 2.4, 6) + '<rect x="' + f(x + 10) + '" y="' + f(GY - 100) + '" width="150" height="52" fill="url(#hatch)"/>'
    + R(x + 20, GY - 150, 56, 52, "#e0a63a", 2.4, 6) + R(x + 30, GY - 142, 36, 26, "#9fc3d6", 1.8, 3)
    + R(x + 120, GY - 128, 14, 30, "#5b5450", 1.8, 2) + op(0.5 + 0.3 * Math.sin(t * 6), circle(x + 127, GY - 140 - ((t * 30) % 20), 7, "#cfcfcf", false, 1)));
  g += R(x - 4, GY - 46, 176, 40, "#3b3f46", 2.4, 20); for (var w = 0; w < 6; w++) g += circle(x + 16 + w * 29, GY - 26, 11, "#8a8f96", false, 1.8);
  return g;
}
// 3: حفّار بيحفر مكان كل عمود، وبعدين العمود بيتصب فيه، وعدّاد لحد ١٩٢
shot(3, camMove([320, 820, 0.95], [320, 830, 0.98]), function (u, d, t) {
  var pk = clamp((u - 0.3) / (d - 0.8)), n = 11, j = Math.min(n - 1, Math.floor(pk * n)), fr = pk >= 1 ? 1 : pk * n - j;
  var s = sky(t) + under(t, { piles: j / n });
  var px = CX - 200 + j * 40, mv = clamp(fr / 0.12), rx = j ? lerp(px - 40, px, ease(mv)) : px;
  var dig = clamp((fr - 0.12) / 0.5), fill = clamp((fr - 0.62) / 0.3), dep = fr < 0.62 ? lerp(GY - 10, PBOT, ease(dig)) : lerp(PBOT, GY - 10, ease(fill));
  // الحفرة اللي البريمة عملتها، وبعدين الخرسانة بتملاها
  var holeB = fr < 0.62 ? dep : PBOT;
  if (fr > 0.12) s += R(px - 11, PTOP, 22, holeB - PTOP, "#6a5a44", 1.6);
  if (fill > 0) s += R(px - 9, lerp(PBOT, PTOP, fill), 18, PBOT - lerp(PBOT, PTOP, fill), CONC, 1.8) + '<rect x="' + f(px - 9) + '" y="' + f(lerp(PBOT, PTOP, fill)) + '" width="18" height="' + f(PBOT - lerp(PBOT, PTOP, fill)) + '" fill="url(#hatch)"/>';
  // تراب طالع من الحفرة
  if (fr > 0.12 && fr < 0.62) for (var i = 0; i < 6; i++) { var q = (t * 2 + i / 6) % 1; s += op(1 - q, circle(px + (i % 2 ? 1 : -1) * (14 + q * 40), GY - 6 - Math.sin(q * 3.14) * 40, 5, SANDD, false, 1.2)); }
  s += shape("M" + f(CX - 260) + " " + GY + " Q" + f(CX - 236) + " " + f(GY - 20 - pk * 20) + " " + f(CX - 212) + " " + GY + " Z", SANDD, true, 2);
  s += '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>' + rig(pk >= 1 ? CX + 240 : rx, pk >= 1 ? GY - 10 : dep, t, fr > 0.12 && fr < 0.62);
  s += numBox(ar(counter(u, 0.3, d - 0.5, 0, 192)) + " عمود", 320, 320, (u - 0.2) / 0.4, 34);
  s += label(rx + 80, GY - 150, 520, 420, "حفّار", OLIVE, ease((u - 0.6) / 0.6), 24);
  return s;
});
// 4: تكبير على عمود واحد: عرضه متر ونص، وعمقه أكتر من ٤٠ متر
shot(4, camMove([320, 820, 1.0], [320, 840, 1.08]), function (u, d, t) {
  var s = sky(t) + under(t, { piles: 1, hi: 1 }) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += op(ease((u - 0.2) / 0.6), '<ellipse cx="' + CX + '" cy="' + f((PTOP + PBOT) / 2) + '" rx="' + f(40 + Math.sin(t * 4) * 2) + '" ry="190" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  s += inset(480, 560, 120, '<rect x="-300" y="-300" width="600" height="600" fill="' + SAND + '"/>' + R(-50, -200, 100, 400, CONC, 3) + '<rect x="-50" y="-200" width="100" height="400" fill="url(#hatch)"/>' + arrow(-50, 0, 50, 0, ORANGE, 4, 1) + arrow(50, 0, -50, 0, ORANGE, 4, 1) + T("١٫٥ م", 0, -20, 28, ORANGE, 900), (u - 0.6) / 0.4);
  s += rulerV(CX + 70, PTOP, PBOT, "+٤٠ م", (u - 2.0) / 1.0, 1, 24);
  return s;
});
// 5: العمود ماسك في الرمل بالاحتكاك، زي مسمار في خشب
shot(5, camMove([320, 900, 1.0], [320, 880, 1.04]), function (u, d, t) {
  var s = sky(t) + under(t, { piles: 1, grip: ease((u - 1.8) / 0.6) }) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += T("مفيش صخر", 320, PBOT + 90, 30, INK, 900) + crossMark(320, PBOT + 140, 0.9, (u - 0.6) / 0.4);
  s += label(CX - 222, PTOP + 160, 30, PTOP + 400, "احتكاك", OLIVE, ease((u - 2.2) / 0.8), 24);
  s += inset(470, 470, 130, G(0, -10, 0.9, nailWood(t)), (u - 3.4) / 0.4);
  return s;
});
// عربية بامب الخرسانة: دراع بتلات وصلات، وخرطوم بيصب على x = px
function pumpTruck(t, pour, px) {
  var g = "", y0 = GY - 4, tx = 440;
  // العربية
  g += R(tx - 20, y0 - 70, 160, 46, "#e6e1d6", 2.4, 4) + '<rect x="' + f(tx - 20) + '" y="' + f(y0 - 70) + '" width="160" height="46" fill="url(#hatch)"/>' + R(tx + 140, y0 - 96, 46, 72, "#d0553a", 2.4, 8) + R(tx + 150, y0 - 88, 28, 24, "#9fc3d6", 1.8, 3);
  g += R(tx - 30, y0 - 26, 220, 10, "#5b5450", 2) + R(tx - 34, y0 - 40, 20, 30, "#7b6f5f", 2, 2);
  [tx + 4, tx + 44, tx + 160].forEach(function (cx) { g += circle(cx, y0 - 12, 14, "#3b3f46", false, 2.2) + circle(cx, y0 - 12, 5, "#9aa0a6", false, 1.4); });
  // الدراع
  var J0 = [tx + 20, y0 - 82], J1 = [tx - 40, GY - 400], J2 = [lerp(tx - 100, px + 120, 0.5), GY - 370 + 10 * Math.sin(t * 1.1)], J3 = [px, GY - 260];
  g += R(tx + 6, y0 - 96, 28, 26, "#d0553a", 2, 4);
  [[J0, J1], [J1, J2], [J2, J3]].forEach(function (p, i) { g += line(p[0][0], p[0][1], p[1][0], p[1][1], INK, 17 - i * 3) + line(p[0][0], p[0][1], p[1][0], p[1][1], "#d0553a", 12 - i * 3); });
  g += line(J0[0] + 6, J0[1] - 6, lerp(J0[0], J1[0], 0.5) + 8, lerp(J0[1], J1[1], 0.5), "#8a8f96", 5);
  [J1, J2].forEach(function (j) { g += circle(j[0], j[1], 8, "#5b5450", false, 2); });
  // الخرطوم والخرسانة نازلة
  var hb = GY - 60 + Math.sin(t * 3) * 4;
  g += '<path d="M' + f(px) + ' ' + f(J3[1]) + ' Q' + f(px + 8 * Math.sin(t * 2)) + ' ' + f((J3[1] + hb) / 2) + ' ' + f(px) + ' ' + f(hb) + '" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="M' + f(px) + ' ' + f(J3[1]) + ' Q' + f(px + 8 * Math.sin(t * 2)) + ' ' + f((J3[1] + hb) / 2) + ' ' + f(px) + ' ' + f(hb) + '" stroke="#3b3f46" stroke-width="8" fill="none"/>';
  if (pour) { for (var i = 0; i < 6; i++) { var q = (t * 2.4 + i / 6) % 1; g += circle(px + Math.sin(i * 3 + t * 5) * 4, lerp(hb + 6, GY + 30, q), 7 - q * 2, CONC, false, 1.4); } g += E(px, GY + 4, 34, 8, CONC, 1.6); }
  // نقط خرسانة ماشية في الدراع
  if (pour) g += flow([J0, J1, J2, J3], t, 7, "#b9b2a4", 0.6, 4, 1, INK);
  return g;
}
// 6: صبّ اللبشة فوق الأعمدة
shot(6, camMove([340, 730, 1.05], [340, 720, 1.1]), function (u, d, t) {
  var rk = clamp((u - 0.4) / 2.6), s = sky(t) + under(t, { piles: 1, raft: rk }) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += pumpTruck(t, rk < 1, CX - 70 + 120 * Math.sin(t * 1.1));
  s += label(470, GY - 50, 400, GY - 420, "بامب", OLIVE, ease((u - 0.3) / 0.6), 24);
  s += rulerV(CX + 160, GY + 42, GY - 2, "٣٫٧ م", (u - 3.0) / 0.6, 0.7, 20);
  s += label(CX - 150, GY + 20, 70, GY - 120, "لبشة", OLIVE, ease((u - 1.0) / 0.8), 24);
  s += tag("شايلة البرج كله", 320, 520, (u - 3.6) / 0.4, ORANGE, 28);
  return s;
});
// 7: المية المالحة بتاكل الحديد، وبعدين تيار كهربا خفيف بيحميه
shot(7, camMove([320, 800, 1.0], [320, 800, 1.04]), function (u, d, t) {
  var prot = ease((u - 3.4) / 0.8), rust = ease((u - 0.8) / 2.0) * (1 - prot), s = sky(t) + under(t, { piles: 1, raft: 1 }) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  var inr = '<rect x="-300" y="-300" width="600" height="600" fill="' + WATER + '"/>' + R(-70, -300, 140, 600, CONC, 3) + '<rect x="-70" y="-300" width="140" height="600" fill="url(#hatch)"/>' + R(-22, -300, 44, 600, STEELC, 2.6);
  for (var i = 0; i < 7; i++) { var ry = -150 + hash(i) * 300; inr += op(rust, E(lerp(-20, 20, hash(i + 3)), ry, 14 + rust * 10, 8 + rust * 8, RUST, 1.4)); }
  for (var j = 0; j < 8; j++) { var p = (t * 0.6 + j / 8) % 1, sx = j % 2 ? -150 + p * 70 : 150 - p * 70; inr += op((1 - prot) * (1 - p), T("ملح", sx, -120 + j * 34, 18, BLUE, 800)); }
  if (prot > 0) { var z = ""; for (var k = 0; k < 6; k++) { var yy = -200 + k * 80 + ((t * 120) % 80); z += '<path d="M90 ' + f(yy) + ' l-20 10 l14 6 l-24 14" stroke="#4fa3e0" stroke-width="5" fill="none" stroke-linecap="round"/>'; } inr += op(prot, z + '<rect x="-22" y="-300" width="44" height="600" fill="#9fd3f0" opacity="' + f(0.25 + 0.15 * Math.sin(t * 8)) + '"/>'); }
  s += inset(320, 520, 160, inr, (u - 0.3) / 0.4);
  s += tag(prot > 0.5 ? "تيار كهربا خفيف" : "صدا", 320, 690, prot > 0.5 ? (u - 3.6) / 0.4 : (u - 1.6) / 0.4, prot > 0.5 ? BLUE : RUST, 30);
  return s;
});
// 8: البرج من فوق على شكل Y، ووردة صحراوية بتفتح
shot(8, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + topY(220, 470, 0.85, t, { rot: Math.sin(t * 0.4) * 4 });
  s += T("Y", 220, 210, 80, ORANGE, 900) + tag("البرج من فوق", 220, 790, (u - 0.6) / 0.4, INK, 26);
  s += flower(480, 560, 0.85, t, (u - 2.6) / 1.4) + tag("وردة صحراوية", 480, 860, (u - 3.4) / 0.4, OLIVE, 26);
  s += arrow(380, 470, 340, 470, ORANGE, 4, ease((u - 3.8) / 0.5));
  return s;
});
// 9: التلات أجنحة بيسندوا بعض حوالين القلب، زي الحامل التلاتي
shot(9, camMove([320, 500, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var hl = u < 0.6 ? null : u < 1.2 ? 0 : u < 1.8 ? 1 : u < 2.4 ? 2 : 3, s = paper() + topY(320, 430, 1.05, t, { hl: hl, core: ease((u - 2.4) / 0.5) });
  for (var i = 0; i < 3; i++) { var a = (-90 + i * 120 + 60) * Math.PI / 180; s += op(ease((u - 2.6) / 0.5), arrow(320 + Math.cos(a) * 140, 430 + Math.sin(a) * 140, 320 + Math.cos(a) * 90, 430 + Math.sin(a) * 90, ORANGE, 4, 1)); }
  s += label(320, 430, 520, 250, "قلب خرسانة", OLIVE, ease((u - 2.4) / 0.8), 22);
  s += inset(470, 820, 130, G(0, 0, 0.9, tripod(t)), (u - 3.6) / 0.4);
  return s;
});
// 10: البرج بيطلع والأجنحة بتقصر واحد ورا التاني: ٢٧ مرة
shot(10, function (u, d) { var k = ease(u / d); return [320, lerp(400, -900, k), lerp(0.55, 0.36, k)]; }, function (u, d, t) {
  var h = lerp(0.12, 1, clamp(u / (d - 0.4))), yT = GY - h * 585 * MM, n = SETS.filter(function (s0) { return s0.y > yT; }).length;
  var s = sky(t) + R(-3000, GY, 7000, 1500, SAND, 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="5"/>' + tower(t, { h: h, sw: 2 });
  SETS.forEach(function (s0, i) { if (s0.y > yT) { var x = s0.side === 0 ? CX - wingW(0, s0.y + 1) : s0.side === 1 ? CX + wingW(1, s0.y + 1) : CX; s += circle(x, s0.y, 9, ORANGE, false, 2); } });
  s += numBox(ar(n), CX + 330, yT + 40, (u - 0.3) / 0.4, 50);
  return s;
});
// 11: الهوا بيعدّي على البرج من فوق: البرج المدوّر بيعمل دوامات منتظمة، وبرج خليفة بيلخبطها
shot(11, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = paper();
  // فوق: برج مدوّر ودوامات منتظمة
  s += card(40, 90, 560, 330, "#f8f2e4") + circle(180, 255, 50, CONC, true, 2.6);
  for (var i = 0; i < 4; i++) { var p = (t * 0.35 + i / 4) % 1, x = 240 + p * 340, y = 255 + (i % 2 ? 40 : -40); s += op(1 - p * 0.6, swirl(x, y, 26, t, BLUE, i % 2 ? 1 : -1, 4)); }
  s += wind(t, 50, 170, 140, 170, 5, "#8a8070") + crossMark(500, 140, 0.7, (u - 1.0) / 0.4);
  // تحت: حرف Y والهوا بيتلخبط
  s += card(40, 470, 560, 400, "#f8f2e4") + topY(220, 670, 0.5, t, {});
  for (var j = 0; j < 9; j++) { var q = (t * 0.5 + hash(j)) % 1; s += op(1 - q, swirl(330 + q * 240, 560 + hash(j + 4) * 220, 8 + hash(j + 2) * 10, t * (1 + hash(j)), "#8a8070", j % 2 ? 1 : -1, 3)); }
  s += wind(t, 50, 560, 120, 220, 6, "#8a8070") + check(510, 520, (u - 2.4) / 0.4);
  return s;
});
// 12: القمة بتتمرجح حوالي متر ونص بس
shot(12, camMove([320, -2000, 0.5], [320, -2100, 0.55]), function (u, d, t) {
  var sw = 6 * MM * Math.sin(t * 2.2), s = sky(t) + tower(t, { glass: 1, spire: 1, sw: 1.8, sway: sw }) + cloud(-100 + ((t * 40) % 900), -1600, 1.6);
  s += '<path d="M' + f(CX - 6 * MM) + ' ' + f(STOP - 60) + ' H' + f(CX + 6 * MM) + '" stroke="' + ORANGE + '" stroke-width="6"/>' + numBox("١٫٥ م", CX, STOP - 130, (u - 0.6) / 0.4, 40);
  s += arrow(CX + 140, STOP + 200, CX + 220, STOP + 200, ORANGE, 6, 1) + arrow(CX - 140, STOP + 200, CX - 220, STOP + 200, ORANGE, 6, 1);
  return s;
});
// 13: ضخ الخرسانة لفوق في مواسير لحد ستمية متر
shot(13, camMove([320, 500, 0.5], [320, -1250, 0.5]), function (u, d, t) {
  var s = sky(t) + R(-3000, GY, 7000, 1500, SAND, 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="5"/>' + tower(t, { h: 0.97, sw: 1.8 });
  var P = [[CX + 420, GY - 40], [CX + 260, GY - 40], [CX + 20, GY - 40], [CX + 20, CTOP + 30]];
  s += mixerBig(CX + 480, GY - 70, 0.7, t) + tube(P, 20, "#7b6f5f") + flow(P, t, 26, CONC, 0.25, 9);
  var hm = counter(u, 0.4, d - 0.6, 0, 600), yy = GY - hm * MM;
  s += '<path d="M' + f(CX - 300) + ' ' + GY + ' V' + f(yy) + '" stroke="' + ORANGE + '" stroke-width="7"/>' + numBox(ar(hm) + " م", CX - 300, yy - 60, (u - 0.2) / 0.4, 40);
  s += tag("رقم قياسي", CX + 330, CTOP - 60, (u - 4.4) / 0.4, ORANGE, 70);
  return s;
});
// 14: الصب بالليل، وتلج في الخلطة عشان حر دبي
shot(14, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = nightBg(t) + moonFull(470, 150, 44) + nightGround(820) + mixerBig(300, 700, 1.05, t);
  for (var i = 0; i < 6; i++) { var p = (t * 0.7 + i / 6) % 1, k = ease((u - 1.4 - i * 0.12) / 0.3); if (k > 0) s += op(k * (1 - p * 0.3), iceCube(lerp(120, 200, p) + i * 6, lerp(380, 610, p), 1, p * 200)); }
  s += thermo(110, 360, 1, 0.92, "٤٥°") + tag("تلج", 470, 470, (u - 1.6) / 0.4, BLUE, 34);
  return s;
});
// 15: الشدّات بتطلع لوحدها بالهيدروليك: دور كل تلات أيام
shot(15, camMove([320, -620, 0.8], [320, -720, 0.8]), function (u, d, t) {
  var h = lerp(0.5, 0.58, clamp(u / d)), yT = GY - h * 585 * MM, day = 0.5 + 0.5 * Math.sin(t * 3), s = sky(t, day > 0.5 ? SKY : "#3a4458") + tower(t, { h: h, sw: 1.2 });
  var w = Math.max(wingW(0, yT), wingW(1, yT));
  s += R(CX - w - 18, yT - 70, 2 * w + 36, 80, "rgba(200,98,63,.25)", 2.6, 4) + members(latH(CX - w - 18, CX + w + 18, yT - 70, yT + 10, 40), 3, TERRA);
  var bob = (u * 2) % 1; s += arrow(CX - w - 50, yT + 60 - bob * 40, CX - w - 50, yT - 40 - bob * 40, ORANGE, 6, 1) + arrow(CX + w + 50, yT + 60 - bob * 40, CX + w + 50, yT - 40 - bob * 40, ORANGE, 6, 1);
  s += craneTop(CX + 20, yT - 80, { s: 0.7 }, t);
  var day3 = Math.min(3, 1 + Math.floor(u / (d / 3)));
  s += calPage(CX - 250, yT + 220, "يوم " + ar(day3), (u - 0.3) / 0.4) + tag("دور كامل", CX + 240, yT + 220, (u - 2.6) / 0.4, ORANGE, 44);
  return s;
});
// 16: السن الحديد بيتبني جوه البرج وبعدين بيتزق لفوق بالهيدروليك
shot(16, camMove([320, -1500, 0.45], [320, -2000, 0.42]), function (u, d, t) {
  var k = ease((u - 1.6) / (d - 2.2)), s = sky(t) + tower(t, { spire: k, xspire: 1, sw: 2 });
  var yb = CTOP + (1 - k) * (CTOP - STOP);
  s += arrow(CX, yb + 260, CX, yb + 60, ORANGE, 10, 1);
  s += label(CX + 10, CTOP + 300, CX - 240, CTOP + 560, "السن جوه البرج", ORANGE, ease((u - 0.3) / 0.8), 60);
  s += rulerV(CX + 200, CTOP, CTOP - k * (CTOP - STOP), "+٢٠٠ م", (u - 4.6) / 0.8, 2.4, 40);
  return s;
});
// 17: الزجاج بيتركّب، والشمس بتنعكس عليه
shot(17, camMove(FULL, [320, FULL[1] - 60, 0.31]), function (u, d, t) {
  var gl = clamp((u - 0.4) / (d - 1.2)), s = sky(t) + R(-3000, GY, 7000, 1500, SAND, 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="6"/>' + city(t, false, 2.6) + tower(t, { glass: gl, spire: 1, sw: 2.6 });
  s += G(-700, -2500, 4, sunS(0, 0, 40, t));
  var yG = GY - gl * 585 * MM; s += op(gl, arrow(-560, -2300, CX - 150, yG + 100, "#f2c14e", 14, 1) + arrow(CX - 150, yG + 100, -800, yG + 400, "#f2c14e", 14, 1));
  s += numBox(ar(counter(u, 0.4, d - 0.8, 0, 26000).toLocaleString("en").replace(",", "٬")) + " لوح", CX + 480, GY - 500, (u - 0.2) / 0.4, 80);
  return s;
});
// 18: timelapse البرج من الأساس للقمة، وسنين بتعدّي، و١٢ ألف عامل
shot(18, camMove(FULL, [320, FULL[1], 0.3]), function (u, d, t) {
  var k = clamp((u - 0.3) / (d - 1.0)), h = clamp(k / 0.75), sp = clamp((k - 0.75) / 0.15), gl = clamp((k - 0.5) / 0.5);
  var s = sky(t) + R(-3000, GY, 7000, 1500, SAND, 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="6"/>' + tower(t, { h: h, glass: Math.min(gl, h), spire: sp > 0 ? sp : null, sw: 2.6 });
  for (var i = 0; i < 26; i++) s += worker(-700 + i * 80 + (i > 10 ? 520 : 0), GY + 20 + (i % 3) * 60, 2.6, t, { arm: Math.sin(t * 4 + i) });
  s += numBox(ar(Math.min(2010, 2004 + Math.floor(k * 6.99))), CX - 560, -1700, (u - 0.2) / 0.4, 90) + tag("١٢٬٠٠٠ عامل", CX, GY + 420, (u - 2.4) / 0.4, ORANGE, 90);
  return s;
});
// 19: الافتتاح سنة ٢٠١٠ بالألعاب النارية، واليافطة بتتغير من برج دبي لبرج خليفة
shot(19, camMove([320, -900, 0.32], [320, -700, 0.34]), function (u, d, t) {
  var s = '<rect x="-3000" y="-6000" width="7000" height="9000" fill="' + NIGHT + '"/>' + nightGround(GY) + city(t, true, 2.6) + tower(t, { night: 1, glass: 1, spire: 1, sw: 2.6 });
  var C = ["#f2c14e", "#e0424b", "#7fd0f0", "#9fcf7a"];
  for (var i = 0; i < 8; i++) s += burst(-700 + hash(i) * 2000, -2200 + hash(i + 3) * 1800, t, hash(i + 5) * 2.2, C[i % 4], 14, 260);
  var flipK = u > 1.6, sc = Math.abs(Math.cos(clamp((u - 1.3) / 0.6) * Math.PI));
  s += '<g transform="translate(' + f(CX - 560) + ' ' + f(GY - 120) + ') scale(' + f(Math.max(0.05, sc)) + ' 1)">' + signBoard(0, 0, 3, flipK ? "برج خليفة" : "برج دبي") + '</g>';
  s += numBox("٢٠١٠", CX + 540, -2000, (u - 0.2) / 0.4, 90);
  return s;
});
// 20: الغروب: الضل بيطلع على البرج، والقمة لسه منورة
shot(20, camMove(FULL, [320, FULL[1] - 100, 0.3]), function (u, d, t) {
  var k = clamp(u / d), lit = lerp(GY - 100, -800, k), s = '<rect x="-3000" y="-6000" width="7000" height="9000" fill="#e9b07a"/><rect x="-3000" y="-6000" width="7000" height="4200" fill="#c98a6a" opacity=".5"/>';
  s += G(-650, lerp(GY - 200, GY + 120, k), 5, sunS(0, 0, 36, t)) + R(-3000, GY, 7000, 1500, "#6a5a4c", 0) + '<path d="M-3000 ' + GY + ' H4000" stroke="' + INK + '" stroke-width="6"/>' + city(t, true, 2.6);
  s += tower(t, { glass: 1, spire: 1, sw: 2.6, lit: lit });
  s += tag("تحت: الشمس غابت", CX + 500, GY - 500, (u - 1.0) / 0.4, BLUE, 90) + tag("فوق: لسه طالعة", CX + 500, -1900, (u - 2.0) / 0.4, ORANGE, 90);
  return s;
});
// 21: فوق الدور ١٥٠ بيفطروا بعد اللي تحت بتلات دقايق
shot(21, camMove(FULL, [320, FULL[1], 0.3]), function (u, d, t) {
  var y150 = GY - 545 * MM, s = '<rect x="-3000" y="-6000" width="7000" height="9000" fill="#d79a72"/>' + R(-3000, GY, 7000, 1500, "#4a4552", 0) + city(t, true, 2.6) + tower(t, { glass: 1, spire: 1, sw: 2.6, lit: -1200 });
  s += '<path d="M' + f(CX - 500) + ' ' + f(y150) + ' H' + f(CX + 500) + '" stroke="' + ORANGE + '" stroke-width="10" stroke-dasharray="40 24"/>' + numBox("الدور ١٥٠", CX - 520, y150, (u - 0.3) / 0.4, 70);
  // تحت: الناس بتفطر
  var kb = pop((u - 1.2) / 0.4);
  if (kb > 0) s += G(CX + 560, GY - 380, kb * 2.4, card(-170, -110, 340, 220, "#f8f2e4") + table(0, 30, 0.8, t) + crescent(-110, -60, 22) + T("تحت: بيفطروا", 40, -60, 30, INK, 900));
  // فوق: لسه مستنيين والساعة بتعد ٣ دقايق
  var kt = pop((u - 2.2) / 0.4), m = counter(u, 2.6, d - 0.6, 0, 3);
  if (kt > 0) s += G(CX + 580, y150 - 100, kt * 2.4, card(-170, -110, 340, 220, "#f8f2e4") + table(30, 50, 0.7, t) + clockC(-100, -10, 54, clamp((u - 2.6) / (d - 3.2)), t, ORANGE) + T("+" + ar(m) + " دقايق", 60, -50, 30, ORANGE, 900));
  return s;
});
// 22: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
