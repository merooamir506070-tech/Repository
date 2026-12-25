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
// ══ رسومات فيديو البرد: جسم من قدام (الست رقم ٢ وزيزو) بلبس أو شفاف، سرير من فوق، رجلين، كفوف ══
var COLD = "#7fb4d8", COLDD = "#4f86b3", HOT = "#e8743c", WARM = "#f0a868", ICE = "#dcecf5";
function dotC(x, y, r, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"/>'; }
function flake(x, y, r, col, rot) { var s = ""; for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3 + (rot || 0), c = Math.cos(a), q = Math.sin(a); s += "M" + f(x - c * r) + " " + f(y - q * r) + " L" + f(x + c * r) + " " + f(y + q * r) + " "; [-1, 1].forEach(function (d) { var bx = x + d * c * r * 0.6, by = y + d * q * r * 0.6; s += "M" + f(bx) + " " + f(by) + " L" + f(bx + Math.cos(a + 0.9) * r * 0.36 * d) + " " + f(by + Math.sin(a + 0.9) * r * 0.36 * d) + " M" + f(bx) + " " + f(by) + " L" + f(bx + Math.cos(a - 0.9) * r * 0.36 * d) + " " + f(by + Math.sin(a - 0.9) * r * 0.36 * d) + " "; }); } return P_(s, col || "#fff", Math.max(1.8, r * 0.16)); }
function snow(t, x, y, w, h, n, col, k) { var s = ""; for (var i = 0; i < n; i++) s += flake(x + wrap(i * 0.618 + 0.13, 0, 1) * w + Math.sin(t + i) * 12, wrap(y + (i / n) * h + t * (24 + 20 * hash(i + 2)), y, y + h), 7 + 7 * hash(i + 3), col, t * 0.5 + i); return op(k == null ? 1 : k, s); }
// موجات حرارة طالعة
function heatW(x, y, t, k, n, col, sp) { if (k <= 0) return ""; var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), X = x + (i - (n - 1) / 2) * (sp || 26), Y = y - p * 46; s += op(k * Math.sin(p * Math.PI), P_("M" + f(X) + " " + f(Y) + " q-9 -10 0 -20 q9 -10 0 -20", col || HOT, 5)); } return s; }
function thermo(x, y, s, k, t, col, txt) { k = clamp(k); var h = 190 * k; return G(x, y, s, R(-19, -220, 38, 230, "#fbf7ec", 3.4, 19) + circle(0, 24, 34, col, true, 3.4) + '<rect x="-9" y="' + f(-4 - h) + '" width="18" height="' + f(h + 14) + '" rx="9" fill="' + col + '"/>' + [0, 1, 2, 3, 4].map(function (i) { return line(8, -190 + i * 40, 18, -190 + i * 40, INK, 2.6); }).join("") + circle(-10, 14, 7, "#fff", false, 0).replace("<circle", '<circle opacity=".6"') + (txt ? T(txt, 0, 98, 36, INK, 900) : "")); }

// ── وش من قدام ── o: mood calm|cold|smile|annoy|tired، lid 0..1، gx
function faceC(w, t, o) {
  var W = w === "W", D = w === "D", s = "", lid = o.lid == null ? (Math.sin(t * 1.7 + (W ? 0 : 2)) > 0.97 ? 1 : 0) : o.lid, m = o.mood || "calm", gx = (o.gx || 0) * 3, sk = o.skin || SKINB, hc = W ? HAIRS : D ? "#8d8a86" : HAIRC;
  s += E(-39, -58, 7, 11, sk, 2.2) + E(39, -58, 7, 11, sk, 2.2);
  s += shape("M-39 -74 C-40 -116 40 -116 39 -74 C40 -46 28 -16 0 -13 C-28 -16 -40 -46 -39 -74 Z", sk, false, 2.6);
  if (m === "cold") s += '<ellipse cx="-22" cy="-42" rx="9" ry="6" fill="#8fbcd8" opacity=".6"/><ellipse cx="22" cy="-42" rx="9" ry="6" fill="#8fbcd8" opacity=".6"/>' + E(0, -46, 5, 4, "#e58d80", 0.1);
  else s += '<ellipse cx="-23" cy="-43" rx="9" ry="6" fill="#ec9a86" opacity=".5"/><ellipse cx="23" cy="-43" rx="9" ry="6" fill="#ec9a86" opacity=".5"/>';
  [-1, 1].forEach(function (d) {
    var x = d * 17, y = -62;
    if (lid > 0.6) s += P_("M" + (x - 9) + " " + y + " q9 8 18 0", INK, 2.8) + (W ? P_("M" + (x + d * 8) + " " + (y + 1) + " l" + d * 4 + " 4", INK, 2) : "");
    else s += '<path d="M' + (x - 10) + ' ' + y + ' q10 ' + f(-12 + lid * 9) + ' 20 0 q-10 9 -20 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(x + gx, y - 0.5, 4.6, "#3d2a20", false, 0) + circle(x + gx + 1.5, y - 2.5, 1.5, "#fff", false, 0) + (W ? P_("M" + (x + d * 9) + " " + (y - 1) + " l" + d * 5 + " -4", INK, 2.2) : "");
    var bi = m === "cold" || m === "tired" ? -5 : m === "annoy" ? 5 : 0;   // طرف الحاجب اللي جوه
    s += P_("M" + (x - d * 10) + " " + (y - 15 + bi) + " Q" + x + " " + (y - 20) + " " + (x + d * 11) + " " + (y - 14 - bi * 0.4), hc, W ? 3 : 4.6);
  });
  s += P_("M1 -58 q6 10 -2 13", INK, 2);
  if (m === "cold") { var j = Math.sin(t * 38) * 1.2; s += '<path d="M-10 ' + f(-31 + j) + ' h20 v7 h-20 Z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + P_("M-4 " + f(-31 + j) + " v7 M3 " + f(-31 + j) + " v7", INK, 1.3); }
  else if (m === "smile") s += P_("M-11 -33 q11 11 22 0", "#a8434f", 3.2);
  else if (m === "annoy" || m === "tired") s += P_("M-9 -28 q9 -7 18 0", "#a8434f", 3);
  else s += P_("M-7 -31 q7 4 14 0", "#a8434f", 3);
  // الشعر
  if (W) s += shape("M-43 -66 C-50 -124 -14 -128 6 -120 C40 -122 48 -96 43 -62 C38 -78 28 -92 12 -98 C-2 -86 -26 -82 -36 -72 C-40 -66 -41 -58 -43 -66 Z", HAIRS, false, 2.2) + P_("M8 -112 C-6 -98 -24 -92 -36 -80 M16 -108 C30 -100 36 -90 39 -78", HAIRS2, 1.8) + circle(-40, -44, 4, "#f4efe0", false, 1.4) + circle(40, -44, 4, "#f4efe0", false, 1.4);
  else if (D) s += shape("M-42 -64 C-48 -92 -40 -108 -28 -112 C-24 -122 -10 -118 -4 -122 C4 -118 18 -124 26 -114 C40 -108 46 -90 42 -64 C38 -72 38 -82 32 -88 C16 -94 -16 -94 -32 -88 C-38 -82 -38 -72 -42 -64 Z", hc, true, 2.2) + '<circle cx="-17" cy="-62" r="14" fill="none" stroke="' + INK + '" stroke-width="2.6"/><circle cx="17" cy="-62" r="14" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + line(-3, -62, 3, -62, INK, 2.6);
  else s += shape("M-42 -64 C-48 -104 -30 -122 -4 -121 C28 -126 48 -106 42 -64 C38 -72 37 -80 34 -86 C22 -84 4 -88 -8 -97 C-16 -88 -28 -86 -35 -82 C-37 -76 -38 -72 -42 -64 Z", hc, false, 2.2) + P_("M-6 -112 C6 -102 20 -98 32 -98", "#54483f", 2);
  return s;
}
// ── جسم كامل. الأصل عند الرقبة، القدم عند y=505 ── o: xray، arms:[[كوع,إيد]شمال,[..]يمين]، heat{core,hand,foot} (0 بارد..1 دافي)، ves (تخن العروق للأطراف)، reach (الدم واصل لحد فين 0..1)، mus، glow، shield، shiver، legs0
var ARM0 = { W: [[78, 104], [84, 196]], M: [[96, 104], [102, 202]] };
function heatC(k) { k = clamp(k); return k < 0.5 ? mix("#74aed6", "#ecd3b4", k * 2) : mix("#ecd3b4", "#ee8a4a", k * 2 - 1); }
function pts(P, n) { var o = []; for (var i = 0; i <= n; i++) o.push(along(P, i / n)); return o; }
function fig(x, y, s, w, t, o) {
  o = o || {}; var W = w === "W", D = w === "D", g = "", K = W ? "W" : "M", sh = W ? 52 : 68, wa = W ? 38 : 50, hp = W ? 54 : 50, hq = o.xray ? (W ? 45 : 46) : hp - 4, aw = W ? 21 : 28, lw = W ? 38 : 40, br = Math.sin(t * 2) * 1.2;
  if (o.shiver) x += Math.sin(t * 42) * 1.8 * o.shiver;
  var A = o.arms || [ARM0[K], ARM0[K]], AL = [[-sh + 4, 26], [-A[0][0][0], A[0][0][1]], [-A[0][1][0], A[0][1][1]]], AR = [[sh - 4, 26], A[1][0], A[1][1]];
  var LGL = [[-26, 205], [-27, 345], [-26, 478]], LGR = [[26, 205], [27, 345], [26, 478]];
  var tor = "M-13 -8 C-16 6 " + (-sh + 14) + " 6 " + (-sh) + " 20 C" + (-sh - 2) + " 50 " + (-wa - 4) + " 80 " + (-wa) + " 116 C" + (-wa - 2) + " 150 " + (-hp) + " 170 " + (-hq) + " 216 L" + hq + " 216 C" + hp + " 170 " + (wa + 2) + " 150 " + wa + " 116 C" + (wa + 4) + " 80 " + (sh + 2) + " 50 " + sh + " 20 C" + (sh - 14) + " 6 16 6 13 -8 Z";
  var hairB = W ? '<path d="M-42 -86 C-56 -30 -58 30 -50 82 C-30 92 30 92 50 82 C58 30 56 -30 42 -86 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.4"/>' + P_("M-46 -10 C-48 30 -46 56 -42 78 M46 -10 C48 30 46 56 42 78", HAIRS2, 2) : "";
  var foot = function (d, col) { return shape("M" + d * 14 + " 470 C" + d * 10 + " 500 " + d * 12 + " 514 " + d * 30 + " 513 C" + d * 52 + " 514 " + d * 48 + " 500 " + d * 38 + " 470 Z", col, false, 2.4) + P_("M" + d * 22 + " 506 v6 M" + d * 29 + " 506 v7 M" + d * 36 + " 505 v7", INK, 1.4); };
  var stroke = function (P, c, wd) { return P_(poly(P), c, wd); };
  if (o.xray) {
    var H = o.heat || { core: 0.8, hand: 0.6, foot: 0.6 }, cC = heatC(H.core);
    g += op(0.45, hairB);
    // حدود الجسم مرة واحدة وبعدين الألوان
    [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 5) + dotC(P[2][0], P[2][1] + 8, aw * 0.62 + 2.5, INK); });
    [LGL, LGR].forEach(function (P) { g += stroke(P, INK, lw + 5); });
    g += foot(-1, heatC(H.foot)) + foot(1, heatC(H.foot)) + '<path d="' + tor + '" fill="' + cC + '" stroke="' + INK + '" stroke-width="5"/>';
    [[AL, H.hand, aw], [AR, H.hand, aw], [LGL, H.foot, lw], [LGR, H.foot, lw]].forEach(function (q) { var P = pts(q[0], 14); for (var i = 0; i < 14; i++) g += stroke([P[i], P[i + 1]], heatC(lerp(H.core, q[1], clamp((i - 1) / 10))), q[2]); });
    g += [AL, AR].map(function (P, i) { var d = i ? 1 : -1; return dotC(P[2][0], P[2][1] + 8, aw * 0.62, heatC(H.hand)) + P_("M" + f(P[2][0] - 5) + " " + f(P[2][1] + 12) + " v9 M" + f(P[2][0] + 1) + " " + f(P[2][1] + 12) + " v11 M" + f(P[2][0] + 6) + " " + f(P[2][1] + 12) + " v8", INK, 1.3); }).join("");
    g += '<path d="' + tor + '" fill="' + cC + '"/>';
    if (o.glow) g += '<ellipse cx="0" cy="90" rx="' + f(100 + 6 * Math.sin(t * 4)) + '" ry="' + f(130 + 6 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
    // عضلات
    if (o.mus) {
      var mc = mix("#d98a78", "#e8542c", 0.5 + 0.5 * Math.sin(t * 4)), mk = o.mus, M_ = function (d) { return shape(d, mc, true, 1.8); }, q = "";
      [-1, 1].forEach(function (d) {
        q += '<g transform="scale(' + d + ' 1)">' + M_("M3 34 C20 26 " + (sh - 10) + " 26 " + (sh - 8) + " 44 C" + (sh - 12) + " 68 16 74 3 66 Z") + M_("M3 76 h16 v18 h-16 Z M3 98 h16 v18 h-16 Z M3 120 h15 v18 h-15 Z") + M_("M" + (sh - 14) + " 16 C" + (sh + 6) + " 14 " + (sh + 14) + " 34 " + (sh + 6) + " 52 C" + (sh - 4) + " 44 " + (sh - 10) + " 30 " + (sh - 14) + " 16 Z") + M_("M14 214 C10 260 14 310 24 336 C36 330 44 270 42 212 Z") + M_("M16 356 C10 390 18 430 26 446 C36 430 42 390 36 356 Z") + '</g>';
      });
      [AL, AR].forEach(function (P) { [0, 1].forEach(function (i) { var a = P[i], b = P[i + 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, L_ = Math.hypot(b[0] - a[0], b[1] - a[1]); q += '<g transform="translate(' + f((a[0] + b[0]) / 2) + ' ' + f((a[1] + b[1]) / 2 + (i ? -4 : 6)) + ') rotate(' + f(an) + ')">' + E(0, 0, L_ * 0.33, aw * 0.34, mc, 1.8) + '</g>'; }); });
      g += op(mk, q);
    }
    // رئتين وقلب وكبد خفاف
    if (!o.mus) g += op(0.85, shape("M-8 28 C-30 26 -36 60 -32 90 C-24 96 -10 92 -8 82 Z", "#efc3b6", false, 1.8) + shape("M10 28 C32 26 38 60 34 90 C26 96 14 92 12 82 Z", "#efc3b6", false, 1.8) + shape("M-34 104 C-20 96 18 98 20 108 C10 122 -28 128 -34 104 Z", "#a85a4a", false, 1.8) + P_("M-18 146 q9 -10 18 0 q9 10 18 0 M-20 164 q10 -10 20 0 q10 10 20 0 M-16 182 q8 -10 16 0 q8 10 16 0", "#d48f86", 7));
    // العروق
    if (o.ves !== 0) {
      var v = o.ves == null ? 6 : o.ves, rc = o.reach == null ? 1 : o.reach, vk = o.vk == null ? 1 : o.vk, q2 = "";
      var VP = [[[6, 60], [-20, 24]].concat(AL), [[6, 60], [30, 24]].concat(AR), [[6, 60], [0, 120], [0, 180]].concat(LGL.map(function (p) { return [p[0], p[1] + 8]; })), [[6, 60], [0, 120], [0, 180]].concat(LGR.map(function (p) { return [p[0], p[1] + 8]; }))];
      VP.forEach(function (P) { q2 += P_(smooth(P), "#7a2a26", v + 3) + P_(smooth(P), "#cf4a40", v); });
      VP.forEach(function (P, j) { for (var i = 0; i < 8; i++) { var p = wrap(t * 0.32 * (o.fs || 1) + i / 8, 0, 1), lim = 0.34 + 0.66 * rc, z; if (rc < 1) p = p * lim; z = along(P, p); q2 += circle(z[0], z[1], Math.max(3.2, v * 0.75), "#ffb39e", false, 1.6); } });
      q2 += P_("M4 50 C2 20 0 0 0 -40", "#7a2a26", 9) + P_("M4 50 C2 20 0 0 0 -40", "#cf4a40", 6);
      g += op(vk, q2);
    }
    var hb = 1 + 0.12 * Math.pow(Math.abs(Math.sin(t * 3.4)), 4); if (!o.mus) g += heart(6, 62, 0.72 * hb, "#d8362e");
    // الراس
    g += R(-13, -26, 26, 30, cC, 0) + line(-13, -20, -13, 0, INK, 2.4) + line(13, -20, 13, 0, INK, 2.4) + faceC(w, t, Object.assign({ skin: mix(cC, SKINB, 0.6) }, o.face || {}));
    if (o.brain) g += G(0, -92, 1, op(0.96, shape("M-32 6 C-40 -10 -28 -26 -14 -24 C-6 -32 8 -32 14 -24 C30 -26 40 -8 31 6 C22 16 -22 16 -32 6 Z", BRAIN, false, 2.4) + P_("M0 -26 V12 M-22 -12 q8 -6 12 2 q4 8 -6 8 M22 -12 q-8 -6 -12 2 q-4 8 6 8", BRAIND, 2.4)));
    if (o.shield) { var sk_ = o.shield, r1 = 1 + 0.04 * Math.sin(t * 5); g += op(sk_, '<ellipse cx="0" cy="66" rx="' + f(62 * r1) + '" ry="' + f(66 * r1) + '" fill="#ffd98a" opacity=".28"/><ellipse cx="0" cy="66" rx="' + f(62 * r1) + '" ry="' + f(66 * r1) + '" fill="none" stroke="#e2a32c" stroke-width="6"/><ellipse cx="0" cy="-92" rx="' + f(52 * r1) + '" ry="' + f(38 * r1) + '" fill="none" stroke="#e2a32c" stroke-width="6"/>'); }
  } else {
    var top = W ? BLOUSE : D ? COAT : SHIRT, tr = W ? TROUS : D ? SCRUBD : PANTS, sl = W ? BLOUSED : D ? "#dcd8cc" : "#41678a";
    g += hairB;
    if (o.legs0 !== 1) { g += foot(-1, o.footC || (W || o.bare ? SKINB : "#1e1e22")) + foot(1, o.footC || (W || o.bare ? SKINB : "#1e1e22")); [LGL, LGR].forEach(function (P, i) { var e = i ? 1 : -1, fl = W ? 32 : 24; g += shape("M" + e * 2 + " 200 L" + e * (hp - 2) + " 200 L" + e * (28 + fl) + " 482 L" + e * 4 + " 482 Z", tr, true, 2.6); }); }
    g += R(-13, -26, 26, 36, o.skin || SKINB, 2.2);
    if (!o.armF) [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 7) + stroke(P, top, aw + 2) + circle(P[2][0], P[2][1] + 10, aw * 0.56, o.hand || SKINB, false, 2.4); });
    g += '<g transform="translate(0 ' + f(br * 0.4) + ')">' + shape(tor, top, true, 2.8);
    if (W) g += P_("M-14 2 L0 26 L14 2", INK, 2.2) + P_("M-46 196 Q0 208 46 196", INK, 2);
    else if (D) g += shape("M-14 2 L0 60 L14 2 Z", SCRUB, false, 2) + P_("M0 60 V214", INK, 2.2) + P_("M-22 10 C-26 50 -20 70 -8 78 M22 10 C26 44 24 60 20 74", "#444", 4) + circle(-6, 82, 8, "#999", false, 2) + R(24, 108, 24, 26, "none", 2, 3);
    else g += shape("M-18 -2 L-4 18 L-20 26 Z M18 -2 L4 18 L20 26 Z", "#41678a", false, 2) + P_("M0 20 V198", INK, 1.8) + [44, 78, 112, 146].map(function (q) { return circle(5, q, 2, INK, false, 0); }).join("") + R(-47, 200, 94, 14, "#1e1e22", 1.6, 2) + R(-9, 199, 18, 16, "#c9b27a", 1.6, 2);
    g += '</g>';
    if (o.armF) [AL, AR].forEach(function (P) { g += stroke(P, INK, aw + 7) + stroke(P, top, aw + 2) + circle(P[2][0], P[2][1], aw * 0.6, o.hand || SKINB, false, 2.4); });
    g += faceC(w, t, Object.assign({ skin: o.skin }, o.face || {}));
  }
  return G(x, y, s, g);
}
var HUG = [[[74, 104], [-22, 92]], [[74, 112], [-22, 124]]];

