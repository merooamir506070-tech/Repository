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
// ══ ديل الحصان: البنت من الجنب sideG() ومن قدام frontG()، قطاع البصيلات fol()، الزرعة plant()، التوك ══
PJ = "#8fae97"; PJD = "#6f917a"; MAUVE = "#c8553d";
var HR = "#5a3322", HRL = "#a56a42", HRD = "#38200f", TOP = "#8fae97", TOPD = "#6f917a", TIE = "#c8553d", SKS = "#dc9f7b", REDG = "#d8483c";
var OUTL = [[165, -130], [130, -186], [60, -226], [-50, -242], [-140, -205], [-192, -110], [-196, -10], [-165, 90], [-115, 165]];
var OP = null; function outl(q) { if (!OP) OP = crv(OUTL, 80); return OP[Math.round(clamp(q) * 80)]; }
function hairline(o) {
  var r = o.rec || 0, st = lerp(0.12, 0.34, r), a = outl(st), T0 = [-120, -200], P = [a, [116, -148], [98, -104], [58, -84], [36, -26], [10, -4], [-34, -34], [-62, 24], [-60, 84], [-115, 165]];
  return P.map(function (p, i) { return i > 0 && i < 6 ? lp(p, T0, r * [0, 0.4, 0.42, 0.38, 0.22, 0.08][i]) : p; });
}
function strandD(p, T, m) { var cx = (p[0] + T[0]) / 2 * m, cy = (p[1] + T[1]) / 2 * m - 8; return "M" + f(p[0]) + " " + f(p[1]) + " Q" + f(cx) + " " + f(cy) + " " + f(T[0]) + " " + f(T[1]) + " "; }
function scrunch(x, y, s, col, rot, glow) { var g = glow ? '<circle r="95" fill="url(#glowO)" opacity="' + f(glow) + '"/>' : ""; for (var i = 0; i < 5; i++) g += E((i - 2) * 15, (i % 2 ? 4 : -4), 13, 34, col || TIE, 2.6) ; return G(x, y, s, g + P_("M-30 -14 v26 M-15 -10 v24 M0 -14 v26 M15 -10 v24 M30 -14 v26", "#f0a08c", 2.4), rot); }
// ديل الشعر: من نقطة الربط T لنقطة النهاية
function tail(P, w0, w1, t) { var n = 26, C = crv(P, n), L_ = [], R_ = [], hl = "", dk = ""; C.forEach(function (p, i) { var q = i / n, a = C[Math.min(n, i + 1)], b = C[Math.max(0, i - 1)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, w = lerp(w0, w1, Math.sin(Math.min(1, q * 1.25) * 1.57)) * (q > 0.75 ? 1 - (q - 0.75) * 2.6 : 1); p.nx = -dy / l * w; p.ny = dx / l * w; L_.push([p[0] + p.nx, p[1] + p.ny]); R_.unshift([p[0] - p.nx, p[1] - p.ny]); });
  for (var j = -4; j <= 4; j++) { var d = poly(C.slice(0, j % 2 ? n - 1 : n - 3).map(function (p) { return [p[0] + p.nx * j / 5, p[1] + p.ny * j / 5]; })); if (j % 2) hl += d + " "; else dk += d + " "; }
  return shape(smooth(L_) + " L" + smooth(R_).slice(1) + " Z", HR, false, 3.4) + P_(dk, HRD, 2.6) + P_(hl, HRL, 2.2, ' opacity=".8"'); }
// راس البنت من الجنب، وشها لليمين.
// o: rec تراجع خط الشعر، red احمرار الحافة، loose ربطة واسعة، down شعر مفرود، fringe صف خفيف، bumps حبوب، tug قوة الشد، eye (0 مقفولة)، mouth smile|flat|sad، tie لون، glow، grow شعر بيرجع
function sideG(x, y, s, t, o) {
  o = o || {}; var g = "", lo = o.loose || 0, dn = o.down || 0, sw = 9 * Math.sin(t * 1.6), T0 = [lerp(-152, -196, lo), lerp(-206, 60, lo)], tg = (o.tug || 0) * (0.6 + 0.4 * Math.sin(t * 9)), H = hairline(o), i;
  T0 = [T0[0] - 7 * tg, T0[1] - 5 * tg];
  // الشعر ورا الرقبة
  if (dn > 0) g += op(dn * 3, shape("M-60 -236 C-250 -240 -250 0 -232 200 C-226 360 " + f(-262 + sw) + " 460 " + f(-236 + sw) + " 560 C-160 600 -60 590 " + f(-20 + sw * 0.6) + " 540 C-30 400 -20 260 -50 60 Z", HR, false, 3.4) + P_([0, 1, 2, 3, 4, 5, 6].map(function (i) { return "M" + (-205 + i * 26) + " " + (-60 + i * 12) + " C" + (-215 + i * 26) + " 160 " + f(-225 + i * 28 + sw * 0.5) + " 340 " + f(-222 + i * 28 + sw) + " 545"; }).join(" "), HRL, 2.4, ' opacity=".75"'));
  else if (lo < 0.5) g += tail([T0, [T0[0] - 70, T0[1] - 58], [T0[0] - 150, T0[1] + 10], [T0[0] - 172 + sw * 0.5, T0[1] + 190], [T0[0] - 150 + sw, T0[1] + 400], [T0[0] - 172 + sw * 1.8, T0[1] + 520]], 20, 62, t);
  // الهدوم والرقبة
  g += shape("M-262 640 C-262 470 -220 380 -112 344 L66 344 C150 384 190 480 194 640 L194 1200 L-262 1200 Z", TOP, true, 3.4) + P_("M-150 470 C-130 560 -140 640 -140 900", TOPD, 4);
  g += shape("M-120 90 C-112 200 -118 290 -132 356 C-70 400 30 402 76 350 C56 300 52 250 60 186 L60 110 Z", "#e7b592", true, 3.2) + shape("M-138 336 C-70 386 30 388 82 332 L92 366 C36 424 -80 424 -150 370 Z", TOPD, false, 3);
  // الوش والراس
  var face_ = "M165 -130 C182 -108 186 -86 184 -62 C180 -44 178 -40 184 -26 L222 30 C226 42 212 50 194 50 C190 58 192 62 202 72 C208 82 200 90 188 92 C200 98 206 108 196 118 C184 124 182 130 188 146 C194 178 170 206 130 206 C84 206 40 190 4 140 L-115 165 C-190 110 -214 -20 -192 -110 C-170 -190 -110 -240 -50 -242 C30 -246 130 -226 165 -130 Z";
  g += shape(face_, SKINB, false, 3.4) + '<path d="M130 206 C84 206 40 190 4 140 L-20 100 C40 170 90 186 150 176 Z" fill="' + SKS + '" opacity=".4"/><ellipse cx="118" cy="66" rx="36" ry="26" fill="#ee8f7c" opacity=".32"/>';
  if (o.red) g += clipD(face_, P_(smooth(H.slice(0, 6)), REDG, 84, ' opacity="' + f(0.2 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"') + P_(smooth(H.slice(0, 6)), REDG, 42, ' opacity="' + f(0.42 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"'));
  // العين والحاجب والبق
  var ey = o.eye == null ? ((t % 3.6) < 0.13 ? 0 : 1) : o.eye;
  if (ey > 0.4) g += shape("M112 -20 C126 -46 156 -46 168 -24 C156 -6 128 -4 112 -20 Z", "#fff", false, 2.8) + circle(150, -25, 11, "#5a3a22", false, 1.6) + circle(154, -29, 3.4, "#fff", false, 0) + P_("M108 -20 C124 -50 158 -48 172 -26 M172 -28 l12 -10 M166 -36 l9 -12", INK, 4.6);
  else g += P_("M110 -22 C126 -6 154 -6 170 -20 M150 -10 l5 10 M164 -14 l9 8 M134 -9 l1 10", INK, 4.6);
  var bd = o.mouth === "sad" ? 1 : 0; g += P_("M104 " + f(-66 + 4 * bd) + " C124 " + f(-88 + 2 * bd) + " 152 " + f(-84 - 6 * bd) + " 174 " + f(-68 - 14 * bd), HRD, 9) + P_("M200 42 q-10 -10 -18 0", INK, 2.4);
  g += shape("M196 68 C208 76 206 88 188 92 C204 96 206 112 192 118 C178 112 168 102 " + (o.mouth === "sad" ? "158 104 C166 88" : o.mouth === "smile" ? "152 82 C166 86" : "160 93 C168 84") + " 180 74 196 68 Z", LIPS, false, 2.2) + P_("M190 92 C176 92 166 " + (o.mouth === "sad" ? "98 156 106" : o.mouth === "smile" ? "90 148 78" : "92 158 93"), "#8f3a42", 2.8);
  // كتلة الشعر
  var st = lerp(0.12, 0.34, o.rec || 0), O = []; for (i = 24; i >= 0; i--) O.push(outl(lerp(st, 1, i / 24))); if (lo || dn) O = O.map(function (p, j) { var k = 1 + 0.05 * Math.max(lo, dn) * Math.sin(j / 24 * 3.14); return [p[0] * k, p[1] * k]; });
  var hd = smooth(H) + " L" + poly(O).slice(1) + " Z", HC = crv(H, 44), a = "", b = "", q;
  for (i = 0; i <= 44; i++) { q = dn ? strandD(HC[i], [-205 + 3 * i, 230], 1.35) : strandD(HC[i], T0, lerp(1.22, 1.3, lo)); if (i % 2) a += q; else b += q; }
  if (dn || lo) { a = b = ""; for (i = 1; i < 15; i++) { var N = []; for (var m = 0; m <= 16; m++) { var uu = m / 16, A = outl(lerp(st, 1, uu)), B = HC[Math.round(uu * 44)], z = lp(A, B, i / 15); if (!dn) z = lp(z, T0, Math.pow(uu, 2.2)); N.push(z); } q = smooth(N) + " "; if (i % 2) a += q; else b += q; } }
  g += shape(hd, HR, false, 3.4) + clipD(hd, P_(b, HRD, 3) + P_(a, HRL, 2.6, ' opacity=".85"') + (dn ? "" : '<ellipse cx="0" cy="-196" rx="80" ry="18" fill="#d9a06c" opacity=".28" transform="rotate(-4)"/>'));
  // شعيرات الحافة
  var ed = ""; for (i = 0; i < 26; i++) { q = HC[i]; var dx = T0[0] - q[0], dy = T0[1] - q[1], l = Math.hypot(dx, dy); if (dn) { dx = -40; dy = 50; l = 64; } ed += "M" + f(q[0] - dx / l * (4 + 7 * hash(i))) + " " + f(q[1] - dy / l * (4 + 7 * hash(i))) + " l" + f(dx / l * 20) + " " + f(dy / l * 20) + " "; } g += P_(ed, HR, 3.4);
  // المنطقة القديمة: صف خفيف / شعر بيرجع / حبوب
  var H0 = crv(hairline({ rec: 0 }), 44);
  if (o.fringe) { ed = ""; for (i = 0; i < 24; i++) { q = H0[i]; ed += "M" + f(q[0]) + " " + f(q[1]) + " q" + f(-9 + 3 * Math.sin(t * 2 + i)) + " -9 " + f(-26 - 6 * hash(i)) + " " + f(-5 + 8 * hash(i + 4)) + " "; } g += op(o.fringe, P_(ed, HR, 2.8)); }
  if (o.grow) { ed = ""; for (i = 0; i < 26; i++) for (var j = 0; j < 4; j++) { q = lp(H0[i], HC[i], j / 4 + 0.1 * hash(i + j)); ed += "M" + f(q[0]) + " " + f(q[1]) + " l" + f((T0[0] - q[0]) * 0.17 * o.grow) + " " + f(((T0[1] - q[1]) * 0.17 - 6) * o.grow) + " "; } g += P_(ed, HRL, 3.4) + P_(ed, HR, 2); }
  if (o.bumps) [2, 5, 8, 11, 14, 17].forEach(function (i, j) { q = H0[i]; g += pim(q[0] + 12, q[1] + 9, 0.5 * pop((o.bumps * 7 - j) * 0.4), t + j, { w: j % 2 }); });
  // الودن والحلق
  g += shape("M-34 -30 C-10 -52 20 -34 14 0 C10 26 -4 44 -20 42 C-36 40 -46 -14 -34 -30 Z", SKINB, false, 3) + P_("M-24 -18 C-6 -32 6 -18 0 0 C-4 10 -14 12 -14 22", INK, 2.2) + circle(-18, 54, 8, "#e2b23c", false, 2);
  if (!dn) {
    if (lo >= 0.5) g += tail([T0, [T0[0] - 40, T0[1] + 60], [T0[0] - 44 + sw * 0.4, T0[1] + 200], [T0[0] - 26 + sw, T0[1] + 340], [T0[0] - 50 + sw * 1.6, T0[1] + 440]], 26, 58, t);
    g += o.thin ? G(T0[0], T0[1], 1, E(0, 0, 9, 30, "#33373d", 3), lerp(-50, 60, lo)) : scrunch(T0[0], T0[1], lerp(0.86, 1.05, lo), o.tie, lerp(-52, 14, lo) + 90 * 0, o.glow);
  }
  if (o.tug) [3, 9, 15].forEach(function (i, j) { var p = lp(HC[i], T0, 0.22 + 0.12 * ((t * 1.6 + j / 3) % 1)), e = lp(HC[i], T0, 0.52 + 0.12 * ((t * 1.6 + j / 3) % 1)); g += op(o.tug, arrow(p[0], p[1] - 6, e[0], e[1] - 10, ORANGE, 9, 1)); });
  return G(x, y, s, g + (o.ex || ""));
}
function SP(x, y, s, px, py) { return [x + px * s, y + py * s]; }
// شعر بيقع من حافة الجبهة
function fallH(x, y, w, h, n, t, k) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * (0.28 + 0.15 * hash(i)) + hash(i + 20)) % 1, a = hash(i + 7) * 60 - 30 + 24 * Math.sin(t * 2 + i); s += op(k * Math.sin(p * 3.14) * 1.6, G(x + (hash(i + 3) - 0.5) * w + 18 * Math.sin(t * 1.7 + i), y + p * h, 1, P_("M0 -44 C22 -20 -16 14 8 46", INK, 6.5) + P_("M0 -44 C22 -20 -16 14 8 46", HR, 3.8) + circle(0, -46, 5, "#f4e2b0", false, 1.6), a)); } return s; }
// البنت من قدام. o: rec, red, down, mouth, gx, gy, brow, tug, lid, fringe, tone (لون شعر تاني), top
function frontG(x, y, s, t, o) {
  o = o || {}; var g = "", r = o.rec || 0, l = o.lid || 0, br = o.brow || 0, sw = 8 * Math.sin(t * 1.6), C0 = [0, -290 - 8 * (o.tug || 0) * (0.5 + 0.5 * Math.sin(t * 9))], i;
  if (o.down) g += shape("M0 -276 C-230 -276 -236 -60 -226 120 C-222 300 " + f(-250 + sw) + " 400 " + f(-226 + sw) + " 500 C-120 540 120 540 " + f(226 + sw) + " 500 C" + f(250 + sw) + " 400 222 300 226 120 C236 -60 230 -276 0 -276 Z", HR, true, 3.4) + P_([-1, 1].map(function (d) { return [0, 1, 2].map(function (j) { return "M" + d * (196 - j * 14) + " -40 C" + d * (214 - j * 14) + " 120 " + f(d * (200 - j * 16) + sw * 0.5) + " 300 " + f(d * (214 - j * 22) + sw) + " 490"; }).join(" "); }).join(" "), HRL, 3);
  else if (!o.bun) g += tail([[10, -286], [90, -372], [206, -330], [262 + sw * 0.4, -160], [252 + sw, 60], [276 + sw * 1.6, 230]], 24, 60, t);
  g += shape("M-250 560 C-245 420 -170 366 -74 346 L74 346 C170 366 245 420 250 560 L250 1100 L-250 1100 Z", o.top || TOP, true, 3.4) + shape("M-52 215 L-56 350 C-34 402 34 402 56 350 L52 215 Z", "#e7b592", true, 3) + shape("M-72 334 C-40 392 40 392 72 334 L88 364 C46 432 -46 432 -88 364 Z", o.topD || TOPD, false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M164 -14 C190 -36 206 -14 200 20 C195 54 180 72 164 62 Z", SKINB, false, 3) + P_("M176 -2 C190 -4 190 24 178 38", INK, 2.2) + circle(184, 70, 7, "#e2b23c", false, 2) + '</g>'; });
  var sk = "M-172 -40 C-178 40 -168 120 -124 188 C-86 240 -40 268 0 268 C40 268 86 240 124 188 C168 120 178 40 172 -40 C184 -180 130 -268 0 -270 C-130 -268 -184 -180 -172 -40 Z";
  g += shape(sk, SKINB, false, 3.4) + '<path d="M168 -70 C178 40 168 120 124 188 C86 240 40 268 0 268 C64 244 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/><ellipse cx="-96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/><ellipse cx="96" cy="100" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/>';
  function HL(rr) { var P = []; for (var i = 0; i <= 36; i++) { var a = i / 18 - 1, p = [176 * a, -172 + 26 * Math.pow(Math.abs(Math.sin(a * 2.6)), 3) + 130 * Math.pow(Math.abs(a), 5)]; P.push(lp(p, [0, -272], rr * 0.56 * (1 - Math.pow(Math.abs(a), 10)) * (0.8 + 0.3 * Math.pow(Math.sin(Math.abs(a) * 2.2), 2)))); } return P; }
  var H = HL(r), H0 = HL(0), hd = smooth(H) + " C184 -190 130 -272 0 -274 C-130 -272 -184 -190 " + f(H[0][0]) + " " + f(H[0][1]) + " Z", a = "", b = "";
  if (o.red) g += clipD(sk, P_(smooth(H), REDG, 96, ' opacity="' + f(0.2 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"') + P_(smooth(H), REDG, 46, ' opacity="' + f(0.42 * o.red * (0.8 + 0.2 * Math.sin(t * 6))) + '"'));
  for (i = 0; i <= 36; i++) { var p = H[i], q = o.down ? "M" + f(p[0] * 0.25) + " -272 Q" + f(p[0] * 0.95) + " " + f(lerp(-268, p[1], 0.35)) + " " + f(p[0]) + " " + f(p[1]) + " " : "M" + f(p[0]) + " " + f(p[1]) + " Q" + f(p[0] * 0.82) + " " + f(lerp(p[1], -290, 0.62)) + " " + f(C0[0]) + " " + f(C0[1]) + " "; if (i % 2) a += q; else b += q; }
  g += shape(hd, HR, false, 3.4) + clipD(hd, P_(b, HRD, 3) + P_(a, HRL, 2.8, ' opacity=".85"'));
  var ed = ""; for (i = 1; i < 36; i++) { p = H[i]; ed += "M" + f(p[0]) + " " + f(p[1] + 4 + 6 * hash(i)) + " L" + f(p[0] * 0.94) + " " + f(p[1] - 14) + " "; } g += P_(ed, HR, 3.4);
  if (o.fringe) { ed = ""; for (i = 2; i < 35; i++) ed += "M" + f(H0[i][0]) + " " + f(H0[i][1]) + " q4 -12 " + f(6 * Math.sin(i * 2)) + " -24 "; g += op(o.fringe, P_(ed, HR, 2.6)); }
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-48 + 2 * br) + " C" + d * 98 + " " + f(-76 + 6 * br) + " " + d * 62 + " " + f(-74 + 4 * br) + " " + d * 40 + " " + f(-60 - 14 * br), HRD, 9); });
  if (o.eyesOff) g += [-1, 1].map(function (d) { return P_("M" + d * 40 + " 2 C" + d * 58 + " 24 " + d * 100 + " 24 " + d * 118 + " 2 M" + d * 62 + " 18 l" + -d * 4 + " 12 M" + d * 80 + " 21 v13 M" + d * 98 + " 18 l" + d * 5 + " 12", INK, 5); }).join("");
  else { g += eyeF(-78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, l, { ghost: 0 }); if (l < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * l; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); }); }
  g += P_("M-6 40 C-10 66 -24 84 -20 96 C-10 108 10 108 20 96 C24 86 16 78 12 70", INK, 2.8);
  g += o.mouth === "o" ? E(0, 166, 21, 18, "#7a3a33", 3) + P_("M-22 160 C-10 144 10 144 22 160", LIPS, 7) : o.mouth === "sad" ? shape("M-38 176 C-18 158 -8 162 0 164 C8 162 18 158 38 176 C18 172 -18 172 -38 176 Z", LIPS, false, 2.4) + P_("M-30 178 C-10 170 10 170 30 178", LIPS, 6) : shape("M-46 156 C-20 152 -8 156 0 159 C8 156 20 152 46 156 C24 188 -24 188 -46 156 Z", LIPS, false, 2.4) + P_("M-44 157 C-16 168 16 168 44 157", "#8f3a42", 2.6);
  if (o.bun) g += circle(0, -330, 78, HR, true, 3.4) + P_("M-56 -340 C-20 -396 40 -386 58 -336 M-44 -306 C-10 -350 34 -342 46 -304 M-20 -290 C0 -310 16 -308 26 -290", HRL, 4) + P_("M-46 -276 C-20 -262 20 -262 46 -276", "#b8483a", 16);
  else if (!o.down) g += scrunch(8, -284, 0.8, o.tie, 0, o.glow);
  if (o.tug) [6, 18, 30].forEach(function (i, j) { var k = (t * 1.6 + j / 3) % 1, a1 = lp(H[i], C0, 0.05 + 0.15 * k), e1 = lp(H[i], C0, 0.55 + 0.15 * k); g += op(o.tug, arrow(a1[0], a1[1], e1[0], e1[1], ORANGE, 9, 1)); });
  return G(x, y, s, g + (o.ex || ""));
}
// ══ قطاع البصيلات: 5 بصيلات مايلة لقدام (يمين). السطح y=430، والوعاء الدموي تحت ══
// o: pull شد لورا (شمال)، red، wob خلخلة، bumps، dead [0..1 لكل بصيلة]، fall [0..1]، grow [0..1]، shine، nat اتجاه طبيعي بس
var FX = [-50, 135, 320, 505, 690], FS = 430;
function fsurf(x, o) { var y = FS + 5 * Math.sin(x / 90), p = o.pull || 0; FX.forEach(function (bx, i) { var d = (o.dead && o.dead[i]) || 0, ox = bx + 46 - 30 * p; y -= (34 * p * (1 - d) + 26 * (o.bumps || 0) * (i % 2 ? 1 : 0.5)) * Math.exp(-Math.pow((x - ox) / 42, 2)); }); return y; }
function fband(o, y0, y1, col, h, flat) { var a = [], b = []; for (var x = -400; x <= 1040; x += 12) { a.push([x, fsurf(x, o) + y0]); b.unshift([x, flat ? y1 : fsurf(x, o) + y1]); } return shape(poly(a) + " L" + poly(b).slice(1) + " Z", col, h, 2.8); }
function folP(i, t, o) { var p = o.pull || 0, w = (o.wob || 0) * 7 * Math.sin(t * 7 + i * 1.7), bx = FX[i] - 6 * p, ox = FX[i] + 46 - 30 * p, by = 790 - 34 * p - 26 * (o.wob || 0); return [[bx + w * 0.4, by], [lerp(bx, ox, 0.34) + 6 + w, lerp(by, FS, 0.36)], [lerp(bx, ox, 0.72) + 4, lerp(by, FS, 0.72)], [ox, fsurf(ox, o) + 2]]; }
function hairOut(P, i, t, o, k, dx, dy) { var a = P[3], p = o.pull || 0, sw = 8 * Math.sin(t * 1.4 + i) * (1 - p), N = [[a[0], a[1]], [a[0] + 34, a[1] - 110], [a[0] + 96 + sw * 0.5, a[1] - 230], [a[0] + 200 + sw, a[1] - 330]], F = [[a[0], a[1]], [a[0] - 110, a[1] - 95], [a[0] - 330, a[1] - 285], [a[0] - 760, a[1] - 650]], v = p * 2.2 * Math.sin(t * 26 + i), Q = N.map(function (n, j) { return [lerp(n[0], F[j][0], ease(p)) + (dx || 0), lerp(n[1], F[j][1], ease(p)) + (j ? v : 0) + (dy || 0)]; }); var C = crv(Q, 20).slice(0, Math.max(2, Math.round(21 * (k == null ? 1 : k)))); return smooth(C); }
function hairS(d, w, c) { return P_(d, INK, w + 4.5) + P_(d, c || HR, w) + P_(d, HRL, w * 0.24, ' opacity=".8" transform="translate(-1.6 0)"'); }
function fol(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-800" width="1840" height="1300" fill="#e3edee" opacity=".8"/>', i, r = o.red || 0, dead = o.dead || [0, 0, 0, 0, 0];
  s += fband(o, 0, 1500, mix("#f4cbb0", "#ee9f86", r * 0.7), false, 1) + shape("M-400 935 C0 915 300 950 1040 925 V1700 H-400 Z", "#f3d78e", true, 2.8);
  for (i = 0; i < 40; i++) s += '<circle cx="' + f(-200 + hash(i) * 1040) + '" cy="' + f(1000 + hash(i + 7) * 190) + '" r="' + f(17 + hash(i + 3) * 14) + '" fill="#f8e5ac" stroke="#dcb867" stroke-width="2"/>';
  for (i = 0; i < 26; i++) { var fx = -160 + hash(i + 11) * 960, fy = 560 + hash(i + 31) * 330; s += P_("M" + f(fx) + " " + f(fy) + " q24 -9 48 0 t48 0", "#dd9f82", 3.6, ' opacity=".75"'); }
  var V = [[-300, 890], [0, 868], [200, 884], [420, 862], [640, 882], [940, 866]], VC = crv(V, 50);
  FX.forEach(function (bx, i) { var P = folP(i, t, o), d = dead[i]; s += op(1 - d * 0.75, tube([[bx - 4, 876], [bx - 14 + 6 * Math.sin(i), 838], [P[0][0], P[0][1] + 18]], 9, "#c9483c")); });
  s += tube(VC, 26 + 9 * r, "#c9483c") + flow(VC, t, 14, "#f0a08e", 0.12, 6.5, 1, "#7c241b");
  if (r) s += '<radialGradient id="rdF"><stop offset="0" stop-color="#d8382c" stop-opacity=".62"/><stop offset=".6" stop-color="#d8483c" stop-opacity=".34"/><stop offset="1" stop-color="#d8483c" stop-opacity="0"/></radialGradient>' + FX.map(function (bx, i) { return E(bx + 24, 590, (110 + 4 * Math.sin(t * 6 + i)), 220, "url(#rdF)", 0, ' opacity="' + f(r * (1 - dead[i])) + '" stroke="none"'); }).join("");
  // البشرة
  s += fband(o, 0, 34, mix("#f8dcc3", "#f0a08c", r * 0.6), false);
  FX.forEach(function (bx, i) {
    var P = folP(i, t, o), d = dead[i], fd = smooth(P), al = 1 - d, fl = (o.fall && o.fall[i]) || 0, gr = o.grow ? o.grow[i] : 1, gl = o.gl && o.gl[i];
    if (d < 1) { var g = P_(fd, INK, 50) + P_(fd, mix("#f3bd9d", "#ec8a72", r), 44) + P_(fd, "#a9634d", 23);
      g += (gl ? '<circle cx="' + f(P[0][0]) + '" cy="' + f(P[0][1]) + '" r="105" fill="url(#glowO)" opacity="' + f(gl) + '"/>' : "") + E(P[0][0], P[0][1], 34, 40, mix("#f2b84b", "#e8693c", r), 3.2) + E(P[0][0] - 8, P[0][1] - 10, 12, 15, "#fbe3a4", 0) + E(P[0][0], P[0][1] + 20, 13, 15, "#d8483c", 2.4);
      s += op(al, g);
      if (!fl && gr > 0 && !d) { var ins = clamp(gr * 2.5), IP = crv(P, 14).slice(0, Math.max(2, Math.round(15 * ins))); s += hairS(smooth(IP), 10) + (gr > 0.4 ? hairS(hairOut(P, i, t, o, (gr - 0.4) / 0.6), i === 2 && o.thinMid ? 6 : 10) : ""); }
      if (fl) { var q = ease(fl); s += op(1.6 - 1.6 * fl, G(-190 * q, -430 * q, 1, hairS(fd, 10) + hairS(hairOut(P, i, t, o, 1), 10) + E(P[0][0], P[0][1], 13, 17, "#f4e2b0", 2.4))); }
    }
    // ندبة
    if (d > 0) { var sc = ""; P[3] = [P[3][0] - 4, P[3][1] + 46]; fd = smooth(P); for (var j = 0; j < 9; j++) { var c = lp(P[0], P[3], j / 8.6); sc += "M" + f(c[0] - 26 + 6 * hash(j)) + " " + f(c[1] + 8 * hash(j + 3)) + " q14 " + (j % 2 ? 12 : -12) + " 26 0 t26 0 "; } s += op(d, P_(fd, "#d9c4ae", 40) + P_(fd, "#efe2d2", 28) + P_(sc, "#a98f78", 3.4)); }
  });
  if (o.dead) s += fband(o, 0, 34, mix("#f8dcc3", "#f0a08c", r * 0.6), false).replace("<path", '<path opacity="' + f(Math.max.apply(null, dead)) + '"');
  if (o.bumps) FX.forEach(function (bx, i) { if (i % 2) s += pim(bx + 74 - 30 * (o.pull || 0), fsurf(bx + 60, o) + 4, 0.9 * o.bumps, t + i, {}); });
  if (o.shine) s += op(o.shine, P_("M" + f(120 + 40 * Math.sin(t * 1.2)) + " " + f(FS - 12) + " q110 -16 220 0", "#fff", 9));
  return s + (o.ex || "");
}
// الزرعة: حبل بيشد الورق والجذور بتتقطع
function plant(t, k) {
  var j = 4 * Math.sin(t * 16) * k, up = 58 * k, s = paper() + E(320, 960, 230, 24, INK, 0, ' opacity=".14"'), i;
  s += shape("M130 640 H510 L470 950 H170 Z", "#c9764a", true, 3.6) + shape("M158 664 H482 L450 926 H190 Z", "#7a5a40", true, 3);
  for (i = 0; i < 26; i++) s += circle(190 + hash(i) * 260, 690 + hash(i + 9) * 215, 4 + 5 * hash(i + 3), i % 2 ? "#5e4330" : "#9a7655", false, 0);
  for (i = 0; i < 9; i++) { var a = (i / 8 - 0.5) * 2, ex = 320 + a * 118, ey = 900 - Math.abs(a) * 90, br = k > 0.45 + 0.05 * i, m = [320 + a * 60, 760 - up * 0.6], sx = 320 + j, sy = 668 - up; s += br ? P_("M" + f(sx) + " " + f(sy) + " Q" + f(320 + a * 34) + " " + f(720 - up) + " " + f(m[0]) + " " + f(m[1]), "#f0e0b8", 7) + P_("M" + f(m[0] + a * 14) + " " + f(m[1] + 40) + " Q" + f(320 + a * 92) + " 830 " + f(ex) + " " + f(ey), "#c98a5a", 6) : P_("M" + f(sx) + " " + f(sy) + " Q" + f(320 + a * 40) + " 760 " + f(ex) + " " + f(ey), "#f0e0b8", 7); }
  s += shape("M116 610 H524 V650 H116 Z", "#d98a5c", true, 3.6) + E(320, 612, 190, 12, "#5e4330", 2.4);
  s += P_("M320 616 C" + f(314 + j) + " 560 " + f(326 + j) + " 500 " + f(320 + j) + " " + f(450 - up), INK, 19) + P_("M320 616 C" + f(314 + j) + " 560 " + f(326 + j) + " 500 " + f(320 + j) + " " + f(450 - up), "#6f8f3e", 14);
  for (i = 0; i < 9; i++) { a = (i - 4) * lerp(15, 9, k); s += G(320 + j, 456 - up, 1, shape("M0 0 C-34 -60 -28 -140 0 -190 C28 -140 34 -60 0 0 Z", i % 2 ? "#7ea04a" : "#93b45c", true, 2.8) + P_("M0 -8 V-150", "#567a2c", 2.4), a); }
  s += P_("M" + f(320 + j) + " " + f(330 - up) + " L320 -300", INK, 15) + P_("M" + f(320 + j) + " " + f(330 - up) + " L320 -300", "#d9b27a", 10) + E(320 + j, 336 - up, 62, 17, "none", 0) + P_("M" + f(262 + j) + " " + f(336 - up) + " a58 17 0 0 0 116 0", INK, 15) + P_("M" + f(262 + j) + " " + f(336 - up) + " a58 17 0 0 0 116 0", "#d9b27a", 10);
  return s + op(k * 3, arrow(430, 330, 430, 200, ORANGE, 13, 1));
}
// أستك رفيع
function elast(x, y, s, col) { return G(x, y, s, E(0, 0, 84, 60, "none", 0) + P_("M-84 0 a84 60 0 1 0 168 0 a84 60 0 1 0 -168 0", INK, 17) + P_("M-84 0 a84 60 0 1 0 168 0 a84 60 0 1 0 -168 0", col || "#4a5360", 11) + R(70, -12, 28, 24, "#c9ccd0", 2.6, 5)); }
function bigScr(x, y, s, t, st) { st = st || 0; var g = "", rx = 118 * (1 + 0.35 * st), ry = 92 * (1 - 0.2 * st), n = 18; for (var i = 0; i < n; i++) { var a = i / n * 6.283; g += E(Math.cos(a) * rx, Math.sin(a) * ry, 34 + 4 * (i % 2), 30, TIE, 3); } g += E(0, 0, rx + 10, ry + 8, "none", 0) + P_("M" + f(-rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0", TIE, 44); for (i = 0; i < n; i++) { a = (i + 0.5) / n * 6.283; g += P_("M" + f(Math.cos(a) * (rx - 22)) + " " + f(Math.sin(a) * (ry - 20)) + " L" + f(Math.cos(a) * (rx + 24)) + " " + f(Math.sin(a) * (ry + 22)), "#8e3524", 3); } return G(x, y, s, g); }
// فرشة شعر
function brush(x, y, s, rot) { return G(x, y, s, P_("M0 60 L0 230", INK, 34) + P_("M0 60 L0 230", "#b98a4e", 27) + R(-42, -90, 84, 160, "#b98a4e", 3.2, 36) + R(-28, -74, 56, 128, "#f3d9c4", 2.4, 24) + [0, 1, 2, 3, 4].map(function (i) { return [-14, 0, 14].map(function (j) { return circle(j, -54 + i * 24, 4, INK, false, 0); }).join(""); }).join(""), rot); }
// عدسة
function lens(x, y, r, inner, rot) { var id = "ln" + (++CLIPN); return G(x, y, 1, G(0, 0, 1, P_("M" + f(r * 0.72) + " " + f(r * 0.72) + " L" + f(r * 1.45) + " " + f(r * 1.45), INK, 34) + P_("M" + f(r * 0.76) + " " + f(r * 0.76) + " L" + f(r * 1.43) + " " + f(r * 1.43), "#b98a4e", 26), rot || 0) + '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath>' + circle(0, 0, r + 9, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + P_("M" + f(-r * 0.7) + " " + f(-r * 0.3) + " a" + f(r * 0.8) + " " + f(r * 0.8) + " 0 0 1 " + f(r * 0.45) + " " + f(-r * 0.45), "#fff", 7, ' opacity=".8"')); }
function clockP(x, y, s, a, k) { return pbub(x, y, k, G(0, 0, s, circle(5, 6, 70, INK, false, 0) + circle(0, 0, 70, "#f8f2e4", false, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * 0.5236; return line(Math.cos(b) * 54, Math.sin(b) * 54, Math.cos(b) * 62, Math.sin(b) * 62, INK, i % 3 ? 2.4 : 4.4); }).join("") + line(0, 0, Math.sin(a) * 48, -Math.cos(a) * 48, INK, 5) + line(0, 0, Math.sin(a / 12) * 32, -Math.cos(a / 12) * 32, ORANGE, 7) + circle(0, 0, 6, INK, false, 0))); }
function zap(x, y, s, k, t, rot) { return k <= 0 ? "" : G(x, y, s * pop(k) * (1 + 0.1 * Math.sin(t * 14)), shape("M10 -60 L-26 8 L-2 8 L-14 60 L30 -14 L6 -14 L22 -60 Z", "#f2c14e", false, 3.4), rot); }
// ديل الحصان: مشهد لكل سطر (0–22). العالم 640×1045 ونص الكاميرا (320, 522)
function wallP(t) { return paper() + '<rect x="-600" y="-600" width="1840" height="2300" fill="#dfe9e2" opacity=".75"/>'; }
// 0: الشد وخط الشعر بيرجع
shot(0, camMove([330, 560, 1.12], [350, 530, 1]), function (u, d, t) {
  var a = cue(0, "يوقّع") - 0.1, k = ease((u - 0.2) / 1.6), X = 350, Y = 540, S = 1.22, p = SP(X, Y, S, 90, -120);
  return wallP(t) + sideG(X, Y, S, t, { rec: 0.1 + 0.75 * k, red: 0.5 + 0.5 * k, tug: 1, glow: 0.8, mouth: "sad" }) + fallH(p[0] + 60, p[1] - 40, 190, 520, 12, t, clamp(0.5 + (u - a) * 2)) + ring(p[0], p[1], 104, t, ease((u - cue(0, "الجبهة؟") + 0.3) / 0.5));
});
// 1: قدام المراية
shot(1, camMove([320, 500, 1], [320, 520, 1.1]), function (u, d, t) {
  var k = ease((u - cue(1, "وتشدّيه") + 0.2) / 0.5), q = (u * 0.8) % 1, X = 300, Y = 610, S = 0.8, bx = lerp(118, 40, ease(q)), by = lerp(-150, -262, ease(q));
  var s = bathBg(t) + mirror(t, frontG(X, Y, S, t, { tug: k, mouth: k > 0.5 ? "smile" : "flat", gy: -0.4 }));
  s += op(1 - k, brush(X + bx * S, Y + by * S, 0.95, -38 + 12 * Math.sin(t * 5)) );
  return s + tag("كل يوم", 320, 235, nk(u, 1, "كل"), BLUE, 42) + tag("مشدود!", 320, 905, nk(u, 1, "وتشدّيه"), ORANGE, 42);
});
// 2: فروة الراس بتدفع التمن
shot(2, camMove([320, 560, 1], [320, 500, 1.1]), function (u, d, t) {
  var k = ease((u - cue(2, "فروة") + 0.15) / 0.5), X = 310, Y = 600, S = 1.18, s = wallP(t) + frontG(X, Y, S, t, { red: k, tug: k, mouth: k > 0.5 ? "flat" : "smile", gy: k > 0.5 ? -0.8 : 0, brow: k });
  if (k < 0.5) s += sparkle(320, 330, t, 1 - k * 2, 7, 260);
  return s + zap(130, 330, 1.0, (u - cue(2, "بتدفع") + 0.1) / 0.3, t, -24) + zap(492, 372, 1.0, (u - cue(2, "بتدفع") - 0.05) / 0.3, t, 24);
});
// 3: التوكة
shot(3, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var st = 0.5 + 0.5 * Math.sin(t * 5); return paper() + '<circle cx="320" cy="560" r="330" fill="url(#glowO)" opacity=".35"/>' + E(320, 760, 180, 20, INK, 0, ' opacity=".14"') + bigScr(320, 570, 1.25, t, st) + arrow(150 - 24 * st, 570, 74 - 24 * st, 570, ORANGE, 13, 1) + arrow(490 + 24 * st, 570, 566 + 24 * st, 570, ORANGE, 13, 1) + qMark(320, 290, (u - 0.25) / 0.3, t, 1.35);
});
// 4: من الراس لجوه الجلد
shot(4, function (u, d) { var a = cue(4, "جوه"); return [320, 540, lerp(1, 1.12, clamp((u - a) / (d - a)))]; }, function (u, d, t) {
  var a = cue(4, "جوه") - 0.2, k = ease((u - a) / 0.7), z = lerp(1.15, 1.9, ease(u / a)), px = 100, py = -120, X = 320 - px * z * ease(u / a), Y = 540 - py * z * ease(u / a), s = wallP(t) + sideG(X, Y, z, t, {}) + ring(X + px * z, Y + py * z, 64, t, ease((u - 0.3) / 0.5) * (1 - k));
  if (k > 0) { var r = 780 * k + 30; s += '<clipPath id="zc"><circle cx="320" cy="540" r="' + f(r) + '"/></clipPath><g clip-path="url(#zc)">' + fol(t, { gl: [0, 0, nk(u, 4, "البصيلة"), 0, 0] }) + '</g><circle cx="320" cy="540" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="8"/>'; }
  return s + (k > 0.9 ? lab(356, 560, 470, 610, "جيب", INK, nk(u, 4, "جيب"), 36) + lab(322, 800, 440, 960, "البصيلة", "#9a5a1a", nk(u, 4, "البصيلة"), 44) : "");
});
// 5: ماسكة وبتغذي
shot(5, camMove([320, 600, 1.12], [320, 700, 1.4]), function (u, d, t) {
  var k = nk(u, 5, "وبتغذّيها"), P = folP(2, t, {}), s = fol(t, { gl: [0, 0, 1, 0, 0] }); if (k > 0) s += op(k, flow([[316, 876], [306, 838], [320, 800], P[1], P[2]], t, 7, "#f2b84b", 0.55, 8, 1, "#9a4a1a"));
  return s + lab(338, 780, 415, 690, "ماسكة الشعرة", "#9a5a1a", nk(u, 5, "ماسكة"), 26) + lab(380, 872, 450, 985, "الدم", "#b8302a", nk(u, 5, "الدم"), 38);
});
// 6: الشد ساعات
shot(6, camMove([330, 520, 1], [320, 570, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), s = fol(t, { pull: k, red: 0.25 * k, wob: 0.15 * k }); s += op(k, arrow(250, 560, 226, 470, ORANGE, 0.1, 0)) + [0, 1].map(function (j) { var q = (t * 0.8 + j / 2) % 1; return op(k * Math.sin(q * 3.14), arrow(lerp(250, 170, q), lerp(300, 230, q), lerp(170, 90, q), lerp(230, 160, q), ORANGE, 14, 1)); }).join("");
  return s + clockP(500, 250, 1.15, u * 4, nk(u, 6, "ساعات")) + lab(316, 756, 430, 965, "البصيلة بتتشد", ORANGE, nk(u, 6, "البصيلة"), 34);
});
// 7: الجبهة والجناب
shot(7, camMove([340, 540, 1], [390, 480, 1.2]), function (u, d, t) {
  var X = 300, Y = 570, S = 1.18, a = SP(X, Y, S, 128, -150), b = SP(X, Y, S, 52, -58), k1 = nk(u, 7, "الجبهة"), k2 = nk(u, 7, "والجناب");
  return wallP(t) + sideG(X, Y, S, t, { tug: 1, red: ease(u / 1), mouth: "flat" }) + (k1 > 0 ? ring(a[0], a[1], 50, t, ease(k1)) : "") + (k2 > 0 ? ring(b[0], b[1], 50, t, ease(k2)) : "") + tag("الجبهة", 535, 275, k1, ORANGE, 38) + tag("الجناب", 545, 745, k2, ORANGE, 38) + (k2 > 0 ? line(b[0] + 40, b[1] + 34, 500, 715, INK, 3) : "");
});
// 8: أرفع وعكس الاتجاه
shot(8, function (u, d) { var a = cue(8, "وبيتسحب") - 0.1; return u < a ? [320, 530, lerp(1, 1.06, u / a)] : [320, lerp(480, 500, (u - a) / (d - a)), 1.1]; }, function (u, d, t) {
  var a = cue(8, "وبيتسحب") - 0.1, sw = 14 * Math.sin(t * 1.8);
  if (u < a) { var h = function (x, w) { var D = "M" + x + " 900 C" + (x + 30) + " 740 " + f(x - 40 + sw) + " 560 " + f(x + 20 + sw) + " 330"; return P_(D, INK, w + 8) + P_(D, HR, w) + P_(D, HRL, w * 0.22, ' transform="translate(' + f(-w * 0.2) + ' 0)"'); };
    return paper() + shape("M-100 880 H740 V1400 H-100 Z", "#f4cbb0", true, 3.4) + h(460, 58) + h(180, 20) + ring(188, 610, 88, t, nk(u, 8, "أرفع")) + tag("شعر الجبهة", 180, 975, 1, ORANGE, 34) + tag("باقي الراس", 460, 975, 1, INK, 34) + tag("أرفع", 180, 270, nk(u, 8, "أرفع"), ORANGE, 42); }
  var k = ease((u - cue(8, "لورا") + 0.1) / 0.6), v = u - a; return fol(t, { pull: k, red: 0.3 * k }) + op(ease(v / 0.3), arrow(330, 230, 470, 150 + 40, OLIVE, 13, ease(v / 0.4)) + tag("اتجاهه", 505, 262, v / 0.3, "#567a2c", 36)) + op(k, arrow(290, 262, 120, 150 + 25, ORANGE, 17, k)) + tag("الشد", 130, 300, (k - 0.3) * 1.5, ORANGE, 40);
});
// 9: الزرعة، وبعدين الالتهاب
shot(9, function (u, d) { var a = cue(9, "والجلد") - 0.15; return u < a ? [320, 600, lerp(1.02, 1.12, u / a)] : [320, 590, lerp(1.05, 1.3, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(9, "والجلد") - 0.15; if (u < a) return plant(t, ease((u - 0.2) / (a - 0.5))) + inset(500, 850, 92, G(-320 * 0.32, -640 * 0.32, 0.32, fol(t, { pull: 1, wob: 1, red: 0.4 })), nk(u, 9, "الشعرة")) ;
  return fol(t, { pull: 1, wob: 0.8, red: ease((u - a) / 0.8) }) + tag("التهاب", 470, 300, nk(u, 9, "بيلتهب"), ORANGE, 44);
});
// 10: احمرار وحبوب ووجع
shot(10, camMove([340, 540, 1.05], [360, 500, 1.2]), function (u, d, t) {
  var a = cue(10, "ووجع") - 0.1, X = 300, Y = 570, S = 1.2, b = SP(X, Y, S, 100, -130), o = { red: 1, rec: 0.12, bumps: clamp((u - cue(10, "وحبوب") + 0.1) / 0.8), mouth: u > a ? "sad" : "flat" }; if (u > a) { o.down = ease((u - a) / 0.5); o.eye = 0; }
  var s = wallP(t) + sideG(X, Y, S, t, o); if (u > a) s += zap(500, 330, 0.9, (u - a - 0.1) / 0.3, t, 40) + zap(330, 215, 0.9, (u - a - 0.2) / 0.3, t, 0) + zap(150, 280, 0.9, (u - a - 0.3) / 0.3, t, -36) + G(lerp(130, 100, ease((u - a) / 0.6)), lerp(400, 930, ease((u - a) / 0.7)), 1, scrunch(0, 0, 1.1, TIE, 20)) + tag("وجع", 500, 865, (u - a) / 0.3, ORANGE, 42);
  else s += tag("احمرار", 520, 250, nk(u, 10, "احمرار"), ORANGE, 40) + tag("حبوب", 540, 760, nk(u, 10, "وحبوب"), ORANGE, 40);
  return s;
});
// 11: ٥٠ من ٩٣
shot(11, camMove([320, 540, 1.08], [320, 540, 1]), function (u, d, t) {
  var a = cue(11, "خمسين"), s = paper(), n = clamp((u - a) / 1.2) * 50, k0 = clamp(u / 1.6) * 93; for (var i = 0; i < 93; i++) { if (i >= k0) break; var c = i % 10, r = Math.floor(i / 10), x = 68 + c * 56, y = 340 + r * 60, hot = i < n; if (r === 9) x = 68 + 56 * 3.5 + c * 56;
    s += G(x, y, 0.92 * pop((k0 - i) / 6) * (hot ? 1 + 0.04 * Math.sin(t * 8 + i) : 1), (hot ? circle(0, -2, 29, "#f3a58e", false, 0) : "") + shape("M-8 -14 C-36 -34 -30 6 -26 18 C-18 8 -16 0 -10 -8 Z", hot ? "#8e2f20" : HR, false, 1.8) + circle(0, 0, 15, hot ? "#f0a58e" : SKINB, false, 2) + shape("M-15 2 C-18 -20 18 -20 15 0 C8 -8 -6 -8 -15 2 Z", hot ? "#8e2f20" : HR, false, 1.8) + circle(-5, -1, 1.8, INK, false, 0) + circle(5, -1, 1.8, INK, false, 0) + (hot ? P_("M-5 8 q5 -5 10 0", INK, 2) : P_("M-5 6 q5 4 10 0", INK, 2))); }
  return s + tag(u > a ? "صداع: " + ar(Math.round(n)) + " من ٩٣" : ar(Math.round(k0)) + " ست", 320, 245, u / 0.3, u > a ? ORANGE : BLUE, 46);
});
// 12: الجبهة بتوسع
shot(12, camMove([320, 560, 1], [320, 470, 1.18]), function (u, d, t) {
  var a = cue(12, "والجبهة"), k = ease((u - a + 0.6) / (d - a)), X = 310, Y = 620, S = 1.2, yb = Y - 80 * S, yt = Y + lerp(-172, -232, k) * S;
  var s = wallP(t) + frontG(X, Y, S, t, { rec: 0.1 + 0.9 * k, red: 0.6, mouth: "sad", gy: -0.7, brow: 0.8 }) + fallH(310, 380, 400, 560, 14, t, 1), q = ease((u - a) / 0.4);
  return s + op(q, line(X - 60, yb, X + 60, yb, BLUE, 6) + line(X - 60, yt, X + 60, yt, BLUE, 6) + arrow(X, (yb + yt) / 2 + 4, X, yt + 8, BLUE, 9, 1) + arrow(X, (yb + yt) / 2 - 4, X, yb - 6, BLUE, 9, 1));
});
// 13: صف خفيف ووراه فراغ
shot(13, camMove([420, 440, 1.25], [430, 420, 1.45]), function (u, d, t) {
  var X = 300, Y = 580, S = 1.25, a = SP(X, Y, S, 100, -118), b = SP(X, Y, S, 62, -165), k = nk(u, 13, "ووراه");
  return wallP(t) + sideG(X, Y, S, t, { rec: 1, red: 0.25, fringe: 1, mouth: "sad" }) + lab(a[0], a[1], 545, 325, "صف خفيف", BLUE, nk(u, 13, "صف"), 27) + lab(b[0] - 24, b[1] + 12, 345, 232, "منطقة فاضية", ORANGE, nk(u, 13, "منطقة"), 30);
});
// 14: ثعلبة الشد
shot(14, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var s = wallP(t) + docF(320, 520, 0.98, t, { gx: 0.5, gy: 0.5, mouth: "flat" }); s += lens(480, 800, 118, G(-70, 90, 0.95, sideG(0, 0, 1, t, { rec: 1, red: 0.7, fringe: 1 })), 0);
  return s + tag("ثعلبة الشد", 270, 955, nk(u, 14, "ثعلبة"), ORANGE, 52);
});
// 15: جرينلاند
function green(t, k) {
  var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#cfdfe6"/>', i; s += shape("M-300 560 L-60 330 L40 420 L190 240 L330 420 L420 340 L620 520 L960 420 V900 H-300 Z", "#a9bcc8", true, 3.2) + shape("M190 240 L120 325 L160 340 L196 318 L230 346 L262 330 Z M-60 330 L-126 394 L-80 400 L-44 384 L-6 384 Z M420 340 L380 380 L424 392 L470 384 Z", "#fbf8f0", false, 2.6);
  s += shape("M-300 640 C0 600 300 650 960 610 V1700 H-300 Z", "#f4f7f7", false, 3.2);
  [[60, 600, "#b8483a", 1], [565, 606, "#e0ac3c", 0.95]].forEach(function (h) { s += G(h[0], h[1], h[3], R(-70, -70, 140, 90, h[2], 3.2) + shape("M-84 -66 L0 -140 L84 -66 Z", "#4a5360", true, 3.2) + shape("M-84 -66 L0 -140 L84 -66 L70 -84 L0 -152 L-70 -84 Z", "#fbf8f0", false, 2.4) + R(-46, -44, 32, 34, "#fbe3a4", 2.6) + R(16, -46, 30, 66, "#7a5a40", 2.6)); });
  return s;
}
function snowF(t) { var s = ""; for (var i = 0; i < 46; i++) { var p = (t * (0.1 + 0.08 * hash(i)) + hash(i + 5)) % 1; s += circle(-20 + hash(i + 9) * 680 + 24 * Math.sin(t + i), 100 + p * 1000, 3.5 + 4 * hash(i + 2), "#fff", false, 1); } return s; }
shot(15, camMove([320, 540, 1], [320, 560, 1.16]), function (u, d, t) {
  var k = nk(u, 15, "مشدود"), s = green(t) + frontG(320, 690, 0.94, t, { bun: 1, tug: clamp(k), red: 0.7 * clamp(k), rec: 0.35, mouth: "flat", top: "#a8573f", topD: "#f4efe0", gx: 0.3 * Math.sin(t) }) + snowF(t);
  return s + tag("من أكتر من ١٠٠ سنة", 320, 945, nk(u, 15, "أكتر"), INK, 38) + tag("جرينلاند", 320, 235, nk(u, 15, "جرينلاند"), BLUE, 46);
});
// 16: بيرجع
shot(16, function (u, d) { var a = cue(16, "الشعر") - 0.1; return u < a ? [320, 560, 1.06] : [350, lerp(540, 500, (u - a) / (d - a)), lerp(1.02, 1.16, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(16, "الشعر") - 0.1, k = 1 - ease((u - cue(16, "لو") + 0.1) / 0.8); if (u < a) { var gr = clamp((u - cue(16, "لو")) / 1.1); return fol(t, { pull: k, red: 0.8 * k, grow: [1, 1, 0.15 + 0.85 * gr, 1, 0.1 + 0.9 * gr], gl: [0, 0, 1 - k, 0, 0] }) + tag("في الأول", 320, 235, nk(u, 16, "الأول"), "#567a2c", 42); }
  var v = u - a, q = ease(v / 1.5), X = 300, Y = 570, S = 1.2, b = SP(X, Y, S, 80, -140); return wallP(t) + sideG(X, Y, S, t, { rec: 1 - 0.95 * ease((v - 0.8) / 1.0), grow: clamp(0.3 + q * 1.2) * (v < 1.7 ? 1 : 0), loose: 1, mouth: "smile" }) + sparkle(b[0], b[1], t, 1, 6, 120) + cal(530, 300, 1.0, ar(1 + Math.min(5, Math.floor(v * 2.6))), v / 0.3, "شهر") + check(545, 860, nk(u, 16, "شهور"));
});
// 17: ندبة
shot(17, camMove([320, 540, 1], [320, 600, 1.2]), function (u, d, t) {
  var a = cue(17, "بتتقفل") - 0.4, D = [0, 1, 2, 3, 4].map(function (i) { return ease((u - a - [0.7, 0.35, 0, 0.5, 0.9][i]) / 0.8); }), F = [0, 1, 2, 3, 4].map(function (i) { return clamp((u - 0.5 - [0.7, 0.35, 0, 0.5, 0.9][i]) / 0.7); });
  return fol(t, { pull: 1 - ease((u - 0.9) / 1), red: 0.8 * (1 - ease((u - a) / 1.2)), fall: F, dead: D }) + cal(500, 280, 1.05, ar(1 + Math.min(4, Math.floor(u * 2.6))), nk(u, 17, "كمّلتي"), "سنة") + lab(330, 700, 455, 965, "ندبة", ORANGE, nk(u, 17, "ندبة"), 44);
});
// 18: مش هيطلع
shot(18, camMove([320, 560, 1.15], [320, 540, 1.05]), function (u, d, t) {
  return fol(t, { dead: [1, 1, 1, 1, 1], shine: 1 }) + op(0.45 + 0.2 * Math.sin(t * 4), '<path d="M366 424 C396 310 440 220 540 130" stroke="' + HR + '" stroke-width="8" stroke-dasharray="16 16" fill="none" stroke-linecap="round"/>') + crossMark(420, 290, 1.9, nk(u, 18, "مش")) + tag("جلد أملس", 320, 960, 0.5 + u / 0.3, INK, 40);
});
// 19: واسع وفكّيه
shot(19, camMove([320, 550, 1], [330, 530, 1.1]), function (u, d, t) {
  var X = 320, Y = 560, S = 1.12, a = cue(19, "ولو"), b = cue(19, "فكّيه") - 0.1, o; if (u < a) o = { loose: ease(u / 0.8), mouth: "smile" }; else if (u < b) o = { tug: 1, red: 1, mouth: "sad", glow: 0.9 }; else o = { down: ease((u - b) / 0.5), mouth: "smile", eye: 0 };
  var s = wallP(t) + sideG(X, Y, S, t, o); if (u < a) s += tag("واسع", 510, 270, nk(u, 19, "واسع"), "#567a2c", 44) + check(530, 860, nk(u, 19, "واسع"));
  else if (u < b) s += zap(500, 330, 0.9, nk(u, 19, "بشد"), t, 40) + zap(330, 230, 0.9, nk(u, 19, "وجع"), t, 0); else s += sparkle(330, 420, t, 1, 7, 250) + tag("فكّيه فورًا", 440, 960, (u - b) / 0.3, "#567a2c", 44);
  return s;
});
// 20: غيّري التسريحة وتوكة قماش
shot(20, camPush(320, 545, 1, 1.05), function (u, d, t) {
  var a = cue(20, "واستخدمي") - 0.1, s = wallP(t);
  if (u < a) { [[0, {}, "فوق"], [1, { loose: 1 }, "تحت"], [2, { down: 1 }, "مفرود"]].forEach(function (c, i) { var k = pop((u - [0.05, cue(20, "التسريحة"), cue(20, "ومكان") + 0.2][i] + 0.15) / 0.3), x = [320, 170, 470][i], y = [370, 760, 760][i], h = [300, 400, 400][i], w = [380, 270, 270][i]; if (k > 0) s += G(x, y, k, card(-w / 2, -h / 2, w, h) + clipD("M" + (-w / 2 + 4) + " " + (-h / 2 + 4) + " h" + (w - 8) + " v" + (h - 8) + " h" + (-w + 8) + " Z", sideG([36, 22, 22][i], [14, -40, -40][i], [0.5, 0.5, 0.5][i], t + i, Object.assign({ mouth: "smile" }, c[1]))) + tag(c[2], 0, h / 2 - 8, 1, BLUE, 32)); }); return s; }
  var k1 = (u - a) / 0.3, k2 = nk(u, 20, "بدل"); return s + pbub(320, 395, k1, card(-240, -180, 480, 340) + bigScr(40, -14, 0.88, t, 0.3 * Math.sin(t * 3)) ) + check(140, 300, nk(u, 20, "قماش")) + pbub(320, 790, k2, card(-240, -160, 480, 320) + elast(40, -10, 1.35 + 0.05 * Math.sin(t * 6))) + crossMark(145, 720, 1.4, nk(u, 20, "الأستك")) + tag("قماش", 320, 570, nk(u, 20, "قماش"), "#567a2c", 38) + tag("أستك رفيع", 320, 960, nk(u, 20, "الأستك"), ORANGE, 38);
});
// 21: النوم
shot(21, camMove([320, 540, 1.1], [320, 540, 1]), function (u, d, t) {
  var a = cue(21, "مربوط") + 0.55, k = ease((u - a) / 0.4), br = 1 + 0.008 * Math.sin(t * 2), s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#3f4c66"/>', i; for (i = 0; i < 18; i++) s += circle(20 + hash(i) * 600, 170 + hash(i + 4) * 150, 2.5 + 2 * Math.abs(Math.sin(t * 2 + i)), "#fff3c8", false, 0);
  s += moon(100, 250, 40) + shape("M-20 420 C100 340 540 340 660 420 C700 600 690 760 640 830 C500 880 140 880 0 830 C-50 760 -60 600 -20 420 Z", "#f8f2e4", true, 3.4) + G(330, 610, br, frontG(0, 0, 0.92, t, { down: k > 0.5 ? 1 : 0, tug: k > 0.5 ? 0 : 1, red: 0.9 * (1 - k), eyesOff: 1, mouth: k > 0.5 ? "smile" : "sad" }), 0);
  s += shape("M-200 880 C60 830 220 900 330 870 C460 840 620 890 860 860 V1500 H-200 Z", "#7fa3bd", true, 3.4) + P_("M-60 950 C160 910 400 980 700 930", "#5f86a3", 5) + zzz(520, 400, t, 1, "#fff3c8");
  return s + (k > 0.5 ? check(545, 760, (u - a - 0.2) / 0.3) : crossMark(130, 760, 1.7, nk(u, 21, "وشعرك")));
});
// 22: دكتور بدري
shot(22, camMove([320, 540, 1], [330, 520, 1.1]), function (u, d, t) {
  var a = cue(22, "روحي") - 0.1, b = cue(22, "قبل") - 0.1; if (u < a) { var k = ease(u / 1.4); return wallP(t) + sideG(300, 570, 1.2, t, { rec: 0.55 * k, red: 0.6, mouth: "sad" }) + op(1, arrow(470, 330, 350, 300, ORANGE, 13, k)); }
  if (u < b) return wallP(t) + docF(430, 470, 0.72, t, { gx: -0.5, gy: 0.4, mouth: "smile" }) + sideG(190, 760, 0.86, t, { rec: 0.5, red: 0.4, loose: 1, mouth: "flat" }) + lens(300, 640, 74, G(-150, 226, 1.5, sideG(0, 0, 1, t, { rec: 0.5, red: 0.7, fringe: 1 })), 20) + tag("بدري!", 470, 960, nk(u, 22, "بدري"), "#567a2c", 48);
  var v = u - b; return fol(t, { gl: [0.5, 0.5, 1, 0.5, 0.5].map(function (x) { return x * (0.75 + 0.25 * Math.sin(t * 5)); }), red: 0.3 * (1 - ease(v / 1)) }) + heart(330, 960, 1.5 + 0.12 * Math.sin(t * 7), REDG) + tag("البصيلة لسه عايشة", 320, 235, v / 0.3, "#567a2c", 40);
});
