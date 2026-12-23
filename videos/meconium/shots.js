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
  if (o.bigN) body += '<path d="M38 -394 C46 -392 49 -384 55 -374 C57 -367 50 -364 40 -366 Z" fill="' + SKINB + '"/><path d="M38.5 -394 C46 -392 49 -384 55 -374 C57 -367 50 -364 40 -366" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  body += (o.shut ? '<path d="M18 -384 q6 5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' : circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2)) + line(14, -398, 32, -400, HAIRS, 2.6);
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
// شخصيات الفيديو ده: الأب، واليوناني القديم، والدكتور
var WHO = {
  hus: { sh: "#5f7f9c", shD: "#48647d", pa: "#5b5248", paD: "#474039", hair: "#3a2a1e" },
  gk: { sh: "#efe6cf", shD: "#d6caac", pa: "#efe6cf", paD: "#d6caac", hair: "#8d8478", must: 1 },
  doc: { sh: "#3f8f8a", shD: "#357a75", pa: "#4c6b78", paD: "#3b5560", hair: "#5a4632" }
};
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
  var C = WHO[o.who], HC = C ? C.hair : HAIRC, fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0.2);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (o.bigN) g += '<path d="M12.4 -4.4 C15.5 -4.4 17 -1.4 ' + f(16 + 4.5 * o.bigN) + ' 3 C' + f(16.5 + 4.6 * o.bigN) + ' 5.6 16 6 13 5.4 Z" fill="' + sk + '" stroke="none"/><path d="M12.6 -5 C15.5 -4.4 17 -1.4 ' + f(16 + 4.5 * o.bigN) + ' 3 C' + f(16.5 + 4.6 * o.bigN) + ' 5.6 16 6 13.4 5.6" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  if (C && C.must) g += '<path d="M9.5 6.4 C11 4.4 13.5 4.6 15.4 6.8 C13.6 7.2 11.5 7.4 9.5 6.4 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width=".6"/>';
  if (o.who === "gk") g += '<path d="M-1.5 7 C1 9 6 8.4 10 7.6 L14 8 C15 13 12 19 7.5 20 C2 19 -1 13 -1.5 7 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width="1"/><path d="M3 11 q1 4 4 7 M8 10 q0 4 1 7" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".6"/>';
  if (C && C.cap && !o.noCap) g += '<path d="M-12 -7 C-13 -17 -4 -21 4 -19 C10 -18 13 -14 13 -10 Z" fill="#6b6258" stroke="' + INK + '" stroke-width="1.3"/><path d="M8 -11.5 L19 -8.5 L12 -8 Z" fill="#544c44" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
  if (o.mask) g += '<path d="M7 1.6 L16.8 1.8 C17.4 6 16 10 12.5 13.4 C9 13.6 6 12 4.6 9.6 Z" fill="#a9d3d0" stroke="' + INK + '" stroke-width="1.1"/><path d="M7 1.8 L0 0 M5 9.4 L-1 4" stroke="' + INK + '" stroke-width=".8"/><path d="M8 5 h8 M8 8 h7" stroke="' + INK + '" stroke-width=".5" opacity=".5"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var C = WHO[o.who], J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : C ? C.sh : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = C ? C.pa : fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : C ? C.shD : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = C ? C.paD : fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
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
  if (!o.coat && !nw && o.who !== "gk") for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0.2);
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
// الست رقم ٢ ببطن حامل (o.preg)
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.belly) {   // حامل: رجلين مليانين تحت التونيك
    up = 200;
    if (o.walk != null) {   // مشي: رجل قدام ورجل ورا، والركبة بتتني والرجل بتترفع وهي رايحة لقدام
      [[24, o.walk + Math.PI, TROUSD], [-4, o.walk, TROUS]].forEach(function (q) {
        var fw = Math.sin(q[1]), lf = Math.max(0, Math.cos(q[1])), fx = q[0] + fw * 50, fy = -14 - lf * 16, kx = q[0] + fw * 24 + 6 + lf * 16, ky = -128 - lf * 6;
        g += '<g transform="translate(' + f(fx) + ' ' + f(fy) + ') rotate(' + f(lf * 14 - Math.max(0, fw) * 8) + ')">' + shape("M-18 -10 L10 -12 C20 -6 34 -4 36 6 Q36 12 28 12 L-16 12 Q-22 2 -18 -10 Z", "#5b4636", false, 2.4) + '</g>';
        g += shape("M" + f(q[0] - 30) + " -290 L" + f(q[0] + 26) + " -290 Q" + f(kx + 24) + " " + f(ky - 50) + " " + f(kx + 19) + " " + f(ky) + " L" + f(fx + 15) + " " + f(fy - 6) + " L" + f(fx - 19) + " " + f(fy - 6) + " L" + f(kx - 20) + " " + f(ky) + " Q" + f(q[0] - 32) + " " + f(ky - 70) + " " + f(q[0] - 30) + " -290 Z", q[2], true, 2.4);
      });
    } else {
    g += shape("M0 -300 L52 -300 C56 -210 50 -110 46 -12 L8 -12 C10 -110 0 -200 0 -300 Z", TROUSD, true, 2.4) + E(32, -8, 24, 9, SKINB, 2);
    g += shape("M-48 -300 L26 -300 C26 -210 18 -110 14 -12 L-26 -12 C-30 -110 -50 -200 -48 -300 Z", TROUS, true, 2.4) + E(0, -8, 24, 9, SKINB, 2) + '<path d="M2 -284 C4 -200 0 -100 -4 -30" fill="none" stroke="' + INK + '" stroke-width="1.4" opacity=".4"/>';
    }
  } else if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    var w = o.walk != null ? Math.sin(o.walk) * 44 : 0, lf = function (q) { return o.walk != null ? Math.max(0, Math.sin(o.walk * q)) * 10 : 0; };   // مشي: رجل قدام ورجل ورا، والرجل اللي بتتنقل بتترفع
    g += shape("M-30 -284 L" + f(-38 - w) + " " + f(-12 - lf(-1)) + " L" + f(-6 - w) + " " + f(-12 - lf(-1)) + " L0 -200 Z", TROUSD, true, 2.4) + E(-20 - w, -8 - lf(-1), 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L" + f(36 + w) + " " + f(-12 - lf(1)) + " L" + f(w) + " " + f(-12 - lf(1)) + " Z", TROUS, true, 2.4) + E(22 + w, -8 - lf(1), 24, 9, SKINB, 2) + line(16, -270, 18 + w * 0.8, -30, INK, 1.4, ' opacity=".4"');
  } else {
  g += leg([[-6, -66], [92, -30], [-30, -16]], TROUSD, 40) + E(-44, -12, 20, 10, SKINB, 2);
  g += leg([[0, -60], [100, -26], [-20, -14]], TROUS, 40) + E(-34, -10, 20, 10, SKINB, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  }
  var by = b, body = "";
  // الشعر اللي ورا (طويل ومفرود لحد نص الضهر)
  body += '<path d="M14 -418 C-30 -426 -52 -396 -54 -350 C-56 ' + f(-300) + ' ' + f(-58 + sw) + ' -250 ' + f(-52 + sw) + ' -208 L' + f(-14 + sw * 0.6) + ' -214 C-16 -260 -14 -310 -6 -350 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) body += '<path d="M' + f(-44 + i * 9) + ' -360 C' + f(-48 + i * 9) + ' -300 ' + f(-46 + i * 9 + sw) + ' -260 ' + f(-44 + i * 9 + sw) + ' -222" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  // الدراع اللي ورا (على الرجل)
  if (!o.belly) body += leg([[-4, -296], [-10, -220], [40, -180]], BLOUSED, 22) + circle(46, -178, 10, SKINB, false, 1.8);
  // البلوزة
  if (!o.belly) body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + (o.preg ? shape("M30 -272 C" + f(110 + 14 * o.preg) + " -262 " + f(126 + 16 * o.preg) + " -160 40 -142 Z", BLOUSE, true, 2.4) + '<path d="M36 -258 C96 -248 108 -190 64 -160" stroke="' + BLOUSED + '" stroke-width="2" fill="none" opacity=".7"/>' : "") + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  if (o.belly) {   // الجسم والبطن خط واحد: ضهر مقوّس، ورك، بطن، صدر
    body += shape("M-12 -314 C-30 -310 -40 -298 -42 -276 C-44 -248 -30 -228 -30 -204 C-30 -180 -54 -168 -56 -132 C-57 -112 -54 -96 -52 -80 Q4 -66 62 -80 C62 -96 66 -108 80 -115 C112 -128 132 -150 131 -182 C130 -216 100 -240 58 -246 C62 -268 50 -294 24 -306 L16 -314 Z", BLOUSE, true, 2.4);
    body += [["M56 -246 C46 -240 34 -240 26 -246", 2.4], ["M80 -115 C62 -108 40 -108 22 -116", 2.4], ["M-30 -204 C-22 -196 -12 -194 -4 -196", 2], ["M-36 -84 C-38 -104 -34 -124 -26 -138", 2], ["M36 -80 C36 -92 40 -100 46 -106", 2]].map(function (q) { return '<path d="' + q[0] + '" fill="none" stroke="' + BLOUSED + '" stroke-width="' + q[1] + '" stroke-linecap="round"/>'; }).join("");
  }
  if (!o.belly) body += '<path d="M-6 -304 L4 -280 L14 -304" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الرقبة والراس
  body += (o.belly ? shape("M-15 -352 C-13 -334 -14 -322 -18 -313 Q2 -296 22 -309 C16 -322 16 -334 17 -348 Z", SKINB, false, 2.2) : R(-7, -340, 16, 30, SKINB, 2)) + circle(6, -378, 36, SKINB, false, 2.4) + '<path d="M40 -382 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق: فرق على الجنب وخصلة نازلة قدام الودن
  body += '<path d="M-32 -372 C-40 -420 20 -432 44 -394 C30 -404 12 -406 0 -398 C-8 -380 -10 -360 -12 -300 L-24 -300 C-28 -330 -30 -352 -32 -372 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += '<path d="M-4 -396 C-10 -370 -12 -340 -14 -306" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  body += circle(-4, -352, 3.5, "#f4efe0", false, 1.2);   // حلق لولي صغير
  body += circle(24, -384, 4, INK, false, 0) + (o.smile ? '<path d="M19 -389 q6 -5 13 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M15 -399 q9 -7 18 -1" stroke="' + HAIRS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(25.5, -385.5, 1.3, "#fff", false, 0) : o.belly ? '<path d="M19 -389 q6 -4 12 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 -394 Q22 -396 31 -403" stroke="' + HAIRS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(25.5, -385.5, 1.3, "#fff", false, 0) : line(24, -388, 34, -392, INK, 2) + line(14, -398, 32, -400, HAIRS, 2.6));
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<circle cx="14" cy="-366" r="7" fill="#f0a58e" opacity=".6"/>';
  else if (o.belly) body += '<path d="M25 -355 q5 -5 10 -2" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="14" cy="-366" r="6" fill="#f0a58e" opacity=".5"/>';
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  // الدراع اللي قدام: من الكتف لـo.hand
  if (o.belly) {   // دراع نازل والكف ساند على البطن من فوق
    var ay = Math.sin(t * 2.2) * .8, ad = "M-10 -284 C-20 -258 -22 -232 -12 -212 C6 -210 30 -222 50 -236";
    body += stk(ad, INK, 30.8) + stk(ad, BLOUSE, 26) + '<path d="M-12 -212 q8 -2 12 -10" fill="none" stroke="' + BLOUSED + '" stroke-width="2" stroke-linecap="round"/>';
    body += '<g transform="translate(54 ' + f(-239 + ay) + ') rotate(4)">' + shape("M-6 -10 C6 -14 20 -12 32 -3 C38 2 36 8 29 7 C22 9 6 13 -4 11 Z", SKINB, false, 2.2) + '<path d="M18 -2 L31 3 M14 3 L25 7" stroke="' + INK + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>' + shape("M-11 -13 L-3 -13 L1 13 L-8 14 Z", BLOUSED, false, 2.2) + '</g>';
    g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
  }
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ══ الرسمة المشتركة: الرحم والبيبي (راسه لتحت) وجهازه الهضمي ══
var FLU = "#cfe7ee", MEC = "#4c5a2a", MECD = "#333d1c", WALL = "#d98f88", WALLD = "#b9655f", BSK = "#f0c0a0", BSKD = "#dfa283", GUT = "#eda99a", GRN = "#a3b264", BRN = "#a5834f";
function K(u, a, d) { return ease((u - a) / (d || 0.5)); }
function mix(a, b, k) { k = clamp(k); var r = "#"; for (var i = 1; i < 7; i += 2) { var v = Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)); r += (v < 16 ? "0" : "") + v.toString(16); } return r; }
function stk(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
function partP(P, p) { var o = []; for (var i = 0; i <= 40; i++) o.push(along(P, clamp(p) * i / 40)); return o; }
// عناصر بمقاس الشاشة فوق كاميرا مقرّبة (cx, cy, z)
function scr(c, inner) { return '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -522)">' + inner + '</g>'; }
function hold(c) { return function (u, d) { var k = ease(u / 1.1); return [lerp(320, c[0], k), lerp(540, c[1], k), lerp(1, c[2], k)]; }; }

// مسارات جوه جسم البيبي (إحداثيات البيبي: راسه لفوق ووشه لليمين)
var MOUTH = [101, -106];
var ESOB = [[101, -106], [74, -104], [46, -96], [16, -76], [-14, -40], [-18, -8], [-2, 18]];
var TRACH = [[60, -98], [44, -74], [34, -50]];
var BOWEL = [[42, 26], [60, 36], [54, 52], [14, 55], [-32, 52], [-52, 64], [-34, 76], [8, 74], [44, 74], [56, 86], [40, 97], [2, 95], [-34, 96], [-58, 106], [-54, 126], [-32, 136], [-26, 158]];
var STO = "M-12 6 C-28 34 -8 58 22 50 C40 46 52 34 48 20 C34 30 16 24 6 6 Z";
var LUNG = "M30 -54 C6 -58 -22 -26 -20 6 C-6 14 34 12 58 0 C62 -20 50 -48 30 -54 Z";
var BX0 = 300, BY0 = 552, BSC = 1.3;
function W(p) { return [BX0 + BSC * p[0], BY0 - BSC * p[1]]; }
function WP(P) { return P.map(W); }
// o: mec (0..1 امتلاء الأمعاء)، gutGlow، lungRed، lungG (عقي جوه الرئة)، open (بق مفتوح)، org (0 يخفي الأعضاء)، kid (كلية ومثانة)، stoF (مية في المعدة)، eye
function fetus(t, o) {
  o = o || {}; var s = "", org = o.org == null ? 1 : o.org, k = Math.sin(t * 1.7) * 5, h = Math.sin(t * 1.3 + 1) * 5, br = Math.sin(t * 2) * 1.2;
  // الدراع والرجل البعاد
  s += limb2([22, -46], [108, -34 + h * .5], [138, -92 + h], 30, 24, 19, BSKD) + circle(141, -99 + h, 12, BSKD, false, 2);
  s += limb2([30, 116], [150, 70 + k], [112, 158 + k * .5], 52, 42, 28, BSKD) + shape("M100 150 C120 146 132 152 130 166 C146 176 150 188 140 192 C122 194 104 186 98 172 Z", BSKD, false, 2);
  // الجسم
  var bd = "M44 -88 C46 -68 54 -54 62 -38 C" + f(78 + br) + " 0 " + f(90 + br) + " 40 82 84 C76 114 58 134 32 148 C10 166 -30 174 -58 152 C-104 130 -114 60 -106 10 C-100 -40 -78 -78 -40 -104 Z";
  s += shape(bd, BSK, false, 2.6) + '<path d="M-58 152 C-104 130 -114 60 -106 10 C-100 -40 -78 -78 -40 -104 C-62 -60 -84 -20 -84 40 C-84 90 -76 130 -58 152 Z" fill="' + BSKD + '" opacity=".55"/>';
  // الرجل القريبة
  s += limb2([26, 128], [134, 96 - k], [74, 176 - k * .5], 58, 46, 31, BSK);
  s += shape("M60 164 C78 158 92 164 90 178 C108 186 114 200 102 204 C84 208 62 198 56 184 Z", BSK, false, 2.2) + stk("M98 203 q2 -5 -2 -8 M91 205 q2 -5 -2 -8", INK, 1.2);
  // الراس
  s += shape("M-62 -150 C-68 -216 -12 -248 40 -238 C84 -230 104 -198 100 -168 C98 -158 96 -152 98 -147 C108 -141 117 -132 113 -126 C110 -121 104 -121 100 -119 C108 -115 109 -109 102 -107 L" + f(98) + " " + f(-105) + " L102 " + f(-103 + 5 * (o.open || 0)) + " C107 -100 106 -94 99 -91 C103 -82 96 -71 82 -69 C66 -67 54 -72 44 -80 C20 -74 -20 -84 -40 -100 C-56 -112 -62 -130 -62 -150 Z", BSK, false, 2.6);
  s += '<path d="M-62 -150 C-68 -216 -12 -248 40 -238 C-6 -230 -36 -200 -36 -156 C-36 -128 -24 -104 -8 -90 C-24 -92 -34 -96 -40 -100 C-56 -112 -62 -130 -62 -150 Z" fill="' + BSKD + '" opacity=".45"/>';
  for (var i = 0; i < 9; i++) s += stk("M" + f(-56 + i * 13) + " " + f(-186 - 48 * Math.sin((i + 1.6) / 11 * 3.14)) + " q8 -4 14 3", "#8a5f44", 1.8);
  s += stk("M4 -140 C-12 -156 -10 -178 8 -176 C24 -174 22 -154 12 -148 C10 -138 8 -134 4 -140 M4 -164 q8 -4 10 6", INK, 2);   // ودن
  s += (o.wide ? E(79, -156, 12, 10 + 3 * (o.shock || 0), "#fff", 2) + circle(84, -156, 6.5, "#4d8aa8", false, 1.2) + circle(85, -156, 3, INK, false, 0) + circle(83, -158, 1.6, "#fff", false, 0) : o.eye ? E(80, -158, 6, 7, INK, 0) : stk("M70 -156 q9 7 18 0", INK, 2.4)) + stk("M70 -174 q9 -5 19 0", "#8a5f44", 2.4) + E(76, -124, 10, 7, "#ee9d86", 0, ' opacity=".55"');
  if (o.open) s += E(99, -105, 6, 2 + 5 * o.open, "#7a2f2a", 1.4);
  if (o.xr) s = op(1 - .42 * o.xr, s);
  // الأعضاء
  if (org > 0) {
    var g = '<path d="' + bd + '" fill="#fbeadf" opacity="' + (o.xr ? .3 : .62) + '"/>', mec = o.mec || 0;
    g += stk(smooth([[-46, -100], [-78, -50], [-92, 10], [-88, 70], [-66, 128]]), "#cdbfae", 13) + stk(smooth([[-46, -100], [-78, -50], [-92, 10], [-88, 70], [-66, 128]]), BONE, 9, ' stroke-dasharray="7 5" stroke-linecap="butt"');
    g += shape(LUNG, o.lungRed ? mix("#f0b9b4", "#d8503f", o.lungRed) : "#f0b9b4", true, 2);
    g += tube(TRACH, 8, "#c9dfe6") + stk("M34 -50 L14 -26 M34 -50 L44 -22 M22 -36 L20 -10 M40 -34 L28 -12", INK, 4.6) + stk("M34 -50 L14 -26 M34 -50 L44 -22 M22 -36 L20 -10 M40 -34 L28 -12", "#c9dfe6", 2.4);
    if (o.lungG) [[36, -56], [28, -40], [18, -22], [42, -26], [30, -14]].forEach(function (q, i) { g += circle(q[0], q[1], 4.6 * pop(o.lungG * 3 - i * .4), MEC, false, 1); });
    g += tube(ESOB, 7, GUT);
    if (o.kid) g += shape("M-52 14 C-72 8 -80 30 -70 44 C-60 54 -44 46 -50 34 C-54 28 -46 20 -52 14 Z", "#b9584c", true, 2) + stk("M-50 32 C-30 60 20 90 60 104", INK, 5) + stk("M-50 32 C-30 60 20 90 60 104", "#f0d27a", 2.6);
    if (o.gutGlow) g += E(0, 80, 90, 74, "url(#glowO)", 0, ' opacity="' + f(o.gutGlow) + '"');
    g += tube(BOWEL, 15, GUT);
    g += shape(STO, GUT, false, 2.2) + (o.stoF ? '<path d="M-14 28 C-12 50 0 54 22 50 C36 46 46 38 47 28 Z" fill="' + (o.stoCol || "#8fc3d8") + '" opacity="' + f(o.stoF) + '"/>' : "");
    if (mec > 0.01) { var R0 = BOWEL.slice().reverse(), Q = partP(R0, mec * .94 + .02); if (o.mecOut == null) Q = Q.slice(1); g += stk(smooth(Q), MECD, 12) + stk(smooth(Q), MEC, 8.5) + stk(smooth(Q), "#8c9c52", 2, ' stroke-dasharray="5 13" opacity=".8"'); }
    if (o.kid) g += shape("M46 96 C46 82 76 82 76 96 C76 112 66 116 60 116 C52 116 46 108 46 96 Z", "#f0d27a", false, 2);
    s += op(org, g);
  }
  // الدراع القريب
  var arm = limb2([18, -50], [104, -12 - h * .5], [124, -76 - h], 32, 26, 20, BSK) + shape("M112 " + f(-78 - h) + " C110 " + f(-98 - h) + " 122 " + f(-106 - h) + " 132 " + f(-100 - h) + " C142 " + f(-94 - h) + " 140 " + f(-76 - h) + " 132 " + f(-72 - h) + " Z", BSK, false, 2) + stk("M122 " + f(-102 - h) + " v10 M129 " + f(-100 - h) + " v10", INK, 1.2);
  return s + op(1 - .42 * (o.xr || 0), arm);
}
var CAV = "M320 176 C500 176 604 360 596 560 C588 730 480 880 360 934 L280 934 C160 880 52 730 44 560 C36 360 140 176 320 176 Z";
var CORD = [[404, 490], [474, 520], [548, 500], [556, 420], [500, 380], [508, 318]];
function cordS(t, o) {
  var P = CORD.map(function (q, i) { return i && i < 5 ? [q[0] + 4 * Math.sin(t * 1.4 + i), q[1] + 4 * Math.cos(t * 1.2 + i)] : q; }), d = smooth(P), s = stk(d, INK, 23) + stk(d, "#cfd4e6", 19) + stk(d, "#b64a4a", 5, ' stroke-dasharray="15 12"') + stk(d, "#5d7fae", 5, ' stroke-dasharray="12 15" stroke-dashoffset="13"');
  if (o.o2 != null) for (var i = 0; i < 9; i++) if (i < o.o2 * 9) { var q = along(P.slice().reverse(), (t * .22 + i / 9) % 1); s += circle(q[0], q[1], 10, "#8fd0ea", false, 1.6) + T("O2", q[0], q[1] + 4, 11, INK, 900); }
  return s;
}
// قطاع الرحم كله. o.col لون المية، o.cloud سحابة عقي خارجة (0..1)، o.bits حبيبات عايمة، وباقي o بتاع fetus
function womb(t, o) {
  o = o || {}; var col = o.col || FLU, s = "", i;
  s += stk(CAV, INK, 62) + stk(CAV, WALL, 56) + stk(CAV, WALLD, 14, ' opacity=".35"');
  s += '<path d="M268 930 C258 980 262 1030 270 1070 L370 1070 C378 1030 382 980 372 930 Z" fill="' + WALL + '" stroke="' + INK + '" stroke-width="3"/>' + stk("M320 944 V1070", WALLD, 7);
  s += '<path d="' + CAV + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/>';
  var inn = '<path d="' + CAV + '" fill="url(#hatch)" opacity=".25"/><ellipse cx="250" cy="420" rx="170" ry="220" fill="#fff" opacity=".22"/>';
  for (i = 0; i < 7; i++) inn += stk("M" + f(60 + hash(i) * 380 + 12 * Math.sin(t + i)) + " " + f(230 + i * 102) + " q20 -10 40 0 t40 0", "#fff", 3, ' opacity=".55"');
  var B = o.bits == null ? 16 : o.bits, bc = ["#f6ead2", "#e6c9a0", "#ffffff"];
  for (i = 0; i < B; i++) inn += circle(wrap(60 + hash(i + 2) * 520 + 16 * Math.sin(t * .6 + i), 50, 590), wrap(200 + hash(i + 31) * 700 + t * 7, 190, 920), 3 + hash(i) * 3, bc[i % 3], false, 1);
  s += clipD(CAV, inn);
  // المشيمة
  s += shape("M432 214 C520 254 566 330 580 420 C560 420 540 398 524 366 C500 320 464 280 424 262 C410 244 414 214 432 214 Z", "#a8434a", true, 2.8) + stk("M452 238 C500 270 540 320 560 380 M440 236 C460 262 500 290 530 350", "#7c2b33", 3, ' opacity=".6"');
  var bob = 5 * Math.sin(t * 1.1);
  if (o.cloud) { var an = W([-26, 160]), cl = ""; for (i = 0; i < 26; i++) { var p = clamp(o.cloud * 1.7 - i * .027), a = hash(i + 7) * 6.28, r = p * (60 + hash(i) * 330); cl += E(an[0] + Math.cos(a) * r + 6 * Math.sin(t + i), an[1] + bob + Math.abs(Math.sin(a)) * r * 1.5 - 20 * p, 10 + 26 * p, 8 + 20 * p, o.cloudCol || MEC, 0, ' opacity="' + f(.42 * p * (1.25 - p)) + '"'); } s += clipD(CAV, cl); }
  s += cordS(t, o);
  s += '<g transform="translate(' + BX0 + ' ' + f(BY0 + bob) + ') scale(' + BSC + ' ' + (-BSC) + ')">' + fetus(t, o) + '</g>';
  if (o.cloud) { var cf = "", an2 = W([-26, 160]); for (i = 0; i < 7; i++) cf += circle(an2[0] + 26 * Math.sin(i * 2 + t), an2[1] - 6 - i * 9 * clamp(o.cloud * 3), 6 + 3 * hash(i), MEC, false, 1.4); s += op(clamp(o.cloud * 4), cf); }
  return s;
}
// رحم مصغّر
function wombMini(x, y, s, t, o) { return G(x, y, s, G(-320, -560, 1, womb(t, o))); }
// بقعة عقي لامعة
function blob(x, y, s, t) { var w = Math.sin(t * 2) * 4; return G(x, y, s, shape("M-96 10 C-110 -34 -56 -40 -40 -62 C-14 -92 34 -82 48 -52 C74 -52 112 -28 " + f(98 + w) + " 12 C88 46 40 40 6 46 C-34 54 -84 46 -96 10 Z", MECD, false, 3) + '<path d="M-78 4 C-84 -20 -44 -28 -28 -48 C-10 -70 26 -66 36 -42 C62 -42 88 -22 78 2 C60 26 -50 32 -78 4 Z" fill="' + MEC + '"/>' + stk("M-30 -40 C-16 -58 10 -60 22 -48", "#c4cf94", 7, ' opacity=".8"') + stk("M-62 -8 q6 -12 18 -16", "#c4cf94", 5, ' opacity=".7"')); }
// مولود من قدام نايم على ضهره. o.mec بقعة في الحفاضة، o.cry، o.mask
function newborn(x, y, s, t, o) {
  o = o || {}; var a = Math.sin(t * 3) * 9, b = Math.sin(t * 2.6 + 1) * 8, g = "", c = o.pale ? mix(BSK, "#b9b7cc", o.pale) : BSK;
  g += limb2([-34, 78], [-78, 106 + a], [-52, 150 + a], 42, 34, 25, c) + E(-50, 162 + a, 13, 17, c, 2) + limb2([34, 78], [78, 106 + b], [52, 150 + b], 42, 34, 25, c) + E(50, 162 + b, 13, 17, c, 2);
  if (o.down) g += limb2([-46, -34], [-88, 6 + b], [-92, 54 + b], 30, 25, 20, c) + circle(-93, 64 + b, 14, c, false, 2) + limb2([46, -34], [88, 6 + a], [92, 54 + a], 30, 25, 20, c) + circle(93, 64 + a, 14, c, false, 2);
  else g += limb2([-46, -34], [-92, -46 + b], [-98, -96 + b], 30, 25, 20, c) + circle(-99, -106 + b, 14, c, false, 2) + limb2([46, -34], [92, -46 + a], [98, -96 + a], 30, 25, 20, c) + circle(99, -106 + a, 14, c, false, 2);
  g += shape("M-48 -54 C-66 -10 -66 50 -50 88 C-24 104 24 104 50 88 C66 50 66 -10 48 -54 Z", c, false, 2.6) + shape("M-60 44 C-20 56 20 56 60 44 C62 70 58 88 44 98 C20 122 -20 122 -44 98 C-58 88 -62 70 -60 44 Z", "#fbfaf4", true, 2.6) + R(-62, 44, 20, 18, "#9cc9dd", 1.6, 3) + R(42, 44, 20, 18, "#9cc9dd", 1.6, 3);
  if (o.mec) g += op(o.mec, E(0, 90, 26 * o.mec, 14 * o.mec, MEC, 1.6));
  g += circle(0, 26, 4, BSKD, false, 1.4);
  g += E(-62, -112, 10, 14, c, 2) + E(62, -112, 10, 14, c, 2) + shape("M0 -182 C48 -182 66 -146 62 -108 C60 -70 32 -50 0 -50 C-32 -50 -60 -70 -62 -108 C-66 -146 -48 -182 0 -182 Z", c, false, 2.6) + stk("M-22 -178 C-10 -164 4 -166 10 -176 M-4 -182 C2 -172 14 -170 22 -176", "#7a5236", 4);
  g += E(-38, -94, 11, 8, "#ee9d86", 0, ' opacity=".5"') + E(38, -94, 11, 8, "#ee9d86", 0, ' opacity=".5"');
  g += o.wake ? E(-24, -112, 5, 6.5, INK, 0) + E(24, -112, 5, 6.5, INK, 0) : stk("M-33 -112 q9 7 18 0 M15 -112 q9 7 18 0", INK, 2.6);
  g += stk("M-34 -128 q9 -5 17 0 M17 -128 q9 -5 17 0", "#7a5236", 2.4) + stk("M-4 -98 q4 4 8 0", INK, 2) + (o.cry ? E(0, -78, 12, 9, "#7a2f2a", 2) : stk("M-9 -82 q9 8 18 0", "#a8483e", 2.6));
  if (o.mask) g += shape("M-26 -104 C-10 -114 10 -114 26 -104 C32 -84 18 -66 0 -64 C-18 -66 -32 -84 -26 -104 Z", "#bfe3ea", false, 2.6).replace('fill="#bfe3ea"', 'fill="#bfe3ea" fill-opacity=".8"');
  return G(x, y, s, g);
}
// ══ المشاهد ══
var TX = [0, 0];
// ── جوه الرحم من قريب (المشاهد 0–6): بطانة وردي، مشيمة كبيرة، حبل سري مجدول، والبيبي قاعد وراسه لفوق ──
var UX = 262, UY = 640, US = 1.36, PUF = "#6f8438", PUFD = "#55682a", PEE = "#efce74";
function U(p) { return [UX + US * p[0], UY + US * p[1]]; }
function UP(P) { return P.map(U); }
function raw(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }
// سحابة ملمومة (عقي أو بول)
function puff(x, y, s, k, col, dk, t) {
  k = clamp(k); if (k <= .01) return ""; var P = [[0, 0, 50], [-48, 12, 36], [46, 16, 38], [-22, -38, 34], [28, -36, 36], [-14, 40, 38], [30, 44, 32]], a = "", b = "", c = "";
  P.forEach(function (q, i) { var w = 1 + .06 * Math.sin(t * 2.2 + i), x1 = q[0] * k, y1 = q[1] * k, r = q[2] * k * w; a += '<circle cx="' + f(x1) + '" cy="' + f(y1) + '" r="' + f(r + 3.2) + '" fill="' + INK + '"/>'; b += '<circle cx="' + f(x1) + '" cy="' + f(y1) + '" r="' + f(r) + '" fill="' + col + '"/>'; });
  c = stk("M-70 22 q6 20 26 22 M-6 -58 q-22 -10 -34 8 M34 40 q20 4 28 -12 M-8 14 q16 6 26 -8", dk, 5);
  return raw(x, y, s, a + b + raw(0, 0, k, c));
}
// حبل سري مجدول: شرايط أحمر وأزرق على أبيض
function cordT(P, w, t) {
  P = crPts(P, 12); var d = poly(P), s = stk(d, INK, w + 5) + stk(d, "#f3e6e2", w), n = Math.round(w > 25 ? 40 : 34);
  for (var i = 0; i < n; i++) { var p = (i + .5) / n, q = along(P, p), q2 = along(P, Math.min(1, p + .01)), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]), nx = -Math.sin(a), ny = Math.cos(a), h = w * .36, l = w * .34; s += stk("M" + f(q[0] + nx * h - Math.cos(a) * l) + " " + f(q[1] + ny * h - Math.sin(a) * l) + " L" + f(q[0] - nx * h + Math.cos(a) * l) + " " + f(q[1] - ny * h + Math.sin(a) * l), i % 2 ? "#4f77b8" : "#c4414a", w * .3); }
  return s;
}
// o.tint لون فوق الخلفية، o.tk قوته، o.water مية زرقا (0..1)، وباقي o بتاع fetus
function inside(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2400, "#cc6470", 0), i;
  [[-40, 500, 120, 620, 60, 800, 260, 1080], [700, 60, 560, 300, 640, 480, 600, 700], [420, -20, 440, 200, 560, 330, 700, 380], [20, 980, 220, 940, 420, 1000, 700, 900], [-30, 300, 60, 420, 20, 600, 80, 760]].forEach(function (v) { s += stk("M" + v[0] + " " + v[1] + " C" + v.slice(2).join(" "), "#a94656", 20, ' opacity=".55"') + stk("M" + v[0] + " " + v[1] + " C" + v.slice(2).join(" "), "#dd8088", 5, ' opacity=".35"'); });
  s += '<ellipse cx="330" cy="560" rx="330" ry="430" fill="#e58a8c" opacity=".45"/><ellipse cx="330" cy="560" rx="220" ry="300" fill="#f0a6a0" opacity=".35"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".45"/>';
  if (o.tk) s += '<rect x="-600" y="-600" width="1840" height="2400" fill="' + o.tint + '" opacity="' + f(o.tk) + '"/>';
  if (o.water) { s += '<rect x="-600" y="-600" width="1840" height="2400" fill="#bfe3ee" opacity="' + f(.8 * o.water) + '"/>'; for (i = 0; i < 9; i++) s += op(.8 * o.water, stk("M" + f(-40 + hash(i) * 500 + 18 * Math.sin(t + i)) + " " + f(330 + i * 82) + " q28 -16 56 0 t56 0 t56 0", "#fff", 5)); }
  // المشيمة: قرص كبير بفصوص وعروق
  var px = 176, py = 214 + 3 * Math.sin(t * 1.2), lob = "", vs = "";
  for (i = 0; i < 17; i++) { var a = i < 11 ? i / 11 * 6.283 : (i - 11) / 6 * 6.283 + .4, rr = i < 11 ? 138 : 72, lr = i < 11 ? 33 : 30; lob += circle(px + rr * Math.cos(a), py + rr * Math.sin(a), lr + 1.2 * Math.sin(t * 2.4 + i), i % 2 ? "#a83643" : "#97303d", false, 2) + stk("M" + f(px + rr * Math.cos(a) - lr * .4) + " " + f(py + rr * Math.sin(a) - lr * .45) + " q8 -8 18 -6", "#d8707a", 4, ' opacity=".7"'); }
  for (i = 0; i < 8; i++) { var b = i / 8 * 6.283 + .2, c = i % 2 ? "#c4414a" : "#4f77b8"; vs += stk("M" + px + " " + f(py) + " q" + f(60 * Math.cos(b + .5)) + " " + f(60 * Math.sin(b + .5)) + " " + f(128 * Math.cos(b)) + " " + f(128 * Math.sin(b)), INK, 12) + stk("M" + px + " " + f(py) + " q" + f(60 * Math.cos(b + .5)) + " " + f(60 * Math.sin(b + .5)) + " " + f(128 * Math.cos(b)) + " " + f(128 * Math.sin(b)), c, 7.5); }
  s += circle(px, py, 182, "#7d2431", true, 4) + lob + vs;
  for (i = 0; i < 16; i++) s += circle(wrap(hash(i + 2) * 640 + 18 * Math.sin(t * .6 + i), 0, 640), wrap(hash(i + 31) * 900 + t * 8, 60, 1040), 2.5 + hash(i) * 3, "#fbeee4", false, .8);
  var bob = 6 * Math.sin(t * 1.2), nv = U([82, 44]);
  var CP = [[px, py], [330, 256], [470, 310 + 5 * Math.sin(t)], [560, 440 + 5 * Math.cos(t * 1.1)], [556, 590], [478, 676], [nv[0], nv[1] + bob]];
  if (o.behind) s += o.behind;
  s += cordT(CP, 27, t) + '<g transform="translate(0 ' + f(bob) + ')">' + raw(UX, UY, US, fetus(t, o)) + (o.over || "") + '</g>';
  return s;
}
// حاجات عايمة داخلة على البق: نقط مية، شعر، خلايا
function bitAt(x, y, kind, s, a) { return kind === 0 ? raw(x, y, s, circle(0, 0, 11, "#8fd0ea", false, 2.4) + stk("M-5 -3 q2 -4 6 -4", "#fff", 2.6)) : kind === 1 ? '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + s.toFixed(3) + ')">' + stk("M-26 0 q9 -13 18 0 t18 0 t16 -4", INK, 7) + stk("M-26 0 q9 -13 18 0 t18 0 t16 -4", "#a8763f", 4) + '</g>' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + s.toFixed(3) + ')">' + shape("M-14 -4 L-5 -13 L10 -10 L15 3 L4 13 L-10 10 Z", "#fbe0c4", false, 2.4) + circle(0, 0, 3.4, "#b56a4a", false, 1) + '</g>'; }
var LEAD = [[700, 610], [600, 540], [500, 480]];
function stream(t, n, kinds, sp, k) { var P = LEAD.concat([U([106, -105])]), s = ""; for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1, q = along(P, p), kd = kinds[i % kinds.length], w = (1 - p) * 34 * Math.sin(i * 2.4 + t); s += op(clamp(k) * clamp((1 - p) * 8), bitAt(q[0], q[1] + w, kd, lerp(1.25, .55, p), i * 40 + t * 40)); } return s; }