// ── عرق دم من جوه (قطاع بالطول): k تخن المجرى 0.25..1 ──
function vessel(x, y, w, h, k, t, o) {
  o = o || {}; var H = h * k, wl = o.wall || 26, s = R(x - w / 2, y - H / 2 - wl, w, H + 2 * wl, "#e0897c", 0, 0) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - H / 2 - wl) + '" width="' + w + '" height="' + f(H + 2 * wl) + '" fill="url(#hatch)"/>' + R(x - w / 2, y - H / 2, w, H, "#a8332c", 0) + line(x - w / 2, y - H / 2 - wl, x + w / 2, y - H / 2 - wl, INK, 3.4) + line(x - w / 2, y + H / 2 + wl, x + w / 2, y + H / 2 + wl, INK, 3.4) + line(x - w / 2, y - H / 2, x + w / 2, y - H / 2, INK, 2.6) + line(x - w / 2, y + H / 2, x + w / 2, y + H / 2, INK, 2.6);
  var n = o.n || 12, r = Math.min(h * 0.13, H * 0.42);
  for (var i = 0; i < n; i++) { var px = x - w / 2 - 40 + wrap(i / n * (w + 80) + t * (o.sp || 120) * 1, 0, w + 80), py = y + (wrap(i * 0.618, 0, 1) - 0.5) * Math.max(0, H - 2 * r) + Math.sin(t * 2 + i) * 3; if (o.horm && i % 3 === 0) s += circle(px, py, r * 0.62, OLIVE, false, 2.4) + circle(px + r * 0.6, py - r * 0.5, r * 0.36, "#a9bd6a", false, 2) + circle(px - r * 0.6, py - r * 0.4, r * 0.3, "#a9bd6a", false, 2); else s += G(px, py, 1, E(0, 0, r, r * 0.74, "#e0503f", 2.4) + E(0, 0, r * 0.5, r * 0.32, "#b83a2e", 0.1), 20 * Math.sin(t + i)); }
  return s;
}
function inset(x, y, r, k, inner, col) { k = pop(k); if (k <= 0) return ""; var d = "M" + (-r) + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + (-r) + " 0 Z"; return G(x, y, k, circle(6, 7, r, INK, false, 0) + circle(0, 0, r, "#f8f2e4", false, 3) + clipD(d, inner) + '<circle r="' + r + '" fill="none" stroke="' + (col || INK) + '" stroke-width="6"/>'); }

