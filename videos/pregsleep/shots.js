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
  if (!o.nohair) s += E(320, 850, 26, 20, "#4a3020", 2.4);
  var hx = o.sw ? 22 * o.sw : 0, hair = "M320 846 C" + f(318 + hx) + " 700 " + f(322 - hx) + " 560 320 " + f(SF(320, o) + 6) + (o.nohair ? "" : " C320 " + f(SF(320, o) - 60) + " 338 " + f(SF(320, o) - 130) + " 372 " + f(SF(320, o) - 190));
  var ins = "", m = Math.round(70 * (o.seb || 0)); for (i = 0; i < m; i++) { var p = folIn(o, i); ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1], 9 + hash(i) * 7, i % 3 ? SEB : "#f7d978", false, 1.6); }
  if (o.pus) { var top = SF(320, o), lv = lerp(862, top - 10, o.pus); ins += '<rect x="100" y="' + f(lv) + '" width="440" height="700" fill="' + PUS + '" opacity=".95"/>'; for (i = 0; i < 46; i++) { p = folIn(o, i + 90); if (p[1] > lv) ins += circle(p[0] + 2 * Math.sin(t * 2 + i), p[1] + 2 * Math.cos(t * 1.7 + i), 8 + hash(i) * 6, i % 2 ? "#fffbe6" : PUSD, false, 1.6); } }
  if (!o.nohair) ins += P_(hair, INK, 13) + P_(hair, "#4a3020", 9);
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
// ══ رسومات فيلر الشفايف: قطاع الشفة lipSec()، شبكة الجل net()، الست رقم ٢ من قدام wF()، شفايف lipsF()، شريان ves() ══
var HR3 = "#2b1d16", HR3D = "#4a3226", HR3L = "#6a4a38", SW3 = "#cf7f86", SW3D = "#ad6068", GEL = "#a9dde6", GELD = "#3f93a8", WAT = "#6db4dd", LIPC = "#cf6a6c", LIPD = "#a8434c", GLOVE = "#7fa9cf", MUSM = "#c8695a", ENZ = "#7ea04a";
function bgC(c) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="' + c + '"/>'; }
function lb(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var z = sz || 34, up = ly < py; return line(px, py, lerp(px, lx, k), lerp(py, ly + (up ? 12 : -z * 0.9), k), INK, 2.6) + circle(px, py, 6, col, false, 1.8) + op((k - 0.5) * 2, '<g stroke="#f8f2e4" stroke-width="9" stroke-linejoin="round" paint-order="stroke">' + T(text, lx, ly, z, col, 900) + '</g>'); }
function magnL(x, y, r, inner, k, tx, ty) { var kk = clamp(k * 1.5); return (kk > 0 && tx != null ? P_("M" + f(tx) + " " + f(ty) + " L" + f(lerp(tx, x, kk)) + " " + f(lerp(ty, y, kk)), INK, 3.4, ' stroke-dasharray="9 8"') + circle(tx, ty, 9, "none", false, 3.4) : "") + inset(x, y, r, inner, k - 0.2) + (k > 0.4 ? circle(x, y, r, "none", false, 6) : ""); }

// ── شفايف من قدام (النص عند خط الشفة، العرض ±230). o: p امتلاء 0..1.2، c ركن الفم (سالب ابتسامة)، col، open، sw ──
function lipsD(p, c, o) { var hu = 48 + 48 * p, hl = 58 + 58 * p, w = 226 + 10 * p, q = o || 0;
  return { u: "M" + -w + " " + c + " C-150 " + f(-hu * 0.7) + " -76 " + f(-hu * 1.3) + " -40 " + f(-hu * 1.14) + " C-18 " + f(-hu * 1.04) + " -10 " + f(-hu * 0.88) + " 0 " + f(-hu * 0.86) + " C10 " + f(-hu * 0.88) + " 18 " + f(-hu * 1.04) + " 40 " + f(-hu * 1.14) + " C76 " + f(-hu * 1.3) + " 150 " + f(-hu * 0.7) + " " + w + " " + c + " C130 " + f(4 - q) + " 60 " + f(-4 - q) + " 0 " + f(8 - q) + " C-60 " + f(-4 - q) + " -130 " + f(4 - q) + " " + -w + " " + c + " Z",
    l: "M" + -w + " " + c + " C-130 " + f(4 + q) + " -60 " + f(-4 + q) + " 0 " + f(8 + q) + " C60 " + f(-4 + q) + " 130 " + f(4 + q) + " " + w + " " + c + " C160 " + f(hl * 0.95 + q) + " 74 " + f(hl * 1.3 + q) + " 0 " + f(hl * 1.3 + q) + " C-74 " + f(hl * 1.3 + q) + " -160 " + f(hl * 0.95 + q) + " " + -w + " " + c + " Z", hu: hu, hl: hl }; }
function lipsF(x, y, s, o) {
  o = o || {}; var p = o.p || 0, c = o.c || 0, D = lipsD(p, c, o.open), col = o.col || LIPC, w = o.sw || 4, g = "";
  if (o.open) g += shape("M-200 " + c + " C-120 " + -o.open + " 120 " + -o.open + " 200 " + c + " C120 " + f(o.open + 14) + " -120 " + f(o.open + 14) + " -200 " + c + " Z", "#6e2a2c", false, w);
  g += shape(D.u, col, false, w) + shape(D.l, col, false, w);
  g += '<path d="' + D.u + '" fill="' + LIPD + '" opacity=".28"/>';
  for (var i = -5; i <= 5; i++) { if (!i) continue; g += P_("M" + i * 30 + " " + f(16 + (o.open || 0)) + " q" + i * 1.6 + " " + f(D.hl * 0.36) + " " + i * 1.2 + " " + f(D.hl * 0.62), LIPD, w * 0.5, ' opacity=".45"') + P_("M" + i * 28 + " " + f(-6 - (o.open || 0)) + " q" + i + " " + f(-D.hu * 0.22) + " " + i * 1.4 + " " + f(-D.hu * 0.42), LIPD, w * 0.5, ' opacity=".45"'); }
  g += P_("M-70 " + f(D.hl * 0.62 + (o.open || 0)) + " C-30 " + f(D.hl * 0.78 + (o.open || 0)) + " 20 " + f(D.hl * 0.78 + (o.open || 0)) + " 56 " + f(D.hl * 0.64 + (o.open || 0)), "#fbe3dc", w * (1.6 + 1.6 * p), ' opacity=".75"');
  if (o.patch) g += clipD(D.u + " " + D.l, o.patch);
  return G(x, y, s, g + (o.ex ? o.ex(D) : ""));
}
// ── الست رقم ٢ من قدام (الأصل بين العينين). o: gx gy lid brow، p امتلاء الشفايف، red احمرار حواليها، c، open، patch، ex ──
function wF(x, y, s, t, o) {
  o = o || {}; var g = "", l = o.lid || 0, br = o.brow || 0, sw = 4 * Math.sin(t * 1.5), bl = Math.sin(t * 1.1 + 1) > 0.985 ? 0.9 : l;
  // شعر طويل مفرود نازل ورا الكتاف
  g += shape("M0 -276 C-140 -280 -214 -180 -210 -40 C-212 120 " + f(-222 + sw) + " 300 " + f(-214 + sw) + " 640 L" + f(214 - sw) + " 640 C" + f(222 - sw) + " 300 212 120 210 -40 C214 -180 140 -280 0 -276 Z", HR3, true, 3.4);

  g += shape("M-280 620 C-270 440 -180 380 -76 356 L76 356 C180 380 270 440 280 620 L280 1100 L-280 1100 Z", SW3, true, 3.4);
  g += shape("M-54 214 L-60 352 C-50 400 -20 436 0 470 C20 436 50 400 60 352 L54 214 Z", SKINS, false, 3) + shape("M-62 340 L-100 366 L-34 470 L0 500 L0 468 C-30 430 -56 392 -62 340 Z M62 340 L100 366 L34 470 L0 500 L0 468 C30 430 56 392 62 340 Z", SW3D, false, 3);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M150 60 C186 120 " + f(204 + sw * d) + " 300 " + f(190 + sw * d) + " 610 C168 630 140 628 122 606 C138 430 150 300 128 190 Z", HR3, true, 3) + P_("M164 130 C182 260 178 420 166 600 M150 200 C160 330 156 460 144 600", HR3L, 3) + '</g>'; });
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M162 -14 C190 -36 206 -14 198 20 C193 54 180 72 162 62 Z", SKINB, false, 3) + circle(180, 74, 12, "#f8f3e6", false, 2.6) + circle(176, 70, 3.4, "#fff", false, 0) + '</g>'; });
  g += shape("M-166 -70 C-176 40 -166 120 -122 190 C-84 244 -40 272 0 272 C40 272 84 244 122 190 C166 120 176 40 166 -70 C158 -204 -158 -204 -166 -70 Z", SKINB, false, 3.4);
  g += '<path d="M166 -70 C176 40 166 120 122 190 C84 244 40 272 0 272 C64 246 126 164 136 -30 Z" fill="#dc9f7b" opacity=".28"/><ellipse cx="-100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/><ellipse cx="100" cy="92" rx="34" ry="24" fill="#ee8f7c" opacity=".32"/>';
  g += shape("M-172 -10 C-200 -150 -140 -262 10 -262 C150 -258 200 -150 172 -10 C166 -80 146 -130 86 -178 C40 -120 -60 -92 -126 -84 C-150 -70 -164 -44 -172 -10 Z", HR3, true, 3.2) + P_("M86 -178 C50 -150 -20 -138 -90 -128 M96 -206 C40 -226 -40 -214 -110 -176 M110 -190 C136 -160 152 -120 158 -80", HR3L, 4) + P_("M60 -210 C20 -190 -50 -170 -120 -140", HR3D, 3.4);
  [-1, 1].forEach(function (d) { g += P_("M" + d * 120 + " " + f(-46 + 6 * br) + " C" + d * 98 + " " + f(-76 + 2 * br) + " " + d * 62 + " " + f(-74 - 4 * br) + " " + d * 40 + " " + f(-58 - 16 * br), HR3D, 8.5); });
  g += eyeF(-78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 }) + eyeF(78, 0, o.gx || 0, o.gy || 0, bl, { ghost: 0 });
  if (bl < 0.9) [-1, 1].forEach(function (d) { var yy = 44 * bl; g += P_("M" + d * 142 + " " + f(-4 + yy * 0.3) + " l" + d * 14 + " -12 M" + d * 130 + " " + f(-18 + yy * 0.7) + " l" + d * 12 + " -14 M" + d * 114 + " " + f(-28 + yy) + " l" + d * 8 + " -14", INK, 4); });
  g += P_("M-6 40 C-10 62 -24 78 -20 90 C-10 101 10 101 20 90 C24 80 16 74 12 66", INK, 2.8) + P_("M-11 92 q5 -5 8 2 M11 92 q-5 -5 -8 2", INK, 2);
  if (o.red) g += op(o.red, '<ellipse cx="0" cy="162" rx="' + f(88 + 3 * Math.sin(t * 5)) + '" ry="52" fill="#d8483c" opacity=".3"/>');
  g += lipsF(0, 164, 0.27, { p: o.p || 0, c: o.c == null ? -16 : o.c, open: o.open, col: o.lcol, patch: o.patch, sw: 9 });
  return G(x, y, s, g + (o.ex || ""));
}

// ── سلسلة حمض الهيالورونيك: خيط بحبات متبادلة ──
function chain(P, n, r, k, col) { k = k == null ? 1 : clamp(k); if (k <= 0) return ""; var Q = [], s = "", i, m = 26; for (i = 0; i <= m; i++) Q.push(along(P, i / m * k)); s += P_(poly(Q), INK, r * 1.05) + P_(poly(Q), col || BLUE, r * 0.62); for (i = 0; i < n; i++) if (i / (n - 1) <= k) { var q = along(P, i / (n - 1)); s += i % 2 ? circle(q[0], q[1], r, "#f0b25a", false, r * 0.22) : hex(q[0], q[1], r * 1.12, "#7fb3d5", r * 0.22); } return s; }
function hex(x, y, r, col, w) { var P = []; for (var i = 0; i < 6; i++) P.push([x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]); return shape(poly(P) + " Z", col, false, w); }
function wavy(x0, x1, y, amp, wl, ph) { var P = []; for (var i = 0; i <= 24; i++) { var x = lerp(x0, x1, i / 24); P.push([x, y + amp * Math.sin(x / wl + ph)]); } return P; }
// مقص الإنزيم: وش مبتسم على شكل باك-مان أخضر بيقفل بقه
function enz(x, y, s, t, rot, open) { var a = (open == null ? 0.18 + 0.3 * Math.abs(Math.sin(t * 7)) : open) * 1.6, r = 34, c = Math.cos(a), n = Math.sin(a); return G(x, y, s, '<path d="M0 0 L' + f(r * c) + ' ' + f(-r * n) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(r * c) + ' ' + f(r * n) + ' Z" fill="' + ENZ + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + '<path d="M-22 10 a24 24 0 0 0 18 15" stroke="#b9d28a" stroke-width="5" fill="none" stroke-linecap="round"/>' + circle(-4, -17, 5, INK, false, 0), rot || 0); }
// ── شبكة الجل: 5 خيوط ووصلات. o: x وصلات 0..1، cut تقطيع 0..1، wat مية 0..1، sep تباعد الخيوط ──
var NY = [-128, -64, 0, 64, 128];
function net(x, y, s, t, o) {
  o = o || {}; var g = "", X = o.x == null ? 1 : o.x, cut = o.cut || 0, wat = o.wat || 0, i, j, hw = o.hw || 210;
  function yy(i, px) { return NY[i] * (1 + 0.12 * (o.puff || 0)) + 13 * Math.sin(px / 46 + i * 1.9 + t * (X > 0.9 && !cut ? 0.5 : 1.3)); }
  if (o.gel) g += op(o.gel, '<path d="M-' + (hw + 34) + ' -20 C-' + (hw + 40) + ' -170 -120 -196 0 -190 C130 -196 ' + (hw + 44) + ' -160 ' + (hw + 34) + ' 0 C' + (hw + 40) + ' 160 120 194 0 190 C-130 196 -' + (hw + 46) + ' 150 -' + (hw + 34) + ' -20 Z" fill="' + GEL + '" fill-opacity=".6" stroke="' + GELD + '" stroke-width="6"/>' + P_("M-150 -150 C-90 -172 -20 -174 40 -170", "#fff", 10));
  for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) { if ((i + j) % 2) continue; var k = pop(clamp(X * 13 - (i * 3 + j / 2)) * 0.4), kc = clamp(cut * 14 - hash(i * 7 + j) * 8.5); if (k <= 0 || kc >= 1) continue; var px = -hw + 30 + j * (2 * hw - 60) / 5, a = yy(i, px), b = yy(i + 1, px); g += op(1 - kc, line(px, a, px, lerp(a, b, clamp(k)), INK, 13) + line(px, a, px, lerp(a, b, clamp(k)), ORANGE, 8)); }
  for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) { var q = clamp(cut * 9 - hash(i * 5 + j + 40) * 7), x0 = -hw + j * 2 * hw / 6, x1 = x0 + 2 * hw / 6 - (cut > 0 ? 12 * clamp(cut * 6 - i) : 0), P = []; if (q >= 1) continue; for (var m = 0; m <= 4; m++) { var pxx = lerp(x0, x1, m / 4); P.push([pxx, yy(i, pxx) + q * 40]); } g += op(1 - q, chain(P, 4, 8.5)); }
  if (wat > 0) for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) { var kw = clamp(wat * 20 - (i * 5 + j)); if (kw <= 0 || (cut && hash(i + j * 3) < cut * 1.2)) continue; var wx = -hw + 60 + j * (2 * hw - 90) / 4.4 + (i % 2) * 16, wy = (yy(i, wx) + yy(i + 1, wx)) / 2; g += dropS(wx, wy + 2, 0.62 * kw * (1 + 0.06 * Math.sin(t * 4 + i + j)), WAT); }
  return G(x, y, s, g);
}

