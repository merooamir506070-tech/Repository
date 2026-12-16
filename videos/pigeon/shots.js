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
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : SHIRT), pa = fik ? FPANTS : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : "#44698c"), paD = fik ? "#5a4b3a" : "#333e4e";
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
  if (!o.coat) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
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
// الحمام الزاجل بيرجع لبيته إزاي: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الخريطة المشتركة mapTop() (من فوق: مكان الإطلاق، العشة، الطريق السريع، النهر، البحر، الغابة، المصنع) بتحكي معظم الشرح.
// الحمامة من الجنب pigeon()، ومن فوق birdTop()، والعشة loft()، وقطاع الراس headSec().
var PG = "#a3afbc", PGD = "#7f8c9b", PGL = "#c9d1da", NECKG = "#5d9a83", NECKP = "#8d6fa3", BAR = "#3b4350", BEAK = "#3a3330", CERE = "#f1ece0", PEYE = "#e48a24", FEET = "#d0645a";
var WOOD2 = "#c08f58", WOODD = "#9a6a3e", ROOF = "#a8553a", SKY = "#d6e4ea", LAND = "#dfe2bf", LANDD = "#cdd3a4", RIVER = "#8fb6cc", ROAD = "#9a948a", SEA = "#7fa8c4", TREE = "#7d9a55", TREED = "#5f7c3e", SEPIA2 = "#d9c49a";

// ══ الحمامة من الجنب (وشها لليمين) ══
// o: fly (بتطير، الجناح بيرفرف)، flap سرعة الرفرفة، dir -1 تقلب، blind عين متغطية، oneLeg، tube أنبوبة رسالة، magnet مغناطيس على الضهر،
//    plug المناخير مقفولة، sniff خطوط شم، look لفة الراس، bob
function pigeon(x, y, s, t, o) {
  o = o || {}; var g = "", fl = o.fly, a = Math.sin(t * (o.flap || 15)), bob = fl ? a * 3 : (o.bob ? Math.abs(Math.sin(t * 3)) * -3 : 0);
  // جناح بعيد (بيطير)
  var WING = "M8 -12 C0 -46 -26 -84 -78 -104 L-66 -92 L-86 -86 L-68 -76 L-82 -68 L-62 -60 L-74 -50 L-50 -44 C-36 -30 -22 -16 -16 -2 Z";
  if (fl) g += '<g transform="translate(2 -10) scale(0.9 ' + f(lerp(0.85, -0.55, (a + 1) / 2)) + ') translate(-2 10)" opacity=".85">' + shape(WING, PGD, false, 2) + '</g>';
  // ديل
  g += shape("M-40 2 L-84 -4 C-88 2 -88 10 -84 16 L-38 16 Z", PGD, false, 2) + '<path d="M-74 -3 L-76 15" stroke="' + BAR + '" stroke-width="6"/>';
  // رجلين
  if (!fl) {
    g += line(-2, 22, -6, 40, FEET, 4) + line(-6, 40, 4, 41, FEET, 3) + line(-6, 40, -14, 42, FEET, 3);
    if (!o.oneLeg) g += line(10, 22, 10, 40, FEET, 4) + line(10, 40, 20, 41, FEET, 3) + line(10, 40, 2, 42, FEET, 3);
  } else {
    g += line(-14, 20, -28, 26, FEET, 4);
    if (!o.oneLeg) g += line(-6, 20, -22, 28, FEET, 4);
  }
  if (o.oneLeg) g += circle(fl ? -6 : 10, fl ? 22 : 26, 5, "#f4efe0", false, 1.6) + line(fl ? -11 : 5, fl ? 22 : 26, fl ? -1 : 15, fl ? 22 : 26, "#c9b9a0", 1.4);
  if (o.tube) g += R(fl ? -26 : -12, fl ? 18 : 28, 14, 9, "#d8d2c2", 1.6, 3) + line(fl ? -24 : -10, fl ? 22 : 32, fl ? -14 : 0, fl ? 22 : 32, GREY, 1);
  // الجسم
  g += shape("M-46 6 C-32 -14 -2 -24 22 -20 C36 -18 44 -6 42 6 C38 22 14 30 -10 27 C-26 25 -40 18 -46 6 Z", PG, false, 2.2);
  g += '<path d="M-6 26 C12 26 30 18 38 4" stroke="' + PGL + '" stroke-width="5" fill="none" opacity=".8"/>';
  // الرقبة (ألوان قوس قزح) والراس
  var lk = o.look || 0;
  g += shape("M18 -16 C20 -32 28 -46 42 -46 C54 -46 58 -34 54 -22 C50 -8 42 2 32 6 Z", NECKG, false, 2) + '<path d="M24 -20 C30 -32 40 -36 50 -30" stroke="' + NECKP + '" stroke-width="6" fill="none" opacity=".75"/>';
  var hd = circle(0, 0, 13, PG, false, 2) + shape("M11 -2 L26 2 L11 6 Z", BEAK, false, 1.6) + E(12, -1.5, 4, 2.6, CERE, 1.2);
  if (o.plug) hd += circle(15, -2, 3.6, "#f4efe0", false, 1.4) + line(12, -5, 18, 1, ORANGE, 1.6) + line(12, 1, 18, -5, ORANGE, 1.6);
  if (o.blind) hd += E(4, -3, 7, 6, "#f4efe0", 1.6) + line(-12, -8, 12, 2, "#d9cfb8", 3) + line(-1, -7, 8, 1, BLOOD, 1.4);
  else hd += circle(4, -3, 4, PEYE, false, 1.2) + circle(4.6, -3, 1.8, INK, false, 0);
  g += G(44, -42, 1, hd, lk);
  if (o.sniff) for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; g += op(1 - p, '<path d="M' + f(100 - p * 34) + ' ' + f(-46 + (i - 1) * 10) + ' q-6 -4 -12 0 q-6 4 -12 0" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>'); }
  // جناح قريب
  if (fl) g += '<g transform="translate(2 -10) scale(1 ' + f(lerp(1, -0.7, (a + 1) / 2)) + ') translate(-2 10)">' + shape(WING, PG, true, 2.2) + '<path d="M-20 -40 L-48 -66 M-10 -28 L-40 -54" stroke="' + BAR + '" stroke-width="3.4" opacity=".7"/></g>';
  else g += shape("M-12 -14 C10 -18 28 -10 26 4 C12 14 -28 16 -62 8 C-42 0 -28 -8 -12 -14 Z", PGD, true, 2) + '<path d="M-4 -6 L-26 6 M8 -6 L-12 8" stroke="' + BAR + '" stroke-width="4"/>';
  if (o.magnet) g += R(-22, -28, 30, 12, ORANGE, 1.8, 2) + R(-7, -28, 15, 12, BLUE, 1.8, 2) + line(-26, -18, -26, 16, "#6b5a45", 2.4) + line(10, -18, 14, 18, "#6b5a45", 2.4);
  return '<g transform="translate(' + f(x) + ' ' + f(y + bob * s) + ') scale(' + f(s * (o.dir === -1 ? -1 : 1)) + ' ' + f(s) + ')' + (o.rot ? ' rotate(' + f(o.rot) + ')' : "") + '">' + g + '</g>';
}

