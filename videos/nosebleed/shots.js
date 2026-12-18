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
// نزيف الأنف: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: قطاع الراس والأنف headSec() (الحاجز، شبكة الأوعية، الزور، المريء، القصبة، ولو o.torso المعدة والرئة)،
// والوش من بره بنفس الرسمة (o.skin) مع شباك أشعة على الأنف، والصالة liv() وزيزو (person «zizo»).
var FY = 930, MS = 2.6;
var SKINF = "#ecbd9c", MUC = "#e7a198", CART = "#f4cbc0", BRN = "#efc0b6", TONG = "#d7837b", AIRC = "#f7efe2", VESS = "#c0392b", BACKT = "#e8bfae", ESO = "#d9998b", TRA = "#f1ddd0", BLD = "#b3241e";
var WALLC = "#efe3c8", SOFA = "#7f9c8a", SOFAD = "#647f6e", WOODC = "#9a6a3e", ICE = "#d9eef5";
var VIR = "#c4532c";
function germ(x, y, r, t, col, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = "";
  for (var q = 0; q < 10; q++) { var b = q * 36 * Math.PI / 180; g += line(Math.cos(b) * r, Math.sin(b) * r, Math.cos(b) * r * 1.4, Math.sin(b) * r * 1.4, INK, 2) + circle(Math.cos(b) * r * 1.45, Math.sin(b) * r * 1.45, r * 0.16, col, false, 1.2); }
  g += circle(0, 0, r, col, false, 2.2) + circle(0, 0, r * 0.55, "none", false, 1.2);
  return G(x, y, k, g, t * 40);
}
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function partPts(P, p) { p = clamp(p); if (p <= 0) return [P[0], P[0]]; var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = p * L[L.length - 1], out = [P[0]]; for (i = 1; i < P.length; i++) { if (L[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } } return out; }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function bdrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", BLD, false, 1.6)); }
// نقط دم بتقع من نقطة (x, y) لتحت، k شدتها
function drips(x, y, t, k, n, len, s) { if (k <= 0) return ""; var g = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = (t * 0.9 + i / n) % 1; g += op(k * (1 - p * 0.7), bdrop(x + Math.sin(i * 2.1) * 3, y + p * (len || 120), (s || 1) * (0.7 + 0.3 * (1 - p)))); } return g + op(k, circle(x, y + 2, 4 * (s || 1), BLD, false, 0)); }