// ══ قطاع الشفتين من الجنب، الوش لليمين. o: v انتفاخ 0..1.2، g حجم الجل 0..1، ves توسيع الشعيرات، fl سوايل، red، wat، hole، rad ══
function UPL(v) { return [[300, 232], [400, 236], [446, 262], [440, 322], [452, 384], [476 + 12 * v, 430 - 8 * v], [522 + 48 * v, 452 - 20 * v], [548 + 78 * v, 502 - 8 * v], [538 + 68 * v, 550 + 12 * v], [498 + 32 * v, 576 + 14 * v], [440, 580 + 8 * v], [396, 560], [372, 480], [356, 380], [336, 290]]; }
function LOL(v) { return [[398, 604], [440, 598 + 8 * v], [498 + 30 * v, 604 + 12 * v], [532 + 58 * v, 640 + 8 * v], [526 + 54 * v, 690 + 14 * v], [480 + 16 * v, 734 + 8 * v], [440, 780], [438, 824], [472, 890], [492, 970], [470, 1060], [440, 1180], [320, 1180], [334, 900], [352, 780], [374, 690]]; }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
function GC(v) { return [496 + 46 * v, 508 - 2 * v]; }     // مركز الجل في الشفة اللي فوق
function gelB(x, y, r, t) { var P = []; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, q = r * (1 + 0.1 * Math.sin(i * 2.3 + t * 1.4)); P.push([x + Math.cos(a) * q * 1.12, y + Math.sin(a) * q * 0.92]); } var d = closed(P), s = '<path d="' + d + '" fill="' + GEL + '" fill-opacity=".93" stroke="' + GELD + '" stroke-width="3.4"/>', n = ""; for (i = -4; i <= 4; i++) n += P_(poly(wavy(x - r * 1.3, x + r * 1.3, y + i * r * 0.27, r * 0.05, r * 0.2, i + t * 0.6)), BLUE, 2) + (i < 4 ? [-3, -1, 1, 3].map(function (j) { var xx = x + (j + (i & 1)) * r * 0.28; return line(xx, y + i * r * 0.27, xx, y + (i + 1) * r * 0.27, ORANGE, 2); }).join("") : ""); return s + clipD(d, n) + P_("M" + f(x - r * 0.62) + " " + f(y - r * 0.46) + " q" + f(r * 0.2) + " " + f(-r * 0.22) + " " + f(r * 0.46) + " " + f(-r * 0.24), "#fff", 4.4); }
var CAPS = function (v) { return [[[425, 545], [452, 556], [486 + 22 * v, 556 + 10 * v], [520 + 50 * v, 536 + 6 * v]], [[425, 545], [440, 520], [454 + 4 * v, 470], [500 + 40 * v, 464 - 16 * v], [528 + 60 * v, 488 - 10 * v]], [[428, 640], [462, 636], [498 + 30 * v, 634 + 10 * v]], [[428, 640], [452, 680], [492 + 20 * v, 700 + 8 * v]]]; };
function lipSec(t, o) {
  o = o || {}; var v = o.v || 0, U = UPL(v), L = LOL(v), du = closed(U), dl = closed(L), s = paper() + bgC("#e3edee"), i, gw = o.g || 0;
  // المناخير والوش من ورا
  s += shape("M-300 -400 H470 C470 -200 500 -60 566 60 C612 120 616 176 572 206 C530 226 488 214 446 262 C400 290 330 250 300 232 L-300 260 Z", SKINB, true, 3.4) + P_("M552 178 C536 164 508 168 500 190", INK, 3.4);
  // تجويف الفم والعضم والسنان
  s += R(-300, 236, 640, 960, "#a8545a", 0) + shape("M-300 232 H330 C346 300 352 360 340 402 L250 402 C200 380 100 392 -300 392 Z", "#e58f8b", true, 3) + shape("M-300 232 H286 L300 352 L262 372 L-300 330 Z", BONE, true, 2.4);
  s += shape("M-300 1200 V800 C60 790 200 812 244 800 L336 800 C350 880 340 1000 330 1200 Z", "#e58f8b", true, 3) + shape("M-300 1200 V880 L286 860 L304 1200 Z", BONE, true, 2.4);
  s += shape("M-300 640 C-60 560 120 566 210 610 C250 640 230 700 170 730 C60 770 -140 780 -300 780 Z", "#d9767a", true, 3);
  s += shape("M250 392 C276 372 318 376 340 398 C362 470 366 560 356 604 C346 618 330 616 322 602 C300 540 262 470 250 392 Z", "#fdfaf0", true, 3) + shape("M256 806 C276 826 318 824 334 800 C350 740 348 660 338 622 C328 612 314 614 308 628 C290 690 262 740 256 806 Z", "#fdfaf0", true, 3);
  // الشفتين
  [[du, U, 0], [dl, L, 1]].forEach(function (q) {
    s += '<path d="' + q[0] + '" fill="#f6cfa8" stroke="' + INK + '" stroke-width="4"/>';
    var inn = "", lo = q[2];
    for (i = 0; i < 26; i++) { var fy = lo ? 760 + hash(i) * 420 : 246 + hash(i) * 180; inn += '<circle cx="' + f((lo ? 400 : 400) + hash(i + 5) * 70 - 14) + '" cy="' + f(fy) + '" r="' + f(8 + 6 * hash(i + 9)) + '" fill="#f7dc96" stroke="#d9b45e" stroke-width="1.8"/>'; }
    var M = lo ? [[384, 1100], [392, 900], [402, 780], [420, 700], [452, 660]] : [[362, 240], [386, 340], [404, 430], [428, 494], [462, 520]];
    inn += P_(smooth(M), INK, 45) + P_(smooth(M), MUSM, 40); for (i = -1; i <= 1; i++) inn += '<g transform="translate(' + i * 11 + ' 0)">' + P_(smooth(M), "#9c4438", 2.4) + '</g>';
    if (o.red) inn += '<circle cx="' + f(510 + 40 * v) + '" cy="' + (lo ? 670 : 510) + '" r="' + f(130 + 6 * Math.sin(t * 5)) + '" fill="#e0402f" opacity="' + f(0.3 * o.red) + '"/>';
    if (o.fl) for (i = 0; i < 46; i++) { var a = hash(i) * 6.283, r = 18 + 90 * ((hash(i + 3) + t * 0.12) % 1); inn += op(o.fl * 0.9, circle((lo ? 500 : 505) + 40 * v + Math.cos(a) * r, (lo ? 668 : 512) + Math.sin(a) * r * 0.62, 5 + 3 * hash(i + 8), i % 4 ? "#f7e3a0" : WAT, false, 1.4)); }
    s += clipD(q[0], inn + P_(q[0], "#eaa58b", 24) + P_(poly(lo ? q[1].slice(1, 6) : q[1].slice(5, 11)), LIPC, 0.1));
    s += clipD(q[0], P_(smooth(lo ? q[1].slice(0, 6) : q[1].slice(5, 12)), LIPC, 38) + P_(smooth(lo ? q[1].slice(11).concat([q[1][0]]) : q[1].slice(11)), "#d98482", 26));
    s += '<path d="' + q[0] + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  });
  // شعيرات وشريان
  var wv = 5 + 7 * (o.ves || 0); CAPS(v).forEach(function (P, j) { s += P_(smooth(P), INK, wv + 3.4) + P_(smooth(P), "#d8483c", wv); if (o.fl || o.ves) s += flow(P, t, 4, "#f3a49a", 0.5, 2.6 + 1.6 * (o.ves || 0)); });
  [[425, 545], [428, 640]].forEach(function (q) { s += circle(q[0], q[1], 17, "#b8362c", false, 3.4) + circle(q[0], q[1], 9 + Math.sin(t * 6) * 1.4, "#ef7a68", false, 0); });
  if (gw > 0) { var c = GC(v), c2 = [488 + 44 * v, 672 + 6 * v]; if (o.wat) for (i = 0; i < 16; i++) { var wa = i / 16 * 6.283 + 0.2, wp = (t * 0.5 + hash(i)) % 1, rr = lerp(105, 30, wp); s += op(o.wat * Math.sin(wp * Math.PI), dropS(c[0] + Math.cos(wa) * rr, c[1] + Math.sin(wa) * rr * 0.72, 0.42, WAT)); } s += gelB(c[0], c[1], 40 * gw * (1 + 0.42 * v), t); if (o.both) s += gelB(c2[0], c2[1], 33 * gw * (1 + 0.42 * v), t + 2); }
  if (o.hole) { var h = HP3(v); s += circle(h[0], h[1], 26 + 9 * Math.sin(t * 7), "none", false, 0) + '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(24 + 9 * Math.abs(Math.sin(t * 4))) + '" fill="none" stroke="#d8382c" stroke-width="6" opacity=".85"/>' + circle(h[0], h[1], 7, "#8c1f1a", false, 2.4); }
  return s;
}
function HP3(v) { return [522 + 48 * v, 452 - 20 * v]; }   // مكان دخول الإبرة
// ── سرنجة الفيلر: الطرف (0,0) والجسم لفوق. k نسبة اللي اتحقن، glove إيد الدكتور ──
function syG(x, y, s, rot, k, o) {
  o = o || {}; var L = 130 * (1 - k), g = line(0, 0, 0, -92, INK, 6.4) + line(0, -4, 0, -92, "#c9ced3", 2.6) + shape("M-9 -92 L-15 -122 H15 L9 -92 Z", o.col || "#e39a3b", false, 2.8) + R(-24, -282, 48, 162, "#f2f8fa", 3.2, 7) + R(-20, -126 - L, 40, L, o.liq || GEL, 0) + P_("M-12 " + f(-132 - L * 0.8) + " V-136", "#fff", 5) + R(-20, -138 - L, 40, 13, INK, 0) + line(0, -138 - L, 0, -322 - L * 0.8, "#aab2b8", 11) + R(-30, -334 - L * 0.8, 60, 14, "#aab2b8", 2.8, 6) + R(-42, -290, 84, 13, "#aab2b8", 2.8, 6);
  for (var i = 0; i < 5; i++) g += line(8, -146 - i * 26, 22, -146 - i * 26, INK, 2.4);
  if (o.glove) { g += shape("M34 -170 C70 -200 120 -230 190 -250 L260 -140 C190 -120 110 -110 60 -120 Z", GLOVE, true, 3.2) + [[-196, 0], [-226, 3], [-256, 8]].map(function (q) { return R(-34 + q[1], q[0], 82, 28, GLOVE, 3, 14); }).join("") + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), INK, 35) + P_("M60 -262 C50 -330 30 -350 4 " + f(-340 - L * 0.8), GLOVE, 29) + shape("M182 -262 L272 -128 L460 -230 L360 -390 Z", "#f3f0e6", true, 3.2); }
  return G(x, y, s, g, rot);
}
// ── شريان بالطول: o: plug سدة جل 0..1 (جوه)، sq ضغط من بره 0..1، stop الدم واقف 0..1، en إنزيم ──
function rbc(x, y, s, a) { return G(x, y, s, E(0, 0, 21, 14, "#d8382c", 3) + E(0, 0, 10, 5.4, "#a8261d", 0), a); }
function ves(y, t, o) {
  o = o || {}; var g = "", sq = o.sq || 0, H = 62, X = 350, i, top = [], bot = [], x;
  for (x = -80; x <= 720; x += 20) { var n = sq * 50 * Math.exp(-Math.pow((x - X) / 88, 2)); top.push([x, y - H + n]); bot.unshift([x, y + H - n * 0.15]); }
  var d = poly(top) + " " + poly(bot).replace("M", "L") + " Z";
  g += '<path d="' + d + '" fill="#f3b0a2" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + d + '" fill="#f3b0a2" stroke="#c4473a" stroke-width="23" stroke-linejoin="round"/>';
  var inn = "", st = o.stop || 0; for (i = 0; i < 26; i++) { var p = (hash(i * 3) + t * 0.32) % 1, xf = lerp(-90, 730, p), lim = X - 96, xs = lerp(-90, lim, hash(i * 3)) + 3 * Math.sin(t * 5 + i), px = lerp(xf, xs, st), yy = y + (hash(i + 20) - 0.5) * 78; if (sq > 0) yy = lerp(yy, y + 22, sq * Math.exp(-Math.pow((px - X) / 100, 2))); if (st > 0.5 && i > 21) continue; inn += rbc(px, yy, 0.86, 20 * Math.sin(i + t)); }
  g += clipD(d, inn); if (o.plug > 0) g += clipD(d, G(X, y, 1, G(0, 0, 1, '<g transform="scale(' + f(1.55 * (0.4 + 0.6 * o.plug)) + ' ' + f(0.4 + 0.6 * o.plug) + ')">' + gelB(0, 0, 70, t) + '</g>')));
  if (sq > 0) g += op(sq * 2, gelB(X, lerp(y - 190, y - 104, sq), 84, t));
  return g;
}
function tissue() { var s = paper() + bgC("#f7d3b4"), i; for (i = 0; i < 40; i++) s += '<path d="M' + f(-60 + hash(i) * 740) + ' ' + f(hash(i + 60) * 1050) + ' q30 -18 64 0 q30 16 60 -2" stroke="#e3a583" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'; return s; }
// ── بقرة من قدام ──
function cow(x, y, s, t) {
  var e = 6 * Math.sin(t * 2.4), g = "", bl = Math.sin(t * 1.3) > 0.97 ? 0.95 : 0.12;
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M96 -176 C120 -230 170 -250 190 -300 C214 -240 190 -170 130 -146 Z", "#efe4c6", true, 3.4) + G(120, -110, 1, shape("M0 0 C40 -44 120 -46 160 -8 C130 40 50 46 0 30 Z", d > 0 ? "#fbf7ec" : "#4a3428", true, 3.4) + shape("M24 6 C54 -20 100 -22 128 -4 C100 20 54 24 24 14 Z", "#eba99a", false, 2), e) + '</g>'; });
  g += shape("M-130 -170 C-60 -206 60 -206 130 -170 C150 -80 128 40 112 130 C100 210 -100 210 -112 130 C-128 40 -150 -80 -130 -170 Z", "#fbf7ec", true, 3.6) + shape("M-130 -170 C-90 -192 -50 -196 -30 -194 C-14 -120 -20 -40 -60 10 C-90 30 -124 10 -134 -30 C-146 -90 -142 -140 -130 -170 Z", "#4a3428", true, 3);
  g += shape("M-26 -196 C-10 -232 30 -226 34 -194 C22 -168 -10 -166 -26 -196 Z", "#c9a06a", true, 2.8);
  g += shape("M-124 110 C-110 60 110 60 124 110 C140 190 80 226 0 226 C-80 226 -140 190 -124 110 Z", "#eeb0a2", true, 3.6) + E(-52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(16 -52 126)"') + E(52, 126, 17, 24, "#8a4c46", 3, ' transform="rotate(-16 52 126)"') + P_("M-54 186 C-20 204 20 204 54 186", INK, 4);
  return G(x, y, s, g + eyeC(-76, -52, 0.62, bl) + eyeC(76, -52, 0.62, bl));
}
function eyeC(x, y, s, l) { var d = "M-58 0 C-46 -52 46 -52 58 0 C46 44 -46 44 -58 0 Z"; return G(x, y, s, clipD(d, '<rect x="-70" y="-60" width="140" height="120" fill="#fbf8f0"/>' + E(0, 0, 40, 36, "#4a2c1a", 3) + E(0, 0, 25, 13, "#120d0a", 0) + circle(13, -14, 8, "#fff", false, 0) + '<rect x="-70" y="-60" width="140" height="' + f(20 + 90 * l) + '" fill="#c9a488" stroke="' + INK + '" stroke-width="3"/>') + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="7"/>' + P_("M-50 -28 l-14 -14 M-28 -40 l-8 -18 M50 -28 l14 -14 M28 -40 l8 -18", INK, 5)); }
// ── ديك من الجنب، وشه لليمين ──
function rooster(x, y, s, t, glow) {
  var b = 7 * Math.sin(t * 5), g = "", C = ["#2f6f62", "#3f8f7a", "#c4532c", "#e39a3b", "#274a66"];
  C.forEach(function (c, i) { var d = "M-120 -40 C-200 " + (-150 - i * 26) + " " + (-300 + i * 24) + " " + (-190 - i * 22 + b) + " " + (-330 + i * 30) + " " + (-40 - i * 46 + b); g += P_(d, INK, 40) + P_(d, c, 33); });
  g += P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", INK, 15) + P_("M-20 90 V190 M-20 190 l34 14 M-20 190 l-26 14 M30 90 V190 M30 190 l34 14 M30 190 l-26 14", "#e3a03a", 9);
  g += shape("M-150 -30 C-130 60 -40 124 40 104 C120 84 150 0 140 -90 L50 -120 C10 -60 -80 -30 -150 -30 Z", "#a8502e", true, 3.6) + shape("M-100 0 C-60 -40 20 -40 50 0 C30 50 -50 70 -96 40 Z", "#2f6f62", true, 3.2) + P_("M-60 14 q26 24 56 8 M-30 -4 q26 20 54 4", "#8fc3b0", 4);
  var h = shape("M46 -60 C30 -150 40 -220 90 -240 C140 -240 150 -190 146 -140 C160 -90 150 -40 130 -10 C100 20 60 0 46 -60 Z", "#e3a03a", true, 3.6) + P_("M66 -60 q10 40 30 50 M86 -90 q10 60 30 80 M110 -100 q6 50 18 70", "#a8671e", 4);
  if (glow) h += '<circle cx="104" cy="-290" r="' + f(120 + 10 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>';
  h += shape("M48 -226 C30 -270 40 -300 54 -312 C60 -290 70 -286 76 -286 C74 -320 88 -342 100 -350 C104 -322 112 -310 118 -306 C124 -330 138 -342 150 -344 C148 -316 152 -304 156 -298 C166 -310 176 -312 184 -310 C182 -274 166 -240 150 -228 Z", "#d8382c", true, 3.6);
  h += shape("M56 -210 C60 -250 150 -260 160 -206 C164 -170 130 -152 100 -156 C70 -160 54 -180 56 -210 Z", "#e8b04a", false, 3.4) + shape("M156 -214 L206 -196 L154 -182 Z", "#f0c64a", false, 3.4) + shape("M132 -176 C156 -172 160 -130 144 -112 C126 -120 120 -160 132 -176 Z", "#d8382c", true, 3.2) + circle(122, -212, 13, "#fff", false, 3) + circle(125, -212, 6, INK, false, 0);
  return G(x, y, s, g + G(0, 0, 1, h, 3 * Math.sin(t * 5)));
}
function dayC(x, y, s, txt, k, top) { return cal(x, y, s, txt, k, top); }
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", SWTD, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], SWTD, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], SWT, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], SWTD, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], SWT, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], SWTD, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], SWT, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والشعر: بوب مموّج نحاسي لحد الكتف
  var h = "";
  h += '<path d="M-50 -470 C-60 -540 20 -566 50 -520 C64 -498 60 -470 50 -452 L40 -410 C30 -396 10 -398 4 -412 L-34 -404 C-56 -414 -66 -440 -50 -470 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += R(-6, -444, 18, 40, SKINB, 2);
  h += shape("M10 -514 C36 -516 48 -494 46 -470 C46 -452 36 -436 18 -436 C6 -436 0 -450 0 -470 C0 -494 2 -512 10 -514 Z", SKINB, false, 2.2);
  h += '<path d="M46 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-36 -500 C-20 -540 30 -546 48 -510 C30 -520 18 -514 8 -502 C2 -486 -10 -478 -22 -474 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M-44 -470 q10 14 0 28 q-8 14 4 26 M-26 -468 q8 14 0 28 q-6 12 4 22" stroke="' + HR4D + '" stroke-width="2.4" fill="none"/>';
  h += circle(-2, -466, 8, SKINB, false, 1.8) + '<circle cx="-2" cy="-452" r="7" fill="none" stroke="#d8b04a" stroke-width="2.6"/>';
  h += '<path d="M-24 -404 C0 -390 30 -392 40 -404 L40 -394 C30 -380 -6 -380 -26 -394 Z" fill="' + SWTD + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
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
// وش الست رقم ٢ من الأمام، مرسوم من جديد بتظليل ناعم (المشهدين 0 و4)
function lwk(s, k) { return s.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(3) + '"'; }); }
var BDEFS = '<defs><radialGradient id="bSkin" cx=".45" cy=".42" r=".68"><stop offset="0" stop-color="#fbdcc3"/><stop offset=".62" stop-color="#f4c8a8"/><stop offset="1" stop-color="#dfa27f"/></radialGradient>'
  + '<linearGradient id="bNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9170"/><stop offset=".45" stop-color="#eebb99"/><stop offset="1" stop-color="#f4c8a8"/></linearGradient>'
  + '<linearGradient id="bHair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f1410"/><stop offset=".3" stop-color="#4a3022"/><stop offset=".55" stop-color="#2b1d16"/><stop offset=".8" stop-color="#4a3022"/><stop offset="1" stop-color="#1f1410"/></linearGradient>'
  + '<linearGradient id="bBl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9676f"/><stop offset=".5" stop-color="#d98b91"/><stop offset="1" stop-color="#b9676f"/></linearGradient>'
  + '<linearGradient id="bTr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b59e75"/><stop offset=".5" stop-color="#d8c39c"/><stop offset="1" stop-color="#b59e75"/></linearGradient>'
  + '<radialGradient id="bCheek"><stop offset="0" stop-color="#ee7f6c" stop-opacity=".5"/><stop offset="1" stop-color="#ee7f6c" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bShade"><stop offset="0" stop-color="#b86f50" stop-opacity=".5"/><stop offset="1" stop-color="#b86f50" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bLight"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="bIris"><stop offset="0" stop-color="#2a170c"/><stop offset=".5" stop-color="#8a5630"/><stop offset=".85" stop-color="#a86f3e"/><stop offset="1" stop-color="#4a2a15"/></radialGradient>'
  + '<linearGradient id="bLipU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8737a"/><stop offset="1" stop-color="#a9444f"/></linearGradient>'
  + '<linearGradient id="bLipL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c75c66"/><stop offset=".55" stop-color="#e4868b"/><stop offset="1" stop-color="#bf5661"/></linearGradient>'
  + '<radialGradient id="bIn"><stop offset="0" stop-color="#ffd9cf"/><stop offset="1" stop-color="#f0a09b"/></radialGradient>'
  + '<radialGradient id="bGel" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f2fdff"/><stop offset=".45" stop-color="#a4e0ec"/><stop offset="1" stop-color="#4fa9c2"/></radialGradient></defs>';
function el(x, y, a, b, id, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#' + id + ')"' + (o != null ? ' opacity="' + f(o) + '"' : "") + '/>'; }
function fp(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o != null ? ' opacity="' + o + '"' : "") + '/>'; }
function fs(d, c, w, col) { return '<path d="' + d + '" fill="' + c + '" stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linejoin="round"/>'; }
// الشفايف: p امتلاء، see شفافية، gel كمية الفيلر جوه (الأبعاد حوالين مركز الشفايف)
function lipsB(p, see, gel, t) {
  var W = 60 + 5 * p, U = 19 + 13 * p, L = 24 + 17 * p, s = "", i;
  var mid = "C" + f(-W * 0.6) + " 1 " + f(-W * 0.3) + " -4 -14 -1 C-6 1 -4 4 0 4 C4 4 6 1 14 -1 C" + f(W * 0.3) + " -4 " + f(W * 0.6) + " 1 " + f(W) + " 0";
  var dim = "C" + f(W * 0.6) + " 1 " + f(W * 0.3) + " -4 14 -1 C6 1 4 4 0 4 C-4 4 -6 1 -14 -1 C" + f(-W * 0.3) + " -4 " + f(-W * 0.6) + " 1 " + f(-W) + " 0";
  var top = "C" + f(-W * 0.72) + " " + f(-U * 0.5) + " " + f(-W * 0.42) + " " + f(-U) + " -15 " + f(-U) + " C-8 " + f(-U) + " -5 " + f(-U * 0.78) + " 0 " + f(-U * 0.76) + " C5 " + f(-U * 0.78) + " 8 " + f(-U) + " 15 " + f(-U) + " C" + f(W * 0.42) + " " + f(-U) + " " + f(W * 0.72) + " " + f(-U * 0.5) + " " + f(W) + " 0";
  var dU = "M" + f(-W) + " 0 " + top + " " + dim + " Z", dL = "M" + f(-W) + " 0 " + mid + " C" + f(W * 0.74) + " " + f(L * 0.7) + " " + f(W * 0.4) + " " + f(L * 1.06) + " 0 " + f(L * 1.06) + " C" + f(-W * 0.4) + " " + f(L * 1.06) + " " + f(-W * 0.74) + " " + f(L * 0.7) + " " + f(-W) + " 0 Z";
  s += el(0, L * 1.06 + 9, 40, 11, "bShade", 0.75) + fs(dU, "url(#bLipU)", 1.5, "#7d2f38") + fs(dL, "url(#bLipL)", 1.5, "#7d2f38");
  var cr = ""; for (i = -3; i <= 3; i++) if (i) cr += P_("M" + i * 10 + " 6 q" + f(i * 0.9) + " " + f(L * 0.3) + " " + f(i * 0.4) + " " + f(L * 0.62) + " M" + i * 10 + " -5 q" + f(i * 0.6) + " " + f(-U * 0.25) + " " + f(-i * 0.4) + " " + f(-U * 0.5), "#9a3a45", 0.8);
  s += op(0.35 * (1 - see), cr);
  if (see > 0) {
    var g = '<rect x="-80" y="-50" width="160" height="110" fill="url(#bIn)" opacity=".8"/>', v = "";
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var Y = q[1] < 0 ? -U * 0.4 : L * 0.45; v += P_("M" + q[0] * W * 0.95 + " " + q[1] * 1.5 + " C" + q[0] * 44 + " " + f(Y * 0.5) + " " + q[0] * 26 + " " + f(Y * 1.1) + " 0 " + f(Y * 0.8) + " M" + q[0] * 38 + " " + f(Y * 0.72) + " q" + -q[0] * 6 + " " + f(Y * 0.7) + " " + -q[0] * 14 + " " + f(Y * 0.8) + " M" + q[0] * 22 + " " + f(Y * 0.96) + " q" + -q[0] * 5 + " " + f(Y * 0.5) + " " + -q[0] * 13 + " " + f(Y * 0.5), "#d5483f", 1.5); });
    g += op(0.75, v);
    if (gel > 0) {
      var bl = function (d, k, hx, hy) { return '<path d="' + d + '" fill="url(#bGel)" fill-opacity=".92" stroke="#3f93a8" stroke-width="1.1" transform="translate(' + f(hx) + ' ' + f(hy) + ') scale(' + f(k) + ') translate(' + f(-hx) + ' ' + f(-hy) + ')"/>'; };
      var w = 1.2 * Math.sin(t * 3), kU = ease(clamp(gel * 1.9)), kV = ease(clamp(gel * 1.9 - 0.35)), kL = ease(clamp(gel * 1.7 - 0.45));
      [[1, kU], [-1, kV]].forEach(function (q) { if (q[1] <= 0) return; var m = q[0], X = function (x) { return f(m * x); }; g += bl("M" + X(7) + " " + f(-U * 0.44) + " C" + X(8) + " " + f(-U * 0.86 + w * 0.4) + " " + X(24) + " " + f(-U * 0.92) + " " + X(34) + " " + f(-U * 0.7) + " C" + X(44) + " " + f(-U * 0.5) + " " + X(51 + w) + " " + f(-U * 0.3) + " " + X(46) + " " + f(-U * 0.22) + " C" + X(34) + " " + f(-U * 0.16) + " " + X(8) + " " + f(-U * 0.2) + " " + X(7) + " " + f(-U * 0.44) + " Z", q[1], m * 27, -U * 0.5) + op(q[1], el(m * 24, -U * 0.68, 9, U * 0.09, "bLight")); });
      if (kL > 0) g += bl("M-46 " + f(L * 0.26) + " C-30 " + f(L * 0.16) + " 30 " + f(L * 0.16) + " 46 " + f(L * 0.26) + " C" + f(50 + w) + " " + f(L * 0.4) + " 30 " + f(L * 0.84) + " 0 " + f(L * 0.86 + w * 0.5) + " C-30 " + f(L * 0.84) + " " + f(-50 - w) + " " + f(L * 0.4) + " -46 " + f(L * 0.26) + " Z", kL, 0, L * 0.5) + op(kL, el(-12, L * 0.38, 20, L * 0.08, "bLight"));
    }
    s += op(see, clipD(dU, g) + clipD(dL, g)) + op(see, '<path d="' + dU + '" fill="none" stroke="#b34d58" stroke-width="2.6"/><path d="' + dL + '" fill="none" stroke="#b34d58" stroke-width="2.6"/>');
  }
  s += P_("M" + f(-W) + " 0 " + mid, "#6b242d", 2);
  return s + el(-4, L * 0.6, 24, L * 0.17, "bLight", 1 - 0.55 * see) + el(-15, -U * 0.72, 9, 2.6, "bLight", 0.8) + el(15, -U * 0.72, 9, 2.6, "bLight", 0.8);
}
function eyeB(d, gx, gy, bl) {   // d = ‎-1 شمال، 1 يمين
  var E_ = "M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", s = "", x = gx * 9 * d, y = gy * 5 - 3;
  s += el(0, -18, 50, 20, "bShade", 0.45);
  if (bl > 0.5) return '<g transform="scale(' + d + ' 1)">' + s + fp("M-40 7 C-28 -17 10 -25 42 -7 C28 15 -16 20 -40 7 Z", "#efbf9f") + P_("M-40 7 C-20 20 24 16 44 -6", "#1c1210", 4.4) + fp("M-38 -45 C-16 -56 18 -60 54 -36 C22 -51 -8 -47 -36 -38 C-41 -38 -42 -43 -38 -45 Z", "#3b261b") + '</g>';
  s += clipD(E_, '<rect x="-50" y="-34" width="100" height="64" fill="#fffaf4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="18.5" fill="url(#bIris)" stroke="#3a2010" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="7.6" fill="#120b08"/><circle cx="' + f(x + 6 * d) + '" cy="' + f(y - 6) + '" r="4.4" fill="#fff"/><circle cx="' + f(x - 6 * d) + '" cy="' + f(y + 6) + '" r="2" fill="#fff" opacity=".8"/>' + fp("M-50 -34 H50 V-6 C20 -20 -20 -16 -42 8 Z", "#6b3b28", 0.28)) + circle(-37, 6, 2.6, "#e79a8c", false, 0);
  s += fp("M-42 9 C-30 -20 10 -30 42 -10 C48 -9 54 -14 58 -20 C56 -8 50 -1 42 -3 C12 -19 -22 -12 -42 9 Z", "#1c1210") + P_("M30 -15 q8 -6 11 -14 M18 -20 q5 -7 6 -14 M5 -22 q2 -7 1 -13 M-9 -20 q-1 -6 -4 -11", "#1c1210", 1.8) + P_("M-30 12 C-10 20 20 17 40 -3", "#a56a50", 1.3) + P_("M-34 -9 C-18 -31 16 -37 44 -21", "#b87b5d", 1.7);
  s += fp("M-38 -45 C-16 -56 18 -60 54 -36 C22 -51 -8 -47 -36 -38 C-41 -38 -42 -43 -38 -45 Z", "#3b261b");
  return '<g transform="scale(' + d + ' 1)">' + s + '</g>';
}
function headB(t, o) {
  o = o || {}; var s = "", bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992 ? 1 : 0, sw = 3 * Math.sin(t * 1.4);
  [-1, 1].forEach(function (d) { s += el(d * 152, 116, 6, 6, "bLight") + circle(d * 151, 62, 8.5, "#fdf8ee", false, 1.4) + circle(d * 151 - 2.5, 59, 2.6, "#fff", false, 0); });
  s += fs("M0 -205 C-108 -205 -152 -120 -148 -30 C-146 40 -138 96 -108 150 C-80 198 -36 236 0 236 C36 236 80 198 108 150 C138 96 146 40 148 -30 C152 -120 108 -205 0 -205 Z", "url(#bSkin)", 2, "#8a5136");
  s += el(-86, 82, 46, 34, "bCheek") + el(86, 82, 46, 34, "bCheek") + el(0, 222, 46, 20, "bShade", 0.35) + el(0, -90, 70, 50, "bLight", 0.35);
  s += el(-24, 18, 11, 48, "bShade", 0.4) + el(24, 18, 11, 48, "bShade", 0.4) + el(0, 34, 9, 44, "bLight", 0.7) + el(0, 82, 26, 10, "bShade", 0.6) + el(1, 66, 11, 8, "bLight", 0.9);
  s += P_("M-23 74 C-29 66 -26 56 -19 55 M23 74 C29 66 26 56 19 55", "#a7654a", 1.8) + P_("M-9 82 C-4 86 4 86 9 82", "#a7654a", 1.7) + fp("M-20 77 C-16 71 -8 74 -8 80 C-12 83 -18 82 -20 77 Z M20 77 C16 71 8 74 8 80 C12 83 18 82 20 77 Z", "#7d4330");
  s += el(-5, 104, 3.5, 13, "bShade", 0.7) + el(5, 104, 3.5, 13, "bShade", 0.7);
  s += G(-70, 0, 1, eyeB(-1, o.gx || 0, o.gy || 0, bl)) + G(70, 0, 1, eyeB(1, o.gx || 0, o.gy || 0, bl)) + G(0, 146, 1, lipsB(o.p || 0, o.see || 0, o.gel || 0, t));
  if (o.sm) s += P_("M-60 146 q-7 -2 -10 -9 M60 146 q7 -2 10 -9", "#7d2f38", 2.4) + P_("M-78 128 q-7 12 -2 24 M78 128 q7 12 2 24", "#c98d6b", 1.8);
  // مقدمة الشعر: فرق في الجنب ونازل ناعم على الجنبين
  s += fs("M34 -218 C-70 -244 -172 -190 -172 -50 C-174 60 " + f(-186 + sw) + " 190 " + f(-190 + sw) + " 330 C-170 350 -146 340 -136 312 C-150 220 -138 130 -146 50 C-146 -20 -128 -70 -92 -104 C-50 -140 10 -160 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M34 -218 C120 -230 176 -170 172 -50 C174 60 " + f(186 + sw) + " 190 " + f(190 + sw) + " 330 C170 350 146 340 136 312 C150 220 138 130 146 50 C146 -30 128 -96 92 -136 C72 -158 44 -180 34 -218 Z", "url(#bHair)", 2, "#140d0a");
  s += op(0.6, P_("M20 -210 C-60 -200 -140 -140 -152 -30 C-158 80 " + f(-168 + sw) + " 200 " + f(-168 + sw) + " 310 M4 -196 C-50 -178 -112 -130 -134 -60 M48 -208 C110 -200 154 -130 158 -30 C162 80 " + f(168 + sw) + " 200 " + f(168 + sw) + " 310", "#8a5f42", 2.2));
  return s;
}
// الجزء العلوي: شعر ورا + رقبة + بلوزة
function bustB(t, o) {
  var sw = 3 * Math.sin(t * 1.4), s = BDEFS;
  s += fs("M0 -232 C-130 -238 -186 -160 -182 -30 C-184 120 " + f(-200 + sw) + " 280 " + f(-196 + sw) + " 520 L" + f(196 + sw) + " 520 C" + f(200 + sw) + " 280 184 120 182 -30 C186 -160 130 -238 0 -232 Z", "url(#bHair)", 2, "#140d0a");
  s += fs("M-56 170 L-60 300 C-90 340 -150 350 -190 370 L0 500 L190 370 C150 350 90 340 60 300 L56 170 Z", "url(#bNeck)", 2, "#8a5136");
  s += fs("M-64 312 C-120 344 -210 352 -248 400 C-262 450 -214 640 -206 740 C-206 800 -226 850 -236 900 L236 900 C226 850 206 800 206 740 C214 640 262 450 248 400 C210 352 120 344 64 312 C50 370 22 410 0 432 C-22 410 -50 370 -64 312 Z", "url(#bBl)", 2.2, "#5e2f34");
  s += fs("M-64 312 L-100 334 L-42 430 L0 474 L0 432 C-24 408 -52 368 -64 312 Z M64 312 L100 334 L42 430 L0 474 L0 432 C24 408 52 368 64 312 Z", "#a85c64", 1.8, "#5e2f34") + P_("M-24 318 C-40 312 -60 316 -78 330 M24 318 C40 312 60 316 78 330", "#b87b5d", 1.8) + P_("M0 474 V880", "#a85c64", 2) + [540, 640, 740, 840].map(function (y) { return circle(0, y, 6, "#f3dcd6", false, 1.4); }).join("");
  return s + (o && o.mid || "") + headB(t, o);
}
// الجسم كامل من الأمام
function bodyB(t, o) {
  var s = BDEFS, a = 8 * Math.sin(t * 1.6);
  s += fs("M-150 2560 C-190 2600 -196 2650 -150 2656 H-64 C-40 2650 -44 2600 -62 2560 Z M150 2560 C190 2600 196 2650 150 2656 H64 C40 2650 44 2600 62 2560 Z", "#f4efe4", 2.2);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-40 L-8 1300 H8 L40 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-134 2500 M140 1300 L134 2500 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  [-1, 1].forEach(function (d) { s += '<g transform="scale(' + d + ' 1)">' + fs("M264 1180 C262 1230 254 1276 262 1310 C270 1346 300 1346 312 1316 C326 1280 322 1230 316 1180 Z", "url(#bSkin)", 2, "#8a5136") + P_("M276 1330 V1284 M291 1336 V1284", "#b87b5d", 1.8) + fs("M206 372 C262 390 286 440 296 540 C312 760 " + f(326 + a) + " 980 " + f(326 + a * 0.6) + " 1192 L252 1192 C246 1000 236 820 214 640 Z", "url(#bBl)", 2.2, "#5e2f34") + P_("M253 1168 H" + f(326 + a * 0.6), "#a85c64", 3) + '</g>'; });
  return s + bustB(t, o);
}
// كاميرا بمحطات: [ثانية، س، ص، زوم]
function camK(u, K) { var i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; var a = K[i], b = K[i + 1], k = ease(clamp((u - a[0]) / (b[0] - a[0]))), z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k)), w = Math.abs(a[3] - b[3]) < 0.3 ? k : 1 - (1 / z - 1 / b[3]) / (1 / a[3] - 1 / b[3]); return [lerp(a[1], b[1], w), lerp(a[2], b[2], w), z]; }
function camG(c, sx, sy, inner) { return '<g transform="translate(' + f(sx) + ' ' + f(sy) + ') scale(' + c[2].toFixed(4) + ') translate(' + (-c[0]).toFixed(3) + ' ' + (-c[1]).toFixed(3) + ')">' + inner + '</g>'; }
// العيادة: حيطة ناعمة ورف وشباك
function clinicB() { return bgC("#d5e6e4") + R(-600, 740, 1840, 900, "#c3d8d6", 0) + line(-600, 740, 1240, 740, "#93b0ad", 3) + R(20, 190, 130, 180, "#eef7fa", 3, 8) + line(85, 190, 85, 370, INK, 2) + R(500, 230, 120, 96, "#fbf6ea", 3, 8) + R(548, 246, 24, 64, "#e25a4b", 0, 3) + R(528, 266, 64, 24, "#e25a4b", 0, 3); }
// ركبة من جوه: عضمتين بغضروف، وبينهم السايل
function kneeB(t) {
  var b = 5 * Math.sin(t * 5), s = fs("M-122 -70 C-150 -20 -150 50 -118 96 C-60 124 60 124 118 96 C150 50 150 -20 122 -70 C60 -96 -60 -96 -122 -70 Z", "#e79a8c", 4) + fs("M-108 " + f(-18 + b) + " C-122 10 -118 50 -100 66 C-50 80 50 80 100 66 C118 50 122 10 108 " + f(-18 + b) + " Z", "url(#bGel)", 3.4, "#3f93a8");
  s += fs("M-46 -260 L-52 -120 C-104 -108 -120 -58 -98 -18 C-76 14 -26 12 0 -14 C26 12 76 14 98 -18 C120 -58 104 -108 52 -120 L46 -260 Z", "#fbf3e2", 4) + P_("M-98 -18 C-76 14 -26 12 0 -14 C26 12 76 14 98 -18", "#8fc3d6", 10) + el(-30, -170, 14, 70, "bLight");
  s += fs("M-104 62 C-60 46 -20 52 0 44 C20 52 60 46 104 62 C112 92 70 110 54 128 L46 260 H-46 L-54 128 C-70 110 -112 92 -104 62 Z", "#fbf3e2", 4) + P_("M-100 62 C-60 46 -20 52 0 44 C20 52 60 46 100 62", "#8fc3d6", 10);
  return s;
}
// الست رقم ٢ من الأمام كاملة: الوش الناعم بتاع فيديو الفيلر، ودراعات بتتحرك، وكعب أو حافية
// o: l/r = [كوع, إيد] بإحداثيات الجسم · heel 0..1 · worry · sm · gx/gy
function armF(d, el_, ha) {
  var A0 = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]), e = [ha[0] - 14 * Math.cos(A0), ha[1] - 14 * Math.sin(A0)], B = function (w, c, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width=\'' + w + '\'' + (x || "") + "/>"; };
  var p = "M" + d * 226 + " 452 Q" + f(el_[0]) + " " + f(el_[1]) + " " + f(e[0]) + " " + f(e[1]), a = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]) * 180 / Math.PI;
  var hand = '<g transform="translate(' + f(ha[0]) + ' ' + f(ha[1]) + ') rotate(' + f(a) + ') scale(1 ' + (d * (ha[1] < 700 ? -1 : 1)) + ')">'
    + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", "url(#bSkin)", 2, "#8a5136") + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", "url(#bSkin)", 2, "#8a5136") + P_("M74 -20 H116 M74 -5 H118 M74 11 H112", "#b87b5d", 1.7) + '</g>';
  var nx = -Math.sin(A0) * 52, ny = Math.cos(A0) * 52, cap = '<circle cx="' + d * 226 + '" cy="452" r="';
  return G(ha[0], ha[1], 1.18, G(-ha[0], -ha[1], 1, hand)) + cap + '55" fill="#5e2f34"/>' + B(110, "#5e2f34") + cap + '50" fill="#cc7c83"/>' + B(100, "#cc7c83") + B(34, "#dc979c", ' opacity=".45"')
    + P_("M" + f(e[0] + nx) + " " + f(e[1] + ny) + " L" + f(e[0] - nx) + " " + f(e[1] - ny), "#5e2f34", 4) + P_("M" + f(e[0] + nx - 26 * Math.cos(A0)) + " " + f(e[1] + ny - 26 * Math.sin(A0)) + " L" + f(e[0] - nx - 26 * Math.cos(A0)) + " " + f(e[1] - ny - 26 * Math.sin(A0)), "#a85c64", 3);
}
function shoeF(d, h) {   // مقدمة القدم من قدام: كعب مدبب أو حافية
  var x = d * 118, s = "";
  if (h > 0.5) return fs("M" + (x - 52) + " 2560 L" + (x + 52) + " 2560 C" + (x + 60) + " 2620 " + (x + 34) + " 2690 " + (x + 12 * d) + " 2728 C" + (x + 4 * d) + " 2738 " + (x - 6) + " 2736 " + (x - 8) + " 2726 C" + (x - 34) + " 2690 " + (x - 60) + " 2620 " + (x - 52) + " 2560 Z", "#1c1819", 2.4) + fs("M" + (x - 42) + " 2556 H" + (x + 42) + " Q" + (x + 30) + " 2606 " + x + " 2622 Q" + (x - 30) + " 2606 " + (x - 42) + " 2556 Z", "url(#bSkin)", 2, "#8a5136") + P_("M" + (x + 22) + " 2636 Q" + (x + 18) + " 2670 " + (x + 8) + " 2696", "#fff", 5, ' opacity=".55"');
  s += fs("M" + (x - 48) + " 2550 C" + (x - 62) + " 2600 " + (x - 66) + " 2640 " + (x - 60) + " 2664 L" + (x + 60) + " 2664 C" + (x + 66) + " 2640 " + (x + 62) + " 2600 " + (x + 48) + " 2550 Z", "url(#bSkin)", 2, "#8a5136");
  for (var i = 4; i >= 0; i--) { var w = i ? 12.5 : 19, q = x - d * (44 - (i ? 31 + (i - 1) * 23 : 0)), y = 2670 - i * 5; s += '<ellipse cx="' + q + '" cy="' + y + '" rx="' + w + '" ry="' + (w * 1.25) + '" fill="url(#bSkin)" stroke="#8a5136" stroke-width="2"/><ellipse cx="' + q + '" cy="' + (y + w * 0.45) + '" rx="' + w * 0.6 + '" ry="' + w * 0.6 + '" fill="#c8303c"/>'; }
  return s;
}
function bodyF(t, o) {
  var s = "", b = 6 * Math.sin(t * 1.6), L = o.l || [[-318, 760], [-296, 1090 + b]], Rr = o.r || [[318, 760], [296, 1090 + b]];
  s += shoeF(-1, o.heel || 0) + shoeF(1, o.heel || 0);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  var up = function (a) { return a[1][1] < 700; };
  var low = (up(L) ? "" : armF(-1, L[0], L[1])) + (up(Rr) ? "" : armF(1, Rr[0], Rr[1])), hi = (up(L) ? armF(-1, L[0], L[1]) : "") + (up(Rr) ? armF(1, Rr[0], Rr[1]) : "");
  var h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  return s + low + h + hi;
}
function GB(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }   // G بيقرّب المقاس لرقم عشري واحد