// 0: شباك في بطن الأم، والكاميرا بتدخل منه
var W0 = [296, 432], M0 = [222, 1562, 2.6], WM = [M0[0] + 74 * M0[2], M0[1] - 317 * M0[2]], WK = 1.6, Z0 = 2.7;
shot(0, function (u, d) { var k = ease((u - .45) / 1.75); return [lerp(320, WM[0], k), lerp(545, WM[1] + 4, k), Math.exp(lerp(0, Math.log(Z0), k))]; }, function (u, d, t) {
  var k = ease((u - .45) / 1.75), s = paper() + R(446, 200, 260, 270, "#dfe9ee", 3, 4) + line(576, 200, 576, 470, INK, 2.4) + line(446, 335, 706, 335, INK, 2.4) + R(430, 470, 292, 24, WOOD, 2.6) + mama(M0[0], M0[1], M0[2], t, { stand: 1, belly: 1, smile: 1, hand: [22, -276] });
  var b = Math.sin(t * 2.2) * 3.6, ov = function (rx, ry) { return "M" + f(W0[0] - rx) + " " + W0[1] + " a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0 Z"; }, w = '<path d="' + ov(69, 84) + '" fill="#f4cf8a" stroke="' + INK + '" stroke-width="1.6"/><path d="' + ov(65, 80) + '" fill="' + WALL + '" stroke="' + INK + '" stroke-width="1.2"/>';
  var inr = '<rect x="200" y="280" width="240" height="280" fill="#cc6470"/><ellipse cx="' + W0[0] + '" cy="' + W0[1] + '" rx="50" ry="70" fill="#f0a6a0" opacity=".5"/>';
  inr += raw(W0[0], W0[1], .178, G(-320, -560, 1, shape("M180 150 C250 110 390 110 460 150 C440 200 200 200 180 150 Z", "#97303d", true, 6) + cordT([[330, 170], [470, 230], [540, 380], [520, 500], [404, 494]], 24, t)
    + puff(170, 330, 1.25, K(u, .7, 1.2), PUF, PUFD, t) + puff(250, 235, .7, K(u, 1.0, 1.1), PUF, PUFD, t + 2) + '<g transform="translate(' + BX0 + ' ' + f(BY0 + 4 * Math.sin(t * 1.4)) + ') scale(' + BSC + ' ' + (-BSC) + ')">' + fetus(t, { org: 0, wide: 1 }) + '</g>'));
  s += '<g transform="translate(' + f(WM[0] - W0[0] * WK) + ' ' + f(WM[1] - W0[1] * WK + b) + ') scale(' + WK + ')">' + w + clipD(ov(59, 74), inr) + '<path d="' + ov(59, 74) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/></g>';
  return s + scr([WM[0], WM[1] + 4, Z0], op(clamp((k - .8) * 5), qMark(530, 300, (u - 1.95) / .35, t, 1.25)));
});
// 1: أيوه ممكن (سحابة خضرا)… بس في الطبيعي ماسكه (جسمه شفاف والقفل)
shot(1, function (u, d) { var k = ease((u - 1.6) / 1.2); return [lerp(320, 285, k), lerp(545, 650, k), lerp(1, 1.3, k)]; }, function (u, d, t) {
  var h = K(u, 1.65, .5), gone = 1 - h, an = U([-34, 168]), g = K(u, .35, 1.1) * gone;
  var s = inside(t, { org: h, xr: h, mec: h * .95, gutGlow: h * .5, wide: gone > .5 ? 1 : 0, shock: g, tint: "#7c7a35", tk: .4 * g, behind: puff(an[0] - 40, an[1] + 44, 1.35, g, PUF, PUFD, t) + puff(an[0] + 74, an[1] + 80, .75, K(u, .7, .9) * gone, PUF, PUFD, t + 1) });
  s += tag("أيوه ممكن", 455, 960, u < 1.65 ? (u - .5) / .35 : 0, OLIVE, 44);
  var a = U([-26, 164]), k = pop((u - 2.25) / .4), by = 6 * Math.sin(t * 1.2);
  if (k > 0) s += '<g transform="translate(' + f(a[0]) + ' ' + f(a[1] + 24 + by) + ') rotate(' + f(4 * Math.sin(t * 6)) + ') scale(' + k.toFixed(3) + ')">' + stk("M-15 -6 V-22 C-15 -44 15 -44 15 -22 V-6", INK, 12) + stk("M-15 -6 V-22 C-15 -44 15 -44 15 -22 V-6", "#c9ccd2", 7) + R(-26, -8, 52, 40, "#e0b04a", 2.8, 7) + circle(0, 9, 5, INK) + line(0, 9, 0, 20, INK, 4) + '</g>';
  return s + tag("ماسكه", 400, 985, (u - 2.35) / .35, ORANGE, 36);
});
// 2: جاي منين؟ الأمعاء مليانة، ومفيش أكل
shot(2, camMove([300, 560, 1.05], [285, 640, 1.42]), function (u, d, t) {
  var s = inside(t, { xr: 1, mec: .95, gutGlow: .6 + .35 * Math.sin(t * 5) }), c = U([0, 82]);
  s += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1] + 6 * Math.sin(t * 1.2)) + '" rx="' + f(116 + 4 * Math.sin(t * 4)) + '" ry="96" fill="none" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="20 14" stroke-dashoffset="' + f(-t * 40) + '" opacity="' + f(K(u, .3, .4)) + '"/>';
  s += op(1, "");
  return s + scr([285, 640, 1.42], qMark(110, 900, (u - .9) / .4, t, 1.2) + pbub(500, 905, (u - 1.75) / .4, circle(0, 0, 98, BONE, false, 3.4) + circle(0, 0, 64, "#e6dfca", true, 2) + stk("M-40 -20 A44 44 0 0 1 -6 -44", "#fff", 6) + T("فاضي", 0, 14, 36, ORANGE, 900)));
});
// 3: كيس مليان مية
shot(3, camMove([300, 600, 1.3], [320, 540, 1.0]), function (u, d, t) {
  var w = K(u, .7, .9), s = inside(t, { org: 0, water: w });
  for (var i = 0; i < 12; i++) { var p = (t * .16 + hash(i)) % 1; s += op(w * (1 - p * .5), circle(40 + hash(i + 5) * 560 + 10 * Math.sin(t * 2 + i), 1040 - p * 900, 5 + hash(i + 9) * 9, "#e3f4f8", false, 2)); }
  return s + tag("السائل الأمنيوسي", 330, 985, (u - 1.9) / .4, BLUE, 40);
});
// 4: بيبلع نقط المية
var C4 = [370, 560, 1.42];
shot(4, hold(C4), function (u, d, t) {
  var m = Math.max(0, Math.sin(t * 6)), k = K(u, .5, .3), s = inside(t, { xr: 1, open: m, stoF: 0, over: op(k, flow(UP(ESOB), t, 8, "#8fd0ea", .5, 6)) + stoU(K(u, 1.0, 1.4), t) });
  s += stream(t, 9, [0], .5, k);
  var lv = K(u, 1.3, 1.5), q = pop((u - 1.0) / .4);
  var cup = '<g transform="translate(505 820) scale(' + (q * .92).toFixed(3) + ')">' + shape("M-74 -130 L-62 96 Q0 108 62 96 L74 -130 Z", "#f4f8f8", false, 3.4) + clipD("M-72 -130 L-60 94 Q0 106 60 94 L72 -130 Z", R(-90, 96 - 150 * lv + 3 * Math.sin(t * 4), 180, 170, "#8fc3d8", 2)) + [0, 1, 2, 3].map(function (i) { return line(-66 + i * 2, -50 + i * 38, -36, -50 + i * 38, INK, 2.4); }).join("") + stk("M72 -90 C120 -90 116 30 66 40", INK, 13) + stk("M72 -90 C120 -90 116 30 66 40", "#e8efef", 8) + '</g>';
  return s + scr(C4, cup + tag("أكتر من نص لتر كل يوم", 350, 990, (u - 2.0) / .4, ORANGE, 34));
});
// مية في المعدة (المعدة هنا راسها لفوق)
function stoU(k, t) { if (k <= 0) return ""; var y = lerp(54, 20, clamp(k)); return raw(UX, UY, US, clipD(STO, R(-40, y + 1.5 * Math.sin(t * 5), 110, 60, "#8fc3d8", 1.6)) + '<path d="' + STO + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>'); }
// 5: يمتصها، ينزّلها بول، ترجع للكيس ويشربها تاني
shot(5, camMove([340, 600, 1.12], [335, 590, 1.04]), function (u, d, t) {
  var pk = K(u, 1.9, .6), g = U([92, 112]), over = stoU(1, t) + op(K(u, .3, .3), flow(UP([[20, 40], [-10, 60], [-36, 52], [-58, 32]]), t, 6, "#5db4d8", .8, 7)) + op(pk, flow(UP([[-54, 32], [-30, 60], [20, 90], [60, 102]]), t, 7, "#e0b030", .8, 6));
  var s = inside(t, { xr: 1, kid: 1, stoF: 0, open: u > 3.2 ? Math.max(0, Math.sin(t * 6)) : 0, over: over });
  s += puff(g[0] + 118, g[1] - 14, .85, K(u, 2.1, .8), PEE, "#c99f35", t) + puff(g[0] + 178, g[1] + 78, .45, K(u, 2.4, .7), PEE, "#c99f35", t + 1);
  for (var i = 0; i < 4; i++) { var p = (t * .9 + i / 4) % 1; s += op(pk * (1 - p), circle(lerp(g[0], g[0] + 80, p), lerp(g[1], g[1] - 14, p), 8, PEE, false, 2)); }
  // سهم راجع للبق
  var A = crPts([[g[0] + 160, g[1] - 84], [600, 640], [596, 540], [540, 480], [U([126, -106])[0], U([126, -106])[1]]], 12), k = K(u, 3.0, .8);
  if (k > 0) { var Q = partP(A, k), e = Q[40], e0 = Q[36], a = Math.atan2(e[1] - e0[1], e[0] - e0[0]) * 57.3; s += stk(smooth(Q), INK, 21) + stk(smooth(Q), "#fff", 14) + '<g transform="translate(' + f(e[0]) + ' ' + f(e[1]) + ') rotate(' + f(a) + ')">' + shape("M-12 -27 L30 0 L-12 27 Z", "#fff", false, 3.4) + '</g>' + op(clamp(k * 3 - 2), flow(A, t, 5, PEE, .5, 8)); }
  return s + tag("بيمتصها", 335, 985, u < 1.95 ? (u - .7) / .35 : 0, BLUE, 32) + tag("بول", 520, 960, (u - 2.3) / .35, "#a8780c", 34) + tag("وترجع تاني", 240, 1000, (u - 3.4) / .35, OLIVE, 34);
});
// 6: المية بتروح، والشعر والخلايا بيفضلوا في الأمعاء
var C6 = [345, 620, 1.36];
shot(6, hold(C6), function (u, d, t) {
  var P = UP(BOWEL), n = 26, g = flow(UP(ESOB), t, 6, "#e6c9a0", .6, 5);
  for (var i = 0; i < n; i++) { var e = .08 + .9 * (1 - i / n), p = Math.min(e, Math.max(0, (u - .3 - hash(i) * .9) * .85)); if (p <= 0) continue; var q = along(P, p); g += bitAt(q[0] + 4 * Math.sin(i * 3), q[1] + 4 * Math.cos(i * 2), 1 + i % 2, .5, i * 50); }
  var s = inside(t, { xr: 1, open: Math.max(0, Math.sin(t * 6)), gutGlow: .5 * K(u, 1.3, .5), over: g }) + stream(t, 12, [0, 1, 2, 1], .45, 1);
  return s + scr(C6, tag("بيفضل في الأمعاء", 360, 990, (u - 1.4) / .4, OLIVE, 38));
});
// 7: مكونات العقي تحت العدسة
shot(7, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), i, A = "", B = "", C = "", D = "", bg = function (c) { return '<rect x="-150" y="-150" width="300" height="300" fill="' + c + '"/>'; };
  for (i = 0; i < 9; i++) A += G(-78 + (i % 3) * 78 + 14 * (hash(i) - .5) + 5 * Math.sin(t + i), -76 + Math.floor(i / 3) * 76 + 14 * (hash(i + 9) - .5) + 5 * Math.cos(t * .8 + i), 1, shape("M-34 -8 L-14 -32 L22 -26 L36 4 L14 30 L-22 26 Z", ["#f2c7a6", "#e9b48f", "#f7d9bf"][i % 3], false, 2.4) + circle(2, 0, 7, "#b56a4a", false, 1.4), i * 50 + 6 * Math.sin(t + i));
  for (i = 0; i < 10; i++) B += stk("M" + f(-120 + i * 24) + " " + f(-90 + hash(i) * 60) + " q" + f(30 + 8 * Math.sin(t * 1.5 + i)) + " 50 -6 100 q-18 30 6 54", i % 2 ? "#8a5f34" : "#b58a55", 4);
  for (i = 0; i < 6; i++) C += E(-58 + (i % 2) * 112, -72 + Math.floor(i / 2) * 72 + (i % 2) * 24 + 7 * Math.sin(t * 1.4 + i), 50, 30 + 5 * Math.sin(t * 2 + i), "#dfeef0", 2.2, ' fill-opacity=".85"') + stk("M" + f(-58 + (i % 2) * 112 - 24) + " " + f(-72 + Math.floor(i / 2) * 72 + (i % 2) * 24 - 10 + 7 * Math.sin(t * 1.4 + i)) + " q12 -10 26 -6", "#fff", 5);
  D += shape("M-20 -150 C-26 -90 -64 -60 -62 -10 C-60 44 -18 60 8 40 C40 16 26 -40 14 -76 C8 -100 10 -130 12 -150 Z", "#7f9a3a", true, 3); for (i = 0; i < 5; i++) { var p = (t * .5 + i / 5) % 1; D += G(-10 + 12 * Math.sin(i * 3), 50 + p * 80, .5 * (1 - p * .4), dropS(0, 0, 1, "#b7bf3f")); }
  var Q = [[180, 330, A, "#fbe9da", "خلايا جلد", .05, ORANGE], [460, 330, B, "#eef0e4", "شعر خفيف", .95, ORANGE], [180, 700, C, "#c7dde2", "مخاط", 2.6, BLUE], [460, 700, D, "#f3edcf", "عصارة صفرا", 3.05, OLIVE]];
  Q.forEach(function (q) { s += inset(q[0], q[1], 128, bg(q[3]) + q[2], (u - q[5]) / .4) + tag(q[4], q[0], q[1] + 168, (u - q[5] - .1) / .35, q[6], 30); });
  s += op(K(u, 3.3, .4), stk("M268 420 L300 470 M372 420 L340 470 M268 610 L300 560 M372 610 L340 560", ORANGE, 7)) + pbub(320, 515, (u - 3.4) / .4, blob(0, 8, .5, t));
  return s;
});
// 8: بيتجمع شهور ويسود
var C8 = [300, 440, 1.75];
shot(8, hold(C8), function (u, d, t) {
  var k = clamp(u / 3), s = paper() + womb(t, { mec: K(u, .1, 2.6), bits: 8 }), m = Math.round(lerp(4, 9, clamp(u / 1.5)));
  var cal = G(130, 270, 1, card(-80, -90, 160, 180) + R(-80, -90, 160, 46, ORANGE, 2.6, 12) + T("الشهر", 0, -56, 28, "#fff", 900) + T(ar(m), 0, 60, 92, INK, 900));
  var sp = G(480, 760, pop((u - 2.35) / .4), circle(0, 0, 138, "#f8f2e4", false, 3.4) + G(0, -46, 1, stk("M-24 0 L112 -74", INK, 15) + stk("M-24 0 L112 -74", "#b9bcc0", 9) + E(-46, 10, 48, 26, "#c9ccd0", 3) + E(-46, 5, 40, 19, MECD, 0) + shape("M-70 12 C-64 40 -60 " + f(80 + 18 * Math.sin(t * 2)) + " -54 " + f(108 + 18 * Math.sin(t * 2)) + " C-46 " + f(118 + 18 * Math.sin(t * 2)) + " -38 " + f(108 + 18 * Math.sin(t * 2)) + " -40 98 C-40 70 -30 40 -24 14 Z", MECD, false, 2) + E(-46, 130, 50, 13, MECD, 2)));
  return s + scr(C8, cal + sp + tag("لزجة زي الزفت", 470, 930, (u - 2.7) / .4, ORANGE, 32));
});
// 9: العقي
shot(9, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var s = paper(), sw = 5 * Math.sin(t * 1.8) * (1 - .4 * clamp(u / 3)), y = lerp(-220, 0, K(u, 0, .5));
  s += G(320, 690, 1, shape("M-210 -190 C-110 -170 110 -170 210 -190 L232 -96 C150 -80 128 -30 128 20 C128 70 150 110 232 124 L210 210 C110 190 -110 190 -210 210 L-232 124 C-150 110 -128 70 -128 20 C-128 -30 -150 -80 -232 -96 Z", "#fbfaf4", true, 3.4) + R(-250, -180, 46, 62, "#9cc9dd", 2.6, 6) + R(204, -180, 46, 62, "#9cc9dd", 2.6, 6) + stk("M-108 -150 C-84 -60 -84 90 -108 170 M108 -150 C84 -60 84 90 108 170", "#cfd6d2", 5, ' stroke-dasharray="10 9"') + blob(0, 20, 1.0 * (.9 + .1 * pop(u / .4)), t));
  for (var i = 0; i < 3; i++) s += stk("M" + (250 + i * 70) + " " + f(585 - ((t * 26 + i * 20) % 50)) + " q12 -14 0 -28 t0 -28", OLIVE, 4, ' opacity=".45"');
  s += '<g transform="translate(320 ' + f(y + 90) + ') rotate(' + f(sw) + ')">' + line(-110, -100, -110, 70, INK, 5) + line(110, -100, 110, 70, INK, 5) + R(-190, 70, 380, 160, "#b98a55", 3.4, 14) + R(-176, 84, 352, 132, "#e9d3a4", 2, 10) + T("العِقي", 0, 176, 84, MECD, 900) + '</g>';
  return s + tag("أول براز في حياته", 320, 970, (u - 1.4) / .4, ORANGE, 36);
});
// 10: أول يوم أو يومين
shot(10, camMove([320, 540, 1.08], [320, 550, 1.0]), function (u, d, t) {
  var s = paper(), k = K(u, .5, 2);
  s += R(70, 420, 500, 500, "#c79a63", 3.4, 40) + R(94, 444, 452, 452, "#dcebef", 2.6, 30) + '<rect x="94" y="444" width="452" height="452" rx="30" fill="url(#hatch)" opacity=".5"/>' + R(180, 460, 280, 110, "#ffffff", 2.4, 40);
  s += newborn(320, 690, 1.1, t, { mec: K(u, 1.5, .6), wake: 1 }) + clockC(150, 290, 88, u < 2 ? clamp(u / 1.9) : clamp((u - 2) / 1), t, ORANGE);
  s += pbub(440, 290, (u - .8) / .4, card(-150, -66, 300, 132) + T(u > 2.0 ? "٤٨ ساعة" : "٢٤ ساعة", 0, 22, 58, u > 2.0 ? ORANGE : OLIVE, 900));
  return s;
});
// 11: واحدة من كل ست
shot(11, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = K(u, 3.0, .9);
  for (var i = 0; i < 6; i++) { var x = 120 + (i % 3) * 200, y = 350 + (i > 2 ? 350 : 0), hit = i === 4, z = pop((u - .2 - i * .14) / .35); if (z > 0) s += wombMini(x, y, .335 * z * 1, t + i, { bits: 4, mec: hit ? .8 - .3 * k : .8, col: hit ? mix(FLU, GRN, k) : FLU, cloud: hit ? k * .8 : 0, org: 1 }); }
  s += ring(320, 700, 124, t, K(u, 3.1, .5));
  return s + numBox("١ من كل ٦", 320, 960, (u - 1.3) / .4, 40);
});
// 12: بعد ٤٢ أسبوع
shot(12, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), w = Math.round(lerp(38, 42, clamp(u / 1.4))), k = K(u, 1.9, .9) * .27, a = k * 6.2832 - 1.5708;
  s += G(320, 270, 1, card(-150, -110, 300, 220) + R(-150, -110, 300, 56, w >= 42 ? ORANGE : BLUE, 2.6, 14) + T("الأسبوع", 0, -70, 34, "#fff", 900) + T(ar(w) + (w >= 42 ? "+" : ""), 0, 72, 116, INK, 900));
  s += circle(320, 700, 218, "#e6dfca", true, 4) + (k > .003 ? '<path d="M320 700 L320 482 A218 218 0 0 1 ' + f(320 + 218 * Math.cos(a)) + ' ' + f(700 + 218 * Math.sin(a)) + ' Z" fill="' + MEC + '" stroke="' + INK + '" stroke-width="3"/>' : "") + stk("M320 482 V918 M102 700 H538", INK, 2, ' stroke-dasharray="8 9" opacity=".5"');
  s += circle(320, 700, 122, FLU, false, 3) + clipD(circD(320, 700, 120), wombMini(320, 700, .3, t, { col: mix(FLU, GRN, K(u, 2, .8)), bits: 4, mec: .5 }));
  return s + tag("أكتر من الربع", 460, 500, (u - 2.7) / .4, ORANGE, 34);
});
// 13: الأمعاء كبرت وبدأت تشتغل
shot(13, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + '<g opacity=".95">' + wombMini(320, 330, .52, t, { mec: .7, gutGlow: .7 }) + '</g>', i, up = "", dn = "", mU = "", mD = "", ph = t * 2.6, rad = function (x) { return 74 - 40 * Math.pow(Math.max(0, Math.sin(x * .0165 - ph)), 3); };
  s += stk("M262 272 L70 604 M336 272 L570 604", INK, 2.4, ' stroke-dasharray="9 8"');
  for (i = 0; i <= 44; i++) { var x = -20 + i * 16, r = rad(x), y = 770; up += (i ? "L" : "M") + f(x) + " " + f(y - r - 24); dn = "L" + f(x) + " " + f(y + r + 24) + dn; mU += (i ? "L" : "M") + f(x) + " " + f(y - r); mD = "L" + f(x) + " " + f(y + r) + mD; }
  s += clipD("M40 610 H600 V930 H40 Z", R(40, 610, 560, 320, "#fbeadf", 0) + shape(up + dn + "Z", "#e08f82", true, 3.4) + shape(mU + mD + "Z", "#f7cfc2", false, 2.4) + clipD(mU + mD + "Z", [0, 1, 2].map(function (j) { var x = wrap((ph + 4.712) / .0165 + j * 380.8, -260, 882.4); return E(x, 772, 128, 60, MECD, 2.4) + E(x - 12, 758, 88, 28, MEC, 0) + stk("M" + f(x - 56) + " 742 q20 -14 44 -8", "#c4cf94", 6, ' opacity=".7"'); }).join(""))) + R(40, 610, 560, 320, "none", 3.6, 6);
  s += op(K(u, .8, .4), arrow(200 + 24 * Math.sin(t * 4), 896, 430 + 24 * Math.sin(t * 4), 896, ORANGE, 9));
  return s + tag("بدأت تشتغل", 320, 985, (u - 1.6) / .4, OLIVE, 36) + check(560, 330, (u - 1.0) / .4);
});
// 14: الأكسجين قليل
shot(14, camMove([320, 550, 1.0], [325, 550, 1.03]), function (u, d, t) {
  var k = K(u, .7, 1.5), v = lerp(1, .25, k), s = paper() + womb(t, { mec: .7, o2: v, bits: 6 });
  s += G(84, 300, 1, card(-46, -100, 92, 290) + R(-20, -30, 40, 200, "#e6dfca", 2.4, 20) + R(-20, 170 - 200 * v, 40, 200 * v, v > .55 ? "#6fb4d2" : ORANGE, 2.4, 20) + T("O2", 0, -48, 40, INK, 900));
  if (k > .8) s += warnSign(84, 540, 1.1, t);
  return s + tag("الأكسجين قليل", 320, 925, (u - 1.5) / .4, ORANGE, 34) + tag("الحبل السري", 474, 565, (u - .3) / .35 * (u < 1.5 ? 1 : 0), BLUE, 25);
});
// 15: المية بتخضر
shot(15, camMove([320, 545, 1.08], [320, 550, 1.0]), function (u, d, t) {
  var g = K(u, .5, 1.2), b = K(u, 1.95, .6), col = mix(mix(FLU, GRN, g), BRN, b);
  var s = paper() + womb(t, { mec: .75 - .4 * g, mecOut: 1, cloud: K(u, .05, 2.2), col: col, cloudCol: b > .5 ? "#5d4320" : MEC });
  return s + tag("شفافة", 320, 930, u < .85 ? (u - .1) / .3 : 0, BLUE, 38) + tag("أخضر", 180, 930, (u - 1.35) / .3, OLIVE, 38) + tag("أو بني", 460, 930, (u - 1.95) / .3, "#7a5426", 38);
});
// 16: المعدة أمان، الرئة خطر
var C16 = [366, 590, 1.85];
shot(16, hold(C16), function (u, d, t) {
  var dg = u > 1.5, by = 5 * Math.sin(t * 1.1), s = paper() + womb(t, { col: GRN, open: Math.max(0, Math.sin(t * 5)), stoF: .9, stoCol: "#7f8f45", lungRed: dg ? .55 + .45 * Math.sin(t * 7) : 0, lungG: dg ? K(u, 1.7, 1) : 0, bits: 6 });
  var lead = [[560, 640], [500, 690], W(MOUTH)];
  s += '<g transform="translate(0 ' + f(by) + ')">' + flow(lead, t, 6, MEC, .6, 6) + (dg ? flow(WP([[101, -106], [76, -104], [60, -98], [44, -74], [34, -50]]), t, 6, MEC, .7, 4) : flow(WP(ESOB), t, 8, MEC, .5, 4)) + '</g>';
  s += scr(C16, tag("المعدة: مش هنا", 180, 250, dg ? 0 : (u - .25) / .35, OLIVE, 34) + check(410, 250, dg ? 0 : (u - .6) / .35) + tag("الرئة: هنا الخطر", 220, 250, (u - 1.75) / .35, ORANGE, 38) + (dg ? warnSign(520, 250, 1.3, t) : ""));
  return s;
});
// 17: بتسد الشعب
shot(17, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var inf = K(u, 2.3, .8), s = paper(), LC = mix("#f0b9b4", "#d8503f", inf * (.8 + .2 * Math.sin(t * 6))), br = 1 + .02 * Math.sin(t * 5);
  var LL = "M-30 -120 C-90 -170 -190 -40 -196 90 C-200 150 -150 156 -110 136 C-70 118 -34 110 -30 60 Z", TR = "M0 -230 V-70 M0 -70 L-74 -10 M0 -70 L74 -10 M-74 -10 L-126 60 M-74 -10 L-70 84 M74 -10 L126 60 M74 -10 L70 84 M-126 60 L-160 100 M-126 60 L-118 112 M126 60 L160 100 M126 60 L118 112";
  s += G(320, 390, br, shape(LL, LC, true, 3.4) + '<g transform="scale(-1 1)">' + shape(LL, LC, true, 3.4) + '</g>' + stk(TR, INK, 25) + stk(TR, "#e8f1f2", 19) + stk("M-12 -210 H12 M-12 -185 H12 M-12 -160 H12 M-12 -135 H12 M-12 -110 H12", INK, 2.4));
  [[0, -150], [-40, -38], [38, -40], [-74, 30], [98, 24], [-126, 60], [126, 60], [70, 80]].forEach(function (q, i) { s += circle(320 + q[0], 390 + q[1] - 40 * (1 - K(u, .1 + i * .12, .6)), 12 * pop((u - .1 - i * .12) / .4), MEC, false, 2); });
  s += stk("M418 414 L250 640 M430 430 L500 660", INK, 2.4, ' stroke-dasharray="9 8"');
  // الشعبة من جوه
  var c = K(u, 1.0, .9), px = lerp(-140, 20, c), inn = '<rect x="-200" y="-200" width="400" height="400" fill="' + mix("#f7cfc2", "#e0705c", inf) + '"/>' + R(-220, -78, 440, 156, "#eef5f6", 3.4) + stk("M-200 -78 q20 -16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M-200 78 q20 16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0", mix("#d98f88", "#b3321f", inf), 13);
  for (var i = 0; i < 6; i++) { var a = wrap(t * 90 + i * 40, 0, 190) * (1 - .3 * c); inn += op(1 - c * .5, circle(-180 + a * .75, -44 + (i % 3) * 44, 8, "#8fd0ea", false, 1.6)); }
  inn += G(px, 0, 1, shape("M-62 -74 C-20 -84 40 -70 58 -76 C78 -40 60 0 72 74 C30 82 -20 70 -58 76 C-76 30 -60 -20 -62 -74 Z", MECD, false, 3) + stk("M-36 -44 q30 -18 60 -4", "#c4cf94", 8, ' opacity=".7"'));
  s += inset(320, 790, 176, inn, (u - .6) / .4);
  return s + tag("انسداد", 130, 650, (u - 1.7) / .35, ORANGE, 34) + tag("التهاب", 520, 650, (u - 2.9) / .35, "#b3321f", 34);
});
// 18: خمسة في المية
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = K(u, 1.9, .5);
  for (var i = 0; i < 20; i++) { var x = 92 + (i % 5) * 114, y = 330 + Math.floor(i / 5) * 142, hit = i === 12, z = pop((u - .1 - i * .045) / .3), c = BSK; if (z <= 0) continue; s += op(hit ? 1 : 1 - .15 * k, G(x, y + 3 * Math.sin(t * 2 + i), z * (hit ? 1 + .14 * k : 1), (hit ? circle(0, 0, 60 * k, "#eab04e", false, 2.4) : "") + E(-41, 2, 7, 10, c, 2) + E(41, 2, 7, 10, c, 2) + circle(0, 0, 41, c, false, 2.6) + stk("M-12 -39 q8 12 20 2", "#7a5236", 4) + (hit && k > .5 ? stk("M-20 -2 l10 0 M10 -2 l10 0 M-10 20 q10 -9 20 0", INK, 3) : stk("M-22 -2 q6 6 12 0 M10 -2 q6 6 12 0 M-10 14 q10 9 20 0", INK, 2.8)) + E(-24, 12, 7, 5, "#ee9d86", 0, ' opacity=".6"') + E(24, 12, 7, 5, "#ee9d86", 0, ' opacity=".6"'))); }
  return s + tag("حوالي ٥٪ بس", 320, 930, (u - 2.0) / .4, ORANGE, 54) + tag("اطمني", 320, 215, (u - .1) / .35, OLIVE, 38);
});
// 19: الدكاترة بيتابعوا
shot(19, camMove([320, 540, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var s, i;
  if (u < 1.5) {
    s = paper() + R(-600, 930, 1840, 400, "#d5cdb8", 3) + R(280, 220, 320, 260, "#4a5561", 3.4, 18) + R(300, 240, 280, 180, "#12211f", 2.6, 8) + R(420, 480, 40, 450, "#8a9299", 3) + R(350, 910, 180, 24, "#5c646b", 3, 8);
    var P = []; for (i = 0; i <= 70; i++) { var q = (i / 70 * 3 - t * 1.4) % 1; q = q < 0 ? q + 1 : q; P.push([306 + i * 3.8, 350 + (q > .45 && q < .5 ? -70 : q >= .5 && q < .55 ? 40 : 3 * Math.sin(i))]); }
    s += stk(poly(P), "#6fe08a", 5) + T(ar(140 + Math.round(3 * Math.sin(t * 2))), 530, 292, 44, "#6fe08a", 900) + heart(340, 280, .8 + .15 * Math.max(0, Math.sin(t * 9)), "#e0424b") + T("نبض البيبي", 440, 464, 30, "#f8f2e4", 900);
    return s + person(165, 930 - 92 * 3.4 - 14, 3.4, lerpPose(POSE.STAND, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 84, fa2: 70, hd: -8 }, K(u, .1, .5)), { who: "doc", coat: 1 });
  }
  var v = u - 1.5, sq = .5 + .5 * Math.sin(t * 6), pl = 1 - K(v, 1.1, 1.0);
  s = paper() + R(40, 470, 560, 460, "#8fb3b0", 3.4, 26) + R(66, 496, 508, 408, "#f6f3ea", 2.6, 18) + '<path d="M120 170 H520 L590 470 H50 Z" fill="url(#glowO)" opacity=".5"/>' + R(120, 150, 400, 44, "#7d888c", 3.2, 14) + R(150, 188, 340, 14, "#ff9b4a", 2, 6);
  s += newborn(300, 740, 1.2, t, { mask: 1, down: 1, pale: pl * .7, wake: pl < .3 });
  s += stk("M314 636 H372", INK, 36) + stk("M314 636 H372", "#dfe8ea", 29) + stk("M330 622 v28 M350 622 v28", INK, 2.4) + G(448, 636, 1.2, E(0, 0, 70, 44 - 15 * sq, "#7fb7c4", 3.2) + '<ellipse rx="70" ry="' + f(44 - 15 * sq) + '" fill="url(#hatch)"/>' + limb2([190, -96], [110, -78], [34, -40 + 13 * sq], 44, 38, 26, COAT) + G(14, -34 + 13 * sq, 1, shape("M44 -22 C10 -34 -34 -22 -44 -6 C-46 6 -30 8 -16 4 L20 22 C40 24 52 0 44 -22 Z", SKINB, false, 2.6)));
  for (i = 0; i < 4; i++) { var q2 = (t * .8 + i / 4) % 1; s += op(1 - q2, circle(lerp(374, 312, q2), 636, 7, "#8fd0ea", false, 1.6)); }
  return s + tag("تدخّل فوري", 320, 985, (v - 1.3) / .35, ORANGE, 38);
});
// 20: على المستشفى
shot(20, camMove([320, 540, 1.0], [340, 550, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 400, "#b9b2a2", 3) + '<rect x="-600" y="900" width="1840" height="400" fill="url(#hatch)" opacity=".5"/>' + R(-600, 985, 1840, 8, "#f4efe0", 0), i, w = Math.sin(t * 6), x = lerp(130, 225, clamp(u / d));
  s += R(400, 330, 340, 570, "#e9e4d6", 3.4) + '<rect x="400" y="330" width="340" height="570" fill="url(#hatch)" opacity=".5"/>' + R(414, 350, 240, 66, "#3f8f8a", 3, 8) + T("مستشفى", 524, 398, 40, "#fff", 900);
  for (i = 0; i < 6; i++) s += R(420 + (i % 3) * 78, 450 + Math.floor(i / 3) * 110, 60, 76, hash(i + Math.floor(t * .7)) > .4 ? "#f6dc8a" : "#bcd3da", 2.4, 4);
  s += R(440, 700, 170, 200, "#bfe0e6", 3.2, 4) + line(525, 700, 525, 900, INK, 3) + G(525, 672, 1, R(-9, -24, 18, 48, "#d23b34", 1.6) + R(-24, -9, 48, 18, "#d23b34", 0) );
  s += person(x - 78, 900 - 92 * 2.55 - 10, 2.55, { tr: -88, th1: 90 + w * 22, sh1: 96 + w * 14, th2: 90 - w * 22, sh2: 96 - w * 14, ua1: 96, fa1: 92, ua2: 40, fa2: 20, hd: 0 }, { who: "hus" }) + G(x - 84, 800, 1, R(-34, 0, 68, 56, "#c98a4a", 2.8, 8) + stk("M-16 0 C-16 -26 16 -26 16 0", INK, 5));
  s += mama(x + 66, 908 - Math.abs(Math.cos(t * 6)) * 5, .9, t, { stand: 1, belly: 1, walk: t * 6 });
  s += pbub(118, 260, (u - .55) / .4, card(-80, -90, 160, 180) + dropS(0, 10, 2, "#8da04a")) + pbub(300, 260, (u - 1.05) / .4, card(-80, -90, 160, 180) + dropS(0, 10, 2, "#8f6b38"));
  return s + tag("على طول!", 320, 1000, (u - 2.4) / .35, ORANGE, 40);
});
// زهرة الخشخاش وكبسولتها
function poppy(x, y, s, t, pod) {
  var a = 4 * Math.sin(t * 1.3 + x), g = stk("M0 0 C-14 100 16 200 0 330", INK, 13) + stk("M0 0 C-14 100 16 200 0 330", "#7d9a55", 8) + shape("M0 210 C-50 180 -96 196 -120 160 C-104 230 -50 250 0 236 Z", "#8fac63", true, 2.6);
  if (pod) { g += shape("M-10 6 C-70 -4 -78 -84 -44 -110 H44 C78 -84 70 -4 10 6 Z", "#a3b57c", true, 3) + shape("M-56 -108 L-40 -132 L-20 -118 L0 -138 L20 -118 L40 -132 L56 -108 Z", "#8b9d64", false, 2.8) + stk("M-20 -84 C-30 -56 -26 -36 -14 -18 M10 -88 C18 -60 18 -40 8 -18", "#5d6d3c", 3.4); for (var i = 0; i < 2; i++) { var p = (t * .4 + i / 2) % 1; g += op(1 - p * p, G(i ? 10 : -14, -14 + p * 90, .5, dropS(0, 0, 1, "#5b3d1e"))); } g += E(-15, -20, 7, 10, "#5b3d1e", 1.6) + E(9, -20, 7, 10, "#5b3d1e", 1.6); }
  else g += shape("M0 0 C-90 20 -130 -60 -80 -110 C-60 -130 -20 -110 0 -90 C20 -110 60 -130 80 -110 C130 -60 90 20 0 0 Z", "#d24a3a", true, 3) + shape("M0 -4 C-54 -10 -60 -70 -24 -92 C-6 -80 6 -80 24 -92 C60 -70 54 -10 0 -4 Z", "#e4674f", false, 2.4) + circle(0, -40, 17, "#2f2a26", false, 2);
  return G(x, y, s, g, a);
}
// 21: ميكونيوم = عصير الخشخاش
shot(21, camMove([320, 540, 1.0], [320, 545, 1.06]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#dcc79a", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".4"/>', o = K(u, 0, .7), h = 400 * o;
  s += R(80, 540 - h, 480, 2 * h, "#f3e6c4", 3) + '<rect x="80" y="' + f(540 - h) + '" width="480" height="' + f(2 * h) + '" fill="url(#hatch)" opacity=".3"/>' + R(50, 514 - h, 540, 44, "#b98a55", 3.4, 22) + R(50, 522 + h, 540, 44, "#b98a55", 3.4, 22);
  s += op(K(u, .9, .4), T("ميكونيوم", 320, 268, 70, MECD, 900) + T("Meconium", 320, 322, 36, GREY, 700));
  s += op(K(u, 1.7, .4), T("μηκώνιον", 320, 396, 46, BLUE, 800)) + op(K(u, 1.9, .5), poppy(210, 560, .8, t, 0) + poppy(420, 560, .95, t + 1, 1));
  return s + tag("عصير الخشخاش", 320, 895, (u - 3.0) / .4, ORANGE, 44);
});
// 22: نفس اللون
shot(22, camMove([320, 540, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#e2cfa6", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".4"/>' + R(-600, 800, 1840, 500, "#b98a55", 3.4) + '<rect x="-600" y="800" width="1840" height="500" fill="url(#hatch)" opacity=".6"/>';
  [70, 570].forEach(function (x) { s += R(x - 62, 150, 124, 34, "#efe6cf", 3) + R(x - 48, 184, 96, 616, "#efe6cf", 3) + stk("M" + (x - 26) + " 190 V800 M" + x + " 190 V800 M" + (x + 26) + " 190 V800", "#c9bb95", 5); });
  s += R(-600, 60, 1840, 90, "#e6d9b6", 3) + stk("M20 105 h30 v-22 h-18 v12 M120 105 h30 v-22 h-18 v12 M220 105 h30 v-22 h-18 v12 M320 105 h30 v-22 h-18 v12 M420 105 h30 v-22 h-18 v12 M520 105 h30 v-22 h-18 v12", "#b06a3c", 5);
  s += person(320, 940, 4.4, { tr: -90, th1: 90, sh1: 90, th2: 90, sh2: 90, ua1: 78, fa1: -20 + 8 * Math.sin(t * 4), ua2: 90, fa2: 60, hd: 16 }, { who: "gk", belt: 0, collar: 0 }) + shape("M268 690 C280 660 316 650 340 668 C352 690 346 740 330 802 L262 802 C254 760 256 720 268 690 Z", "#c8553d", true, 3) + stk("M290 676 C284 720 284 760 288 800 M314 670 C312 720 308 760 308 800", "#8f3626", 3);
  s += R(-600, 800, 1840, 500, "#b98a55", 3.4) + '<rect x="-600" y="800" width="1840" height="500" fill="url(#hatch)" opacity=".6"/>';
  var bowl = function (x, inner) { return G(x, 870, 1, E(0, 0, 118, 34, "#8f5a3a", 3.2) + E(0, -2, 100, 24, "#3b2a18", 0) + inner + shape("M-118 0 C-110 90 110 90 118 0 C80 40 -80 40 -118 0 Z", "#b9744a", true, 3.2)); };
  s += bowl(160, E(-20 + 6 * Math.sin(t * 2), -6, 30, 5, "#8a6a3c", 0)) + G(480, 880, 1, shape("M-118 6 C-60 -20 60 -20 118 6 L104 66 C40 48 -40 48 -104 66 Z", "#fbfaf4", true, 3.2)) + blob(480, 876, .72, t);
  s += tag("أفيون", 160, 1000, (u - 1.0) / .35, ORANGE, 34) + tag("عِقي", 480, 1000, (u - .3) / .35, OLIVE, 34) + pbub(320, 890, (u - 1.2) / .35, circle(0, 0, 38, BONE, false, 3) + stk("M-18 -8 H18 M-18 9 H18", ORANGE, 8));
  return s + pbub(420, 400, (u - .5) / .4, bubbleQ());
});
function bubbleQ() { return circle(0, 0, 66, "#f8f2e4", false, 3) + circle(-70, 60, 14, "#f8f2e4", false, 2.6) + T("!؟", 0, 24, 64, ORANGE, 900); }
// 23: مشهد المتابعة (الكارت المحفوظ)
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.4, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4)), hp = K(u, tap - .75, .7) - K(u, tap + .45, .6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, K(u, tap, .4), 6, 170);
  s += likeIcon(130, 890, (u - 1.85) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(K(u, 1.95, .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