// ── أوضة وسرير من فوق. الست يمين (BW) والراجل شمال (BM) ──
var BW = 452, BMX = 188, BNY = 400, BSC = 0.98;
function roomBed(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 2300, NW, 0); for (var i = 0; i < 14; i++) s += line(-560 + i * 130, -600, -560 + i * 130, 1400, "#fff", 2, ' opacity=".05"');
  s += windowN(210, 28, 220, 150, t) + (o.clock ? wallClock(80, 110, 52, t, 0.6) : "");
  s += R(-600, 960, 1840, 700, NF, 0) + '<rect x="-600" y="960" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>';
  s += shape("M28 420 V292 C28 246 120 232 320 232 C520 232 612 246 612 292 V420 Z", "#8c6a4a", true, 3.4) + shape("M52 420 V306 C52 270 130 256 320 256 C510 256 588 270 588 306 V420 Z", "#a07a54", false, 2.4);
  s += R(34, 372, 572, 640, "#e9e4d6", 3.2, 24) + P_("M320 470 V990", "#d3cbb6", 3);
  [BMX, BW].forEach(function (x) { s += shape("M" + (x - 112) + " 424 C" + (x - 126) + " 380 " + (x - 122) + " 306 " + (x - 104) + " 292 C" + (x - 60) + " 278 " + (x + 60) + " 278 " + (x + 104) + " 292 C" + (x + 122) + " 306 " + (x + 126) + " 380 " + (x + 112) + " 424 C" + (x + 50) + " 438 " + (x - 50) + " 438 " + (x - 112) + " 424 Z", "#f7f2e6", true, 3) + P_("M" + (x - 96) + " 316 q14 26 6 56 M" + (x + 96) + " 316 q-14 26 -6 56", "#d3c9b0", 3); });
  return s;
}
function bedEnd() { return R(20, 984, 600, 200, "#8c6a4a", 3.4, 14) + '<rect x="20" y="984" width="600" height="200" fill="url(#hatch)"/>' + R(38, 1000, 564, 120, "#a07a54", 2.4, 8); }
// بطانية على جسم: x الوسط، top فين طرفها، w العرض، col، frost 0..1 (التلج زاحف من تحت لفوق)
function quilt(x, top, w, col, col2, t, o) {
  o = o || {}; var b = Math.sin(t * 1.6) * 3, bt = o.bot || 992, d = "M" + f(x - w / 2) + " " + f(top + 14 + b) + " C" + f(x - w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 2) + " " + f(top + 14 + b) + " C" + f(x + w / 2 + 14) + " " + f(top + 200) + " " + f(x + w / 2 - 4) + " " + f(bt - 160) + " " + f(x + w / 2 + 8) + " " + bt + " H" + f(x - w / 2 - 8) + " C" + f(x - w / 2 + 6) + " " + f(bt - 160) + " " + f(x - w / 2 - 12) + " " + f(top + 200) + " " + f(x - w / 2) + " " + f(top + 14 + b) + " Z", q = "";
  for (var yy = top + 110; yy < bt; yy += 92) q += P_("M" + f(x - w / 2 - 10) + " " + yy + " Q" + x + " " + f(yy + 16) + " " + f(x + w / 2 + 10) + " " + yy, col2, 2.6); for (var i = 1; i < 3; i++) q += P_("M" + f(x - w / 2 + w * i / 3) + " " + f(top + 60) + " Q" + f(x - w / 2 + w * i / 3 + 8) + " " + f((top + bt) / 2) + " " + f(x - w / 2 + w * i / 3) + " " + bt, col2, 2.6);
  if (o.frost > 0) { var fy = lerp(bt, top + 40, o.frost), e = "M" + f(x - w) + " 1100 V" + f(fy); for (i = 0; i <= 10; i++) e += " L" + f(x - w / 2 - 20 + i * (w + 40) / 10) + " " + f(fy + (i % 2 ? 26 : -22) + 5 * Math.sin(t * 2 + i)); e += " L" + f(x + w) + " 1100 Z"; q += '<path d="' + e + '" fill="#d5e8f3" opacity=".88"/>'; for (i = 0; i < 12; i++) { var py = fy + 46 + i * 40; if (py < bt - 14) q += flake(x - w / 2 + 20 + wrap(i * 0.618 + 0.2, 0, 1) * (w - 40), py, 12 + 8 * hash(i + 6), "#6f9fc2", i); } }
  return shape(d, col, true, 3.2) + clipD(d, q) + P_("M" + f(x - w / 2) + " " + f(top + 14 + b) + " C" + f(x - w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 4) + " " + f(top - 12 - b) + " " + f(x + w / 2) + " " + f(top + 14 + b), o.edge || "#f2dfc6", 15) + P_(d, INK, 3);
}
function breath(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * 0.7 * Math.sin(p * Math.PI), circle(x + 10 + p * 44, y - p * 30, 9 + p * 12, "#eaf3f8", false, 1.6)); } return s; }