// رجل بمفاصل: hp حوض، kn ركبة، an كاحل، rot لفة القدم، tw 0..1 التواء (الكاحل يبان ويحمر)
function legF(d, hp, kn, an, rot, tw) {
  var a = Math.atan2(an[1] - kn[1], an[0] - kn[0]), c = Math.cos(a), n = Math.sin(a), cut = 6 + 120 * tw, hem = [an[0] - c * cut, an[1] - n * cut];
  var m1 = [lerp(hp[0], kn[0], 0.78), lerp(hp[1], kn[1], 0.78)], m2 = [lerp(kn[0], hem[0], 0.26), lerp(kn[1], hem[1], 0.26)];
  var p = "M" + f(hp[0]) + " " + f(hp[1]) + " L" + f(m1[0]) + " " + f(m1[1]) + " Q" + f(kn[0]) + " " + f(kn[1]) + " " + f(m2[0]) + " " + f(m2[1]) + " L" + f(hem[0]) + " " + f(hem[1]);
  var B = function (w, col, x) { return '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width=\'' + w + '\'' + (x || "") + '/>'; }, s = "";
  s += '<g transform="translate(' + f(an[0] - 118 * d) + ' ' + f(an[1] - 2560) + ') rotate(' + f(rot) + ' ' + 118 * d + ' 2560)">' + shoeF(d, 1) + '</g>';
  if (tw > 0.02) { var sk = "M" + f(hem[0] - c * 20) + " " + f(hem[1] - n * 20) + " L" + f(an[0] + c * 26) + " " + f(an[1] + n * 26); s += '<path d="' + sk + '" stroke="#8a5136" stroke-width=\'98\' fill="none" stroke-linecap="round"/><path d="' + sk + '" stroke="#f1c19f" stroke-width=\'88\' fill="none" stroke-linecap="round"/>' + op(tw, hot(an[0] - c * 20, an[1] - n * 20, 88, 88, 1)); }
  s += '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="106" fill="#6b5836"/>' + B(212, "#6b5836") + '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="101" fill="#cdb78e"/>' + B(202, "#cdb78e") + B(70, "#dcc8a2", ' opacity=".6"') + B(5, "#a18a60");
  return s + P_("M" + f(hem[0] - n * 104) + " " + f(hem[1] + c * 104) + " L" + f(hem[0] + n * 104) + " " + f(hem[1] - c * 104), "#6b5836", 2.6);
}
// الست بمفاصل: الحوض في (x,y)، o.rot ميل الجسم، o.L/o.R = [ركبة، كاحل، لفة القدم، التواء]
function bodyJ(x, y, s, t, o, k) {
  var top = '<g transform="rotate(' + f(o.rot || 0) + ' 0 1010)">', hips = fp("M-228 858 C-240 940 -228 1040 -207 1110 L207 1110 C228 1040 240 940 228 858 Z", "#cdb78e") + P_("M-228 858 C-240 940 -228 1000 -213 1060 M228 858 C240 940 228 1000 213 1060", "#6b5836", 2.4) + P_("M0 900 V1090", "#a18a60", 2);
  var Lg = legF(-1, [-108, 1050], o.L[0], o.L[1], o.L[2], o.L[3]), Rg = legF(1, [108, 1050], o.R[0], o.R[1], o.R[2], o.R[3]);
  var up = function (a) { return a[1][1] < 700; }, aL = armF(-1, o.l[0], o.l[1]), aR = armF(1, o.r[0], o.r[1]), h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  var body = top + (up(o.r) ? "" : aR) + (o.sit || up(o.l) ? "" : aL) + '</g>' + (o.sit ? "" : Lg + Rg) + top + hips + h + (up(o.r) ? aR : "") + (up(o.l) ? aL : "") + '</g>' + (o.sit ? Rg + Lg + top + (up(o.l) ? "" : aL) + '</g>' : "");
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ') translate(0 -1010)">' + lwk(body, k) + '</g>';
}
function bg2(wall, flo, y) { return paper() + bgC(wall) + R(-600, y, 1840, 1200, flo, 0) + '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, y, 1240, y, INK, 3); }
function pill(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; var w = text.length * sz * (/[ضصشس]/.test(text) ? 0.64 : 0.57) + 44; return G(x, y, k, R(-w / 2 + 4, -sz * 0.78 + 6, w, sz * 1.5, INK, 0, sz * 0.75) + R(-w / 2, -sz * 0.78, w, sz * 1.5, col, 3, sz * 0.75) + T(text, 0, sz * 0.36, sz, "#fff", 900)); }
// ══ رسومات المكياج: مكياج على وش الست رقم ٢ mkO()، العين الكبيرة bigE()، السرير bedTop()/sideS()، طبقة المكياج على الجلد mkL() ══
PJ = "#cc7c83"; PJD = "#a85c64"; MAUVE = "#c8303c";
var HOTM = "#d8382c", OKM = "#5f8a3a", MASC = "#17120f", FOUND = "#c98a5e", NAVY = "#2b3a5c";
var MDEFS = '<defs><radialGradient id="mSm"><stop offset="0" stop-color="#15100e" stop-opacity=".85"/><stop offset=".55" stop-color="#241a18" stop-opacity=".45"/><stop offset="1" stop-color="#241a18" stop-opacity="0"/></radialGradient><radialGradient id="mBl"><stop offset="0" stop-color="#e2476a" stop-opacity=".6"/><stop offset="1" stop-color="#e2476a" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mW" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#fbf4ec"/><stop offset="1" stop-color="#e2c9bd"/></radialGradient><radialGradient id="mIr"><stop offset="0" stop-color="#3a200f"/><stop offset=".45" stop-color="#8a5630"/><stop offset=".82" stop-color="#b57b45"/><stop offset="1" stop-color="#40230f"/></radialGradient>'
  + '<linearGradient id="mSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfb0"/><stop offset=".5" stop-color="#f2bf9c"/><stop offset="1" stop-color="#f6cfb0"/></linearGradient><radialGradient id="mRed"><stop offset="0" stop-color="#d8382c" stop-opacity=".7"/><stop offset="1" stop-color="#d8382c" stop-opacity="0"/></radialGradient></defs>';
// مكياج فوق وش headB: mk كمية، sm سيحان المسكرة، off = 0..1 العين الشمال اتمسحت
function mkO(t, o) {
  var a = o.mk || 0, sm = o.sm2 || 0, s = MDEFS, bl = o.shut || Math.sin(t * 1.3 + 0.6) > 0.992;
  [-1, 1].forEach(function (d) {
    var A = a * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), S = sm * (d < 0 ? 1 - (o.off || 0) : 1 - (o.offR || 0)), g = "", i;
    g += op(0.62 * A, fp(bl ? "M-42 6 C-30 -30 22 -38 50 -12 C30 12 -16 18 -42 6 Z" : "M-43 6 C-28 -20 10 -29 44 -12 L58 -26 C34 -44 -24 -40 -43 6 Z", "#84508f"));
    if (S > 0) { g += el(0, 27, 48, 19 + 6 * S, "mSm", S); [[-20, 60], [4, 96], [24, 74]].forEach(function (q, j) { var L = q[1] * S; g += op(0.75 * S, P_("M" + q[0] + " 18 q" + (3 - 4 * j) + " " + f(L * 0.5) + " " + (j - 2) * 2 + " " + f(L), "#1d1513", 5 - j)) + op(S, '<circle cx="' + (q[0] + (j - 2) * 2) + '" cy="' + f(18 + L) + '" r="' + f(4.6 - j * 0.6) + '" fill="#1d1513" opacity=".8"/>'); }); }
    if (A > 0) { var L = ""; for (i = 0; i < 8; i++) { var x = -30 + i * 10.4, yy = bl ? 8 + 5 * Math.sin((i + 0.6) / 8 * 3.1) - i * 1.4 : -4 - 13 * Math.sin((i + 0.8) / 8 * 2.8), dy = bl ? 17 : -17 - i * 0.9; L += "M" + f(x) + " " + f(yy) + " q" + f((i - 2.5) * 0.7) + " " + f(dy * 0.6) + " " + f((i - 2.5) * 2) + " " + f(dy); } g += op(A, P_(L, MASC, 3.4) + P_(bl ? "M-40 7 C-20 20 24 16 46 -7" : "M-42 8 C-30 -20 10 -30 44 -12 L58 -22", MASC, 5)); }
    s += '<g transform="translate(' + 70 * d + ' 0) scale(' + d + ' 1)">' + g + '</g>' + el(d * 88, 82, 50, 36, "mBl", 0.8 * a);
  });
  if (a) s += op(0.62 * a, fp("M-60 146 C-42 136 -24 126 -15 127 C-8 127 -5 131 0 131 C5 131 8 127 15 127 C24 126 42 136 60 146 C44 164 24 172 0 172 C-24 172 -44 164 -60 146 Z", "#b5122e")) + P_("M-58 146 C-36 147 -18 142 -14 145 C-6 147 -4 150 0 150 C4 150 6 147 14 145 C18 142 36 147 58 146", "#5e0f1c", 2);
  return s + (o.ex || "");
}
function HM(x, y, s, t, o, k) { return GB(x, y, s, lwk(BDEFS + '<g>' + headB(t, o) + mkO(t, o) + '</g>', k || 1)); }
function BM(x, y, s, t, o, k) { var h = bustB(t, o) + mkO(t, o); if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 '); if (o.pj) h = h.replace(/url\(#bBl\)/g, "#a9bfe0").replace(/#a85c64/g, "#7d97c0"); if (o.hair) h = h.replace(/url\(#bHair\)/g, o.hair[0]).replace(/#8a5f42/g, o.hair[1]).replace(/#3b261b/g, o.hair[2]); if (o.top) h = h.replace(/url\(#bBl\)/g, o.top[0]).replace(/#a85c64/g, o.top[1]); return GB(x, y, s, lwk(h, k || 1)); }

// ── السرير من فوق ──
function bedTop(t, o) {
  o = o || {}; var br = Math.sin(t * 1.6) * 5, dy = o.dy || 0, s = bgC("#c9d0e4"), i;
  s += R(-600, -600, 1840, 760, "#7d5a42", 0) + '<rect x="-600" y="-600" width="1840" height="760" fill="url(#hatch)" opacity=".5"/>' + line(-600, 160, 1240, 160, INK, 4) + R(-60, 136, 760, 26, "#96704f", 3, 8);
  s += P_("M20 700 q60 40 40 120 M610 690 q-50 60 -30 130", "#a9b2cc", 4);
  s += shape("M-20 760 C-60 560 -50 300 10 230 C180 190 460 190 630 230 C690 300 700 560 660 760 C460 800 180 800 -20 760 Z", "#f7f2e6", true, 3.6) + P_("M34 300 q40 60 20 150 M606 300 q-40 60 -20 150 M60 700 q40 -40 90 -40", "#d3c9b0", 4);
  s += BM(320, 470 + dy, 0.98, t, o, 1) + (o.over || "");
  s += shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V1500 H-80 Z", TEAL, true, 3.6) + shape("M-80 " + f(860 + br) + " C100 " + f(815 - br) + " 540 " + f(815 - br) + " 720 " + f(860 + br) + " V" + f(912 + br) + " C540 " + f(868 - br) + " 100 " + f(868 - br) + " -80 " + f(912 + br) + " Z", "#dcebe7", false, 3);
  return s;
}
// ── نايمة على جنبها من مستوى المخدة. lift رفعت راسها 0..1، st بقعة المخدة ──
function sideS(t, o) {
  var L = o.lift || 0, s = bgC(o.day ? "#f3dfc0" : NAVY), i, br = 5 * Math.sin(t * 1.6);
  if (!o.day) for (i = 0; i < 9; i++) s += op(0.4 + 0.5 * Math.abs(Math.sin(t * 1.4 + i * 2)), dot(40 + hash(i) * 560, 170 + hash(i + 20) * 130, 3, "#fff8d8"));
  s += o.day ? sunS(530, 230, 50, t) : moon(530, 230, 42);
  s += R(-600, 830, 1840, 900, "#dfe3ee", 3.4) + R(-600, 930, 1840, 800, "#7d5a42", 3) + '<rect x="-600" y="930" width="1840" height="800" fill="url(#hatch)" opacity=".5"/>';
  var dent = 34 * (1 - L);
  s += shape("M-20 850 C-60 780 -40 690 60 " + f(672) + " C150 " + f(660 + dent) + " 360 " + f(660 + dent) + " 470 680 C560 700 580 790 540 850 Z", "#f7f2e6", true, 3.6) + P_("M10 780 q60 20 90 -10 M500 780 q-40 20 -80 0", "#d3c9b0", 4);
  if (o.st > 0) s += op(o.st, '<ellipse cx="260" cy="730" rx="150" ry="46" fill="' + FOUND + '" opacity=".6"/><ellipse cx="230" cy="726" rx="80" ry="26" fill="#d9486a" opacity=".45"/>' + el(150, 726, 62, 26, "mSm", 1) + P_("M112 708 l-10 -16 M132 702 l-6 -18 M152 700 l0 -18 M172 702 l8 -16", MASC, 5) + '<ellipse cx="350" cy="742" rx="34" ry="15" fill="#b5122e" opacity=".75"/>');
  s += '<g transform="translate(' + f(250 - 10 * L) + ' ' + f(545 - 170 * L + br * 0.3) + ') rotate(' + f(-82 + 26 * L) + ')">' + BM(0, 0, 0.95, t, o, 1) + '</g>';
  s += shape("M" + f(500) + " " + f(560 - 40 * L + br) + " C560 " + f(420 + br) + " 680 400 800 420 V1000 H480 C470 900 470 700 500 " + f(560 - 40 * L + br) + " Z", TEAL, true, 3.6) + P_("M" + f(503) + " " + f(560 - 40 * L + br) + " C478 700 474 860 488 990", "#dcebe7", 20);
  return s;
}

// ══ العين الكبيرة. o: c قفلة، gx/gy، mk مسكرة على الرموش، sm سيحان، red احمرار، scr خربشة، gl غدد، oil زيت طالع، plug سدد، cyst كيس، dry جفاف، ev قلب الجفن، lumps كام كتلة، scar ندوب ══
function bz(P, k) { var a = 1 - k, q = [0, 1].map(function (j) { return a * a * a * P[0][j] + 3 * a * a * k * P[1][j] + 3 * a * k * k * P[2][j] + k * k * k * P[3][j]; }), d = [0, 1].map(function (j) { return 3 * a * a * (P[1][j] - P[0][j]) + 6 * a * k * (P[2][j] - P[1][j]) + 3 * k * k * (P[3][j] - P[2][j]); }), n = Math.hypot(d[0], d[1]) || 1; return [q[0], q[1], d[1] / n, -d[0] / n]; }
var ELO = [[-230, 30], [-90, 128], [150, 100], [240, -30]];
function EUP(c) { return [[-230, 30], [lerp(-150, -90, c), lerp(-120, 128, c)], [lerp(60, 150, c), lerp(-165, 100, c)], [240, -30]]; }
var LMP = [[0.24, 58, 17], [0.36, 84, 23], [0.47, 50, 19], [0.55, 96, 26], [0.64, 58, 21], [0.75, 82, 18], [0.42, 118, 15], [0.83, 50, 14]];
function LP(i) { var q = bz(EUP(0), LMP[i][0]); return [q[0] + q[2] * LMP[i][1], q[1] + q[3] * LMP[i][1]]; }
function lump(x, y, r, i) { var P = []; for (var j = 0; j < 8; j++) { var a = j / 8 * 6.283, q = r * (0.8 + 0.36 * hash(i * 9 + j)); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.82]); } return shape(closed(P), "#1b1512", false, 2.4) + P_("M" + f(x - r * 0.4) + " " + f(y - r * 0.35) + " q" + f(r * 0.3) + " " + f(-r * 0.2) + " " + f(r * 0.6) + " 0", "#7b6d66", 3); }
function gland(x, y, nx, ny, len, k, o, i, t) {
  var g = "", n = 7, pl = o.plug || 0, w = 1 + 0.12 * pl, q = [x + nx * len * k, y + ny * len * k];
  for (var j = 1; j <= n; j++) { var p = j / n * 0.95; if (p > k) break; [-1, 1].forEach(function (d) { g += '<circle cx="' + f(x + nx * len * p + d * -ny * 7.5) + '" cy="' + f(y + ny * len * p + d * nx * 7.5) + '" r="' + f(7.4 * w) + '" fill="' + (pl ? mix("#f6d76c", "#e9a23a", pl) : "#f6d76c") + '" stroke="#a87a1e" stroke-width="1.8"/>'; }); }
  return g + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#a87a1e", 7) + P_("M" + f(x + nx * 5) + " " + f(y + ny * 5) + " L" + f(q[0]) + " " + f(q[1]), "#ffeeb0", 4);
}
function bigE(x, y, s, t, o) {
  o = o || {}; var c = o.c || 0, U = EUP(c), up = "M" + U[0] + " C" + U[1] + " " + U[2] + " " + U[3], D = up + " C" + ELO[2] + " " + ELO[1] + " " + ELO[0] + " Z", g = "", i, q, ev = o.ev || 0, red = o.red || 0;
  // جفن وتجاويف
  g += el(0, -110, 330, 130, "bShade", 0.55) + el(-10, 130, 300, 80, "bShade", 0.35) + (red ? el(0, 0, 340, 210, "mRed", 0.55 * red) : "");
  if (o.mk) g += op(0.5 * o.mk * (1 - ev), fp("M-236 26 C-170 -200 100 -260 262 -60 L240 -30 C60 -165 -150 -120 -230 30 Z", "#84508f"));
  g += P_("M-215 -30 C-150 -205 90 -250 258 -80", "#a7654a", 5) + P_("M-190 92 C-90 178 110 168 210 70", "#c98d6b", 4) + fp("M-250 -250 C-130 -360 110 -390 300 -240 C120 -330 -100 -310 -236 -218 C-262 -214 -266 -238 -250 -250 Z", "#3b261b");
  if (o.sm) { g += el(0, 110, 230, 60 + 30 * o.sm, "mSm", o.sm); [[-120, 150], [-30, 230], [70, 190], [140, 120]].forEach(function (p, j) { g += op(0.8 * o.sm, P_("M" + p[0] + " " + (92 - Math.abs(j - 1.5) * 12) + " q" + (j * 6 - 10) + " " + f(p[1] * 0.5 * o.sm) + " " + (j * 3 - 4) + " " + f(p[1] * o.sm), "#1d1513", 11 - j)); }); }
  // الكورة
  var ix = 10 + (o.gx || 0) * 60, iy = -34 + (o.gy || 0) * 30, ins = '<rect x="-260" y="-200" width="540" height="360" fill="url(#mW)"/>';
  if (red) for (i = 0; i < 12; i++) { var sd = i % 2 ? 1 : -1, yy = -70 + (i >> 1) * 28; ins += op(red, P_("M" + sd * 250 + " " + yy + " q" + -sd * 40 + " " + f(20 * (hash(i) - 0.5)) + " " + -sd * 70 + " " + f(26 * (hash(i + 5) - 0.5)) + " q" + -sd * 20 + " " + f(16 * (hash(i + 3) - 0.5)) + " " + -sd * 46 + " " + f(30 * (hash(i + 8) - 0.5)), "#d5382f", 3.6)); }
  ins += circle(ix, iy, 104, "url(#mIr)", false, 4) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="74" fill="none" stroke="#d39a5c" stroke-width="30" stroke-dasharray="3 7" opacity=".55"/>' + circle(ix, iy, 42 + 3 * Math.sin(t * 1.2), "#0f0a08", false, 0) + dot(ix + 34, iy - 38, 20, "#fff") + dot(ix - 34, iy + 36, 9, "#fff");
  if (o.scr) { var S = ["M-52 -20 L18 -52 L58 -40", "M-40 14 L30 -8 L74 -14", "M-20 46 L34 26 L66 30"]; S.forEach(function (d, j) { ins += op(clamp(o.scr * 3 - j), '<g transform="translate(' + f(ix) + ' ' + f(iy) + ')">' + P_(d, "#fff", 11) + P_(d, HOTM, 6) + '</g>'); }); }
  if (o.scar) [[-44, -20, 26], [20, 30, 34], [44, -34, 20]].forEach(function (p, j) { ins += op(o.scar, '<ellipse cx="' + f(ix + p[0]) + '" cy="' + f(iy + p[1]) + '" rx="' + p[2] + '" ry="' + f(p[2] * 0.42) + '" fill="#f4f7f7" stroke="#9fb0b5" stroke-width="2.5" transform="rotate(' + (j * 40 - 30) + ' ' + f(ix + p[0]) + ' ' + f(iy + p[1]) + ')"/>' + P_("M" + f(ix + p[0] - p[2]) + " " + f(iy + p[1] + 6) + " l" + p[2] * 2 + " -12", "#fff", 5)); });
  if (o.tear) { ins += op(0.5 * o.tear, '<rect x="-260" y="-200" width="540" height="360" fill="#a9e0f2" opacity=".5"/>') + op(o.tear, P_("M-150 " + f(-40 + 6 * Math.sin(t * 2)) + " C-90 -90 -60 -96 -20 -106 M" + f(150 + 6 * Math.sin(t * 2)) + " 30 C170 10 184 -4 196 -24", "#fff", 10)); }
  if (o.dry) ins += op(0.75 * o.dry, P_("M-190 20 l40 -26 l18 24 l34 -30 M-150 -6 l-6 -34 M150 40 l22 -34 l28 10 M172 6 l-10 -34 M-60 82 l20 -30 l30 8", "#a8564a", 4));
  ins += fp("M-260 -220 H280 V-40 " + "C60 -122 -110 -92 -232 44 Z", "#6b3b28", 0.16) + E(-218, 30, 20, 16, "#e79a8c", 0) + (o.ins || "");
  g += c > 0.97 ? "" : clipD(D, ins) + '<path d="' + D + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  if (c > 0) g += clipD("M" + EUP(0)[0] + " C" + EUP(0)[1] + " " + EUP(0)[2] + " " + EUP(0)[3] + " L" + U[3] + " C" + U[2] + " " + U[1] + " " + U[0] + " Z", '<rect x="-260" y="-200" width="540" height="360" fill="' + (o.mk ? mix("#efbf9f", "#a8789c", 0.6 * o.mk) : "#efbf9f") + '"/>') + '<path d="' + up + '" fill="none" stroke="#7d4330" stroke-width="4"/>';
  // قلب الجفن: بطانة وردية
  var H = 150 * ev, A = [], B = []; for (i = 0; i <= 20; i++) { q = bz(U, i / 20); var h = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * i / 20)), 0.6); A.push([q[0], q[1]]); B.unshift([q[0] + q[2] * h, q[1] + q[3] * h]); }
  if (ev > 0.02) { var Pd = smooth(A) + " L" + smooth(B).slice(1) + " Z"; g += shape(Pd, "#e9898a", false, 4) + clipD(Pd, [0.2, 0.32, 0.44, 0.56, 0.68, 0.8].map(function (k, j) { var p = bz(U, k); return P_("M" + f(p[0]) + " " + f(p[1]) + " q" + (j % 2 ? 14 : -12) + " -50 " + (j % 2 ? -8 : 10) + " -150", "#c2494c", 4); }).join("") + P_(smooth(A.map(function (p) { return [p[0], p[1] - 14]; })), "#f7b9b4", 9));
    for (i = 0; i < Math.min(LMP.length, o.lumps == null ? 8 : o.lumps); i++) { q = LP(i); g += op((ev - 0.6) * 4, '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1] + 4) + '" rx="' + LMP[i][2] * 1.6 + '" ry="' + LMP[i][2] * 1.25 + '" fill="#b8302a" opacity=".45"/>' + lump(q[0], q[1], LMP[i][2], i)); }
    if (o.scar) g += op(o.scar, LMP.slice(0, 6).map(function (m, j) { var p = LP(j); return P_("M" + f(p[0] - 18) + " " + f(p[1] + 4) + " q18 -14 36 0 M" + f(p[0] - 4) + " " + f(p[1] - 14) + " l6 24", "#fde6e2", 6); }).join("")); }
  // الغدد
  if (o.gl) { [0, 1].forEach(function (lo) { var n = lo ? 13 : 15; for (var j = 0; j < n; j++) { var k = (j + 0.9) / (n + 0.8), p = lo ? bz(ELO, k) : bz(U, k), kk = clamp(o.gl * 2 - k), nx = p[2] * (lo ? -1 : 1), ny = p[3] * (lo ? -1 : 1), len = (lo ? 74 : 122) * (0.55 + 0.45 * Math.sin(Math.PI * k)); if (kk <= 0) continue; g += gland(p[0] + nx * 9, p[1] + ny * 9, nx, ny, len, kk, o, j, t);
      if (o.oil) { var w = wrap(t * 0.55 + hash(j + lo * 30), 0, 1); g += op(o.oil * Math.sin(w * 3.14), circle(p[0] + nx * lerp(30, -26, w), p[1] + ny * lerp(30, -26, w), 7, "#ffd23f", false, 1.8)); }
      if (o.plug > 0) g += op(clamp(o.plug * 2 - k), lump(p[0] + nx * 4, p[1] + ny * 4, 10, j)); } }); }
  // الرموش بالمسكرة
  for (i = 0; i < 19; i++) { var k = (i + 0.8) / 19.6, p = bz(U, k), h2 = H * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * k)), 0.6), bx = p[0] + p[2] * h2, by = p[1] + p[3] * h2, dn = clamp(c * 1.4 - 0.2), dx = lerp(p[2] + (k - 0.42) * 0.7, (k - 0.45) * 0.7, dn), dy = lerp(p[3], 1, dn), L = (o.gl ? 0.45 : 1) * (66 + 34 * k) * (1 + 0.1 * Math.sin(i * 2.4)) * (1 - 0.25 * ev), ex = bx + dx * L, ey = by + dy * L, m = o.mk || 0; if (o.gl) { dy = lerp(dy, -dy * 0.5, 0); }
    var pd = "M" + f(bx) + " " + f(by) + " Q" + f(bx + dx * L * 0.65 - 8 * (0.5 - k)) + " " + f(by + dy * L * 0.45) + " " + f(ex) + " " + f(ey); if (!(o.gl)) g += P_(pd, MASC, 5 + 5 * m); if (m && !o.gl) { if (i % 2) g += circle(lerp(bx, ex, 0.62), lerp(by, ey, 0.58), 6.5 * m, MASC, false, 0); if (i % 3 === 0) g += circle(ex, ey, 6 * m, MASC, false, 0); } }
  if (o.gl) g += P_(up, "#8a5136", 7);
  if (c < 0.6 && !o.gl) for (i = 0; i < 13; i++) { p = bz(ELO, (i + 1) / 14); g += P_("M" + f(p[0]) + " " + f(p[1]) + " q" + f((i - 6) * 0.6) + " 14 " + f((i - 6) * 2.4) + " 28", MASC, 3 + 3 * (o.mk || 0)); }
  if (o.cyst) { q = [70, -178]; var r = 58 * o.cyst * (1 + 0.03 * Math.sin(t * 5)); g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(r * 1.7) + '" fill="url(#mRed)"/>' + circle(q[0], q[1], r, "#ef9a86", false, 4) + E(q[0] - r * 0.1, q[1] - r * 0.05, r * 0.62, r * 0.55, "#f7e29a", 2.6) + E(q[0] - r * 0.35, q[1] - r * 0.45, r * 0.24, r * 0.13, "#fff", 0); }
  return G(x, y, s, g + (o.ex || ""));
}
function skinBg() { return BDEFS + MDEFS + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#mSk)"/>'; }
function crumb(x, y, r, a, i) { return G(x, y, 1, shape("M" + f(-r) + " " + f(-r * 0.3) + " L" + f(-r * 0.2) + " " + f(-r * (0.8 + 0.3 * hash(i))) + " L" + f(r) + " " + f(-r * 0.2) + " L" + f(r * 0.5) + " " + f(r * 0.8) + " L" + f(-r * 0.6) + " " + f(r * 0.6) + " Z", MASC, false, 1.4), a); }

// ══ طبقة المكياج فوق قطاع الجلد sec() ══
function sky(o, col, k) { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - 2]); return '<path d="' + poly(a) + ' V-600 H-300 Z" fill="' + col + '" opacity="' + f(k) + '"/>'; }
function mkL(t, o, k, h, dirt) { if (k <= 0) return ""; h = (h || 34) * k; var s = sfBand(o, -h, 3, FOUND, true), i; for (i = 0; i < 46; i++) { var x = -40 + hash(i + 60) * 720, y = SF(x, o) - h * (0.2 + 0.6 * hash(i + 12)) + 2 * Math.sin(t * 2 + i); if (hash(i + 5) > (dirt || 0)) continue; s += i % 3 === 0 ? circle(x, y, 7, SEB, false, 1.6) : i % 3 === 1 ? circle(x, y, 6.5, "#8fcbe6", false, 1.6) : crumb(x, y, 7, i * 50, i).replace(MASC, "#6d5a48"); } return s + P_(poly((function () { var a = []; for (var x = -300; x <= 940; x += 20) a.push([x, SF(x, o) - h + 7]); return a; })()), "#f0bd94", 4, ' opacity=".8"'); }
// ماسكرا: عصاية وعلبة. الطرف (0,0) لفوق
function wand(x, y, s, rot) { var g = line(0, 40, 0, 190, INK, 11) + line(0, 40, 0, 190, "#8d8d95", 5) + shape("M-9 0 C-14 30 -14 70 -9 104 H9 C14 70 14 30 9 0 Z", MASC, false, 2); for (var i = 0; i < 12; i++) g += P_("M-19 " + (8 + i * 8.6) + " L19 " + (3 + i * 8.6), MASC, 4); return G(x, y, s, g + R(-21, 186, 42, 190, "#d14d72", 3.4, 8) + R(-21, 196, 42, 14, "#e9c15a", 2.4) + P_("M-10 226 V350", "#f0a3b8", 6), rot); }
function tubeM(x, y, s, rot, see, n, t) { var g = R(-38, -140, 76, 300, see ? "#f6e3ea" : "#d14d72", 4, 12) + R(-24, -176, 48, 40, "#e9c15a", 3.4, 4); if (see) { g += R(-28, -110, 56, 260, MASC, 0, 9).replace("/>", ' opacity=".82"/>'); for (var i = 0; i < n; i++) g += rod(-16 + hash(i) * 32 + 3 * Math.sin(t * 4 + i), -96 + hash(i + 40) * 230 + 4 * Math.cos(t * 3 + i), 0.95, hash(i + 9) * 360 + 20 * Math.sin(t * 5 + i)); } else g += P_("M-20 -110 V130", "#f0a3b8", 8) + '<g transform="rotate(90)">' + T("MASCARA", 14, 9, 34, "#fff", 900) + '</g>'; return G(x, y, s, g, rot); }
function padH(x, y, s, rot, m, dirty) { return pointH(x, y + 6, s, rot, m) + E(x, y, 62 * s, 50 * s, "#fdfcf8", 3.6) + E(x, y, 50 * s, 39 * s, "none", 2).replace("/>", ' stroke-dasharray="5 6"/>') + (dirty ? op(dirty, el(x, y, 44 * s, 30 * s, "mSm", 1) + E(x + 14 * s, y + 10 * s, 20 * s, 10 * s, "#84508f", 0, ' opacity=".5"')) : ""); }
function stopW(x, y, s, k, txt) { var a = 6.283 * clamp(k); return G(x, y, s, R(-14, -108, 28, 26, "#aab2b8", 3, 4) + circle(0, 0, 84, "#f8f2e4", false, 5) + (a > 0.02 ? '<path d="M0 0 L0 -70 A70 70 0 ' + (a > 3.1416 ? 1 : 0) + ' 1 ' + f(70 * Math.sin(Math.min(a, 6.27))) + ' ' + f(-70 * Math.cos(Math.min(a, 6.27))) + ' Z" fill="#8fc0dd"/>' : "") + T(txt, 0, 24, 66, INK, 900)); }
function dot(x, y, r, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"/>'; }
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
// ══ رسومات فيديو نوم الحامل ══
// profP(): الست رقم ٢ حامل من الجنب (وشها يمين، الراس فوق). مرفوعة = نايمة على جنبها من فوق، ملفوفة -90 = على ضهرها من الجنب. مقلوبة على العرض = على بطنها
var DS = "#8a5136", BLD = "#5e2f34", BLC = "#cf8288", TRC = "#d3bd93", TRD_ = "#6b5836", SKC = "#f6cdb0", VEIN = "#5b84c4", VEIND = "#2f4a7c", VEINL = "#a9c6ee", AZY = "#6fa83c", AZYD = "#3d6420", SHT = "#eef0f6", PIL = "#f7f2e6";
var PDEFS = '<defs><radialGradient id="pHi"><stop offset="0" stop-color="#f3bcbf" stop-opacity=".6"/><stop offset=".45" stop-color="#efb0b4" stop-opacity=".45"/><stop offset="1" stop-color="#e49ba0" stop-opacity="0"/></radialGradient><radialGradient id="pGr"><stop offset="0" stop-color="#7fe04a" stop-opacity=".85"/><stop offset="1" stop-color="#7fe04a" stop-opacity="0"/></radialGradient><linearGradient id="pB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9676f"/><stop offset=".55" stop-color="#d98b91"/><stop offset="1" stop-color="#c4747b"/></linearGradient><radialGradient id="pBel" cx=".55" cy=".42" r=".62"><stop offset="0" stop-color="#eba9ad"/><stop offset=".6" stop-color="#d98b91"/><stop offset="1" stop-color="#bb6a72"/></radialGradient><linearGradient id="pS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eab896"/><stop offset=".5" stop-color="#f9d9c2"/><stop offset="1" stop-color="#f2c3a2"/></linearGradient><linearGradient id="pH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f1410"/><stop offset=".5" stop-color="#4a3022"/><stop offset="1" stop-color="#2b1d16"/></linearGradient><radialGradient id="pW" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#e6f4f8"/><stop offset="1" stop-color="#b5d9e6"/></radialGradient><radialGradient id="pML" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fb84a"/><stop offset="1" stop-color="#3c7a2c"/></radialGradient><linearGradient id="pNt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2b52"/><stop offset="1" stop-color="#3b4b7d"/></linearGradient></defs>';
function bodyLn(P, w, c, x) { return '<path d="' + P + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || "") + '/>'; }
function dg(a) { return a / 57.2958; }
function legP(a, c, k) {   // رجل: a زاوية الفخد لقدام من تحت، c زاوية الساق
  var h = [-12, 578], n = [h[0] + 214 * Math.sin(dg(a)), h[1] + 214 * Math.cos(dg(a))], e = [n[0] + 196 * Math.sin(dg(c)), n[1] + 196 * Math.cos(dg(c))], hm = [lerp(n[0], e[0], 0.86), lerp(n[1], e[1], 0.86)];
  var T1 = "M" + f(h[0]) + " " + f(h[1]) + " L" + f(n[0]) + " " + f(n[1]), T2 = "M" + f(n[0]) + " " + f(n[1]) + " L" + f(hm[0]) + " " + f(hm[1]), s = "";
  s += '<g transform="translate(' + f(e[0]) + ' ' + f(e[1]) + ') rotate(' + f(-c + (k || 0)) + ')">' + fs("M-24 -46 L-26 6 C-34 26 -28 38 -10 38 L58 40 C84 40 88 22 68 14 C48 8 30 2 24 -10 L22 -46 Z", SKC, 3, DS) + P_("M56 30 l4 -8 M66 30 l3 -7", DS, 2) + '</g>';
  return { p: { h: h, n: n, e: e }, s: s + bodyLn(T1, 128, TRD_) + bodyLn(T2, 92, TRD_) + bodyLn(T1, 121, TRC) + bodyLn(T2, 85, TRC) + bodyLn(T1, 40, "#e3d2ae", ' opacity=".6"') + bodyLn(T2, 26, "#e3d2ae", ' opacity=".6"') };
}
function headP(t, o) {   // راس من الجنب، المركز (4, 90)
  var s = '<g transform="translate(4 92) scale(.39)">';
  s += fs("M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L104 330 Z", "url(#pS)", 7, DS);
  s += '<ellipse cx="150" cy="92" rx="46" ry="32" fill="#ee7f6c" opacity=".32"/><path d="M92 200 C60 196 20 180 -6 150 L-36 205 L-38 290 C10 250 60 220 92 200 Z" fill="#b86f50" opacity=".3"/>';
  s += fs("M206 84 C220 78 232 80 234 90 C236 98 232 104 226 107 C234 114 232 128 222 130 C208 130 200 118 194 " + (o.smile ? 98 : 108) + " Z", "#c9606a", 3, "#7d2f38") + P_(o.smile ? "M228 107 C212 112 198 108 184 92" : o.worry ? "M228 107 C212 106 198 110 188 120" : "M228 107 C212 109 200 109 192 107", "#6b242d", 5);
  var bl = o.shut || Math.sin(t * 1.3) > 0.99;
  s += bl ? P_("M146 6 C164 22 188 20 204 2 M154 14 l-8 12 M172 19 l-2 14 M190 14 l6 13", "#1c1210", 7) : fs("M144 8 C160 -24 192 -24 206 -8 C206 12 176 24 144 8 Z", "#fffaf4", 3, "#1c1210") + circle(188, -3, 14, "#7a4a28", false, 2) + circle(190, -4, 6, "#120b08", false, 0) + P_("M142 8 C160 -26 192 -26 210 -10 l8 -8", "#1c1210", 8);
  s += P_(o.worry ? "M142 -36 q34 -28 66 -34" : "M140 -44 q34 -26 70 -6", "#3b261b", 11);
  s += fs("M-206 170 C-262 60 -250 -120 -176 -200 C-110 -268 60 -276 150 -220 C196 -190 224 -140 226 -92 C190 -130 150 -150 110 -156 C116 -96 96 -40 64 0 C70 60 60 130 24 178 C10 260 0 330 " + (-10 + 6 * Math.sin(t * 1.3)) + " 470 C-60 560 -170 580 -236 540 C-250 400 -230 270 -206 170 Z", "url(#pH)", 7, "#140d0a");
  s += op(0.55, P_("M-160 -170 C-230 -40 -190 140 -200 500 M-60 -230 C-150 -120 -130 120 -130 540 M60 -240 C0 -160 -40 40 -60 520 M100 -160 C70 -80 40 40 0 180", "#8a5f42", 5));
  return s + circle(52, 62, 11, "#fdf8ee", false, 3) + '</g>';
}
function armP(P, k) {   // دراع: كتف، كوع، إيد
  var d = "M" + f(P[0][0]) + " " + f(P[0][1]) + " Q" + f(P[1][0]) + " " + f(P[1][1]) + " " + f(P[2][0]) + " " + f(P[2][1]), a = Math.atan2(P[2][1] - P[1][1], P[2][0] - P[1][0]) * 57.3;
  return '<g transform="translate(' + f(P[2][0]) + ' ' + f(P[2][1]) + ') rotate(' + f(a) + ') scale(.42 ' + (0.42 * (k || 1)) + ')">' + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", SKC, 6, DS) + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", SKC, 6, DS) + '</g>' + bodyLn(d, 50, BLD) + bodyLn(d, 44, "#c4747b") + bodyLn(d, 14, "#dc979c", ' opacity=".6"');
}
var ARMS = { head: [[-16, 252], [-120, 210], [-66, 96]], belly: [[-6, 262], [10, 430], [120, 420]], face: [[4, 262], [120, 330], [104, 190]], push: [[-6, 262], [-90, 400], [-96, 560]], down: [[-6, 262], [-20, 400], [6, 520]], fwd: [[-6, 262], [70, 390], [190, 330]] };
function UC(b, sq) { return [lerp(44, 97, b) - 20 * sq, lerp(556, 492, b), lerp(0.3, 1, b)]; }   // مركز الرحم ومقاسه
var VP_ = [[-6, 960], [-4, 780], [-8, 620], [-10, 560], [-11, 500], [-10, 430], [-4, 370], [10, 316]];
function veinD(sq, w) { var A = [], B = []; for (var i = 0; i <= 44; i++) { var p = along(VP_, i / 44), g = Math.exp(-Math.pow((p[1] - 505) / 62, 2)), ww = w * (1 - 0.8 * sq * g), x = p[0] - 9 * sq * g; A.push([x + ww / 2, p[1]]); B.unshift([x - ww / 2, p[1]]); } return poly(A.concat(B)) + " Z"; }
function insideP(t, o) {   // اللي جوه: عمود فقري، وريد، قلب، رحم، مشيمة، جنين
  var s = "", i, sq = o.sq || 0, b = o.b == null ? 1 : o.b, u = UC(b, sq), fl = o.flow == null ? 1 - 0.75 * sq : o.flow;
  var SP = [[-34, 205], [-50, 290], [-48, 380], [-36, 470], [-40, 540], [-52, 610]];
  s += shape("M8 262 C46 256 66 300 60 356 C40 372 4 368 -14 356 C-20 310 -14 270 8 262 Z", "#efb9ac", true, 2.2);
  for (i = 0; i < 15; i++) { var q = along(SP, i / 14.5); s += R(q[0] - 12, q[1] - 11, 24, 21, BONE, 2.2, 5) + R(q[0] - 24, q[1] - 5, 13, 9, BONE, 1.8, 3); }
  if (o.azy > 0) { var AP = [[-6, 640], [-24, 600], [-42, 560], [-42, 480], [-50, 400], [-46, 320], [-14, 296], [8, 306]]; s += op(o.azy, P_(smooth(AP), AZYD, 15) + P_(smooth(AP), "#a9d874", 10)); for (i = 0; i < 9; i++) { q = along(AP, wrap(t * 0.32 + i / 9, 0, 1)); s += op(o.azy, circle(q[0], q[1], 4.6, AZY, false, 1.4)); } }
  // الوريد
  if (o.gv) s += bodyLn(poly(VP_.slice(2)), 58, "#ffd84a", ' opacity="' + f(o.gv * (0.4 + 0.15 * Math.sin(t * 5))) + '"');
  var vd = veinD(sq, 27); s += '<path d="' + vd + '" fill="' + VEIN + '" stroke="' + VEIND + '" stroke-width="3" stroke-linejoin="round"/>';
  for (i = 0; i < 16; i++) { var p = i / 16 + t * 0.13, pp = wrap(p, 0, 1), z = along(VP_, pp), up = z[1] < 500; s += op(up ? 0.15 + 0.85 * fl : 1, circle(z[0] - 9 * sq * Math.exp(-Math.pow((z[1] - 505) / 62, 2)) + 4 * Math.sin(i * 2.4) * (1 - sq * 0.9 * Math.exp(-Math.pow((z[1] - 505) / 70, 2))), z[1], up ? 3 + 3.4 * fl : 6.4, VEINL, false, 1.3)); }
  if (sq > 0.3) for (i = 0; i < 9; i++) s += op((sq - 0.3) * 1.4, circle(-12 + 8 * Math.sin(i * 2.1 + t * 3), 574 + (i % 5) * 11 + 3 * Math.sin(t * 6 + i), 5.6, VEINL, false, 1.3));
  // شريان المشيمة والقلب
  if (o.art) { var AR_ = [[18, 318], [40, 366], [56, 392], [74, 402]]; s += P_(smooth(AR_), "#7a2a26", 15) + P_(smooth(AR_), "#cf4a40", 10); for (i = 0; i < 4; i++) { q = along(AR_, wrap(t * 0.4 + i / 4, 0, 1)); s += circle(q[0], q[1], 3.8, "#ffd0c4", false, 1); } }
  // الرحم
  s += '<g transform="translate(' + f(u[0]) + ' ' + f(u[1]) + ') scale(' + u[2].toFixed(3) + ')">';
  s += E(0, 0, 90 + 4 * sq, 108 - 3 * sq, WOMBW, 3.2 / u[2]) + E(0, 0, 80 + 4 * sq, 98 - 3 * sq, "url(#pW)", 2 / u[2]);
  s += shape("M-52 -72 C-34 -104 18 -112 46 -82 C40 -70 28 -74 14 -80 C-10 -86 -34 -74 -42 -58 C-50 -56 -56 -62 -52 -72 Z", PLACC, true, 2.4);
  if (b > 0.25) s += tube([[-6, -82], [30, -58], [52, -20], [40, 12]], 7, "#c9a7c4") + G(8, 47, 1, '<g transform="scale(.47)">' + fetN(t, { arm: o.arm == null ? 0.2 : o.arm, mood: o.fmood, sp: o.fsp }) + '</g>', 194); else s += G(0, 20, 1, circle(6, -14, 22, FETS, false, 4) + shape("M-16 2 C-34 24 -20 56 8 50 C26 44 22 14 14 4 Z", FETS, false, 4));
  s += '</g>' + heart(18, 314, 0.95 * (1 + 0.13 * Math.pow(Math.abs(Math.sin(t * 2.8)), 4)), "#d8362e");
  return s;
}
function profP(t, o) {
  o = o || {}; var b = o.b == null ? 1 : o.b, see = o.see || 0, s = "", br = 2 * Math.sin(t * 1.6), a = o.a == null ? 2 : o.a, c = o.c == null ? -2 : o.c, a2 = o.a2 == null ? a - 14 : o.a2, c2 = o.c2 == null ? c - 10 : o.c2, arm = o.arm0 || ARMS[o.pose || "belly"];
  var bx = function (v) { return f(lerp(58, v, b) + br * b); };
  var TOR = "M-14 196 C-22 214 -58 222 -74 262 C-88 320 -68 390 -62 440 C-58 480 -84 520 -88 566 C-90 612 -70 640 -30 640 L46 632 C" + f(lerp(56, 96, b)) + " 622 " + bx(158) + " 606 " + bx(186) + " 556 C" + bx(214) + " 500 " + bx(196) + " 434 " + bx(150) + " 404 C" + f(lerp(56, 118, b)) + " 384 " + f(lerp(58, 92, b)) + " 372 78 362 C100 344 98 304 74 280 C58 262 52 240 46 196 Z";
  var L2 = legP(a2, c2, o.ft), L1 = legP(a, c, o.ft);
  if (o.pose === "head") s += armP(ARMS.head);
  if (o.pose === "face" || o.pose === "under") s += armP([[10, 262], [130, 290], [120, 176]]);
  if (!o.nolow) s += L2.s;
  if (o.kp > 0) { var kx = lerp(L1.p.n[0] + 260, L1.p.n[0] - 6, ease(o.kp)), ky = L1.p.n[1] + 34; s += G(kx, ky, 1, pilw(0, 0, 300, 150, "#8fb7c9"), -32); }
  s += '<g>' + L1.s + '</g>' + PDEFS;
  s += fs(TOR, "url(#pB)", 3.4, BLD) + P_("M" + bx(150) + " 404 C" + f(lerp(40, 70, b)) + " 420 " + f(lerp(20, 40, b)) + " 470 40 540", "#a85c64", 2.4, ' opacity="' + f(b * 0.8) + '"') + '<ellipse cx="' + f(lerp(20, 118, b)) + '" cy="505" rx="' + f(lerp(10, 86, b)) + '" ry="' + f(lerp(20, 104, b)) + '" fill="url(#pHi)" opacity="' + f(b) + '"/>';
  if (see > 0) s += op(see, '<path d="' + TOR + '" fill="#f7d9c6" stroke="' + DS + '" stroke-width="3.4"/>' + bodyLn("M-6 620 L-4 960", 60, "#f0ddb9", ' opacity=".0"') + insideP(t, o));
  s += headP(t, o);
  if (o.pose !== "head" && o.pose !== "none") s += op(o.armo == null ? 1 : o.armo, armP(arm, o.pose === "belly" ? 1 : -1));
  return s;
}
function pilw(x, y, w, h, col) { var a = w / 2, b = h / 2; return G(x, y, 1, shape("M" + f(-a) + " " + f(-b * 0.8) + " C" + f(-a * 0.5) + " " + f(-b * 1.12) + " " + f(a * 0.5) + " " + f(-b * 1.12) + " " + f(a) + " " + f(-b * 0.8) + " C" + f(a * 0.9) + " " + f(-b * 0.2) + " " + f(a * 0.9) + " " + f(b * 0.2) + " " + f(a) + " " + f(b * 0.8) + " C" + f(a * 0.5) + " " + f(b * 1.12) + " " + f(-a * 0.5) + " " + f(b * 1.12) + " " + f(-a) + " " + f(b * 0.8) + " C" + f(-a * 0.9) + " " + f(b * 0.2) + " " + f(-a * 0.9) + " " + f(-b * 0.2) + " " + f(-a) + " " + f(-b * 0.8) + " Z", col || PIL, true, 3.2) + P_("M" + f(-a * 0.82) + " " + f(-b * 0.6) + " q" + f(a * 0.16) + " " + f(b * 0.3) + " " + f(a * 0.1) + " " + f(b * 0.7) + " M" + f(a * 0.82) + " " + f(b * 0.6) + " q" + f(-a * 0.16) + " " + f(-b * 0.3) + " " + f(-a * 0.1) + " " + f(-b * 0.7), "#00000040", 3)); }
function GR(x, y, rot, sx, sy, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ') translate(0 -520)">' + inner + '</g>'; }
// نقطة من جسمها لما تكون نايمة على ضهرها (نفس تحويل layP)
function LW(x0, Y, s, p) { var y0 = Y - 80 * s; return [x0 + (p[1] - 520) * s, y0 - p[0] * s]; }
// نايمة على السرير من الجنب. roll 1 = على ضهرها، -1 = على بطنها
function layP(t, x0, Y, s, roll, o) {
  o = o || {}; var k = Math.abs(roll) < 0.12 ? 0.12 * (roll < 0 ? -1 : 1) : roll, off = k > 0 ? 80 * k : lerp(80, 204 * (o.b == null ? 1 : o.b) + 66 * (1 - (o.b == null ? 1 : o.b)), -k), kk = k > 0 ? k : k;
  return '<g transform="translate(' + f(x0) + ' ' + f(Y - off * s) + ') rotate(' + f(-90 + (o.tilt || 0)) + ') scale(' + (s * kk).toFixed(4) + ' ' + s + ') translate(0 -520)">' + profP(t, o) + '</g>';
}
function wallR(col) { return bgC(col || "#d9cfe2"); }
function winN(x, y, w, h, t, day) { var s = R(x - 12, y - 12, w + 24, h + 24, "#a8704a", 3.4, 6) + PDEFS, i, d = "M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z"; var g = day ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#bfe3f2"/>' + sunS(x + w * 0.68, y + h * 0.36, 28, t) : '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#pNt)"/>'; if (!day) { for (i = 0; i < 9; i++) g += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i * 2)), dotC(x + hash(i) * w, y + hash(i + 9) * h, 2.6, "#fff8d8")); g += moon(x + w * 0.68, y + h * 0.36, 26); } return s + clipD(d, g) + P_("M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), "#a8704a", 8) + P_(d, INK, 2.6) + R(x - 26, y + h + 10, w + 52, 16, "#a8704a", 3, 4); }
// أوضة وسرير من الجنب. Y سطح المرتبة
function bedS(t, Y, o) {
  o = o || {}; var s = wallR(o.wall) + R(-600, Y + 210, 1840, 1200, "#c9a27a", 0) + '<rect x="-600" y="' + (Y + 210) + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, Y + 210, 1240, Y + 210, INK, 3);
  s += E(330, Y + 300, 320, 46, "#8fb0b5", 3) + E(330, Y + 300, 280, 34, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>');
  if (!o.nowin) s += winN(380, 200, 180, 190, t, o.day);
  s += o.mid || "";
  s += R(-46, Y - 130, 40, 390, "#8c5c3c", 3.4, 8) + R(-10, Y + 70, 670, 90, "#a8704a", 3.4, 6) + '<rect x="-10" y="' + (Y + 70) + '" width="670" height="90" fill="url(#hatch)" opacity=".5"/>' + R(10, Y + 160, 30, 80, "#8c5c3c", 3, 3) + R(600, Y + 160, 30, 80, "#8c5c3c", 3, 3);
  s += R(-10, Y - 2, 670, 82, SHT, 3.4, 18) + P_("M20 " + (Y + 44) + " q160 14 300 0 t300 2", "#c3c9da", 3);
  return s + (o.pil === 0 ? "" : pilw(70, Y - 14, 190, 62, PIL));
}
// السرير من فوق: ملاية ومخدة
function bedU(t, o) {
  o = o || {}; var s = bgC(o.bg || "#b98f6c") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>', x = o.x == null ? 30 : o.x, w = o.w || 580;
  s += R(x - 10, 128, w + 20, 40, "#8c5c3c", 3.4, 8) + R(x, 156, w, 1100, o.sheet || "#cfd8ea", 3.6, 26) + P_("M" + (x + 60) + " 720 q50 60 20 180 M" + (x + w - 60) + " 620 q-50 80 -10 190 M" + (x + w * 0.45) + " 940 q50 20 90 -10", "#a9b5cf", 5);
  return s + (o.nop ? "" : pilw(x + w / 2 + (o.px || 0), 268, Math.min(400, w - 50), 170, PIL));
}
// على جنبها من فوق. dir 1 = على الشمال (وشها يمين الشاشة)، -1 = على اليمين
function sideU(t, x, y, s, dir, o) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (s * dir).toFixed(4) + ' ' + s + ') translate(0 -520)">' + profP(t, Object.assign({ a: 52, c: -38, a2: 34, c2: -52, pose: "belly", shut: 1, smile: 1, ft: 24 }, o)) + '</g>'; }
// الست حامل من الأمام كاملة (نفس bodyF ببطن). o: l/r كوع وإيد، front الإيدين قدام البطن، k شد البطن
function pregF(t, o) {
  o = o || {}; var s = "", b = 5 * Math.sin(t * 1.6), L = o.l || [[-330, 690], [-90, 900 + b]], Rr = o.r || [[330, 640], [110, 690 + b]], bk = o.b == null ? 1 : o.b;
  s += shoeF(-1, 0) + shoeF(1, 0) + fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 1080 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540", "#a18a60", 2.2);
  var h = bustB(t, o); if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  var bel = PDEFS + '<g transform="translate(0 812) scale(' + bk + ')">' + fs("M-238 -20 C-250 -190 -120 -262 0 -262 C120 -262 250 -190 238 -20 C234 130 130 236 0 236 C-130 236 -234 130 -238 -20 Z", "url(#pBel)", 2.4, BLD) + P_("M-6 34 q6 10 12 0", "#8a444c", 3) + P_("M-150 176 C-60 230 60 230 150 176", "#a85c64", 2.4) + '</g>';
  var aL = armF(-1, L[0], L[1]), aR = armF(1, Rr[0], Rr[1]);
  return s + (o.backL ? aL : "") + (o.backR ? aR : "") + h + bel + (o.over || "") + (o.backL ? "" : aL) + (o.backR ? "" : aR);
}
function PF(x, y, s, t, o, k) { return GB(x, y, s, lwk(pregF(t, o), k || 2)); }
// وش زعلان/متفاجئ جوه السرير
function scaleW(x, y, s, t, kg) {   // ميزان: الكفة عند y
  var a = lerp(-120, 0, clamp(kg / 5)) - 0; var g = shape("M-150 0 H150 L128 34 H-128 Z", "#c9d3d8", true, 3.6) + R(-16, 34, 32, 40, STEEL, 3) + shape("M-130 74 H130 C150 74 160 90 160 110 L176 330 H-176 L-160 110 C-160 90 -150 74 -130 74 Z", "#d14d4a", true, 3.8) + circle(0, 206, 102, "#fbf7ec", false, 4), i;
  for (i = 0; i <= 10; i++) { var q = (-120 + i * 24) / 57.3; g += line(Math.sin(q) * 92, 206 - Math.cos(q) * 92, Math.sin(q) * (i % 2 ? 82 : 74), 206 - Math.cos(q) * (i % 2 ? 82 : 74), INK, i % 2 ? 2 : 4); }
  a = lerp(-120, 0, kg / 5); g += T("٠", -52, 250, 26, INK, 800) + T("٥", 0, 154, 30, HOTM, 900) + T("١٠", 50, 250, 26, INK, 800) + '<g transform="translate(0 206) rotate(' + f(a) + ')">' + shape("M-7 14 L0 -78 L7 14 Z", HOTM, false, 2.4) + '</g>' + circle(0, 206, 11, INK, false, 0);
  return G(x, y, s, g);
}
function wombI(x, y, s, t, o) { return G(x, y, 1, '<g transform="scale(' + s + ')">' + PDEFS + E(0, 0, 90, 108, WOMBW, 3) + E(0, 0, 80, 98, "url(#pW)", 2.2) + shape("M-52 -72 C-34 -104 18 -112 46 -82 C40 -70 28 -74 14 -80 C-10 -86 -34 -74 -42 -58 C-50 -56 -56 -62 -52 -72 Z", PLACC, true, 2.4) + tube([[-6, -82], [30, -58], [52, -20], [40, 12]], 7, "#c9a7c4") + G(8, 47, 1, '<g transform="scale(.47)">' + fetN(t, o || {}) + '</g>', 194) + '</g>'); }
function melon(x, y, s, t) { var g = "", i; for (i = -3; i <= 3; i++) g += P_("M" + i * 62 + " " + f(-Math.sqrt(1 - Math.pow(i * 62 / 250, 2)) * 196) + " q" + (i * 26 + 14) + " 60 " + i * 14 + " 120 t" + (i * 4) + " " + f(Math.sqrt(1 - Math.pow(i * 62 / 250, 2)) * 392 - 122), "#23551d", 17); return G(x, y, 1, '<g transform="scale(' + s + ')">' + PDEFS + E(0, 0, 250, 200, "url(#pML)", 7) + clipD("M-247 0 A247 197 0 1 0 247 0 A247 197 0 1 0 -247 0 Z", g) + P_("M0 -198 q-10 -44 30 -58", "#6b5a2c", 14) + '<ellipse cx="-90" cy="-90" rx="70" ry="34" fill="#fff" opacity=".22" transform="rotate(-30 -90 -90)"/></g>'); }
function pelvF(x, y, s, t, k) {   // حوض من قدام وجواه الرحم الصغير
  var g = "", H = "M-20 40 C-40 22 -70 20 -92 -6 C-120 -40 -190 -70 -204 -130 C-190 -176 -120 -170 -70 -126 C-50 -106 -30 -96 -26 -80 C-60 -70 -78 -30 -60 6 C-50 24 -30 30 -10 60 C-6 92 -40 120 -70 104 C-96 90 -104 50 -96 20";
  g += shape("M-34 -110 H34 L24 -40 L10 0 H-10 L-24 -40 Z", BONE, true, 3.4) + [-90, -66, -42].map(function (q) { return line(-20, q, 20, q, "#a59c84", 3); }).join("") + R(-26, -156, 52, 38, BONE, 3.4, 6) + R(-26, -200, 52, 38, BONE, 3.4, 6);
  [1, -1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M-28 -104 C-70 -150 -130 -186 -190 -164 C-226 -140 -204 -80 -160 -46 C-130 -22 -126 0 -124 22 C-126 70 -110 116 -74 122 C-44 122 -18 96 -6 66 L-6 40 C-30 34 -60 24 -72 -6 C-80 -36 -60 -70 -28 -104 Z", BONE, true, 3.6) + shape("M-92 52 C-100 76 -84 98 -66 92 C-48 84 -36 66 -46 54 C-60 44 -84 40 -92 52 Z", "#f2c9ae", false, 3) + '</g>'; });
  var p = 1 + 0.04 * Math.sin(t * 4); g += '<circle cx="0" cy="-14" r="' + f(92 * k) + '" fill="url(#glowO)" opacity=".5"/>' + '<g transform="translate(0 -16) scale(' + f(p * k * 10) / 10 + ')">' + shape("M-13 62 C-14 40 -52 10 -50 -22 C-48 -56 -22 -62 0 -62 C22 -62 48 -56 50 -22 C52 10 14 40 13 62 Z", WOMBW, true, 3.4) + shape("M-30 -20 C-30 -44 30 -44 30 -20 C28 4 8 20 0 24 C-8 20 -28 4 -30 -20 Z", "#cfe6ee", false, 2.4) + circle(4, -22, 10, FETS, false, 2) + shape("M-4 -14 C-16 -6 -8 10 4 6 C12 2 10 -10 8 -14 Z", FETS, false, 2) + '</g>';
  return G(x, y, 1, '<g transform="scale(' + s + ')">' + g + '</g>');
}
function meterH(x, y, w, k, title, col) { return card(x - w / 2, y, w, 112) + T(title, x, y + 40, 32, INK, 900) + R(x - w / 2 + 22, y + 58, w - 44, 34, "#e8dfc9", 3, 17) + '<rect x="' + f(x + w / 2 - 26 - (w - 52) * clamp(k)) + '" y="' + (y + 62) + '" width="' + f((w - 52) * clamp(k)) + '" height="26" rx="13" fill="' + col + '"/>'; }
function wombV(t, o) {   // لقطة كبيرة جوه الرحم: مشيمة فوق وحبل سري وجنين. o2 كمية الأكسجين
  o = o || {}; var s = R(-600, -600, 1840, 2300, "#e9a9a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>' + PDEFS, w = Math.sin(t * 1.2) * 6, i, k = o.o2 == null ? 1 : o.o2, X = o.X || 290, Y = (o.Y || 520) + Math.sin(t * 1.1) * 8, S = o.S || 1.18;
  s += E(320, 610, 312 + w, 400 - w, WOMBW, 4) + E(320, 610, 280 + w, 366 - w, "url(#pW)", 3);
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.08 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI) * 0.7, circle(110 + hash(i + 9) * 420, 900 - p * 560, 5 + 7 * hash(i + 4), "#f2fafc", false, 1.6)); }
  s += shape("M120 330 C160 236 480 236 520 330 C500 372 420 340 320 338 C220 340 140 372 120 330 Z", PLACC, true, 4) + P_("M200 312 q30 -30 60 -4 M300 300 q30 -26 60 0 M400 314 q26 -24 50 2", "#7a2a34", 5);
  var C = [[330, 334], [430, 400], [500, 520], [480, 660], [430, 740], [X + NAVEL[0] * S, Y + NAVEL[1] * S]]; s += tube(C, 24, "#c9a7c4") + P_(smooth(C), "#a8434f", 5, ' stroke-dasharray="16 14" stroke-dashoffset="' + f(-t * 70 * k) + '"');
  [200, 320, 440].forEach(function (x, j) { s += P_("M" + x + " -100 V280", "#7a2a26", 34) + P_("M" + x + " -100 V280", "#cf4a40", 26); });
  var n = Math.round(4 + 14 * k); for (i = 0; i < n; i++) { p = wrap(t * 0.3 * (0.5 + 0.5 * k) + i / n, 0, 1); var q = i % 3; s += O2(200 + q * 120, 20 + p * 290, 13); }
  for (i = 0; i < Math.round(2 + 5 * k); i++) { q = along(C, wrap(t * 0.2 * (0.4 + 0.6 * k) + i / Math.round(2 + 5 * k), 0, 1)); s += O2(q[0], q[1], 12); }
  return s + G(X, Y, 1, '<g transform="scale(' + S + ')">' + fetN(t, o) + '</g>', 3 * Math.sin(t * 0.9));
}
function O2(x, y, r) { return circle(x, y, r, "#fff4d8", false, 2.2) + T("O₂", x, y + r * 0.42, r * 1.15, HOTM, 900); }
function stk(x, y, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 5; i++) { var a = t * 2.4 + i * 1.257; s += op(clamp(k), star(x + Math.cos(a) * 150, y + Math.sin(a) * 40, 17, i % 2 ? "#ffd84a" : "#f0a04b", t * 90 + i * 30)); } return s; }
function docB(x, y, s, t, o) { return fig(x, y, s, "D", t, o || {}); }

