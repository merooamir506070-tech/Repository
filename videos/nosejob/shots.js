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
// شخصيات الفيديو ده: المريض، والشاب بتاع برلين، وجاك جوزيف
var WHO = {
  yng: { sh: "#8d6b4a", shD: "#6f5238", pa: "#5b5248", paD: "#474039", hair: "#7a4a26", cap: 1 },
  jj: { sh: "#3a3a40", shD: "#2b2b30", pa: "#3a3a40", paD: "#2b2b30", hair: "#3a332d", must: 1 }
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
  if (!o.coat && !nw) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0.2);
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
// تصغير الأنف: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// المريضة هي الست رقم ٢ (mama في lib.js، ووشها المكبّر في noseSec وnoseF). رسومات مشتركة: noseSec() الوش من الجنب، noseF() من قدام، baseV() الفتحات من تحت. أزرق = عضم، أخضر = غضروف.
var FY = 930, SKINF = "#ecbd9c", SKIND = "#d99f7c", TIS = "#e3a08c", BN = "#c3d5e2", CG = "#bfd09a", SKINB = "#e9b896", DOCS = "#3f8f8a";
function K(u, a, d) { return ease((u - a) / (d || 0.6)); }
function stroke(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function dash(d, col, w, a) { return stroke(d, col || INK, w || 3, ' stroke-dasharray="' + (a || "10 8") + '"'); }
function partPts(P, p) { var o = [], n = 24; for (var i = 0; i <= n; i++) o.push(along(P, clamp(p) * i / n)); return o; }
function hatchBox(o) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity="' + (o || .15) + '"/>'; }
function callT(px, py, tx, ty, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; return circle(px, py, 6, col, false, 1.6) + line(px, py, lerp(px, tx, ease(k * 1.5)), lerp(py, ty, ease(k * 1.5)), INK, 2.4) + tag(text, tx, ty, (k - 0.3) / 0.5, col, sz || 28); }
function off(P, dist) { return P.map(function (q, i) { var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, D = typeof dist === "function" ? dist(i) : dist; return [q[0] + dy / l * D, q[1] - dx / l * D]; }); }
// ══ أدوات الجراحة: السن عند (0,0) ══
function scalpel(x, y, rot, s) { return G(x, y, s || 1, shape("M0 0 C10 -26 18 -44 20 -64 L4 -64 C-2 -40 -3 -20 0 0 Z", "#dfe5e8", false, 2.2) + R(2, -200, 20, 138, "#9aa5ab", 2.2, 5) + line(8, -190, 8, -80, "#fff", 2), rot); }
function rasp(x, y, rot) { var g = R(-52, -12, 104, 20, "#b9c0c4", 2.4, 4); for (var i = 0; i < 12; i++) g += line(-46 + i * 8, 8, -42 + i * 8, -2, INK, 1.6); return G(x, y, 1, g + R(52, -9, 130, 14, "#8d979c", 2.4, 4) + R(180, -16, 70, 28, "#6d5a48", 2.4, 8), rot); }

// ══ الوش من الجنب ══ o: h شيل البروز (هيكل)، tp تصغير الأرنبة (هيكل)، hs/tps الجلد، x شفافية الهيكل، lift رفع الجلد، sw ورم، eye، glow
var BIG = [[358, 402], [402, 432], [456, 482], [503, 550], [538, 602], [566, 642], [553, 672], [505, 690], [430, 702]];
var SML = [[358, 402], [386, 448], [420, 500], [457, 556], [488, 598], [520, 624], [514, 654], [480, 680], [430, 702]];
function npts(h, tp) { return BIG.map(function (b, i) { var k = i < 4 ? h : tp; if (i === 3) k = (h + tp) / 2; return lp(b, SML[i], k); }); }
function facePath(N) { return "M-60 1200 C-50 1000 -30 860 -70 740 C-150 600 -170 330 -60 190 C40 70 220 60 320 170 C356 230 372 300 374 345 C374 370 362 385 " + smooth(N).slice(1) + " C434 722 456 740 464 764 C462 782 446 788 434 792 C452 798 462 816 454 834 C440 846 438 852 444 868 C462 900 452 950 410 972 C350 992 290 985 262 1010 C250 1060 252 1120 262 1200 Z"; }
function skel(o) {
  var S = off(npts(o.h, o.tp), -15), g = "", B = S.slice(0, 3), m = lp(S[2], S[3], 0.12);
  var gl = o.glow || {}; function sty(k) { return gl[k] ? ' stroke="' + ORANGE + '" stroke-width="' + (4 + 2 * gl[k]) + '"' : ' stroke="' + INK + '" stroke-width="2.6"'; }
  function pc(d, col, k) { return '<path d="' + d + '" fill="' + col + '"' + sty(k) + ' stroke-linejoin="round"/><path d="' + d + '" fill="url(#hatch)" opacity=".45"/>'; }
  g += pc("M330 300 C346 330 346 365 " + smooth(B).slice(1) + " L" + f(m[0]) + " " + f(m[1]) + " C425 540 400 560 372 572 C352 590 354 620 346 650 L306 650 C300 600 306 560 318 520 C326 470 326 430 320 396 C312 360 314 320 330 300 Z", BN, "b");
  g += pc(smooth([lp(m, S[3], 0.12), S[3], lp(S[3], S[4], 0.85)]) + " C480 622 450 622 432 612 C408 600 396 586 390 574 C410 562 436 540 " + f(lp(m, S[3], 0.12)[0]) + " " + f(lp(m, S[3], 0.12)[1]) + " Z", CG, "c");
  var a = lp(S[4], S[5], 0.35);
  g += pc("M" + f(a[0]) + " " + f(a[1]) + " Q" + f(S[5][0] + 6) + " " + f(S[5][1] - 4) + " " + f(S[6][0]) + " " + f(S[6][1]) + " C" + f(S[6][0] - 20) + " " + f(S[6][1] + 8) + " " + f(S[7][0]) + " " + f(S[7][1]) + " " + f(S[7][0] - 12) + " " + f(S[7][1] - 2) + " C" + f(S[6][0] - 30) + " " + f(S[6][1] - 12) + " " + f(S[6][0] - 42) + " " + f(S[6][1] - 22) + " 446 652 C430 646 432 630 452 628 C476 630 " + f(a[0] - 16) + " " + f(a[1] + 8) + " " + f(a[0]) + " " + f(a[1]) + " Z", CG, "c");
  return g;
}
function noseSec(o, t) {
  o = o || {}; o.h = o.h || 0; o.tp = o.tp || 0; var hs = o.hs == null ? o.h : o.hs, ts = o.tps == null ? o.tp : o.tps, N = npts(hs, ts), li = o.lift || 0, g = "";
  if (o.sw) N = off(N, function (i) { return [0, 10, 18, 20, 20, 16, 14, 8, 0][i] * o.sw; });
  var base = li > 0 ? off(npts(o.h, o.tp), -12) : N; base[0] = N[0]; base[8] = N[8];
  var fp = facePath(base);
  g += '<path d="' + fp + '" fill="' + SKINF + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  g += clipD(fp, '<path d="M-200 1200 L-200 40 L60 40 L20 700 L250 960 L400 1000 L300 1200 Z" fill="' + SKIND + '" opacity=".28"/><path d="M262 1010 L-60 1010 L-60 860 L170 860 Z" fill="' + SKIND + '" opacity=".3"/><path d="M430 860 C400 960 250 930 150 830 C230 1010 380 1010 430 985 Z" fill="url(#hatch)" opacity=".5"/>');
  // الست رقم ٢: شعر غامق طويل مفرود، خصلة على الجنب، حلق لولي
  g += shape("M150 500 C146 436 214 430 222 486 C226 532 200 552 194 590 C186 622 152 610 152 580 Z", SKINF, false, 3) + stroke("M168 500 C172 466 206 468 204 498 C202 524 182 530 184 566", INK, 2.4);
  g += shape("M336 196 C300 60 120 20 -20 90 C-190 180 -210 420 -200 700 L-200 1240 L96 1240 C110 1000 104 820 128 690 C150 610 150 520 168 440 C190 350 270 300 336 196 Z", "#2b1d16", true, 3);
  for (var hi = 0; hi < 5; hi++) g += stroke("M" + (290 - hi * 34) + " " + (190 - hi * 16) + " C" + (200 - hi * 34) + " 320 " + (120 - hi * 34) + " 420 " + (100 - hi * 36) + " 680 C" + (92 - hi * 36) + " 840 " + (80 - hi * 36) + " 1000 " + (76 - hi * 36 + Math.sin(t * 1.6) * 5) + " 1200", "#4a3226", 3);
  g += circle(180, 622, 13, "#fbf7ea", false, 2.4) + circle(176, 617, 3.5, "#fff", false, 0.2);
  g += stroke("M212 372 C242 342 284 340 318 360", "#2b1d16", 8);
  var ey; if (o.eye == null || o.eye) ey = shape("M252 432 C276 404 306 404 328 420 C322 440 316 452 306 456 C284 460 264 450 252 432 Z", "#fff", false, 2.4) + E(311, 431, 10, 16, "#5a3a22", 2) + circle(314, 430, 5, INK, false, 0.3) + stroke("M244 434 C272 400 306 398 334 418 M330 416 l12 -8 M320 410 l9 -12 M308 405 l5 -13", INK, 5);
  else ey = stroke("M250 430 C272 452 304 456 330 440", INK, 5) + stroke("M264 446 l-8 13 M282 453 l-4 14 M300 454 l2 14 M316 448 l7 12", INK, 3.4);
  g += G(-26, 0, 1, ey);
  g += stroke("M434 792 C410 794 392 790 376 782", "#8e3b42", 4) + '<path d="M464 764 C450 756 430 770 380 784 C410 792 430 792 434 792 C452 798 462 816 454 834 C430 828 410 810 390 790" fill="#c4535a" opacity=".85"/>';
  if (o.x == null || o.x > 0) g += op(o.x == null ? 1 : o.x, (li > 0 ? "" : "") + skel(o));
  // جناح الأنف وفتحته
  var q = 1 - 0.18 * ts;
  if (li < 0.05) g += op(1 - 0.35 * (o.x || 0), stroke("M" + f(414) + " 700 C390 690 392 636 " + f(424) + " 628 C446 624 " + f(462 * 1) + " 640 " + f(470 * (0.94 + 0.06 * q)) + " 668", INK, 3)) + '<path d="M438 690 C452 672 484 670 ' + f(lerp(508, 484, ts)) + ' 680 C490 692 460 698 438 690 Z" fill="#6b3a30" stroke="' + INK + '" stroke-width="2"/>';
  if (li > 0) {
    var F = off(N, function (i) { return [0, 14, 38, 66, 90, 104, 60, 0, 0][i] * li; }).slice(0, 7);
    F[6] = lp(N[6], [F[5][0] + 14, F[5][1] + 24], li);
    var d = smooth(F); g += stroke(d, INK, 23) + stroke(d, TIS, 17) + stroke(smooth(off(F, 4)), SKINF, 9);
    if (!o.noHook) { var e = F[6]; g += stroke("M" + f(e[0] - 14) + " " + f(e[1] + 2) + " q-6 -22 12 -26 L" + f(e[0] + 90) + " " + f(e[1] - 60), INK, 9) + stroke("M" + f(e[0] - 14) + " " + f(e[1] + 2) + " q-6 -22 12 -26 L" + f(e[0] + 90) + " " + f(e[1] - 60), "#c4ccd0", 5); }
  }
  return g;
}
function ghost(k) { return op(k, dash(smooth(BIG), ORANGE, 4)); }
function bgP() { return paper(); }

// ══ الوش من قدام ══ o: x شفافية الهيكل، gap فتحة السقف، nar تضييق العضم، cut قطع الجنبين، tip (0..1 شريط بيتشال)، sut غرز، pin ضيق، eye
function noseF(o, t) {
  o = o || {}; var n = o.nar || 0, gp = o.gap || 0, pin = o.pin || 0, tm = o.tm || 0, g = "";
  var sw = Math.sin(t * 1.6) * 4;
  g += shape("M96 330 C60 40 580 40 546 330 C566 600 580 900 " + f(590 + sw) + " 1240 L" + f(50 + sw) + " 1240 C62 900 76 600 96 330 Z", "#2b1d16", true, 3) + shape("M250 880 L250 1010 C240 1050 170 1060 110 1090 L110 1300 L530 1300 L530 1090 C470 1060 400 1050 390 1010 L390 880 Z", SKIND, false, 3) + shape("M110 1080 C190 1050 220 1050 238 1046 L320 1150 L402 1046 C420 1050 450 1050 530 1080 L560 1300 L80 1300 Z", "#cf7f86", true, 3);
  g += shape("M124 280 C116 130 524 130 516 280 C532 430 520 620 476 760 C440 880 372 950 320 950 C268 950 200 880 164 760 C120 620 108 430 124 280 Z", SKINF, false, 3.4);
  g += shape("M392 124 C300 110 130 150 116 330 C108 470 104 560 92 660 C60 480 60 260 120 170 C190 70 330 70 392 124 Z", "#2b1d16", true, 3) + shape("M392 124 C360 190 260 250 120 400 C104 260 200 110 392 124 Z", "#2b1d16", true, 2.6) + shape("M388 122 C440 150 500 230 520 380 C530 500 536 570 548 660 C580 480 578 260 520 170 C480 110 420 100 388 122 Z", "#2b1d16", true, 3);
  g += stroke("M370 140 C300 200 200 250 132 350 M350 130 C260 170 170 230 126 310 M420 150 C480 210 510 290 526 400", "#4a3226", 3) + circle(122, 664, 11, "#fbf7ea", false, 2.4) + circle(518, 664, 11, "#fbf7ea", false, 2.4);
  [-1, 1].forEach(function (s) {
    g += '<g transform="translate(320 0) scale(' + s + ' 1)">' + stroke("M72 362 C102 338 146 336 176 364", "#2b1d16", 8) + (o.eye ? shape("M78 414 C100 388 146 388 170 416 C146 436 102 436 78 414 Z", "#fff", false, 2.4) + circle(124, 412, 15, "#5a3a22", false, 2) + circle(124, 412, 7, INK, false, 0.3) + stroke("M76 414 C100 384 146 384 174 414 M172 412 l13 -9 M160 401 l10 -12 M146 394 l5 -12", INK, 5) : stroke("M76 408 C102 432 146 432 172 410", INK, 5) + stroke("M92 422 l-6 12 M110 428 l-3 13 M128 430 v13 M146 426 l5 12 M162 418 l9 10", INK, 3.2)) + '</g>';
  });
  g += '<path d="M252 830 C280 808 304 812 320 820 C336 812 360 808 388 830 C360 870 280 870 252 830 Z" fill="#c4535a" stroke="' + INK + '" stroke-width="2.4"/>' + stroke("M252 830 C290 838 350 838 388 830", INK, 2.6);
  // حدود الأنف من بره
  var w0 = lerp(46, 30, n), w1 = lerp(58, 40, n) - pin * 24, wt = lerp(70, 56, tm);
  [-1, 1].forEach(function (s) { function X(v) { return f(320 + s * v); }
    g += '<path d="M' + X(w0 - 6) + ' 400 C' + X(w0) + ' 460 ' + X(w1) + ' 520 ' + X(w1) + ' 580 C' + X(w1) + ' 620 ' + X(wt + 20) + ' 640 ' + X(wt + 22) + ' 690 C' + X(wt + 20) + ' 724 ' + X(wt - 16) + ' 728 ' + X(wt - 26) + ' 716" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    g += E(320 + s * (wt - 30), 712, 20 - pin * 9, 9 - pin * 3, "#6b3a30", 2, ' transform="rotate(' + (-s * 10) + ' ' + f(320 + s * (wt - 30)) + ' 712)"');
  });
  g += stroke("M296 728 Q320 742 344 728", INK, 2.6);
  // الهيكل
  if (o.x == null || o.x > 0) {
    var h = "", G2 = gp * 26;
    h += '<path d="M' + f(320 - G2 - 4) + ' 424 L' + f(320 + G2 + 4) + ' 424 L' + f(320 + G2 * 0.8 + 3) + ' 620 L' + f(320 - G2 * 0.8 - 3) + ' 620 Z" fill="#7a3f36" stroke="' + INK + '" stroke-width="1.6"/>';
    h += shape("M314 440 L326 440 L326 640 L314 640 Z", CG, false, 2);   // الحاجز
    h += shape("M262 330 C290 316 350 316 378 330 C372 360 368 380 366 400 L274 400 C272 380 268 360 262 330 Z", BN, true, 2.6);
    [-1, 1].forEach(function (s) { function X(v) { return f(320 + s * v); }
      var oB = lerp(56, 40, n), oM = lerp(56, 47, n), iB = G2;
      h += shape("M" + X(iB + 1) + " 404 L" + X(oB - 14) + " 404 C" + X(oB - 4) + " 440 " + X(oB + 8) + " 480 " + X(oB + 12) + " 512 L" + X(iB + 2) + " 524 Z", BN, true, 2.6);
      h += shape("M" + X(oM - 13) + " 404 C" + X(oM - 3) + " 440 " + X(oM + 9) + " 480 " + X(oM + 13) + " 514 L" + X(oM + 20) + " 566 L" + X(oM + 52) + " 566 C" + X(oM + 50) + " 500 " + X(oM + 36) + " 440 " + X(oM + 14) + " 396 Z", BN, true, 2.4);
      if (o.cut) { var Q = partPts([[320 + s * ((oB + oM) / 2 - 13), 402], [320 + s * ((oB + oM) / 2 - 2), 446], [320 + s * ((oB + oM) / 2 + 9), 486], [320 + s * ((oB + oM) / 2 + 13), 516]], o.cut); h += stroke(smooth(Q), ORANGE, 7); }
      h += shape("M" + X(iB * 0.9 + 1) + " 530 L" + X(oB + 12 - pin * 22) + " 518 C" + X(oB + 18 - pin * 30) + " 550 " + X(oB + 14 - pin * 26) + " 590 " + X(oB + 2 - pin * 16) + " 606 L" + X(iB * 0.7 + 1) + " 616 Z", CG, true, 2.6);
      // غضروف الأرنبة: قوس، والشريط اللي بيتشال هو حافته اللي فوق
      var dx = lerp(8, 1, o.sut || 0), tp = o.tip || 0;
      if (tp < 1) h += G(s * tp * 130, -tp * 70, 1, op(1 - tp * 0.6, shape("M" + X(dx) + " 626 C" + X(30) + " 610 " + X(60) + " 618 " + X(80) + " 644 L" + X(70) + " 656 C" + X(52) + " 636 " + X(30) + " 632 " + X(dx) + " 644 Z", tp > 0 || o.mark ? "#f0b48e" : CG, true, 2.4)), s * tp * 40);
      h += shape("M" + X(dx) + " 645 C" + X(30) + " 633 " + X(52) + " 637 " + X(lerp(70, 60, o.sut || 0)) + " 657 C" + X(lerp(84, 72, o.sut || 0)) + " 676 " + X(78) + " 690 " + X(62) + " 688 C" + X(46) + " 662 " + X(34) + " 664 " + X(26) + " 676 L" + X(18) + " 716 L" + X(dx) + " 716 Z", CG, true, 2.6);
    });
    if (o.sut) [656, 674, 692].forEach(function (y, i) { var k = clamp(o.sut * 3 - i); if (k > 0) h += stroke("M" + f(320 - 13 * k) + " " + y + " L" + f(320 + 13 * k) + " " + (y + 4), "#2b4f8a", 4) + (k > 0.9 ? stroke("M320 " + (y + 2) + " l-7 -8 M320 " + (y + 2) + " l7 -8", "#2b4f8a", 2.4) : ""); });
    g += op(o.x == null ? 1 : o.x, h);
  }
  return g;
}

// ══ الفتحات من تحت ══ o: w عرض القاعدة (1 واسعة، 0 ضيقة)، inn القطع المستخبي، col جرح العمود، wedge الحتة اللي بتتشال، pin
function baseV(o, t) {
  o = o || {}; var w = o.w == null ? 0.5 : o.w, W0 = lerp(150, 200, w), g = R(-600, -600, 1840, 2400, SKINF, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".12"/>';
  g += '<path d="M-600 760 C0 730 200 760 320 768 C440 760 640 730 1240 760 L1240 1800 L-600 1800 Z" fill="' + SKIND + '" opacity=".35"/>';
  g += stroke("M296 790 C292 830 288 860 280 890 M344 790 C348 830 352 860 360 890", SKIND, 6) + '<path d="M120 940 C200 900 270 880 320 902 C370 880 440 900 520 940 C440 990 200 990 120 940 Z" fill="#c4535a" stroke="' + INK + '" stroke-width="3"/>' + stroke("M120 940 C220 944 420 944 520 940", INK, 3);
  var L0 = 320 - W0, R0 = 320 + W0;
  g += shape("M320 330 C370 330 400 372 420 430 C440 500 " + f(R0 + 10) + " 560 " + f(R0 + 14) + " 650 C" + f(R0 + 14) + " 730 " + f(R0 - 30) + " 766 " + f(R0 - 66) + " 752 C400 742 360 766 320 768 C280 766 240 742 " + f(L0 + 66) + " 752 C" + f(L0 + 30) + " 766 " + f(L0 - 14) + " 730 " + f(L0 - 14) + " 650 C" + f(L0 - 10) + " 560 200 500 220 430 C240 372 270 330 320 330 Z", "#f0c6a6", false, 3.4);
  g += '<path d="M280 380 C300 356 340 356 360 380" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>';
  [-1, 1].forEach(function (s) { function X(v) { return f(320 + s * v); } var e = W0 - 40;
    var N = "M" + X(40) + " 520 C" + X(56) + " 470 " + X(e * 0.56) + " 490 " + X(e - 24) + " 580 C" + X(e + 8) + " 650 " + X(e - 6) + " 722 " + X(e - 50) + " 722 C" + X(64) + " 724 " + X(34) + " 690 " + X(36) + " 620 Z";
    g += shape(N, "#6b3a30", false, 3) + clipD(N, '<path d="' + N + '" fill="none" stroke="#a8604f" stroke-width="26"/>');
    if (o.inn) { var P = partPts([[320 + s * 58, 690], [320 + s * 52, 610], [320 + s * 58, 530], [320 + s * 84, 528], [320 + s * (e - 26), 612], [320 + s * (e - 16), 670]], o.inn); g += dash(smooth(P), "#ffd257", 6, "12 9"); }
    if (o.wedge != null) { var k = o.wedge, D = "M" + X(W0 - 62) + " 716 L" + X(W0 - 30) + " 690 L" + X(W0 + 2) + " 728 L" + X(W0 - 44) + " 760 Z"; g += k < 1 ? G(s * k * 60, k * 110, 1, op(1 - k, shape(D, "#f0a07c", true, 3))) : ""; if (k > 0.5) g += op((k - 0.5) * 2, stroke("M" + X(W0 - 66) + " 734 C" + X(W0 - 30) + " 762 " + X(W0) + " 748 " + X(W0 + 12) + " 706", ORANGE, 4) + [0, 1, 2].map(function (i) { return line(320 + s * (W0 - 44 + i * 18), 742 - i * i * 3, 320 + s * (W0 - 48 + i * 22), 758 - i * i * 3, "#2b4f8a", 3.4); }).join("")); }
  });
  if (o.col) g += stroke(smooth(partPts([[284, 640], [308, 640], [320, 624], [332, 640], [356, 640]], o.col)), ORANGE, 7);
  return g;
}

// ══ أماكن ══
function roomW(col, t) { return paper() + R(-600, -600, 1840, 600 + FY, col, 0) + hatchBox(.13) + R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".4"/>' + line(-600, FY, 1240, FY, INK, 3); }
function pose(b, o) { var r = {}, k; for (k in POSE[b]) r[k] = POSE[b][k]; for (k in o || {}) r[k] = o[k]; return r; }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function headLocal(P, l) { var J = joints(P), q = rotP(l, P.tr + 90 + P.hd); return [J.C[0] + q[0], J.C[1] + q[1]]; }
function reach(P, Tg) { var J = joints(P), S = J.S, dx = Tg[0] - S[0], dy = Tg[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI, c = (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, E1 = add(S, a0 + al, LEN.ua), o = {}; for (var k in P) o[k] = P[k]; o.ua1 = a0 + al; o.fa1 = Math.atan2(Tg[1] - E1[1], Tg[0] - E1[0]) * 180 / Math.PI; return o; }
function lampOR(x, y, t) { return line(x, -300, x, y - 30, INK, 9) + '<path d="M' + (x - 80) + ' ' + (y + 20) + ' L' + (x - 190) + ' ' + (y + 420) + ' L' + (x + 190) + ' ' + (y + 420) + ' L' + (x + 80) + ' ' + (y + 20) + ' Z" fill="#fff6d0" opacity="' + f(.42 + .06 * Math.sin(t * 3)) + '"/>' + shape("M" + (x - 100) + " " + (y + 20) + " C" + (x - 90) + " " + (y - 50) + " " + (x + 90) + " " + (y - 50) + " " + (x + 100) + " " + (y + 20) + " Z", "#b9c4c8", true, 3) + E(x, y + 20, 100, 14, "#fff3c0", 2.4); }
function monitor(x, y, t) { var P = [], i, w = 150; for (i = 0; i <= 50; i++) { var q = (i / 50 * 2.4 + 0) % 1, v = q > .42 && q < .47 ? -38 : q > .47 && q < .52 ? 20 : q > .65 && q < .75 ? -8 : 0; P.push([x + 12 + i / 50 * (w - 24), y + 60 + v]); } var c = (t * 0.6 % 1) * (w - 24); return line(x + w / 2, y + 120, x + w / 2, FY, INK, 9) + line(x + 30, FY, x + w - 30, FY, INK, 9) + R(x, y, w, 120, "#2b3438", 3, 8) + R(x + 8, y + 8, w - 16, 104, "#12201d", 1.6, 4) + stroke(poly(P), "#7ee08a", 3.4) + circle(x + 12 + c, y + 60, 5, "#d8ffe0", false, 0) + T("٧٢", x + 122, y + 102, 24, "#7ee08a", 800); }
function gurney(y) { return R(40, y, 510, 22, "#8fb3b0", 2.6, 8) + R(60, y + 22, 470, 10, "#b9c4c8", 2.4) + line(100, y + 32, 100, FY - 10, "#7d888c", 9) + line(490, y + 32, 490, FY - 10, "#7d888c", 9) + circle(100, FY - 8, 9, INK, false, 0) + circle(490, FY - 8, 9, INK, false, 0); }

// ══════════════ المشاهد ══════════════
// 0: إزاي دكتور التجميل بيصغّر الأنف؟
shot(0, camMove([320, 560, 1.0], [325, 530, 1.08]), function (u, d, t) {
  var s = roomW("#e9dfc6", t), h = K(u, 0.3, 0.7), W2 = mama(160, 1580, 2.1, t, { stand: 1, bigN: 1, hand: [lerp(60, 40, h), lerp(-330, -462, h)] });
  s += R(366, 230, 236, 640, "#8a5f3a", 3, 14) + clipD("M384 248 H584 V852 H384 Z", R(380, 240, 210, 620, "#d5e3e6", 0) + flip(356, W2) + '<path d="M400 850 L520 248 L556 248 L436 850 Z" fill="#fff" opacity="' + f(.2 + .08 * Math.sin(t * 2)) + '"/>') + W2;
  return s + ring(160 + 47 * 2.1, 1580 - 515 * 2.1, 40, t, K(u, 0.9, 0.6)) + qMark(300, 290, (u - 1.3) / 0.4, t, 0.75);
});
// 1: عضم وغضروف وجلد
shot(1, camMove([330, 560, 1.0], [370, 560, 1.12]), function (u, d, t) {
  var x = K(u, 1.9, 0.5), g = {}; if (u > 2.3 && u < 2.8) g.b = 1; if (u > 2.8 && u < 3.2) g.c = 1;
  var s = bgP() + noseSec({ x: x, glow: g }, t), a = 14 + 12 * Math.sin(t * 9);
  if (u < 2.1) s += op(1 - K(u, 1.8, 0.3), dash("M446 440 L446 720", ORANGE, 5) + G(446, 440, 1.2, [-1, 1].map(function (q) { return '<g transform="rotate(' + f(q * a) + ')">' + shape("M-5 0 L0 96 L7 0 Z", "#cfd6d9", false, 2.4) + '<circle cx="' + (q * 16) + '" cy="-52" r="20" fill="none" stroke="' + INK + '" stroke-width="11"/><circle cx="' + (q * 16) + '" cy="-52" r="20" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>' + line(0, 0, q * 9, -34, INK, 8) + '</g>'; }).join("")) + crossMark(540, 520, 1.2, (u - 1.0) / 0.3));
  s += callT(368, 470, 210, 300, "عضم", BLUE, (u - 2.3) / 0.6, 32) + callT(500, 640, 545, 800, "غضروف", OLIVE, (u - 2.75) / 0.6, 32) + callT(505, 545, 545, 400, "جلد", ORANGE, (u - 3.15) / 0.5, 32);
  return s;
});
// 2: من غير جرح كبير على الوش؟
shot(2, camMove([320, 560, 1.0], [320, 550, 1.06]), function (u, d, t) {
  var s = roomW("#dfe6dc", t), S = 4.6, P = pose("STAND", { ua1: 80, fa1: -5 }), nl = headLocal(P, [9, 15]); P = reach(P, nl); P.hd = 4 * Math.sin(t * 2);
  s += person(150, 920, S, P, { who: "fikri", coat: 1 });
  s += inset(446, 640, 140, G(-240, -300, 0.55, noseSec({ x: K(u, 0.5, 0.5) * (1 - K(u, 1.4, 0.3)) }, t)), (u - 0.2) / 0.4);
  if (u > 1.5) s += stroke(smooth(partPts([[427, 580], [454, 604], [479, 642], [498, 671]], K(u, 1.5, 0.5))), "#b3241e", 7) + [0, 1, 2, 3].map(function (i) { return op(K(u, 1.7 + i * .08, .2), line(428 + i * 17, 602 + i * 23, 450 + i * 17, 586 + i * 23, INK, 4)); }).join("") + crossMark(545, 755, 1.1, (u - 2.2) / 0.3);
  return s + qMark(400, 340, (u - 0.7) / 0.4, t, 0.95);
});
// 3: التلت اللي فوق عضم، والباقي غضروف
shot(3, camMove([380, 540, 1.15], [400, 550, 1.25]), function (u, d, t) {
  var soft = K(u, 2.2, 0.3) * Math.max(0, Math.sin((u - 2.2) * 7)) * 0.45, s = bgP() + noseSec({ tp: soft, glow: { b: u > 0.6 && u < 1.8 ? 1 : 0, c: u > 2.4 ? 1 : 0 } }, t);
  s += op(K(u, 0.3, 0.4), dash("M340 560 L590 440", ORANGE, 5));
  if (u < 2.1) { var r = Math.sin(u * 9) > 0 ? -8 : 26; s += op(1 - K(u, 1.8, .3), G(520, 410, 1, R(-14, -10, 120, 16, "#9a6a3e", 2.4, 5) + R(-40, -30, 34, 56, "#9aa5ab", 2.6, 5), -r)); }
  else { var py = 622 - 0 + 0, px = lerp(630, 588, K(u, 2.2, .3)) - soft * 100; s += G(px, py, 1, shape("M0 0 C0 -16 20 -18 34 -16 L150 -10 L150 34 L30 24 C10 22 0 14 0 0 Z", SKINB, false, 3) + stroke("M4 -8 C10 -14 20 -12 24 -8", INK, 2)); }
  return s + callT(372, 455, 285, 300, "عضم ناشف", BLUE, (u - 0.8) / 0.6, 28) + callT(490, 645, 505, 800, "غضروف طري", OLIVE, (u - 2.5) / 0.6, 28);
});
// 4: زي المفرش
shot(4, camMove([320, 580, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = roomW("#e9dfc6", t), k = K(u, 0.4, 1.0), sm = K(u, 1.9, 0.7), ty = 700, w = Math.sin(t * 2) * 3;
  s += R(110, ty, 420, 24, "#9a6a3e", 3, 5) + line(150, ty + 24, 140, FY, "#7f5530", 14) + line(490, ty + 24, 500, FY, "#7f5530", 14);
  var hp = lerp(190, 120, sm), hw = lerp(100, 62, sm);
  s += shape("M" + f(320 - hw) + " " + ty + " C" + f(320 - hw) + " " + f(ty - hp * .9) + " " + f(320 - hw * .5) + " " + f(ty - hp) + " 320 " + f(ty - hp) + " C" + f(320 + hw * .5) + " " + f(ty - hp) + " " + f(320 + hw) + " " + f(ty - hp * .9) + " " + f(320 + hw) + " " + ty + " Z", BN, true, 3);
  var A = [[60, 330], [150, 318], [230, 326], [270, 318], [320, 326], [370, 318], [410, 326], [490, 318], [580, 330]];
  var B = [[92, 850 + w], [98, ty - 6], [320 - hw - 34, ty - 12], [320 - hw - 6, ty - hp * .55], [320, ty - hp - 12], [320 + hw + 6, ty - hp * .55], [320 + hw + 34, ty - 12], [542, ty - 6], [548, 850 - w]];
  var C = A.map(function (a, i) { return lp(a, B[i], k); }), dd = smooth(C), lo = C.slice().reverse().map(function (c, i) { var e = i === 0 || i === 8; return [c[0], c[1] + (e ? 0 : 18)]; });
  s += stroke(dd, INK, 25) + stroke(dd, "#d98f72", 19) + dash(dd, "#f6e2d0", 4, "4 16");
  s += tag("الجلد = المفرش", 320, 410, (u - 1.2) / 0.4, ORANGE, 32) + tag("الهيكل", 320, 640, (u - 1.6) / 0.4, BLUE, 26);
  return s;
});
// 5: بيصغّر الهيكل، مش الجلد
shot(5, camMove([370, 550, 1.05], [390, 560, 1.2]), function (u, d, t) {
  var k = K(u, 1.9, 0.8), ks = K(u, 2.3, 0.8), s = bgP() + noseSec({ h: k, tp: k, hs: ks, tps: ks, glow: { b: u > 1.7 ? .5 : 0, c: u > 1.7 ? .5 : 0 } }, t) + ghost(K(u, 2.1, 0.4));
  s += op(1 - K(u, 1.7, 0.3), tag("الجلد", 545, 400, (u - 0.3) / 0.35, ORANGE, 32) + crossMark(545, 400, 1.2, (u - 0.8) / 0.3));
  if (u > 1.9) s += arrow(620, 470, lerp(600, 500, k), lerp(480, 525, k), ORANGE, 7) + arrow(640, 700, lerp(620, 545, k), lerp(690, 655, k), ORANGE, 7);
  return s + tag("الهيكل بيصغر", 460, 820, (u - 2.0) / 0.4, BLUE, 32);
});
// 6: البنج
shot(6, camMove([310, 600, 1.0], [310, 620, 1.05]), function (u, d, t) {
  var s = roomW("#d9e6e2", t) + lampOR(230, 250, t), P = pose("STAND", { ua1: 60, fa1: 70, hd: 18 });
  s += monitor(470, 400, t) + person(330, 930 - 92 * 3 + 4, 3, P, { who: "fikri", mask: 1, flip: 1 });
  s += gurney(740) + G(536, 702, 1, mama(0, 0, 0.8, t * .6, { stand: 1, bigN: 1, shut: u > 1.4, hand: [34, -330] }), -90) + shape("M548 742 L548 676 C500 640 420 660 330 662 C300 664 284 680 280 742 Z", "#bcd8d4", true, 2.6);
  // ماسك البنج على البق والأنف
  var mx = 128, my = 664, mk = K(u, 0.4, 0.6), yy = lerp(my - 130, my - 6, mk);
  s += stroke("M" + f(mx) + " " + f(yy - 30) + " C" + f(mx - 10) + " " + f(yy - 130) + " 40 560 30 700 L30 " + (FY - 70), INK, 13) + stroke("M" + f(mx) + " " + f(yy - 30) + " C" + f(mx - 10) + " " + f(yy - 130) + " 40 560 30 700 L30 " + (FY - 70), "#a9d3d0", 8) + shape("M" + f(mx - 30) + " " + f(yy + 14) + " C" + f(mx - 24) + " " + f(yy - 22) + " " + f(mx - 10) + " " + f(yy - 32) + " " + f(mx) + " " + f(yy - 32) + " C" + f(mx + 10) + " " + f(yy - 32) + " " + f(mx + 26) + " " + f(yy - 22) + " " + f(mx + 32) + " " + f(yy + 14) + " Z", "#cfe9e6", false, 2.6);
  s += R(4, FY - 150, 56, 150, "#4c8a63", 3, 20);
  s += zzz(190, 600, t, K(u, 1.8, .4), BLUE) + tag("بنج كامل", 320, 330, (u - 1.9) / 0.4, BLUE, 32);
  return s;
});
// 7: فتحات مستخبية جوه الأنف
shot(7, camMove([320, 580, 0.98], [320, 600, 1.1]), function (u, d, t) {
  var k = K(u, 0.7, 1.4), s = baseV({ inn: k }, t), q = along([[262, 690], [268, 610], [262, 530], [236, 528], [211, 612], [201, 670]], k);
  s += op(K(u, 0.3, .3), scalpel(q[0], q[1], -150, 1.1));
  return s + callT(430, 612, 440, 370, "مستخبية جوه", ORANGE, (u - 1.3) / 0.6, 30);
});
// 8: جرح صغير بين الفتحتين
shot(8, camMove([320, 600, 1.1], [320, 625, 1.7]), function (u, d, t) {
  var k = K(u, 0.9, 0.9), s = baseV({ inn: 1, col: k }, t), q = along([[284, 640], [308, 640], [320, 624], [332, 640], [356, 640]], k);
  if (k < 1 || u < 2.1) s += op(K(u, 0.4, .3), scalpel(q[0], q[1], 14, 0.8));
  if (u > 1.9) s += ring(320, 638, 52, t, K(u, 1.9, .5)) + tag("جرح صغير جدًا", 320, 790, (u - 2.0) / 0.4, ORANGE, 24);
  return s;
});
// 9: يرفع الجلد
shot(9, camMove([380, 560, 1.05], [410, 550, 1.12]), function (u, d, t) {
  var k = K(u, 0.7, 1.4) * (1 + 0.02 * Math.sin(t * 2)), s = bgP() + noseSec({ lift: Math.max(0.02, k), eye: 0, glow: { b: u > 2.5 && u < 3.4 ? 1 : 0, c: u > 3.4 ? 1 : 0 } }, t);
  return s + tag("الجلد اترفع", 540, 340, (u - 1.2) / 0.4, ORANGE, 28) + callT(370, 480, 215, 320, "عضم", BLUE, (u - 2.5) / 0.6, 30) + callT(500, 650, 505, 830, "غضروف", OLIVE, (u - 3.4) / 0.6, 30);
});
// 10: يبرد العضم، ويقص الغضروف
shot(10, camMove([400, 520, 1.25], [430, 550, 1.35]), function (u, d, t) {
  var k = K(u, 1.0, 2.3), s = bgP() + noseSec({ lift: 1, noHook: 1, h: k, eye: 0, glow: { b: u < 1.0 ? 1 : 0 } }, t) + op(K(u, .9, .3), dash(smooth(off(BIG, -15).slice(0, 4)), ORANGE, 3.6));
  var S = off(npts(k, 0), -15), m = lp(S[1], S[2], 0.35), an = Math.atan2(S[2][1] - S[1][1], S[2][0] - S[1][0]) * 180 / Math.PI;
  if (u < 3.5) { var mv = Math.sin(u * 14) * 16, dr = dir(an); s += op(K(u, .7, .3) * (1 - K(u, 3.2, .3)), rasp(m[0] + dr[0] * mv + 6, m[1] + dr[1] * mv - 10, an - 180 + 180)); for (var i = 0; i < 12; i++) { var p = (t * 1.3 + hash(i)) % 1; s += op((1 - p) * K(u, 1, .2) * (1 - K(u, 3.2, .3)), circle(m[0] + 20 + p * (30 + hash(i + 4) * 50), m[1] - 20 - hash(i + 2) * 40 * p + p * p * 90, 3 + hash(i) * 3, BN, false, 1)); } }
  else { var q = K(u, 3.6, 1.2), a = lerp(S[2][0], S[4][0], q), b = lerp(S[2][1], S[4][1], q); s += shape(G ? "M" + f(S[2][0] + 14 + q * 30) + " " + f(S[2][1] - 20 - q * 30) + " q40 40 56 80 q-6 6 -14 4 q-20 -44 -50 -72 Z" : "", CG, true, 2.4) + scalpel(a, b, 40, 0.9); }
  return s + tag("مبرد", 270, 330, u < 3.4 ? (u - 1.0) / 0.4 : 0, BLUE, 30) + tag("مشرط", 270, 330, (u - 3.6) / 0.4, OLIVE, 30);
});
// 11: السقف مفتوح. قطاع عرضي في الأنف زي بيت بسقف: الجنبين عضم، والقمة هي البروز. o: cut خط القص، off القمة بتتشال (0..1)، flat الجلد نزل، low قطع قاعدة الجنبين، cl الجنبين بيقرّبوا
function roofSec(o, t) {
  var g = "", off = o.off || 0, fl = o.flat || 0, CYT = 650, W = function (y) { return (y - 500) * 0.52; };   // نص عرض الجدار من بره عند y
  var B = 900, TH = 46, sk = 34, cl = o.cl || 0, dT = 21 * cl, dB = 26 * cl, YC = 862;
  // الجلد من بره: مثلث، وبعد الشيل بينزل ويتفرد
  var ty = lerp(448, CYT - 40, fl), hw = lerp(14, W(CYT) + 22, fl) - 42 * cl;
  g += shape("M40 960 C90 950 " + f(320 - W(B) - 70) + " 930 " + f(320 - W(B) - sk + dB) + " 860 L" + f(320 - lerp(W(520), W(CYT), fl) - sk + dT) + " " + f(lerp(520, CYT, fl)) + " Q" + f(320 - hw) + " " + f(ty) + " 320 " + f(ty) + " Q" + f(320 + hw) + " " + f(ty) + " " + f(320 + lerp(W(520), W(CYT), fl) + sk - dT) + " " + f(lerp(520, CYT, fl)) + " L" + f(320 + W(B) + sk - dB) + " 860 C" + f(320 + W(B) + 70) + " 930 550 950 600 960 L600 1010 L40 1010 Z", SKINF, true, 3.2);
  // تجويف الأنف
  g += '<path d="M' + f(320 - W(B)) + ' ' + B + ' L' + f(320 - W(YC) + dB) + ' ' + YC + ' L' + f(320 - W(CYT) + dT) + ' ' + CYT + ' L' + f(320 + W(CYT) - dT) + ' ' + CYT + ' L' + f(320 + W(YC) - dB) + ' ' + YC + ' L' + f(320 + W(B)) + ' ' + B + ' Z" fill="#7a3f36" stroke="none"/>';
  g += shape("M309 " + (CYT + 4) + " H331 V" + B + " H309 Z", CG, true, 2.6);
  [-1, 1].forEach(function (q) { function X(v) { return f(320 + q * v); } if (!o.low) { g += shape("M" + X(W(CYT)) + " " + CYT + " L" + X(W(B)) + " " + B + " L" + X(W(B) - TH) + " " + B + " L" + X(W(CYT) - TH) + " " + CYT + " Z", BN, true, 3.2); return; }
    g += shape("M" + X(W(YC)) + " " + YC + " L" + X(W(B)) + " " + B + " L" + X(W(B) - TH) + " " + B + " L" + X(W(YC) - TH) + " " + YC + " Z", BN, true, 3.2);
    g += shape("M" + X(W(CYT) - dT) + " " + CYT + " L" + X(W(YC) - dB) + " " + YC + " L" + X(W(YC) - TH - dB) + " " + YC + " L" + X(W(CYT) - TH - dT) + " " + CYT + " Z", BN, true, 3.2);
    g += line(320 + q * (W(YC) + 16), YC, 320 + q * (W(YC) + 16 - (TH + 32) * o.low), YC, ORANGE, 8); });
  // القمة (البروز): بتطلع لفوق وتميل
  if (off < 1) {
    var cap = shape("M320 500 L" + f(320 + W(CYT)) + " " + CYT + " L" + f(320 - W(CYT)) + " " + CYT + " Z", o.hot ? "#f0a07c" : BN, true, 3.2) + '<path d="M320 590 L' + f(320 + W(CYT) - TH) + ' ' + CYT + ' L' + f(320 - W(CYT) + TH) + ' ' + CYT + ' Z" fill="#7a3f36" stroke="' + INK + '" stroke-width="2"/>';
    g += '<g transform="translate(' + f(off * 190) + ' ' + f(-off * 190) + ') rotate(' + f(off * 28) + ' 320 600)">' + op(1 - Math.max(0, off - .75) * 4, cap) + '</g>';
  }
  if (o.cut) g += dash("M" + f(320 - 190) + " " + CYT + " L" + f(320 - 190 + 380 * o.cut) + " " + CYT, ORANGE, 7, "16 10");
  return g;
}
shot(11, camMove([320, 580, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var c = K(u, .15, .5), of = K(u, .8, .9), fl = K(u, 1.45, .5), b = 5 * Math.sin(t * 5), s = bgP();
  // فوق: الأنف من الجنب، والخط البرتقالي هو مكان القطاع
  s += inset(175, 340, 118, G(-222, -268, .56, noseSec({ h: of, tp: 0, hs: fl, eye: 0 }, t)) + dash("M-46 28 L62 -58", ORANGE, 6, "11 7"), 1);
  s += stroke("M285 395 C330 400 345 412 350 " + f(438), INK, 3) + arrow(349, 420, 351, 446, INK, 4) + op(1 - K(u, 1.2, .3), tag("لو بصّينا جواها", 440, 330, u / .3, INK, 24));
  s += roofSec({ cut: c * (1 - K(u, 1.5, .3)), off: of, flat: fl, hot: 1 }, t);
  s += op(1 - K(u, .9, .3), tag("البروز", 505, 560, (u - .1) / .3, ORANGE, 28));
  s += callT(222, 780, 128, 700, "عضم", BLUE, (u - .3) / .5, 26) + callT(418, 780, 520, 700, "عضم", BLUE, (u - .3) / .5, 26);
  // بعد الشيل: السقف مفتوح وعريض
  if (u > 1.8) {
    var k = K(u, 1.8, .4);
    s += op(k, '<ellipse cx="320" cy="650" rx="' + f(62 + b) + '" ry="22" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>' + line(242, 560, 242, 640, ORANGE, 3, ' stroke-dasharray="7 6"') + line(398, 560, 398, 640, ORANGE, 3, ' stroke-dasharray="7 6"') + arrow(316, 575, 244, 575, ORANGE, 7) + arrow(324, 575, 396, 575, ORANGE, 7));
    s += tag("السقف مفتوح", 440, 330, (u - 1.9) / .35, ORANGE, 32) + tag("وعريض", 440, 500, (u - 2.8) / .35, ORANGE, 28);
  }
  return s;
});
// 12: قطع في الجنبين وتقريبهم
shot(12, camMove([320, 600, 1.06], [320, 590, 1.0]), function (u, d, t) {
  var c = K(u, .5, 1.1), k = K(u, 2.3, .9), b = 5 * Math.sin(t * 6), s = bgP();
  // فوق: نفس الحركة على الوش من قدام
  s += inset(175, 340, 118, G(-224, -345, .7, noseF({ gap: 1 - k * .9, nar: k, cut: c }, t)), 1);
  s += stroke("M285 395 C330 400 345 412 350 438", INK, 3) + arrow(349, 420, 351, 446, INK, 4);
  s += roofSec({ off: 1, flat: 1, low: Math.max(.01, c), cl: k }, t);
  if (u < 2.3) {
    s += op(1 - K(u, 2.0, .3), tag("١. قطع دقيق", 450, 330, (u - .5) / .35, ORANGE, 30) + ring(508, 862, 46, t, K(u, .8, .4)) + ring(132, 862, 46, t, K(u, .8, .4)));
    s += op(K(u, .3, .3) * (1 - K(u, 2.0, .3)), scalpel(320 + 204 - 78 * c, 858, 38, .95) + scalpel(320 - 204 + 78 * c, 858, -38, .95));
  } else {
    s += tag("٢. يقرّبهم", 450, 330, (u - 2.3) / .35, BLUE, 32);
    s += op(K(u, 2.25, .3), arrow(62 + b, 730, lerp(140, 172, k) + b, 730, BLUE, 13) + arrow(578 - b, 730, lerp(500, 468, k) - b, 730, BLUE, 13));
    s += op(K(u, 3.1, .3), tag("السقف بيتقفل", 440, 520, (u - 3.1) / .35, OLIVE, 26) + arrow(385, 552, 332, 600, OLIVE, 6));
  }
  return s;
});
// 13: السقف اتقفل، وبعدين قبل وبعد
function noseCard(x, y, w, h, nar, t, o) {   // كارت: الأنف من قدام من غير هيكل، مقرّبة، وخطين بيوروا العرض
  var S = 1.3, cx = x + w / 2, W1 = (58 - 18 * nar) * S, bx = "M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z", c = o.col;
  return R(x + 6, y + 6, w, h, INK, 0, 10) + clipD(bx, G(cx - 320 * S, y + h * .5 - 575 * S, S, noseF({ nar: nar, x: 0, tm: o.tm || 0 }, t))) + R(x, y, w, h, "none", 3.4, 10)
    + dash("M" + f(cx - W1) + " " + (y + 60) + " V" + (y + h * .5 + 6) + " M" + f(cx + W1) + " " + (y + 60) + " V" + (y + h * .5 + 6), c, 5, "11 8")
    + arrow(cx - 4, y + 100, cx - W1 + 2, y + 100, c, 7) + arrow(cx + 4, y + 100, cx + W1 - 2, y + 100, c, 7) + tag(o.text, cx, y + h + 48, 1, c, 32);
}
shot(13, camMove([320, 600, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var s = bgP(), v = K(u, 1.15, .3), a = "", k = K(u, 0, .5);
  if (v < 1) {
    a = dash("M" + f(320 - 242) + " 860 L252 520 Q300 448 320 448 Q340 448 388 520 L" + f(320 + 242) + " 860", ORANGE, 5, "14 10") + roofSec({ off: 1, flat: 1, low: 1, cl: 1 }, t);
    a += ring(320, 650, 60, t, k) + tag("السقف اتقفل", 320, 330, (u - .1) / .3, OLIVE, 36) + check(500, 470, (u - .4) / .3);
    s += op(1 - v, a);
  }
  if (v > 0) s += op(v, noseCard(335, 360, 270, 450, -.6, t, { col: ORANGE, text: "قبل" }) + op(K(u, 1.4, .3), noseCard(35, 360, 270, 450, 1.1, t, { col: OLIVE, text: "بعد: أرفع", tm: 1 })) + op(K(u, 1.6, .2), arrow(350, 585, 288, 585, INK, 12)));
  return s;
});
// 14: الأرنبة لوحدها كبيرة. o: strip الشريط بيطلع، mark الشريط متلوّن، cut خط القص، su الغرز بتلمّ
function tipV(o, t) {
  var su = o.su || 0, st = o.strip || 0, g = "", nw = lerp(1, .84, su), gp = lerp(24, 4, su);
  function X(q, v) { return 320 + q * v * nw; }
  function skin(n) { function x(v) { return f(320 + v * n); } return "M" + x(-120) + " 440 C" + x(-126) + " 560 " + x(-180) + " 580 " + x(-240) + " 680 C" + x(-290) + " 770 " + x(-270) + " 880 " + x(-190) + " 880 C" + x(-130) + " 880 " + x(-80) + " 905 320 910 C" + x(80) + " 905 " + x(130) + " 880 " + x(190) + " 880 C" + x(270) + " 880 " + x(290) + " 770 " + x(240) + " 680 C" + x(180) + " 580 " + x(126) + " 560 " + x(120) + " 440"; }
  g += '<path d="' + skin(nw) + '" fill="' + SKINF + '" stroke="none"/>' + stroke(skin(nw), INK, 3.6);
  if (su > 0) g += op(su, dash(skin(1), ORANGE, 5, "14 10"));
  [-1, 1].forEach(function (q) {
    function P(a) { return a.map(function (z) { return [X(q, z[0]), z[1]]; }); }
    g += E(X(q, 122), 846, 58, 20, "#6b3a30", 2.6);
    var T0 = P([[gp, 612], [62, 578], [122, 592], [176, 640], [208, 716]]), C = P([[gp, 660], [62, 626], [114, 640], [158, 684], [184, 748]]), In = P([[142, 762], [118, 712], [88, 688], [62, 706], [56, 750], [56, 866], [gp, 866]]);
    g += '<path d="' + smooth(C) + " " + smooth(In.slice(0, 5)).replace("M", "L") + " L" + f(In[5][0]) + " 866 L" + f(In[6][0]) + ' 866 Z" fill="' + CG + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
    if (st < 1) g += G(q * st * 70, -st * 150, 1, op(1 - Math.max(0, st - .7) / .3, '<path d="' + smooth(T0) + " " + smooth(C.slice().reverse()).replace("M", "L") + ' Z" fill="' + (o.mark ? "#f0a07c" : CG) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>'));
    if (o.cut && st < .3) g += dash(smooth(partPts(C, o.cut)), ORANGE, 7, "13 8");
  });
  if (su > 0) [676, 716, 756].forEach(function (y, i) { var k = clamp((o.sk || 0) * 3 - i); if (k > 0) g += stroke("M" + f(320 - 34 * k) + " " + (y - 5) + " L" + f(320 + 34 * k) + " " + (y + 5), "#2b4f8a", 7) + (k > .9 ? circle(320, y, 6, "#2b4f8a", false, 0) : ""); });
  return g;
}
shot(14, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var c = K(u, 1.7, .7), st = K(u, 2.5, .8), sk = K(u, 3.8, 1.0), su = K(u, 3.7, 1.1), s = bgP();
  s += inset(165, 335, 112, G(-208, -400, .65, noseF({ nar: 1, x: 0 }, t)) + ring(0, 48, 48, t, 1), 1) + stroke("M272 385 C312 392 326 404 330 424", INK, 3) + arrow(329, 408, 331, 434, INK, 4);
  s += tipV({ mark: u > 1.5, cut: c, strip: st, su: su, sk: sk }, t);
  if (u < 1.6) s += tag("الأرنبة", 440, 320, (u - .4) / .35, ORANGE, 34) + op(1 - K(u, 1.4, .2), callT(442, 640, 535, 520, "غضروف", OLIVE, (u - .8) / .4, 26));
  else if (u < 3.6) { s += tag("١. يشيل شريط", 445, 320, (u - 1.6) / .35, ORANGE, 30); if (u < 2.7) s += op(1 - K(u, 2.45, .2), scalpel(lerp(344, 504, c), lerp(656, 748, c * c), 32, 1)); }
  else { s += tag("٢. يلمّها بغرز", 445, 320, (u - 3.6) / .35, BLUE, 30); s += op(K(u, 3.7, .3), arrow(30, 730, lerp(66, 92, su), 730, BLUE, 12) + arrow(610, 730, lerp(574, 548, su), 730, BLUE, 12)); }
  return s;
});
// 15: القاعدة من تحت. o: w الاتساع (1 واسعة)، mark الحتة متحددة، rem بتتشال، close الفراغ بيتقفل، st الغرز
function baseN(o, t) {
  var w = o.w, W0 = lerp(172, 226, w), g = "", rem = o.rem || 0, cl = o.close || 0;
  function out(W) { function x(v) { return f(320 + v); } return "M320 400 C376 400 410 440 432 500 C452 556 " + x(W + 4) + " 600 " + x(W + 8) + " 690 C" + x(W + 8) + " 770 " + x(W - 34) + " 806 " + x(W - 72) + " 794 C404 786 364 806 320 808 C276 806 236 786 " + x(72 - W) + " 794 C" + x(34 - W) + " 806 " + x(-W - 8) + " 770 " + x(-W - 8) + " 690 C" + x(-W - 4) + " 600 188 556 208 500 C230 440 264 400 320 400 Z"; }
  g += '<path d="M-600 800 C0 780 200 800 320 808 C440 800 640 780 1240 800 L1240 1800 L-600 1800 Z" fill="' + SKIND + '" opacity=".35"/>' + stroke("M298 826 C294 860 290 880 284 900 M342 826 C346 860 350 880 356 900", SKIND, 6);
  g += '<path d="M130 968 C206 930 274 912 320 932 C366 912 434 930 510 968 C434 1016 206 1016 130 968 Z" fill="#c4535a" stroke="' + INK + '" stroke-width="3"/>' + stroke("M130 968 C224 972 416 972 510 968", INK, 3);
  g += shape(out(W0), "#f0c6a6", false, 3.8);
  if (o.ghost) g += op(o.ghost, dash(out(226), ORANGE, 5, "14 10"));
  [-1, 1].forEach(function (q) { function X(v) { return f(320 + q * v); } var e = W0 - 44;
    var N = "M" + X(36) + " 640 C" + X(40) + " 560 " + X(e * .6) + " 540 " + X(e - 22) + " 610 C" + X(e + 12) + " 680 " + X(e + 2) + " 752 " + X(e - 44) + " 756 C" + X(60) + " 762 " + X(34) + " 730 " + X(36) + " 640 Z";
    g += shape(N, "#6b3a30", false, 3.4) + clipD(N, '<path d="' + N + '" fill="none" stroke="#a8604f" stroke-width="24"/>');
    // الحتة من القاعدة: بين الفتحة والثنية
    var a = W0 - 92, h = 58 * (1 - cl), D = "M" + X(a) + " 750 L" + X(a + h) + " 724 L" + X(a + 22 + h * 1.15) + " 776 L" + X(a + 18) + " 802 Z";
    if (rem > 0 && cl < 1) g += shape(D, "#a8453c", false, 3);
    if (o.mark && rem < 1) g += G(q * rem * 60, rem * 130, 1, op(o.mark * (1 - Math.max(0, rem - .6) / .4), shape(D, "#f29a6e", true, 3.4) + dash(D, ORANGE, 5, "9 6")));
    if (o.st) { var P = [[a - 4, 756], [a + 10, 786], [a + 34, 800], [a + 62, 790], [a + 84, 762]].map(function (z) { return [320 + q * z[0], z[1]]; }); g += stroke(smooth(partPts(P, o.st)), "#b3241e", 6); P.slice(1, 4).forEach(function (z, i) { if (o.st * 4 > i + 1) g += line(z[0] - q * 6, z[1] - 14, z[0] + q * 6, z[1] + 14, "#2b4f8a", 5); }); }
  });
  return g;
}
shot(15, camMove([320, 610, 1.0], [320, 610, 1.03]), function (u, d, t) {
  var m = K(u, 1.5, .3), rem = K(u, 2.1, .7), cl = K(u, 2.8, .7), st = K(u, 3.5, .7), b = 4 * Math.sin(t * 5), s = R(-600, -600, 1840, 2400, SKINF, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".12"/>';
  s += baseN({ w: 1 - cl, mark: m, rem: rem, close: cl, st: st, ghost: K(u, 3.0, .4) }, t);
  // فوق: من فين بنبص
  s += inset(135, 320, 92, G(-215, -300, .46, noseSec({ x: 0, h: 1, tp: 1 }, t)) + arrow(42, 78, 14, 28 + b, ORANGE, 8), 1) + tag("من تحت", 135, 440, (u - .1) / .3, INK, 22);
  if (u < 1.5) s += tag("فتحات واسعة", 445, 320, (u - .3) / .35, ORANGE, 30) + op(K(u, .4, .3), arrow(316, 860, 96 - b, 860, ORANGE, 9) + arrow(324, 860, 544 + b, 860, ORANGE, 9));
  else if (u < 2.8) s += tag("١. يشيل حتة صغيرة", 445, 320, (u - 1.5) / .3, ORANGE, 26) + op(K(u, 1.6, .2) * (1 - K(u, 2.3, .2)), scalpel(502, 744, 40, .95) + scalpel(138, 744, -40, .95));
  else if (u < 3.6) s += tag("٢. يقفل مكانها", 445, 320, (u - 2.8) / .3, BLUE, 28) + op(K(u, 2.8, .2), arrow(18, 680, lerp(72, 118, cl), 680, BLUE, 12) + arrow(622, 680, lerp(568, 522, cl), 680, BLUE, 12));
  else s += tag("الجرح في الثنية", 445, 320, (u - 3.6) / .3, OLIVE, 28) + ring(436, 788, 54, t, K(u, 3.8, .3)) + ring(204, 788, 54, t, K(u, 3.8, .3));
  return s;
});
// 16: مقارنة: جدار سليم ونفس واسع، وجدار ضعيف داخل لجوه ونفس ضيق
function airCard(x, p, t, o) {
  var y = 360, w = 270, h = 450, cx = x + w / 2, bx = "M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z", g = "", wb = Math.sin(t * 7) * 2.5 * p, th = lerp(20, 7, p), pn = p * 34 + wb;
  g += R(x, y, w, h, "#f3e7d2", 0);
  g += shape("M" + (cx - 62) + " 340 C" + f(cx - 66) + " 470 " + f(cx - 84 + pn) + " 520 " + f(cx - 90 + pn) + " 600 C" + f(cx - 96 + pn * .6) + " 650 " + (cx - 122) + " 670 " + (cx - 120) + " 716 C" + (cx - 116) + " 768 " + (cx - 50) + " 764 " + cx + " 770 C" + (cx + 50) + " 764 " + (cx + 116) + " 768 " + (cx + 120) + " 716 C" + (cx + 122) + " 670 " + f(cx + 96 - pn * .6) + " 650 " + f(cx + 90 - pn) + " 600 C" + f(cx + 84 - pn) + " 520 " + f(cx + 66) + " 470 " + (cx + 62) + " 340 Z", SKINF, false, 3.6);
  [-1, 1].forEach(function (q) { function X(v) { return f(cx + q * v); }
    // ممر الهوا
    g += '<path d="M' + X(10) + ' 340 L' + X(42) + ' 340 C' + X(44) + ' 470 ' + X(56 - pn) + ' 530 ' + X(62 - pn) + ' 600 C' + X(64 - pn * .6) + ' 650 ' + X(92) + ' 690 ' + X(86) + ' 764 L' + X(22) + ' 768 C' + X(20) + ' 700 ' + X(10) + ' 640 ' + X(10) + ' 340 Z" fill="' + (p > .5 ? "#e7b7a4" : "#cfe6f2") + '" stroke="' + INK + '" stroke-width="2.6"/>';
    // الجدار الغضروف
    var a = [[47, 470], [60 - pn, 535], [67 - pn, 600], [78 - pn * .5, 660], [95, 706]].map(function (z) { return [cx + q * (z[0] + th / 2), z[1]]; }); g += stroke(smooth(a), INK, th + 6) + stroke(smooth(a), p > .5 ? "#d9c98f" : CG, th);
    var m = 36 - pn * .72, P = [[cx + q * 54, 850], [cx + q * 52, 740], [cx + q * lerp(38, 24, p), 660], [cx + q * m, 600], [cx + q * lerp(32, 18, p), 530], [cx + q * 26, 440], [cx + q * 26, 330]];
    g += flow(P, t, Math.round(lerp(11, 4, p)), "#2f86c4", lerp(.7, .2, p), lerp(10, 5, p), lerp(1, .8, p));
  });
  g += R(cx - 7, 330, 14, 436, CG, 2.6, 4);
  return R(x + 6, y + 6, w, h, INK, 0, 10) + clipD(bx, g) + R(x, y, w, h, "none", 3.4, 10) + (p > 0 ? op(p, arrow(x + 4, 600, cx - 74 + pn, 600, ORANGE, 11) + arrow(x + w - 4, 600, cx + 74 - pn, 600, ORANGE, 11)) : "") + tag(o.text, cx, y + h + 48, o.k, o.col, o.sz || 28);
}
shot(16, camMove([320, 600, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var p = K(u, 1.5, .8), s = bgP();
  s += airCard(335, 0, t, { text: "نفس مرتاح", col: OLIVE, k: (u - .2) / .3 }) + tag("شال بالمظبوط", 470, 310, u / .3, OLIVE, 25) + check(588, 368, (u - .4) / .3);
  s += op(K(u, .5, .3), airCard(35, p, t, { text: "النفس يضيق", col: ORANGE, k: (u - 2.7) / .3 })) + tag("شال زيادة", 170, 310, (u - .7) / .3, ORANGE, 28) + crossMark(62, 372, .9, (u - 1.9) / .3);
  s += op(K(u, 1.9, .2), callT(204, 545, 236, 432, "جدار ضعيف", ORANGE, (u - 1.9) / .4, 21));
  return s;
});
// 17: الجلد يرجع، غرز، وجبيرة
shot(17, camMove([380, 560, 1.12], [370, 570, 1.02]), function (u, d, t) {
  var l = 1 - K(u, 0.2, 1.0), s = bgP() + noseSec({ h: 1, tp: 1, lift: l > 0.03 ? l : 0, noHook: 1, x: l, eye: 0 }, t), st = K(u, 1.5, .5), sp = K(u, 2.4, .5);
  for (var i = 0; i < 4; i++) if (st * 4 > i) s += line(486 + i * 9, 670 - i * 6, 496 + i * 9, 682 - i * 6, "#2b4f8a", 4);
  if (u > 2.4) { var N = npts(1, 1), O = off(N, 13), I = off(N, 2), dd = smooth([[350, 360], O[0], O[1], O[2], O[3], O[4]]) + " L" + f(I[4][0] - 40) + " " + f(I[4][1] + 6) + " C420 590 380 560 350 540 C330 480 326 410 336 356 Z"; s += G((1 - sp) * 160, -(1 - sp) * 80, 1, op(sp, shape(dd, "#f7f4ea", true, 3.4) + stroke("M340 430 L402 452 M352 500 L440 512 M400 566 L470 566", GREY, 2.4))); }
  if (u > 2.9) { var n = Math.min(7, 1 + Math.floor((u - 3.0) / 0.16)); s += pbub(545, 400, (u - 2.9) / .35, card(-75, -85, 150, 170) + R(-75, -85, 150, 44, ORANGE, 2.6, 12) + T("يوم", 0, -53, 26, "#fff", 900) + T(ar(Math.max(1, n)), 0, 58, 84, INK, 900)); }
  return s + tag("جبيرة", 545, 560, (u - 2.6) / 0.4, BLUE, 30);
});
// 18: الورم والشكل النهائي بعد سنة
shot(18, camMove([350, 570, 1.0], [350, 570, 1.05]), function (u, d, t) {
  var a = K(u, 0.3, 1.2), b = K(u, 2.1, 1.7), sw = 1.25 - a * .75 - b * .5, s = bgP() + noseSec({ h: 1, tp: 1, x: 0, sw: sw }, t);
  s += op(clamp(sw) * .55, '<ellipse cx="410" cy="560" rx="80" ry="110" fill="#d9705c" opacity=".55"/>') + op(clamp(sw), dash(smooth(npts(1, 1)), OLIVE, 4));
  var m = Math.max(1, Math.round(lerp(1, 12, a * .1 + b * .9)));
  s += R(80, 880, 480, 34, "#f8f2e4", 3, 17) + R(80, 880, Math.max(34, 480 * m / 12), 34, m === 12 ? OLIVE : ORANGE, 3, 17);
  s += pbub(540, 380, u / .3, card(-85, -85, 170, 170) + T("شهر", 0, -38, 28, ORANGE, 900) + T(ar(m), 0, 54, 84, INK, 900));
  return s + tag(u < 1.9 ? "الورم بيخف" : "سنة كاملة", 320, 820, u < 1.9 ? (u - .5) / .4 : (u - 2.6) / .4, u < 1.9 ? ORANGE : OLIVE, 30);
});
// 19: برلين ١٨٩٨
function berlin(t) {
  var s = R(-600, -600, 1840, 2400, "#e2cfa6", 0) + hatchBox(.12), C = ["#c9ae7c", "#b89a6b", "#d3bb8d", "#bfa273"];
  for (var i = 0; i < 6; i++) { var x = -140 + i * 160, h = 430 + hash(i) * 130, y = FY - 60 - h; s += R(x, y, 158, h, C[i % 4], 2.8) + shape("M" + (x - 6) + " " + y + " L" + (x + 34) + " " + (y - 74) + " L" + (x + 124) + " " + (y - 74) + " L" + (x + 164) + " " + y + " Z", "#8c6f4c", true, 2.8); for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) s += R(x + 18 + c * 46, y + 28 + r * 92, 28, 50, hash(i * 9 + r * 3 + c) > .6 ? "#f3dc9a" : "#7d6a4e", 2, 3); }
  return s + R(-600, FY - 60, 1840, 60, "#b7a27c", 2.6) + R(-600, FY, 1840, 800, "#a08a66", 2.6) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".5"/>';
}
function carriage(x, y, t) {
  function wh(a, b, r) { var g = circle(0, 0, r, "none", false, 5); for (var i = 0; i < 8; i++) g += line(0, 0, r * Math.cos(i * .785), r * Math.sin(i * .785), INK, 2.4); return G(a, b, 1, g + circle(0, 0, 6, INK), t * 90); }
  var j = Math.sin(t * 8) * 2, L4 = [0, 1, 2, 3].map(function (i) { var a = Math.sin(t * 6 + i * 1.7) * 14, bx = 150 + (i < 2 ? 0 : 92) + i % 2 * 12; return stroke("M" + bx + " -70 L" + f(bx + a) + " -34 L" + f(bx + a * .4) + " 0", "#5b4632", 11); }).join("");
  return G(x, y, 1, L4 + G(0, j, 1, shape("M-110 -160 H10 V-60 C0 -40 -100 -40 -110 -60 Z", "#5a4632", true, 3) + R(-86, -146, 60, 44, "#e8d9b0", 2.4, 4) + line(10, -70, 150, -84, INK, 4) + shape("M140 -108 C170 -122 230 -116 254 -112 C266 -140 278 -164 300 -176 L328 -150 L318 -138 L298 -140 C290 -110 276 -76 256 -66 L150 -66 C136 -76 132 -96 140 -108 Z", "#7a5b3c", true, 3) + stroke("M140 -104 q-20 20 -14 50", "#3a2a1c", 7)) + wh(-80, -28, 28) + wh(-8, -28, 28));
}
shot(19, camMove([320, 560, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var w = Math.sin(t * 5), P = pose("STAND", { th1: 90 + w * 22, sh1: 96 + w * 14, th2: 90 - w * 22, sh2: 96 - w * 14, ua1: 92 - w * 18, fa1: 80 - w * 18, ua2: 92 + w * 18, fa2: 80 + w * 18 }), s = berlin(t);
  s += R(368, 590, 216, 90, "#3a332d", 3, 8) + T("د. جاك جوزيف", 476, 630, 27, "#f3dc9a", 900) + T("برلين", 476, 664, 23, "#f8f2e4", 700) + R(422, 690, 110, 180, "#6d4a2c", 3, 4) + circle(517, 785, 6, "#d6a24a", false, 1.6);
  s += person(lerp(110, 330, clamp(u / d)), FY - 92 * 2.3 - 34, 2.3, P, { who: "yng", bigN: 1.3 }) + carriage(-160 + u * 150, FY + 92, t);
  return s + numBox("1898", 200, 270, (u - 0.7) / 0.4, 44);
});
// 20: مكسوف يظهر قدام الناس
shot(20, camMove([320, 570, 1.0], [300, 540, 1.2]), function (u, d, t) {
  var s = berlin(t), P = pose("STAND", { tr: -80, hd: 22 }), n = headLocal(P, [15, 8]), S = 4.6;
  [[80, 1], [560, -1], [450, -1], [190, 1]].forEach(function (q, i) { var x = q[0], y = FY - 50 - i * 6; s += op(K(u, .2 + i * .15, .3), figure(x, y, 1.35, t + i, ["#9a8a6e", "#86795f", "#a5936f", "#8f7f63"][i]) + shape("M" + (x - 34) + " " + (y - 220) + " H" + (x + 34) + " V" + (y - 228) + " H" + (x + 25) + " C" + (x + 25) + " " + (y - 262) + " " + (x - 25) + " " + (y - 262) + " " + (x - 25) + " " + (y - 228) + " H" + (x - 34) + " Z", "#3a332d", true, 2.4) + circle(x + q[1] * 7, y - 206, 4, INK) + circle(x + q[1] * 21, y - 206, 4, INK) + (Math.sin(t * 2 + i) > 0 ? tag("؟!", x, y - 280, 1, ORANGE, 20) : "")); });
  s += person(290, 1010, S, lerpPose(P, reach(P, [n[0] - 3, n[1] - 1]), K(u, 1.0, .6)), { who: "yng", bigN: 1.3, eyes: u > 1.6 ? 0 : 1 });
  return s;
});
// 21: اتدرب الأول، وبعدها نجحت
shot(21, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#e2cfa6", 0) + hatchBox(.14) + R(-600, FY, 1840, 800, "#a08a66", 3), q = u > 1.85;
  if (!q) {
    s += lampOR(300, 270, t) + person(300, FY - 92 * 3 + 4, 3, reach(pose("STAND", { hd: 20 }), [44, -18 + 3 * Math.sin(t * 5)]), { who: "jj", coat: 1 });
    s += gurney(740) + shape("M70 740 C70 690 100 676 130 684 C170 700 200 690 260 688 C360 684 440 700 480 690 C510 664 530 690 536 740 L540 800 Q400 780 300 800 Q160 784 64 800 Z", "#f4efe0", true, 3) + tag("تدريب", 490, 400, (u - .4) / .4, BLUE, 34);
    return s;
  }
  var v = u - 1.85, P = pose("STAND", { ua1: 62, fa1: 8 });
  s += person(170, 1000, 4.2, pose("STAND", { ua1: 60, fa1: 10 }), { who: "jj", coat: 1 }) + person(480, 1000, 4.2, P, { who: "yng", flip: 1, noCap: 1, mouth: 0 }) + check(325, 330, (v - .5) / .4) + sparkle(480, 640, t, K(v, .5, .4), 7, 130);
  return s;
});
// 22: من مؤسسي الجراحة الحديثة
shot(22, camMove([320, 590, 1.08], [320, 570, 1.0]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#e2cfa6", 0) + hatchBox(.14);
  s += R(170, 230, 300, 350, "#8a5f3a", 3.4, 8) + R(192, 252, 256, 306, "#d9c594", 2.6) + clipD("M192 252 H448 V558 H192 Z", person(300, 900, 6.6, pose("STAND", { hd: 0 }), { who: "jj" })) + R(200, 594, 240, 50, "#d6a24a", 2.6, 6) + T("جاك جوزيف", 320, 630, 30, INK, 900) + '<path d="M210 550 L290 260 L320 260 L240 550 Z" fill="#fff" opacity="' + f(.12 + .08 * Math.sin(t * 2)) + '"/>';
  var k = K(u, 1.0, .4), k2 = K(u, 1.5, .4);
  s += inset(170, 800, 118, G(-228, -262, .5, noseSec({ x: 0 }, t)), (u - .9) / .4) + inset(470, 800, 118, G(-228, -262, .5, noseSec({ x: 0, h: 1, tp: 1 }, t)), (u - 1.5) / .4) + op(k2, arrow(300, 800, 342 + 4 * Math.sin(t * 5), 800, ORANGE, 9));
  return s + tag("قبل", 170, 950, (u - 1.1) / .4, ORANGE, 26) + tag("بعد", 470, 950, (u - 1.7) / .4, OLIVE, 26);
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.4, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4)), hp = K(u, tap - .75, .7) - K(u, tap + .45, .6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, K(u, tap, .4), 6, 170);
  s += likeIcon(130, 890, (u - 1.85) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(K(u, 1.95, .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