// ══ الحمامة من فوق (للخريطة): ang زاوية الاتجاه بالدرجات (0 يمين، 90 تحت) ══
function birdTop(x, y, s, ang, t, col) {
  var k = 0.35 + 0.65 * Math.abs(Math.sin(t * 9)), c = col || PG;
  var w = '<g transform="scale(1 ' + f(k) + ')">' + shape("M-4 0 C-10 -20 -20 -44 -34 -58 L-24 -58 C-8 -40 4 -20 8 0 Z", PGD, false, 1.6) + shape("M-4 0 C-10 20 -20 44 -34 58 L-24 58 C-8 40 4 20 8 0 Z", PGD, false, 1.6) + '</g>';
  var b = w + shape("M-30 -6 L-44 -10 L-44 10 L-30 6 Z", PGD, false, 1.4) + E(-4, 0, 26, 9, c, 1.6) + circle(22, 0, 7, NECKG, false, 1.4) + shape("M28 -2 L35 0 L28 2 Z", BEAK, false, 1);
  return G(x, y, s, b, ang);
}

// ══ عشة الحمام (من الجنب) على عمود ══
function loft(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-8, -10, 16, 130, WOODD, 2) + R(-40, 110, 80, 12, WOODD, 2, 3);
  g += R(-90, -110, 180, 100, WOOD2, 2.4, 3) + '<rect x="-90" y="-110" width="180" height="100" fill="url(#hatch)" opacity=".5"/>';
  g += shape("M-106 -106 L0 -168 L106 -106 Z", ROOF, true, 2.4);
  for (var i = 0; i < 3; i++) { var hx = -56 + i * 56; g += '<path d="M' + (hx - 16) + ' -30 V-62 A16 16 0 0 1 ' + (hx + 16) + ' -62 V-30 Z" fill="#3a2a20" stroke="' + INK + '" stroke-width="2"/>'; }
  g += R(-100, -32, 200, 9, WOODD, 2, 2);
  if (o.glow) g = '<circle cx="0" cy="-60" r="' + f(170 + 8 * Math.sin(t * 4)) + '" fill="url(#glowW)" opacity="' + f(o.glow) + '"/>' + g;
  if (o.birds) g += pigeon(-50, -52, 0.5, t, { bob: 1 }) + pigeon(40, -52, 0.5, t + 1, { dir: -1, bob: 1 });
  return G(x, y, s, g);
}
// عشة صغيرة من فوق
function loftTop(x, y, s, col) { return G(x, y, s, R(-26, -22, 52, 44, col || ROOF, 2.2, 3) + line(-26, 0, 26, 0, INK, 2) + '<rect x="-26" y="-22" width="52" height="44" fill="url(#hatch)" opacity=".5"/>'); }