// قلبة من فوق: k 0 = على ضهرها، 1 = على جنبها
function rollU(t, x, y, s, dir, k, oF, oS) { k = clamp(k); if (k < 0.5) return '<g transform="translate(' + f(x) + ' 0) scale(' + Math.max(0.3, 1 - 1.4 * k).toFixed(3) + ' 1)">' + PF(0, y - s * 416, s * 0.4, t, oF || {}) + '</g>'; var q = Math.max(0.3, 1.4 * k - 0.4); return '<g transform="translate(' + f(x - 30 * dir) + ' 0) scale(' + q.toFixed(3) + ' 1)">' + sideU(t, 0, y, s, dir, oS) + '</g>'; }
function gr(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + a + '" ry="' + b + '" fill="url(#pGr)" opacity="' + f(clamp(k)) + '"/>'; }
function ok(x, y, k, s) { return k <= 0 ? "" : G(x, y, s || 1, check(0, 0, k)); }
function no(x, y, k, s) { return crossMark(x, y, s || 2.2, k); }
function calW(x, y, s, top_, n, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, 1, '<g transform="scale(' + (s * k).toFixed(3) + ')">' + R(-95, -90, 190, 200, INK, 0, 16) + R(-100, -98, 190, 200, "#f8f2e4", 3.4, 16) + R(-100, -98, 190, 62, ORANGE, 3.4, 14) + T(top_, -5, -54, 38, "#fff", 900) + T(n, -5, 72, 92, INK, 900) + [-82, 72].map(function (q) { return R(q - 5, -114, 11, 34, STEEL, 2.4, 5); }).join("") + '</g>'); }
// نايمة صح بالمخدات من فوق: kp بين الركب، bp تحت البطن، rp ورا الضهر
function sleepU(t, x, y, s, kp, bp, rp, o) {
  var g = ""; if (rp > 0) g += '<g transform="translate(' + f(x - lerp(420, 128, ease(rp)) * s) + ' ' + f(y - 90 * s) + ') scale(' + s + ')">' + pilw(0, 0, 150, 470, "#e8c98a") + '</g>';
  if (bp > 0) g += '<g transform="translate(' + f(x + lerp(480, 190, ease(bp)) * s) + ' ' + f(y + 78 * s) + ') rotate(18) scale(' + s + ')">' + pilw(0, 0, 210, 130, "#e6a9ad") + '</g>';
  return g + sideU(t, x, y, s, 1, Object.assign({ kp: kp }, o));
}
// العدسة (cold_lib غيّر ترتيب مدخلات inset)
function magnL(x, y, r, inner, k, tx, ty) { var kk = clamp(k * 1.5); return (kk > 0 && tx != null ? P_("M" + f(tx) + " " + f(ty) + " L" + f(lerp(tx, x, kk)) + " " + f(lerp(ty, y, kk)), INK, 3.4, ' stroke-dasharray="9 8"') + circle(tx, ty, 9, "none", false, 3.4) : "") + inset(x, y, r, k - 0.2, inner) + (k > 0.4 ? circle(x, y, r, "none", false, 6) : ""); }
// الحامل تنام إزاي: مشهد لكل سطر (0 لـ34). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
function C0(z, x, y) { return camMove([320, 522, 1.0], [x || 320, y || 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function CK(K) { return function (u, d) { return camK(u, K.map(function (q) { return [q[0] < 0 ? d + 0.4 : q[0], q[1], q[2], q[3]]; })); }; }
function tU(u, i, w, d, o) { return E0((u - cue(i, w) + (o == null ? 0.12 : o)) / (d || 0.5)); }
function rug(y) { return E(320, y, 330, 60, "#d98f95", 3) + E(320, y, 290, 46, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>'); }
var GRN = "#5f8a3a", NVY = "#2b3a5c";

// 0: على ضهرها ✗، وتتقلب على بطنها ✗، طب إزاي؟
shot(0, CK([[0, 320, 560, 1.0], [-1, 320, 575, 1.1]]), function (u, d, t) {
  var r = tU(u, 0, "وفي", 0.9, 0.3), z = tU(u, 0, "طب", 0.4), a = nk(u, 0, "ضهرها؟"), b = nk(u, 0, "بطنها…"), W = r > 0.95 ? 1 : 0;
  var s = bedS(t, 700, {}) + layP(t, 330, 700, 0.62, lerp(1, -1, r), { pose: r > 0.5 ? "face" : "head", worry: 1, shut: 0, tilt: W * 4 * Math.sin(t * 5) });
  if (r < 0.2) s += no(300, 430, a, 2.3); if (r > 0.9 && z < 0.5) s += no(300, 430, b, 2.3);
  return s + qMark(300, 400, nk(u, 0, "طب"), t, 1.5) + qMark(110, 470, nk(u, 0, "تنام") * (z > 0 ? 1 : 0), t + 1, 0.7) + qMark(520, 520, nk(u, 0, "إزاي؟"), t + 2, 0.8);
});
// 1: أول الحمل: أي وضع تمام
shot(1, CK([[0, 320, 560, 1.0], [-1, 320, 560, 1.08]]), function (u, d, t) {
  var a = E0((u - 0.75) / 0.4), b = E0((u - 1.3) / 0.35), r = 1 - 2 * a + 2 * b;
  return bedS(t, 700, { wall: "#e4dcc6" }) + layP(t, 330, 700, 0.62, r, { b: 0.08, pose: r > 0 ? "head" : "face", shut: 1, smile: 1 }) + calW(150, 300, 1.05, "الشهر", "١-٣", nk(u, 1, "شهور")) + ok(300, 480, nk(u, 1, "زي"), 1.5) + zzz(180, 590, t, 1, NVY);
});
// 2: الرحم الصغير جوه الحوض
shot(2, CK([[0, 320, 470, 1.0], [-1, 320, 560, 1.1]]), function (u, d, t) {
  var k = E0((u - 0.35) / 0.6), s = bg2("#dfe8e2", "#c9a27a", 960) + PF(320, 210, 0.4, t, { b: 0.42, sm: 1 });
  return s + magnL(320, 740, 262, G(0, 0, 1, '<g transform="scale(1.12)">' + pelvF(0, 26, 1, t, 1) + '</g>'), k, 320, 590) + lab_(320, 750, 135, 470, "الرحم", "#a8434f", nk(u, 2, "صغير،", 0.6), 38) + lab_(470, 690, 478, 470, "عضم الحوض", BLUE, nk(u, 2, "عضم", 0.6), 31);
});
// 3: الرحم بيكبر شهر ورا شهر
shot(3, CK([[0, 320, 540, 1.0], [-1, 330, 540, 1.12]]), function (u, d, t) {
  var k = E0((u - 0.4) / (d - 0.7)), m = Math.round(lerp(3, 9, k)), up = tU(u, 3, "ويطلع", 0.4);
  return paper() + sideU(t, 250, 560, 0.94, 1, { a: 2, c: -2, a2: -4, c2: -8, ft: 0, pose: "none", see: 1, b: lerp(0.05, 1, k), shut: 0, smile: 1 }) + calW(515, 240, 1.0, "الشهر", ar(m), E0(u / 0.2)) + (up > 0 ? arrow(505, 640 + 8 * Math.sin(t * 6), 505, 460 + 8 * Math.sin(t * 6), HOTM, 18, up) : "") + pill("بيكبر", 510, 720, nk(u, 3, "بيكبر"), HOTM, 40);
});
// 4: الميزان
shot(4, CK([[0, 320, 560, 1.0], [-1, 320, 560, 1.08]]), function (u, d, t) {
  var a = E0((u - 0.5) / 0.5), k = E0((u - 0.95) / (cue(4, "خمسة") - 0.8)), kg = 5 * k + (k >= 1 ? 0.12 * Math.sin(t * 9) * Math.exp(-(u - cue(4, "خمسة"))) : 0);
  return bg2("#f0e2c8", "#c9a27a", 930) + scaleW(320, 640, 1, t, kg) + wombI(320, lerp(120, 444, a), 1.8, t, { arm: 0.5, sp: 3, mood: "smile" }) + nb("٥ كيلو", 320, 190, nk(u, 4, "خمسة"), 38);
});
// 5: بطيخة ٢٤ ساعة
shot(5, CK([[0, 320, 540, 1.0], [-1, 320, 550, 1.03]]), function (u, d, t) {
  var k = pop(nk(u, 5, "بطيخة", 0.9)), s = bg2("#d9cfe2", "#c9a27a", 930) + winN(420, 170, 150, 170, t, Math.sin(u * 2.6) > 0) + rug(1000);
  s += PF(300, 300, 0.42, t, { worry: 0.9, gy: 0.5, backL: 0, over: k > 0 ? '<g transform="translate(0 800) scale(' + k.toFixed(3) + ')">' + melon(0, 0, 1.2, t) + '</g>' : "", l: [[-400, 760], [-150, 1000]], r: [[400, 760], [150, 1000]] });
  return s + G(120, 260, 1, wallClock(0, 0, 88, u, 9)) + pill("٢٤ ساعة", 135, 410, nk(u, 5, "أربعة"), NVY, 42);
});
// 6: الوزن ينام على ضهرها
shot(6, CK([[0, 320, 560, 1.0], [-1, 320, 600, 1.18]]), function (u, d, t) {
  var k = E0((u - 0.4) / 1.3), tl = 62 * (1 - k), s = bedS(t, 700, {}) + layP(t, 330, 700, 0.62, 1, { tilt: tl, a: tl, c: tl, pose: k > 0.6 ? "head" : "down", shut: 0, worry: 1 });
  if (u > cue(6, "ينام") - 0.1) s += arrow(325, 330 + 10 * Math.sin(t * 6), 325, 500 + 10 * Math.sin(t * 6), HOTM, 22, tU(u, 6, "ينام", 0.4));
  return s + (k > 0.9 ? nb("٥ كيلو", 325, 290, nk(u, 6, "ينام"), 34) : "") + qMark(505, 490, nk(u, 6, "ضهرك؟"), t, 0.9);
});
// 7: العمود الفقري والوريد (واقفة، من جوه)
var STP = { a: 2, c: -2, a2: -4, c2: -8, ft: 0, pose: "none", see: 1, shut: 0 };
function stP(t, x, y, s, o) { return sideU(t, x, y, s, 1, Object.assign({}, STP, o)); }
shot(7, CK([[0, 320, 540, 0.95], [1.2, 300, 520, 1.0], [-1, 290, 520, 1.16]]), function (u, d, t) {
  var v = nk(u, 7, "أكبر", 0.6);
  return paper() + stP(t, 250, 560, 1.18, { gv: clamp(v) }) + lab_(340, 530, 485, 330, "الرحم", "#a8434f", nk(u, 7, "الرحم", 0.6), 38) + lab_(196, 490, 150, 760, "العمود الفقري", "#8a7a50", nk(u, 7, "العمود", 0.6), 32) + lab_(240, 640, 415, 870, "أكبر وريد", VEIND, v, 44);
});
// 8: الدم راجع من الرجلين للقلب
shot(8, CK([[0, 320, 700, 1.25], [2.4, 320, 560, 1.0], [-1, 310, 440, 1.2]]), function (u, d, t) {
  var h = nk(u, 8, "قلبك."), p = E0((u - 0.8) / 2.0);
  return paper() + stP(t, 250, 540, 0.94, { gv: 0.5 }) + (p > 0 && p < 1 ? arrow(485, 850, 485, lerp(840, 420, p), VEIND, 16, 1) : arrow(485, 850, 485, 420 + 8 * Math.sin(t * 6), VEIND, 16, 1)) + pill("من رجليكي", 470, 900, nk(u, 8, "رجليكي"), VEIND, 38) + pill("لقلبك", 485, 340, h, HOTM, 42) + op(clamp(h), ring(268, 346, 40, t, 1));
});
// 9: تنام على ضهرها والرحم يضغط الوريد
var Y9 = 690, S9 = 1.2;
shot(9, CK([[0, 320, 540, 1.0], [1.4, 320, 540, 1.0], [-1, 330, 600, 1.3]]), function (u, d, t) {
  var r = E0((u - 0.15) / 0.85), q = tU(u, 9, "بينزل", 0.8), S = lerp(0.94, S9, r), s = paper() + op(r, R(-600, Y9, 1840, 130, SHT, 4) + R(-600, Y9 + 130, 1840, 700, "#a8704a", 3.4) + '<rect x="-600" y="' + (Y9 + 130) + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>');
  s += layP(t, lerp(250, 350, r), lerp(620, Y9, r), S, 1, { tilt: 90 * (1 - r), see: 1, pose: r > 0.7 ? "head" : "none", sq: q, shut: 0, worry: 1, a: 2, c: -2 });
  var w = LW(350, Y9, S9, [-14, 505]), z = LW(350, Y9, S9, [100, 492]);
  if (q > 0) s += arrow(z[0], 360 + 8 * Math.sin(t * 7), z[0], 480 + 8 * Math.sin(t * 7), HOTM, 20, q);
  return s + pill("تقل الرحم", z[0], 320, nk(u, 9, "بتقله"), "#a8434f", 38) + lab_(w[0], w[1], 330, 790, "الوريد مضغوط", HOTM, nk(u, 9, "ويضغطه.", 0.6), 38);
});
// 10: خرطوم وحد داس عليه
shot(10, CK([[0, 320, 540, 1.0], [-1, 330, 590, 1.12]]), function (u, d, t) {
  var k = tU(u, 10, "داس", 0.3, 0.25), y = 760, w = lerp(58, 14, k), s = bg2("#d6ebf2", "#9cc27a", 640), i, col = "#4e9a5a";
  s += E(560, 880, 120, 26, "#7fb3d0", 3) + R(24, 480, 46, 330, "#9aa5ab", 3.4, 6) + shape("M24 520 H110 V580 H84 V556 H24 Z", "#c9b27a", true, 3.4) + P_("M20 470 H76 M48 470 V500", "#c0392b", 14) + P_("M97 580 V700 Q97 " + y + " 160 " + y, INK, 62) + P_("M97 580 V700 Q97 " + y + " 160 " + y, col, 55);
  var up = function (x) { var g = Math.exp(-Math.pow((x - 330) / 60, 2)); return 29 - 24 * k * g; }, A = [], B = []; for (i = 0; i <= 30; i++) { var x = 150 + i * 12; A.push([x, y + 29 - 2 * up(x)]); B.unshift([x, y + 29]); }
  s += '<path d="' + poly(A.concat(B)) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3.6"/>' + P_("M160 " + (y - 12) + " H" + f(lerp(500, 240, k)), "#a4d8a0", 6) + R(500, y - 34, 40, 68, "#c9b27a", 3.4, 4);
  for (i = 0; i < 9; i++) s += circle(160 + wrap(t * lerp(150, 26, k) + i * 40, 0, lerp(340, 120, k)), y + 6 * Math.sin(i * 2), 7, "#bfe3f5", false, 1.4);
  s += op(1 - k, P_("M542 " + (y + 2) + " C590 " + (y + 4) + " 604 " + (y + 60) + " 606 " + (y + 118), INK, 40) + P_("M542 " + (y + 2) + " C590 " + (y + 4) + " 604 " + (y + 60) + " 606 " + (y + 118), "#6db8dd", 34) + P_("M552 " + (y - 2) + " C590 " + (y + 4) + " 600 " + (y + 60) + " 602 " + (y + 110), "#d5eef9", 6, ' stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 160) + '"')); var n = k > 0.6 ? 3 : 0; for (i = 0; i < n; i++) { var p = wrap(t * (k > 0.6 ? 0.9 : 1.6) + i / n, 0, 1); s += dropS(545 + (k > 0.6 ? 6 : 90) * p + 4 * Math.sin(i), y + 4 + 110 * p * p, k > 0.6 ? 0.6 : 0.8, "#6db8dd"); }
  s += '<g transform="translate(330 ' + f(lerp(300, y - 8, k)) + ')">' + shape("M-64 -1100 L-46 -84 H46 L70 -1100 Z", "#4a6f94", true, 3.8) + R(-54, -104, 108, 30, "#3b5a7a", 3.4, 6) + shape("M-46 -76 C-62 -30 -60 -16 -58 0 H118 C126 -34 84 -50 46 -76 Z", "#a55a33", true, 3.8) + R(-62, -4, 184, 18, "#3a2a20", 3, 6) + P_("M20 -62 l16 -12 M36 -50 l16 -12", "#f4efe0", 5) + '</g>';
  return s + pill("المية بتقل", 470, 560, nk(u, 10, "برجله.", 0.4), HOTM, 38);
});
// 11: الرنين والرقم
shot(11, CK([[0, 300, 330, 1.12], [2.3, 295, 320, 1.2], [3.1, 320, 522, 1.0], [-1, 320, 530, 1.0]]), function (u, d, t) {
  var c = cue(11, "الدم"), k = E0((u - cue(11, "قل") + 0.1) / 1.0), sl = E0((u - 0.3) / 1.4), g = nk(u, 11, "الدم", 0.6), s = bg2("#dbe6ea", "#c3cdd0", 590), i;
  s += R(150, 60, 400, 440, "#f4f3ee", 4, 60) + '<rect x="150" y="60" width="400" height="440" rx="60" fill="url(#hatch)" opacity=".35"/>' + circle(350, 290, 172, "#d5dcdf", false, 3.4) + circle(350, 290, 146, "#1c2733", false, 3.4);
  for (i = 0; i < 3; i++) s += op(0.7 * (1 - wrap(t * 0.8 + i / 3, 0, 1)), circle(350, 290, 40 + 104 * wrap(t * 0.8 + i / 3, 0, 1), "none", false, 4).replace(INK, "#7fd0ea"));
  s += R(-600, 388, 1060, 30, "#e9e6dd", 3.4, 8) + R(60, 418, 90, 150, "#c9d0d2", 3.4, 6) + layP(t, lerp(80, 240, sl), 388, 0.4, 1, { pose: "down", shut: 1 }) + pill("أشعة الرنين", 350, 100, nk(u, 11, "الرنين"), VEIND, 32) + pill("الشهر التاسع", 400, 545, nk(u, 11, "الشهر") * (g > 0 ? 0 : 1), "#a8434f", 34);
  if (g > 0) { g = E0(g); var X = 30, Y = 620 + 60 * (1 - g); s += op(g, card(X, Y, 580, 390) + T("الدم في الوريد", 320, Y + 54, 38, INK, 900) + R(80, Y + 80, 90, 250, "#e8dfc9", 3.4, 14) + '<rect x="84" y="' + f(Y + 84 + 242 * 0.85 * k) + '" width="82" height="' + f(242 * (1 - 0.85 * k)) + '" rx="10" fill="' + VEIN + '"/>' + line(180, Y + 86, 214, Y + 86, INK, 3) + T("على جنبها", 125, Y + 368, 28, INK, 800) .replace("على جنبها", k > 0.3 ? "على ضهرها" : "على جنبها") + T("−" + ar(Math.round(85 * k)) + "٪", 410, Y + 210, 108, HOTM, 900) + G(410, Y + 290, 1, E(0, 0, 80, lerp(40, 8, k), VEIN, 4) + E(0, 0, 66, lerp(28, 3, k), VEINL, 2))); }
  return s;
});
// 12: طريق تاني أصغر
function backScene(t, o) { return paper() + R(-600, Y9, 1840, 130, SHT, 4) + R(-600, Y9 + 130, 1840, 700, "#a8704a", 3.4) + '<rect x="-600" y="' + (Y9 + 130) + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + layP(t, 350, Y9, S9, 1, Object.assign({ see: 1, pose: "head", sq: 1, a: 2, c: -2, shut: 1 }, o)); }
shot(12, CK([[0, 330, 590, 1.2], [-1, 320, 610, 1.3]]), function (u, d, t) {
  var k = tU(u, 12, "وبيفتح", 0.7), w = LW(350, Y9, S9, [-42, 480]), v = LW(350, Y9, S9, [-14, 505]);
  return backScene(t, { azy: k }) + no(v[0], v[1] - 4, E0((u - 0.2) / 0.3), 0.7) + pill("مقفول تقريبًا", 330, 370, E0((u - 0.2) / 0.3), HOTM, 32) + lab_(w[0] - 60, w[1], 320, 800, "طريق تاني", AZYD, nk(u, 12, "طريق", 0.6), 42);
});
// 13: مش بيعوض كل اللي نقص
shot(13, CK([[0, 320, 540, 1.0], [-1, 320, 540, 1.03]]), function (u, d, t) {
  var q = nk(u, 13, "كل", 0.5), lv = 0.72 - 0.0 * u, H = "M320 900 C60 720 70 500 190 480 C260 470 310 520 320 570 C330 520 380 470 450 480 C570 500 580 720 320 900 Z", s = paper(), i, y = lerp(900, 480, E0(u / 1.4) * lv) + 4 * Math.sin(t * 3);
  s += P_("M90 -40 V250 Q90 330 150 340 Q215 350 215 440", VEIND, 66) + P_("M90 -40 V250 Q90 330 150 340 Q215 350 215 440", VEIN, 58) + P_("M560 -40 V260 Q560 340 480 350 Q430 356 430 440", AZYD, 34) + P_("M560 -40 V260 Q560 340 480 350 Q430 356 430 440", "#a9d874", 27);
  s += shape("M10 130 C50 140 60 170 76 200 C60 230 50 260 10 270 Z M170 130 C130 140 120 170 104 200 C120 230 130 260 170 270 Z", WOMBW, true, 4);
  for (i = 0; i < 3; i++) { var p = along([[90, 200], [90, 260], [150, 340], [215, 440], [215, 560]], wrap(t * 0.35 + i / 3, 0, 1)); s += circle(p[0], p[1], 9, VEINL, false, 2); }
  for (i = 0; i < 9; i++) { p = along([[560, 0], [560, 260], [480, 350], [430, 440], [430, 560]], wrap(t * 0.4 + i / 9, 0, 1)); s += circle(p[0], p[1], 8, AZY, false, 2); }
  s += shape(H, "#fbe3da", false, 5) + clipD(H, '<path d="M0 ' + f(y) + ' q80 -18 160 0 t160 0 t160 0 t160 0 V940 H0 Z" fill="#d8453a"/><path d="M0 ' + f(y + 30) + ' q80 -18 160 0 t160 0 t160 0 t160 0 V940 H0 Z" fill="#b93228" opacity=".5"/>') + P_(H, INK, 5);
  s += op(clamp(q), P_("M70 520 H570", INK, 4, ' stroke-dasharray="14 10"') + G(0, 0, 1, arrow(320, 585, 320, 530, HOTM, 8, 1) + arrow(320, 530, 320, 585, HOTM, 8, 1)));
  return s + pill("المطلوب", 520, 480, q, INK, 32) + pill("الناقص", 440, 560, nk(u, 13, "نقص.", 0.4), HOTM, 34) + pill("الوريد", 130, 95, E0(u / 0.3), VEIND, 32) + pill("الطريق التاني", 460, 95, E0(u / 0.3), AZYD, 32) + pill("القلب", 320, 960, E0(u / 0.3), "#a8262a", 38);
});
// 14: دوخة ونهجان
shot(14, CK([[0, 320, 540, 1.0], [-1, 320, 520, 1.04]]), function (u, d, t) {
  var z = nk(u, 14, "بدوخة", 0.5), n = nk(u, 14, "نهجان.", 0.4), a = clamp(z) * 5 * Math.sin(t * 2.6), hb = 1 + 0.12 * Math.pow(Math.abs(Math.sin(t * 1.7)), 4);
  var s = bg2("#cfd9e6", "#c9a27a", 900) + '<g transform="rotate(' + f(a) + ' 320 900)">' + BM(330, 560, 1.12, t, { worry: 1, gx: clamp(z) * Math.cos(t * 2.6), gy: 0.3 }, 1) + '</g>' + stk(320 + a * 6, 290, z, t);
  if (n > 0) s += breath(410, 740, t, clamp(n)) + breath(425, 765, t + 0.5, clamp(n));
  s += pbub(135, 170, E0((u - 0.3) / 0.3), circle(0, 0, 96, "#f8f2e4", false, 4) + '<g transform="scale(' + (2.6 * hb).toFixed(3) + ')">' + heart(0, 4, 1, "#d8362e") + '</g>') + (u > cue(14, "بيقل،") - 0.1 ? arrow(258, 100, 258, 220 + 6 * Math.sin(t * 6), HOTM, 16, tU(u, 14, "بيقل،", 0.4)) : "");
  return s + pill("دوخة", 520, 250, z, VEIND, 42) + pill("نهجان", 500, 820, n, HOTM, 42);
});
// 15: أكسجين أقل للبيبي
shot(15, CK([[0, 320, 330, 1.35], [2.0, 320, 500, 1.02], [-1, 320, 540, 1.06]]), function (u, d, t) {
  var k = 1 - 0.7 * tU(u, 15, "بيقل،", 0.9);
  return wombV(t, { o2: k, arm: 0.4, sp: 3 }) + lab_(400, 330, 500, 210, "المشيمة", "#a8434f", nk(u, 15, "للمشيمة", 0.6), 38) + (nk(u, 15, "أكسجين") > 0 ? op(E0(nk(u, 15, "أكسجين")), meterH(320, 900, 460, lerp(1, 0.35, tU(u, 15, "أقل", 0.6, 0.3)), "أكسجين البيبي", HOTM)) : "");
});
// 16: طب والبيبي؟
shot(16, CK([[0, 320, 560, 1.0], [-1, 330, 540, 1.3]]), function (u, d, t) {
  return wombV(t, { o2: 0.3, arm: 0.6, sp: 4, S: 1.3, Y: 500 }) + cloud(500, 330, 1.05, T("؟", 0, 38, 120, HOTM, 900), nk(u, 16, "بيعمل", 0.4)) + trailDots(385, 470, 450, 400, clamp(nk(u, 16, "بيعمل", 0.4)));
});
// 17: العلما بيراقبوا بالليل
shot(17, CK([[0, 320, 520, 1.0], [-1, 320, 530, 1.08]]), function (u, d, t) {
  var Dd = function (x, look, alt) { var g = docB(x, 412, 0.9, t, { arms: [[[70, 100], [20, 118]], [[74, 96], [34, 70]]], face: { gx: look } }); return alt ? g.split("#8d8a86").join("#3a2a20") : g; };
  var tr = "M212 300 h24"; for (var i = 0; i < 4; i++) tr += " l8 -26 l12 50 l10 -40 l8 16 h14";
  var mid = Dd(110, 1) + Dd(540, -1, 1) + R(180, 210, 280, 190, "#d9d6cc", 4, 16) + R(196, 226, 248, 158, "#14251f", 3, 8) + clipD("M196 226 H" + f(196 + 248 * wrap(t * 0.5, 0.05, 1)) + " V384 H196 Z", P_(tr, "#6fe08a", 5)) + heart(415, 252, 0.8 + 0.2 * Math.sin(t * 6), "#ff6b5e") + R(306, 400, 28, 200, "#9aa5ab", 3);
  var s = bedS(t, 720, { wall: "#37466e", nowin: 1, mid: mid }) + layP(t, 330, 720, 0.62, 1, { pose: "head", shut: 1 }), b = LW(330, 720, 0.62, [206, 500]);
  s += P_("M" + f(b[0] - 4) + " " + f(b[1] - 2) + " C" + f(b[0] + 30) + " 520 360 480 330 396", "#e8e4d8", 5) + R(b[0] - 26, b[1] - 8, 52, 18, "#e25a4b", 3, 6);
  return s + G(320, 100, 1, wallClock(0, 0, 76, u, 8)) + moon(560, 110, 38) + zzz(150, 590, t, 1, "#fff") + pill("بيراقبوا البيبي", 320, 935, nk(u, 17, "راقبوا"), VEIND, 40);
});
// 18: بيهدى وحركته تقل
shot(18, CK([[0, 320, 540, 1.0], [-1, 320, 560, 1.06]]), function (u, d, t) {
  var k = tU(u, 18, "بيهدى", 1.1), s = wombV(t, { o2: 0.3, arm: lerp(0.9, 0.03, k), sp: 5, mood: "calm", Y: 500 });
  s += pbub(150, 160, nk(u, 18, "أمه", 0.4), circle(0, 0, 112, "#f8f2e4", false, 4.4) + clipD("M-110 0 A110 110 0 1 0 110 0 A110 110 0 1 0 -110 0 Z", bgC("#37466e") + R(-200, 34, 400, 200, SHT, 3) + layP(t, 2, 34, 0.2, 1, { pose: "head", shut: 1 })));
  return s + meterH(320, 900, 460, lerp(0.92, 0.18, k), "حركة البيبي", "#4a80b8") + zzz(390, 440, t, k, NVY);
});
// 19: بيوفر الأكسجين
shot(19, CK([[0, 320, 540, 1.0], [-1, 320, 560, 1.08]]), function (u, d, t) {
  var r = tU(u, 19, "تتقلبي.", 0.6), k = nk(u, 19, "بيوفّر", 0.4), s = wombV(t, { o2: lerp(0.3, 1, r), arm: lerp(0.03, 0.5, r), sp: 4, mood: r > 0.5 ? "smile" : "calm", Y: 500 });
  s += meterH(320, 900, 460, lerp(0.35, 0.9, r), "أكسجين البيبي", r > 0.4 ? GRN : "#e09a2c") + pill("وضع التوفير", 190, 100, k * (r > 0.3 ? 0 : 1), GRN, 38);
  if (u > cue(19, "لحد") - 0.1) s += pbub(490, 165, nk(u, 19, "لحد", 0.4), circle(0, 0, 118, "#f8f2e4", false, 4.4) + clipD("M-116 0 A116 116 0 1 0 116 0 A116 116 0 1 0 -116 0 Z", bgC("#cfd8ea") + rollU(t, 0, 10, 0.2, 1, r, { shut: 1 }, {})));
  return s;
});
// 20: الأسبوع ٢٨: على جنبك
shot(20, CK([[0, 320, 540, 1.0], [-1, 320, 560, 1.08]]), function (u, d, t) {
  var c = cue(20, "التمانية"), n = Math.round(lerp(12, 28, E0((u - 0.4) / (c - 0.3)))), r = tU(u, 20, "جنبك.", 0.8, 0.75), dn = E0((u - c - 0.7) / 0.5);
  var s = bedU(t) + rollU(t, 320, 640, 0.88, 1, r, { shut: 0, gy: -0.2 }, {}) + calW(lerp(320, 510, dn), lerp(500, 190, dn), lerp(1.9, 0.9, dn), "أسبوع", ar(n), E0(u / 0.3));
  if (u > c - 0.1 && dn < 0.1) s += ring(315, 545, 120, t, tU(u, 20, "التمانية", 0.4));
  return s + ok(110, 900, r > 0.95 ? (u - cue(20, "جنبك.") + 0.05) / 0.3 : 0, 1.3);
});
// 21: بالليل وفي القيلولة
shot(21, CK([[0, 320, 540, 1.0], [-1, 320, 540, 1.05]]), function (u, d, t) {
  var n = E0((u - cue(21, "القيلولة.") + 0.6) / 0.4), P = function (night) { return (night ? bgC("#26345f") + R(20, 200, 290, 1000, "#7f8fbd", 3.6, 24) : bgC("#f4dfae") + R(330, 170, 290, 1000, "#4f8f8a", 3.6, 40) + R(348, 210, 254, 900, "#72b0a8", 3, 24)) + pilw(night ? 165 : 475, 290, 230, 120, night ? "#dfe4f2" : "#f0b65a"); };
  var L = clipD("M-300 -300 H317 V1400 H-300 Z", P(1) + sideU(t, 135, 640, 0.72, 1, {}) + moon(80, 90, 40) + [0, 1, 2, 3, 4].map(function (i) { return op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.6 + i)), dotC(130 + i * 38, 60 + hash(i) * 100, 3.4, "#fff8d8")); }).join("")), Rr = clipD("M323 -300 H940 V1400 H323 Z", P(0) + sideU(t, 445, 640, 0.72, 1, {}) + sunS(560, 90, 42, t));
  return L + Rr + '<rect x="323" y="-300" width="700" height="1700" fill="#1d2540" opacity="' + f(0.55 * (1 - n)) + '"/>' + line(320, -300, 320, 1400, INK, 7) + pill("بالليل", 165, 985, nk(u, 21, "الليل،"), "#4a5f92", 42) + pill("القيلولة", 480, 985, nk(u, 21, "القيلولة."), "#d0862a", 42) + ok(255, 190, nk(u, 21, "الليل،"), 0.8) + ok(380, 190, nk(u, 21, "القيلولة."), 0.8);
});
// 22: المية والعضلات بتحمي البيبي
shot(22, CK([[0, 320, 560, 1.0], [-1, 320, 560, 1.06]]), function (u, d, t) {
  var m = nk(u, 22, "مية", 0.5), a = nk(u, 22, "وعضلات", 0.5), c = nk(u, 22, "بتحميه."), pr = u > cue(22, "البيبي") ? 0.5 + 0.5 * Math.sin(t * 3) : 0, i, s = wombV(t, { o2: 0.9, arm: 0.35, mood: "smile", Y: 510 });
  if (u < cue(22, "البيبي") - 0.15) return bedS(t, 720, {}) + layP(t, 330, 720, 0.62, -1, { pose: "face", worry: 1, shut: 0, tilt: 3 * Math.sin(t * 4) }) + qMark(300, 420, nk(u, 22, "وعلى"), t, 1.4);
  if (m > 0) for (i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(clamp(m) * 0.8 * (1 - p), E(310, 600, 170 + 110 * p, 230 + 130 * p, "none", 6).replace(INK, "#4a9cc4")); }
  if (a > 0) s += op(clamp(a) * (0.6 + 0.4 * Math.sin(t * 5)), E(320, 610, 297, 384, "none", 30).replace(INK, "#d8382c"));
  return s + pill("مية", 150, 800, m, "#3f93b8", 46) + pill("عضلات الرحم", 420, 950, a, "#b03a42", 40) + ok(520, 200, c, 1.5);
});
// 23: كإنك نايمة فوق كورة
shot(23, CK([[0, 320, 560, 1.0], [-1, 320, 560, 1.12]]), function (u, d, t) {
  var g = tU(u, 23, "تكبر،", 0.7, 0.4), k = nk(u, 23, "كورة،", 0.6), b = tU(u, 23, "كإنك", 0.5), w = 9 * Math.sin(t * 4) * lerp(0.4, 1, b), Y = 760, bx = 330 + w * 1.5, r = 118 * pop(b), s = bedS(t, Y, {}), i;
  if (r > 5) { s += '<g transform="translate(' + f(bx) + ' ' + f(Y - r) + ') rotate(' + f(w * 3) + ')">'; for (i = 0; i < 6; i++) { var a = i * 1.0472, z = a + 1.0472; s += '<path d="M0 0 L' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(Math.cos(z) * r) + ' ' + f(Math.sin(z) * r) + ' Z" fill="' + ["#d8453a", "#f7f2e6", "#3f8fb8", "#f7f2e6", "#f2b63c", "#f7f2e6"][i] + '" stroke="' + INK + '" stroke-width="3"/>'; } s += circle(0, 0, 15, "#f7f2e6", false, 3) + circle(0, 0, r, "none", false, 4) + '</g>'; }
  s += layP(t, 330, Y - Math.max(0, 2 * r - 8), 0.62, -1, { b: lerp(0.15, 1, g), pose: "fwd", worry: 1, shut: 0, tilt: w });
  return s + no(520, 300, nk(u, 23, "هترتاحي."), 2) + pill("زي الكورة", 170, 200, k, HOTM, 40);
});
// 24: الحل: على جنبك
shot(24, CK([[0, 320, 540, 1.0], [-1, 320, 535, 1.0]]), function (u, d, t) {
  var r = tU(u, 24, "نامي", 0.9), k = nk(u, 24, "جنبك."), s = bedU(t) + rollU(t, 320, 640, 0.92, 1, r, { shut: 0 }, {}), i;
  if (r > 0 && r < 1) s += P_("M180 200 C230 130 410 130 460 210", HOTM, 14) + arrow(440, 180, 470, 235, HOTM, 14, 1);
  return s + pill("الحل", 320, 80, nk(u, 24, "الحل…"), GRN, 56) + ok(530, 870, k, 1.6) + (k > 0 ? sparkle(320, 600, t, clamp(k), 8, 280) : "");
});
// 25: الرحم يبعد والوريد يفتح
shot(25, CK([[0, 320, 540, 1.0], [-1, 320, 550, 1.05]]), function (u, d, t) {
  var k = tU(u, 25, "بيميل", 0.9), q = nk(u, 25, "يمشي", 0.4), s = bedU(t, { px: -60 }) + sideU(t, 240, 560, 1.22, 1, { see: 1, sq: 1 - k, gv: clamp(q), pose: "none", flow: lerp(0.25, 1.15, k) });
  if (k > 0) s += arrow(395, 700, 395 + 120 + 8 * Math.sin(t * 6), 700, HOTM, 18, k);
  return s + pill("بعيد عن الوريد", 455, 780, nk(u, 25, "بعيد"), "#a8434f", 34) + lab_(226, 540, 165, 860, "الوريد مفتوح", VEIND, nk(u, 25, "يرجع", 0.6), 34) + ok(540, 150, q, 1.2);
});
// 26: الشمال ولا اليمين
shot(26, CK([[0, 320, 540, 1.0], [-1, 320, 540, 1.04]]), function (u, d, t) {
  var a = nk(u, 26, "الشمال"), b = nk(u, 26, "اليمين؟"), c = nk(u, 26, "الاتنين"), H = function (x0, col) { return bgC("#b98f6c") + R(x0 + 14, 200, 290, 1000, col, 3.6, 24) + pilw(x0 + 160, 292, 236, 124, PIL); };
  var s = clipD("M323 -300 H940 V1400 H323 Z", H(320, "#cfe3d8") + sideU(t, 450, 640, 0.72, 1, {})) + clipD("M-300 -300 H317 V1400 H-300 Z", H(0, "#e8dcc4") + sideU(t, 190, 640, 0.72, -1, {}));
  s += '<rect x="323" y="-300" width="700" height="1700" fill="#fff" opacity="' + f(0.12 * (a > 0 && b <= 0 ? 1 : 0)) + '"/>' + line(320, -300, 320, 1400, INK, 7) + pill("الشمال", 480, 90, a, VEIND, 48) + pill("اليمين", 160, 90, b, "#b0673f", 48);
  if (b > 0 && c <= 0) s += qMark(320, 560, b, t, 1);
  return s + ok(480, 960, c, 1.25) + ok(160, 960, c, 1.25) + pbub(320, 560, nk(u, 26, "أمان"), circle(0, 0, 62, "#f8f2e4", false, 4) + P_("M-26 -13 H26 M-26 13 H26", GRN, 13));
});
// 27: مخدة بين الركب
shot(27, CK([[0, 320, 540, 1.0], [1.6, 325, 610, 1.08], [-1, 320, 570, 1.02]]), function (u, d, t) {
  var b = tU(u, 27, "اتني", 0.7, 0), k = tU(u, 27, "مخدة", 0.6, 0.35), g1 = nk(u, 27, "ضهرك"), g2 = nk(u, 27, "وحوضك"), s = bedU(t, { px: -30 });
  s += sleepU(t, 280, 610, 0.92, k, 0, 0, { a: lerp(2, 52, b), c: lerp(-2, -38, b), a2: lerp(-4, 34, b), c2: lerp(-8, -52, b), ft: 24 * b }) + gr(222, 540, 60, 130, clamp(g1) * (0.7 + 0.3 * Math.sin(t * 5))) + gr(262, 668, 84, 70, clamp(g2) * (0.7 + 0.3 * Math.sin(t * 5)));
  return s + lab_(440, 800, 480, 960, "بين الركب", "#3f7f94", nk(u, 27, "بينهم", 0.6), 38) + pill("ضهرك", 125, 460, g1, GRN, 34) + pill("حوضك", 125, 720, g2, GRN, 34);
});
// 28: مخدة تحت البطن
shot(28, CK([[0, 320, 570, 1.02], [-1, 370, 620, 1.25]]), function (u, d, t) {
  var k = tU(u, 28, "صغيرة", 0.6, 0.1), w = nk(u, 28, "تشيل"), s = bedU(t, { px: -30 }) + sleepU(t, 280, 610, 0.92, 1, k, 0, {});
  if (w > 0) s += [0, 1].map(function (i) { return arrow(505 + i * 40, 700 - 6 * Math.sin(t * 6), 480 + i * 40, 640 - 6 * Math.sin(t * 6), GRN, 11, clamp(w)); }).join("");
  return s + pill("تحت البطن", 500, 450, nk(u, 28, "تحت"), "#c05a68", 36);
});
// 29: مخدة ورا الضهر
shot(29, CK([[0, 320, 540, 1.0], [-1, 320, 535, 1.02]]), function (u, d, t) {
  var k = tU(u, 29, "ورا", 0.5, 0.25), v = u - cue(29, "تتقلبي") + 0.3, r = v > 0 ? -9 * Math.abs(Math.sin(v * 5)) * Math.exp(-v * 1.1) : 0, s = bedU(t, { px: -30 });
  s += sleepU(t, 280, 610, 0.92, 0, 0, k, { nolow: 1 }).split("<g transform=\"translate(280.0")[0] + '<g transform="rotate(' + f(r) + ' 280 900)">' + sleepU(t, 280, 610, 0.92, 1, 1, 0, {}) + '</g>';
  if (v > 0) s += op(Math.max(0, 1 - Math.abs(v - 0.4) * 2), P_("M196 400 l-26 -18 M190 440 l-34 0 M196 480 l-26 18", HOTM, 9)) + arrow(330, 90, 190, 90, HOTM, 13, clamp(v * 3)) + no(140, 90, (v - 0.3) / 0.3, 1.0);
  return s + pill("ورا الضهر", 150, 870, nk(u, 29, "ورا"), "#a87a1e", 36);
});
// 30: ماتقوميش مرة واحدة
shot(30, CK([[0, 320, 560, 1.0], [-1, 320, 560, 1.1]]), function (u, d, t) {
  var k = tU(u, 30, "تقومي،", 0.45), x = nk(u, 30, "ماتقوميش"), tl = 66 * k, s = bedS(t, 740, { day: 1, wall: "#f0e2c8" }) + layP(t, 330, 740, 0.62, 1, { tilt: tl, a: tl, c: tl, pose: k > 0.3 ? "fwd" : "head", shut: k < 0.2 ? 1 : 0, worry: k > 0.2 ? 1 : 0 });
  if (k > 0.5) s += P_("M120 620 C90 520 120 430 190 390", HOTM, 13) + arrow(170, 402, 214, 384, HOTM, 13, 1);
  return s + no(480, 520, x, 2.4) + pill("مرة واحدة", 480, 660, nk(u, 30, "مرة"), HOTM, 40) + (x > 0 ? shake(330, 640, clamp(x), t) : "");
});
// 31: رجليكي الأول، وبعدين زقي بإيدك
shot(31, CK([[0, 320, 540, 1.0], [-1, 320, 560, 1.06]]), function (u, d, t) {
  var c = cue(31, "وزقّي") - 0.12, s;
  if (u < c) { var k = tU(u, 31, "رجليكي", 0.6, 0.35); s = bgC("#c9a27a") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>' + R(-200, 130, 610, 1100, "#8c5c3c", 3.4, 10) + R(-200, 150, 590, 1100, "#cfd8ea", 3.6, 26) + pilw(170, 268, 380, 170, PIL) + sideU(t, 200, 590, 0.92, 1, { shut: 0, a: lerp(52, 88, k), c: lerp(-38, 62, k), a2: lerp(34, 78, k), c2: lerp(-52, 44, k), ft: 20 }); return s + (k > 0 ? arrow(400, 850, 560 + 8 * Math.sin(t * 6), 850, GRN, 18, k) : "") + callout2("١", 90, 90, E0(u / 0.25)) + pill("رجليكي الأول", 420, 90, nk(u, 31, "رجليكي"), GRN, 42); }
  var v = E0((u - c) / 0.55), S = 0.92, Yb = 700; s = bg2("#f0e2c8", "#c9a27a", 912) + winN(420, 140, 160, 180, t, 1) + R(-200, Yb - 4, 470, 100, SHT, 3.6, 20) + R(-200, Yb + 90, 450, 90, "#a8704a", 3.4, 6) + R(190, Yb + 180, 34, 80, "#8c5c3c", 3.2);
  s += '<g transform="rotate(' + f(-34 * (1 - v)) + ' 220 ' + Yb + ')"><g transform="translate(225 ' + f(Yb - 118 * S + 4) + ') scale(' + S + ') translate(0 -520)">' + profP(t, { a: 86, c: 0 + 30 * (1 - v), a2: 82, c2: -6, pose: "push", shut: 0, smile: 1 }) + '</g></g>';
  return s + arrow(60, 640, 60, 500 - 8 * Math.sin(t * 6), GRN, 18, v) + callout2("٢", 85, 120, E0((u - c) / 0.25)) + pill("زقي بإيدك", 480, 420, nk(u, 31, "بإيدك.", 0.5), GRN, 42) + ok(500, 560, (u - c - 0.5) / 0.3, 1.2);
});
function callout2(n, x, y, k) { return pbub(x, y, k, circle(0, 0, 50, ORANGE, false, 4) + T(n, 0, 21, 60, "#fff", 900)); }
// 32: صحيت على ضهرها: ماتتخضيش
shot(32, CK([[0, 320, 480, 1.25], [-1, 320, 440, 1.4]]), function (u, d, t) {
  var o = u > cue(32, "صحيتي") - 0.05, c = tU(u, 32, "ماتتخضيش.", 0.35, 0.15), sh = o && c < 0.5 ? 3 * Math.sin(t * 40) : 0;
  return bedU(t) + PF(320 + sh, 330, 0.42, t, { shut: o ? 0 : 1, worry: o ? 1 - c : 0, sm: c > 0.5 ? 1 : 0, l: [[-330, 690], [-90, 900]], r: [[330, 640], [110, 700]] }) + (o && c < 0.4 ? pbub(500, 270, nk(u, 32, "لقيتي", 0.4), circle(0, 0, 46, "#f8f2e4", false, 4) + T("!", 0, 28, 76, HOTM, 900)) : "") + pill("ماتتخضيش", 320, 640, nk(u, 32, "ماتتخضيش."), GRN, 42);
});
// 33: لفي على جنبك وكملي نومك
shot(33, CK([[0, 320, 520, 1.15], [1.2, 320, 560, 1.0], [-1, 320, 560, 1.08]]), function (u, d, t) {
  var r = tU(u, 33, "لفّي", 1.0, -0.1), n = nk(u, 33, "وكمّلي", 0.5), s = bedU(t) + rollU(t, 310, 620, 0.92, 1, r, { shut: 0, sm: 1 }, {});
  s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#1c2a55" opacity="' + f(0.3 * clamp(n)) + '"/>' + (n > 0 ? moon(550, 80, 40) + zzz(420, 230, t, clamp(n), "#fff") : "");
  return s + ok(530, 880, n, 1.4) + (n > 0 ? pbub(130, 880, n, heart(0, 0, 2 + 0.2 * Math.sin(t * 5), "#d8362e")) : "");
});
// 34: حركة البيبي قلت: كلمي دكتورك فورًا
shot(34, CK([[0, 320, 540, 1.0], [-1, 320, 530, 1.05]]), function (u, d, t) {
  var m = nk(u, 34, "حركة", 0.5), l = tU(u, 34, "قلّت", 0.7), c = tU(u, 34, "كلمي", 0.4, 0.25), dd = nk(u, 34, "دكتورك", 0.4), s = bg2("#e4dcc6", "#c9a27a", 930) + rug(1000);
  s += PF(210, 300, 0.42, t, { worry: 1, gy: c > 0.5 ? 0 : 0.6, r: [[lerp(330, 400, c), lerp(640, 560, c)], [lerp(110, 215, c), lerp(700, 170, c)]], l: [[-330, 690], [-80, 900]] });
  if (c > 0.6) s += '<g transform="translate(296 318) rotate(8)">' + R(-15, -40, 30, 84, "#24262b", 3, 7) + '</g>' + P_("M330 280 q18 24 0 50 M346 266 q28 38 0 78", VEIND, 5);
  s += pbub(484, 200, m, circle(0, 0, 128, "#f8f2e4", false, 4.4) + clipD("M-126 0 A126 126 0 1 0 126 0 A126 126 0 1 0 -126 0 Z", bgC("#c9e2ec") + '<g transform="translate(-10 -56) scale(.52)">' + fetN(t, { arm: lerp(0.8, 0.03, l), sp: 5, mood: "calm" }) + '</g>')) + (m > 0 ? op(clamp(m), meterH(480, 355, 270, lerp(0.9, 0.15, l), "حركة البيبي", HOTM)) : "");
  s += pbub(490, 700, dd, circle(0, 0, 138, "#dbeae6", false, 4.4) + clipD("M-136 0 A136 136 0 1 0 136 0 A136 136 0 1 0 -136 0 Z", docB(0, 66, 1.3, t, {})) );
  return s + pill("كلمي دكتورك فورًا", 320, 960, nk(u, 34, "فورًا."), HOTM, 46);
});