// ── رجلين طالعة من تحت البطانية (باطن القدم) ── k دفا 0..1، sock 0..1
function sole(x, y, s, d, t, o) {
  var c = mix("#8dbbd9", "#f2bf9c", o.k), g = "", toes = [[-34, -118, 22], [-6, -130, 15], [17, -124, 13.5], [36, -110, 12], [51, -92, 10.5]];
  toes.forEach(function (q) { g += E(q[0], q[1], q[2], q[2] * 1.2, c, 3); });
  g += shape("M-52 -84 C-50 -112 40 -116 56 -78 C62 -40 40 -10 40 40 C42 92 20 108 -4 108 C-34 108 -46 84 -42 44 C-40 6 -56 -40 -52 -84 Z", c, true, 3.2) + E(-14, -62, 30, 22, mix("#a6cce3", "#f7d2b6", o.k), 0.1) + E(-2, 70, 27, 25, mix("#a6cce3", "#f7d2b6", o.k), 0.1);
  if (o.ves != null) g += P_("M0 100 C-4 40 0 0 -10 -50 M-4 10 C14 -10 24 -40 26 -70 M-8 -20 C-24 -40 -30 -60 -32 -84", "#8f2f2a", o.ves + 3) + P_("M0 100 C-4 40 0 0 -10 -50 M-4 10 C14 -10 24 -40 26 -70 M-8 -20 C-24 -40 -30 -60 -32 -84", "#d0463c", o.ves);
  if (o.sock > 0) { var top = lerp(-170, 150, o.sock), sd = "M-64 -96 C-76 -182 34 -176 72 -96 C78 -40 54 -8 54 44 V150 H-56 V44 C-54 6 -68 -40 -64 -96 Z", st = ""; for (var i = 0; i < 6; i++) st += R(-90, -146 + i * 56, 200, 22, "#f4e3c4", 0); g += clipD("M-120 -200 H120 V" + f(top) + " H-120 Z", shape(sd, "#c4532c", false, 3.4) + clipD(sd, st + '<rect x="-90" y="-180" width="200" height="340" fill="url(#hatch)"/>') + P_(sd, INK, 3.4)) + (o.sock < 1 ? R(-64, top - 12, 128, 26, "#a8431f", 3, 12) : ""); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * d) + ' ' + f(s) + ')">' + g + '</g>';
}
// ── كف مفتوح ──
function palm(x, y, s, d, col, cuff) {
  var P = [[[-30, -60], [-46, -150], 27], [[-6, -70], [-10, -178], 28], [[20, -68], [26, -166], 27], [[42, -54], [58, -130], 23]], g = "";
  g += R(-38, 60, 76, 90, cuff, 3.4, 8) + '<rect x="-38" y="60" width="76" height="90" fill="url(#hatch)"/>';
  P.concat([[[-34, 10], [-88, -48], 28]]).forEach(function (q) { g += P_(poly([q[0], q[1]]), INK, q[2] + 6); }); g += '<path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="6"/>';
  P.concat([[[-34, 10], [-88, -48], 28]]).forEach(function (q) { g += P_(poly([q[0], q[1]]), col, q[2]); }); g += '<path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="' + col + '"/><path d="M-48 -64 C-30 -84 40 -80 54 -56 C60 -10 46 40 34 74 H-34 C-46 40 -52 -10 -48 -64 Z" fill="url(#hatch)" opacity=".6"/>' + P_("M-42 -22 C-10 -34 20 -30 48 -36 M-40 -4 C-10 -8 20 6 32 30 M-22 -10 C-4 14 -8 44 -14 64", INK, 2.4, ' opacity=".6"');
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * d) + ' ' + f(s) + ')">' + g + '</g>';
}
// ── دفاية كهربا ── on 0..1
function heater(x, y, s, t, on) { var g = on > 0 ? '<circle cy="-10" r="' + f(150 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(on) + '"/>' : ""; g += R(-92, -88, 184, 160, "#d8d2c2", 3.4, 14) + R(-78, -74, 156, 118, "#4a423c", 2.6, 6); for (var i = 0; i < 3; i++) g += R(-70, -62 + i * 36, 140, 16, mix("#8a7a70", "#ff7a2c", on * (0.8 + 0.2 * Math.sin(t * 7 + i))), 2.2, 8); for (i = 0; i < 9; i++) g += line(-70 + i * 17.5, -74, -70 + i * 17.5, 44, "#cfc8b6", 2); g += circle(66, 58, 7, on > 0.3 ? "#ff7a2c" : GREY, false, 2) + R(-76, 72, 30, 14, INK, 1, 3) + R(46, 72, 30, 14, INK, 1, 3); return G(x, y, s, g); }
function hbar(x, y, w, k, col, txt, t) { return T(txt, x + w / 2, y - 14, 30, INK, 900) + R(x, y, w, 40, "#f8f2e4", 3, 20) + '<rect x="' + f(x + w - 4 - (w - 8) * clamp(k)) + '" y="' + (y + 4) + '" width="' + f((w - 8) * clamp(k)) + '" height="32" rx="16" fill="' + col + '"/>'; }
// ══ رسومات فيديو حزن الأم والجنين: قطاع الأم الحامل، المشيمة والحارس، الجنين، السونار، الكنبة ══
var FETS = "#f0bfa0", FETSD = "#dba07e", WOMB = "#cfe6ee", WOMBW = "#c9727a", PLACC = "#a8434f", CORT = "#ee8a2c", DEAD = "#a9a59b", GUARD = "#7f9a4e", GUARDD = "#5f7838";
function cort(x, y, r, col) { return circle(x, y, r, col || CORT, false, 2.2) + dotC(x - r * 0.3, y - r * 0.3, r * 0.28, "#fff6e0"); }
function tear(x, y, s) { return G(x, y, s, shape("M0 -12 C5 -3 8 1 8 5 A8 8 0 0 1 -8 5 C-8 1 -5 -3 0 -12 Z", "#8fc4e4", false, 1.8)); }
// ── الجنين: الراس عند (0,0) ووشه يمين، ملفوف. o: arm (0..1 مدى حركة الدراع)، sp سرعتها، mood sad|smile|calm، us (رمادي سونار)
function fetN(t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.6) * 2, a = o.arm == null ? 0.25 : o.arm, sp = o.sp || 4, w1 = Math.sin(t * sp) * a, w2 = Math.sin(t * sp * 0.9 + 1.4) * a;
  var limbF = function (P, w, c) { return P_(poly(P), INK, w + 5) + P_(poly(P), c, w); };
  var arm = function (sx, sy, w, c) { var a1 = lerp(60, 0, clamp(a)) + w * 42, a2 = a1 - lerp(95, 14, clamp(a)) + w * 12, e = [sx + Math.cos(a1 / 57.3) * 48, sy + Math.sin(a1 / 57.3) * 48], h = [e[0] + Math.cos(a2 / 57.3) * 42, e[1] + Math.sin(a2 / 57.3) * 42]; return limbF([[sx, sy], e, h], 21, c) + circle(h[0], h[1], 13, c, false, 2.4); };
  g += limbF([[0, 200], [84, 142], [66, 222]], 32, FETSD) + E(76, 232, 22, 12, FETSD, 2.4);
  g += arm(16, 84, w2, FETSD);
  g += shape("M-40 40 C-104 78 -110 206 -34 234 C24 250 66 214 54 158 C48 126 44 90 34 54 Z", FETS, true, 2.8) + P_("M-60 84 C-88 130 -84 184 -46 216", FETSD, 3, ' stroke-dasharray="6 7"');
  g += limbF([[-8, 206], [92, 160], [62, 238]], 34, FETS) + E(74, 250, 24, 13, FETS, 2.4);
  g += G(0, b * 0.5, 1, circle(0, 0, 66, FETS, false, 2.8) + shape("M62 10 q14 8 1 16", FETS, false, 2.2) + E(-12, 8, 10, 14, FETSD, 2) + P_("M-6 -62 q12 -14 22 -2 M4 -64 q14 -6 20 6", "#7a5236", 3.4)
    + P_("M30 2 q9 8 19 0", INK, 3) + '<ellipse cx="34" cy="24" rx="11" ry="7" fill="#ec8f7c" opacity=".55"/>' + (o.mood === "smile" ? P_("M38 34 q9 9 18 -2", "#a8434f", 3.2) : o.mood === "sad" ? P_("M40 40 q8 -7 15 -1", "#a8434f", 3) : P_("M42 37 q7 3 13 -1", "#a8434f", 3)));
  g += arm(6, 96, w1, FETS);
  if (o.us) [[FETS, "#c3c7c6"], [FETSD, "#8f9695"], ["#ec8f7c", "#b0b5b4"], ["#7a5236", "#8f9695"], ["#a8434f", "#4a5050"]].forEach(function (q) { g = g.split(q[0]).join(q[1]); });
  return g;
}
var NAVEL = [44, 150];
// ── الجنين جوه الكيس (لقطة كبيرة) ──
function wombBig(t, o) {
  var s = R(-600, -600, 1840, 2300, "#e9a9a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>', w = Math.sin(t * 1.2) * 6;
  s += E(320, 560, 296 + w, 392 - w, WOMBW, 3.4) + E(320, 560, 268 + w, 362 - w, WOMB, 3);
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.08 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI) * 0.8, circle(130 + hash(i + 9) * 380, 850 - p * 560, 5 + 7 * hash(i + 4), "#eef8fb", false, 1.6)); }
  var X = 290, Y = 430 + Math.sin(t * 1.1) * 8, S = 1.3; s += tube([[X + NAVEL[0] * S, Y + NAVEL[1] * S], [450, 640], [500, 720], [430, 800], [470, 890], [520, 930]], 20, "#c9a7c4");
  return s + G(X, Y, S, fetN(t, o), 4 * Math.sin(t * 0.9));
}
// ── قطاع جانبي للأم الحامل (وشها يمين) ── o: sig 0..1 إشارة المخ للغدة، gl توهج الغدة، cor (نقط الكورتيزول في الدم 0..1)، reach (لحد فين 0..1)، beat سرعة القلب، gb توهج المخ، gp توهج المشيمة، food، calm
var SG = { brain: [262, 128], adr: [232, 506], heart: [292, 398], plac: [300, 604] };
var SIGP = [[250, 176], [232, 260], [204, 350], [200, 430], [230, 500]];
var ART = [[292, 398], [252, 420], [238, 470], [242, 560], [262, 610], [296, 606]];
function momS(t, o) {
  o = o || {}; var s = "", br = Math.sin(t * (o.breath || 1.8)) * 3, i;
  var BODY = "M296 282 C302 312 352 336 378 396 C394 440 376 462 368 484 C480 500 556 586 546 690 C536 790 456 836 410 856 L404 990 L172 990 C164 900 124 836 142 748 C172 640 184 606 166 530 C140 440 148 356 184 318 C208 298 238 296 238 270 Z";
  // شعر ورا
  s += shape("M258 74 C186 62 156 120 160 190 C164 260 140 330 156 408 C176 416 200 410 214 398 C222 330 226 280 246 220 Z", HAIRS, false, 3) + P_("M182 150 C176 230 164 310 172 390 M200 150 C196 240 186 310 192 392", HAIRS2, 2.4);
  s += '<path d="' + BODY + '" fill="#f3cdb4" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/><path d="' + BODY + '" fill="url(#hatch)" opacity=".5"/>' + line(160, 990, 420, 990, "#f3cdb4", 6) + line(160, 990, 420, 990, INK, 2.4, ' stroke-dasharray="11 9"');
  // العمود الفقري
  var SP = [[206, 306], [186, 400], [196, 520], [196, 640], [178, 740], [184, 850]]; for (i = 0; i < 12; i++) { var q = along(SP, i / 11.5); s += G(q[0], q[1], 1, R(-14, -16, 28, 28, BONE, 2, 6) + R(-30, -7, 17, 12, BONE, 1.6, 4)); }
  // رئة وحجاب حاجز ومعدة خفيفة
  s += shape("M250 " + f(330 - br) + " C300 318 346 352 350 " + f(428 + br) + " C318 446 270 446 238 " + f(436 + br) + " C228 400 232 350 250 " + f(330 - br) + " Z", "#efb9ac", true, 2.4) + P_("M222 " + f(450 + br) + " Q300 " + f(434 + br) + " 368 " + f(462 + br), "#b8605a", 5);
  // الكلى والغدتين
  s += shape("M258 520 C280 516 286 560 266 584 C250 580 252 560 256 550 C250 540 250 524 258 520 Z", "#8d3f38", false, 2.2) + shape("M224 522 C250 516 262 558 242 592 C216 596 216 566 224 556 C216 546 212 528 224 522 Z", "#b8564a", true, 2.6);
  if (o.gl) s += '<circle cx="240" cy="506" r="' + f(56 + 6 * Math.sin(t * 8)) + '" fill="url(#glowO)" opacity="' + f(o.gl) + '"/>';
  s += shape("M250 520 C254 500 268 498 276 516 Z", "#d9a43a", false, 2) + shape("M214 526 C218 498 242 494 250 520 C238 514 226 516 214 526 Z", "#e8b93c", false, 2.6);
  // الرحم والجنين
  s += G(398, 672, 1, E(0, 0, 138, 160, WOMBW, 3) + E(0, 0, 122, 144, WOMB, 2.6), -12);
  if (o.gp) s += '<circle cx="306" cy="606" r="' + f(80 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(o.gp) + '"/>';
  s += shape("M284 690 C264 640 282 568 336 538 C344 552 334 566 326 582 C312 610 306 650 304 684 C300 696 290 698 284 690 Z", PLACC, true, 2.8);
  s += tube([[314, 612], [350, 590], [372, 620], [388, 660]], 11, "#c9a7c4");
  s += G(414, 756, 0.76, fetN(t, { arm: o.arm == null ? 0.2 : o.arm, mood: o.fmood }), 194);
  if (o.food) for (i = 0; i < 6; i++) { var fp = along([[304, 612], [350, 590], [372, 620], [388, 660]], wrap(t * 0.5 + i / 6, 0, 1)); s += op(o.food, circle(fp[0], fp[1], 6, "#a9c25a", false, 1.8)); }
  // القلب والعروق
  s += P_(smooth(ART), "#7a2a26", 14) + P_(smooth(ART), "#cf4a40", 10) + P_("M294 380 C284 340 270 310 266 250", "#7a2a26", 10) + P_("M294 380 C284 340 270 310 266 250", "#cf4a40", 6.5);
  var hb = 1 + 0.14 * Math.pow(Math.abs(Math.sin(t * (o.beat || 2.6))), 4); s += heart(298, 392, 1.35 * hb, "#d8362e");
  for (i = 0; i < 7; i++) { var bp = along(ART, wrap(t * 0.3 + i / 7, 0, 1)); s += dotC(bp[0], bp[1], 3.4, "#ffb39e"); }
  if (o.cor) for (i = 0; i < 9; i++) { var p = wrap(t * 0.24 + i / 9, 0, 1), A2 = [[238, 508], [240, 560], [262, 610], [296, 606]], z = along(o.cor2 ? ART : A2, p * (o.reach == null ? 1 : o.reach)); s += op(o.cor, cort(z[0] + Math.sin(i * 3) * 4, z[1], 7.5)); }
  // الراس
  s += '<g transform="translate(258 168) scale(.38)">';
  s += '<path d="M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L98 330" fill="#f3cdb4" stroke="' + INK + '" stroke-width="8.5" stroke-linejoin="round"/>';
  s += shape("M-238 60 C-260 -120 -170 -244 -10 -246 C120 -250 200 -190 220 -110 C160 -168 90 -196 20 -192 C-90 -186 -160 -120 -170 60 C-180 120 -230 110 -238 60 Z", HAIRS, false, 7);
  if (o.gb) s += '<circle cx="20" cy="-50" r="' + f(230 + 14 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(o.gb) + '"/>';
  s += shape("M-128 80 C-186 40 -176 -110 -104 -152 C-32 -196 90 -186 142 -120 C172 -84 172 -34 160 -8 C146 14 120 20 100 26 C60 60 0 62 -30 70 C-70 88 -106 96 -128 80 Z", BRAIN, false, 7) + P_("M-130 -50 C-100 -70 -110 -100 -80 -112 M-90 0 C-60 -30 -80 -60 -40 -76 M-40 -130 C-10 -146 20 -130 40 -150 M20 -60 C40 -90 80 -70 100 -100 M-20 30 C0 0 40 20 60 -10 M100 -40 C120 -20 140 -40 150 -60", BRAIND, 9);
  s += P_(o.calm ? "M168 8 q18 16 38 0" : "M168 4 q18 16 38 2", INK, 8) + P_(o.calm ? "M160 -30 q22 -14 46 -4" : "M158 -22 q20 -22 46 -26", HAIRS, 9) + P_(o.calm ? "M190 150 q16 2 26 -14" : "M196 162 q8 -16 24 -14", "#a8434f", 9) + '</g>';
  if (!o.calm) { var tp = wrap(t * 0.7, 0, 1); s += op(1 - tp * tp, tear(332, 186 + tp * 34, 1.1)); }
  // الإشارة
  if (o.sig > 0) { var n = 30, P = []; for (i = 0; i <= n * clamp(o.sig); i++) P.push(along(SIGP, i / n)); if (P.length > 1) s += P_(smooth(P), "#fff2b8", 15, ' opacity=".9"') + P_(smooth(P), "#e2a020", 7, ' stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 60) + '"'); var e = along(SIGP, clamp(o.sig) * 0.999); s += star(e[0], e[1], 15 + 3 * Math.sin(t * 12), "#ffd84a", t * 60); }
  return s;
}
// ── المشيمة لقطة كبيرة: فوق دم الأم، النص الجدار والباب، تحت ناحية الجنين ──
function placBig(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 1130, "#d9756a", 0) + '<rect x="-600" y="-600" width="1840" height="1130" fill="url(#hatch)" opacity=".5"/>' + R(-600, 520, 1840, 1300, "#d6e8ee", 0), i, op1 = o.open || 0;
  for (i = 0; i < 9; i++) s += G(wrap(hash(i) * 760 + t * 34, -40, 700), 130 + hash(i + 5) * 260, 1, E(0, 0, 32, 23, "#c03f38", 2.4) + E(0, 0, 15, 9, "#9c2f2a", 0.1), 24 * Math.sin(t + i));
  // الجدار بتاع المشيمة
  var W1 = "M-60 470", W2 = ""; for (i = 0; i < 6; i++) W1 += " q" + 27 + " -46 " + 54 + " 0"; W1 += " L264 640"; W1 += " Q100 662 -60 640 Z"; for (i = 0, W2 = "M376 470"; i < 6; i++) W2 += " q27 -46 54 0"; W2 += " L700 640 Q540 662 376 640 Z";
  s += shape(W1, PLACC, true, 3.4) + shape(W2, PLACC, true, 3.4); for (i = 0; i < 4; i++) s += circle(20 + i * 62, 560 + (i % 2) * 24, 15, "#c9727a", false, 2) + circle(420 + i * 60, 582 - (i % 2) * 24, 15, "#c9727a", false, 2);
  // الباب
  s += R(248, 440, 24, 212, WOOD3, 3, 4) + R(368, 440, 24, 212, WOOD3, 3, 4) + R(238, 422, 164, 26, WOOD3, 3, 6);
  s += R(272, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2) + R(320 + 48 * op1, 448, 48 * (1 - op1), 192, DOORC, 2.6, 2);
  return s;
}
// الحارس (الإنزيم)
function guard(x, y, s, t, o) {
  o = o || {}; var h = o.h || [[-78, -20], [78, -20]], b = Math.sin(t * 3) * 3, g = E(-22, 72, 20, 10, GUARDD, 2.4) + E(22, 72, 20, 10, GUARDD, 2.4);
  h.forEach(function (q, i) { var d = i ? 1 : -1; g += P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), INK, 19) + P_("M" + d * 48 + " 4 Q" + f((d * 48 + q[0]) / 2) + " " + f((4 + q[1]) / 2 + 20) + " " + f(q[0]) + " " + f(q[1]), GUARD, 14) + circle(q[0], q[1], 13, "#b8cc84", false, 2.4); });
  g += G(0, b, 1, shape("M-58 0 C-62 -58 -30 -74 0 -74 C30 -74 62 -58 58 0 C62 48 34 72 0 72 C-34 72 -62 48 -58 0 Z", GUARD, true, 3) + shape("M-44 -58 C-40 -100 40 -100 44 -58 Z", "#3d4a5c", false, 2.8) + shape("M-54 -58 Q0 -44 54 -58 L50 -50 Q0 -36 -50 -50 Z", "#1e1e22", false, 2) + star(0, -76, 11, "#e8b93c", 0)
    + circle(-19, -18, 11, "#fff", false, 2.2) + circle(19, -18, 11, "#fff", false, 2.2) + dotC(-19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + dotC(19 + (o.gx || 0) * 4, -18 + (o.gy == null ? -3 : o.gy), 5, INK) + P_("M-32 -36 L-10 -30 M32 -36 L10 -30", INK, 5) + shape("M0 6 C-10 -4 -30 2 -36 14 C-22 16 -8 18 0 10 C8 18 22 16 36 14 C30 2 10 -4 0 6 Z", "#3a2a20", false, 1.6) + P_("M-9 30 q9 6 18 0", INK, 3) + R(-30, 44, 60, 9, "#e8b93c", 1.6, 3));
  return G(x, y, s, g);
}
// ── الأم الحامل قاعدة من قدام ── o: sad، tears، hands: belly|wipe|phone|hold|none، face، cols [شعر، بلوزة، بنطلون]
function armS(sh, el, ha, col) { var P = [sh, el, ha]; return P_(poly(P), INK, 28) + P_(poly(P), col, 23) + circle(ha[0], ha[1], 13, SKINB, false, 2.4); }
function sitP(x, y, s, t, o) {
  o = o || {}; var g = "", c = o.cols || [HAIRS, BLOUSE, TROUS], face = Object.assign({ mood: o.sad ? "tired" : "smile", lid: o.sad ? 0.45 : null }, o.face || {}), HP_ = { belly: [[[-76, 96], [-34, 150]], [[76, 96], [36, 118]]], wipe: [[[-76, 96], [-34, 150]], [[82, 50], [27, -40]]], phone: [[[-76, 96], [-34, 150]], [[90, 70], [52, -30]]], hold: [[[-76, 96], [-34, 150]], [[84, 96], [104, 146]]], face2: [[[-80, 56], [-26, -34]], [[80, 56], [26, -34]]], hold2: [[[-88, 96], [-128, 152]], [[76, 100], [40, 190]]], paper: [[[-80, 92], [-30, 96]], [[80, 92], [34, 96]]] }, H = HP_[o.hands || "belly"];
  g += fig(0, 0, 1, "W", t, { legs0: 1, arms: [[[10, 60], [10, 120]], [[10, 60], [10, 120]]], face: face });
  g += '<g transform="translate(0 206) scale(1.1 .74) translate(0 -206)">';
  [-1, 1].forEach(function (d) { g += shape("M" + d * 24 + " 500 C" + d * 18 + " 522 " + d * 30 + " 530 " + d * 46 + " 528 C" + d * 66 + " 528 " + d * 64 + " 512 " + d * 52 + " 496 Z", SKINB, false, 2.4) + shape("M" + d * 2 + " 206 C" + d * 30 + " 190 " + d * 76 + " 200 " + d * 80 + " 250 C" + d * 82 + " 300 " + d * 74 + " 420 " + d * 70 + " 504 L" + d * 20 + " 504 C" + d * 20 + " 420 " + d * 14 + " 320 " + d * 6 + " 268 Z", TROUS, true, 2.8) + P_("M" + d * 22 + " 256 Q" + d * 50 + " 238 " + d * 74 + " 262", TROUSD, 3); }); g += '</g>';
  var bb = Math.sin(t * 2) * 1.5; if (!o.noBelly) g += E(0, 146, 60 + bb, 66 + bb, BLOUSE, 2.8) + '<ellipse cx="0" cy="146" rx="60" ry="66" fill="url(#hatch)"/>'  + P_("M0 160 q5 6 0 11", BLOUSED, 3);
  if (o.under) g += o.under;
  g += armS([-46, 30], H[0][0], H[0][1], BLOUSE) + armS([46, 30], H[1][0], H[1][1], BLOUSE);
  if (o.tears) for (var i = 0; i < 4; i++) { var p = wrap(t * 0.6 + i * 0.27, 0, 1), d = i % 2 ? 1 : -1; g += op(o.tears * (1 - p * p), tear(d * 21, -48 + p * 42, 0.85)); }
  if (o.cols) { g = g.split(HAIRS).join(c[0]).split(HAIRS2).join(c[3] || INK).split(BLOUSED).join(INK).split(BLOUSE).join(c[1]).split(TROUSD).join(INK).split(TROUS).join(c[2]); }
  return G(x, y, s, g);
}
function sofa(x, y, w, col, col2) { return shape("M" + (x - w / 2) + " " + (y - 160) + " C" + (x - w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 210) + " " + (x + w / 2) + " " + (y - 160) + " V" + (y + 120) + " H" + (x - w / 2) + " Z", col, true, 3.4) + line(x, y - 196, x, y + 30, col2, 3) + R(x - w / 2 + 10, y + 20, w - 20, 110, col2, 3.2, 16) + R(x - w / 2 - 34, y - 50, 62, 200, col, 3.2, 26) + R(x + w / 2 - 28, y - 50, 62, 200, col, 3.2, 26) + R(x - w / 2 - 10, y + 150, 22, 34, WOOD3, 2.4) + R(x + w / 2 - 12, y + 150, 22, 34, WOOD3, 2.4); }
function rainWin(x, y, w, h, t, sun) { var r = "", d = "M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z"; if (sun) r = circle(x + w * 0.7, y + h * 0.35, 30, "#f4c542", false, 2.4) + '<circle cx="' + (x + w * 0.7) + '" cy="' + (y + h * 0.35) + '" r="60" fill="url(#glowO)" opacity=".6"/>'; else for (var i = 0; i < 26; i++) { var rx = x + hash(i) * (w + 30), ry = wrap(y + hash(i + 40) * h + t * 300, y - 20, y + h); r += line(rx, ry, rx - 6, ry + 22, "#e4eef4", 2.6); } return R(x - 12, y - 12, w + 24, h + 24, WOOD3, 3, 4) + '<path d="' + d + '" fill="' + (sun ? "#bfe0ee" : "#7f95a6") + '"/>' + clipD(d, r) + P_(d + " M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), WOOD3, 8) + R(x - 26, y + h + 10, w + 52, 18, WOOD3, 2.8, 4); }
var LRY = 850;
function lroomS(t, sun) { return R(-600, -600, 1840, 2300, sun ? "#eadfc4" : "#cdd3d2", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#grid)"/>' + R(-600, LRY, 1840, 800, "#c9b48c", 0) + '<rect x="-600" y="' + LRY + '" width="1840" height="800" fill="url(#hatch)" opacity=".6"/>' + line(-600, LRY, 1240, LRY, INK, 3) + E(320, 985, 330, 44, "#b98b86", 2.6) + rainWin(60, 150, 170, 190, t, sun); }
function gcloud(x, y, s, t, col) { var g = "", C = [[-70, 6, 44], [-24, -22, 54], [38, -16, 50], [80, 10, 38], [10, 22, 48], [-44, 24, 38]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86", false, 3.4); }); C.forEach(function (c) { g += dotC(c[0], c[1], c[2] - 2 + Math.sin(t * 1.5 + c[0]) * 2, col || "#6f7a86"); }); return G(x, y, s, g); }
// ── شاشة السونار ── o: arm، sp، mood
function usScreen(x, y, s, t, o) {
  var d = "M-60 -210 Q0 -190 60 -210 L252 190 Q0 290 -252 190 Z", g = R(-286, -246, 572, 540, "#d9d6cc", 3.6, 22) + R(-266, -228, 532, 488, "#14191c", 3, 10), n = "", i;
  for (i = 0; i < 46; i++) n += '<circle cx="' + f(-240 + hash(i) * 480) + '" cy="' + f(-190 + hash(i + 60) * 430) + '" r="' + f(4 + 9 * hash(i + 20)) + '" fill="#8d9896" opacity="' + f(0.12 + 0.12 * Math.sin(t * 5 + i * 2)) + '"/>';
  var a = Math.sin(t * 1.7) * 24; g += '<path d="' + d + '" fill="#39444a"/>' + clipD(d, n + '<ellipse cx="4" cy="60" rx="190" ry="180" fill="#1b2226"/>' + G(-30, -40, 1.0, fetN(t, Object.assign({ us: 1 }, o)), 3 * Math.sin(t)) + G(0, -300, 1, '<path d="M-16 0 L-30 620 H30 L16 0 Z" fill="#e6f2f0" opacity=".13"/>', a)) + '<path d="' + d + '" fill="none" stroke="#7f8f92" stroke-width="2.4"/>';
  return G(x, y, s, g + circle(-250, 277, 6, "#7dc06a", false, 1.6) + circle(250, 277, 6, ORANGE, false, 1.6));
}
function calP(x, y, w, k, title, inner, col) { return card(x - w / 2, y, w, w * 1.05) + R(x - w / 2, y, w, 52, col || ORANGE, 2.6, 12) + T(title, x, y + 37, 28, "#fff", 900) + [-0.28, 0.28].map(function (q) { return R(x + w * q - 5, y - 16, 10, 34, STEEL, 2, 5); }).join("") + inner; }
function flower(x, y, s, t, col) { var g = P_("M0 0 V60", "#6b8a3c", 5); for (var i = 0; i < 6; i++) { var a = i * 1.047 + Math.sin(t) * 0.1; g += circle(Math.cos(a) * 15, Math.sin(a) * 15, 10, col, false, 1.8); } return G(x, y, s, g + circle(0, 0, 9, "#f4c542", false, 1.8)); }
// الشاشة اللي عليها الفيلم: k = 0 حزين، 1 مبهج
function film(x, y, t, k) {
  var d = "M-250 -150 H250 V150 H-250 Z", a = '<rect x="-250" y="-150" width="500" height="300" fill="#5d6e80"/>', b = '<rect x="-250" y="-150" width="500" height="300" fill="#bfe3f0"/>', i;
  for (i = 0; i < 26; i++) { var ry = wrap(hash(i + 7) * 300 + t * 260, 0, 320) - 160; a += line(-250 + hash(i) * 520, ry, -256 + hash(i) * 520, ry + 20, "#c6d3dc", 2.4); }
  a += R(-250, 96, 500, 60, "#44525f", 0) + R(-50, 60, 170, 12, WOOD3, 2.4, 3) + R(-40, 72, 10, 36, WOOD3, 2) + R(100, 72, 10, 36, WOOD3, 2) + G(20, 62, 0.62, shape("M-34 0 C-38 -70 -10 -84 14 -70 C34 -54 34 -20 32 0 Z", "#7d6a99", true, 3.4) + circle(28, -84, 26, SKINB, false, 3.2) + shape("M2 -84 C0 -118 50 -120 54 -90 C40 -98 24 -98 16 -80 Z", HAIRC, false, 2.6) + P_("M30 0 L64 0 L62 60", INK, 24) + P_("M30 0 L64 0 L62 60", PANTS, 18) + P_("M10 -52 L48 -34 L42 -66", INK, 19) + P_("M10 -52 L48 -34 L42 -66", "#7d6a99", 14)) + G(-130, 104, 0.8, P_("M0 0 V-120 q0 -26 30 -26", INK, 7) + E(36, -138, 16, 10, "#f2d98a", 2.4)) + tear(52, 2 + wrap(t * 30, 0, 26), 0.7);
  b += circle(170, -90, 34, "#f4c542", false, 2.6) + '<path d="M-250 70 Q-120 10 0 60 T250 50 V150 H-250 Z" fill="#93b65a" stroke="' + INK + '" stroke-width="2.6"/>'; for (i = 0; i < 6; i++) b += flower(-220 + i * 86, 88 + (i % 2) * 14, 0.6, t + i, ["#e88aa0", "#f0a04b", "#fff"][i % 3]);
  [-70, 60].forEach(function (q, j) { var jy = -Math.abs(Math.sin(t * 5 + j)) * 24; b += G(q, 70 + jy, 0.66, P_("M-10 -30 L-18 22 M10 -30 L20 22", INK, 13) + shape("M-26 -26 L-18 -84 H18 L26 -26 Z", j ? "#e88aa0" : "#4f9ab0", true, 3) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", INK, 15) + P_("M-16 -76 L-48 -110 M16 -76 L48 -110", SKINB, 10) + circle(0, -108, 27, SKINB, false, 3) + shape("M-28 -108 C-30 -146 30 -146 28 -108 C14 -122 -14 -122 -28 -108 Z", j ? "#7a3f1e" : HAIRC, false, 2.4) + P_("M-13 -106 q5 -6 9 0 M5 -106 q5 -6 9 0 M-9 -94 q9 10 18 0", INK, 3)); });
  return G(x, y, 1, R(-272, -172, 544, 344, "#24262b", 4, 14) + clipD(d, op(1 - k, a) + op(k, b)) + P_(d, INK, 3));
}
// اسم جزء: كارت بخط إشارة
function lab_(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; return line(px, py, lerp(px, cx, ease(k * 1.6)), lerp(py, cy, ease(k * 1.6)), INK, 3) + circle(px, py, 6, col, false, 2) + tag(text, cx, cy, (k - 0.4) / 0.6, col, sz || 30); }
// حزن الأم والجنين: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function couch(t, o) { return lroomS(t, o.sun) + (o.back || "") + sofa(340, 660, 520, o.sun ? "#6f9f94" : "#66858a", o.sun ? "#8fb8ac" : "#7d9a9e") + (o.mid || "") + (o.no ? "" : sitP(o.x || 340, 440, o.s || 1.08, t, o)); }
function wombIn(x, y, r, k, t, o, col) { return inset(x, y, r, k, R(-r, -r, 2 * r, 2 * r, WOMB, 0) + G(-r * 0.1, -r * 0.36, r / 200, fetN(t, o || {})), col); }
// 0: بتعيط على الكنبة، والجنين؟
shot(0, camMove([320, 540, 1.0], [335, 520, 1.1]), function (u, d, t) {
  var c = nk(u, 0, "الجنين"), s = couch(t, { sad: 1, tears: 1, hands: "wipe" });
  return s + wombIn(486, 278, 100, c, t, { arm: 0.3 }, ORANGE) + (c > 0 ? P_("M438 520 L470 372", ORANGE, 5, ' stroke-dasharray="4 13" stroke-dashoffset="' + f(t * 40) + '"') : "") + qMark(556, 176, nk(u, 0, "بيتأثر؟"), t, 0.72);
});
// 1: الجنين مش شايف ولا فاهم
shot(1, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var k = nk(u, 1, "شايف"), k2 = nk(u, 1, "ولا"), s = wombBig(t, { arm: 0.25 });
  s += inset(150, 240, 92, k, R(-100, -100, 200, 200, "#cdd3d2", 0) + G(0, 78, 1.15, faceC("W", t, { mood: "tired", lid: 0.5 }) + tear(-21, -36 + wrap(t * 26, 0, 26), 0.9) + tear(21, -40 + wrap(t * 26 + 13, 0, 26), 0.9))) + crossMark(150, 240, 1.7, (u - cue(1, "دموعها،") + 0.05) / 0.35);
  return s + trailDots(400, 400, 478, 300, ease(k2)) + cloud(500, 230, 1, T("ليه؟", 0, 18, 46, BLUE, 900), k2);
});
// 2: إزاي بيوصله؟
shot(2, camPush(330, 540, 0.98, 1.05), function (u, d, t) {
  var k = ease((u - 0.3) / 1.1), P = [[330, 190], [440, 300], [470, 430], [420, 560]], Q = []; for (var i = 0; i <= 24 * k; i++) Q.push(along(P, i / 24));
  var s = paper() + G(0, 30, 1, momS(t, {})); if (Q.length > 1) s += P_(smooth(Q), ORANGE, 7, ' stroke-dasharray="4 15" stroke-dashoffset="' + f(-t * 50) + '"');
  return s + qMark(520, 330, nk(u, 2, "إزاي"), t, 1.25) + tag("الزعل", 480, 175, nk(u, 2, "الزعل"), ORANGE, 34);
});
// 3: المخ بيبعت إشارة للغدتين
shot(3, function (u, d) { var a = cue(3, "بيبعت"), k = ease((u - a) / 1.4); return [lerp(330, 335, k), lerp(350, 470, k), 1.2]; }, function (u, d, t) {
  var a = cue(3, "بيبعت") - 0.1, b = cue(3, "لغدتين"), k = ease((u - a) / 1.3);
  var s = paper() + G(0, 30, 1, momS(t, { gb: ease((u - cue(3, "مخها") + 0.2) / 0.4), sig: u > a ? k : 0, gl: ease((u - b) / 0.5) }));
  return s + lab_(300, 150, 470, 200, "المخ", ORANGE, ease((u - cue(3, "مخها") + 0.1) / 0.5), 34) + lab_(250, 532, 490, 420, "الغدتين", "#a87614", ease((u - b + 0.1) / 0.5), 34) + lab_(236, 600, 140, 690, "الكلى", "#8d3f38", ease((u - cue(3, "الكلى.") + 0.2) / 0.4), 34);
});
// 4: الغدتين من قدام بيطلعوا كورتيزول
shot(4, camPush(320, 540, 1.0, 1.07), function (u, d, t) {
  var a = cue(4, "بيطلعوا"), k = ease((u - a + 0.1) / 0.6), s = paper(), i;
  s += R(298, 100, 44, 1100, "#cf4a40", 3) + R(348, 100, 34, 1100, "#6d86ad", 3) + tube([[320, 690], [250, 690], [222, 680]], 20, "#cf4a40") + tube([[360, 690], [410, 690], [420, 680]], 20, "#6d86ad");
  [[-1, 160], [1, 482]].forEach(function (q) {
    s += '<g transform="translate(' + q[1] + ' 660) scale(' + q[0] + ' 1)">' + shape("M20 -140 C-60 -150 -96 -60 -88 20 C-84 110 -30 160 30 136 C70 116 66 60 44 30 C26 6 30 -20 52 -50 C76 -90 62 -134 20 -140 Z".replace(/-88 20/, "-88 20"), "#b8564a", true, 3.6) + '</g>';
    s += '<circle cx="' + q[1] + '" cy="500" r="' + f(110 + 8 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(k) + '"/>' + G(q[1], 520, 1 + 0.03 * Math.sin(t * 7) * k, shape("M-86 24 C-78 -40 -30 -76 6 -70 C46 -64 78 -20 82 30 C50 0 -40 -8 -86 24 Z", "#e8b93c", true, 3.4) + P_("M-54 0 C-30 -40 20 -48 54 -4", "#b98a1e", 4));
  });
  if (k > 0) for (i = 0; i < 26; i++) { var p = wrap(t * 0.36 + hash(i), 0, 1), L_ = i % 2, x0 = L_ ? 482 : 160, z = along([[x0, 478], [x0 + (L_ ? -50 : 50) + (hash(i + 8) - 0.5) * 120, 330 + hash(i + 3) * 60], [365, 470], [365, 60]], p); s += op(k * Math.min(1, (1 - p) * 5), cort(z[0], z[1], 10 + 3 * hash(i + 1))); }
  return s + lab_(500, 490, 520, 300, "الغدة", "#a87614", ease((u - 0.2) / 0.5), 34) + lab_(140, 720, 130, 890, "الكلية", "#8d3f38", ease((u - 0.5) / 0.5), 34) + tag("الكورتيزول", 400, 930, nk(u, 4, "الكورتيزول."), ORANGE, 46);
});
// 5: القلب والنفس والدم
shot(5, function (u, d) { var k = ease((u - cue(5, "والكورتيزول") + 0.3) / 0.9); return [lerp(350, 335, k), lerp(400, 510, k), 1.22]; }, function (u, d, t) {
  var c = ease((u - cue(5, "والكورتيزول") + 0.2) / 0.5), n = ease(nk(u, 5, "ونفسها")), h = 1 - c, s = paper() + G(0, 30, 1, momS(t, { beat: 6.5, breath: 5.5, cor: c, cor2: 1, gl: c * 0.8 }));
  s += op(h, card(410, 330, 170, 84) + trace(420, 376, 150, function (i) { i = i <= 1 ? i * 150 : i; var q = wrap((i + t * 170) / 50, 0, 1); return q < 0.24 ? -28 * Math.sin(q * 13.1) : q < 0.4 ? 13 * Math.sin((q - 0.24) * 19.6) : 0; }, "#d8362e", 4));
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.9 + i / 3, 0, 1); s += op(n * h * (1 - p), P_("M" + f(372 + p * 60) + " " + f(236 + i * 9) + " q14 -9 28 0 q14 9 28 0", BLUE, 5)); }
  return s + op(c, lab_(244, 560, 480, 420, "الكورتيزول", ORANGE, c, 30));
});
// 6: المشيمة
shot(6, function (u, d) { var k = ease((u - 0.2) / 1.4); return [lerp(310, 360, k), lerp(500, 660, k), lerp(1.25, 1.62, k)]; }, function (u, d, t) {
  var a = cue(6, "المشيمة،"), fd = ease(nk(u, 6, "بتغذي", 0.5)), s = paper() + G(0, 30, 1, momS(t, { beat: 5, cor: 1, cor2: 1, gp: ease((u - a + 0.1) / 0.4) * (1 - fd * 0.6), food: fd }));
  return s + lab_(300, 660, 264, 852, "المشيمة", "#8d3340", ease((u - a + 0.15) / 0.5), 30) + lab_(352, 620, 430, 478, "غذا وأكسجين", OLIVE, fd, 24);
});
// دم الأم/ناحية الجنين
function placTags(k) { return op(k, tag("دم الأم", 165, 190, 1, "#a8332c", 30) + tag("ناحية الجنين", 196, 735, 1, BLUE, 26)); }
var CORD = [[320, 650], [334, 720], [410, 750], [470, 810], [478, 900], [440, 970], [372, 980]];
function cordDown(t, arm, mood) { return tube(CORD, 20, "#c9a7c4") + G(330, 850, 0.86, fetN(t, { arm: arm, mood: mood })); }
// 7: الحارس على الباب
shot(7, function (u, d) { var k = ease((u - cue(7, "حارس") + 0.5) / 0.7); return [320, lerp(480, 520, k), lerp(1.0, 1.28, k)]; }, function (u, d, t) {
  var k = (u - cue(7, "حارس") + 0.25) / 0.4, s = placBig(t, {}) + cordDown(t, 0.2) + placTags(1);
  for (var i = 0; i < 9; i++) s += cort(110 + hash(i) * 420, 240 + hash(i + 2) * 120 + Math.sin(t * 2 + i) * 14, 13);
  return s + pbub(320, 520, k, guard(0, 0, 1.18, t, { h: [[-84, -34], [84, -34]] })) + tag("ممنوع!", 474, 396, nk(u, 7, "واقف"), ORANGE, 32);
});
// 8: بيبطّل مفعول معظم الكورتيزول
function stream(t, k, pass) {
  var s = "", i; for (i = 0; i < 16; i++) {
    var p = wrap(t * 0.3 + i / 16, 0, 1), sd = i % 2 ? 1 : -1, ok = i % 8 === 3;
    if (p < 0.45) { var q = p / 0.45; s += cort(lerp(60 + hash(i) * 520, 320 + sd * 96, q * q), lerp(150, 480, q), 13); }
    else if (ok && pass) { var q2 = (p - 0.45) / 0.55, z = along([[320, 500]].concat(CORD), q2); s += cort(z[0], z[1], 11); }
    else { var q3 = (p - 0.45) / 0.55; s += op(1 - q3 * q3 * q3, cort(320 + sd * (96 + q3 * 170), 480 - Math.sin(q3 * 3.14) * 120 - q3 * 30, 13, DEAD) + crossMark(320 + sd * (96 + q3 * 170), 480 - Math.sin(q3 * 3.14) * 120 - q3 * 30, 0.26, 1).replace(new RegExp(ORANGE, "g"), "#5c584f")); }
  } return s;
}
shot(8, camPush(320, 510, 1.18, 1.1), function (u, d, t) {
  var a = Math.sin(t * 9) * 10, s = placBig(t, {}) + cordDown(t, 0.2) + placTags(1) + guard(320, 520, 1.18, t, { h: [[-82, -40 + a], [82, -40 - a]], gx: Math.sin(t * 4) }) + stream(t, 1, 0);
  return s + tag("إنزيم", 500, 700, nk(u, 8, "إنزيم"), OLIVE, 38) + tag("بطل مفعوله", 480, 300, nk(u, 8, "ويبطّل"), "#5c584f", 30);
});
// 9: جزء صغير بيعدي
shot(9, camMove([320, 540, 1.08], [340, 720, 1.0]), function (u, d, t) {
  var s = placBig(t, { open: 0.5 }); s += cordDown(t, 0.25) + stream(t, 1, 1) + guard(320, 500, 0.92, t, { h: [[-100, -30], [100, -30]], gy: 3 });
  return s + tag("جزء صغير", 160, 800, nk(u, 9, "جزء"), OLIVE, 36);
});
// 10: مش معناها إنك أذيتيه
shot(10, camMove([335, 520, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var c = cue(10, "مش") - 0.1, k = ease((u - c) / 0.6), s = op(1, couch(t, { sad: k < 0.5, tears: 1 - k, hands: k < 0.5 ? "wipe" : "belly", sun: k >= 0.5 }));
  return s + wombIn(500, 270, 104, (u - c - 0.1) / 0.35, t, { arm: 0.3, mood: "smile" }, OLIVE) + check(585, 185, (u - cue(10, "أذيتي") + 0.1) / 0.35);
});
// 11: تجربة اليابان
var HW = [["#2b1d16", "#8fa47e", "#a9b4c4", "#4a3226"], ["#5a3018", "#d9a43a", "#7d8a99", "#7d4a28"]];
function lab(t, k, u, mk) {
  var s = R(-600, -600, 1840, 2300, k > 0.5 ? "#e6dcc2" : "#8b96a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".35"/>' + R(-600, 930, 1840, 700, k > 0.5 ? "#c9b48c" : "#6b6458", 0) + line(-600, 930, 1240, 930, INK, 3);
  s += film(320, 300, t, k);
  [160, 480].forEach(function (x, i) { s += R(x - 98, 560, 196, 270, "#54718a", 3.2, 24) + R(x - 108, 756, 216, 66, "#6d8ba4", 3, 14) + sitP(x, 640, 0.66, t + i, { sad: k < 0.5, tears: k < 0.5 ? 1 : 0, cols: HW[i], hands: "belly" }); });
  return s;
}
shot(11, camPush(320, 530, 0.98, 1.04), function (u, d, t) {
  var a = nk(u, 11, "اليابان،"), b = cue(11, "وراقبوا"), s = lab(t, 0);
  s += pbub(92, 200, a, R(-62, -42, 124, 84, "#fff", 3.4, 6) + circle(0, 0, 25, "#c8323a", false, 0.1));
  return s + pbub(320, 690, (u - b) / 0.4, usScreen(0, 0, 0.46, t, { arm: 0.6, sp: 5 })) + tag("السونار", 320, 900, nk(u, 11, "بالسونار."), BLUE, 38);
});
// 12 و22: حركة الدراعات على السونار
function armMeter(x, y, k, col) { var s = card(x - 250, y, 500, 128) + T("حركة الدراعات", x, y + 44, 32, INK, 900) + R(x - 220, y + 66, 440, 40, "#ece2cc", 2.8, 20), w = 432 * clamp(k); return s + '<rect x="' + f(x + 216 - w) + '" y="' + (y + 70) + '" width="' + f(w) + '" height="32" rx="16" fill="' + col + '"/>'; }
shot(12, camPush(320, 530, 1.0, 1.05), function (u, d, t) {
  var a = cue(12, "أقل") - 0.35, k = ease((u - a) / 0.8), q = 0.8 - 0.55 * k, s = paper() + usScreen(320, 420, 1.0, t, { arm: 0.75 - 0.6 * k, sp: 5 });
  s += armMeter(320, 760, q, k > 0.5 ? BLUE : OLIVE) + (k > 0 ? arrow(590, 700, 590, 745 + 40 * k, ORANGE, 9, k) : "");
  return s + inset(538, 250, 82, nk(u, 12, "والأم"), R(-100, -100, 200, 200, "#cdd3d2", 0) + G(0, 72, 1.05, faceC("W", t, { mood: "tired", lid: 0.5 }) + tear(-21, -38 + wrap(t * 26, 0, 26), 0.8)));
});
// 13: الحزن بيطوّل
shot(13, camMove([320, 540, 1.0], [335, 510, 1.08]), function (u, d, t) {
  var k = ease((u - 0.5) / 2), pg = Math.max(0, u) * 7, fr = wrap(pg, 0, 1), day = Math.min(30, 1 + Math.floor(pg * 1.6)), s = couch(t, { sad: 1, hands: "belly", face: { lid: 0.6 } });
  s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#2c3440" opacity="' + f(0.3 * k) + '"/>' + gcloud(340, 215, 0.6 + 0.95 * k, t, mix("#8d97a1", "#4d5763", k));
  for (var i = 0; i < 10; i++) s += op(k, line(240 + i * 22, 290 + wrap(t * 90 + i * 37, 0, 90), 237 + i * 22, 306 + wrap(t * 90 + i * 37, 0, 90), "#aebcc8", 3));
  s += calP(112, 420, 150, 1, "يوم", T(ar(day), 112, 545, 62, INK, 900)); if (fr < 0.6 && u < 2.6) s += G(112 - fr * 120, 480 - fr * 90, 1, R(-60, 0, 120, 90, "#fbf7ec", 2.4, 4), -fr * 50);
  return s + tag("اكتئاب", 340, 225, nk(u, 13, "لاكتئاب."), "#3d4a5c", 40);
});
// 14: الأكل والنوم والمتابعة
shot(14, function (u, d) { return [320, 540, 1.0 + 0.03 * u / d]; }, function (u, d, t) {
  var s = paper(), row = function (y, w, inner) { return pbub(320, y, nk(u, 14, w), card(-270, -128, 540, 256) + inner); };
  s += row(260, "أكلها", G(-74, 10, 0.96, E(0, 26, 140, 54, "#fff", 3.2) + E(0, 20, 96, 34, "#ece7da", 2.2) + E(-20, 6, 46, 24, "#d8b26a", 2.4) + E(34, 10, 34, 17, "#8fae5a", 2.2) + P_("M-166 -30 V70 M-176 -30 V0 q10 12 20 0 V-30", STEEL, 7) + P_("M-20 -26 q-8 -10 0 -20", "#b9b4a6", 4)) + T("أكلها", 175, 0, 42, ORANGE, 900) + T("بيقل", 175, 48, 34, INK, 800));
  s += row(545, "ونومها", clipD("M-262 -120 H76 V120 H-262 Z", R(-262, -120, 338, 240, NW, 0) + shape("M22 -96 a30 30 0 1 0 22 48 a24 24 0 1 1 -22 -48 Z", "#f4e3a0", false, 2.4) + R(-250, 40, 320, 90, "#f7f2e6", 3, 20) + G(-110, 92, 1.1, faceC("W", t, { mood: "tired", lid: 0.12, gx: Math.sin(t * 1.3) }))) + digital(20, 10, 0.8, "3:00") + T("نومها", 175, 0, 42, BLUE, 900) + T("بيتلخبط", 175, 48, 34, INK, 800));
  s += row(830, "وتهمل", G(-90, -105, 1, calP(0, 10, 190, 1, "ميعاد", G(0, 118, 0.9, circle(0, 0, 40, "#dfe9d0", false, 3) + P_("M-14 -18 V2 a14 14 0 0 0 28 0 V-18 M0 16 V26", INK, 4)), OLIVE)) + crossMark(-90, 18, 1.5, (u - cue(14, "متابعة")) / 0.35) + T("المتابعة", 175, 0, 42, OLIVE, 900) + T("بتتنسي", 175, 48, 34, INK, 800));
  return s;
});
// 15: ولادة بدري ووزن أقل
function bundleB(x, y, s, t) { return G(x, y, s, shape("M-90 20 C-96 -30 -30 -50 40 -40 C100 -36 116 0 104 30 C60 50 -50 52 -90 20 Z", "#f1d9a8", true, 3.2) + P_("M-50 -26 C-20 0 0 20 10 44 M20 -40 C10 -10 40 20 60 40", "#c9a55e", 3) + circle(-92, -8, 40, FETS, false, 3) + P_("M-114 -8 q7 6 14 0 M-92 -8 q7 6 14 0 M-102 8 q6 4 12 0", INK, 3) + P_("M-104 -46 q10 -12 20 0", "#7a5236", 4)); }
shot(15, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = nk(u, 15, "للولادة"), mv = ease((u - cue(15, "بدري،") + 0.3) / 0.7), b = nk(u, 15, "ولوزن"), s = paper(), i, h = "";
  if (u < cue(15, "باحتمال") + 0.3) s += op(1 - ease((u - cue(15, "باحتمال")) / 0.3), gcloud(320, 330, 1.3, t, "#5d6874") + T("اكتئاب", 320, 335, 46, "#fff", 900) + T("من غير علاج", 320, 385, 32, "#fff", 800) + G(320, 640, 1, card(-120, -70, 240, 190) + R(-56, -10, 112, 90, "#f0a04b", 3, 10) + R(-48, -36, 96, 28, "#fff", 3, 6) + R(-56, 14, 112, 36, "#fff", 2) + crossMark(0, 30, 1.7, nk(u, 15, "غير"))));
  h = card(-270, -190, 540, 370) + T("ولادة بدري", 0, -132, 42, ORANGE, 900); for (i = 0; i < 9; i++) h += R(236 - (i + 1) * 52, -80, 46, 66, i === 8 ? "#f2d3b0" : "#ece2cc", 2.4, 6) + T(ar(i + 1), 236 - i * 52 - 29, -36, 28, INK, 900);
  var mx = lerp(-209, -157, mv); h += T("شهور الحمل", 0, 20, 26, GREY, 800) + P_("M-209 60 H" + f(mx + 14), ORANGE, 6, ' stroke-dasharray="10 9"') + G(mx, 106, 0.55, bundleB(30, 0, 1, t)) + P_("M" + f(mx) + " 66 V-6 M" + f(mx - 12) + " 10 L" + f(mx) + " -8 L" + f(mx + 12) + " 10", ORANGE, 6);
  s += pbub(320, 330, a, h);
  var wob = Math.sin(t * 6) * 0.06 * Math.exp(-Math.max(0, u - cue(15, "ولوزن")) * 1.2), nd = lerp(0.6, -0.62, ease((u - cue(15, "ولوزن") - 0.1) / 0.7)) + wob * 3;
  s += pbub(320, 740, b, card(-270, -190, 540, 390) + T("وزن أقل", 0, -132, 42, BLUE, 900) + bundleB(0, -36, 0.95, t) + shape("M-150 8 H150 L126 36 H-126 Z", STEEL, true, 3) + R(-100, 36, 200, 140, "#6d8ba4", 3.2, 14) + circle(0, 104, 58, "#fbf7ec", false, 3) + [-1, -0.5, 0, 0.5, 1].map(function (q) { var n = q * 1.2; return line(Math.sin(n) * 44, 104 - Math.cos(n) * 44, Math.sin(n) * 53, 104 - Math.cos(n) * 53, INK, 3); }).join("") + line(0, 104, Math.sin(nd) * 42, 104 - Math.cos(nd) * 42, ORANGE, 6) + circle(0, 104, 7, INK, false, 0));
  return s;
});
// 16: احتمال مش أكيد، والعلاج موجود
shot(16, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = lerp(-1.1, -0.1, ease((u - 0.1) / 0.8)) + Math.sin(t * 5) * 0.05, c = cue(16, "والعلاج") - 0.1, k = ease((u - c) / 0.5), s = paper(), arc = function (a0, a1, col) { return P_("M" + f(Math.sin(a0) * 170) + " " + f(-Math.cos(a0) * 170) + " A170 170 0 0 1 " + f(Math.sin(a1) * 170) + " " + f(-Math.cos(a1) * 170), col, 48); };
  s += G(320, 410, 1, card(-260, -250, 520, 330) + P_("M" + f(-Math.sin(1.42) * 170) + " " + f(-Math.cos(1.42) * 170) + " A170 170 0 0 1 " + f(Math.sin(1.42) * 170) + " " + f(-Math.cos(1.42) * 170), INK, 55) + arc(-1.4, -0.46, "#9db866") + arc(-0.46, 0.46, "#eebf4a") + arc(0.46, 1.4, "#d8573a") + line(0, 0, Math.sin(a) * 150, -Math.cos(a) * 150, INK, 9) + circle(0, 0, 17, INK, false, 0) + T("أكيد", 190, 45, 32, "#a8332c", 900) + T("قليل", -190, 45, 32, OLIVE, 900) + T("احتمال", 0, 52, 34, INK, 900)) + crossMark(510, 455, 1.1, nk(u, 16, "أكيدة،"));
  if (k > 0) s += '<circle cx="320" cy="760" r="' + f(230 * k + 8 * Math.sin(t * 4)) + '" fill="#ffe9a8" opacity=".7"/>' + pbub(320, 730, (u - c) / 0.4, fig(-90, -46, 0.72, "D", t, { legs0: 1, face: { mood: "smile", gx: 0.8 } }) + fig(80, -40, 0.72, "W", t, { legs0: 1, face: { mood: "smile", gx: -0.8 } }) + E(80, 62, 42, 45, BLOUSE, 2.4)) + R(120, 868, 400, 60, WOOD3, 3, 8) + check(320, 640, (u - c - 0.3) / 0.35);
  return s + tag("العلاج موجود", 320, 960, (u - c) / 0.35, OLIVE, 40);
});
// 17: أكتر من أسبوعين → الدكتور
shot(17, function (u, d) { return [320, 540, 1.0 + 0.04 * u / d]; }, function (u, d, t) {
  var a = cue(17, "كلمي") - 0.15, k = ease((u - a) / 0.5), n = clamp((u - 0.3) / (cue(17, "أسبوعين،") - 0.1)) * 14, s = lroomS(t, 0), h = "", i;
  for (i = 0; i < 14; i++) { var x = 180 - (i % 7) * 60, y = 108 + Math.floor(i / 7) * 92; h += R(x - 26, y - 34, 52, 78, "#fbf7ec", 2, 6) + T(ar(i + 1), x, y - 2, 26, INK, 800); if (n > i) h += op(clamp((n - i) * 2), P_("M" + (x - 16) + " " + (y + 12) + " l32 24 m0 -24 l-32 24", ORANGE, 6)); }
  h = card(-230, 0, 460, 300) + R(-230, 0, 460, 54, ORANGE, 2.6, 12) + T("أسبوعين", 0, 40, 34, "#fff", 900) + h;
  s += sofa(340, 660, 520, "#66858a", "#7d9a9e") + sitP(lerp(340, 220, k), 440, 1.08, t, { sad: k < 0.6, hands: k > 0.5 ? "phone" : "belly", face: k > 0.6 ? { mood: "calm" } : null, under: "" });
  if (k > 0.5) s += G(276, 402, 1, R(-13, -36, 26, 56, "#24262b", 2.4, 6), 12);
  s += op(1 - k, G(340, 96, 0.68, h));
  if (k > 0) { s += pbub(480, 300, (u - a) / 0.4, circle(6, 7, 128, INK, false, 0) + clipD("M-128 0 A128 128 0 1 0 128 0 A128 128 0 1 0 -128 0 Z", R(-140, -140, 280, 280, "#dcebe4", 0) + fig(0, 30, 1.05, "D", t, { legs0: 1, face: { mood: "smile" } })) + '<circle r="128" fill="none" stroke="' + OLIVE + '" stroke-width="8"/>'); for (i = 0; i < 3; i++) { var p = wrap(t * 1.1 + i / 3, 0, 1); s += op(k * (1 - p), P_("M" + f(306 + p * 30) + " " + f(350 - p * 16) + " q14 14 10 34", ORANGE, 6)); } }
  return s + tag("كلمي دكتورك", 440, 480, nk(u, 17, "دكتورك."), OLIVE, 32);
});
// 18: اطلبي مساعدة فورا
shot(18, camMove([320, 550, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var a = cue(18, "اطلبي") - 0.35, k = ease((u - a) / 0.8), sc = k > 0.7;
  var s = lroomS(t, sc) + sofa(340, 660, 560, "#6f9f94", "#8fb8ac");
  s += gcloud(230, 200, 1.0 * (1 - k * 0.55), t, "#77828d");
  s += G(lerp(760, 470, k), 446, 1, sitP(0, 0, 1.02, t + 1, { cols: ["#8a4a2a", "#3f8f8a", "#5b6474", "#a86a44"], hands: "hold2", noBelly: 1, face: { mood: "calm", gx: -1 }, sad: 0 }));
  s += sitP(lerp(330, 210, k), 440, 1.08, t, { sad: 1, hands: sc ? "hold" : "belly", face: { gx: sc ? 1 : 0, lid: 0.35, mood: sc ? "calm" : "tired" } });
  if (sc) s += circle(336, 602, 17, SKINB, false, 2.6) + heart(336, 545 + Math.sin(t * 3) * 5, 1.1, "#d8362e");
  return s + tag("فورًا", 440, 200, nk(u, 18, "فورًا"), ORANGE, 48) + tag("إنتي مش لوحدك", 320, 900, nk(u, 18, "وماتستنيش."), OLIVE, 36);
});
// 19: ماتوقفيش العلاج
shot(19, camPush(320, 530, 1.0, 1.06), function (u, d, t) {
  var b = nk(u, 19, "ماتوقفيهوش"), s = paper() + R(-600, 890, 1840, 700, "#d9c6a0", 0) + line(-600, 890, 1240, 890, INK, 3);
  s += fig(140, 460, 1.0, "D", t, { face: { mood: "calm", gx: 1 }, arms: [[[90, 100], [84, 180]], [[96, 80], [120, 40]]] }) + fig(500, 460, 1.0, "W", t, { face: { mood: "calm", gx: -1 }, arms: [[[78, 104], [84, 196]], [[10, 60], [10, 120]]] }) + E(500, 604, 60, 66, BLOUSE, 2.8) + '<ellipse cx="500" cy="604" rx="60" ry="66" fill="url(#hatch)"/>' + armS([546, 490], [574, 556], [530, 584], BLOUSE);
  s += pbub(310, 330, (u - 0.15) / 0.4, G(0, 0, 1.15 + 0.02 * Math.sin(t * 4), R(-54, -40, 108, 130, "#f0a04b", 3, 14) + R(-46, -72, 92, 36, "#fff", 3, 8) + R(-54, -4, 108, 58, "#fff", 2.4) + T("العلاج", 0, 34, 28, INK, 900)));
  s += pbub(520, 230, b, card(-86, -92, 172, 184) + G(0, -46 + Math.sin(t * 3) * 8, 0.42, R(-54, -40, 108, 130, "#f0a04b", 5, 14) + R(-46, -72, 92, 36, "#fff", 5, 8) + R(-54, -4, 108, 58, "#fff", 4), 24) + shape("M-44 6 H44 L34 78 H-34 Z", "#8d9aa4", true, 3) + R(-50, -2, 100, 13, "#6d7a84", 3, 4) + line(-16, 22, -12, 66, INK, 3) + line(16, 22, 12, 66, INK, 3)) + crossMark(520, 234, 1.9, b - 1);
  return s + tag("اسألي الدكتور الأول", 320, 960, nk(u, 19, "دماغك."), OLIVE, 34);
});
// 20: الزوج بيساعد
shot(20, camMove([335, 510, 1.08], [320, 540, 1.0]), function (u, d, t) {
  var a = cue(20, "كلمة") - 0.2, k = ease((u - a) / 0.8), b = ease((u - cue(20, "وإيد") + 0.2) / 0.6), s = lroomS(t, k > 0.5) + sofa(340, 660, 560, "#6f9f94", "#8fb8ac");
  s += gcloud(230, 205, 0.95 * (1 - k * 0.95), t, "#77828d");
  s += sitP(220, 440, 1.08, t, { sad: k < 0.5, hands: "belly", face: { gx: 1 } });
  s += fig(lerp(720, 490, ease((u + 0.3) / 0.9)), 430, 1.1, "M", t, { arms: [[[86, 96], [66, 128]], [[86, 96], [-8, 128]]], armF: 1, face: { mood: "smile", gx: -1 } });
  if (b > 0) s += op(b, G(456, 556, 1, E(0, 10, 82, 17, "#fff", 3) + shape("M-46 4 C-44 -34 44 -34 46 4 Z", "#d8b26a", true, 2.6) + heatW(0, -30, t, 1, 3, "#c9a48a", 26)) + circle(410, 574, 14, SKINB, false, 2.4) + circle(508, 574, 14, SKINB, false, 2.4));
  s += bubble("أنا جنبك", 400, 200, (u - a) / 0.35, 38); for (var i = 0; i < 5; i++) { var p = wrap(t * 0.35 + i / 5, 0, 1); s += op(k * Math.sin(p * 3.14), heart(270 + i * 26, 370 - p * 170, 0.7, "#d8362e")); }
  return s;
});
// 21: الفيلم المبهج
shot(21, camPush(320, 530, 1.04, 0.98), function (u, d, t) {
  var k = ease((u - cue(21, "كان") + 0.1) / 0.6), s = lab(t, k);
  return s + pbub(92, 200, 1, R(-62, -42, 124, 84, "#fff", 3.4, 6) + circle(0, 0, 25, "#c8323a", false, 0.1)) + tag("فيلم مبهج", 320, 545, nk(u, 21, "مبهج."), ORANGE, 38);
});
// 22: الأجنة حركت دراعاتها أكتر
shot(22, camPush(320, 530, 1.0, 1.05), function (u, d, t) {
  var a = cue(22, "الأجنة") - 0.1, k = ease((u - a) / 0.9), s = paper() + usScreen(320, 420, 1.0, t, { arm: 0.15 + 0.85 * k, sp: 5 + 0 * k, mood: "smile" });
  s += armMeter(320, 760, 0.25 + 0.7 * k, ORANGE);
  s += inset(538, 250, 82, (u - 0.1) / 0.35, R(-100, -100, 200, 200, "#f6e3b8", 0) + G(0, 72, 1.05, faceC("W", t, { mood: "smile" })), ORANGE);
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1); s += op(k * Math.sin(p * 3.14), heart(90 + i * 92, 720 - p * 480, 0.95, "#d8362e")); }
  return s + sparkle(320, 400, t, k, 6, 280);
});
