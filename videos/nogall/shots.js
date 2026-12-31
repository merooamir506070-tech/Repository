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
  g += T("المتابعون ٢٫٩ مليون", 320, 570, 24, INK, 800);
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
    if (o.beard) g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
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
  if (o.belly) FR = FR.map(function (q, i) { return [q[0], q[1] + o.belly * [0, 0, 2, 11, 13, 6, 1][i]]; });
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  // البنطلون عند الوسط
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.belt !== 0) g += '<path d="M' + f(at(8, -12.6)[0]) + ' ' + f(at(8, -12.6)[1]) + ' L' + f(at(8, 12.2)[0]) + ' ' + f(at(8, 12.2)[1]) + '" stroke="#3a2a20" stroke-width="3.4"/>' + R(at(8, 9)[0] - 2.5, at(8, 9)[1] - 2.5, 5, 5, "#c9b27a", 1);
  else if (!nw) g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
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
// ══ رسومات «شعر المناخير»: وش من الجنب prof()، نفق المناخير tunnel()، قطاع الراس sec()، المخاط والأهداب epi()، قطاع الجلد skinS()، الوش من قدام manF() ══
var HK = "#2a211d", HKL = "#51423a", TEE = "#6b8a5a", TEED = "#4f6a42", MUC = "#d8d98a", MUCD = "#b3b45a", TILEB = "#cfe0dc", MUCO = "#e39a90", MUCOD = "#c9746a", AIRL = "#fdf3e2", BONEC = "#f3e7c8", NOSEH = "#5a3a28";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gB"><stop offset="0" stop-color="#4aa3e8" stop-opacity=".9"/><stop offset=".5" stop-color="#5fb0ee" stop-opacity=".45"/><stop offset="1" stop-color="#5fb0ee" stop-opacity="0"/></radialGradient><radialGradient id="hole"><stop offset="0" stop-color="#2a0d10"/><stop offset=".62" stop-color="#4a171b"/><stop offset="1" stop-color="#8a3f42"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function bgCol(c) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/>'; }
function tiles(t, c) { var s = glowDefs() + bgCol(c || TILEB), i; for (i = -8; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#a9c6c0", 3) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#a9c6c0", 3); for (i = 0; i < 7; i++) s += P_("M" + (30 + i * 184) + " " + (60 + (i * 276) % 900) + " l26 -26 M" + (44 + i * 184) + " " + (66 + (i * 276) % 900) + " l16 -16", "#f4fbf9", 5); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>'; }
function noX(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 22) + '<circle r="' + r + '" fill="none" stroke="' + RED_ + '" stroke-width="15"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED_, 15)); }
var RED_ = "#d8392e";
// ── الجسيمات ──
function dustP(x, y, s, r, i) { var a = [], n = 7, j; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = 20 + 9 * hash((i || 0) * 7 + j); a.push(f(Math.cos(A) * q) + " " + f(Math.sin(A) * q)); } return G(x, y, s, shape("M" + a.join(" L") + " Z", "#a8957c", true, 2.6) + E(-6, -6, 5, 4, "#c9b9a2", 0) + E(7, 5, 3.4, 3, "#7f6f5a", 0), r); }
function pollen(x, y, s, r) { var d = "", j; for (j = 0; j < 24; j++) { var A = j / 24 * 6.283, q = j % 2 ? 19 : 27; d += (j ? " L" : "M") + f(Math.cos(A) * q) + " " + f(Math.sin(A) * q); } return G(x, y, s, shape(d + " Z", "#f0b429", false, 2.6) + circle(0, 0, 13, "#f7d06a", false, 1.6) + circle(-4, -4, 3.4, "#fff4cf", false, 0), r); }
function germ(x, y, s, r, dead) { var c = dead ? "#a9b19c" : "#6aa84a"; return G(x, y, s, P_("M-26 0 q-10 -7 -18 0 q-8 7 -16 0", INK, 2.6) + R(-26, -13, 52, 26, c, 2.8, 13) + E(-8, -5, 11, 3, "#fff", 0, ' opacity=".5"') + (dead ? P_("M-12 -4 l8 8 M-4 -4 l-8 8 M6 -4 l8 8 M14 -4 l-8 8", INK, 2.4) : circle(-8, 2, 2.6, "#33591f", false, 0) + circle(4, -4, 2.6, "#33591f", false, 0) + circle(13, 3, 2.6, "#33591f", false, 0)), r); }
function smokeP(x, y, s, r) { return G(x, y, s, circle(-11, 4, 13, "#8b8a88", false, 2.2) + circle(11, 5, 12, "#8b8a88", false, 2.2) + circle(0, -8, 15, "#9d9c99", false, 2.2) + circle(0, 4, 13, "#9d9c99", false, 0), r); }
function part(i, x, y, s, r) { return [dustP, pollen, germ, smokeP][i % 4](x, y, s, r, i % 4 === 0 ? i : 0); }
// ── أدوات ──
function tweezB(x, y, s, rot, open) {   // الطرف عند (0,0) والجسم على +x
  var a = open || 0, arm = function (z, c, c2) { return shape("M0 " + f(z * a) + " L46 " + f(z * (a + 13)) + " C150 " + f(z * 46) + " 210 " + f(z * 44) + " 560 " + f(z * 10) + " L560 " + f(-z * 4) + " C230 " + f(z * 22) + " 150 " + f(z * 24) + " 0 " + f(z * (a - 3) + z) + " Z", c, false, 3.4) + P_("M70 " + f(z * (a + 15)) + " C150 " + f(z * 38) + " 220 " + f(z * 36) + " 400 " + f(z * 20), c2, 5); };
  return G(x, y, s, arm(-1, "#8f99a6", "#c9d2da") + arm(1, "#aab4c0", "#eef3f6"), rot);
}
function hairB(x, y, L, bend, rot, s) {   // شعرة منتوفة: ممسوكة من فوق (0,0) وبصيلتها تحت
  return G(x, y, s || 1, P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, INK, 11) + P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, NOSEH, 6) + E(bend * 0.55, L + 16, 13, 22, "#fbf3e4", 3) + E(bend * 0.52, L + 32, 8, 7, "#d8392e", 2.4), rot);
}
function scis(x, y, s, rot, op_) {   // مقص طرفه مدوّر، الطرف على اليسار
  var b = function (z) { return '<g transform="rotate(' + f(z * op_ * 15) + ')">' + shape("M6 " + f(-z * 10) + " L-178 " + f(-z * 9) + " A11 11 0 0 " + (z > 0 ? 0 : 1) + " -178 " + f(z * 9) + " L20 " + f(z * 8) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + shape("M0 " + f(-z * 9) + " L120 " + f(z * 24) + " L112 " + f(z * 42) + " L-6 " + f(z * 10) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + '<ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="15"/></g>'; };
  return G(x, y, s, b(-1) + b(1) + circle(0, 0, 9, "#8f99a6", false, 2.6), rot);
}
function trimmer(x, y, s, rot, t) { var v = Math.sin(t * 70) * 1.6; return G(x + v, y, s, R(-6, -17, 60, 34, "#c3ccd3", 3, 8) + [0, 1, 2, 3].map(function (i) { return line(4 + i * 10, -13, 4 + i * 10, 13, INK, 3); }).join("") + shape("M54 -26 C90 -44 300 -44 330 -30 Q346 0 330 30 C300 44 90 44 54 26 Z", "#3f5570", true, 3.2) + R(130, -13, 60, 26, "#7ea04a", 2.6, 13) + circle(176, 0, 10, "#f8f2e4", false, 2), rot); }
// ══ وش من الجنب بيبص يمين. طرف المناخير (200,0)، الفتحة عند (122,26) ══
var PROF = "M-700 -700 L40 -700 C84 -600 92 -480 92 -400 C100 -350 104 -320 98 -292 C90 -262 84 -246 86 -226 C104 -180 156 -96 192 -34 C210 -6 208 22 186 38 C166 52 136 58 108 64 C98 78 98 100 104 118 C112 134 130 142 128 158 C126 168 116 172 110 176 C122 182 126 198 116 212 C104 226 88 232 86 250 C86 274 108 292 106 326 C104 368 66 398 20 402 C-20 406 -50 416 -60 450 C-70 540 -66 700 -60 1100 L-700 1100 Z";
var NHX = 122, NHY = 25;
// o: hair (0..1 طول)، gap (شعرة ناقصة وجرح)، shut، red، wide
function prof(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, SKINB, false, 3.4), i, L = o.hair == null ? 1 : o.hair;
  g += clipD(PROF, '<path d="M-60 460 C-40 400 60 420 120 330 L130 420 L-20 460 L-40 1100 L-120 1100 Z" fill="#dd9f7c" opacity=".65"/><path d="M34 26 C52 -26 110 -34 172 0 C196 12 190 36 160 46 L98 64 C62 62 30 52 34 26 Z" fill="#dd9f7c" opacity=".75"/><path d="M130 206 C90 240 60 226 86 262 L40 262 Z" fill="#dd9f7c" opacity=".7"/><path d="M-700 -700 H20 V1100 H-700 Z" fill="url(#hatch)" opacity=".5"/>');
  // شعر الراس، الودن، العين
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -560 -30 -560 -70 -500 C-96 -440 -110 -330 -150 -260 L-176 -110 L-220 -120 C-240 -200 -300 -240 -320 -100 L-700 0 Z", HK, false, 3.4) + P_("M-40 -640 C-100 -600 -140 -480 -170 -360 M-120 -690 C-190 -620 -220 -500 -236 -380", HKL, 6);
  g += shape("M-300 -170 C-290 -250 -200 -250 -196 -170 C-194 -110 -230 -90 -236 -40 C-240 0 -290 0 -296 -50 Z", SKINB, false, 3.4) + P_("M-276 -160 C-262 -206 -222 -196 -224 -160 C-226 -130 -250 -120 -254 -84", INK, 3);
  g += shape("M-62 -334 C-10 -376 60 -372 90 -340 C92 -326 86 -322 78 -322 C40 -340 -10 -340 -58 -318 Z", HK, false, 2.4);
  if (o.shut) g += P_("M-26 -238 Q20 -214 60 -240", INK, 6) + P_("M-10 -226 l-8 14 M12 -220 l-2 15 M36 -224 l6 14", INK, 3.4) + P_("M-34 -262 q14 6 30 6 M-40 -216 q16 2 26 -6", INK, 3);
  else g += '<path d="M-30 -236 C0 -278 44 -276 62 -262 C66 -244 62 -226 56 -216 C24 -206 -6 -212 -30 -236 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.4"/>' + E(44, -240, 13, 21, "#5a3a22", 2.4) + E(49, -240, 6, 11, "#1a1210", 0) + circle(51, -248, 3.6, "#fff", false, 0) + P_("M-30 -236 C0 -278 44 -278 66 -262", INK, 6) + P_("M50 -270 l14 -12 M34 -274 l10 -15", INK, 3.4);
  if (o.tear) for (i = 0; i < 2; i++) { var p = wrap(t * 0.8 + i / 2, 0, 1); g += op(Math.sin(p * 3.14) * 2, dropS(30 - p * 6, -190 + p * 170, 0.55, "#bfe0ef")); }
  g += P_("M112 176 C70 172 30 " + f(o.shut ? 190 : 162) + " -14 " + f(o.shut ? 206 : 160), INK, 4.4) + P_("M104 120 q-34 16 -70 30", "#c98a6a", 3) + '<path d="M128 158 C90 146 50 148 0 162 C50 168 90 174 112 176 Z" fill="#d98a7a" opacity=".8"/><path d="M110 176 C80 178 50 172 20 168 C50 196 90 214 116 208 Z" fill="#d98a7a" opacity=".8"/>';
  // الفتحة
  g += P_("M50 44 C34 20 44 -16 74 -30", INK, 3.4) + P_("M86 2 q36 -14 72 4", "#b9775a", 3);
  g += '<g transform="rotate(-3 ' + NHX + ' ' + NHY + ')">' + E(NHX, NHY, 50, 17, "#4a171b", 3.2) + '<path d="M76 20 q46 -16 92 2 q-46 -6 -92 -2 Z" fill="#7a2f33"/></g>';
  if (o.glow) g += glowC(NHX, NHY, 90 + 8 * Math.sin(t * 7), "gR", o.glow);
  g += nhairs(t, L, o.gap);
  if (o.gap) g += circle(134, 26, 7 + Math.sin(t * 7), "#d8392e", false, 2) + circle(132, 24, 2, "#fff", false, 0);
  return G(x, y, s, g);
}
function nhairs(t, L, gap) {
  var g = "", g2 = "", i; for (i = 0; i < 15; i++) { if (gap && i === 9) continue; var x0 = 80 + i * 6.1, y0 = 22 + 7 * Math.sin(i * 2.1) + 5 * hash(i), ln = (52 + 26 * hash(i + 5)) * lerp(0.2, 1, L), w = Math.sin(t * 2 + i) * 2.4, dx = (NHX + 8 - x0) * -0.15 + (hash(i + 3) - 0.5) * 26 * L + w, d = "M" + f(x0) + " " + f(y0) + " Q" + f(x0 + dx * 0.2 + (hash(i + 8) - 0.5) * 34 * L) + " " + f(y0 + ln * 0.55) + " " + f(x0 + dx + 6) + " " + f(y0 + ln); g += P_(d, INK, 5.4); g2 += P_(d, NOSEH, 2.8); }
  return g + g2;
}
function NH(x, y, s, dx, dy) { return [x + (NHX + (dx || 0)) * s, y + (NHY + (dy || 0)) * s]; }
// ══ النفق: بنبص من الفتحة لجوه. hk 0..1 كمية الشعر، fall الشعر بيقع، n عدد ══
var TX = 320, TY = 560, THS = [];
(function () { for (var i = 0; i < 74; i++) { var a = i * 2.39996, r = 150 + 520 * Math.pow(hash(i + 11), 0.8); THS.push([a, r, r * (0.42 + 0.26 * hash(i + 31)), (hash(i + 51) - 0.5) * 0.7, hash(i + 71)]); } THS.sort(function (p, q) { return p[1] - q[1]; }); })();
function tunnelBg(t) {
  var s = glowDefs() + bgCol("#d98b84"), i; [[640, "#d98b84"], [520, "#d2807a"], [420, "#c9746f"], [330, "#bd6663"], [250, "#ad5656"], [180, "#984748"], [120, "#7d3538"]].forEach(function (q, j) { var d = "", n = 26, k; for (k = 0; k <= n; k++) { var a = k / n * 6.283, r = q[0] * (1 + 0.05 * Math.sin(a * 5 + j * 1.3) + 0.012 * Math.sin(t * 1.4 + j)); d += (k ? " L" : "M") + f(TX + Math.cos(a) * r) + " " + f(TY + Math.sin(a) * r * 1.08); } s += '<path d="' + d + ' Z" fill="' + q[1] + '" stroke="#8a3f42" stroke-width="1.6" stroke-opacity=".35"/>'; });
  for (i = 0; i < 26; i++) { var a = i * 2.4, r = 190 + 380 * hash(i + 4); s += line(TX + Math.cos(a) * r, TY + Math.sin(a) * r, TX + Math.cos(a) * r * 1.16, TY + Math.sin(a) * r * 1.16, "#f0b3aa", 4, ' opacity=".6"'); }
  return s + '<ellipse cx="' + TX + '" cy="' + TY + '" rx="' + f(78 + 3 * Math.sin(t * 1.4)) + '" ry="' + f(86 + 3 * Math.sin(t * 1.4)) + '" fill="url(#hole)" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
}
function tHairs(t, hk, fall) {
  var s = "", i, n = THS.length; hk = hk == null ? 1 : hk; fall = fall || 0;
  for (i = 0; i < n; i++) {
    var h = THS[i]; if (hash(i + 90) > hk) continue; var fl = clamp(fall * 1.8 - h[4] * 0.8); if (fl >= 1) continue;
    var a = h[0], w = Math.sin(t * 1.6 + i) * 0.03, r = h[1], r2 = r - h[2], x0 = TX + Math.cos(a) * r, y0 = TY + Math.sin(a) * r * 1.05, a2 = a + h[3] + w, x1 = TX + Math.cos(a2) * r2, y1 = TY + Math.sin(a2) * r2 * 1.05, am = a + h[3] * 0.1, rm = r - h[2] * 0.6, xm = TX + Math.cos(am) * rm * 1.02, ym = TY + Math.sin(am) * rm * 1.05, sw = 3 + r / 46, d = "M" + f(x0) + " " + f(y0) + " Q" + f(xm) + " " + f(ym) + " " + f(x1) + " " + f(y1), g = E(x0, y0, sw * 1.1, sw * 0.9, "#8a3f42", 0) + P_(d, INK, sw + 4) + P_(d, NOSEH, sw) + P_(d, "#8a6248", sw * 0.28);
    s += fl > 0 ? op(1 - fl, '<g transform="translate(' + f(Math.sin(i) * 60 * fl) + ' ' + f(520 * fl * fl) + ') rotate(' + f((hash(i) - 0.5) * 80 * fl) + ' ' + f(x0) + ' ' + f(y0) + ')">' + g + '</g>') : g;
  }
  return s;
}
function TP(a, r) { return [TX + Math.cos(a) * r, TY + Math.sin(a) * r * 1.05]; }
// ══ قطاع الراس من الجنب (نفس خطوط الوش) ══
var NPT = [[142, 70], [138, 26], [112, -14], [50, -34], [-30, -34], [-90, -10], [-112, 50], [-112, 150]];   // الأنف → الزور
var TRC = [[-112, 150], [-104, 260], [-74, 350], [-70, 480], [-70, 900]], ESP2 = [[-112, 150], [-118, 260], [-128, 360], [-132, 480], [-132, 900]];
var CAV = "M106 64 L172 46 C190 30 186 -2 170 -28 L98 -152 C66 -194 0 -200 -56 -178 C-116 -154 -142 -104 -144 -40 L-146 190 L-82 200 C-82 160 -84 130 -78 112 C-70 84 -50 66 -20 64 Z";
function sec(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, "#f3cdb0", false, 3.4), i; g += '<path d="' + PROF + '" fill="url(#hatch)" opacity=".4"/>';
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -580 -60 -640 -160 -640 L-700 -640 Z", HK, false, 3.4);
  // جمجمة ومخ
  var B = "M56 -340 C70 -470 -20 -590 -200 -600 C-420 -600 -520 -440 -500 -280 C-480 -160 -380 -140 -300 -150 C-240 -160 -230 -210 -180 -226 C-100 -240 10 -250 56 -340 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="44"/><path d="' + B + '" fill="' + BONEC + '" stroke="' + BONEC + '" stroke-width="37"/>' + shape(B, "#efc2b8", true, 2.6);
  g += P_("M-10 -400 q-40 -40 -80 -6 q-30 26 -60 -8 M-40 -500 q-40 -30 -76 6 q-30 24 -60 -10 M-140 -330 q-30 -36 -66 -6 q-30 24 -60 -6 M-240 -520 q-40 -20 -66 14 q-24 26 -60 0 M-260 -420 q-36 -30 -70 4 q-26 22 -56 0 M-320 -300 q-30 -26 -60 0 M-30 -310 q-30 -20 -56 4", "#c5877b", 5);
  // العضم بتاع الوش والأنف
  g += shape("M94 -330 C104 -300 92 -250 90 -222 L106 -186 L84 -170 C40 -214 -60 -220 -120 -196 L-170 -150 L-190 -210 C-120 -240 0 -250 40 -300 Z", BONEC, true, 2.6);
  // جيوب: جبهي ووتدي
  var sk = o.sin || 0, pl = 0.5 + 0.5 * Math.sin(t * 5);
  g += shape("M70 -330 C88 -330 88 -290 78 -262 C70 -244 54 -254 54 -276 C52 -300 56 -326 70 -330 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6) + shape("M-118 -204 C-150 -214 -178 -200 -178 -178 C-176 -156 -140 -152 -122 -164 C-108 -174 -104 -196 -118 -204 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6);
  if (sk) g += glowC(70, -292, 50 + 10 * pl, "gB", sk) + glowC(-144, -182, 60 + 10 * pl, "gB", sk);
  // فقرات
  for (i = 0; i < 12; i++) g += R(-262 + Math.min(i, 5) * 5, -100 + i * 72, 66, 58, BONEC, 2.6, 12) + E(-280 + Math.min(i, 5) * 5, -70 + i * 72, 12, 20, BONEC, 2);
  // قصبة ومريء
  g += tube(ESP2.slice(1), 26, "#e2a497") + tube(TRC, 44, AIRL); for (i = 0; i < 9; i++) g += P_("M" + (-92 + (i ? 0 : -4)) + " " + (400 + i * 54) + " q22 9 44 0", "#c9b08a", 6);
  // لسان وفك وحنك
  g += shape("M100 172 C60 118 0 104 -50 126 C-84 146 -88 200 -74 262 L20 300 C70 280 100 230 100 172 Z", "#d97f7c", true, 2.8) + shape("M100 190 C112 250 92 300 50 330 L10 318 C50 296 72 250 78 192 Z", BONEC, true, 2.6) + R(84, 150, 17, 34, "#fff", 2.4, 5);
  // تجويف الأنف
  g += shape(CAV, MUCO, true, 3) + '<g transform="translate(6 -6) scale(.93 .95)">' + '<path d="' + CAV + '" fill="' + AIRL + '"/></g>';
  if (o.warm) { var id = "wg" + (++CLIPN); g += '<linearGradient id="' + id + '" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7fb6e6"/><stop offset=".5" stop-color="#f0c9a0"/><stop offset="1" stop-color="#ee8a4a"/></linearGradient><g transform="translate(6 -6) scale(.93 .95)" opacity="' + f(0.75 * o.warm) + '"><path d="' + CAV + '" fill="url(#' + id + ')"/></g>'; }
  [["M96 -112 C40 -140 -30 -134 -76 -112 C-60 -92 40 -92 88 -100 Z"], ["M126 -72 C60 -100 -40 -96 -92 -66 C-70 -46 60 -44 116 -56 Z"], ["M116 20 C60 -12 -40 -12 -92 22 C-70 46 60 48 106 38 Z"]].forEach(function (q, j) { g += shape(q[0], "#dd8b80", true, 2.6) + P_(["M70 -114 C20 -126 -20 -122 -50 -112", "M96 -72 C40 -86 -20 -82 -60 -68", "M84 14 C40 0 -20 0 -60 18"][j], "#f3b9ae", 5); });
  g += shape("M106 62 L-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 L96 90 Z", BONEC, true, 2.8) + shape("M-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 Z", "#dd8b80", true, 2.6) + R(84, 90, 17, 34, "#fff", 2.4, 5);
  if (o.muc) g += P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", INK, 13) + P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", MUC, 9);
  // الشعر عند الباب
  for (i = 0; i < 11; i++) { var u = i / 10, w = Math.sin(t * 2 + i) * 2, l = i % 2; var ax = l ? 174 - u * 4 : 108 + u * 10, ay = l ? 44 - u * 60 : 58 - u * 66, bx = ax + (l ? -30 : 30); if (o.hair !== 0) g += P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), INK, 4) + P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), NOSEH, 2); }
  g += o.over || "";
  return G(x, y, s, g);
}
function chev(P, t, n, sp, col, k, wd) { var r = "", i; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), A = along(P, p), B = along(P, Math.min(1, p + 0.012)), A0 = p > 0.985 ? along(P, p - 0.012) : A, B0 = p > 0.985 ? A : B, h = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 57.3; r += op((k == null ? 1 : k) * Math.min(1, Math.sin(p * 3.14) * 2.6), G(A[0], A[1], 1, P_("M-16 0 H4 M-4 -9 L8 0 L-4 9", typeof col === "function" ? col(p) : col, wd || 6), h)); } return r; }
// ══ بطانة الأنف من قريب: خلايا، أهداب، مخاط ══
function epi(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#f7e6d6") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>', i, sp = o.sp || 0, my = 610, j;
  for (i = 0; i < 6; i++) s += P_("M" + f(wrap(60 + i * 150 - t * 60, -100, 740)) + " " + (300 + (i * 67) % 230) + " q-26 -14 -52 0 t-52 0", "#a9c3d6", 5);
  // الخلايا
  for (i = -4; i < 12; i++) { var cx = i * 76 + 10; s += shape("M" + cx + " 760 Q" + (cx + 38) + " 748 " + (cx + 76) + " 760 L" + (cx + 74) + " 1000 Q" + (cx + 38) + " 1016 " + (cx + 2) + " 1000 Z", i % 4 === 2 ? "#e9c98a" : "#eba79c", true, 2.8) + (i % 4 === 2 ? [[24, 800], [50, 812], [32, 838], [54, 856]].map(function (q) { return circle(cx + q[0], q[1], 13, MUC, false, 2); }).join("") : "") + E(cx + 38, 930, 17, 23, "#b85f5a", 2.4); }
  s += R(-900, 1004, 2440, 900, "#d98b84", 3) + P_("M-300 1040 q80 -20 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0", "#d8483c", 12);
  // المخاط
  var top = "M-300 1000", d = "M-300 " + my, x; for (x = -300; x <= 940; x += 20) d += " L" + x + " " + f(my + 9 * Math.sin(x / 60 + t * 2.4) + 5 * Math.sin(x / 23 + t * 3.3));
  s += '<path d="' + d + ' L940 716 L-300 716 Z" fill="' + MUC + '" stroke="' + INK + '" stroke-width="3" opacity=".96"/><path d="' + d + '" stroke="#f3f3c4" stroke-width="7" fill="none" transform="translate(0 13)"/>';
  for (i = 0; i < 14; i++) s += E(wrap(i * 74 - t * 60 * sp, -100, 740), 650 + (i * 37) % 52, 11 + 7 * hash(i), 5, "#eeefb4", 0);
  // الأهداب
  for (i = -4; i < 12; i++) if (((i % 4) + 4) % 4 !== 2) for (j = 0; j < 7; j++) { x = i * 76 + 18 + j * 10; var a = Math.sin(t * 7 * (sp ? 1 : 0.35) + x / 46) * 20 - 6 * sp; s += P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", INK, 6) + P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", "#f6c7bb", 3.2); }
  return s;
}
// ══ قطاع الجلد جوه المناخير: pull 0..1 شعرة رقم 3 بتطلع ══
var SKY = 520;
function skinS(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#dbe7ee"), i, sw = o.swell || 0, PX = 318, top = "M-300 " + SKY + " C100 " + (SKY - 6) + " 180 " + SKY + " 220 " + f(SKY - 6 * sw) + " C260 " + f(SKY - 30 * sw) + " 280 " + f(SKY - 120 * sw) + " " + (PX + 10) + " " + f(SKY - 122 * sw) + " C380 " + f(SKY - 120 * sw) + " 400 " + f(SKY - 30 * sw) + " 440 " + f(SKY - 6 * sw) + " C500 " + SKY + " 700 " + (SKY + 4) + " 940 " + SKY;
  s += '<rect x="-900" y="-900" width="2440" height="1500" fill="url(#hatch)" opacity=".25"/>';
  s += shape(top + " V1300 H-300 Z", "#e9a79c", true, 3) + P_(top, INK, 30) + P_(top, "#f3c9a8", 25);
  s += R(-300, 860, 1240, 700, "#efd28c", 3); for (i = 0; i < 46; i++) s += circle(-60 + (i * 97) % 780, 892 + Math.floor(i / 8) * 40 + 14 * hash(i), 18 + 10 * hash(i + 3), "#f7e2a8", false, 2);
  s += P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", INK, 17) + P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", "#c9453c", 12) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", INK, 17) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", "#5f7fae", 12);
  if (sw) s += glowC(PX - 10, 600, 230 + 12 * Math.sin(t * 6), "gR", sw * 0.75);
  for (i = 0; i < 9; i++) {
    var x0 = -122 + i * 110, me = i === 4, bx = x0 - 46, by = 770, hy = SKY - 150 - 30 * hash(i + 2), tx = x0 + 44 + 10 * Math.sin(t * 1.6 + i), pk = me ? (o.pull || 0) : 0, col = me && pk > 0.05 ? mix("#f6d9bd", "#b3241c", clamp(pk * 2)) : "#f6d9bd", yo = me ? -122 * sw : 0;
    s += shape("M" + (x0 - 17) + " " + f(SKY - 8 + yo) + " L" + (bx - 20) + " " + (by - 14) + " C" + (bx - 28) + " " + (by + 30) + " " + (bx + 24) + " " + (by + 32) + " " + (bx + 18) + " " + (by - 10) + " L" + (x0 + 17) + " " + f(SKY - 8 + yo) + " Z", col, false, 2.8);
    if (pk >= 1) { s += circle(bx, by + 4, 12, "#7a1410", false, 2); continue; }
    var dx = 330 * pk * 0.42, dy = -620 * pk; s += G(dx, dy, 1, P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), INK, 13) + P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), NOSEH, 8) + E(bx - 1, by + 4, 14, 20, "#fbf3e4", 2.8) + E(bx - 3, by + 18, 8, 7, "#d8392e", 2)); if (me && o.tw) s += tweezB(tx + dx, hy + dy + 10, 1.15, -62, 0);
  }
  if (sw) s += E(PX + 10, SKY - 112 * sw, 34 * sw, 24 * sw, "#f6e9a8", 2.6);
  return s;
}
// ══ الوش من قدام ══
// o: mood (calm|wince|smile|worry)، hair (شعر باين من الفتحة 0..1)، look
function manF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", g = "", bl = wrap(t, 0, 3.1) < 0.12;
  g += shape("M-62 176 C-130 236 -300 246 -340 420 L-360 900 L360 900 L340 420 C300 246 130 236 62 176 Z", TEE, true, 3.4) + shape("M-66 150 L-70 228 C-50 290 50 290 70 228 L66 150 Z", SKINB, false, 3.2) + '<path d="M-66 178 C-30 226 40 226 66 178 L68 214 C30 250 -40 246 -68 214 Z" fill="#dd9f7c" opacity=".75"/>' + P_("M-86 222 C-54 306 54 306 86 222", INK, 13) + P_("M-86 222 C-54 306 54 306 86 222", TEED, 9);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 144 + " -40 C" + z * 182 + " -66 " + z * 188 + " -10 " + z * 170 + " 30 C" + z * 162 + " 52 " + z * 146 + " 46 " + z * 142 + " 30 Z", SKINB, false, 3.2) + P_("M" + z * 154 + " -28 q" + z * 18 + " 10 " + z * 6 + " 40", INK, 2.6); });
  g += shape("M0 -210 C100 -210 156 -140 152 -30 C150 50 132 116 92 164 C64 196 30 206 0 206 C-30 206 -64 196 -92 164 C-132 116 -150 50 -152 -30 C-156 -140 -100 -210 0 -210 Z", SKINB, false, 3.4);
  g += '<path d="M152 -40 C150 50 132 116 92 164 C64 196 30 206 0 206 C70 180 116 100 118 -20 Z" fill="#dd9f7c" opacity=".55"/><path d="M-96 120 C-60 176 60 176 96 120 C84 176 50 204 0 204 C-50 204 -84 176 -96 120 Z" fill="' + HK + '" opacity=".13"/>';
  // شعر الراس
  g += shape("M-156 -30 C-176 -120 -164 -220 -90 -256 C-20 -296 110 -290 146 -220 C172 -170 166 -90 156 -30 C146 -60 144 -110 126 -140 C70 -128 0 -150 -40 -172 C-70 -150 -120 -140 -134 -108 C-144 -84 -148 -50 -156 -30 Z", HK, false, 3.4) + P_("M-110 -210 C-60 -254 20 -262 80 -240 M-60 -206 C0 -236 60 -230 110 -196 M-130 -160 C-120 -180 -110 -190 -96 -198", HKL, 6);
  [-1, 1].forEach(function (z) {
    var L_ = o.look || [Math.sin(t * 1.1) * 3, 0];
    if (md === "wince" && z > 0 || bl) g += P_("M" + (z * 64 - 26) + " -14 q26 " + (md === "wince" ? -14 : 14) + " 52 0", INK, 6) + (md === "wince" ? P_("M" + z * 96 + " -30 l14 -8 M" + z * 98 + " -14 l16 0 M" + z * 96 + " 0 l14 8", INK, 3) : "");
    else if (md === "wince") g += P_("M" + (z * 64 - 26) + " -14 q26 -14 52 0", INK, 6) + P_("M" + z * 96 + " -30 l-14 -8 M" + z * 98 + " -14 l-16 0", INK, 3);
    else g += '<path d="M' + (z * 64 - 31) + ' -12 Q' + z * 64 + ' -46 ' + (z * 64 + 31) + ' -12 Q' + z * 64 + ' 12 ' + (z * 64 - 31) + ' -12 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(z * 64 + L_[0], -15 + L_[1], 13, "#5a3a22", false, 2) + circle(z * 64 + L_[0], -15 + L_[1], 6, "#1a1210", false, 0) + circle(z * 64 + L_[0] + 4, -20 + L_[1], 3.4, "#fff", false, 0) + P_("M" + (z * 64 - 31) + " -12 Q" + z * 64 + " -48 " + (z * 64 + 31) + " -12", INK, 5);
    var up = md === "worry" ? 10 : 0, dn = md === "wince" ? 12 : 0;
    g += shape("M" + z * 30 + " " + (-54 - up + dn) + " Q" + z * 70 + " " + (-82 + dn * 0.5) + " " + z * 106 + " " + (-50 + up * 0.6) + " Q" + z * 70 + " " + (-66 + dn * 0.5) + " " + z * 32 + " " + (-40 - up + dn) + " Z", HK, false, 2);
  });
  // الأنف
  g += P_("M-16 -24 C-20 10 -26 34 -36 48 C-44 66 -28 78 -16 72 Q0 84 16 72 C28 78 44 66 36 48", INK, 3.4) + '<path d="M14 -20 C18 14 30 34 36 50 C40 66 26 74 14 70 C22 50 14 10 14 -20 Z" fill="#dd9f7c" opacity=".6"/>' + E(-18, 66, 11, 7, "#4a171b", 2.4) + E(18, 66, 11, 7, "#4a171b", 2.4);
  if (o.hair) [-1, 1].forEach(function (z) { for (var i = 0; i < 5; i++) { if (o.gone && z > 0 && i === 2) continue; g += P_("M" + (z * 18 - 8 + i * 4) + " 66 q" + (i - 2) * 1.6 + " 9 " + f((i - 2) * 2.6 + Math.sin(t * 3 + i)) + " " + f((13 + 6 * hash(i + z)) * o.hair), NOSEH, 2.6); } });
  if (md === "wince") g += shape("M-44 118 Q0 104 44 118 Q46 142 0 140 Q-46 142 -44 118 Z", "#fff", false, 3) + P_("M-22 114 V138 M0 110 V140 M22 114 V138 M-44 128 H44", INK, 2.4);
  else if (md === "smile") g += shape("M-48 112 Q0 128 48 112 Q34 152 0 152 Q-34 152 -48 112 Z", "#8a3b3b", false, 3) + shape("M-40 115 Q0 129 40 115 L36 126 Q0 138 -36 126 Z", "#fff", false, 0);
  else g += P_(md === "worry" ? "M-34 132 Q0 118 34 132" : "M-36 124 Q0 134 36 124", INK, 5) + P_("M-16 146 q16 6 32 0", "#c98a6a", 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ رئتين ══
function lungs(x, y, s, t, o) {
  o = o || {}; var b = 1 + 0.03 * Math.sin(t * 2.4), g = "", c = o.sick ? "#e08a84" : "#f1b3ab", i;
  var L = "M-24 -60 C-60 -120 -120 -70 -140 10 C-160 90 -160 160 -130 170 C-90 180 -40 150 -30 110 C-24 70 -20 0 -24 -60 Z";
  [1, -1].forEach(function (z) { g += '<g transform="scale(' + f(z * b) + ' ' + f(b) + ')">' + shape(L, c, true, 3) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", INK, o.sick ? 10 : 13) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", o.sick ? "#d8392e" : "#f8e6d8", o.sick ? 5 : 8) + '</g>'; });
  g += tube([[0, -170], [0, -62]], 24, AIRL); for (i = 0; i < 4; i++) g += P_("M-12 " + (-156 + i * 24) + " q12 6 24 0", "#c9b08a", 5);
  for (i = 0; i < (o.n || 0); i++) { var p = wrap(t * 0.24 + i / o.n, 0, 1), z = i % 2 ? 1 : -1, q = along([[0, -180], [0, -70], [z * 60, 10], [z * (70 + 40 * hash(i)), 60 + 70 * hash(i + 4)]], p); g += part(i, q[0], q[1], 0.5, t * 60 + i * 40); }
  return G(x, y, s, g);
}
// بانيو أيزومتري مليان هوا
function tub(x, y, s, t, i) { return G(x, y, s, shape("M-92 -8 L10 -54 L96 -14 L-6 34 Z", "#f8f6ee", false, 3) + shape("M-92 -8 L-6 34 L-6 82 L-84 42 Z", "#cfd6da", true, 3) + shape("M96 -14 L-6 34 L-6 82 L90 32 Z", "#e6ebec", false, 3) + shape("M-72 -8 L10 -44 L78 -13 L-6 24 Z", "#a9d3ea", false, 2.4) + P_("M-34 -8 q14 -12 28 -4 t28 -4 M-14 8 q14 -10 26 -3", "#fff", 4.4) + G(0, -34 - 8 * Math.abs(Math.sin(t * 2 + i)), 1, op(0.8, P_("M-20 0 q10 -10 20 0 t20 0", "#6fa9c9", 4)))); }
// ══ رسومات «الجلدة اللي جنب الضفر»: fingA() صباع كبير بضفر وجلدة، pinch() صباعين بيشدوا، skinH() قطاع الجلد، manK() راجل جديد (والدكتور)، clipN() قصافة ══
var SK1 = "#f0c09c", SK2 = "#d99a76", SK3 = "#c27f5e", NAILC = "#f4c9bd", DRY = "#ecd3a2", DRYD = "#cda96c", RAW = "#d8392e", RAWD = "#9c2218", NRV = "#f2c14e", KNIT = "#b5583a", KNITD = "#8d4029", CURLH = "#5a3826", CURLL = "#8a5c40", WALLB = "#d5dfe3";
function defsN() { return glowDefs() + '<defs><radialGradient id="gY"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd24a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient><linearGradient id="fgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfae"/><stop offset=".6" stop-color="#eeb993"/><stop offset="1" stop-color="#cf8c68"/></linearGradient><linearGradient id="nlA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe0d8"/><stop offset=".55" stop-color="#f1bdb0"/><stop offset="1" stop-color="#dc9a8c"/></linearGradient></defs>'; }
function wallN(c, t) { var s = defsN() + bgCol(c || WALLB), i; for (i = -9; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#b9c9cf", 2.4) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#b9c9cf", 2.4); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>'; }
function plainN(c) { return defsN() + bgCol(c) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".28"/>'; }
// شريط الجلد: القاعدة (0,0) والطرف على +x. red احمرار القاعدة، cut الطرف مقصوص
function strip(L, w, bend, red, cut) {
  if (cut > 0.5) return shape("M0 " + f(-w / 2) + " L" + f(L * (1 - cut)) + " " + f(-w * 0.42) + " L" + f(L * (1 - cut)) + " " + f(w * 0.42) + " L0 " + f(w / 2), "#eab48e", false, 3.2); if (cut) { bend *= 1 - cut; L *= 1 - cut; } var h = w / 2, e = L, y = bend, tip = cut ? "L" + f(e) + " " + f(y + h * 0.5) : "L" + f(e + 13) + " " + f(y - h * 0.3) + " L" + f(e + 3) + " " + f(y) + " L" + f(e + 16) + " " + f(y + h * 0.3) + " L" + f(e - 2) + " " + f(y + h * 0.66);
  var d = "M0 " + f(-h) + " C" + f(L * 0.35) + " " + f(-h * 1.05) + " " + f(L * 0.7) + " " + f(y - h) + " " + f(e) + " " + f(y - h * 0.62) + " " + tip + " C" + f(L * 0.7) + " " + f(y + h * 0.9) + " " + f(L * 0.35) + " " + f(h * 1.1) + " 0 " + f(h) + " Z", id = "sg" + (++CLIPN);
  return '<linearGradient id="' + id + '"><stop offset="0" stop-color="' + (red > 0 ? mix("#eab08a", RAW, clamp(red)) : "#eab48e") + '"/><stop offset="' + f(0.3 + 0.3 * red) + '" stop-color="' + DRY + '"/><stop offset="1" stop-color="#f4e6c4"/></linearGradient>' + '<path d="' + d + '" fill="url(#' + id + ')"/>' + P_(d.replace(' Z', ''), INK, 3.4, ' stroke-linejoin="round"') + P_("M" + f(L * 0.12) + " " + f(-h * 0.35) + " C" + f(L * 0.4) + " " + f(-h * 0.4) + " " + f(L * 0.7) + " " + f(y - h * 0.4) + " " + f(e * 0.93) + " " + f(y - h * 0.2) + " M" + f(L * 0.2) + " " + f(h * 0.3) + " C" + f(L * 0.4) + " " + f(h * 0.35) + " " + f(L * 0.65) + " " + f(y + h * 0.3) + " " + f(e * 0.86) + " " + f(y + h * 0.2), DRYD, 2.4);
}
// ══ الصباع الكبير: طرفه يمين، والضفر قدامنا، والجلدة فوق عند الحرف ══
// o: tear 0..1، ang زاوية الجلدة، len، cut، none (من غير جلدة)، wound، swell، pus، crack، glow، wet
var FGP = "M-1100 -112 C-500 -118 -300 -116 -160 -106 C-90 -100 -10 -118 80 -118 C196 -116 288 -72 292 2 C288 82 200 126 86 126 C-10 126 -80 114 -160 116 C-300 124 -500 126 -1100 126 Z", NLP = "M34 -70 C90 -84 170 -82 216 -70 C242 -40 242 46 218 74 C160 86 90 86 36 76 C12 40 12 -36 34 -70 Z";
function rootA(o) { return [78 - 104 * (o.tear || 0), -88 - 6 * (o.tear || 0)]; }
function tipA(x, y, s, o) { var r = rootA(o), a = (o.ang == null ? -48 : o.ang) * Math.PI / 180, L = (o.len || 84) + 96 * (o.tear || 0); return [x + (r[0] + Math.cos(a) * L) * s, y + (r[1] + Math.sin(a) * L) * s]; }
function fingA(x, y, s, t, o) {
  o = o || {}; var g = "", tr = o.tear || 0, r = rootA(o), sw = o.swell || 0, i, wd = o.wound == null ? tr : o.wound;
  if (sw) g += shape("M-60 -100 C-30 " + f(-108 - 52 * sw) + " 110 " + f(-112 - 56 * sw) + " 150 -100 Z", "#e88a72", false, 3.4);
  g += shape(FGP, "url(#fgA)", false, 3.6);
  if (sw) g += clipD(FGP, glowC(40, -80, 190 + 10 * Math.sin(t * 6), "gR", 0.85 * sw)) + '<path d="M-54 -96 C-20 ' + f(-102 - 48 * sw) + ' 104 ' + f(-106 - 52 * sw) + ' 144 -96 Z" fill="#e2664f" opacity="' + f(0.85 * sw) + '"/>';
  g += clipD(FGP, '<path d="M-1100 70 C-300 80 60 110 292 10 L292 200 H-1100 Z" fill="url(#hatch)" opacity=".7"/>') + P_("M-214 -98 q-16 60 -4 128 M-196 -100 q-14 62 -2 134 M-176 -96 q-10 50 -2 104 M-560 -106 q-18 90 0 214 M-532 -106 q-16 90 0 214", SK3, 4);
  if (o.crack) for (i = 0; i < 9; i++) g += op(o.crack, P_("M" + (-150 + i * 40) + " " + (i % 2 ? 98 : -98 + (i > 4 ? 6 : 0)) + " l12 " + (i % 2 ? -14 : 14) + " l-4 " + (i % 2 ? -10 : 10) + " l12 " + (i % 2 ? -10 : 10), "#a8573c", 3.2));
  g += '<path d="' + NLP + '" fill="none" stroke="' + SK3 + '" stroke-width="17" opacity=".75"/>' + shape(NLP, "url(#nlA)", false, 3.4) + clipD(NLP, '<path d="M204 -100 C222 -40 222 40 204 100 H300 V-100 Z" fill="#fffaf0" stroke="#c9a08e" stroke-width="2"/><ellipse cx="18" cy="2" rx="36" ry="46" fill="#fff" opacity=".45"/><path d="M60 -56 C100 -64 150 -64 180 -58" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/>');
  g += P_("M20 -64 C6 -30 6 36 22 70", SK3, 6);
  if (wd > 0) { var wx = r[0] - 14 - (o.wound != null ? 80 * wd : 0); g += shape("M" + f(wx) + " -92 C" + f(wx + 20) + " -108 70 -110 100 -92 C70 -76 " + f(wx + 20) + " -78 " + f(wx) + " -92 Z", RAW, false, 2.8) + P_("M" + f(wx + 18) + " -93 C40 -99 60 -99 82 -93", "#f28a78", 4); }
  if (o.pus) g += G(44, -106 - 34 * sw, o.pus, E(0, 0, 44, 20, "#f8edb4", 3) + E(-12, -6, 14, 5, "#fff", 0));
  if (!o.none) g += G(r[0], r[1], 1, strip((o.len || 84) + 96 * tr, 27, 7 * Math.sin(t * 2.3), Math.min(1, tr * 2) + (o.red || 0), o.cut), o.ang == null ? -48 + 3 * Math.sin(t * 2) : o.ang);
  if (o.glow) g += glowC(r[0], r[1], 90 + 12 * Math.sin(t * 8), "gR", o.glow);
  return G(x, y, s, g + (o.over || ""), o.rot || 0);
}
// نجمة وجع
function ouch(x, y, r, t, k) { if (k <= 0) return ""; var g = "", i; for (i = 0; i < 9; i++) { var a = i / 9 * 6.283 + 0.2, p = 0.8 + 0.2 * Math.sin(t * 14 + i * 2); g += P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), INK, 11) + P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), "#ffb52e", 6); } return op(k, G(x, y, 1, g)); }
// صباعين ماسكين نقطة (0,0) وجايين من +x
function pinch(x, y, s, rot, gap) {
  gap = gap || 0; var d = "M-14 4 C-18 -50 34 -92 120 -94 C260 -98 400 -104 1100 -120 L1100 40 C400 34 260 30 130 28 C60 28 -8 34 -14 4 Z", nl = "M2 -34 C14 -66 50 -84 96 -84 C104 -70 104 -50 96 -40 C60 -38 30 -30 8 -16 C0 -20 0 -28 2 -34 Z";
  var F = function (z) { return '<g transform="translate(0 ' + f(z * gap) + ') rotate(' + (z > 0 ? 15 : -9) + ') scale(1 ' + (z > 0 ? -1.08 : 1) + ')">' + shape(d, z > 0 ? "#e9b18b" : "url(#fgA)", false, 3.6) + shape(nl, "url(#nlA)", false, 2.8) + '<path d="M2 -34 C14 -66 50 -84 96 -84 C70 -76 34 -56 14 -20 L8 -16 C0 -20 0 -28 2 -34 Z" fill="#fffaf0"/>' + P_("M236 -92 q14 30 4 60 M256 -92 q14 30 4 60 M276 -92 q12 24 4 48", SK3, 4) + '</g>'; };
  return G(x, y, s, F(1) + F(-1), rot);
}
// ══ قطاع الجلد. سطحه SYH. o: root مكان الجذر (بيتحرك شمال مع السلخ)، dep العمق 0..1، ang، len، cut، none، glow (الأعصاب)، red، pulse، blood، over (فوق الطبقات) ══
var SYH = 540, XD = 452;
var TRX = [-150, -50, 50, 150, 250, 350, 450, 550, 650, 750, 850];
function treeN(x, t, k, wob) {
  var by = SYH + 238, tips = [[-40, 92], [-19, 74], [2, 66], [22, 76], [42, 94]], o1 = "", i, w = (wob || 0);
  var d = "M" + (x - 40) + " " + by + " C" + (x - 20) + " " + (by - 40) + " " + (x - 4) + " " + (by - 60) + " " + x + " " + (by - 92), P = tips.map(function (q, j) { var xx = x + q[0] + w * Math.sin(t * 22 + j * 2), yy = SYH + q[1]; return [xx, yy, "M" + x + " " + (by - 90 + (j === 2 ? 0 : 14 - Math.abs(j - 2) * 14)) + " Q" + f(x + q[0] * 0.75) + " " + f(by - 104) + " " + f(xx) + " " + f(yy)]; });
  o1 += P_(d, INK, 15); P.forEach(function (q) { o1 += P_(q[2], INK, 10); }); o1 += P_(d, NRV, 9.5); P.forEach(function (q) { o1 += P_(q[2], NRV, 5.4); });
  P.forEach(function (q, j) { if (k > 0) o1 += glowC(q[0], q[1], 32 + 8 * Math.sin(t * 11 + j), "gY", k); o1 += circle(q[0], q[1], 7.5, k > 0.4 ? "#fff0a0" : "#f7d571", false, 2.4); });
  return o1;
}
function skinH(t, o) {
  o = o || {}; var rx = o.root == null ? 372 : o.root, dp = o.dep || 0, d = lerp(16, 124, dp), S = SYH, i, j, s = defsN() + bgCol(o.bg || "#dbe7ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>';
  s += o.back || "";
  var wv = "M-400 " + S, x; for (x = -380; x < rx - 10; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var TRO = o.heal ? " L" + XD + " " + S : " L" + f(rx) + " " + S + " C" + f(rx + 4) + " " + f(S + d * 0.5) + " " + f(rx + 2) + " " + f(S + d) + " " + f(rx + 26) + " " + f(S + d) + " C" + f(lerp(rx, XD, 0.55)) + " " + f(S + d * 0.96) + " " + f(XD - 34) + " " + f(S + d * 0.55) + " " + XD + " " + S; wv += TRO;
  for (x = XD + 40; x < 1100; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var full = wv + " V1700 H-400 Z", g = R(-400, S - 40, 1600, 80, "#f5dfb8", 0);
  g += '<path d="M-400 ' + (S + 24) + ' H1100 V' + (S + 112) + ' H-400 Z" fill="#eeab98"/>';
  for (j = 0; j < 3; j++) for (i = 0; i < 42; i++) { x = -390 + i * 36 + (j % 2) * 18; g += E(x, S + 36 + j * 25, 17, 11 + j, ["#f6c9b4", "#efaf9c", "#dd8a7a"][j], 1.8) + E(x, S + 36 + j * 25, 5, 4, "#a8483f", 0); }
  g += '<path d="M-400 ' + (S + 104) + ' ' + Array.apply(null, Array(38)).map(function (_, k) { return "q20 " + (k % 2 ? -16 : 16) + " 40 0"; }).join(" ") + ' V' + (S + 380) + ' H-400 Z" fill="#dc7f69" stroke="' + INK + '" stroke-width="2.6"/>';
  for (i = 0; i < 34; i++) g += P_("M" + f(-120 + (i * 137) % 900) + " " + f(S + 140 + (i * 53) % 190) + " q14 -8 26 2", "#bf5c4c", 3.4);
  g += R(-400, S + 372, 1600, 900, "#efcf86", 3); for (i = 0; i < 66; i++) g += circle(-90 + (i % 13) * 66 + (Math.floor(i / 13) % 2) * 33, S + 402 + Math.floor(i / 13) * 50, 31, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var q = "M-400 " + y + " C-200 " + (y - 26) + " -60 " + (y + 24) + " 120 " + y + " S420 " + (y - 22) + " 640 " + y + " S900 " + (y + 20) + " 1100 " + y, r = P_(q, INK, 31) + P_(q, c, 25) + P_(q, l, 5); for (var k = 0; k < 9; k++) { var xx = wrap(k * 110 + t * 70 * ph, -100, 800); r += E(xx, y + 5 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(S + 294, "#c8372e", "#f0897c", 1) + V(S + 340, "#3f6fa8", "#8fb4dc", -1);
  if (o.red) g += glowC((rx + XD) / 2, S + 90, 260 + 14 * Math.sin(t * 6), "gR", o.red);
  var mn = "M-400 " + (S + 240) + " C-100 " + (S + 226) + " 100 " + (S + 254) + " 320 " + (S + 240) + " S800 " + (S + 228) + " 1100 " + (S + 242); g += P_(mn, INK, 19) + P_(mn, NRV, 13) + P_(mn, "#fbe39a", 3.4);
  TRX.forEach(function (tx) { var near = tx > rx - 60 && tx < XD + 60; g += treeN(tx, t, (o.glow || 0) * (o.all || near ? 1 : 0.15), near ? (o.glow || 0) * 3 : 0); });
  if (o.pulse) for (i = 0; i < 12; i++) { var p = wrap(t * 0.55 + i / 12, 0, 1), bx = [350, 250, 450, 150, 550, 50][i % 6], q = along([[bx, S + 72], [bx, S + 146], [bx - 40, S + 238], [bx - 240, S + 240], [bx - 560, S + 236]], p); g += glowC(q[0], q[1], 26, "gY", o.pulse) + op(o.pulse, circle(q[0], q[1], 8, "#fff", false, 2)); }
  g += o.over || "";
  s += clipD(full, g) + P_(wv, INK, 4);
  if (!o.heal && dp > 0.12) s += '<path d="M' + f(rx) + ' ' + S + TRO.slice(TRO.indexOf(" C")) + '" fill="none" stroke="' + RAW + '" stroke-width="' + f(5 + 6 * dp) + '" stroke-linecap="round"/>';
  if (o.blood) { s += op(o.blood, shape("M" + f(rx + 6) + " " + f(S + d * 0.76) + " Q" + f(rx + 60) + " " + f(S + d * 0.76 - 6 + 4 * Math.sin(t * 4)) + " " + f(rx + 176) + " " + f(S + d * 0.76) + " C" + f(rx + 130) + " " + f(S + d * 0.95) + " " + f(rx + 80) + " " + f(S + d * 0.99) + " " + f(rx + 26) + " " + f(S + d - 1) + " C" + f(rx + 8) + " " + f(S + d - 2) + " " + f(rx + 6) + " " + f(S + d * 0.9) + " " + f(rx + 6) + " " + f(S + d * 0.76) + " Z", "#b81c16", false, 2.8) + P_("M" + f(rx + 30) + " " + f(S + d * 0.83) + " h60", "#ff8a7a", 4)); for (i = 0; i < 4; i++) { var bp = 1 - wrap(t * 0.35 + i / 4, 0, 1), b1 = 1 - bp, B = function (a, b, c, e) { return b1 * b1 * b1 * a + 3 * b1 * b1 * bp * b + 3 * b1 * bp * bp * c + bp * bp * bp * e; }; s += op(o.blood * Math.min(1, bp * 5) * Math.min(1, b1 * 8), circle(B(rx + 26, lerp(rx, XD, 0.55), XD - 34, XD) - 3, B(S + d, S + d * 0.96, S + d * 0.55, S) - 7, 8, "#c8241c", false, 2.2)); } }
  if (!o.none) s += G(rx + (o.ang < -90 ? -30 : 6), o.ang < -90 ? S + 12 : S + d * 0.36, 1, strip((o.len || 176) + (372 - rx) * 0.9, 30 + d * 0.42, o.bend == null ? 8 * Math.sin(t * 2) : o.bend, Math.min(1, dp * 1.6), o.cut), o.ang == null ? -40 + 3 * Math.sin(t * 1.8) : o.ang);
  return s + (o.top || "");
}
function tipH(o, L0) { var rx = o.root == null ? 372 : o.root, d = lerp(16, 124, o.dep || 0), L = (o.len || 176) + (372 - rx) * 0.9, a = (o.ang == null ? -40 : o.ang) * Math.PI / 180; return [rx + 6 + Math.cos(a) * L * (L0 || 1), SYH + d * 0.36 + Math.sin(a) * L * (L0 || 1)]; }
// دايرة منقطة ومعاها كارت بسهم
function mark(px, py, r, tx, ty, txt, col, k, sz) { if (k <= 0) return ""; var q = clamp(k); return op(q, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="5" stroke-dasharray="15 9"/>' + P_("M" + f(px + (tx > px ? 1 : -1) * r * 0.7) + " " + f(py + (ty > py ? 1 : -1) * r * 0.7) + " L" + f(tx) + " " + f(ty), INK, 4)) + tag(txt, tx, ty, k, col || ORANGE, sz || 36); }
// ══ راجل جديد: شعر بني كيرلي، دقن خفيفة، سويتر طوبي. doc: الدكتور (شعر رمادي، نضارة، بالطو) ══
function manK(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", D = o.doc, g = "", bl = wrap(t, 0, 3.3) < 0.12, L_ = o.look || [3 * Math.sin(t * 1.1), 6], h1 = D ? "#a9a8a4" : CURLH, h2 = D ? "#d4d2cc" : CURLL, top = D ? "#f6f3ea" : KNIT, i;
  g += shape("M-70 176 C-150 226 -290 250 -330 420 L-350 1100 H350 L330 420 C290 250 150 226 70 176 Z", top, true, 3.6) + shape("M-62 140 L-66 220 C-40 276 40 276 66 220 L62 140 Z", SK1, false, 3.2) + '<path d="M-64 172 C-30 222 36 222 64 172 L66 212 C36 246 -36 246 -66 212 Z" fill="' + SK2 + '"/>';
  if (D) g += shape("M-70 214 L-20 420 L0 330 L20 420 L70 214 C40 276 -40 276 -70 214 Z", "#6fa3a8", true, 3) + P_("M-72 206 L-130 330 L-84 350 L0 560 L84 350 L130 330 L72 206", INK, 3.4) + P_("M-90 240 C-110 420 -40 470 -50 540 M92 240 C120 380 90 420 96 470", "#3d4a5c", 8) + circle(96, 486, 17, "#b9c3ca", false, 3);
  else { g += P_("M-84 214 C-56 292 56 292 84 214", INK, 30) + P_("M-84 214 C-56 292 56 292 84 214", KNITD, 23); for (i = 0; i < 9; i++) g += P_("M" + (-240 + i * 60) + " " + (380 + (i % 2) * 10) + " v700", KNITD, 3); }
  [-1, 1].forEach(function (z) { g += shape("M" + z * 142 + " -30 C" + z * 178 + " -58 " + z * 186 + " -6 " + z * 168 + " 34 C" + z * 158 + " 54 " + z * 144 + " 44 " + z * 140 + " 28 Z", SK1, false, 3.2) + P_("M" + z * 154 + " -20 q" + z * 16 + " 12 " + z * 4 + " 38", SK3, 3.4); });
  g += shape("M0 -200 C108 -200 156 -130 150 -20 C148 70 120 150 60 186 C24 204 -24 204 -60 186 C-120 150 -148 70 -150 -20 C-156 -130 -108 -200 0 -200 Z", SK1, false, 3.6) + '<path d="M150 -30 C148 70 120 150 60 186 C24 204 -10 202 -30 198 C60 180 112 90 116 -30 Z" fill="' + SK2 + '" opacity=".55"/>';
  if (!D) g += '<path d="M-148 20 C-140 80 -114 150 -60 186 C-24 204 24 204 60 186 C114 150 140 80 148 20 C128 60 112 92 84 92 C40 84 -40 84 -84 92 C-112 92 -128 60 -148 20 Z" fill="' + CURLH + '" opacity=".3"/>';
  // الشعر
  if (D) g += shape("M-154 -20 C-190 -170 -120 -270 10 -262 C140 -262 184 -160 154 -20 C146 -70 132 -110 108 -140 C40 -150 -50 -130 -112 -150 C-136 -110 -146 -70 -154 -20 Z", h1, false, 3.4) + P_("M-110 -190 C-60 -236 40 -240 100 -206 M-80 -170 C-20 -200 50 -200 96 -180", h2, 7);
  else { var C = [[-146, -70, 34], [-150, -120, 40], [-126, -172, 46], [-80, -214, 50], [-22, -236, 52], [42, -232, 52], [98, -202, 48], [138, -156, 44], [152, -104, 38], [148, -62, 30], [-70, -168, 38], [-10, -178, 40], [52, -174, 38], [100, -150, 32], [-112, -136, 30]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 1.8, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 1.6, h1, false, 0); }); C.forEach(function (c, k) { g += P_("M" + (c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), h2, 4.4); }); }
  // العينين
  [-1, 1].forEach(function (z) {
    var ex = z * 62;
    if (m === "ow") g += P_("M" + (ex + z * 30) + " -34 L" + (ex - z * 20) + " -14 L" + (ex + z * 30) + " 4", INK, 8);
    else if (bl && m !== "oh") g += P_("M" + (ex - 28) + " -14 q28 14 56 0", INK, 6);
    else { var R_ = m === "oh" ? 38 : 31; g += E(ex, -16, R_, R_ * 0.92, "#fff", 3.2) + circle(ex + L_[0], -16 + L_[1], 15, "#6a4a2c", false, 2) + circle(ex + L_[0], -16 + L_[1], 8, "#1a1210", false, 0) + circle(ex + L_[0] + 5, -22 + L_[1], 4.4, "#fff", false, 0) + (m === "firm" || m === "calm" || m === "smile" ? '<path d="M' + (ex - 34) + ' -22 Q' + ex + ' -62 ' + (ex + 34) + ' -22 Q' + ex + ' ' + (m === "firm" ? -18 : -36) + ' ' + (ex - 34) + ' -22 Z" fill="' + SK2 + '" stroke="' + INK + '" stroke-width="3"/>' : ""); }
    var a = { ow: [-52, -74], oh: [-92, -86], worry: [-90, -66], firm: [-50, -74], calm: [-68, -70], smile: [-76, -74] }[m] || [-68, -70];
    g += P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], INK, 17) + P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], h1, 12);
    if (D) g += '<rect x="' + (ex - 46) + '" y="-56" width="92" height="76" rx="22" fill="#dff0f6" fill-opacity=".25" stroke="' + INK + '" stroke-width="6"/>';
  });
  if (D) g += P_("M-16 -26 q16 -12 32 0", INK, 6);
  g += shape("M-12 -6 C-18 22 -40 40 -30 56 C-18 70 18 70 30 56 C40 40 18 22 12 -6", SK1, false, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"') + P_("M-10 0 C-16 26 -38 42 -28 56 C-16 68 16 68 28 56 C36 44 26 34 22 26", INK, 3.6);
  if (m === "ow") g += shape("M-50 100 C-40 82 40 82 50 100 C56 146 30 160 0 160 C-30 160 -56 146 -50 100 Z", "#7a2424", false, 3.4) + shape("M-42 100 C-30 90 30 90 42 100 L38 114 H-38 Z", "#fff", false, 2) + E(0, 148, 26, 10, "#d8685e", 0);
  else if (m === "oh") g += E(0, 118, 22, 28 + 3 * Math.sin(t * 9), "#7a2424", 3.4);
  else if (m === "bite") g += shape("M-54 98 C-30 86 30 86 54 98 C52 140 -52 140 -54 98 Z", "#7a2424", false, 3.4) + shape("M-50 98 C-28 88 28 88 50 98 L46 114 H-46 Z", "#fff", false, 2.4) + P_("M-24 92 V114 M0 90 V114 M24 92 V114", INK, 2.2);
  else if (m === "smile") g += shape("M-50 98 Q0 118 50 98 Q36 146 0 146 Q-36 146 -50 98 Z", "#7a2424", false, 3.4) + shape("M-43 101 Q0 119 43 101 L38 114 Q0 128 -38 114 Z", "#fff", false, 0);
  else g += P_(m === "worry" ? "M-30 124 Q0 106 30 124" : m === "firm" ? "M-32 116 H32" : "M-32 112 Q0 124 32 112", INK, 6);
  if (D) g += shape("M0 74 C-20 66 -56 78 -62 96 C-40 98 -16 96 0 90 C16 96 40 98 62 96 C56 78 20 66 0 74 Z", h1, false, 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ أدوات ══
function clipN(x, y, s, rot, k) {   // قصافة: الفك عند (0,0) والجسم على +x، k 1 مقفولة
  var a = 9 * (1 - (k || 0)), arm = function (z) { return '<g transform="rotate(' + f(z * a) + ' 250 0)">' + shape("M-4 " + (z * 2) + " C-10 " + z * 26 + " 14 " + z * 38 + " 40 " + z * 34 + " L300 " + z * 22 + " L300 0 L40 0 C20 0 6 " + z * 8 + " -4 " + z * 2 + " Z", z > 0 ? "#aeb9c2" : "#d5dde2", false, 3.4) + P_("M46 " + z * 20 + " L280 " + z * 13, "#f4f8fa", 4) + '</g>'; };
  return G(x, y, s, arm(1) + arm(-1) + '<g transform="rotate(' + f(-16 + 13 * (k || 0)) + ' 74 -30)">' + shape("M58 -46 C130 -60 260 -72 340 -70 C360 -66 360 -48 340 -46 C250 -42 140 -34 70 -28 Z", "#e6ecef", true, 3.4) + circle(322, -58, 7, INK, false, 0) + '</g>' + R(62, -48, 20, 92, "#8c98a2", 3, 6) + circle(290, 0, 12, "#8c98a2", false, 3), rot);
}
function lemonH(x, y, s, t) { return G(x, y, s, shape("M-96 0 A96 96 0 0 1 96 0 C70 26 -70 26 -96 0 Z", "#f2c92e", true, 3.6) + E(0, 2, 94, 28, "#fbf3c4", 3) + E(0, 2, 80, 21, "#f6dc55", 2) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i / 7 * 6.283; return line(0, 2, Math.cos(a) * 80, 2 + Math.sin(a) * 21, "#fbf3c4", 4); }).join("")); }
function foam(x, y, r) { return circle(x, y, r, "#e9f5fa", false, 2.2) + E(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.17, "#fff", 0); }
function handO(x, y, s, t, o) {   // كف مفتوح
  o = o || {}; var F = [[-96, 110, -262, -66, 78], [-88, 0, -122, -262, 74], [-20, -20, -24, -316, 76], [48, -6, 74, -272, 74], [108, 30, 162, -180, 64]], g = "", D = function (c, e) { return P_("M-76 60 L92 60 L84 260 L-56 270 Z", c, 110 + e, ' stroke-linejoin="round"') + F.map(function (q) { return P_("M" + q[0] + " " + q[1] + " L" + q[2] + " " + q[3], c, q[4] + e); }).join("") + P_("M12 260 V900", c, 176 + e); };
  g += D(INK, 8) + D(SK1, 0) + '<path d="M-76 60 L92 60 L84 260 L-56 270 Z" fill="' + SK1 + '"/>' + P_("M-120 70 C-60 60 -20 110 -40 230 M-90 20 C-30 60 50 50 120 40 M-70 -6 C0 40 70 20 130 10", SK3, 5);
  F.forEach(function (q, i) { [0.36, 0.66].forEach(function (p) { if (i || p > 0.5) g += P_("M" + f(lerp(q[0], q[2], p) - 18) + " " + f(lerp(q[1], q[3], p) + 3) + " h36", SK3, 4); }); g += glowC(q[2], q[3], 78 + 10 * Math.sin(t * 6 + i), "gR", (o.glow || 0) * clamp((o.seq == null ? 9 : o.seq) - i)); });
  return G(x, y, s, g);
}
function tipsH(x, y, s) { return [[-262, -66], [-122, -262], [-24, -316], [74, -272], [162, -180]].map(function (q) { return [x + q[0] * s, y + q[1] * s]; }); }
function band(x, y, s, k) { if (k <= 0) return ""; return G(x, y, s, '<g transform="scale(1 ' + f(clamp(k)) + ')">' + shape("M-66 -128 C-30 -138 40 -140 76 -132 C86 -40 86 50 74 134 C36 142 -30 140 -66 130 C-74 50 -74 -40 -66 -128 Z", "#e0a878", true, 3.6) + R(-34, -62, 78, 124, "#f0c9a2", 2.6, 12) + [0, 1, 2, 3].map(function (i) { return circle(-14 + (i % 2) * 38, i < 2 ? -98 : 98, 4.4, "#b57c50", false, 0); }).join("") + '</g>'); }
function tubeC(x, y, s, rot) { return G(x, y, s, shape("M0 -16 L40 -20 L40 20 L0 16 Z", "#46698a", false, 3.4) + shape("M40 -30 C120 -66 260 -66 380 -60 L380 60 C260 66 120 66 40 30 Z", "#f8f2e4", true, 3.6) + shape("M380 -64 H404 V64 H380 Z", "#c9d2d8", false, 3.4) + R(130, -38, 180, 76, "#8fb0a4", 2.6, 14) + T("مرطب", 220, 15, 44, "#fff", 900), rot); }
// ══ رسومات «الثآليل الأخمصية»: soleF() باطن القدم، wartT/cornT/callT النتوءات من فوق، secW() قطاع الجلد، vir() الفيروس، wbcW() خلية مناعة، footSide() القدم من الجنب (من فيديو الكعب) ══
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
var MUS = "#c9404a", MUSD = "#8f2530", TEN = "#f3ead6", NAIL = "#f4d3c4", OKG = "#6b8f3c", SKO = "#7d4a33", HOT = "#e0322e";
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
function pd(P) { return P.map(function (q) { return f(q[0]) + " " + f(q[1]); }); }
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
KNIT = "#5d7d5a"; KNITD = "#43603f"; CURLH = "#2b2523"; CURLL = "#5a4d48";   // راجل جديد: شعر أسود وسويتر زيتوني
var WY = "#e9cf8c", WYD = "#c79a4e", VIO = "#8a4fae", VIOD = "#5b2d7a", GLV = "#5b9ccf", GLVD = "#3b76a8", CLOT = "#24100e", TILW = "#7f98a3";
// ── فيروس HPV ──
function vir(x, y, s, r) { var g = "", i; for (i = 0; i < 10; i++) { var a = i / 10 * 6.283; g += circle(Math.cos(a) * 21, Math.sin(a) * 21, 6.4, "#b583d3", false, 2.2); } g += circle(0, 0, 20, VIO, false, 2.6); [[0, 0], [-10, -5], [9, -7], [-5, 10], [8, 8], [0, -13]].forEach(function (q) { g += circle(q[0], q[1], 4.6, "#b583d3", false, 1.2); }); return G(x, y, s, g, r || 0); }
function wbcW(x, y, s, t, i) { var P = [], k; for (k = 0; k < 9; k++) { var a = k / 9 * 6.283, r = 36 + 5 * Math.sin(t * 4 + k * 2.1 + (i || 0)); P.push([Math.cos(a) * r, Math.sin(a) * r]); } return G(x, y, s, '<path d="' + closed(P) + '" fill="#f4faff" stroke="' + INK + '" stroke-width="3"/>' + shape("M-20 -4 C-20 -22 4 -22 4 -8 C14 -20 28 -4 16 8 C8 20 -4 14 -4 6 C-14 14 -24 6 -20 -4 Z", "#8fa9dc", false, 2.2)); }
// ── النتوءات من فوق (نص قطرها حوالي 60) ──
function lobe(r, n, am, sd) { var P = [], i; for (i = 0; i < n; i++) { var a = i / n * 6.283; P.push([Math.cos(a) * (r + am * Math.sin(i * 2.4 + sd)), Math.sin(a) * (r + am * Math.cos(i * 1.7 + sd))]); } return closed(P); }
var WDOT = [[-20, -14], [8, -24], [26, -2], [-4, 4], [-28, 14], [14, 20], [-8, 28], [34, -22], [-12, -34]];
function wartT(x, y, s, t, o) {
  o = o || {}; var g = "", i, d = lobe(60, 14, 4, 1), n = o.dots == null ? 9 : o.dots;
  g += '<path d="' + lobe(74, 14, 4, 1) + '" fill="#d98f6c" opacity=".75"/>' + shape(d, WY, false, 3.6);
  for (i = 0; i < 46; i++) { var a = i * 2.4, r = 8.2 * Math.sqrt(i); g += circle(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 7.6 + 2 * hash(i), i % 3 ? "#f3e0a8" : "#e2bd72", false, 1.3).replace('stroke="' + INK + '"', 'stroke="' + WYD + '"'); }
  for (i = 0; i < WDOT.length; i++) { var k = pop((n - i) * 1); if (k > 0) g += circle(WDOT[i][0], WDOT[i][1], 5.4 * k, CLOT, false, 0) + circle(WDOT[i][0] - 1.6, WDOT[i][1] - 1.8, 1.3 * k, "#b0645a", false, 0); }
  if (o.cold) g += '<path d="' + d + '" fill="#eef8ff" opacity="' + f(0.85 * o.cold) + '"/>';
  return G(x, y, s, g + (o.over || ""));
}
function cornT(x, y, s) { return G(x, y, s, circle(0, 0, 50, "#e3a57e", false, 0).replace("/>", ' opacity=".8"/>') + shape(lobe(38, 10, 1.6, 2), "#f0d9a0", false, 3.4) + circle(0, 0, 25, "#e4c27a", false, 2) + circle(0, 0, 13, "#fbf0cc", false, 2.4) + P_("M-26 -14 q8 -14 22 -16", "#fff", 5)); }
function callT(x, y, s) { var g = '<path d="' + lobe(104, 12, 9, 3) + '" fill="#f0d49a" stroke="' + WYD + '" stroke-width="3" stroke-dasharray="10 8"/><path d="' + lobe(74, 12, 8, 5) + '" fill="#f6e3b4"/>', i; g += clipD(lobe(100, 12, 9, 3), [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (i) { return P_("M-120 " + (i * 22) + " q60 -14 120 0 t120 0", "#d8a866", 3.4); }).join("")); return G(x, y, s, g); }
// ── باطن القدم: النقطة (0,0) = مكان النتوء على كورة القدم، الصباع الكبير يمين ──
var SOL = [[-172, -92], [-104, -140], [10, -160], [120, -164], [184, -112], [194, -20], [170, 90], [134, 210], [126, 330], [146, 440], [112, 540], [18, 578], [-78, 544], [-112, 446], [-122, 310], [-152, 170], [-190, 30]];
var TOS = [[116, -242, 74, 98, 4], [14, -250, 42, 80, -2], [-60, -222, 38, 70, -7], [-124, -178, 35, 60, -13], [-178, -122, 33, 50, -20]];
function toeP(T0) { var a = T0[2], b = T0[3]; return "M" + f(-a * 0.66) + " " + f(b * 1.2) + " C" + f(-a * 0.7) + " " + f(b * 0.5) + " " + f(-a * 1.08) + " " + f(b * 0.3) + " " + -a + " " + f(-b * 0.2) + " C" + f(-a * 0.94) + " " + f(-b * 1.08) + " " + f(a * 0.94) + " " + f(-b * 1.08) + " " + a + " " + f(-b * 0.2) + " C" + f(a * 1.08) + " " + f(b * 0.3) + " " + f(a * 0.7) + " " + f(b * 0.5) + " " + f(a * 0.66) + " " + f(b * 1.2) + " Z"; }
function soleF(x, y, s, t, o) {
  o = o || {}; var g = "", bd = closed(SOL), i, w = 1.6 * Math.sin(t * 2.2);
  if (o.leg !== 0) g += shape("M-90 300 C-220 330 -420 470 -900 640 L-900 1000 C-420 820 -200 640 -30 560 Z", "#dc9c78", true, 3.6);
  g += TOS.map(function (T0, i) { return '<g transform="translate(' + T0[0] + ' ' + T0[1] + ') rotate(' + f(T0[4] + w * (i % 2 ? 1 : -1) * 0.6) + ')"><path d="' + toeP(T0) + '" fill="#f0b793" stroke="' + INK + '" stroke-width="3.6"/>' + E(2, -T0[3] * 0.26, T0[2] * 0.68, T0[3] * 0.5, "#fad3b8", 0) + E(-T0[2] * 0.2, -T0[3] * 0.5, T0[2] * 0.24, T0[3] * 0.16, "#fff", 0, ' opacity=".5"') + '</g>'; }).join("");
  g += '<path d="' + bd + '" fill="url(#slG)" stroke="' + INK + '" stroke-width="3.6"/>' + clipD(bd, E(4, -60, 168, 104, "#fad3b8", 0) + E(14, 470, 100, 92, "#fad3b8", 0) + '<path d="M-190 40 C-60 130 -70 300 -112 420 L-300 420 V40 Z" fill="#d98f6c" opacity=".45"/><path d="M210 -160 C150 60 100 200 126 340 C140 420 150 480 60 590 H300 V-160 Z" fill="url(#hatch)" opacity=".8"/>'
    + P_("M-150 96 C-80 124 40 120 150 76 M-136 150 C-70 176 30 168 128 138 M-118 206 C-60 226 30 220 112 196 M-108 262 C-50 278 30 274 108 254 M-104 318 C-50 332 30 330 108 312 M-96 372 C-50 384 30 384 104 372", "#c97f5e", 3.4, ' opacity=".75"') + P_("M-168 -70 C-90 -112 20 -128 170 -128", "#c97f5e", 4, ' opacity=".7"'));
  if (o.red) g += glowC(0, 0, 120 + 12 * Math.sin(t * 8), "gR", o.red);
  g += (o.les == null ? wartT(0, 0, 0.72, t, o.w || {}) : o.les) + (o.over || "");
  return G(x, y, s, g, o.rot || 0);
}
function plainW(c) { return plainN(c) + '<defs><linearGradient id="slG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2a07a"/><stop offset=".35" stop-color="#f3bf9d"/><stop offset=".8" stop-color="#f0b793"/><stop offset="1" stop-color="#d68e6a"/></linearGradient></defs>'; }
// ── سطح جلد القدم من قريب بخطوطه: dv 1 الخطوط بتلف حوالين (cx,cy) ──
function ridges(cx, cy, r, dv, col) { var g = "", i, x; for (i = -16; i <= 16; i++) { var y0 = i * 24 + 12, d = "", up = false; for (x = -420; x <= 420; x += 14) { var e = Math.exp(-x * x / (r * r * 1.5)), sg = y0 < 0 ? -1 : 1, ps = dv * sg * r * 0.92 * e * Math.exp(-Math.abs(y0) / (r * 1.5)), y = y0 + ps + 7 * Math.sin(x / 70 + i * 0.25); d += (up ? " L" : "M") + f(cx + x) + " " + f(cy + y); up = true; } g += P_(d, col || "#cf8b66", 5.4); } return g; }
// ── صباع: طرفه (0,0) وجسمه على +x. gl جوانتي ──
function fing(x, y, s, rot, gl, fl) { return G(x, y, s, '<g transform="scale(1 ' + (fl ? -1 : 1) + ')">' + shape("M0 6 C-10 -36 30 -66 110 -68 C250 -74 420 -84 1200 -96 L1200 92 C420 78 250 66 110 60 C40 56 6 40 0 6 Z", gl ? GLV : "url(#fgA)", false, 3.8) + (gl ? P_("M60 -40 C130 -52 220 -54 300 -56", "#b9dcf2", 8) + P_("M250 -60 q14 50 2 110 M276 -62 q14 52 2 112", GLVD, 4) : shape("M8 -20 C22 -48 56 -62 108 -62 C116 -48 114 -34 106 -26 C70 -26 36 -18 14 -4 C8 -8 6 -14 8 -20 Z", "url(#nlA)", false, 2.8) + P_("M250 -56 q14 48 2 100 M276 -58 q14 50 2 102", SK3, 4)) + '</g>', rot); }
function blade(x, y, s, rot) { return G(x, y, s, shape("M-96 -46 H96 L88 -28 V28 L96 46 H-96 L-88 28 V-28 Z", "#cfd9df", true, 3.6) + P_("M-94 -38 H94 M-94 38 H94", "#fff", 6) + shape("M-60 -7 H-20 A20 20 0 0 1 20 -7 H60 V7 H20 A20 20 0 0 1 -20 7 H-60 Z", "#5b656c", false, 3), rot); }
function magn(x, y, r, t) { return P_("M" + f(x + r * 0.72) + " " + f(y + r * 0.72) + " L" + f(x + r * 1.7) + " " + f(y + r * 1.7), INK, 34) + P_("M" + f(x + r * 0.74) + " " + f(y + r * 0.74) + " L" + f(x + r * 1.68) + " " + f(y + r * 1.68), "#8c5a3a", 25) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="#c3ccd2" stroke-width="13"/>' + P_("M" + f(x - r * 0.68) + " " + f(y - r * 0.3) + " q" + f(r * 0.14) + " " + f(-r * 0.36) + " " + f(r * 0.46) + " " + f(-r * 0.42), "#fff", 8, ' opacity=".8"'); }
function lens(x, y, r, inner, bg) { return '<circle cx="' + f(x + 5) + '" cy="' + f(y + 7) + '" r="' + f(r + 5) + '" fill="' + INK + '" opacity=".35"/>' + clipD("M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z", (bg ? '<rect x="' + f(x - r) + '" y="' + f(y - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + bg + '"/>' : "") + inner) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="#f3d9b4" stroke-width="8"/>'; }
function patch(cx, cy, w, h) { return R(cx - w, cy - h, 2 * w, 2 * h, "#f3bf9d", 0); }
// ══ قطاع الجلد. السطح WS. o: type wart|corn|call|none، U بروز لبره، D نزول لجوه، w العرض، inf خلايا مصابة، ves أوعية طالعة، clot تجلط، crack شق، dead، cold، red، nerve ══
var WS = 480, WVX = [212, 250, 288, 326, 364, 402, 434];
function secG(o) {
  var ty = o.type || "wart", U = o.U || 0, D = o.D || 0, W = o.w || 160, core = o.core || 0;
  var bl = function (x) { return Math.exp(-Math.pow(Math.abs((x - 320) / W), ty === "call" ? 4 : 3.4)); };
  return { bl: bl, top: function (x) { return WS - U * bl(x) + (ty === "wart" ? (U + D > 10 ? 1 : 0) * 5 * Math.sin(x / 7.3) * bl(x) : 0); }, cor: function (x) { return WS + 46 + (ty === "wart" ? Math.min(30, D * 0.3) * bl(x) : ty === "call" ? D * 0.8 * bl(x) : 0) + core * 150 * Math.exp(-Math.pow((x - 320) / 40, 2)); }, bot: function (x) { return WS + 150 + D * bl(x) + 10 * Math.sin(x / 17) + core * 74 * Math.exp(-Math.pow((x - 320) / 74, 2)); } };
}
function ln(fn, a, b, st) { var d = "", x; for (x = a; x <= b; x += st || 8) d += (d ? " L" : "") + f(x) + " " + f(fn(x)); return d; }
function rl(fn, a, b) { var d = "", x; for (x = b; x >= a; x -= 8) d += " L" + f(x) + " " + f(fn(x)); return d; }
function secW(t, o) {
  o = o || {}; var q = secG(o), A = -260, B = 900, s = plainN(o.bg || "#dbe7ee"), g = "", i, j, x, inf = o.inf || 0, cl = o.clot || 0, wart = (o.type || "wart") === "wart" && (o.U || 0) + (o.D || 0) > 6;
  s += o.back || "";
  // الأدمة والدهون
  g += '<path d="M' + ln(q.bot, A, B) + ' V1700 H' + A + ' Z" fill="#df8570" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 40; i++) { x = -200 + (i * 137) % 1040; g += P_("M" + f(x) + " " + f(q.bot(x) + 46 + (i * 53) % 210) + " q14 -8 28 2", "#c4604e", 3.6); }
  g += '<path d="M' + A + ' 900 C0 886 200 914 420 900 S800 890 ' + B + ' 902 V1800 H' + A + ' Z" fill="#efcf86" stroke="' + INK + '" stroke-width="3"/>'; for (i = 0; i < 70; i++) g += circle(-170 + (i % 14) * 70 + (Math.floor(i / 14) % 2) * 35, 940 + Math.floor(i / 14) * 54, 33, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var p = "M" + A + " " + y + " C-60 " + (y - 22) + " 60 " + (y + 20) + " 200 " + y + " S480 " + (y - 18) + " 640 " + y + " S860 " + (y + 14) + " " + B + " " + y, r = P_(p, INK, 30) + P_(p, c, 24) + P_(p, l, 4.6), k; for (k = 0; k < 10; k++) { var xx = wrap(k * 110 + t * 70 * ph, -180, 860); r += E(xx, y + 4 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(826, "#c8372e", "#f0897c", 1) + V(872, "#3f6fa8", "#8fb4dc", -1);
  if (o.nerve) { var nb0 = q.bot(320), dN = "M" + A + " 780 C0 770 180 790 300 770 C316 760 320 740 320 " + f(nb0 + 44); g += P_(dN, INK, 14) + P_(dN, NRV, 9); [-34, -12, 12, 34].forEach(function (z, k) { var e = "M320 " + f(nb0 + 50) + " Q" + f(320 + z * 0.6) + " " + f(nb0 + 34) + " " + f(320 + z) + " " + f(nb0 + 14); g += P_(e, INK, 9) + P_(e, NRV, 5) + glowC(320 + z, nb0 + 14, 34, "gY", o.nerve - 0.2) + circle(320 + z, nb0 + 14, 7, "#fff0a0", false, 2.2); }); }
  // شعيرات قصيرة عادية
  for (x = -180; x < 860; x += 54) if (!wart || q.bl(x) < 0.25) { var yb = q.bot(x), dl = "M" + (x - 7) + " " + f(yb + 90) + " V" + f(yb + 28) + " a7 9 0 0 1 14 0 V" + f(yb + 90); g += P_(dl, INK, 9) + P_(dl, "#d2342c", 5); }
  // البشرة
  var ep = "M" + ln(q.top, A, B) + rl(q.bot, A, B) + " Z";
  g += '<path d="' + ep + '" fill="#f2b8a2" stroke="' + INK + '" stroke-width="3"/>';
  var ce = ""; for (i = 0; i < 34; i++) { x = -250 + i * 34; var a = q.cor(x), b = q.bot(x), n = Math.max(3, Math.round((b - a) / 27)), h = (b - a) / n; for (j = 0; j < n; j++) { var y = a + (j + 0.5) * h, xx = x + (j % 2) * 17, hi = hash(i * 13 + j * 7), sick = inf > 0 && q.bl(xx) > 0.22 && hi < inf, dp = (j + 0.5) / n, dd = sick && o.dead > hi, c = dd ? "#b9c4cc" : sick ? mix("#d9b3e2", "#b57fcb", hi) : mix("#fadcc9", "#e79a88", dp), yy = y + (sick ? 1.6 * Math.sin(t * 5 + i + j) : 0); ce += E(xx, yy, 16, Math.min(h * 0.48, 14), c, 1.8) + E(xx, yy, sick ? 7 : 5, sick ? 6 : 4, dd ? "#7f8d96" : sick ? VIOD : "#a8483f", 0); if (dd) ce += P_("M" + f(xx - 11) + " " + f(yy - 7) + " l8 6 l-3 5 l10 5", INK, 2.2); } }
  g += clipD(ep, ce);
  // الطبقة السطحية
  var co = "M" + ln(q.top, A, B) + rl(q.cor, A, B) + " Z", lx = "", k;
  for (k = 1; k < 5; k++) { var fk = (function (k) { return function (x) { return lerp(q.top(x), q.cor(x), k / 5); }; })(k); lx += P_("M" + ln(fk, A, B), "#c9a05c", 2.6, ' stroke-dasharray="' + (26 + k * 3) + ' 7"'); }
  g += '<path d="' + co + '" fill="' + (wart ? "url(#wkG)" : "#f5dfae") + '" stroke="' + INK + '" stroke-width="2.6"/>' + clipD(co, lx);
  if (o.core) { var cn = "M286 " + f(q.top(286)) + " L354 " + f(q.top(354)) + " C350 " + f(WS + 90) + " 334 " + f(WS + 40 + 150 * o.core) + " 320 " + f(WS + 46 + 148 * o.core) + " C306 " + f(WS + 40 + 150 * o.core) + " 290 " + f(WS + 90) + " 286 " + f(q.top(286)) + " Z"; g += shape(cn, "#e0b45c", true, 3.4) + P_("M302 " + (WS + 6) + " L316 " + f(WS + 120 * o.core + 20) + " M338 " + (WS + 6) + " L326 " + f(WS + 120 * o.core + 20), "#f8e6b0", 4); }
  // الأوعية الطالعة جوه الثؤلول
  if (o.ves) WVX.forEach(function (vx, i) { var kv = clamp(o.ves * 1.6 - i * 0.09), y0 = Math.min(q.bot(vx) + 24, 744), y1 = lerp(q.bot(vx) + 20, q.top(vx) + 26 + (i % 3) * 9, ease(kv)), c = clamp(cl * 1.7 - (i * 3 % 7) * 0.1), col = "#d8342b", ym = lerp(y1, y0 + 60, 0.4), dk = "M" + (vx - 6) + " " + f(ym) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(ym + 10), d = "M" + (vx - 6) + " " + f(y0 + 60) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(y0 + 60), z;
    if (kv <= 0) return; g += P_("M" + vx + " " + f(y0 + 48) + " V" + f(y1 + 14), "#e58e7a", 25) + P_(d, INK, 9.4) + P_(d, col, 5.6) + op(c, P_(dk, CLOT, 7));
    if (c < 0.95) for (z = 0; z < 3; z++) { var p = wrap(t * 0.5 * (1 - c) + z / 3 + i * 0.13, 0, 1); g += op(1 - c, circle(p < 0.5 ? vx - 6 : vx + 6, lerp(y0 + 50, y1 + 6, p < 0.5 ? p * 2 : 2 - p * 2), 4.4, "#ffb3a6", false, 0)); }
    if (c > 0) g += E(vx, y1 + 6, 10 * c, 11 * c, CLOT, 1.5) + E(vx, q.top(vx) + 5, 6 * c, 3.6 * c, CLOT, 0); });
  if (o.cold) g += '<path d="M' + ln(q.top, 60, 580) + rl(function (x) { return q.top(x) + (q.bot(x) - q.top(x)) * 0.94 * Math.pow(q.bl(x), 0.6); }, 60, 580) + ' Z" fill="#dff1fc" opacity="' + f(0.62 * o.cold) + '"/>';
  if (o.crack) { var cr = o.crack, dC = "M304 " + (WS - 1) + " L" + 313 + " " + f(WS + 40 * cr) + " L306 " + f(WS + 76 * cr) + " L318 " + f(WS + 122 * cr) + " L326 " + f(WS + 74 * cr) + " L322 " + f(WS + 38 * cr) + " L336 " + (WS - 1) + " Z"; g += shape(dC, "#8c3a30", false, 3.4) + '<path d="M307 ' + (WS - 4) + ' H333 V' + (WS + 3) + ' H307 Z" fill="' + (o.bg || "#dbe7ee") + '"/>'; }
  if (o.red) g += glowC(320, q.bot(320), 220 + 14 * Math.sin(t * 7), "gR", o.red);
  return '<defs><linearGradient id="wkG" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="580" y2="0"><stop offset="0" stop-color="#f5dfae"/><stop offset=".25" stop-color="#e6bd66"/><stop offset=".5" stop-color="#edcf86"/><stop offset=".75" stop-color="#e6bd66"/><stop offset="1" stop-color="#f5dfae"/></linearGradient></defs>' + s + g + P_("M" + ln(q.top, A, B), INK, 4) + (o.over || "");
}
// ── أدوات ──
function wetFloor(y, t, pool) { var s = R(-900, y, 2440, 900, TILW, 0), i; for (i = -8; i < 14; i++) s += P_("M" + f(320 + (i * 130 - 330) * 0.7) + " " + y + " L" + f(320 + (i * 130 - 330) * 2.6) + " " + (y + 700), "#5f7681", 4); [0, 60, 150, 270, 420].forEach(function (z) { s += line(-900, y + z, 1540, y + z, "#5f7681", 4); }); [[140, 40, 120], [500, 90, 150], [260, 190, 190], [600, 260, 130], [60, 290, 110]].forEach(function (q, k) { s += E(q[0], y + q[1], q[2] + 5 * Math.sin(t * 2 + k), q[2] * 0.17, "#bfe3f0", 2.4, ' opacity=".8"') + P_("M" + (q[0] - q[2] * 0.5) + " " + (y + q[1] - 4) + " q" + q[2] * 0.3 + " -8 " + q[2] * 0.6 + " 0", "#fff", 5); }); return s + line(-900, y, 1540, y, INK, 4); }
function poolB(y, t) { var s = plainW("#cfe6ea"), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) s += R(-60 + i * 92, 190 + j * 92, 88, 88, (i + j) % 2 ? "#e4f1f2" : "#d5e9ec", 1.6, 4); s += R(-900, y - 170, 2440, 172, "#4fb0d0", 3.4); for (j = 0; j < 4; j++) { var d = "M-100 " + (y - 140 + j * 38); for (i = 0; i < 16; i++) d += " q15 " + (i % 2 ? 12 : -12) + " 30 0 t30 0"; s += '<g transform="translate(' + f(24 * Math.sin(t * 1.3 + j)) + ' 0)">' + P_(d, "#bfe9f4", 5) + '</g>'; } return s + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", INK, 15) + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", "#d5dde2", 9); }
function flopS(x, y, s, h, t, front) { var g = footGeo(h), r = g.r, a = [r(-186, 2), r(-100, 0), [0, 5], [84, 2]], b = [[88, 20], [0, 26], r(-100, 24), r(-190, 26)]; return G(x, y, s, front ? P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], INK, 25) + P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], "#e07a3a", 18) + P_("M36 -36 C14 -62 -30 -72 " + pd([r(-74, -30)])[0], "#ffb27a", 5) : '<path d="M' + pd(a).join(" L") + " Q" + "98 10 88 20 L" + pd(b.slice(1)).join(" L") + ' Z" fill="#2f7f8a" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>'); }
function cryo(x, y, s, t, k) { var g = shape("M0 -12 L70 -20 L70 20 L0 12 Z", "#dfe6ea", false, 3.4) + shape("M70 -34 H250 C262 -34 262 34 250 34 H70 Z", "#aeb9c2", true, 3.6) + R(110, -36, 44, 72, "#3f86b8", 3, 4) + P_("M84 -20 H240", "#fff", 7) + shape("M250 -30 H700 V30 H250 Z", "#8c98a2", false, 3.6), i; if (k > 0) for (i = 0; i < 12; i++) { var p = wrap(t * 1.6 + i / 12, 0, 1); g += op(k * (1 - p) * 0.85, E(-10 - 90 * p, (hash(i) - 0.5) * 90 * p, 10 + 34 * p, 10 + 34 * p, "#f3fbff", 0)); } return G(x, y, s, g, -28); }
function frost(x, y, r, k) { if (k <= 0) return ""; var g = "", i, j; for (i = 0; i < 12; i++) { var d = "M0 0 V" + f(-r * k * (i % 2 ? 0.72 : 1)); for (j = 1; j < 5; j++) { var yy = -r * k * (i % 2 ? 0.72 : 1) * (0.35 + j * 0.14), w = 20 * k * (1.2 - j * 0.18); d += " M" + f(-w) + " " + f(yy - w) + " L0 " + f(yy) + " L" + f(w) + " " + f(yy - w); } g += '<g transform="rotate(' + i * 30 + ')">' + P_(d, "#7fb2d3", 9) + P_(d, "#fbfeff", 5) + '</g>'; } return G(x, y, 1, g); }
function thermo(x, y, k) { var h = 330 * k; return G(x, y, 1, R(-26, -210, 52, 400, "#f8f2e4", 4, 26) + circle(0, 204, 44, "#4f94c8", false, 4) + R(-12, 190 - h, 24, h + 20, "#4f94c8", 0, 10) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(30, -180 + i * 52, 48, -180 + i * 52, INK, 4); }).join("")); }
function calW(x, y, s, top, big, k, fl) { return pbub(x, y, k, G(0, 0, s, card(-90, -96, 180, 196) + R(-90, -96, 180, 54, RED_, 3, 12) + T(top, 0, -57, 32, "#fff", 900) + T(big, 0, 54, String(big).length > 3 ? 46 : 84, INK, 900) + line(-46, -110, -46, -82, INK, 8) + line(46, -110, 46, -82, INK, 8) + (fl > 0 && fl < 1 ? '<g transform="translate(0 -42) scale(1 ' + f(Math.cos(fl * 3.14)) + ')">' + R(-88, 0, 176, 138, "#fffaf0", 3, 8) + '</g>' : ""))); }
// ── ولد صغير (راس وكتاف) ──
function kidW(x, y, s, t) { var bl = wrap(t, 0, 3) < 0.12, g = shape("M-60 110 C-150 130 -190 190 -200 340 H200 C190 190 150 130 60 110 Z", "#e2a13c", true, 3.6) + P_("M-60 126 C-30 160 30 160 60 126", "#fff6df", 13) + [230, 280, 330].map(function (y) { return P_("M-190 " + y + " H190", "#fff6df", 11); }).join("") + shape("M-34 90 V126 C-20 150 20 150 34 126 V90 Z", SK1, false, 3.2);
  g += [-1, 1].map(function (z) { return E(z * 128, 6, 24, 30, SK1, 3.4) + P_("M" + z * 126 + " -6 q" + z * 12 + " 10 " + z * 2 + " 24", SK3, 3.4); }).join("") + shape("M0 -136 C96 -136 130 -70 126 8 C122 80 70 122 0 122 C-70 122 -122 80 -126 8 C-130 -70 -96 -136 0 -136 Z", "#f6cba8", false, 3.8);
  g += shape("M-130 -12 C-146 -120 -80 -176 0 -174 C92 -176 146 -110 130 -10 C118 -48 100 -70 84 -78 C60 -56 20 -60 6 -82 C-20 -56 -70 -54 -92 -70 C-112 -54 -122 -34 -130 -12 Z", "#8a5230", true, 3.6) + P_("M-70 -130 q30 -24 66 -20 M20 -146 q40 2 64 30", "#b87a4c", 6) + shape("M-10 -170 C-20 -206 14 -214 26 -196 C14 -196 12 -182 16 -170 Z", "#8a5230", false, 3.2);
  g += [-1, 1].map(function (z) { return (bl ? P_("M" + (z * 48 - 20) + " 10 q20 12 40 0", INK, 6) : E(z * 48, 8, 21, 25, "#fff", 3) + circle(z * 48, 12, 13, "#4a3020", false, 0) + circle(z * 48 + 5, 6, 4.6, "#fff", false, 0)) + P_("M" + (z * 48 - 22) + " -34 q22 -14 44 0", "#8a5230", 7) + E(z * 82, 54, 20, 12, "#ee9a86", 0, ' opacity=".7"'); }).join("") + P_("M-8 34 q8 10 16 0", INK, 4.4) + shape("M-42 62 Q0 78 42 62 Q30 104 0 104 Q-30 104 -42 62 Z", "#7a2424", false, 3.4) + shape("M-36 65 Q0 79 36 65 L31 77 Q0 90 -31 77 Z", "#fff", false, 0);
  return G(x, y, s, g); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.56 + (text.match(/[شسصض]/g) || []).length * sz * 0.38 + 48; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
// ══ رسومات فيديو «لو شلت المرارة»: بطن زيزو من جوه zB()، المرارة zG()، خريطة الأمعاء والقولون zMap()، نفق الأمعاء zTun()، الحصان horse() ══
var kk = function (u, a, b) { return ease((u - a) / (b - a)); };
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
function halo(txt, x, y, sz, col, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:' + col + ';stroke:#fbf4e4;stroke-width:10px;paint-order:stroke;stroke-linejoin:round">' + txt + '</text>'; }
function haloP(txt, x, y, sz, col, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, halo(txt, 0, 0, sz, col)); }
var BL = "#9dbb35", BD = "#4a6a18", FATC = "#f3c64a", LIVC = "#a8503c", WATC = "#74b0dc", GRN = "#4f7020", GUTC = "#e6a795", REDC = "#cf3d2e";
function zDefs() {
  return '<defs><radialGradient id="zL" cx=".35" cy=".22" r=".95"><stop offset="0" stop-color="#cf7a60"/><stop offset=".5" stop-color="#ab523e"/><stop offset="1" stop-color="#7d3527"/></radialGradient>'
    + '<linearGradient id="zS" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#d98f7b"/><stop offset=".55" stop-color="#efb7a3"/><stop offset="1" stop-color="#cf8370"/></linearGradient>'
    + '<radialGradient id="zC" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fbe3cf"/><stop offset=".7" stop-color="#eebfa4"/><stop offset="1" stop-color="#cf917a"/></radialGradient>'
    + '<linearGradient id="zP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cf62"/><stop offset=".45" stop-color="#e6ec9c"/><stop offset="1" stop-color="#97a83c"/></linearGradient>'
    + '<radialGradient id="zR"><stop offset="0" stop-color="#e8402c" stop-opacity=".85"/><stop offset="1" stop-color="#e8402c" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zG"><stop offset="0" stop-color="#e2f36a" stop-opacity=".95"/><stop offset=".55" stop-color="#d6ea4e" stop-opacity=".55"/><stop offset="1" stop-color="#d6ea4e" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="zO"><stop offset="0" stop-color="#ffb24d" stop-opacity=".85"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient></defs>';
}
function glw(x, y, rx, ry, id, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#' + id + ')" opacity="' + clamp(k).toFixed(2) + '"/>'; }
function dropZ(x, y, s, col, rot) { return G(x, y, 1, '<path d="M0 ' + f(-34 * s) + ' C' + f(14 * s) + ' ' + f(-12 * s) + ' ' + f(22 * s) + ' 0 ' + f(22 * s) + ' ' + f(12 * s) + ' A' + f(22 * s) + ' ' + f(22 * s) + ' 0 0 1 ' + f(-22 * s) + ' ' + f(12 * s) + ' C' + f(-22 * s) + ' 0 ' + f(-14 * s) + ' ' + f(-12 * s) + ' 0 ' + f(-34 * s) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + f(-11 * s) + ' ' + f(9 * s) + ' a' + f(11 * s) + ' ' + f(11 * s) + ' 0 0 0 ' + f(8 * s) + ' ' + f(11 * s) + '" stroke="#fff" stroke-width="' + f(4 * s) + '" fill="none" stroke-linecap="round" opacity=".8"/>', rot); }
function fatZ(x, y, r) { return circle(x, y, r, FATC, false, Math.max(1.8, Math.min(3.4, r * 0.09))) + '<path d="M' + f(x - r * 0.6) + ' ' + f(y - r * 0.1) + ' a' + f(r * 0.6) + ' ' + f(r * 0.6) + ' 0 0 1 ' + f(r * 0.5) + ' ' + f(-r * 0.5) + '" stroke="#fff6cf" stroke-width="' + f(r * 0.14) + '" fill="none" stroke-linecap="round"/>'; }
function shine(d, w, o) { return '<path d="' + d + '" stroke="#fff" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (o || 0.4) + '"/>'; }

// ── المرارة: الرقبة عند (0,0)، نازلة لتحت. fill امتلاء، conc تركيز، sq عصر ──
function zGp(w, h) { var P = [[-7, -6], [-10, 14], [-20, 34], [-46, 74], [-56, 122], [-38, 168], [0, 184], [38, 168], [56, 122], [46, 74], [20, 34], [10, 14], [7, -6]]; return smooth(P.map(function (q) { return [q[0] * w, q[1] * h]; })) + " Z"; }
function zG(o, t) {
  var fl = o.fill == null ? 1 : o.fill, sq = o.sq || 0, w = lerp(0.78, 1, fl) * (1 - 0.42 * sq), h = lerp(0.9, 1, fl) * (1 - 0.08 * sq), d = zGp(w, h), id = "zw" + (++CLIPN);
  var col = mixC(BL, BD, o.conc || 0), lv = lerp(176, 6, Math.pow(fl, 0.8)) * h, g = '<path d="' + d + '" fill="url(#zP)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  g += '<g transform="translate(0 ' + f(100 * h) + ') scale(.79 .85) translate(0 ' + f(-100 * h) + ')">' + '<path d="' + d + '" fill="#f3efcf" stroke="#6f7f2c" stroke-width="2"/>' + clipD(d, '<g transform="translate(0 ' + f(lv) + ') rotate(-16)"><path d="M-160 ' + f(3 * Math.sin(t * 3)) + ' q40 -10 80 0 t80 0 t80 0 t80 0 V280 H-160 Z" fill="' + col + '"/></g>'
    + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var p = wrap(t * 0.22 + hash(i), 0, 1); return op(0.6 * Math.sin(p * Math.PI), circle((hash(i + 4) - 0.5) * 66 * w, lerp(168, Math.max(30, lv + 16), p), 3 + 3 * hash(i + 9), "#dbe99a", false, 0)); }).join("")) + '</g>';
  g += shine("M" + f(-34 * w) + " " + f(88 * h) + " C" + f(-44 * w) + " " + f(120 * h) + " " + f(-34 * w) + " " + f(146 * h) + " " + f(-20 * w) + " " + f(158 * h), 7, 0.65);
  if (sq > 0.05) g += op(sq, clipD(d, [56, 88, 120, 150].map(function (y) { return P_("M" + f(-56 * w) + " " + f(y * h) + " q" + f(18 * w) + " 9 " + f(30 * w) + " 2 M" + f(56 * w) + " " + f(y * h) + " q" + f(-18 * w) + " 9 " + f(-30 * w) + " 2", INK, 2.6); }).join("")));
  return g;
}
// ── بطن زيزو من جوه (شباك في القميص الأزرق). يمين الجسم على شمال الشاشة ──
var ZN = [262, 424], ZJ = [350, 468], ZR = 20, ZS = 1.12;
var ZCY = [ZN, [284, 428], [314, 460], ZJ], ZHA = [[270, 336], [312, 378], [342, 420], ZJ], ZHB = [[440, 300], [396, 350], [362, 408], ZJ], ZCB = [ZJ, [366, 540], [368, 620], [352, 688], [300, 724]];
var ZDU = [[430, 612], [360, 596], [300, 618], [264, 690], [268, 780], [320, 838], [410, 842], [500, 812]];
var ZLIV = "M58 398 C44 292 108 208 236 190 C370 172 500 186 588 240 C574 300 490 326 412 342 C346 356 316 398 262 428 C196 464 104 478 78 446 C64 430 62 414 58 398 Z";
var ZSTO = "M424 220 C426 268 440 292 462 272 C500 232 580 244 598 322 C620 424 588 548 512 614 C476 646 440 648 424 636 L424 584 C452 574 474 530 470 466 C466 400 420 340 398 268 L394 220 Z";
function gutT(P, w, col, hi) { return tube(P, w, col) + '<path d="' + smooth(P) + '" stroke="' + (hi || "#f4c9ba") + '" stroke-width="' + f(w * 0.42) + '" fill="none" stroke-linecap="round" opacity=".75"/>'; }
function shirtBg(t) {
  var s = '<rect x="-700" y="-700" width="2040" height="2500" fill="' + SHIRT + '"/><rect x="-700" y="-700" width="2040" height="2500" fill="url(#hatch)" opacity=".5"/>';
  s += P_("M-120 -200 C-60 200 -80 700 -40 1500 M760 -200 C700 200 720 700 680 1500", "#3d6285", 10);
  return s;
}
var ZW = "M92 142 H548 Q618 142 618 206 V900 Q618 972 552 972 H88 Q22 972 22 900 V206 Q22 142 92 142 Z";
// ── زيزو من قدام بجسمه كله: الأعضاء (inner) باينة من شباك في القميص. الراس فوق (-411) والجزمة تحت (2060) ──
// o.mood: ok | happy | pain | wow | sleep | whistle
function zHead(t, o) {
  var m = o.mood || "ok", sk = SKINB, bl = Math.sin(t * 1.8) > 0.97 || m === "sleep", s = "", pn = m === "pain", hp = m === "happy";
  s += shape("M-27 -30 C-26 -8 -32 4 -44 14 L-30 26 H30 L44 14 C32 4 26 -8 27 -30 Z", "#d9a07c", false, 1.4);
  [-1, 1].forEach(function (q) { s += '<g transform="scale(' + q + ' 1)">' + shape("M49 -88 C62 -96 66 -70 58 -58 C54 -52 48 -54 47 -60 Z", sk, false, 1.3) + P_("M53 -82 C59 -82 59 -70 53 -64", INK, 0.9) + '</g>'; });
  s += shape("M-51 -100 C-53 -62 -48 -30 -27 -9 C-12 4 12 4 27 -9 C48 -30 53 -62 51 -100 C48 -146 -48 -146 -51 -100 Z", sk, false, 1.5);
  s += shape("M-53 -84 C-62 -128 -42 -158 0 -157 C42 -158 62 -128 53 -84 C50 -92 49 -104 45 -113 C30 -122 14 -114 -4 -118 C-20 -122 -34 -120 -44 -112 C-49 -104 -50 -92 -53 -84 Z", HAIRC, false, 1.4) + P_("M-34 -138 C-20 -150 8 -152 26 -144 M-22 -130 C-6 -138 14 -138 30 -132", "#5a5048", 1.6);
  [-1, 1].forEach(function (q) {
    var X = q * 21;
    s += bl || pn ? P_("M" + (X - 9) + " -76 q9 " + (pn ? -6 : 5) + " 18 0", INK, 2) : hp ? P_("M" + (X - 9) + " -74 q9 -10 18 0", INK, 2.2) : '<ellipse cx="' + X + '" cy="-76" rx="9" ry="' + (m === "wow" ? 8.4 : 6.4) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>' + circle(X + (o.lx || 0), -75.5 + (o.ly || 0), 4.4, "#3a2a20", false, 0) + circle(X + 1.6 + (o.lx || 0), -77.5 + (o.ly || 0), 1.3, "#fff", false, 0);
    s += P_("M" + (X - 11) + " " + (pn ? (q < 0 ? -92 : -86) : m === "wow" ? -96 : -91) + " Q" + X + " " + (m === "wow" ? -103 : -97) + " " + (X + 11) + " " + (pn ? (q < 0 ? -86 : -92) : m === "wow" ? -96 : -91), HAIRC, 3.2);
    if (hp) s += E(q * 33, -56, 8, 5, "#e08a6c", 0, ' opacity=".4"');
  });
  s += P_("M-1 -72 C-3 -62 -8 -56 -5 -52 C-2 -49 4 -50 6 -52", INK, 1.3);
  s += m === "wow" ? E(0, -29, 8, 9 + Math.sin(t * 6), "#6d2a26", 1.4) : hp ? shape("M-17 -36 Q0 -16 17 -36 Z", "#fff", false, 1.5) : pn ? P_("M-15 -27 q5 -7 10 -2 t10 0 t10 -1", INK, 2) : m === "whistle" ? circle(2, -31, 4.4, "#6d2a26", false, 1.4) : P_("M-13 -32 q13 6 26 0", INK, 1.9);
  if (pn) s += dropZ(44, -112 + 6 * Math.sin(t * 5), 0.26, WATC);
  return s;
}
function onZ(inner, t, o) {
  o = o || {}; var g = "", br = 2.5 * Math.sin(t * 2), wd = "#44698c", T0 = "M250 34 C200 58 90 56 20 84 C-20 104 -22 170 -12 260 C0 420 -6 700 -8 1010 L648 1010 C646 700 640 420 652 260 C662 170 660 104 620 84 C550 56 440 58 390 34 C360 74 280 74 250 34 Z";
  // رجلين وجزمة
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M30 1980 C40 1944 150 1940 172 1984 C232 2000 262 2024 254 2056 H28 Z", "#2b2a2a", false, 3.6) + P_("M28 2038 H254", "#777", 5) + shape("M-4 1000 C-2 1180 22 1560 34 1992 H176 C206 1600 338 1240 328 1000 Z", PANTS, true, 4) + P_("M60 1120 C70 1160 110 1180 160 1170", "#2c3846", 4) + '</g>'; });
  // دراعات
  [-1, 1].forEach(function (q) { g += '<g transform="translate(320 0) scale(' + q + ' 1)">' + shape("M372 780 C362 830 356 880 372 926 C384 956 404 960 412 940 C430 956 448 944 446 916 C452 880 450 830 440 780 Z", SKINB, false, 3.4) + shape("M366 826 C346 850 338 884 350 904 C364 908 372 880 380 862 Z", SKINB, false, 3) + P_("M396 900 V944 M418 896 V934", INK, 2.4)
    + shape("M262 78 C350 80 408 120 420 220 C432 330 462 440 460 560 C458 650 454 730 446 800 H364 C356 720 350 640 340 560 C330 460 312 340 300 240 Z", SHIRT, true, 4) + shape("M360 782 H450 L446 822 H364 Z", wd, false, 3) + P_("M352 560 C380 550 420 548 456 556", wd, 4) + '</g>'; });
  g += G(320, 14 + br * 0.4, 2.7, zHead(t, o));
  g += shape(T0, SHIRT, true, 4) + shape("M250 26 L206 74 L282 136 L320 84 L358 136 L434 74 L390 26 C364 72 276 72 250 26 Z", wd, false, 3.6) + P_("M320 84 V142 M320 972 V1010", "#365673", 4) + circle(320, 116, 6, "#f4efe0", false, 2) + circle(320, 992, 6, "#f4efe0", false, 2);
  g += R(-10, 1004, 660, 46, "#3a2a20", 3.6, 6) + R(286, 1000, 68, 54, "#c9b27a", 3.4, 6);
  g += op(o.xr == null ? 1 : o.xr, clipD(ZW, inner) + '<path d="' + ZW + '" fill="none" stroke="#fbf4e4" stroke-width="15"/><path d="' + ZW + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>');
  return g;
}
function zRoom(t, col, ex) { return '<g transform="translate(-576 -540) scale(2.8)">' + roomZ(t, col) + (ex || "") + '</g>'; }
// كاميرات: HB زيزو من راسه لوسطه، FB زيزو كله. SC يثبّت الرسم على الشاشة مهما الكاميرا اتحركت، وPT مكان نقطة من الجسم على الشاشة
var HB = [320, 118, 0.68], FB = [320, 640, 0.36], MB = [320, 158, 0.64];
function mixK(A, B, k) { return A.map(function (v, i) { return i === 2 ? v * Math.pow(B[2] / v, k) : lerp(v, B[i], k); }); }
function SC(K, inner) { var z = 1 / K[2]; return '<g transform="translate(' + (K[0] - 320 * z).toFixed(2) + ' ' + (K[1] - 522.5 * z).toFixed(2) + ') scale(' + z.toFixed(5) + ')">' + inner + '</g>'; }
function PT(K, x, y) { return [320 + (x - K[0]) * K[2], 522.5 + (y - K[1]) * K[2]]; }
function zB(o, t) {
  o = o || {}; var s = zDefs(), dm = o.dim || 0, g = "", br = Math.sin(t * 2) * 1.6, W = ZW;
  if (!o.bare) s += zRoom(t, o.room, o.rex);
  g += '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>';
  for (var i = 0; i < 4; i++) g += '<path d="M' + (300 - i * 6) + ' ' + (120 + i * 78) + ' C200 ' + (96 + i * 78) + ' 90 ' + (130 + i * 84) + ' -10 ' + (240 + i * 90) + ' M' + (340 + i * 6) + ' ' + (120 + i * 78) + ' C440 ' + (96 + i * 78) + ' 550 ' + (130 + i * 84) + ' 650 ' + (240 + i * 90) + '" stroke="#f7e6d3" stroke-width="20" fill="none" stroke-linecap="round" opacity=".6"/>';
  var b = gutT([[500, 812], [580, 850], [560, 920], [440, 912], [320, 926], [190, 900], [90, 930], [100, 1000], [240, 1002], [400, 990], [540, 1004], [620, 1060]], 54, GUTC);
  b += shape("M296 754 C300 716 350 700 400 704 C470 708 520 660 588 646 C612 650 608 682 584 696 C520 730 470 760 400 762 C350 764 318 784 296 754 Z", "#eccd90", true, 2.6);
  b += gutT(ZDU, 66, GUTC, "#f8dccf") + shape(ZSTO, "url(#zS)", false, 3.4) + P_("M494 306 C516 380 520 470 484 556 M540 280 C574 372 566 470 514 574", "#b56b58", 2.6, ' opacity=".7"') + shine("M574 330 C586 400 574 470 548 520", 12, 0.35);
  g += op(1 - dm, b) + (o.behind || "");
  g += glw(300, 320, 380, 230, "zO", (o.liv || 0) * (0.8 + 0.2 * Math.sin(t * 5)));
  g += G(0, br, 1, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/><path d="' + ZLIV + '" fill="url(#hatch)" opacity=".5"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  var dc = "#b9c65c";
  g += tube(ZHA, 17, dc) + tube(ZHB, 17, dc) + (o.noG ? tube([[322, 464], ZJ], 12, dc) : tube(ZCY, 12, dc)) + tube(ZCB, 20, dc);
  [ZHA, ZHB].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="#eef3c4" stroke-width="8" fill="none"/>'; }); g += '<path d="' + smooth(ZCB) + '" stroke="#eef3c4" stroke-width="11" fill="none"/>' + (o.noG ? "" : '<path d="' + smooth(ZCY) + '" stroke="#eef3c4" stroke-width="5.5" fill="none"/>');
  if (o.noG || o.clip > 0) { var ck = o.clip == null ? 1 : o.clip; g += [0, 1].map(function (i) { var x = 306 + i * 13, y = 453 + i * 7, z = lerp(26, 13, ck); return op(ck * 3, P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), INK, 9) + P_("M" + f(x + 5) + " " + f(y - z) + " L" + f(x - 7) + " " + f(y + z), "#dfe4e8", 5)); }).join(""); }
  g += circle(296, 726, 15, "#d98f6d", false, 2.6) + circle(296, 726, 3 + 7 * (o.open || 0), (o.open || 0) > 0.3 ? BL : INK, false, 0);
  if (o.dash > 0) g += op(o.dash, '<g transform="translate(' + ZN[0] + ' ' + ZN[1] + ') rotate(' + ZR + ') scale(' + ZS + ')"><path d="' + zGp(1, 1) + '" fill="#fbf4e4" fill-opacity=".5" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="13 10" stroke-dashoffset="' + f(-t * 14) + '"/></g>');
  var gk = o.gOp == null ? 1 : o.gOp;
  if (gk > 0) g += op(gk, '<g transform="translate(' + f(ZN[0] + (o.gx || 0)) + ' ' + f(ZN[1] + (o.gy || 0)) + ') rotate(' + f(ZR + (o.gr || 0)) + ') scale(' + (ZS * (o.gs || 1)).toFixed(3) + ')">' + glw(0, 100, 150, 170, "zG", (o.hl || 0) * (0.8 + 0.2 * Math.sin(t * 5))) + zG(o, t) + '</g>');
  g += o.over || "";
  s += o.bare ? g : onZ(g, t, o);
  return s + (o.top || "");
}
function bf(P, t, n, sp, r, m) { return flow(P, t, n, BL, sp, r, m, BD); }
function dripP(P, t, n, sp, m, s) { var g = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1); if (p <= (m == null ? 1 : m)) { var q = along(P, p); g += dropZ(q[0], q[1], s || 0.42, BL); } } return g; }
function fatD(t, k, r, a) { var P = ZDU.slice(1), g = ""; for (var i = 0; i < 8; i++) { var q = along(P, clamp((a || 0.1) + i * 0.105)); g += fatZ(q[0] + 7 * Math.sin(t * 2 + i * 2), q[1] + 6 * Math.cos(t * 1.7 + i), r * (0.8 + 0.4 * hash(i))); } return op(k, g); }
// كمتراية
function pear(x, y, s, t) { return G(x, y, s, shape(smooth([[-4, -96], [-26, -70], [-34, -30], [-66, 18], [-62, 74], [-24, 100], [0, 96], [24, 100], [62, 74], [66, 18], [34, -30], [26, -70], [-4, -96]]) + " Z", "#c5cf4e", true, 3.6) + shine("M-40 30 C-46 52 -40 70 -26 80", 9, 0.6) + P_("M0 -92 C0 -112 6 -124 14 -132", "#6b4526", 8) + shape("M8 -116 C30 -146 60 -140 74 -122 C52 -104 26 -104 8 -116 Z", "#6f9a3a", true, 3) + [[20, 20], [34, 50], [8, 60], [-8, 20]].map(function (q) { return circle(q[0], q[1], 2.6, "#7c8a2a", false, 0); }).join(""), 4 * Math.sin(t * 2)); }
// ── خريطة الأمعاء: كبد فوق، أمعاء دقيقة في النص، قولون حواليها. red تهيّج، bile وصول العصارة ──
var CO = [[128, 850], [122, 740], [118, 620], [128, 516], [190, 486], [320, 520], [450, 486], [512, 516], [522, 620], [520, 740], [506, 850], [440, 910], [366, 900], [330, 950], [330, 1050]];
var SI = [[352, 470], [350, 560], [250, 580], [210, 630], [300, 650], [420, 620], [440, 680], [320, 712], [214, 704], [216, 770], [330, 776], [434, 760], [430, 828], [320, 836], [214, 842], [150, 850]];
function zMap(o, t) {
  var sh = (o.red || 0) * 4 * Math.sin(t * 24), g = zDefs() + zRoom(t, o.room), c = '<rect x="-100" y="0" width="840" height="1200" fill="url(#zC)"/>', d = smooth(CO), cc = mixC("#dc9a84", "#e0503c", o.red || 0);
  c += G(66, 66, 0.8, '<path d="' + ZLIV + '" fill="url(#zL)" stroke="' + INK + '" stroke-width="4"/>' + shine("M100 320 C118 256 180 220 262 212", 15, 0.32) + P_("M412 184 C426 240 424 292 412 338", "#74301f", 3.4));
  c += tube([[300, 330], [340, 372], [352, 420], [352, 470]], 15, "#b9c65c");
  c += gutT(SI, 46, GUTC, "#f6d3c6");
  if (o.bile > 0) c += '<path d="' + smooth(SI) + '" stroke="' + BL + '" stroke-width="15" fill="none" stroke-linecap="round" opacity=".8" stroke-dasharray="' + f(1750 * clamp(o.bile)) + ' 3000"/>' + bf(SI, t, 22, 0.14, 7, clamp(o.bile));
  var hs = ""; for (var i = 0; i < 34; i++) { var q = along(CO, i / 33), r = along(CO, Math.min(1, i / 33 + 0.01)), a = Math.atan2(r[1] - q[1], r[0] - q[0]) + 1.571; hs += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(37 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + INK + '"/>'; }
  var hf = ""; for (i = 0; i < 34; i++) { q = along(CO, i / 33); hf += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(33.6 + (o.red || 0) * 3 * Math.sin(t * 9 + i)) + '" fill="' + cc + '"/>'; }
  c += G(sh, 0, 1, hs + hf + '<path d="' + d + '" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".28"/>' + P_(d, mixC("#a85e4c", "#8a1f14", o.red || 0), 3, ' stroke-dasharray="26 22" opacity=".7"')
    + (o.cb > 0 ? '<path d="' + d + '" stroke="' + BL + '" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85" stroke-dasharray="' + f(1500 * o.cb) + ' 3000"/>' : "") + (o.wat > 0 ? op(o.wat, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (j) { var p = wrap(t * 0.3 + j / 9, 0, 1), z = along(CO, p); return dropZ(z[0], z[1], 0.5, WATC); }).join("")) : ""));
  return g + onZ(c + (o.over || ""), t, o) + (o.top || "");
}
// ── نفق الأمعاء بالعرض ──
function zTun(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#f9e4d6"/>', i, a = "M-200 -300 L-200 330", b = "M-200 1300 L-200 790";
  for (i = 0; i < 14; i++) { var x = -170 + i * 72, y = 330 + 8 * Math.sin(t * 2 + i), z = 790 + 8 * Math.sin(t * 2 + i + 1); a += " C" + f(x) + " " + f(y + 46) + " " + f(x + 40) + " " + f(y + 46) + " " + f(x + 42) + " " + f(y); b += " C" + f(x) + " " + f(z - 46) + " " + f(x + 40) + " " + f(z - 46) + " " + f(x + 42) + " " + f(z); }
  a += " L900 -300 Z"; b += " L900 1300 Z";
  return s + shape(a, GUTC, true, 3.6) + shape(b, GUTC, true, 3.6) + '<path d="M-200 262 Q320 280 860 262 M-200 860 Q320 842 860 860" stroke="#c2705c" stroke-width="7" fill="none" opacity=".7"/>';
}
function enzZ(x, y, s, m, fl) { var r = (10 + 32 * m) * Math.PI / 180, p = f(Math.cos(r) * 46) + " ", q = f(Math.sin(r) * 46); return G(x, y, s, '<g transform="scale(' + (fl ? -1 : 1) + ' 1)">' + shape("M" + p + "-" + q + " A46 46 0 1 0 " + p + q + " L4 0 Z", "#5d86b0", true, 3.4) + shine("M-26 -22 A34 34 0 0 1 -6 -34", 6, 0.6) + '</g>'); }
// ── أكل ──
function chick(x, y, s, r) { return G(x, y, s, shape("M52 8 L96 26 C104 22 116 28 112 38 C118 46 106 56 98 48 L46 34 Z", "#f6efdc", false, 3) + shape("M-70 -8 C-72 -50 -22 -64 14 -48 C48 -34 72 -6 60 24 C50 48 6 52 -26 44 C-54 38 -70 18 -70 -8 Z", "#c8762f", true, 3.4) + P_("M-46 -20 q10 -14 24 -8 M-20 10 q14 -10 28 2 M14 -20 q14 -4 20 8 M-44 14 q8 8 18 4", "#8a4a18", 3) + shine("M-50 -24 C-38 -44 -14 -48 4 -42", 7, 0.45), r); }
function fries(x, y, s) { var g = ""; [[-40, -8], [-26, 5], [-12, -4], [2, 7], [16, -6], [30, 6], [42, -3]].forEach(function (q, i) { g += '<g transform="rotate(' + q[1] * 1.6 + ' ' + q[0] + ' 0)">' + R(q[0] - 7, -92 - (i % 3) * 14, 14, 100, "#f2c14e", 2.4, 2) + '</g>'; }); return G(x, y, s, g + shape("M-56 -20 Q0 4 56 -20 L44 74 H-44 Z", "#c8432e", true, 3.2) + shape("M-20 14 h40 v26 h-40 Z", "#fbf4e4", false, 2)); }
function plateS(x, y, w, inner) { return (inner || "") + G(x, y, 1, shape("M" + f(-w) + " -8 H" + f(w) + " C" + f(w * 0.86) + " 14 " + f(w * 0.6) + " 20 " + f(w * 0.42) + " 20 H" + f(-w * 0.42) + " C" + f(-w * 0.6) + " 20 " + f(-w * 0.86) + " 14 " + f(-w) + " -8 Z", "#fbf7ea", false, 3)); }
function steam(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14) * 0.7, P_("M" + f(x - 30 + i * 30) + " " + f(y - p * 60) + " q-12 -14 0 -28 t0 -28", "#fff", 6)); } return s; }
function broc(x, y, s) { return G(x, y, s, shape("M-12 10 L-16 60 H16 L12 10 Z", "#a9c56a", true, 3) + [[-32, 0, 26], [32, 0, 26], [0, -26, 32], [-16, 6, 22], [16, 6, 22]].map(function (q) { return circle(q[0], q[1], q[2], "#5f8f3a", true, 3); }).join("")); }
function carrot(x, y, s, r) { return G(x, y, s, P_("M-52 -4 q-26 -20 -34 -8 M-54 0 q-32 0 -36 10 M-52 4 q-18 18 -30 20", "#5f8f3a", 7) + shape("M-56 -20 C-40 -30 70 -10 92 0 C70 10 -40 30 -56 20 C-64 8 -64 -8 -56 -20 Z", "#e58436", true, 3.2) + P_("M-30 -20 v14 M0 18 v-12 M28 -12 v10", "#a8531a", 3), r); }
function cuc(x, y, s, r) { return G(x, y, s, circle(0, 0, 40, "#6f9a3a", false, 3.2) + circle(0, 0, 32, "#dbe9a8", false, 0) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="0" cy="-16" rx="4" ry="8" fill="#a9c46a" transform="rotate(' + i * 60 + ')"/>'; }).join(""), r); }
function oat(x, y, s, t) { var g = E(0, -4, 104, 26, "#f0dcb0", 3.2), i; for (i = 0; i < 22; i++) g += '<ellipse cx="' + f((hash(i) - 0.5) * 168) + '" cy="' + f(-5 + (hash(i + 30) - 0.5) * 26) + '" rx="10" ry="5" fill="' + (i % 2 ? "#dcbc7e" : "#f8ebc8") + '" stroke="#a8854a" stroke-width="1.6" transform="rotate(' + i * 40 + ' ' + f((hash(i) - 0.5) * 168) + ' ' + f(-5 + (hash(i + 30) - 0.5) * 26) + ')"/>'; return G(x, y, s, g + shape("M-106 -2 C-100 60 -60 90 0 90 C60 90 100 60 106 -2 C80 26 -80 26 -106 -2 Z", "#5d86a8", true, 3.4) + steam(0, -30, t, 1)); }
function plateTop(x, y, r, i, t) { var g = circle(4, 6, r, INK, false, 0) + circle(0, 0, r, "#fbf7ea", false, 3.4) + circle(0, 0, r * 0.72, "#f1ead6", false, 2), z = r / 100; return G(x, y, 1, '<g opacity="1">' + g + '</g>' + [chick(-6, 0, 0.62 * z, 20), broc(0, -4, 0.85 * z), E(0, 0, 50 * z, 38 * z, "#fdfaf0", 3) + circle(0, 0, 19 * z, "#f2b83c", false, 2.4), carrot(0, 0, 0.6 * z, -30), cuc(-18 * z, -8 * z, 0.62 * z, 0) + cuc(20 * z, 10 * z, 0.62 * z, 30)][i % 5]); }
// ── أوض ──
function roomZ(t, col) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1660" fill="' + (col || "#e9dcc0") + '"/>'; for (var i = -8; i < 17; i++) s += '<rect x="' + (i * 80) + '" y="-700" width="34" height="1660" fill="#fff" opacity=".16"/>';
  return s + '<rect x="-700" y="940" width="2040" height="900" fill="#b88a5e"/><rect x="-700" y="940" width="2040" height="900" fill="url(#hatch)" opacity=".6"/>' + line(-700, 940, 1340, 940, INK, 3.4) + R(-700, 916, 2040, 24, "#f4ecd8", 2.6);
}
function winZ(x, y, t) { return R(x, y, 170, 200, "#cfe4ec", 4, 6) + clipD("M" + (x + 3) + " " + (y + 3) + " h164 v194 h-164 Z", G(x + wrap(t * 14, -60, 230), y + 70, 1, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff"/>')) + line(x + 85, y, x + 85, y + 200, INK, 4) + line(x, y + 100, x + 170, y + 100, INK, 4); }
function plantZ(x, y, t) { return [-34, -16, 2, 18, 36].map(function (a, i) { return '<g transform="rotate(' + f(a + 2 * Math.sin(t * 1.5 + i)) + ' ' + x + ' ' + y + ')">' + shape("M" + x + " " + y + " c-22 -50 -16 -110 0 -140 c16 30 22 90 0 140 Z", i % 2 ? "#6f9a4a" : "#58823a", true, 2.6) + '</g>'; }).join("") + shape("M" + (x - 40) + " " + (y - 4) + " h80 l-12 76 h-56 Z", "#c8623f", true, 3); }
function tableZ(x0, x1, y) { return R(x0, y, x1 - x0, 24, "#9a6a3e", 3.4, 5) + R(x0 + 24, y + 24, 22, 960 - y, "#7d5430", 3) + R(x1 - 46, y + 24, 22, 960 - y, "#7d5430", 3); }
function stool(x, y) { return R(x - 52, y, 104, 20, "#c8623f", 3.2, 8) + R(x - 42, y + 20, 14, 955 - y - 20, "#7d5430", 2.8) + R(x + 28, y + 20, 14, 955 - y - 20, "#7d5430", 2.8); }
function lensP(x, y, r, k, inner, bg, px, py) { k = pop(k); if (k <= 0) return ""; return (px == null ? "" : [0.25, 0.5, 0.75].map(function (p, i) { return circle(lerp(px, x, p * 0.55), lerp(py, y, p * 0.55), 6 + i * 3, "#f3d9b4", false, 2.6); }).join("")) + G(x, y, k, lens(0, 0, r, inner, bg)); }
function mini(z, cx, cy, o, t) { return '<g transform="scale(' + z + ') translate(' + -cx + ' ' + -cy + ')">' + zB(Object.assign({ bare: 1 }, o), t) + '</g>'; }
// ── الحصان من الجنب، وشه لليمين. (x, y) نص الجسم ──
function hleg(P, c, back) { var g = "", W = back ? [40, 25, 17, 15] : [30, 22, 16, 15], i, L = [], R_ = []; for (i = 0; i < P.length; i++) { L.push([P[i][0] - W[i] / 2, P[i][1]]); R_.unshift([P[i][0] + W[i] / 2, P[i][1]]); } var e = P[P.length - 1]; return shape(smooth(L) + " L" + f(R_[0][0]) + " " + f(R_[0][1]) + smooth(R_).replace(/^M[^C]*/, " ") + " Z", c, false, 2.8) + shape("M" + f(e[0] - 9) + " " + f(e[1] - 2) + " h18 l8 20 h-32 Z", "#3a332c", false, 2.4); }
function horse(x, y, s, t, o) {
  o = o || {}; var g = "", c = "#a8683a", cd = "#8a5230", tl = 10 * Math.sin(t * 2.4), hd = 3 * Math.sin(t * 1.6);
  g += hleg([[-120, 0], [-104, 66], [-124, 118], [-120, 176]], cd, 1) + hleg([[78, 10], [84, 74], [82, 124], [84, 176]], cd);
  g += '<path d="M-176 -66 C-214 -50 ' + f(-216 + tl) + ' 20 ' + f(-206 + tl * 1.6) + ' 84 C' + f(-190 + tl) + ' 60 -176 20 -172 -30 Z" fill="#3a2a20" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  var B = closed([[-20, -88], [-80, -80], [-138, -94], [-178, -64], [-182, -14], [-140, 24], [-60, 40], [20, 38], [84, 24], [122, -18], [128, -66], [70, -112], [30, -98]]);
  var N = "M44 -96 C84 -132 116 -176 148 -204 L186 -168 C172 -140 156 -96 130 -28 C104 -30 60 -50 44 -96 Z";
  g += shape(B, c, true, 3) + shape(N, c, true, 3) + '<path d="M58 -98 C92 -128 122 -170 150 -198 L176 -160 C160 -120 148 -80 124 -36 C96 -40 70 -60 58 -98 Z" fill="' + c + '"/>';
  g += shine("M-130 -76 C-100 -66 -60 -64 -20 -72", 10, 0.18) + P_("M-150 -40 C-130 -20 -124 4 -132 20 M92 -30 C84 -10 84 8 92 20", "#6e3f20", 2.6);
  g += hleg([[-146, 0], [-134, 66], [-158, 118], [-152, 178]], c, 1) + hleg([[100, 6], [104, 74], [102, 124], [104, 178]], c);
  // الراس
  var J = o.chew ? 4 * Math.abs(Math.sin(t * 6)) : 0;
  g += '<g transform="translate(166 -192) rotate(' + f(hd) + ')">' + shape("M-22 -14 C-24 -34 -14 -46 -6 -48 C2 -36 4 -24 0 -12 Z", cd, false, 2.4) + shape("M14 " + f(48 + J) + " C30 " + f(58 + J) + " 58 " + f(74 + J) + " 76 " + f(78 + J) + " C84 " + f(74 + J) + " 84 68 78 62 L20 34 Z", cd, false, 2.6)
    + shape("M-20 -10 C-4 -26 18 -20 30 -2 C44 20 72 40 92 52 C100 60 98 76 84 78 C66 78 40 66 20 58 C-4 52 -26 30 -20 -10 Z", c, true, 3) + shape("M6 -14 C2 -34 10 -48 18 -52 C26 -40 26 -24 20 -12 Z", c, false, 2.6)
    + shape("M12 -14 C22 -10 34 12 36 26 C26 20 14 4 12 -14 Z", "#f6efe0", false, 1.6) + circle(20, 14, 5.6, "#1d1712", false, 1.6) + circle(22, 12, 1.8, "#fff", false, 0) + E(86, 60, 4, 3, "#3a2016", 0) + P_("M62 70 Q74 70 86 74", INK, 2.4)
    + (o.chew ? P_("M78 78 q18 14 " + f(24 + J) + " 34 M72 80 q8 18 6 36 M80 76 q26 4 38 16", "#6f9a3a", 5) : "") + '</g>';
  g += shape("M172 -214 C150 -226 124 -196 96 -158 C72 -128 48 -112 30 -104 C50 -96 70 -96 84 -108 C88 -96 100 -100 104 -120 C112 -112 120 -120 120 -140 C132 -134 138 -146 138 -162 C150 -160 158 -174 158 -190 C168 -190 176 -202 172 -214 Z", "#3a2a20", false, 2.6);
  return G(x, y, s, g);
}
function meadow(t) {
  var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="1500" fill="#cfe3e6"/>' + G(500, 250, 1, circle(0, 0, 50, "#f3cf63", false, 3)) + [[0, 230], [320, 330]].map(function (q, i) { return G(wrap(q[0] + t * 10, -160, 760), q[1], 1.5, '<path d="M0 20 c-20 0 -20 -26 0 -26 c4 -22 40 -22 44 0 c22 0 22 26 0 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>'); }).join("");
  s += shape("M-700 640 C-300 540 0 620 240 580 C480 540 800 620 1340 560 V1700 H-700 Z", "#a9c27a", true, 3) + shape("M-700 800 C-200 760 300 820 1340 780 V1700 H-700 Z", "#8fb05c", true, 3);
  for (var i = 0; i < 34; i++) { var x = -80 + hash(i) * 800, y = 830 + hash(i + 50) * 220, w = 4 * Math.sin(t * 2 + i); s += P_("M" + f(x) + " " + f(y) + " q" + f(-6 + w) + " -14 " + f(-9 + w) + " -26 M" + f(x) + " " + f(y) + " q" + f(w) + " -18 " + f(2 + w) + " -32 M" + f(x) + " " + f(y) + " q" + f(6 + w) + " -12 " + f(12 + w) + " -22", "#55782f", 3.4); }
  return s;
}
// زيزو: وقفات
var ZP = {
  HOLD: { tr: -90, th1: 93, sh1: 90, th2: 85, sh2: 90, ua1: 124, fa1: 8, ua2: 92, fa2: 40, hd: 6 },
  SITF: { tr: -86, th1: 2, sh1: 90, th2: 6, sh2: 92, ua1: 62, fa1: -22, ua2: 70, fa2: -10, hd: 0 },
  THINK: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -78, ua2: 100, fa2: 60, hd: -8 },
  HURT: { tr: -76, th1: 86, sh1: 98, th2: 74, sh2: 102, ua1: 116, fa1: 14, ua2: 96, fa2: 22, hd: 18 },
  RUN: { tr: -76, th1: 40, sh1: 110, th2: 122, sh2: 170, ua1: 150, fa1: 60, ua2: 30, fa2: -50, hd: 0 },
  RUN2: { tr: -76, th1: 122, sh1: 170, th2: 40, sh2: 110, ua1: 30, fa1: -50, ua2: 150, fa2: 60, hd: 0 },
  POINT: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -20, ua2: 96, fa2: 100, hd: 0 }
};
function ZZo(o) { return Object.assign({ who: "zizo" }, o || {}); }
// ── المشاهد ──  (c = وقت الكلمة من أول السطر)
var c = cue, C1 = [320, 522, 1];
function split2(l, r) { return clipD("M-20 -20 H314 V1100 H-20 Z", l) + clipD("M326 -20 H700 V1100 H326 Z", r) + '<rect x="314" y="-20" width="12" height="1120" fill="' + INK + '"/>'; }
// 0: لو شلت المرارة… إيه اللي هيحصل لجسمك؟
var K0 = function (u) { return mixK(FB, HB, kk(u, 0.15, 1.15)); };
shot(0, K0, function (u, d, t) {
  var a = c(0, "المرارة…"), z = kk(u, a + 0.5, a + 1.0), e = c(0, "لجسمك؟"), K = K0(u);
  return zB({ mood: u > a + 0.6 ? "wow" : "ok", ly: u > a ? 2 : 0, xr: kk(u, -0.1, 0.25), rex: winZ(60, 260, t) + plantZ(560, 850, t), conc: 0.4, hl: 1 - z, dash: z, noG: z > 0.2, gOp: 1 - kk(u, a + 0.8, a + 1.15), gx: -190 * z, gy: 60 * z, gr: -20 * z }, t) + SC(K, qMark(530, 300, u - e + 0.35, t, 1.15));
});
// 1: كيس صغير شبه الكمتراية، تحت الكبد
var K1 = function (u, d) { return mixK(HB, [318, 124, 0.69], kk(u, 0.2, d)); };
shot(1, K1, function (u, d, t) {
  var p = c(1, "الكمتراية،"), l = c(1, "الكبد"), K = K1(u, d), q = PT(K, 236, 600), g = "";
  if (u > p) for (var i = 0; i < 6; i++) { var w = i / 5; g += circle(lerp(486, q[0] + 40, w), lerp(388, q[1] - 60, w) + 30 * Math.sin(w * 3.14), 4.5, ORANGE, false, 1.6); }
  return zB({ hl: 0.7 + 0.3 * (1 - kk(u, l, l + 0.3)), conc: 0.4, dim: 0.3, liv: kk(u, l - 0.1, l + 0.3), ly: 2 }, t)
    + SC(K, op(kk(u, p, p + 0.3), g) + haloP("المرارة", 146, q[1] + 70, 50, GRN, u - 0.1) + pbub(540, 290, u - p + 0.1, circle(5, 7, 92, INK, false, 0) + circle(0, 0, 92, "#fbf4e4", false, 4) + pear(0, 10, 0.62, t)) + haloP("الكبد", 262, PT(K, 0, 300)[1], 54, LIVC, u - l + 0.05));
});
// 2: ناس كتير فاكرة إنها هي اللي بتعمل العصارة
shot(2, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = c(2, "فاكرة"), b = c(2, "بتعمل"), e = c(2, "الصفرا."), s = roomZ(t, "#dfe4d2");
  s += E(320, 1026, 250, 14, "#2a2622", 0, ' opacity=".22"') + person(505, 775, 2.65, ZP.THINK, { who: "fikri", flip: 1 }) + person(140, 775, 2.65, ZP.THINK, ZZo());
  var k = pop(u - a + 0.15), cl = [[-170, 20, 74], [-110, -80, 80], [0, -120, 96], [110, -84, 82], [172, 16, 74], [110, 100, 78], [0, 120, 84], [-110, 104, 76]];
  s += [[182, 512, 11], [206, 478, 17], [458, 512, 11], [434, 478, 17]].map(function (q) { return k > 0 ? circle(q[0], q[1], q[2], "#fffdf6", false, 3) : ""; }).join("");
  var g = cl.map(function (q) { return circle(q[0], q[1], q[2], "#fffdf6", false, 4); }).join("") + E(0, 0, 176, 128, "#fffdf6", 0);
  g += G(-10, -98, 1.0, zG({ fill: 0.8, conc: 0.4 }, t), 8) + gearS(-114, 6, 40, t, 1.6, "#b9bcc0") + gearS(106, -34, 32, t, -2, "#b9bcc0");
  if (u > b - 0.1) for (var i = 0; i < 3; i++) { var q = wrap(t * 0.9 + i / 3, 0, 1); g += op(Math.sin(q * 3.14), dropZ(110, 10 + q * 80, 0.62, BL)); }
  s += G(320, 318, k * 0.86, g);
  return s + haloP("؟", 540, 200, 90, ORANGE, u - b) + noX(320, 318, 138, u - e - 0.1);
});
// 3: اللي بيعملها هو الكبد، أكتر من نص لتر كل يوم
var K3 = function (u, d) { return mixK(HB, [320, 126, 0.7], kk(u, 0, d)); };
shot(3, K3, function (u, d, t) {
  var a = c(3, "الكبد،"), b = c(3, "أكتر"), e = c(3, "كل"), s, L0 = [[130, 330], [190, 250], [270, 220], [330, 240], [210, 370], [290, 300], [440, 230], [120, 410], [500, 250], [370, 290]];
  var dr = clipD(ZLIV, L0.map(function (q, i) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), to = q[0] > 360 ? [430, 306] : [274, 340]; return op(kk(u, 0.4, 0.9) * Math.min(1, p * 5) * (1 - Math.pow(p, 6)), dropZ(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.6, BL)); }).join(""));
  s = zB({ mood: u > b ? "wow" : "ok", dim: 0.6, conc: 0.4, fill: 0.6, liv: kk(u, 0.3, a), over: dr + op(kk(u, 0.6, 1), bf(ZHA, t, 5, 0.6, 6) + bf(ZHB, t, 5, 0.6, 6) + bf(ZCB, t, 7, 0.5, 6)) }, t);
  var K = K3(u, d), o = haloP("الكبد", 262, PT(K, 0, 296)[1], 54, LIVC, u - a + 0.1);
  var F = kk(u, b, b + 1.2), B = "M-34 -190 V-146 C-36 -112 -78 -104 -80 -62 V150 Q-80 172 -58 172 H58 Q80 172 80 150 V-62 C78 -104 36 -112 34 -146 V-190 Z", lv = lerp(170, 26, F);
  o += pbub(536, 318, u - b + 0.35, G(0, 0, 0.7, '<path d="' + B + '" fill="#eef4f2" stroke="' + INK + '" stroke-width="5"/>' + clipD(B, '<path d="M-90 ' + f(lv) + ' q22 ' + f(-8 * Math.sin(t * 6)) + ' 45 0 t45 0 t45 0 t45 0 V190 H-90 Z" fill="' + BL + '"/>') + '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + R(-42, -210, 84, 26, GRN, 4, 5) + shine("M-60 -46 V130", 9, 0.7) + op(kk(u, b + 0.6, b + 0.9), halo("+½", 0, 116, 66, INK) + halo("لتر", 0, 14, 54, INK))));
  o += pbub(108, 280, u - e + 0.1, clockC(0, 0, 72, Math.min(0.999, kk(u, e, e + 0.9)), t, ORANGE)) + haloP("كل يوم", 108, 408, 42, INK, u - e);
  return s + SC(K, o);
});
// 4: مجرد مخزن، بتشيل العصارة وتسحب منها المية
shot(4, function (u) { return mixK(HB, [232, 545, 1.45], kk(u, 1.1, 2.2)); }, function (u, d, t) {
  var a = c(4, "بتشيل"), b = c(4, "وتسحب"), m = c(4, "المية"), e = c(4, "مركزة."), over = op(1 - kk(u, b, b + 0.5), bf(ZHA, t, 5, 0.6, 6) + bf(ZHB, t, 5, 0.6, 6) + bf(ZCY.slice().reverse(), t, 5, 0.8, 5));
  if (u > b) for (var i = 0; i < 14; i++) { var q = wrap(t * 0.7 + i / 14, 0, 1), sd = i % 2 ? 1 : -1, y = 60 + hash(i + 2) * 100, lx = sd * (34 + q * 80), r = ZR * Math.PI / 180, X = ZN[0] + ZS * (lx * Math.cos(r) - y * Math.sin(r)), Y = ZN[1] + ZS * (lx * Math.sin(r) + y * Math.cos(r)); over += op(kk(u, b, m) * Math.sin(q * 3.14), dropZ(X, Y, 0.42, WATC, sd > 0 ? -68 : 112)); }
  var s = zB({ fill: lerp(0.15, 1, kk(u, a - 0.6, b)) - 0.22 * kk(u, m, e), conc: kk(u, m, e + 0.2), dim: 0.35, hl: 0.35, over: over }, t);
  s += op(1 - kk(u, b - 0.2, b), haloP("مخزن", 200, 720, 46, GRN, u - c(4, "مخزن،") + 0.1)) + op(1 - kk(u, e - 0.35, e - 0.15), haloP("مية", 104, 690, 36, "#2f6fa0", u - m + 0.05)) + haloP("مركزة", 226, 726, 42, BD, u - e + 0.1);
  return s;
});
// 5: أكلة دسمة → بتتعصر
shot(5, function (u) { var a = c(5, "بتتعصر") - 0.08; if (u < a) return [lerp(320, 330, u / a), 540, lerp(1, 1.06, u / a)]; return mixK(mixK(HB, [262, 560, 1.3], kk(u, a + 0.25, a + 0.85)), [310, 122, 0.69], kk(u, c(5, "على") - 0.3, d5())); }, function (u, d, t) {
  var a = c(5, "بتتعصر") - 0.08;
  if (u < a) {
    var s = roomZ(t) + winZ(420, 230, t) + stool(150, 700), P = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)), W = jw(150, 684, 3.6, P, "W1");
    return s + person(150, 684, 3.6, P, ZZo({ mouth: Math.sin(t * 7) > 0 })) + chick(W[0] + 34, W[1] - 26, 0.5, -60) + tableZ(270, 620, 640) + plateS(440, 622, 130, chick(390, 592, 0.72, 0) + chick(490, 590, 0.72, 170) + fries(440, 560, 0.62)) + steam(440, 500, t, 1) + haloP("دسمة", 470, 800, 62, "#a8740a", u - c(5, "دسمة،") + 0.12);
  }
  var v = u - a, k = Math.min(1, v / 0.22), sq = ease(k) * (0.93 + 0.07 * Math.cos(v * 12)), m = kk(u, a + 0.1, c(5, "واحدة") + 0.3), top = "";
  for (var i = 0; i < 4; i++) { var y = [70, 70, 128, 128][i], sd = i % 2 ? 1 : -1, r = ZR * Math.PI / 180, F = function (x) { return [ZN[0] + ZS * (x * Math.cos(r) - y * Math.sin(r)), ZN[1] + ZS * (x * Math.sin(r) + y * Math.cos(r))]; }, A = F(sd * 112), B = F(sd * (52 + 8 * Math.sin(t * 14))); top += arrow(A[0], A[1], B[0], B[1], ORANGE, 9, k); }
  var DP = ZDU.slice(3), e = kk(u, c(5, "على") - 0.2, d);
  return zB({ mood: "happy", sq: sq, conc: 0.9, fill: lerp(1, 0.45, m), hl: 0.7, open: m, over: fatD(t, 1, 13) + '<path d="' + smooth(DP) + '" stroke="' + BL + '" stroke-width="30" stroke-linecap="round" fill="none" opacity=".75" stroke-dasharray="' + f(330 * e) + ' 900"/>' + op(e, fatD(t, 1, 11)) + bf(ZCY.concat(ZCB.slice(1)), t, 15, 0.85, 7.5, m), top: top }, t);
});
function d5() { return LN[5].end - LN[5].start; }
// 6: بتفتت الدهون لنقط صغيرة
shot(6, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = zTun(t), a = c(6, "بتفتت"), b = c(6, "لنقط"), h = c(6, "يهضمها."), k1 = kk(u, a + 0.2, a + 0.75), k2 = kk(u, b - 0.1, b + 0.5), i, j, x0 = lerp(-160, 300, kk(u, -0.2, 0.7)), y0 = 560;
  function coatZ(x, y, r, n, k) { var g = ""; for (var i = 0; i < n; i++) { var w = i / n * 6.283 + t * 0.4, q = r + lerp(160, 4, k); g += dropZ(x + Math.cos(w) * q, y + Math.sin(w) * q, Math.max(0.14, Math.min(0.34, r / 260)), BL, w * 57.3 - 90); } return g; }
  var ap = kk(u, 0, 0.75);
  s += op(1 - kk(u, a, a + 0.4), [0, 1, 2, 3, 4].map(function (i) { var p = wrap(t * 0.9 + i / 5, 0, 1); return dropZ(300 + 40 * Math.sin(i * 2), 300 + p * 130, 0.5, BL); }).join(""));
  if (k1 < 1) { var w = 1 + 0.05 * Math.sin(t * 14) * kk(u, a - 0.2, a); s += op(1 - k1 * 1.4, '<g transform="translate(' + f(x0) + ' ' + y0 + ') scale(' + w.toFixed(3) + ' ' + (2 - w).toFixed(3) + ')">' + fatZ(0, 0, 128) + '</g>' + coatZ(x0, y0, 128, 22, ap)); }
  if (k1 > 0) for (i = 0; i < 4; i++) { var an = i * 1.571 + 0.785, px = 300 + Math.cos(an) * lerp(56, 150, k1), py = y0 + Math.sin(an) * lerp(56, 112, k1) + 5 * Math.sin(t * 2 + i);
    if (k2 < 1) s += op(k1 * 2 * (1 - k2 * 1.4), fatZ(px, py, 62) + coatZ(px, py, 62, 12, 1));
    if (k2 > 0) for (j = 0; j < 5; j++) { var B = j * 1.257 + i, e = clamp((u - h + 0.15 - ((i * 5 + j) % 7) * 0.07) / 0.35), r = [27, 22, 29, 20, 24][j] * (1 - e), qx = 320 + (px - 300) * lerp(1, 1.35, k2) + Math.cos(B) * lerp(20, 58, k2), qy = py + Math.sin(B) * lerp(20, 52, k2) + 6 * Math.sin(t * 2.4 + i * 3 + j); if (r > 3) s += op(k2 * 2, fatZ(qx, qy, r) + coatZ(qx, qy, r, 7, 1)); } }
  var en = kk(u, h - 0.45, h); if (en > 0) [[120, 470, 0], [520, 470, 1], [120, 650, 0], [520, 650, 1], [320, 560, 0]].forEach(function (q, i) { s += op(en * 2, enzZ(q[0] + (q[2] ? 1 : -1) * 260 * (1 - en) + 14 * Math.sin(t * 5 + i), q[1], 1.05, Math.abs(Math.sin(t * 10 + i)), q[2])); });
  s += op(1 - kk(u, a - 0.3, a), haloP("العصارة", 320, 250, 58, GRN, u)) + op(1 - kk(u, b - 0.2, b), haloP("الدهون", 400, 930, 62, "#a8740a", u - c(6, "الدهون") + 0.1)) + op(1 - kk(u, h - 0.5, h - 0.3), haloP("نقط صغيرة", 400, 930, 62, "#a8740a", u - b)) + haloP("هضم", 400, 930, 66, "#2f5f8f", u - h + 0.2);
  return s + lensP(112, 912, 92, 1, G(0, 0, 0.19, G(-320, -290, 1, zB({ noG: 0, conc: 0.6, mood: "happy", room: "#dfe4d2" }, t) + ring(290, 740, 130, t, 1).replace(/stroke-width="[^"]*"/g, 'stroke-width="26"'))), "#dfe4d2");
});
// 7: لو المخزن اتشال، مين هيهضم الدهون؟
var K7 = function (u, d) { return mixK(HB, [320, 150, 0.72], kk(u, 0.3, d)); };
shot(7, K7, function (u, d, t) {
  var a = c(7, "اتشال،"), b = c(7, "مين"), k = kk(u, a, a + 0.5), K = K7(u, d);
  return zB({ mood: u > a ? "wow" : "ok", ly: 2, conc: 0.7, gOp: 1 - kk(u, a + 0.2, a + 0.55), gx: -180 * k, gy: 40 * k, dash: kk(u, a, a + 0.3), noG: u > a + 0.1, dim: 0.1, over: fatD(t, kk(u, 0.2, 0.6), lerp(13, 23, kk(u, b - 0.2, d))) }, t) + SC(K, qMark(530, 300, u - a - 0.3, t, 1.15) + haloP("الدهون", 470, 962, 54, "#a8740a", u - c(7, "الدهون؟") + 0.15));
});
// 8: العملية
shot(8, function (u) { var a = c(8, "القناة") - 0.12; if (u < a) return [320, 522, 1 + 0.05 * u]; return mixK(mixK(HB, [300, 470, 1.6], kk(u, a + 0.1, a + 0.6)), [320, 140, 0.69], kk(u, c(8, "ويطلعها") - 0.15, c(8, "فتحة"))); }, function (u, d, t) {
  var a = c(8, "القناة"), b = c(8, "ويطلعها"), e = c(8, "فتحة"), k = kk(u, b, e + 0.35), cl = kk(u, a + 0.1, a + 0.5), top = "", HX = 330, HY = 852;
  var tx = lerp(ZN[0], HX, k), ty = lerp(ZN[1], HY - 30, k * k);
  top += op(kk(u, b - 0.3, b), E(HX, HY, 48, 24, "#5d2a22", 5) + E(HX, HY, 58, 32, "none", 5));
  // ماسك الجراحة
  var gx = lerp(520, 330, kk(u, a - 0.5, a)) + 190 * kk(u, a + 0.8, a + 1.1), gy = lerp(640, 470, kk(u, a - 0.5, a)) + 170 * kk(u, a + 0.8, a + 1.1);
  top += u < a + 1.2 ? P_("M" + f(gx + 16) + " " + f(gy + 16) + " L" + f(gx + 460) + " " + f(gy + 440), INK, 21) + P_("M" + f(gx + 16) + " " + f(gy + 16) + " L" + f(gx + 460) + " " + f(gy + 440), "#c9ced3", 15) + P_("M" + f(gx + 20) + " " + f(gy + 14) + " L" + f(gx - 16 + 5 * cl) + " " + f(gy - 26 + 4 * (1 - cl)) + " M" + f(gx + 14) + " " + f(gy + 20) + " L" + f(gx - 30 + 9 * cl) + " " + f(gy - 6 - 6 * cl), INK, 9) + P_("M" + f(gx + 20) + " " + f(gy + 14) + " L" + f(gx - 16 + 5 * cl) + " " + f(gy - 26 + 4 * (1 - cl)) + " M" + f(gx + 14) + " " + f(gy + 20) + " L" + f(gx - 30 + 9 * cl) + " " + f(gy - 6 - 6 * cl), "#e6e9ec", 5) : "";
  var s = zB({ mood: "sleep", room: "#d5e6e3", conc: 0.7, fill: lerp(1, 0.3, k), clip: cl, dim: 0.2, noG: u > b, dash: kk(u, b, b + 0.3), gx: tx - ZN[0], gy: ty - ZN[1], gs: lerp(1, 0.42, k), gOp: 1 - kk(u, e + 0.3, e + 0.55), hl: 0, top: top }, t);
  s += op(1 - kk(u, b - 0.4, b - 0.15), haloP("قفل القناة", 300, 350, 34, ORANGE, u - a - 0.2));
  s += u > b ? SC([320, 140, 0.69], arrow(520, 880, 400, 1026, ORANGE, 10, kk(u, e, e + 0.3)) + haloP("فتحة صغيرة", 480, 862, 46, ORANGE, u - e + 0.05)) : "";
  // الدكتور
  var ds = roomZ(t, "#d5e6e3");
  if (u < a - 0.12) return ds + P_("M150 -60 V150 L230 190", INK, 13) + P_("M150 -60 V150 L230 190", "#c9ced3", 8) + shape("M150 236 C160 180 300 180 310 236 Z", "#c9ced3", true, 3.6) + shape("M166 238 H294 L400 640 H60 Z", "#fff6cf", false, 0).replace(/stroke-width="0"/, 'stroke-width="0" opacity=".45"')
    + person(400, 640, 3.4, Object.assign({}, POSE.STAND, { tr: -96, ua1: 40 + 5 * Math.sin(t * 5), fa1: 60, ua2: 52, fa2: 44, hd: 16 }), { who: "fikri", flip: 1 }) + R(50, 730, 540, 34, "#a9c3cf", 3.6, 12) + R(100, 764, 24, 190, STEEL, 3) + R(516, 764, 24, 190, STEEL, 3) + person(300, 696, 2.6, POSE.LIE, ZZo({ eyes: 0 }));
  return s;
});
// 9: الطريق الأساسي مفتوح
var K9 = function (u, d) { return mixK(HB, [320, 160, 0.73], kk(u, 0.4, d)); };
shot(9, K9, function (u, d, t) {
  var a = c(9, "الكبد"), b = c(9, "للأمعاء"), e = c(9, "مفتوح"), m = kk(u, 0.2, b + 0.4), P = ZHA.concat(ZCB.slice(1)), K = K9(u, d);
  return zB({ mood: u > e ? "happy" : "ok", ly: 2, noG: 1, gOp: 0, dash: 0.7, dim: 0.35, liv: kk(u, a - 0.2, a + 0.2) * (1 - kk(u, b, b + 0.3)), open: m, over: '<path d="' + smooth(P) + '" stroke="' + mixC(BL, "#c6e23c", 0.5 + 0.5 * Math.sin(t * 6)) + '" stroke-width="14" fill="none" stroke-dasharray="' + f(470 * m) + ' 900"/>' + bf(P, t, 12, 0.5, 8, m) + '<path d="' + smooth(ZDU.slice(3)) + '" stroke="' + BL + '" stroke-width="28" stroke-linecap="round" fill="none" opacity=".7" stroke-dasharray="' + f(300 * kk(u, b, d)) + ' 900"/>' + arrow(470, 430, 470, lerp(430, 680, kk(u, 0.6, b)), GRN, 18, kk(u, 0.5, 0.8)) }, t)
    + SC(K, haloP("الكبد", 250, PT(K, 0, 300)[1], 50, LIVC, u - a + 0.05) + haloP("الأمعاء", 176, 990, 48, LIVC, u - b + 0.05) + G(530, 280, 1.2, check(0, 0, u - e + 0.05)) + haloP("مفتوح", 530, 400, 50, GRN, u - e + 0.05));
});
// 10: الكبد يكمل شغله
var K10 = function (u, d) { return mixK([320, 130, 0.7], HB, kk(u, 0, d)); };
shot(10, K10, function (u, d, t) {
  var b = c(10, "ولا"), K = K10(u, d), L0 = [[130, 330], [190, 250], [270, 220], [330, 240], [210, 370], [290, 300], [440, 230], [120, 410], [500, 250]], n = kk(u, b - 0.1, b + 0.2);
  var s = zB({ mood: u > b - 0.1 ? "whistle" : "ok", noG: 1, gOp: 0, dash: 0.5, dim: 0.45, liv: 1, open: 1, over: gearS(120, 300, 50, t, 1.4, "#f3c64a") + gearS(196, 258, 36, t, -1.9, "#f4efe0") + clipD(ZLIV, L0.map(function (q, i) { var p = wrap(t * 0.6 + i * 0.37, 0, 1), to = q[0] > 360 ? [430, 306] : [274, 340]; return op(Math.min(1, p * 5) * (1 - Math.pow(p, 6)), dropZ(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.7, BL)); }).join("")) + dripP(ZHA.concat(ZCB.slice(1)), t, 8, 0.4, 1, 0.5) }, t);
  return s + SC(K, op(n, [0, 1, 2, 3].map(function (i) { var p = wrap(t * 0.45 + i / 4, 0, 1), sd = i % 2 ? 1 : -1; return op(Math.sin(p * 3.14), T(i % 2 ? "♪" : "♫", 320 + sd * (150 + p * 50), 400 - p * 190, 62, i % 2 ? ORANGE : GRN, 900)); }).join("")));
});
// 11: نقطة نقطة طول اليوم
var K11 = function (u, d) { var a = c(11, "بتنزل"), e = c(11, "طول"); return mixK(mixK(HB, [330, 640, 1.25], kk(u, a - 0.4, a + 0.5)), HB, kk(u, e - 0.35, e + 0.35)); };
shot(11, K11, function (u, d, t) {
  var a = c(11, "تتخزن،"), b = c(11, "نقطة"), e = c(11, "طول"), P = ZHA.concat(ZCB.slice(1)), K = K11(u, d);
  var s = zB({ mood: u > e ? "happy" : "ok", ly: 2, noG: 1, gOp: 0, dash: 1, dim: 0.1, open: 0.5 + 0.5 * Math.sin(t * 5), over: dripP(P, t, 7, 0.32, 1, 0.5) + [0, 1, 2].map(function (i) { var p = wrap(t * 0.8 + i / 3, 0, 1), q = along([[296, 726], [270, 756], [270, 790], [320, 838], [400, 842]], p); return op(1 - p * p, dropZ(q[0], q[1], 0.55 * (1 - p * 0.3), BL)); }).join("") + op(1 - kk(u, a + 0.5, a + 0.8), G(212, 540, 1, noX(0, 0, 66, u - a + 0.05))) }, t);
  s += op(1 - kk(u, e - 0.3, e - 0.1), haloP("نقطة", 470, 600, 42, GRN, u - b) + haloP("نقطة", 470, 660, 42, GRN, u - b - 0.35));
  return s + SC(K, pbub(530, 300, u - e + 0.1, circle(4, 6, 92, INK, false, 0) + circle(0, 0, 92, mixC("#bfe0ee", "#2e3a5c", 0.5 + 0.5 * Math.sin((u - e) * 5 - 1.2)), false, 4) + [0, 1].map(function (i) { var w = (u - e) * 5 - 1.6 + i * Math.PI, X = Math.cos(w) * 54, Y = Math.sin(w) * 54; return i ? shape("M" + f(X - 4) + " " + f(Y - 20) + " a20 20 0 1 0 16 32 a18 18 0 0 1 -16 -32 Z", "#f4efe0", false, 2) : circle(X, Y, 19, "#f3c64a", false, 2.6); }).join("") + clipD("M-92 0 a92 92 0 0 0 184 0 Z", '<rect x="-92" y="22" width="184" height="80" fill="#8fb05c" stroke="' + INK + '" stroke-width="3"/>') + circle(0, 0, 92, "none", false, 4)) + haloP("نقطة نقطة", 480, 985, 50, GRN, u - e + 0.05));
});
// 12: قبل / بعد
shot(12, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var b = c(12, "بس"), e = c(12, "الدفعة"), p = wrap(t * 0.62, 0, 1), sq = p < 0.5 ? ease(Math.min(1, p / 0.16)) : 1 - ease((p - 0.5) / 0.3), P = ZCY.concat(ZCB.slice(1));
  var L = '<g transform="translate(483 522) scale(.5) translate(-320 -290)">' + zB({ conc: 0.9, sq: sq, fill: lerp(1, 0.5, sq), open: sq, over: fatD(t, 1, 12) + op(sq, bf(P, t, 18, 1.2, 8) + '<path d="' + smooth(ZDU.slice(3)) + '" stroke="' + BL + '" stroke-width="34" stroke-linecap="round" fill="none" opacity=".8" stroke-dasharray="' + f(330 * sq) + ' 900"/>') }, t) + '</g>';
  var Rr = '<g transform="translate(157 522) scale(.5) translate(-320 -290)">' + zB({ mood: u > c(12, "بتهضم") && u < b ? "happy" : "ok", room: "#dfe4d2", noG: 1, gOp: 0, dash: 0.8, open: 0.4, over: fatD(t, 1, lerp(12, 9, kk(u, 0.4, b))) + dripP(ZHA.concat(ZCB.slice(1)), t, 6, 0.28, 1, 0.62) }, t) + '</g>';
  var s = '<rect x="-700" y="-700" width="2040" height="2500" fill="#eebfa4"/>' + split2(Rr, L);
  s += tag("بعد", 157, 905, u + 0.05, GRN, 44) + tag("قبل", 483, 905, u + 0.05, ORANGE, 44) + check(262, 210, u - c(12, "بتهضم") - 0.1);
  return s + haloP("دفعة قوية", 483, 1002, 46, ORANGE, u - e + 0.05);
});
// 13: طبق محمر مرة واحدة
shot(13, function (u) { var k = kk(u, c(13, "ممكن") - 0.2, c(13, "ممكن") + 0.5); return [lerp(330, 250, k), lerp(540, 560, k), lerp(1, 1.35, k)]; }, function (u, d, t) {
  var b = c(13, "ممكن"), g = c(13, "بانتفاخ"), w = c(13, "وتقل."), bl = kk(u, g - 0.25, g + 0.4), P = u < b - 0.1 ? lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), 0.5 + 0.5 * Math.sin(t * 7)) : lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { tr: -100, ua1: 100, fa1: 14, ua2: 95, fa2: 10, hd: 14 }), kk(u, b - 0.1, b + 0.3)), W = jw(160, 684, 3.6, P, "W1");
  var s = roomZ(t) + winZ(430, 220, t) + stool(160, 700) + person(160, 684, 3.6, P, ZZo({ belly: bl * (1 + 0.06 * Math.sin(t * 5)), mouth: u < b ? Math.sin(t * 7) > 0 : 1, eyes: u > w ? 0 : 1 })) + (u < b - 0.1 ? chick(W[0] + 34, W[1] - 26, 0.5, -60) : "");
  s += tableZ(296, 640, 640) + plateS(460, 622, 140, op(1 - 0.0, chick(400, 594, 0.72, 0) + (u < b ? chick(510, 592, 0.72, 170) + fries(456, 556, 0.66) + chick(452, 540, 0.62, 20) : ""))) + steam(460, 480, t, 1 - kk(u, b - 0.4, b));
  if (bl > 0) s += glw(210, 610, 110, 110, "zR", bl * (0.6 + 0.3 * Math.sin(t * 6))) + haloP("انتفاخ", 170, 850, 50, ORANGE, u - g + 0.05);
  if (u > g) for (var i = 0; i < 4; i++) { var q = wrap(t * 0.6 + i / 4, 0, 1); s += op(Math.sin(q * 3.14), circle(206 + 26 * Math.sin(i * 2.3), 640 - q * 80, 6 + 3 * (i % 2), "#fbf4e4", false, 2.4)); }
  return s;
});
// 14: إسهال، والعصارة بتوصل للقولون
var K14 = function (u, d) { return u < c(14, "العصارة") - 0.1 ? [320, 522, 1] : mixK(MB, [320, 190, 0.7], kk(u, c(14, "للقولون"), d)); };
shot(14, K14, function (u, d, t) {
  var a = c(14, "إسهال،"), b = c(14, "العصارة"), e = c(14, "للقولون"), h = c(14, "وتهيجه."), r = kk(u, h - 0.2, h + 0.3);
  if (u < b - 0.1) { var s = roomZ(t, "#cfe0de") + R(450, 330, 170, 620, "#8a6238", 4, 6) + R(474, 366, 122, 220, "#9c7244", 2.6, 4) + circle(474, 660, 11, "#e2c26a", false, 2.6) + tag("WC", 535, 270, u + 0.2, INK, 44), x = lerp(60, 330, clamp(u / (b - 0.1))), p = 0.5 + 0.5 * Math.sin(t * 13);
    return s + person(x, 660 + 8 * Math.sin(t * 26), 3.4, lerpPose(ZP.RUN, ZP.RUN2, p), ZZo({ mouth: 1 })) + dropZ(x + 10, 400, 0.6, WATC, -30) + P_("M" + f(x - 120) + " 560 h-60 M" + f(x - 130) + " 640 h-80 M" + f(x - 120) + " 720 h-60", INK, 5); }
  return zMap({ mood: r > 0.2 ? "pain" : "ok", ly: 2, bile: kk(u, b - 0.2, e + 0.1), cb: kk(u, e, h + 0.4), red: r, wat: r, over: r > 0 ? glw(320, 700, 340, 300, "zR", r * 0.35 * (0.7 + 0.3 * Math.sin(t * 9))) : "" }, t) + SC(K14(u, d), haloP("القولون", 424, PT(K14(u, d), 0, 424)[1], 48, LIVC, u - e));
});
// 15: بيتحسن في كام أسبوع أو شهر
var K15 = function (u, d) { return mixK([320, 190, 0.7], MB, kk(u, 0, d)); };
shot(15, K15, function (u, d, t) {
  var a = c(15, "بيتحسن"), b = c(15, "أسبوع"), e = c(15, "شهر."), k = kk(u, a - 0.1, b + 0.3), s = zMap({ mood: k > 0.75 ? "happy" : k > 0.3 ? "ok" : "pain", bile: 1, cb: 1 - 0.85 * k, red: 1 - k, wat: 1 - k }, t);
  s += SC(K15(u, d), G(528, 300, 0.64, pbub(0, 0, u - a - 0.35, circle(6, 8, 152, INK, false, 0) + circle(0, 0, 152, "#fbf4e4", false, 4) + (function () { var n = u < e - 0.1 ? Math.min(3, Math.floor(clamp((u - a - 0.3) / (e - a - 0.4)) * 4)) : 4, fr = u < e - 0.1 ? wrap(clamp((u - a - 0.3) / (e - a - 0.4)) * 4, 0, 1) : 1; return R(-92, -84, 192, 184, "#e8dfc8", 3, 8) + R(-98, -90, 192, 184, "#fffdf6", 3.4, 8) + R(-98, -90, 192, 50, n < 4 ? ORANGE : GRN, 3.4, 8) + circle(-50, -92, 8, INK, false, 0) + circle(46, -92, 8, INK, false, 0) + T(n < 4 ? "أسبوع" : "شهر", -2, -52, 34, "#fff", 900) + T(n < 4 ? ar(n + 1) : "✓", -2, 62, 92, n < 4 ? INK : GRN, 900) + (fr < 0.35 && n > 0 && n < 4 ? '<g transform="translate(-98 -40) rotate(' + f(-80 * fr / 0.35) + ')">' + op(1 - fr / 0.35, R(0, 0, 192, 134, "#fffdf6", 3)) + '</g>' : ""); })())));
  return s + SC(K15(u, d), tag("بيتحسن", 112, 300, u - a + 0.05, GRN, 40));
});
// 16: وجبات صغيرة
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = c(16, "قسم"), b = c(16, "وجبات"), s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#a97a4c"/>', i; for (i = -4; i < 9; i++) s += '<rect x="-700" y="' + (i * 150 - 40) + '" width="2040" height="150" fill="' + (i % 2 ? "#b58656" : "#a97a4c") + '" stroke="#7d5430" stroke-width="3"/>';
  s += '<rect x="-700" y="-700" width="2040" height="2500" fill="url(#hatch)" opacity=".4"/>';
  var k = kk(u, a - 0.05, a + 0.45), S0 = 1 - k;
  if (S0 > 0) s += op(S0 * 1.6, circle(328, 580, 262 * lerp(1, 0.7, k), INK, false, 0) + circle(320, 570, 262 * lerp(1, 0.7, k), "#fbf7ea", false, 4) + circle(320, 570, 200 * lerp(1, 0.7, k), "#f1ead6", false, 2.4) + G(320, 570, lerp(1, 0.6, k), chick(-90, -60, 1.0, 10) + chick(80, -90, 0.95, 160) + broc(-90, 70, 1.0) + carrot(60, 100, 0.9, -20) + broc(100, 20, 0.9) + E(0, 6, 70, 52, "#fdfaf0", 3.4) + circle(0, 6, 26, "#f2b83c", false, 2.6)));
  for (i = 0; i < 5; i++) { var w = -1.571 + i * 1.2566, q = pop(u - a - 0.12 - i * 0.12), z = kk(u, a, a + 0.5 + i * 0.1); if (q > 0) s += G(320 + Math.cos(w) * 205 * z, 600 + Math.sin(w) * 215 * z, q, plateTop(0, 0, 96, i, t)); }
  s += pbub(320, 600, u - b + 0.1, clockC(0, 0, 80, wrap(t * 0.35, 0, 0.999), t, ORANGE));
  return s + op(1 - kk(u, a - 0.2, a), haloP("طبق كبير", 320, 920, 56, "#fff", -1)) + haloP("وجبات صغيرة", 320, 970, 54, GRN, u - b);
});
// 17: قلل المقلي، وزود الشوفان
shot(17, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = c(17, "المقلي"), b = c(17, "وزود"), o = c(17, "الشوفان"), h = c(17, "والخضار"), e = c(17, "واحدة"), k = kk(u, b - 0.15, b + 0.35), s = roomZ(t, "#e2e6cf") + R(-100, 780, 840, 34, "#9a6a3e", 3.6) + R(-100, 814, 840, 400, "#b98a5c", 0);
  var L = lerp(0, -800, k);
  s += G(L, 0, 1, plateS(320, 764, 230, chick(200, 712, 1.05, 0) + chick(430, 712, 1.05, 172) + chick(320, 640, 1.0, 20) + fries(320, 590, 1.0)) + steam(320, 440, t, 1) + noX(320, 640, 165, u - a - 0.15) + arrow(560, 420, 560, 560, ORANGE, 16, kk(u, 0.1, 0.5)));
  s += G(lerp(560, 0, k), 0, 1, pbub(320, 662, u - o + 0.2, oat(0, 0, 1.3, t)));
  [[96, 690, 0], [548, 690, 1], [170, 440, 2], [470, 440, 1], [320, 330, 0]].forEach(function (q, i) { var v = u - (i < 2 ? h - 0.1 + i * 0.18 : e - 0.05 + (i - 2) * 0.32), y = q[1] + 7 * Math.sin(t * 3 + i); s += pbub(q[0], y, v, [broc(0, 0, 1.45), carrot(0, 0, 1.05, -60), cuc(-38, 0, 1.4) + cuc(42, 22, 1.25)][q[2]]); });
  s += op(1 - kk(u, b - 0.2, b), haloP("قلل", 320, 930, 74, ORANGE, u + 0.05)) + haloP("زود", 320, 930, 74, GRN, u - b);
  return s + (u > e ? arrow(590, 560, 590, lerp(560, 320, kk(u, e, d)), GRN, 16, 1) : "");
});
// 18: بترجع تاكل عادي
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var a = c(18, "بترجع"), s = roomZ(t, "#f0e1bf") + winZ(236, 210, t) + stool(110, 700) + stool(530, 700), m = 0.5 + 0.5 * Math.sin(t * 6), n = 0.5 + 0.5 * Math.sin(t * 6 + 2), Q = Object.assign({}, ZP.SITF, { ua1: 30, fa1: -86 }), P = lerpPose(ZP.SITF, Q, m), N = lerpPose(ZP.SITF, Q, n), W = jw(110, 684, 3.4, P, "W1"), V = jw(530, 684, 3.4, N, "W1", 1);
  s += person(110, 684, 3.4, P, ZZo({ mouth: m > 0.5 })) + person(530, 684, 3.4, N, { who: "fikri", flip: 1, mouth: n > 0.5 }) + chick(W[0] + 32, W[1] - 24, 0.42, -60) + carrot(V[0] - 28, V[1] - 18, 0.4, 230);
  s += tableZ(210, 430, 640) + plateS(320, 622, 92, chick(290, 598, 0.55, 0) + broc(350, 580, 0.6)) + steam(320, 530, t, 1) + G(320, 0, 1, "");
  return s + haloP("أكل عادي", 320, 1002, 56, GRN, u - c(18, "أكلها")) + check(320, 460, u - a) + sparkle(320, 460, t, kk(u, a + 0.2, a + 0.5), 5, 100);
});
// 19: علامات الخطر
shot(19, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var a = c(19, "عينك") - 0.1, y = c(19, "اصفرت،"), b = c(19, "سخونية"), e = c(19, "وجع"), r = c(19, "روح"), s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#f0d9c4"/><rect x="-700" y="-700" width="2040" height="2500" fill="url(#grid)"/>';
  var yl = kk(u, y, y + 0.5), eye = "M-104 6 C-66 -62 62 -70 104 0 C62 56 -62 60 -104 6 Z", ix = 14 * Math.sin(t * 1.6);
  s += pbub(168, 330, u - a, lens(0, 0, 136, '<rect x="-150" y="-150" width="300" height="300" fill="' + mixC("#f0c7a6", "#ecc873", yl) + '"/>' + clipD(eye, '<rect x="-120" y="-90" width="240" height="180" fill="' + mixC("#fdfbf4", "#f2d13c", yl) + '"/>' + P_("M-90 6 q20 -10 34 0 M88 -4 q-16 12 -30 6", "#c8553e", 2) + circle(ix, -4, 40, "#7a4e2c", false, 3) + circle(ix, -4, 18, "#15110e", false, 0) + circle(ix + 12, -16, 8, "#fff", false, 0)) + '<path d="' + eye + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + P_("M-108 -40 C-60 -92 60 -96 110 -44", HAIRC, 9) + P_("M-90 -26 l-14 -16 M-46 -48 l-8 -20 M0 -56 v-20 M46 -52 l8 -20 M86 -26 l14 -14", INK, 4))) + tag("عين صفرا", 168, 500, u - y, "#a8740a", 34);
  s += pbub(474, 330, u - b + 0.1, lens(0, 0, 136, G(-66, 10, 0.5, thermo(0, 0, kk(u, b, b + 0.9)).replace(/#4f94c8/g, REDC)) + G(52, 40, 1, person(0, 58, 2.1, ZP.HOLD, ZZo({ eyes: 0, mouth: 1 }))) + glw(60, -84, 60, 50, "zR", 0.7 + 0.3 * Math.sin(t * 6)) + dropZ(22, -110, 0.4, WATC), "#dbe8ea")) + tag("سخونية", 474, 500, u - b, REDC, 34);
  s += pbub(168, 720, u - e + 0.1, lens(0, 0, 136, person(-10, 50, 2.1, ZP.HURT, ZZo({ eyes: 0, mouth: 1 })) + glw(4, 14, 62, 58, "zR", 0.75 + 0.25 * Math.sin(t * 9)) + ouchZ(6, 12, t), "#ecdcc0")) + tag("وجع جامد", 168, 890, u - e, REDC, 34);
  s += pbub(474, 720, u - r + 0.05, lens(0, 0, 136, person(6, 60, 2.2, ZP.POINT, { who: "fikri", coat: 1, flip: 1 }) + R(-116, -76, 62, 62, "#fff", 3, 8) + R(-92, -70, 14, 50, REDC, 0) + R(-110, -52, 50, 14, REDC, 0), "#cfe6df")) + tag("للدكتور فورا", 468, 890, u - c(19, "للدكتور"), GRN, 34);
  return s;
});
function ouchZ(x, y, t) { var g = ""; for (var i = 0; i < 7; i++) { var a = i * 0.9 + 0.2, r = 46 + 8 * Math.sin(t * 14 + i); g += line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20), REDC, 6); } return g; }
// 20: الإسهال ليه علاج
shot(20, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = c(20, "الإسهال"), b = c(20, "قول"), e = c(20, "علاج."), s = roomZ(t, "#d5e6e3") + G(150, 0, 1, R(236, 200, 168, 110, "#fff", 3.4, 8) + R(308, 216, 24, 78, REDC, 0) + R(281, 243, 78, 24, REDC, 0)) + stool(120, 700) + stool(520, 700);
  var tk = Object.assign({}, ZP.SITF, { ua1: 50, fa1: -30 + 14 * Math.sin(t * 6) * (u > b ? 1 : 0.3) }), D = lerpPose(ZP.SITF, Object.assign({}, ZP.SITF, { ua1: 24, fa1: -16 }), kk(u, e - 0.4, e));
  var W = jw(520, 684, 3.4, D, "W1", 1);
  s += person(120, 684, 3.4, tk, ZZo({ mouth: Math.sin(t * 11) > 0 && u < e })) + person(520, 684, 3.4, D, { who: "fikri", coat: 1, flip: 1 }) + tableZ(196, 444, 660) + R(270, 646, 96, 12, "#fffdf6", 2.4) + (u > e - 0.4 ? "" : P_("M360 644 l24 -30", ORANGE, 7));
  s += bubZ(190, 246, 1, u - 0.05, G(-40, 6, 0.95, circle(0, 0, 46, "#fffdf6", false, 3.4) + circle(0, 0, 16, "#c9a877", false, 3) + shape("M-46 0 V66 q12 -8 24 0 t22 0 V44 Z", "#fffdf6", false, 3.4) + circle(0, 0, 46, "#fffdf6", false, 3.4) + circle(0, 0, 16, "#c9a877", false, 3)) + G(54, 4, 1, clockC(0, 0, 40, wrap(t * 0.6, 0, 0.999), t, ORANGE)));
  if (u > e - 0.4) { var X = lerp(W[0] - 10, 322, kk(u, e - 0.3, e + 0.1)), Y = lerp(W[1] - 20, 560, kk(u, e - 0.3, e + 0.1)); s += G(X, Y, 1.05, R(-52, -40, 104, 84, "#fffdf6", 3.4, 6) + R(-52, -40, 104, 28, GRN, 3.4, 6) + T("علاج", 0, 26, 34, INK, 900)) + sparkle(322, 556, t, kk(u, e, e + 0.3), 6, 104); }
  return s;
});
function bubZ(x, y, dr, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, '<path d="M-96 -84 H96 Q124 -84 124 -56 V56 Q124 84 96 84 H-10 L-44 120 L-50 84 H-96 Q-124 84 -124 56 V-56 Q-124 -84 -96 -84 Z" fill="#fffdf6" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + inner); }
// 21: الحصان من غير مرارة
shot(21, camMove([330, 560, 1.08], [320, 540, 1.0]), function (u, d, t) {
  var a = c(21, "مولود"), m = c(21, "مرارة"), s = meadow(t) + E(300, 906, 230, 18, "#2a2622", 0, ' opacity=".25"') + horse(292, 690, 1.24, t, { chew: 1 });
  return s + lensP(180, 400, 142, u - a, mini(0.6, 270, 470, { noG: 1, gOp: 0, dash: 1, dim: 0.2 }, t) + noX(-26, 46, 62, u - m), null, 262, 660) + haloP("من غير مرارة!", 330, 970, 56, ORANGE, u - m);
});
// 22: نقطة نقطة زي زيزو
shot(22, camMove([320, 540, 1.0], [320, 530, 1.03]), function (u, d, t) {
  var z = c(22, "زيك"), k = kk(u, z - 0.35, z + 0.25), s = meadow(t), P = ZHA.concat(ZCB.slice(1)), I = function () { return mini(0.52, 320, 560, { noG: 1, gOp: 0, dash: 0.8, dim: 0.1, open: 0.5, over: dripP(P, t, 6, 0.35, 1, 0.55) }, t); };
  s += G(lerp(300, 178, k), lerp(700, 770, k), 1, E(0, 206 - 36 * k, 230 * lerp(1, 0.72, k), 16, "#2a2622", 0, ' opacity=".25"') + horse(0, 0, lerp(1.24, 0.84, k), t, { chew: 1 }));
  s += lensP(lerp(230, 164, k), lerp(385, 285, k), lerp(170, 126, k), u + 0.1, G(0, 0, lerp(1.1, 0.95, k), I()), null, lerp(262, 164, k), lerp(660, 745, k));
  if (u > z - 0.4) s += G(lerp(800, 505, k), 545, 0.225, G(-320, 0, 1, onZ(zB({ bare: 1, noG: 1, gOp: 0, dash: 0.8, dim: 0.1, over: dripP(P, t, 6, 0.35, 1, 0.7) }, t), t, { mood: "happy" }))) + lensP(486, 285, 126, u - z - 0.1, G(0, 0, 0.95, I()), ) + haloP("=", 325, 312, 80, ORANGE, u - z - 0.35);
  return s + op(1 - kk(u, z - 0.5, z - 0.2), haloP("نقطة نقطة", 320, 985, 58, GRN, u - c(22, "نقطة")));
});
// 23: المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