// ══ خلفيات من الجنب ══
function skyBg(t, gy, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="' + (gy + 600) + '" fill="' + (o.grey ? "#c9cdd0" : SKY) + '" opacity=".55"/>';
  s += '<path d="M-600 ' + gy + ' C-200 ' + (gy - 70) + ' 100 ' + (gy - 30) + ' 300 ' + (gy - 60) + ' S700 ' + (gy - 20) + ' 1240 ' + (gy - 50) + ' V' + gy + ' Z" fill="' + LANDD + '" stroke="' + INK + '" stroke-width="2"/>';
  s += R(-600, gy, 1840, 900, LAND, 0) + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#hatch)" opacity=".45"/>' + line(-600, gy, 1240, gy, INK, 3);
  for (var i = 0; i < 18; i++) { var gx = -100 + i * 50 + hash(i) * 20; s += '<path d="M' + f(gx) + ' ' + f(gy + 30 + hash(i + 4) * 120) + ' l6 -12 l6 12" stroke="' + TREED + '" stroke-width="2" fill="none"/>'; }
  return s;
}
function cloudS(x, y, s, col) { return G(x, y, s, '<path d="M-70 20 C-90 20 -96 -6 -72 -12 C-74 -40 -36 -48 -22 -28 C-14 -56 34 -56 40 -26 C66 -34 86 -10 70 8 C84 22 66 32 54 26 Z" fill="' + (col || "#f6f3ea") + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'); }
function basket(x, y, s) { var g = R(-60, -50, 120, 60, "#c8a46a", 2.4, 6); for (var i = 0; i < 5; i++) g += line(-50 + i * 25, -50, -50 + i * 25, 10, "#9a7a45", 2); for (var j = 0; j < 3; j++) g += line(-60, -36 + j * 16, 60, -36 + j * 16, "#9a7a45", 1.6); g += shape("M-64 -50 L-50 -66 L50 -66 L64 -50 Z", "#b38f55", false, 2.2); return G(x, y, s, g); }
function treeS(x, y, s) { return G(x, y, s, R(-5, -10, 10, 30, WOODD, 1.8) + circle(0, -30, 26, TREE, true, 2)); }

// ══ الخريطة المشتركة (من فوق) ══
var RX = 120, RY = 330, HX = 520, HY = 880;   // مكان الإطلاق والعشة
var HW = [[-60, 250], [110, 400], [230, 560], [300, 700], [400, 790], [500, 850], [560, 900], [760, 960]];   // الطريق السريع
var RB = [300, 700];   // الدوار
var RIV = [[-150, 640], [60, 700], [200, 790], [360, 930], [520, 1000], [800, 1040]];
function mapTop(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2400, LAND, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".6"/>';
  // حقول
  for (var i = 0; i < 10; i++) { var fx = -60 + (i % 5) * 150 + hash(i) * 30, fy = 420 + Math.floor(i / 5) * 470 + hash(i + 2) * 40; s += '<rect x="' + f(fx) + '" y="' + f(fy) + '" width="110" height="80" fill="' + LANDD + '" stroke="#b8bd8c" stroke-width="1.4"/><rect x="' + f(fx) + '" y="' + f(fy) + '" width="110" height="80" fill="url(#hatch)" opacity=".4"/>'; }
  // بحر فوق يمين
  s += '<path d="M380 -600 L1240 -600 L1240 420 C900 430 700 380 620 300 C560 230 470 200 420 90 C400 30 380 -100 380 -600 Z" fill="' + SEA + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var w = 0; w < 6; w++) { var wx = 520 + (w % 3) * 60 + Math.sin(t + w) * 6, wy = 120 + Math.floor(w / 3) * 80 + w * 8; s += '<path d="M' + f(wx) + ' ' + f(wy) + ' q10 -8 20 0 t20 0" stroke="#e9f2f6" stroke-width="2.4" fill="none"/>'; }
  // النهر
  s += '<path d="' + smooth(RIV) + '" stroke="' + INK + '" stroke-width="' + (o.hlRiver ? 34 : 30) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(RIV) + '" stroke="' + (o.hlRiver ? "#a8d0e6" : RIVER) + '" stroke-width="' + (o.hlRiver ? 29 : 25) + '" fill="none" stroke-linecap="round"/>';
  s += flow(RIV, t, 8, "#e9f2f6", 0.05, 3);
  // غابة شمال تحت
  for (var j = 0; j < 9; j++) s += circle(-40 + (j % 3) * 46 + hash(j) * 14, 860 + Math.floor(j / 3) * 46 + hash(j + 5) * 10, 24, TREE, true, 2);
  // مصنع شمال فوق
  s += R(-30, 120, 90, 60, "#b7a99a", 2.2, 3) + circle(40, 112, 14, "#8a8070", false, 2) + op(0.7, circle(50 + Math.sin(t * 2) * 6, 90 - (t * 20) % 30, 12, "#d6d0c6", false, 1.4));
  // الطريق السريع والدوار
  var rc = o.hlRoad ? "#c7a24a" : ROAD;
  s += '<path d="' + smooth(HW) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="' + smooth(HW) + '" stroke="' + rc + '" stroke-width="25" fill="none" stroke-linecap="round"/><path d="' + smooth(HW) + '" stroke="#f4efe0" stroke-width="2.4" fill="none" stroke-dasharray="12 12"/>';
  s += '<path d="M' + RB[0] + ' ' + RB[1] + ' L' + (RB[0] - 210) + ' ' + (RB[1] + 60) + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round"/><path d="M' + RB[0] + ' ' + RB[1] + ' L' + (RB[0] - 210) + ' ' + (RB[1] + 60) + '" stroke="' + rc + '" stroke-width="19" stroke-linecap="round"/>';
  s += circle(RB[0], RB[1], 40, rc, false, 2.6) + circle(RB[0], RB[1], 20, TREE, true, 2);
  // مباني حوالين العشة
  var bc = o.hlBld ? "#e6b46a" : "#d8cfbd";
  [[600, 800, 50, 40], [610, 990, 60, 46], [420, 950, 46, 40], [640, 870, 40, 50], [440, 1030, 60, 34]].forEach(function (b) { s += R(b[0] - b[2] / 2 + 4, b[1] - b[3] / 2 + 5, b[2], b[3], INK, 0, 2) + R(b[0] - b[2] / 2, b[1] - b[3] / 2, b[2], b[3], bc, 2, 2); });
  // عشش تانية
  if (o.lofts) [[200, 260], [560, 560], [100, 1000], [430, 420]].forEach(function (p) { s += loftTop(p[0], p[1], 0.8, "#b9a58e"); });
  // العشة
  s += loftTop(HX, HY, 1.2) + (o.homeRing ? ring(HX, HY, 52, t, o.homeRing) : "");
  // مكان الإطلاق
  if (o.release !== 0) s += G(RX, RY, 1, circle(0, 0, 18, "#f8f2e4", false, 2.4) + line(-9, -9, 9, 9, ORANGE, 4) + line(-9, 9, 9, -9, ORANGE, 4));
  return s;
}
// سهم متقطّع ماشي على مسار لحد p
function dashPath(P, p, col, w) { var n = 40, Q = []; for (var i = 0; i <= n * clamp(p); i++) Q.push(along(P, i / n)); if (Q.length < 2) return ""; var e = Q[Q.length - 1], b = Q[Q.length - 2], a = Math.atan2(e[1] - b[1], e[0] - b[0]); return '<path d="' + poly(Q) + '" stroke="' + (col || ORANGE) + '" stroke-width="' + (w || 6) + '" fill="none" stroke-dasharray="14 10" stroke-linecap="round"/>' + G(e[0], e[1], 1, shape("M10 0 L-10 -10 L-6 0 L-10 10 Z", col || ORANGE, false, 1.6), a * 180 / Math.PI); }
function angAt(P, p) { var a = along(P, clamp(p - 0.01)), b = along(P, clamp(p + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }
var ROUTE = [[RX, RY], [210, 470], [300, 640], [400, 790], [HX, HY]];

// ══ أدوات تانية ══
function phoneG(x, y, s, t) { var g = R(-80, -150, 160, 300, "#2f3338", 3, 22) + R(-68, -130, 136, 250, "#e6ecd9", 2, 6); g += clipD("M-68 -130 H68 V120 H-68 Z", '<path d="M-80 -40 C-20 -60 20 0 90 -20" stroke="' + ROAD + '" stroke-width="12" fill="none"/><path d="M-30 -140 C-10 -40 0 40 -40 140" stroke="' + RIVER + '" stroke-width="10" fill="none"/>'); g += G(0, -20 + Math.sin(t * 4) * 4, 1, shape("M0 26 C-18 0 -22 -8 -22 -16 A22 22 0 0 1 22 -16 C22 -8 18 0 0 26 Z", ORANGE, false, 2.2) + circle(0, -16, 8, "#fff", false, 1.6)); g += T("GPS", 0, 100, 30, INK, 900); return G(x, y, s, g); }
function compassS(x, y, r, ang) { var g = circle(0, 0, r + 10, "#c9b27a", false, 3) + circle(0, 0, r, "#f8f2e4", false, 2.4); ["ش", "ق", "ج", "غ"].forEach(function (c, i) { var a = i * Math.PI / 2 - Math.PI / 2; g += T(c, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78 + r * 0.1, r * 0.22, INK, 900); }); g += G(0, 0, 1, shape("M0 " + f(-r * 0.62) + " L" + f(r * 0.12) + " 0 L" + f(-r * 0.12) + " 0 Z", ORANGE, false, 1.8) + shape("M0 " + f(r * 0.62) + " L" + f(r * 0.12) + " 0 L" + f(-r * 0.12) + " 0 Z", BLUE, false, 1.8), ang) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, g); }
function magnetBar(x, y, s, rot) { return G(x, y, s, R(-60, -18, 60, 36, ORANGE, 2.4, 4) + R(0, -18, 60, 36, BLUE, 2.4, 4) + T("N", -30, 11, 26, "#fff", 900) + T("S", 30, 11, 26, "#fff", 900), rot); }
function sunFace(x, y, r, t) { return sunS(x, y, r, t); }
// قطاع راس الحمامة من الجنب: o.eye توهج العين، o.ear توهج الودن الجوانية، o.nose توهج المناخير، o.brain
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 160 C-170 60 -150 -80 -60 -130 C20 -170 120 -140 160 -60 C176 -30 182 -10 186 4 L300 30 L184 52 C170 110 120 150 60 170 Z", PGL, false, 3);
  g += shape("M186 4 L300 30 L184 52 Z", BEAK, false, 2.4) + E(196, 14, 22, 12, CERE, 2) + E(206, 14, 6, 3, INK, 0);
  // المخ
  g += shape("M-120 40 C-130 -40 -90 -100 -20 -110 C40 -114 70 -80 60 -40 C40 0 -20 40 -60 60 C-90 74 -116 70 -120 40 Z", o.brain ? "#f0b3ad" : "#e8c3bd", true, 2.4);
  // العين
  var eg = o.eye || 0, ag = o.ear || 0, ng = o.nose || 0;
  if (eg > 0) g += '<circle cx="110" cy="-20" r="' + f(90 + 6 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(eg) + '"/>';
  g += circle(110, -20, 52, "#f8f2e4", false, 2.6) + '<path d="M66 -48 A52 52 0 0 0 66 8" stroke="' + (eg > 0 ? ORANGE : "#c7826e") + '" stroke-width="' + (eg > 0 ? 8 : 5) + '" fill="none"/>' + E(150, -20, 10, 20, "#d6e4ea", 2) + circle(124, -20, 16, PEYE, false, 2) + circle(126, -20, 8, INK, false, 0);
  // الودن الجوانية (حلزونة) ورا العين
  if (ag > 0) g += '<circle cx="-30" cy="100" r="' + f(70 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(ag) + '"/>';
  g += '<path d="M-30 100 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a16 16 0 1 1 32 0 a22 22 0 1 1 -44 0" stroke="' + (ag > 0 ? ORANGE : "#a2876d") + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // عصب الشم
  if (ng > 0) g += '<circle cx="196" cy="14" r="' + f(56 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(ng) + '"/>' + '<path d="M196 14 C150 50 90 50 40 -40" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 40) + '"/>';
  return G(x, y, s, g);
}
// سحابة ريحة ملونة بتتحرك على مسار
function scentPlume(P, t, col, n) { var s = ""; for (var i = 0; i < (n || 5); i++) { var p = (t * 0.12 + i / (n || 5)) % 1, q = along(P, p); s += op(Math.sin(p * Math.PI) * 0.8, circle(q[0], q[1], 14 + p * 22, col, false, 0)); } return s; }
// جندي بسيط (سيلويت) من غير وش
function soldier(x, y, s, t, cheer) {
  var ph = t * 6 + x * 0.05, b = cheer ? Math.abs(Math.sin(ph)) * -10 : 0, UNI = "#7a7354", UNID = "#625c42", BOOT = "#3a2f24", g = "";
  // رجلين: بنطلون ولفافات وجزمة
  g += shape("M-22 -96 L-24 -40 L-26 -6 L-10 -6 L-8 -40 L-4 -96 Z", UNID, false, 2) + shape("M4 -96 L8 -40 L10 -6 L26 -6 L24 -40 L22 -96 Z", UNI, false, 2);
  g += R(-27, -40, 20, 30, "#8b8462", 1.6, 2) + R(8, -40, 20, 30, "#8b8462", 1.6, 2) + shape("M-28 -8 L-8 -8 L-6 4 L-38 4 C-38 -2 -34 -6 -28 -8 Z", BOOT, false, 1.8) + shape("M8 -8 L28 -8 C34 -6 38 -2 38 4 L6 4 Z", BOOT, false, 1.8);
  // الجسم والحزام
  g += shape("M-30 -176 C-36 -150 -34 -120 -28 -92 H28 C34 -120 36 -150 30 -176 C18 -184 -18 -184 -30 -176 Z", UNI, true, 2.2) + R(-30, -104, 60, 10, "#4a3a2a", 1.6, 2) + line(0, -176, 0, -104, UNID, 1.6);
  // دراعات
  if (cheer) { var w = Math.sin(ph) * 6; g += line(-26, -168, -48, -236 + w, UNI, 12) + line(26, -168, 48, -236 - w, UNI, 12) + circle(-48, -240 + w, 8, SKIN, false, 1.6) + circle(48, -240 - w, 8, SKIN, false, 1.6); }
  else g += line(-28, -168, -34, -108, UNI, 12) + line(28, -168, 34, -108, UNI, 12) + circle(-34, -104, 7, SKIN, false, 1.6) + circle(34, -104, 7, SKIN, false, 1.6);
  // راس وخوذة
  g += R(-6, -190, 12, 14, SKIN, 1.6) + circle(0, -204, 20, SKIN, false, 2) + shape("M-30 -208 C-28 -236 28 -236 30 -208 Z", "#6f6a4a", false, 2) + line(-34, -208, 34, -208, INK, 3);
  return G(x, y + b, s, g);
}
function wire(x0, x1, y) { var d = "M" + x0 + " " + y; for (var x = x0; x < x1; x += 30) d += " L" + (x + 15) + " " + (y - 14) + " L" + (x + 30) + " " + y; var s = '<path d="' + d + '" stroke="#5a4a3a" stroke-width="2.4" fill="none"/>'; for (var x2 = x0; x2 < x1; x2 += 120) s += R(x2 - 3, y - 40, 6, 50, WOODD, 1.6); return s; }
function sepiaBg(t, gy) { var s = paper() + '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SEPIA2 + '" opacity=".55"/>'; s += R(-600, gy, 1840, 900, "#b59a6c", 0) + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#hatch)" opacity=".7"/>' + line(-600, gy, 1240, gy, INK, 3); for (var i = 0; i < 4; i++) { var p = (t * 0.08 + i / 4) % 1; s += op(0.5 * Math.sin(p * Math.PI), circle(-40 + i * 200, gy - 40 - p * 200, 40 + p * 50, "#9a8b74", false, 0)); } return s; }
function distBar(x0, x1, y, k, txt, t) { var xe = lerp(x0, x1, ease(k)); return line(x0, y, xe, y, INK, 3) + line(x0, y - 14, x0, y + 14, INK, 3) + (k > 0.98 ? line(x1, y - 14, x1, y + 14, INK, 3) : "") + nb(txt, (x0 + x1) / 2, y + 50, (k - 0.6) / 0.4, 22); }
function medal(x, y, s) { return G(x, y, s, shape("M-16 -60 L-4 -10 L4 -10 L16 -60 Z", "#c4532c", false, 2) + shape("M-4 -60 L-4 -10 L4 -10 L4 -60 Z", "#46698a", false, 0) + star(0, 14, 28, "#d6a24a")); }

// ══════════════ المشاهد ══════════════
var GY = 820;
// 0: سلة في مكان بعيد، الحمامة بتطلع وبتطير، والعشة بعيد خالص، و«١٠٠٠ كم»
shot(0, camMove([320, 600, 1.0], [320, 590, 1.08]), function (u, d, t) {
  var s = skyBg(t, GY) + loft(560, GY - 40, 0.5, t) + basket(110, GY + 10, 1.1);
  var p = ease((u - 0.4) / 3.2), px = lerp(110, 470, p), py = lerp(GY - 70, 380, p) + Math.sin(p * 6) * 20;
  s += pigeon(px, py, 1.6, t, { fly: p > 0.02 && p < 0.999 });
  s += distBar(110, 560, GY + 110, (u - 1.0) / 1.4, "١٠٠٠ كم", t) + ring(560, GY - 80, 70, t, ease((u - 3.4) / 0.6));
  return s;
});
// 1: موبايل GPS عليه علامة ✗، والحمامة جنبه، وطريق مجهول
shot(1, camMove([320, 600, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + phoneG(220, 560, 1.3, t) + crossMark(220, 560, 1.5, (u - 0.8) / 0.4);
  s += pigeon(480, 760, 1.8, t, { bob: 1, look: Math.sin(t * 2) * 10 });
  s += '<path d="M380 360 C460 300 560 380 520 460" stroke="' + GREY + '" stroke-width="4" fill="none" stroke-dasharray="10 10" opacity="' + f(ease((u - 1.4) / 0.5)) + '"/>' + qMark(520, 470, (u - 1.6) / 0.4, t, 0.6);
  return s;
});
// 2: طب إزاي؟ الحمامة كبيرة وعلامة استفهام
shot(2, camMove([320, 640, 1.0], [320, 620, 1.15]), function (u, d, t) {
  return skyBg(t, 880) + pigeon(300, 760, 3.2, t, { bob: 1, look: Math.sin(t * 3) * 14 }) + qMark(470, 400, u / 0.3, t, 1.1);
});
// 3: الخريطة: عشش كتير، واحدة بس اللي بتنوّر (عشتها)
shot(3, camMove([320, 640, 1.0], [400, 760, 1.25]), function (u, d, t) {
  var s = mapTop(t, { lofts: 1, release: 0, homeRing: ease((u - 2.6) / 0.6) });
  [[200, 260], [560, 560], [100, 1000], [430, 420]].forEach(function (p, i) { s += crossMark(p[0], p[1], 0.45, (u - 1.2 - i * 0.2) / 0.3); });
  var p = ease((u - 0.2) / (d - 0.6)), q = along(ROUTE, p);
  s += birdTop(q[0], q[1], 0.9, angAt(ROUTE, p), t) + label(HX, HY - 30, 560, 700, "العِشّة", ORANGE, ease((u - 3.0) / 0.6), 32);
  return s;
});
// 4: اتجاه واحد: سهم من المكان الغريب للبيت
shot(4, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = mapTop(t, {}), p = ease((u - 0.3) / 2.6), q = along(ROUTE, p);
  s += dashPath(ROUTE, p, ORANGE, 7) + birdTop(q[0], q[1], 0.9, angAt(ROUTE, p), t);
  s += tag("المكان الغريب", RX + 30, RY - 70, (u - 0.2) / 0.4, ORANGE, 26) + tag("البيت", HX - 20, HY + 80, (u - 2.6) / 0.4, OLIVE, 28) + tag("اتجاه واحد", 470, 560, (u - 1.6) / 0.4, BLUE, 30);
  return s;
});
// 5: مكان غريب: الحمامة بتبص يمين وشمال، وسؤالين
shot(5, camMove([320, 640, 1.0], [320, 630, 1.08]), function (u, d, t) {
  var s = skyBg(t, 860) + treeS(560, 860, 1.4) + treeS(80, 870, 1.0) + basket(500, 880, 0.8);
  var dir = Math.sin(u * 1.6) > 0 ? 1 : -1;
  s += pigeon(300, 820, 2.6, t, { dir: dir, bob: 1 });
  s += bubble("أنا فين؟", 200, 440, (u - 1.2) / 0.4, 34) + bubble("البيت فين؟", 430, 560, (u - 3.0) / 0.4, 34);
  return s;
});
// 6: بتبص على الشمس
shot(6, camMove([320, 600, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var s = skyBg(t, 940) + sunS(490, 340, 60, t) + cloudS(140, 330, 0.8);
  var px = 240 + Math.sin(t * 0.8) * 20, py = 700 + Math.cos(t * 1.1) * 14;
  s += op(ease((u - 0.8) / 0.5), '<path d="M' + f(px + 80) + ' ' + f(py - 70) + ' L460 370" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '"/>');
  s += pigeon(px, py, 1.9, t, { fly: 1 }) + label(450, 400, 470, 520, "الشمس", ORANGE, ease((u - 1.2) / 0.6), 32);
  return s;
});
// 7: الشمس ماشية في قوس، وساعة جوه الحمامة
shot(7, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = skyBg(t, 640) + '<path d="M60 600 Q320 140 580 600" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="8 10"/>';
  var k = clamp(u / d), sx = lerp(60, 580, k), sy = 600 - 4 * 230 * k * (1 - k);
  s += sunS(sx, sy, 34, t);
  ["٦ص", "١٢ض", "٦م"].forEach(function (c, i) { s += T(c, 60 + i * 260, i === 1 ? 350 : 630, 22, GREY, 800); });
  s += pigeon(200, 880, 2.2, t, { bob: 1 });
  s += inset(470, 860, 110, clockC(0, 0, 80, (t * 0.5) % 1, t, ORANGE), (u - 1.4) / 0.5) + label(250, 800, 420, 720, "ساعة داخلية", BLUE, ease((u - 2.0) / 0.6), 28);
  return s;
});
// 8: العلماء غيّروا ميعاد النور في العشة: الساعة بتجري ست ساعات
shot(8, camMove([320, 620, 1.0], [330, 620, 1.05]), function (u, d, t) {
  var on = Math.floor(u * 1.5) % 2 === 0, s = on ? paper() : dark("#2e3440");
  s += R(-600, 900, 1840, 600, on ? "#e6d6b6" : "#3f4450", 0) + line(-600, 900, 1240, 900, INK, 3);
  s += loft(380, 780, 1.6, t, { glow: on ? 0.6 : 0, birds: 1 }) + lamp(380, 380, t, on, 1.2);
  s += person(110, 840, 2.2, POSE.STAND, { who: "fikri", coat: 1, eyes: 1 });
  s += clockC(520, 300, 64, (u * 0.6) % 1, t, ORANGE) + nb("+٦ ساعات", 520, 410, (u - 2.0) / 0.4, 24);
  return s;
});
// 9: طار غلط ٩٠ درجة
shot(9, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), C = [200, 520];
  s += G(C[0], C[1], 1, circle(0, 0, 16, "#f8f2e4", false, 2.4));
  s += op(0.7, '<path d="M200 520 L' + HX + ' ' + HY + '" stroke="' + OLIVE + '" stroke-width="7" stroke-dasharray="14 10"/>') + tag("البيت", HX - 10, HY + 70, 1, OLIVE, 26);
  var p = ease((u - 0.2) / 1.4), W = [[200, 520], [lerp(200, 560, p), lerp(520, 300, p)]];
  s += dashPath([[200, 520], [560, 300]], p, ORANGE, 7) + birdTop(W[1][0], W[1][1], 0.9, Math.atan2(-220, 360) * 180 / Math.PI, t);
  s += op(ease((u - 1.0) / 0.4), '<path d="M290 570 A100 100 0 0 0 290 470" stroke="' + INK + '" stroke-width="3" fill="none"/>') + nb("٩٠°", 340, 520, (u - 1.1) / 0.4, 24);
  return s;
});
// 10: الدنيا غيّمت والشمس استخبت
shot(10, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.4), s = skyBg(t, 920, { grey: k > 0.5 }) + sunS(330, 360, 56, t);
  s += cloudS(lerp(-120, 280, k), 370, 1.6, "#e7e5e0") + cloudS(lerp(780, 400, k), 400, 1.4, "#dcdad4") + cloudS(lerp(-200, 120, k), 470, 1.1, "#e2e0da");
  s += pigeon(320 + Math.sin(t) * 30, 720, 1.9, t, { fly: 1 }) + qMark(500, 620, (u - 1.6) / 0.4, t, 0.6);
  return s;
});
// 11: البوصلة التانية: المجال المغناطيسي للأرض
shot(11, camMove([320, 620, 1.1], [320, 620, 1.0]), function (u, d, t) {
  var s = dark("#2b3140"), C = [320, 640], R0 = 130;
  for (var i = 0; i < 4; i++) { var w = 170 + i * 50, P = []; for (var j = 0; j <= 30; j++) { var a = -Math.PI / 2 + j / 30 * Math.PI; P.push([C[0] + Math.cos(a) * w, C[1] + Math.sin(a) * (R0 + 20 + i * 40)]); } s += '<path d="' + poly(P) + '" stroke="#8fb6cc" stroke-width="2.4" fill="none" opacity=".8"/>' + '<path d="' + poly(P.map(function (q) { return [2 * C[0] - q[0], q[1]]; })) + '" stroke="#8fb6cc" stroke-width="2.4" fill="none" opacity=".8"/>'; s += flow(P, t + i, 3, "#cfe6f2", 0.25, 4); }
  s += globe(C[0], C[1], R0, t) + T("N", C[0], C[1] - R0 - 34, 30, "#f4efe0", 900) + T("S", C[0], C[1] + R0 + 56, 30, "#f4efe0", 900);
  s += birdTop(C[0] + Math.cos(t * 0.8) * 230, C[1] + Math.sin(t * 0.8) * 230, 0.7, t * 0.8 * 180 / Math.PI + 90, t, PGL);
  s += tag("المجال المغناطيسي", 320, 300, (u - 1.2) / 0.4, BLUE, 30);
  return s;
});
// 12: كيتون ربط مغناطيس على ضهر الحمامة
shot(12, camMove([320, 640, 1.0], [360, 660, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 600, "#e6d6b6", 0) + line(-600, 900, 1240, 900, INK, 3) + R(200, 760, 400, 26, WOOD, 2.4, 4) + R(230, 786, 16, 114, WOOD, 2) + R(554, 786, 16, 114, WOOD, 2);
  s += person(120, 840, 2.4, POSE.STAND, { who: "fikri", coat: 1, eyes: 1 });
  s += pigeon(400, 710, 2.0, t, { bob: 1, magnet: u > 1.2 });
  s += magnetBar(lerp(560, 390, ease((u - 0.3) / 0.9)), lerp(400, 650, ease((u - 0.3) / 0.9)), 0.5 * (u < 1.2 ? 1 : 0));
  s += label(392, 660, 520, 500, "مغناطيس", ORANGE, ease((u - 1.4) / 0.6), 30) + tag("ويليام كيتون", 200, 320, (u - 0.4) / 0.4, OLIVE, 28);
  return s;
});
// 13: مشمس: رجعوا عادي ✓ / مغيّم: اتلخبطوا ✗
shot(13, camMove([320, 640, 1.0], [320, 640, 1.03]), function (u, d, t) {
  var s = paper();
  var top = clipD("M40 260 H600 V600 H40 Z", '<rect x="40" y="260" width="560" height="340" fill="' + SKY + '"/>' + sunS(110, 330, 34, t) + loftTop(530, 520, 0.9) + dashPath([[100, 520], [500, 520]], ease((u - 0.2) / 1.2), OLIVE, 6) + birdTop(lerp(100, 480, ease((u - 0.2) / 1.2)), 520, 0.7, 0, t));
  var bot = clipD("M40 650 H600 V990 H40 Z", '<rect x="40" y="650" width="560" height="340" fill="#cfd2d4"/>' + cloudS(120, 720, 0.8, "#e2e0da") + cloudS(260, 700, 0.6, "#e2e0da") + loftTop(530, 910, 0.9));
  var P = []; for (var i = 0; i <= 30; i++) { var k = i / 30; P.push([100 + k * 360, 910 + Math.sin(k * 14) * 50 * k]); }
  var p2 = ease((u - 1.6) / 1.4), q = along(P, p2);
  bot += dashPath(P, p2, ORANGE, 5) + birdTop(q[0], q[1], 0.7, angAt(P, p2), t) + G(q[0], q[1] - 34, 0.25, magnetBar(0, 0, 1));
  s += card(40, 260, 560, 340, "#f8f2e4") + top + R(40, 260, 560, 340, "none", 2.6, 14) + card(40, 650, 560, 340, "#f8f2e4") + clipD("M40 650 H600 V990 H40 Z", bot) + R(40, 650, 560, 340, "none", 2.6, 14);
  s += tag("مشمس", 140, 280, (u - 0.1) / 0.3, ORANGE, 24) + check(540, 330, (u - 1.3) / 0.4) + tag("مغيّم", 140, 670, (u - 1.5) / 0.3, BLUE, 24) + crossMark(540, 730, 0.8, (u - 2.8) / 0.4);
  return s;
});
// 14: بيحس بالمغناطيس فين؟ في عينه ولا في ودنه من جوه
shot(14, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var a = clamp((u - 1.6) / 0.4) - clamp((u - 3.4) / 0.4), b = clamp((u - 3.6) / 0.4);
  var s = paper() + headSec(260, 640, 1.2, t, { eye: a, ear: b });
  s += label(392, 616, 470, 400, "العين", ORANGE, ease((u - 1.8) / 0.6), 30) + label(224, 760, 140, 940, "الودن الجوانية", ORANGE, ease((u - 3.8) / 0.6), 30);
  s += qMark(540, 860, (u - 0.4) / 0.4, t, 0.6);
  return s;
});
// 15: البوصلة بتقول الشمال، بس مش بتقول إنت فين
shot(15, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var ang = (1 - ease(u / 1.4)) * 540 + Math.sin(t * 3) * 4, s = paper() + compassS(320, 520, 150, ang);
  s += label(320, 400, 470, 330, "الشمال", ORANGE, ease((u - 1.2) / 0.6), 30);
  s += pbub(200, 860, (u - 1.6) / 0.4, shape("M0 40 C-30 0 -36 -12 -36 -26 A36 36 0 0 1 36 -26 C36 -12 30 0 0 40 Z", "#f8f2e4", false, 2.6) + T("؟", 0, -12, 40, ORANGE, 900)) + tag("إنت فين؟", 400, 860, (u - 1.8) / 0.4, BLUE, 30);
  return s;
});
// 16: دور مناخيره
shot(16, camMove([320, 640, 1.0], [400, 560, 1.4]), function (u, d, t) {
  var s = skyBg(t, 900) + pigeon(260, 760, 4.4, t, { sniff: u > 0.3 });
  s += ring(452, 552, 30, t, ease((u - 0.4) / 0.4)) + label(452, 552, 520, 420, "المناخير", BLUE, ease((u - 0.6) / 0.5), 26);
  return s;
});
// 17: بيحفظ ريحة الهوا اللي جاي من كل ناحية
shot(17, camMove([320, 620, 1.0], [360, 660, 1.08]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), k = ease((u - 0.3) / 0.8);
  s += op(k, scentPlume([[560, 160], [560, 500], [HX, HY]], t, "#6fa3c7", 6) + scentPlume([[0, 900], [250, 900], [HX, HY]], t + 3, "#7fae5a", 6) + scentPlume([[30, 150], [250, 500], [HX, HY]], t + 6, "#b49a86", 6));
  s += tag("بحر", 510, 300, (u - 0.6) / 0.3, BLUE, 26) + tag("غابة", 140, 790, (u - 1.0) / 0.3, OLIVE, 26) + tag("مصنع", 150, 250, (u - 1.4) / 0.3, ORANGE, 26);
  s += ring(HX, HY, 52, t, ease((u - 2.0) / 0.5)) + birdTop(HX - 70, HY - 60, 0.8, -30 + Math.sin(t) * 20, t);
  return s;
});
// 18: تجارب إيطاليا: المناخير مقفولة، الحمامة تاهت
shot(18, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = mapTop(t, { release: 0 }), a = u * 1.3, cx = 220 + Math.sin(u * 0.7) * 40, cy = 450;
  for (var i = 0; i < 24; i++) { var b = a - i * 0.12; s += op(1 - i / 24, circle(cx + Math.cos(b) * 110, cy + Math.sin(b * 1.3) * 80, 3, ORANGE, false, 0)); }
  s += birdTop(cx + Math.cos(a) * 110, cy + Math.sin(a * 1.3) * 80, 0.9, Math.atan2(Math.cos(a * 1.3) * 1.3 * 80, -Math.sin(a) * 110) * 180 / Math.PI, t);
  s += inset(470, 330, 100, G(-30, 20, 1.3, pigeon(0, 0, 1.6, t, { plug: 1 })), (u - 0.6) / 0.5) + tag("إيطاليا", 200, 300, (u - 0.2) / 0.4, OLIVE, 28) + tag("تاه", 260, 620, (u - 2.6) / 0.4, ORANGE, 32);
  return s;
});
// 19: قرب البيت بيشغّل ذاكرته: طرق، أنهار، مباني
shot(19, camMove([320, 620, 1.0], [470, 860, 1.5]), function (u, d, t) {
  var s = mapTop(t, { release: 0, hlRoad: u > 1.4, hlRiver: u > 2.2, hlBld: u > 3.0, homeRing: 1 });
  s += tag("طرق", 380, 740, (u - 1.4) / 0.3, ORANGE, 22) + tag("نهر", 320, 960, (u - 2.2) / 0.3, BLUE, 22) + tag("مباني", 620, 760, (u - 3.0) / 0.3, OLIVE, 22);
  var p = ease(u / d), q = along([[300, 640], [400, 790], [HX, HY]], p);
  s += birdTop(q[0], q[1], 0.7, angAt([[300, 640], [400, 790], [HX, HY]], p), t);
  return s;
});
// 20: أكسفورد: ماشي فوق الطريق السريع وبيلف عند الدوار
shot(20, camMove([300, 580, 1.15], [340, 720, 1.25]), function (u, d, t) {
  var s = mapTop(t, { release: 0, hlRoad: 1 }), P = HW.slice(1, 3).concat([[RB[0] - 40, RB[1] - 10], [RB[0] - 30, RB[1] + 30], [RB[0] + 10, RB[1] + 40], [RB[0] + 40, RB[1] + 10], [400, 790], [500, 850]]);
  var p = ease((u - 0.2) / (d - 0.4)), q = along(P, p);
  s += dashPath(P, p, ORANGE, 5) + birdTop(q[0], q[1], 0.8, angAt(P, p), t);
  s += tag("أكسفورد", 200, 330, (u - 0.2) / 0.4, OLIVE, 28) + label(RB[0] + 40, RB[1], 470, 600, "دوار", BLUE, ease((u - 2.6) / 0.6), 26);
  return s;
});
// 21: تمانين كيلو في الساعة، وقرب ألف كيلو في يوم
shot(21, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="1500" fill="' + SKY + '" opacity=".55"/>';
  for (var i = 0; i < 4; i++) s += cloudS(wrap(700 - t * 160 - i * 240, -150, 800), 330 + (i % 2) * 90, 0.7);
  s += R(-600, 880, 1840, 600, LAND, 0) + line(-600, 880, 1240, 880, INK, 3);
  for (var j = 0; j < 10; j++) s += treeS(wrap(800 - t * 400 - j * 110, -100, 800), 890, 0.8);
  for (var k = 0; k < 6; k++) s += line(160 - k * 10, 560 + k * 22, 60 - k * 30, 560 + k * 22, GREY, 3);
  s += pigeon(300, 600, 2.0, t, { fly: 1, flap: 22 }) + nb("٨٠ كم/س", 470, 470, (u - 0.6) / 0.4, 24);
  var k2 = ease((u - 2.4) / 2.2); s += R(80, 960, 480, 30, "#f8f2e4", 2.4, 15) + (k2 > 0.02 ? R(80, 960, 480 * k2, 30, OLIVE, 2.4, 15) : "") + nb("١٠٠٠ كم", 320, 1040, (u - 3.6) / 0.4, 22) + op(ease((u - 2.4) / 0.4), sunS(lerp(90, 550, k2), 930, 16, t));
  return s;
});
// 22: الحرب العالمية الأولى: شير آمي اتضربت بالنار وهي طايرة
shot(22, camMove([320, 620, 1.0], [320, 610, 1.06]), function (u, d, t) {
  var s = sepiaBg(t, 860) + wire(-40, 680, 900) + soldier(80, 1000, 1.0, t) + soldier(560, 990, 0.95, t + 1);
  var hit = 2.4, px = 260 + u * 18, py = 560 + (u > hit ? Math.sin(t * 20) * 4 : 0);
  s += pigeon(px, py, 1.8, t, { fly: 1, tube: 1 });
  var bp = clamp((u - (hit - 0.4)) / 0.4); if (bp > 0 && bp < 1) s += line(lerp(-60, px, bp), lerp(860, py, bp), lerp(-20, px, bp), lerp(830, py, bp), ORANGE, 4);
  if (u > hit && u < hit + 0.6) s += star(px + 10, py, 40 * (1 - (u - hit) / 0.6), "#f2c14e");
  s += tag("شير آمي ١٩١٨", 320, 320, (u - 0.5) / 0.4, ORANGE, 28);
  return s;
});
// 23: فقدت عينها ورجلها، وكمّلت لحد ما الرسالة وصلت
shot(23, camMove([320, 620, 1.0], [360, 600, 1.12]), function (u, d, t) {
  var s = sepiaBg(t, 880) + G(560, 880, 1, R(-6, -240, 8, 240, WOODD, 1.6) + shape("M2 -240 L80 -220 L2 -196 Z", "#46698a", false, 2)) + G(520, 880, 1, shape("M-80 0 L0 -100 L80 0 Z", "#9a8a5a", true, 2.4));
  var px = lerp(120, 380, ease(u / d)), py = 580 + Math.sin(t * 2) * 16;
  s += pigeon(px, py, 2.2, t, { fly: 1, flap: 10, blind: 1, oneLeg: 1, tube: 1, rot: 6 });
  s += label(px + 108, py - 98, px + 200, 360, "عينها", ORANGE, ease((u - 0.4) / 0.5), 26) + label(px - 10, py + 48, px - 40, 820, "رجلها", ORANGE, ease((u - 1.0) / 0.5), 26) + label(px - 40, py + 44, px + 140, 800, "الرسالة", BLUE, ease((u - 2.2) / 0.5), 26);
  return s;
});
// 24: الرسالة أنقذت ١٩٤ عسكري
shot(24, camMove([320, 640, 1.06], [320, 620, 1.0]), function (u, d, t) {
  var s = sepiaBg(t, 900);
  for (var i = 0; i < 6; i++) s += soldier(70 + i * 100, 960 - (i % 2) * 40, 0.8, t, u > 1.4);
  s += pigeon(320, 640, 1.6, t, { blind: 1, oneLeg: 1, tube: 1, bob: 1 }) + medal(420, 600, 1.0 * pop((u - 2.4) / 0.4));
  s += nb(ar(counter(u, 0.4, 2.0, 0, 194)) + " عسكري", 320, 360, (u - 0.3) / 0.4, 30);
  return s;
});
// 25: مشهد المتابعة: لايك وبعدين متابعة
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  s += op(pop((u - 0.5) / 0.4), pigeon(360, 1000, 1.0, t, { fly: 1 }));
  return s;
});
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