// ══════════════ قطاع الراس والأنف (وشه لليمين) ══════════════
// o: {x, y, s, rot (لف حوالين الرقبة), skin (من بره), reveal (0..1 الأشعة بتظهر من الأنف), xwin (شباك أشعة على الأنف من بره),
//     glow (شبكة الأوعية بتنور), art (الـ٥ شرايين بألوان 0..1), dry, crack (0..1 تشققات), tear (0..1 الجرح), clot (0..1 الجلطة),
//     fwd (0..1 الدم طالع من المناخير), back (0..1 الدم نازل للزور), trach (0..1 للقصبة), cold (0..1 الأوعية بتضيق), torso, stom (0..1 الدم في المعدة), sick,
//     pinch: {at: "soft"|"bone", k}, ice (0..1), press (0..1 دواير ضغط), mouthOpen, breath, eyes}
var PIV = [-40, 380], KS = [196, 40];
var SK_OUT = "M-60 430 C-70 330 -150 260 -190 170 C-250 60 -230 -150 -100 -230 C0 -285 130 -240 160 -150 C172 -115 178 -85 170 -62 C190 -20 230 15 252 42 C258 52 250 66 232 68 C220 70 210 66 200 72 C208 84 214 96 212 106 C206 114 200 118 198 124 C206 132 210 142 204 152 C196 164 200 186 186 208 C160 230 110 232 80 240 C60 260 56 330 58 430 Z";
var TORSO = "M58 430 C66 470 120 500 170 520 C215 560 225 720 215 1260 L-235 1260 C-245 820 -235 620 -205 525 C-160 482 -72 468 -60 430 Z";
var ART = [[[110, -52], [150, -30], [180, 6], [194, 34]], [[40, -48], [100, -34], [160, 4], [188, 32]], [[-6, 22], [60, 30], [130, 40], [188, 42]], [[118, 82], [160, 76], [182, 60], [194, 46]], [[214, 106], [215, 84], [208, 64], [200, 48]]];
var ARTC = [ORANGE, BLUE, OLIVE, "#8a5fa8", "#c9a23a"];
var P_FWD = [[198, 46], [206, 56], [212, 64], [216, 72]];
var P_BACK = [[196, 50], [140, 62], [80, 66], [20, 66], [-14, 52], [-34, 40], [-44, 90], [-48, 170], [-46, 240], [-40, 330], [-36, 430]];
var P_BACK2 = [[-36, 430], [-40, 600], [-40, 800], [-28, 965]];
var P_TRACH = [[-46, 186], [-30, 222], [-6, 240], [14, 264], [24, 330], [30, 430], [34, 560]];
var SEC = { x: 0, y: 0, s: 1, rot: 0 };
function SP(lx, ly, o) { o = o || SEC; var a = (o.rot || 0) * Math.PI / 180, dx = lx - PIV[0], dy = ly - PIV[1], rx = PIV[0] + dx * Math.cos(a) - dy * Math.sin(a), ry = PIV[1] + dx * Math.sin(a) + dy * Math.cos(a); return [o.x + rx * o.s, o.y + ry * o.s]; }
function centerAt(o, lx, ly, cx, cy) { var q = SP(lx, ly, { x: 0, y: 0, s: o.s, rot: o.rot }); o.x = cx - q[0]; o.y = cy - q[1]; return o; }
function brainS(t) {
  var d = "M150 -80 C160 -170 90 -245 -40 -238 C-160 -230 -215 -120 -200 10 C-192 60 -150 84 -110 62 C-60 32 -20 -30 40 -52 C90 -68 130 -60 150 -80 Z";
  var g = '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="20"/><path d="' + d + '" fill="' + BONE + '" stroke="' + BONE + '" stroke-width="16"/>' + shape(d, BRN, false, 2);
  var gy = [[-150, -120, 60], [-80, -190, 70], [10, -200, 60], [80, -160, 50], [-160, -40, 50], [-90, -90, 70], [0, -120, 60], [70, -100, 40], [-120, 10, 40]];
  gy.forEach(function (q, i) { g += '<path d="M' + (q[0] - q[2] / 2) + ' ' + q[1] + ' q' + q[2] / 4 + ' -14 ' + q[2] / 2 + ' 0 q' + q[2] / 4 + ' 14 ' + q[2] / 2 + ' 0" stroke="#b9786c" stroke-width="2.2" fill="none" opacity=".75"/>'; });
  return g;
}
function spineS(y0, y1) { var g = ""; for (var y = y0; y < y1; y += 42) g += R(-150, y, 46, 34, BONE, 2, 6) + '<rect x="-150" y="' + y + '" width="46" height="34" fill="url(#hatch)" opacity=".35"/>' + R(-146, y + 34, 38, 8, "#e9c9a0", 1.2, 3); return g; }
function vessels(o, t) {
  var g = "", w = 4 * (1 - 0.5 * (o.cold || 0)), col = o.cold ? "#8a4a6a" : VESS;
  ART.forEach(function (P, i) {
    var c = o.art ? ARTC[i] : col, ww = o.art ? lerp(w, 6, o.art) : w;
    g += '<path d="' + smooth(P) + '" stroke="' + c + '" stroke-width="' + f(ww) + '" fill="none" stroke-linecap="round"/>';
    if (o.art) g += flow(P, t, 3, c, 0.6, 3.6, 1, INK);
  });
  // الشبكة حوالين النقطة
  for (var i = 0; i < 14; i++) { var a = hash(i) * 6.283, r1 = 6 + hash(i + 20) * 18, a2 = a + 1.2 + hash(i + 40), r2 = 6 + hash(i + 60) * 20; g += '<path d="M' + f(KS[0] + Math.cos(a) * r1) + ' ' + f(KS[1] + Math.sin(a) * r1) + ' Q' + f(KS[0] + Math.cos((a + a2) / 2) * 30) + ' ' + f(KS[1] + Math.sin((a + a2) / 2) * 26) + ' ' + f(KS[0] + Math.cos(a2) * r2) + ' ' + f(KS[1] + Math.sin(a2) * r2) + '" stroke="' + col + '" stroke-width="' + f(w * 0.55) + '" fill="none" stroke-linecap="round"/>'; }
  if (o.glow) g += op(o.glow * (0.55 + 0.35 * Math.sin(t * 5)), circle(KS[0], KS[1], 34, "url(#glowO)", false, 0)) + op(o.glow, '<circle cx="' + KS[0] + '" cy="' + KS[1] + '" r="' + f(30 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 5"/>');
  return g;
}
function crackS(k) { if (k <= 0) return ""; var C = [[[176, 30], [186, 36], [182, 44], [192, 50]], [[200, 24], [206, 34], [200, 40]], [[188, 56], [198, 52], [206, 58]], [[172, 46], [178, 52]]], g = ""; C.forEach(function (P, i) { var pp = partPts(P, clamp(k * 1.6 - i * 0.2)); g += '<path d="' + poly(pp) + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linejoin="round"/>'; }); return g; }
function tearS(o, t) {
  var g = "", k = o.tear || 0; if (k <= 0) return "";
  g += shape("M180 40 Q196 " + f(40 - 7 * k) + " 212 42 Q196 " + f(42 + 9 * k) + " 180 40 Z", BLD, false, 1.6);
  if (o.clot) { var c = o.clot; for (var i = 0; i < 14; i++) { var p = ease(c * 1.4 - i * 0.03), a = hash(i + 7) * 6.283, rr = 70 * (1 - p) + 8 * hash(i + 3); g += op(Math.min(1, c * 3), '<ellipse cx="' + f(196 + Math.cos(a) * rr) + '" cy="' + f(41 + Math.sin(a) * rr * 0.6) + '" rx="3.6" ry="2.4" fill="#f2d27a" stroke="' + INK + '" stroke-width="1"/>'); } if (c > 0.5) { var q = (c - 0.5) * 2; for (var j = 0; j < 5; j++) g += op(q, '<path d="M' + (182 + j * 6) + ' ' + (32 + (j % 2) * 4) + ' L' + (192 + j * 5) + ' ' + (50 - (j % 2) * 3) + '" stroke="#e8c45a" stroke-width="1.4"/>'); g += op(q, '<path d="M178 40 Q196 26 214 42 Q196 58 178 40 Z" fill="#a8302a" stroke="' + INK + '" stroke-width="1.6"/>'); } }
  return g;
}
function bloodPath(P, p, t, w) { if (p <= 0) return ""; var pp = partPts(P, p); return tube(pp, w || 7, BLD) + flow(pp, t, Math.max(2, Math.round(pp.length * 1.2)), "#e05a4a", 0.9, 3, 1, BLD); }
function torsoS(o, t) {
  var g = shape(TORSO, SKINF, false, 2.4) + '<path d="' + TORSO + '" fill="url(#hatch)" opacity=".18"/>';
  g += spineS(430, 1250);
  g += shape("M0 570 C120 566 175 660 172 830 C170 905 70 925 0 905 C-100 895 -175 865 -172 760 C-170 640 -100 572 0 570 Z", "#f3c9c0", true, 2);
  g += '<path d="M10 560 L-30 640 M10 560 L60 640" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M10 560 L-30 640 M10 560 L60 640" stroke="' + TRA + '" stroke-width="6" stroke-linecap="round"/>';
  g += circle(95, 850, 46, "#d9776e", true, 2);
  g += '<path d="M-225 935 C-150 890 -40 890 20 900 C100 905 170 930 212 950" stroke="#a5523f" stroke-width="6" fill="none"/>';
  g += tube([[-36, 430], [-40, 600], [-40, 800], [-28, 965]], 18, ESO);
  var sh = o.sick ? Math.sin(t * 22) * 6 * o.sick : 0, sc = o.sick ? '<g transform="translate(' + f(sh) + ' 0)">' : "<g>";
  var SD = "M-34 960 C30 930 150 945 162 1020 C172 1100 92 1135 30 1115 C-12 1104 -44 1062 -34 960 Z";
  g += sc + shape(SD, o.sick ? "#d9a27a" : "#e7a99a", true, 2.6);
  if (o.stom) g += clipD(SD, R(-60, 1125 - 110 * o.stom, 260, 200, BLD, 0) + '<path d="M-60 ' + f(1125 - 110 * o.stom) + ' q30 ' + f(6 * Math.sin(t * 4)) + ' 60 0 t60 0 t60 0 t60 0" stroke="#e05a4a" stroke-width="3" fill="none"/>');
  if (o.sick) for (var i = 0; i < 4; i++) g += op(o.sick, '<path d="M' + (175 + i * 4) + ' ' + (990 + i * 22) + ' q14 -8 0 -16" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>');
  g += "</g>";
  return g;
}
function headSec(o, t) {
  SEC = { x: o.x, y: o.y, s: o.s, rot: o.rot || 0 };
  var inner = "", tr = '<g transform="translate(' + f(o.x) + ' ' + f(o.y) + ') scale(' + f(o.s) + ') rotate(' + f(o.rot || 0) + ' ' + PIV[0] + ' ' + PIV[1] + ')">';
  var X = "";   // الأشعة (من جوه)
  if (o.torso) X += torsoS(o, t);
  X += shape(SK_OUT, SKINF, false, 2.6) + '<path d="' + SK_OUT + '" fill="url(#hatch)" opacity=".15"/>';
  X += brainS(t);
  X += shape("M-30 -40 C40 -60 130 -62 170 -56 L240 50 L230 72 L20 74 C-6 70 -20 40 -36 20 L-52 60 L-62 250 L-6 250 L-10 200 C-20 170 -20 130 -20 120 C-14 90 0 80 20 80 Z", AIRC, false, 0);
  X += shape("M-40 -30 C-60 40 -60 200 -58 430 L-104 430 L-104 -20 Z", BACKT, false, 1.8);
  X += spineS(10, 430);
  X += shape("M-58 252 L-24 250 L-14 430 L-54 430 Z", ESO, true, 2) + line(-40, 258, -34, 428, "#a86a5e", 1.6);
  X += shape("M-14 246 L24 240 L50 430 L4 430 Z", TRA, false, 2); for (var r = 0; r < 7; r++) { var yy = 262 + r * 24; X += line(lerp(-12, 4, (yy - 246) / 184), yy, lerp(24, 50, (yy - 240) / 190), yy, "#c9b08a", 3); }
  X += shape("M-8 236 C-22 220 -24 204 -16 194 C-12 206 -6 222 -2 234 Z", CART, false, 1.8);
  // الحاجز (العضم من ورا، والغضروف قدام)
  X += shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L30 70 C0 60 -14 30 -10 0 C10 -30 80 -50 160 -52 Z", MUC, false, 2.2);
  X += shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L150 68 C148 30 150 -10 160 -52 Z", CART, false, 1.6);
  X += '<path d="M150 68 C148 30 150 -10 160 -52" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>';
  if (o.dry) X += op(o.dry, shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L30 70 C0 60 -14 30 -10 0 C10 -30 80 -50 160 -52 Z", "#e8d6c4", false, 0));
  X += shape("M168 -64 C180 -44 192 -26 204 -10 L194 -4 C184 -20 172 -38 158 -56 Z", BONE, true, 2);
  X += vessels(o, t) + crackS(o.crack || 0) + tearS(o, t);
  X += shape("M202 72 C150 78 60 80 20 76 L20 88 C60 92 150 90 198 86 Z", BONE, true, 2);
  X += shape("M20 76 C0 80 -20 100 -26 122 C-24 132 -14 130 -10 120 C-4 104 8 92 20 88 Z", "#e4a59a", false, 1.8);
  X += shape("M192 130 C170 118 100 106 40 112 C0 118 -12 150 -14 190 C-14 210 -6 222 0 226 L60 238 C110 222 160 170 192 142 Z", TONG, true, 2);
  X += shape("M186 150 C192 180 186 200 170 210 C140 222 100 222 70 214 L72 200 C100 206 140 204 164 196 C174 186 176 168 172 150 Z", BONE, true, 1.8);
  X += R(186, 90, 10, 28, "#fbfaf2", 1.6, 3) + R(182, 128, 10, 22, "#fbfaf2", 1.6, 3);
  // مسارات الدم
  if (o.fwd) X += bloodPath(P_FWD, o.fwd, t, 7);
  if (o.back) X += bloodPath(o.torso ? P_BACK.concat(P_BACK2.slice(1)) : P_BACK, o.back, t, 8);
  if (o.trach) X += bloodPath(P_TRACH, o.trach, t, 6);
  if (o.press) for (var i = 0; i < 3; i++) { var q = (t * 1.2 + i / 3) % 1, pc = o.pinch && o.pinch.at === "bone" ? [184, -20] : [222, 40]; X += op(o.press * (1 - q), '<circle cx="' + pc[0] + '" cy="' + pc[1] + '" r="' + f(10 + q * 40) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>'); }
  var S = "";   // من بره
  if (o.skin || o.reveal != null) {
    S += shape(SK_OUT, SKINF, false, 2.6) + '<path d="' + SK_OUT + '" fill="url(#hatch)" opacity=".12"/>';
    S += shape("M162 -150 C132 -252 -20 -292 -112 -232 C-212 -170 -240 -40 -200 82 C-190 40 -178 0 -150 -22 C-118 -62 -40 -168 60 -180 C100 -186 142 -170 162 -150 Z", HAIRC, false, 2);
    S += E(-46, -8, 26, 40, SKINF, 2.2) + '<path d="M-40 -30 C-58 -24 -60 10 -44 18" stroke="' + INK + '" stroke-width="2" fill="none"/>';
    var eo = o.eyes == null ? 1 : o.eyes;
    S += eo > 0.5 ? '<path d="M128 -84 Q146 -98 166 -86 Q146 -74 128 -84 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(150, -85, 6, "#3a2a20", false, 0) : '<path d="M128 -84 Q146 -74 166 -86" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
    S += '<path d="M124 -110 Q148 -122 174 -110" stroke="' + HAIRC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    S += '<path d="M214 58 C222 64 232 62 236 56" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M196 -40 C206 -10 214 10 222 22" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".3"/>';
    S += o.mouthOpen ? E(196, 124, 9, 8 * o.mouthOpen + 2, "#7a3a33", 1.8) : '<path d="M184 124 Q192 127 199 123" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
    S += '<circle cx="150" cy="-40" r="22" fill="#f0a58e" opacity=".35"/>';
    S += shape("M-62 400 C-20 384 40 384 60 396 L64 432 L-64 432 Z", SHIRT, true, 2);
    if (o.xwin) { var xr = 120 * o.xwin; S += clipC(205, 10, xr, shape(SK_OUT, "#e3ecef", false, 2.6) + shape("M168 -64 C180 -44 192 -26 204 -10 L194 -4 C184 -20 172 -38 158 -56 Z", BONE, true, 2.2) + shape("M204 -10 C222 12 240 30 246 48 C240 60 226 62 214 60 C206 40 200 18 194 -4 Z", CART, false, 1.8) + vessels(o, t) + tearS(o, t) + (o.fwd ? bloodPath(P_FWD, o.fwd, t, 6) : "")) + '<circle cx="205" cy="10" r="' + f(xr) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
  }
  if (o.reveal != null) inner = S + clipC(KS[0], KS[1], o.reveal * 700, X);
  else inner = o.skin ? S : X;
  if (o.ice) inner += G(212, -30, 1, op(o.ice, R(-70, -26, 140, 52, "#f6f1e4", 2.4, 18) + '<path d="M-70 -6 h140 M-70 8 h140" stroke="' + BLUE + '" stroke-width="3" opacity=".6"/>' + R(-50, -40, 22, 20, ICE, 1.6, 3) + R(-18, -44, 22, 20, ICE, 1.6, 3) + R(16, -40, 22, 20, ICE, 1.6, 3)), 55);
  if (o.pinch) inner += pinchHand(o.pinch.at === "bone" ? [186, -26] : [224, 36], o.pinch.k, t);
  return tr + inner + '</g>';
}
// إيد بتقفل المناخير: صباع السبابة على جنب الأنف، والكف تحت. k بيدخّلها
function pinchHand(P, k, t) {
  k = ease(clamp(k)); if (k <= 0) return ""; var dx = (1 - k) * 220, dy = (1 - k) * 280, px = P[0] + dx, py = P[1] + dy, Fx = px + 64, Fy = py + 86, g = "";
  g += '<path d="M' + f(Fx + 20) + ' ' + f(Fy + 30) + ' L' + f(Fx + 190) + ' ' + f(Fy + 360) + '" stroke="' + INK + '" stroke-width="78" stroke-linecap="round"/><path d="M' + f(Fx + 20) + ' ' + f(Fy + 30) + ' L' + f(Fx + 190) + ' ' + f(Fy + 360) + '" stroke="' + SKINF + '" stroke-width="72" stroke-linecap="round"/>';
  g += '<path d="M' + f(Fx + 110) + ' ' + f(Fy + 200) + ' L' + f(Fx + 220) + ' ' + f(Fy + 420) + '" stroke="' + INK + '" stroke-width="96" stroke-linecap="butt"/><path d="M' + f(Fx + 112) + ' ' + f(Fy + 204) + ' L' + f(Fx + 220) + ' ' + f(Fy + 420) + '" stroke="' + SHIRT + '" stroke-width="90" stroke-linecap="butt"/>';
  g += '<rect x="' + f(Fx - 46) + '" y="' + f(Fy - 34) + '" width="96" height="84" rx="34" fill="' + SKINF + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 3; i++) g += '<path d="M' + f(Fx - 40) + ' ' + f(Fy - 6 + i * 18) + ' q16 6 30 0" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".6"/>';
  var ang = Math.atan2(py - (Fy - 26), px - (Fx - 20)), ex = px - Math.cos(ang) * 4, ey = py - Math.sin(ang) * 4;
  g += '<path d="M' + f(Fx - 20) + ' ' + f(Fy - 26) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M' + f(Fx - 20) + ' ' + f(Fy - 26) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + SKINF + '" stroke-width="25" stroke-linecap="round"/>';
  g += G(ex, ey, 1, '<ellipse cx="-2" cy="0" rx="8" ry="6" fill="#f6dccb" stroke="' + INK + '" stroke-width="1.4"/>', ang * 180 / Math.PI + 90);
  return g;
}

// ══ زيزو ══
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function headLocal(P, lp) { var J = joints(P), q = rotP(lp, P.tr + 90 + P.hd); return [J.C[0] + q[0], J.C[1] + q[1]]; }
function W(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
function reach(P, T) {
  var J = joints(P), S = J.S, dx = T[0] - S[0], dy = T[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(T[1] - E1[1], T[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o.ua1 = ua; o.fa1 = fa; return o;
}
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
// الإيد على المناخير: الرسغ قبل المناخير بشوية
function toNose(P, k) { var n = headLocal(P, [12, 8]), Q = reach(P, n), J = joints(Q), d = dir(Q.fa1); Q = reach(P, [n[0] - d[0] * 9, n[1] - d[1] * 9]); return lerpPose(P, Q, k == null ? 1 : k); }
POSE.TILT = { tr: -96, th1: 92, sh1: 90, th2: 84, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: -44 };
POSE.SITUP = { tr: -84, th1: 0, sh1: 80, th2: 6, sh2: 86, ua1: 70, fa1: 20, ua2: 80, fa2: 30, hd: 0 };
POSE.SITF = { tr: -58, th1: 0, sh1: 80, th2: 6, sh2: 86, ua1: 80, fa1: 30, ua2: 86, fa2: 40, hd: 22 };
POSE.BEND = { tr: -30, th1: 98, sh1: 92, th2: 80, sh2: 90, ua1: 92, fa1: 92, ua2: 86, fa2: 88, hd: 20 };
var ZX = 380, ZHY = FY - 90 * MS - 4;   // زيزو واقف
var SX = 150, SHY = FY - 128 - 6 * MS;   // زيزو قاعد على الكنبة
function zizoAt(x, y, P, o) { o = o || {}; o.who = "zizo"; return person(x, y, MS, P, o); }
function noseW(x, y, P) { return W(x, y, MS, headLocal(P, [13.5, 5])); }
function mouthW(x, y, P) { return W(x, y, MS, headLocal(P, [12, 8])); }

// ══ الصالة: حيطة وشباك وساعة وكنبة من الجنب وترابيزة ══
function liv(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".16"/>';
  s += R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(440, 230, 160, 200, "#cfe3ee", 3, 6) + line(520, 230, 520, 430, INK, 4) + line(440, 330, 600, 330, INK, 4) + circle(570, 270, 16, "#f6e7a8", false, 1.6);
  var sw = Math.sin(t * 1.3) * 5; s += shape("M430 220 C" + f(440 + sw) + " 300 " + f(424 + sw) + " 380 " + f(434 + sw) + " 450 L404 450 C396 370 412 290 406 220 Z", "#c97b5e", true, 2.2) + shape("M610 220 C" + f(600 + sw) + " 300 " + f(616 + sw) + " 380 " + f(606 + sw) + " 450 L636 450 C644 370 628 290 634 220 Z", "#c97b5e", true, 2.2);
  if (!o.noClock) s += wallClock(240, 300, 46, t, 2);
  if (!o.noSofa) {
    s += R(54, FY - 330, 54, 240, SOFAD, 2.6, 16) + '<rect x="54" y="' + (FY - 330) + '" width="54" height="240" rx="16" fill="url(#hatch)" opacity=".3"/>';
    s += R(58, FY - 140, 262, 46, SOFA, 2.6, 14) + R(56, FY - 98, 268, 60, SOFAD, 2.6, 8) + line(76, FY - 38, 70, FY, WOODC, 7) + line(304, FY - 38, 310, FY, WOODC, 7);
  }
  if (o.table) { var tx = 420; s += R(tx, FY - 210, 170, 14, WOODC, 2.4, 4) + line(tx + 20, FY - 196, tx + 14, FY, WOODC, 7) + line(tx + 150, FY - 196, tx + 156, FY, WOODC, 7); s += R(tx + 20, FY - 254, 64, 44, "#f6f1e4", 2.2, 5) + '<path d="M' + (tx + 44) + ' ' + (FY - 254) + ' q8 -22 18 -4 q6 -18 12 0" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>'; s += '<path d="M' + (tx + 96) + ' ' + (FY - 236) + ' Q' + (tx + 128) + ' ' + (FY - 196) + ' ' + (tx + 160) + ' ' + (FY - 236) + ' Z" fill="#e8eef0" stroke="' + INK + '" stroke-width="2.4"/>'; }
  return s;
}
function bed(t) {
  var s = paper() + R(-600, -600, 1840, 600 + FY, "#e3e6dc", 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".16"/>' + R(-600, FY, 1840, 800, "#cdb48c", 0) + line(-600, FY, 1240, FY, INK, 3);
  s += R(40, FY - 330, 30, 330, WOODC, 2.6, 6) + R(40, FY - 190, 560, 70, "#f4efe4", 2.6, 12) + R(40, FY - 120, 560, 50, WOODC, 2.6, 4) + line(60, FY - 70, 60, FY, WOODC, 8) + line(580, FY - 70, 580, FY, WOODC, 8);
  s += R(74, FY - 214, 120, 40, "#fbfaf2", 2.2, 16);
  s += shape("M250 " + (FY - 186) + " L600 " + (FY - 186) + " L600 " + (FY - 118) + " L250 " + (FY - 118) + " Z", "#9cb7c9", true, 2.4);
  s += R(470, 160, 120, 150, "#2f3b55", 3, 6) + circle(540, 210, 18, "#f6e7a8", false, 1.6) + zzz(560, 250, t, 0.0);
  return s;
}

// ══════════════ المشاهد ══════════════
var SX0 = 250, SY0 = 480;
function callT(px, py, tx, ty, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = [lerp(px, tx, ease(k * 1.5)), lerp(py, ty, ease(k * 1.5))]; return circle(px, py, 5, col, false, 1.6) + line(px, py, e[0], e[1], INK, 2) + tag(text, tx, ty, (k - 0.3) / 0.5, col, sz || 24); }   // مكان القطاع
function sec(o, t) { var b = { x: SX0, y: SY0, s: 1, rot: 0 }; for (var k in o) b[k] = o[k]; return headSec(b, t); }
function KW() { return SP(KS[0], KS[1]); }

// 0: «مناخيرك نزلت دم فجأة… تعمل إيه صح؟»
shot(0, camMove([320, 600, 1.0], [400, 420, 1.45]), function (u, d, t) {
  var P = lerpPose(POSE.STAND, POSE.STAND, 0), s = liv(t, { table: 0 }) + zizoAt(ZX, ZHY, P, {});
  var n = noseW(ZX, ZHY, P); s += drips(n[0] + 2, n[1] + 6, t, ease((u - 0.3) / 0.4), 3, 90, 0.9);
  s += qMark(530, 300, (u - 1.4) / 0.4, t, 0.8);
  return s;
});
// 1: بيرجّع راسه لورا… بس هل ده صح؟
shot(1, camMove([380, 470, 1.35], [380, 520, 1.2]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.0), P = toNose(lerpPose(POSE.STAND, POSE.TILT, k), ease((u - 0.2) / 0.6)), s = liv(t) + zizoAt(ZX, ZHY, P, {});
  s += qMark(540, 280, (u - 2.0) / 0.4, t, 0.9) + tag("لورا؟", 200, 300, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 2: جوه مناخيرك: الحاجز وشبكة الأوعية
shot(2, function (u, d) { var k = ease(u / 1.4), k2 = ease((u - 1.6) / 2.5); return [lerp(450, 390, k) + lerp(0, -30, k2), lerp(500, 520, k), lerp(1.9, 1.45, k) - 0.3 * k2]; }, function (u, d, t) {
  var s = paper() + sec({ reveal: ease((u - 0.2) / 1.2), glow: ease((u - 3.6) / 0.6) }, t);
  var c = SP(110, 20); s += callT(c[0], c[1], 470, 790, "الحاجز", OLIVE, (u - 2.0) / 0.8);
  var k = KW(); s += callT(k[0], k[1], 500, 270, "أوعية دموية", ORANGE, (u - 4.0) / 0.8);
  return s;
});
// 3: خمس شرايين بيتقابلوا، والغطا رقيق زي الورق
shot(3, function (u) { var k = KW(); return [k[0] - 40, k[1] + 10, lerp(1.6, 1.9, ease(u / 3))]; }, function (u, d, t) {
  var s = paper() + sec({ art: ease((u - 0.1) / 0.6), glow: 0.6 }, t), k = KW();
  for (var i = 0; i < 5; i++) { var q = SP(ART[i][1][0], ART[i][1][1]); s += pbub(q[0], q[1] - 18, (u - 0.3 - i * 0.3) / 0.3, circle(0, 0, 15, ARTC[i], false, 2) + T(ar(i + 1), 0, 7, 20, "#fff", 900)); }
  s += numBox("٥ شرايين", k[0] - 60, k[1] - 150, (u - 1.8) / 0.4, 22);
  var q2 = ease((u - 2.6) / 0.6); s += op(q2, '<path d="M' + f(k[0] - 40) + ' ' + f(k[1] + 34) + ' q20 -10 40 0 t40 0" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>') + callT(k[0] - 4, k[1] + 30, k[0] - 40, k[1] + 150, "غطا رقيق زي الورق", BLUE, (u - 2.7) / 0.6, 18);
  return s;
});
// 4: تسعين في المية من النزيف من النقطة دي
shot(4, function (u) { var k = KW(); return [k[0] - 60, k[1] + 20, lerp(1.5, 1.6, ease(u / 3))]; }, function (u, d, t) {
  var s = paper() + sec({ glow: 1 }, t), k = KW();
  s += ring(k[0], k[1], 44, t, ease((u - 0.3) / 0.6));
  var pct = counter(u, 0.4, 1.6, 0, 90);
  s += pbub(k[0] - 90, k[1] - 150, (u - 0.3) / 0.4, card(-80, -40, 160, 80) + T(ar(pct) + "٪", 0, 18, 44, ORANGE, 900));
  s += tag("هنا", k[0] + 40, k[1] + 120, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 5: الهوا الناشف، الدفاية، الصباع، البرد… بيشققوا الغطا
shot(5, function (u) { var k = KW(); return [k[0] - 40, k[1] + 10, 1.55]; }, function (u, d, t) {
  var cr = ease((u - 0.5) / 4.5), s = paper() + sec({ glow: 0.4, dry: 0.6 * ease(u / 1.0), crack: cr }, t), k = KW();
  // هوا ناشف
  var a = ease((u - 0.0) / 0.5); s += op(a, wind(t, k[0] - 230, k[1] - 120, 160, 70, 4, BLUE)) + tag("هوا ناشف", k[0] - 150, k[1] - 170, (u - 0.1) / 0.4, BLUE, 20);
  // دفاية
  var h = pop((u - 1.1) / 0.4); if (h > 0) { var hx = k[0] - 170, hy = k[1] + 150; s += G(hx, hy, h, R(-50, -40, 100, 80, "#d8d2c4", 2.4, 8) + [0, 1, 2, 3].map(function (i) { return R(-40 + i * 22, -30, 14, 60, "#efe9dc", 1.6, 4); }).join("") + [0, 1, 2].map(function (i) { return '<path d="M' + (-24 + i * 24) + ' -50 q8 -10 0 -20 t0 -20" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity="' + f(0.5 + 0.5 * Math.sin(t * 6 + i)) + '"/>'; }).join("")); s += tag("الدفاية", hx, hy + 70, (u - 1.2) / 0.4, ORANGE, 20); }
  // صباع
  var fp = ease((u - 2.4) / 0.6); if (fp > 0) { var fx = lerp(k[0] + 200, k[0] + 60, fp) + Math.sin(t * 10) * 4 * (fp > 0.95 ? 1 : 0), fy = lerp(k[1] + 160, k[1] + 70, fp); s += '<path d="M' + f(fx) + ' ' + f(fy) + ' L' + f(fx + 140) + ' ' + f(fy + 110) + '" stroke="' + INK + '" stroke-width="34" stroke-linecap="round"/><path d="M' + f(fx) + ' ' + f(fy) + ' L' + f(fx + 140) + ' ' + f(fy + 110) + '" stroke="' + SKINF + '" stroke-width="28" stroke-linecap="round"/>' + G(fx + 2, fy + 2, 1, '<ellipse rx="9" ry="7" fill="#f6dccb" stroke="' + INK + '" stroke-width="1.4"/>', 38); }
  // البرد
  s += germ(k[0] + 120, k[1] - 140, 22, t, VIR, (u - 3.4) / 0.4) + tag("البرد", k[0] + 120, k[1] - 80, (u - 3.5) / 0.4, VIR, 20);
  return s;
});
// 6: أول ما يتشق، الدم يطلع
shot(6, function (u) { var k = KW(); return [lerp(k[0] - 40, k[0] - 20, ease(u / 2)), lerp(k[1] + 10, k[1] + 60, ease(u / 2)), lerp(1.55, 1.35, ease(u / 2))]; }, function (u, d, t) {
  var s = paper() + sec({ crack: 1, dry: 0.6, tear: ease((u - 0.2) / 0.4), fwd: ease((u - 0.6) / 0.8) }, t), n = SP(216, 72);
  s += drips(n[0], n[1] + 4, t, ease((u - 1.2) / 0.4), 4, 160, 1.1);
  s += callT(KW()[0], KW()[1], KW()[0] - 120, KW()[1] - 120, "اتشق", ORANGE, (u - 0.4) / 0.6, 22);
  return s;
});
// 7: طب ليه رجوع الراس لورا غلط؟
shot(7, camMove([360, 520, 1.25], [360, 480, 1.35]), function (u, d, t) {
  var P = toNose(POSE.TILT, 1), s = liv(t) + zizoAt(ZX, ZHY, P, {});
  s += crossMark(500, 330, 1.6, (u - 0.6) / 0.4) + tag("غلط", 200, 300, (u - 0.9) / 0.4, ORANGE, 32);
  return s;
});
// 8: الدم مش هيقف، بيغير طريقه وينزل على الزور
shot(8, camMove([300, 520, 1.0], [300, 540, 1.05]), function (u, d, t) {
  var s = paper() + sec({ rot: -26 * ease(u / 0.6), tear: 1, crack: 1, back: ease((u - 0.8) / 2.6), fwd: 0.2 * (1 - ease(u / 0.8)) }, t);
  var z = SP(-46, 210); s += callT(z[0], z[1], 470, 850, "الزور", OLIVE, (u - 2.6) / 0.6, 28);
  s += tag("مش هيقف", 470, 230, (u - 0.4) / 0.4, ORANGE, 26);
  return s;
});
// 9: هتبلعه، والدم بيهيّج المعدة فترجّع
shot(9, function (u) { var k = ease((u - 0.2) / 1.8); return [300, lerp(560, 1030, k), lerp(1.0, 0.72, k)]; }, function (u, d, t) {
  var sk = ease((u - 3.0) / 0.4), s = paper() + R(-600, -400, 1840, 2400, PAPER, 0) + '<rect x="-600" y="-400" width="1840" height="2400" fill="url(#grid)"/>';
  s += sec({ torso: 1, tear: 1, back: lerp(0.55, 1, ease(u / 2.2)), stom: ease((u - 1.6) / 1.4) * 0.5, sick: sk }, t);
  var st = SP(70, 1030); s += callT(st[0], st[1], st[0] + 60, st[1] + 230, "المعدة", OLIVE, (u - 1.8) / 0.6, 36);
  if (sk > 0) { var e1 = SP(-40, 900), e2 = SP(-40, 640); s += arrow(e1[0] - 40, e1[1], e2[0] - 40, e2[1], ORANGE, 8, ease((u - 3.2) / 0.6)); s += tag("ترجيع", st[0] - 170, st[1] + 140, (u - 3.4) / 0.4, ORANGE, 34); }
  return s;
});
// 10: وممكن يروح للقصبة الهوائية ويخليك تكح
shot(10, function (u) { return [300, lerp(560, 640, ease(u / 1.5)), 1.05]; }, function (u, d, t) {
  var cough = ease((u - 2.2) / 0.3), jit = cough ? Math.sin(t * 30) * 2 * cough : 0;
  var s = paper() + sec({ rot: -20 + jit, tear: 1, back: 0.8, trach: ease((u - 0.4) / 1.6) }, t);
  var q = SP(26, 360); s += callT(q[0], q[1], 450, 900, "القصبة الهوائية", BLUE, (u - 0.8) / 0.6, 24);
  if (cough > 0) { var m = SP(212, 124); for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1; s += op(cough * (1 - p), '<path d="M' + f(m[0] + 20 + p * 60) + ' ' + f(m[1] - 30 - p * 30) + ' q14 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } s += tag("كُح!", m[0] + 70, m[1] - 120, (u - 2.3) / 0.3, ORANGE, 30); }
  return s;
});
// 11: والنوم على ضهرك نفس المشكلة
shot(11, camMove([320, 640, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var by = FY - 186, P = POSE.LIE, s = bed(t) + person(400, by - 31, MS, P, { who: "zizo" });
  var inn = headSec(centerAt({ s: 0.42, rot: -90, tear: 1, back: ease((u - 0.3) / 1.6) }, 20, 120, 0, 0), t);
  s += inset(200, 420, 150, paper() + inn, (u - 0.2) / 0.4);
  s += crossMark(470, 420, 1.3, (u - 1.2) / 0.4);
  return s;
});
// 12: الصح إنك تقعد وتميل لقدام شوية
shot(12, camMove([320, 640, 1.0], [300, 640, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.0), P = toNose(lerpPose(POSE.SITUP, POSE.SITF, k), 0), s = liv(t, { table: 1 }) + zizoAt(SX, SHY, P, {});
  var n = noseW(SX, SHY, P); s += drips(n[0] + 2, n[1] + 4, t, 0.8 * (1 - ease((u - 1.6) / 0.6)) + 0.2, 3, 120, 0.9);
  s += arrow(300, 520, 400, 580, OLIVE, 7, ease((u - 0.4) / 0.6)) + check(520, 400, (u - 1.4) / 0.4);
  return s;
});
// 13: بصباعين تقفل الجزء الطري، تحت العضمة
shot(13, camMove([380, 500, 1.15], [400, 490, 1.25]), function (u, d, t) {
  var s = paper() + sec({ skin: 1, xwin: ease((u - 1.4) / 0.6), pinch: { at: "soft", k: ease((u - 0.1) / 0.8) } }, t);
  var b = SP(184, -32), c = SP(236, 30);
  s += callT(b[0], b[1], 520, 230, "العضمة", GREY, (u - 1.9) / 0.6, 24) + callT(c[0], c[1], 510, 780, "الجزء الطري", OLIVE, (u - 0.9) / 0.6, 24);
  return s;
});
// 14: مش العضمة، الضغط عليها مش بيوصل للنزيف
shot(14, camMove([400, 490, 1.25], [400, 490, 1.25]), function (u, d, t) {
  var sw = u > 2.3, k = sw ? ease((u - 2.3) / 0.6) : ease(u / 0.5);
  var s = paper() + sec({ skin: 1, xwin: 1, tear: 1, fwd: sw ? 1 - ease((u - 2.9) / 0.6) : 1, press: sw ? 0 : ease((u - 0.4) / 0.4), pinch: { at: sw ? "soft" : "bone", k: k } }, t);
  var n = SP(216, 72); if (!sw || u < 3.4) s += drips(n[0], n[1] + 4, t, 1, 3, 110, 1);
  if (!sw) s += crossMark(540, 300, 1.0, (u - 0.6) / 0.4) + tag("مش على العضمة", 500, 820, (u - 0.8) / 0.4, ORANGE, 24);
  else s += check(540, 300, (u - 2.8) / 0.4) + tag("تحت العضمة", 500, 820, (u - 2.9) / 0.4, OLIVE, 24);
  return s;
});
// 15: وتتنفس من بقك، ولو جه دم اتفه بره
shot(15, camMove([320, 640, 1.1], [330, 640, 1.2]), function (u, d, t) {
  var P = toNose(POSE.SITF, 1), s = liv(t, { table: 1 }) + zizoAt(SX, SHY, P, { mouth: 1 }), m = mouthW(SX, SHY, P);
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(ease((u - 0.2) / 0.4) * (1 - p), '<path d="M' + f(m[0] + 10 + p * 50) + ' ' + f(m[1] + 2 + p * 6) + ' q8 -10 16 0 t16 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  var sp = ease((u - 2.0) / 0.6); if (sp > 0 && sp < 1) for (var j = 0; j < 3; j++) s += bdrop(lerp(m[0] + 6, 545, sp) + j * 6, lerp(m[1] + 4, FY - 232, sp) - Math.sin(sp * 3.14) * 50 + j * 5, 0.8);
  if (sp >= 1) s += E(580, FY - 226, 22, 4, BLD, 0);
  s += tag("اتنفس من بقك", 210, 300, (u - 0.4) / 0.4, BLUE, 24) + tag("اتفه بره", 520, 560, (u - 2.0) / 0.4, ORANGE, 22);
  return s;
});
// 16: عشر دقايق كاملين من غير ما تشيل إيدك
shot(16, camMove([320, 600, 1.05], [320, 600, 1.1]), function (u, d, t) {
  var P = toNose(POSE.SITF, 1), s = liv(t, { table: 1, noClock: 1 }) + zizoAt(SX, SHY, P, {});
  var fr = ease((u - 0.2) / 3.0), cx = 430, cy = 300;
  s += circle(cx, cy, 92, "#f8f2e4", false, 3.4) + '<path d="M' + cx + ' ' + (cy - 92) + ' A92 92 0 ' + (fr > 0.5 ? 1 : 0) + ' 1 ' + f(cx + Math.sin(fr * 6.283) * 92) + ' ' + f(cy - Math.cos(fr * 6.283) * 92) + '" stroke="' + OLIVE + '" stroke-width="14" fill="none"/>' + T(ar(Math.round(fr * 10)), cx, cy + 22, 64, INK, 900) + T("دقايق", cx, cy + 60, 22, GREY, 800);
  s += R(cx - 14, cy - 126, 28, 20, INK, 0, 4);
  s += tag("متشيلش إيدك", 200, 230, (u - 1.6) / 0.4, ORANGE, 24);
  return s;
});
// 17: كل مرة بتسيب، الجلطة بتتفتح من الأول
shot(17, function (u) { var k = KW(); return [k[0] - 10, k[1] + 10, 2.6]; }, function (u, d, t) {
  var c1 = ease(u / 1.4), rel = ease((u - 1.6) / 0.3), c2 = ease((u - 2.7) / 1.4), cl = u < 1.6 ? c1 : (u < 2.7 ? 1 - rel : c2);
  var bleed = u > 1.7 && u < 3.0 ? 1 : 0;
  var s = paper() + sec({ tear: 1, clot: cl, fwd: bleed ? ease((u - 1.7) / 0.4) : 0.15 }, t), k = KW();
  s += label(k[0] + 4, k[1] + 4, k[0] - 70, k[1] + 100, "الجلطة", "#b58a1e", ease((u - 0.8) / 0.4) * (u < 1.6 || u > 3.4 ? 1 : 0), 18);
  var pressOn = u < 1.6 || u > 2.7; s += pbub(k[0] + 60, k[1] - 70, 1, card(-34, -30, 68, 60) + G(0, 4, 0.36, hand(0, 0, 1, pressOn ? 180 : 150)) + (pressOn ? "" : '<path d="M-24 -20 L24 20" stroke="' + ORANGE + '" stroke-width="5"/>'));
  if (u > 1.7 && u < 2.9) s += tag("سيبت!", k[0] - 60, k[1] - 70, (u - 1.7) / 0.3, ORANGE, 16);
  if (u > 3.0) s += tag("من الأول", k[0] - 50, k[1] - 70, (u - 3.0) / 0.3, ORANGE, 16);
  return s;
});
// 18: تلج ملفوف في فوطة، الأوعية تضيق
shot(18, camMove([390, 500, 1.2], [400, 490, 1.28]), function (u, d, t) {
  var ic = ease((u - 0.3) / 0.6), cold = ease((u - 1.8) / 1.2), s = paper() + sec({ skin: 1, xwin: ease((u - 1.4) / 0.5), cold: cold, ice: ic, eyes: 0 }, t);
  for (var i = 0; i < 5; i++) { var p = (t * 0.3 + i / 5) % 1; s += op(ic * Math.sin(p * 3.14), T("❄", 300 + i * 50, 300 - p * 80, 26, BLUE, 900)); }
  s += tag("تلج في فوطة", 510, 230, (u - 0.6) / 0.4, BLUE, 24);
  var v = SP(196, 40); s += callT(v[0], v[1], 510, 800, "الأوعية بتضيق", BLUE, (u - 2.4) / 0.6, 22);
  return s;
});
// 19: بعد ما يقف: بلاش تمخّط ولا تشيل حاجة تقيلة، يوم كامل
shot(19, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = liv(t, { noSofa: 1 }) + zizoAt(200, ZHY, POSE.STAND, {});
  s += pbub(260, 330, (u - 0.6) / 0.4, card(-70, -50, 140, 100) + '<path d="M-36 30 q-6 -50 30 -60 q36 10 30 60 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M24 -24 q16 -6 24 4 M20 -10 q20 -4 30 8" stroke="' + BLUE + '" stroke-width="3" fill="none"/>') + crossMark(260, 330, 1.0, (u - 1.0) / 0.3);
  var bx = 470; s += R(bx - 70, FY - 120, 140, 120, "#c9a26a", 2.6, 4) + line(bx - 70, FY - 90, bx + 70, FY - 90, "#a07a48", 4) + T("٢٠ كيلو", bx, FY - 40, 24, INK, 900) + crossMark(bx, FY - 60, 1.2, (u - 1.8) / 0.3);
  s += pbub(470, 330, (u - 2.6) / 0.4, card(-90, -60, 180, 120) + T("٢٤", 0, 6, 56, ORANGE, 900) + T("ساعة", 0, 44, 22, INK, 800));
  return s;
});
// 20: لو كمّل ٢٠ دقيقة، أو بعد خبطة، أو دوا سيولة… الإسعاف ١٢٣
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), ph = u > 5.0;
  var items = [[0.4, 210, "أكتر من ٢٠ دقيقة"], [2.4, 450, "خبطة في الراس"], [4.0, 690, "دوا سيولة"]];
  items.forEach(function (it, i) {
    var k = pop((u - it[0]) / 0.4); if (k <= 0) return; var g = card(-250, -80, 500, 160);
    if (i === 0) g += wallClock(-170, 0, 52, t, 6);
    if (i === 1) g += circle(-170, 0, 50, SKINF, false, 2.4) + '<path d="M-220 -10 C-220 -60 -120 -60 -120 -10 Z" fill="' + HAIRC + '"/>' + circle(-150, -30, 14, "#e07a6a", false, 2) + star(-120, -50, 12, "#f2c14e", t * 60);
    if (i === 2) g += R(-215, -22, 90, 44, "#fff", 2.4, 22) + R(-215, -22, 45, 44, ORANGE, 2.4, 22) + circle(-130, 30, 14, "#f2c14e", false, 2);
    g += T(it[2], 50, 12, 32, INK, 900);
    s += G(320, it[1] - (ph ? 0 : 0), k * (ph ? 0.8 : 1), g);
  });
  if (ph) { var k2 = pop((u - 5.0) / 0.4), sh = Math.sin(t * 40) * 4; s += op(0.6, R(-600, -600, 1840, 2400, PAPER, 0)) + G(320 + sh, 560, k2, R(-110, -200, 220, 400, "#2b2a2a", 3, 30) + R(-94, -170, 188, 330, "#e9f2ef", 2, 10) + T("١٢٣", 0, -30, 70, "#c0392b", 900) + T("الإسعاف", 0, 20, 30, INK, 900) + circle(0, 100, 34, "#4caf50", false, 2.4) + '<path d="M-14 92 q4 -12 14 -4 l12 12 q6 8 -4 14 Z" fill="#fff"/>'); for (var i = 0; i < 3; i++) { var p = (t * 1.5 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(450 + p * 40) + ' ' + f(440 - p * 20) + ' q20 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } }
  return s;
});
// 21 و22: عشر أشخاص: ستة جالهم نزيف، وأقل من واحد محتاج دكتور
function crowd(t, u, mode) {
  var s = "";
  for (var i = 0; i < 10; i++) {
    var cx = 110 + (i % 5) * 105, cy = 520 + Math.floor(i / 5) * 290, hit = i < 6 && (mode === 22 || u > 0.9 + i * 0.35), col = PUTTY;
    if (hit) col = "#e0a49a"; if (mode === 22 && i < 6) col = i === 0 ? "#9fc0d6" : "#b9c79a";
    s += figure(cx, cy, 0.85, t + i, col);
    if (hit && mode === 21) s += bdrop(cx + 12, cy - 118 + ((t * 40 + i * 13) % 20), 1);
    if (mode === 22 && i === 0) s += pbub(cx + 30, cy - 160, (u - 0.6) / 0.4, circle(0, 0, 22, "#fff", false, 2.4) + '<path d="M-10 0 h20 M0 -10 v20" stroke="#c0392b" stroke-width="6"/>');
    if (mode === 22 && i > 0 && i < 6) s += G(cx + 24, cy - 170, 0.5, check(0, 0, (u - 1.6 - i * 0.12) / 0.4));
  }
  return s;
}
shot(21, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = paper() + crowd(t, u, 21), n = counter(u, 0.9, 3.0, 0, 6);
  s += numBox(ar(n * 10) + "٪", 320, 280, (u - 0.5) / 0.4, 30);
  return s;
});
shot(22, camMove([320, 620, 1.04], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + crowd(t, u, 22);
  s += numBox("أقل من ١٠٪ ← دكتور", 320, 260, (u - 0.6) / 0.4, 24);
  s += tag("إيدك + ١٠ دقايق صبر", 320, 1000, (u - 3.0) / 0.4, OLIVE, 26);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
