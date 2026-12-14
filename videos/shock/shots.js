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
// تعمل إيه لو حد بيتكهرب قدامك: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// المطبخ المشترك kitchen() فيه السلك والفيشة ولوحة الكهربا. زيزو المتكهرب وفكري المنقذ بهيكل person() من فيديو الإغماء.
var BRAINC = "#e8a5a0";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
var MAMA3X = 200;

// ══════════════ أدوات الفيديو ده ══════════════
var FLK = 900, ZAP = "#ffd23f", ZAPD = "#f2a516", COPPER = "#d9894a", TILE = "#e9e2d0", WALLK = "#f1e6cc", CARD = "#c9a36b", PLAS = "#5aa0c8", SEP = "#e2cfa6", SEPD = "#b99c6b";
// برق متعرّج بين نقطتين
function bolt(x1, y1, x2, y2, t, seed, w) {
  var n = 7, d = "M" + f(x1) + " " + f(y1), dx = x2 - x1, dy = y2 - y1, L_ = Math.hypot(dx, dy) || 1, nx = -dy / L_, ny = dx / L_, ph = Math.floor(t * 14);
  for (var i = 1; i < n; i++) { var k = i / n, o = (hash(i * 7 + ph * 13 + (seed || 0)) - 0.5) * L_ * 0.28; d += " L" + f(x1 + dx * k + nx * o) + " " + f(y1 + dy * k + ny * o); }
  d += " L" + f(x2) + " " + f(y2);
  return '<path d="' + d + '" stroke="' + ZAPD + '" stroke-width="' + f((w || 4) + 5) + '" fill="none" stroke-linejoin="round" opacity=".5"/><path d="' + d + '" stroke="' + ZAP + '" stroke-width="' + f(w || 4) + '" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="#fff" stroke-width="1.4" fill="none"/>';
}
// شرارات صغيرة بتنط من نقطة
function sparks(x, y, t, k, n) { if (k <= 0) return ""; var s = ""; n = n || 6; for (var i = 0; i < n; i++) { var p = (t * 2.2 + i / n) % 1, a = hash(i * 3 + Math.floor(t * 2.2 + i / n) * 11) * 6.283; s += op(k * (1 - p), line(x + Math.cos(a) * p * 50, y + Math.sin(a) * p * 50, x + Math.cos(a) * (p * 50 + 12), y + Math.sin(a) * (p * 50 + 12), ZAP, 4)); } return s + op(k * (0.6 + 0.4 * Math.sin(t * 30)), circle(x, y, 10, "#fff6c8", false, 0)); }
// إيك: يحرك دراع (1 القريب، 2 البعيد) لحد نقطة في العالم
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
// رعشة الكهربا: بيهز الزوايا
function jolt(P, t, a) { var o = lerpPose(P, P, 0); for (var k in o) o[k] += Math.sin(t * 47 + k.length * 3.1) * (a || 3); return o; }
// فيشة الحيطة والفيشة اللي فيها. out 0..1 الفيشة بتتشد
function socket(x, y, out) { var g = R(-34, -44, 68, 88, "#f6f3ea", 2.6, 10) + circle(-12, -6, 6, INK, false, 0) + circle(12, -6, 6, INK, false, 0) + circle(0, 22, 4, "#8a8a8a", false, 1); var px = (out || 0) * 70; g += G(px, 0, 1, R(30, -22, 44, 44, "#3a3633", 2.4, 8) + line(22, -12, 32, -12, "#b9bcc0", 5) + line(22, 4, 32, 4, "#b9bcc0", 5)); return G(x, y, 1, g); }
// سلك من نقطة لنقطة بانحناءة، وجزء نحاس مقشّر عند الأول
function cable(x1, y1, x2, y2, sag) { var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + (sag || 80), d = "M" + f(x1) + " " + f(y1) + " Q" + f(mx) + " " + f(my) + " " + f(x2) + " " + f(y2); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#4a4642" stroke-width="7" fill="none" stroke-linecap="round"/>' + line(x1 - 6, y1 - 2, x1 + 14, y1 + 6, COPPER, 6); }
function cablePts(x1, y1, x2, y2, sag) { var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + (sag || 80), P = []; for (var i = 0; i <= 12; i++) { var k = i / 12; P.push([(1 - k) * (1 - k) * x1 + 2 * k * (1 - k) * mx + k * k * x2, (1 - k) * (1 - k) * y1 + 2 * k * (1 - k) * my + k * k * y2]); } return P; }
// لوحة الكهربا (السكينة). off 0..1 السكينة نازلة
function panelBox(x, y, s, off, t) {
  var g = R(-70, -110, 140, 220, "#d9dcde", 3, 8) + '<rect x="-70" y="-110" width="140" height="220" rx="8" fill="url(#hatch)" opacity=".3"/>' + R(-56, -96, 112, 192, "#f4f5f2", 2, 4);
  for (var i = 0; i < 4; i++) g += R(-44 + i * 24, 20, 18, 52, "#fff", 1.8, 3) + R(-40 + i * 24, 30, 10, 14, INK, 0, 2);
  var a = lerp(-30, 30, ease(off || 0));
  g += R(-36, -80, 72, 80, "#fff", 2, 4) + G(0, -40, 1, R(-8, -6, 16, 46, "#c8323a", 2.2, 4) + circle(0, 0, 10, "#9a2a2a", false, 2), a * 2.2 + 180);
  g += T(off > 0.5 ? "OFF" : "ON", 0, -88, 14, off > 0.5 ? INK : "#2fa84f", 900);
  return G(x, y, s, g);
}
// المطبخ: حيطة وبلاط ونافذة ولوحة كهربا وفيشة. o.pl لوحة مقفولة، o.out فيشة متشدة
function kitchen(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, WALLK, 0) + '<rect x="-600" y="-600" width="1840" height="' + (FLK + 600) + '" fill="url(#grid)" opacity=".5"/>';
  for (var i = -6; i < 14; i++) for (var j = 0; j < 3; j++) s += R(i * 70 + (j % 2) * 35, 470 + j * 50, 70, 50, TILE, 1.2, 0);
  s += R(170, 210, 190, 170, "#dfe9ee", 2.8, 4) + line(265, 210, 265, 380, INK, 2) + line(170, 295, 360, 295, INK, 2) + R(160, 380, 210, 14, WOOD, 2) + '<path d="M190 230 l40 40 M300 230 l30 30" stroke="#fff" stroke-width="4" opacity=".8"/>';
  s += R(-600, FLK, 1840, 700, "#d8c7a6", 0) + '<rect x="-600" y="' + FLK + '" width="1840" height="700" fill="url(#hatch)" opacity=".45"/>' + line(-600, FLK, 1240, FLK, INK, 3);
  s += panelBox(95, 400, 0.85, o.pl || 0, t) + socket(560, 690, o.out || 0);
  return s;
}
// زيزو ماسك السلك: x الحوض، pose واقف وإيده لقدام. بيرجع [svg, نقطة الإيد]
var VX = 250, VS = 2.4;
function victim(t, o) {
  o = o || {}; var hy = FLK - 96 * VS, P = lerpPose(POSE.STAND, POSE.STAND, 0);
  P.ua1 = -8; P.fa1 = 4; P.ua2 = 20; P.fa2 = -30; P.hd = -8; P.tr = -86;
  if (o.free) { P = lerpPose(P, POSE.STAND, ease(o.free)); }
  if (o.shake) P = jolt(P, t, 3 * o.shake);
  var H = jw(VX, hy, VS, P, "W1"), jx = o.shake ? Math.sin(t * 61) * 3 * o.shake : 0;
  return [person(VX + jx, hy, VS, P, { who: "zizo", mouth: o.shake ? 1 : 0 }), [H[0] + 18 + jx, H[1]], hy];
}
// السلك من إيد زيزو للفيشة، والكهربا ماشية فيه
function liveWire(hx, hy, t, live, out) { var s = cable(hx, hy, 526 + (out || 0) * 70, 690, 120); if (live > 0) { var P = cablePts(hx, hy, 526, 690, 120); for (var i = 0; i < 3; i++) { var a = P[(Math.floor(t * 9) + i * 4) % 12], b = P[((Math.floor(t * 9) + i * 4) % 12) + 1]; s += op(live, bolt(a[0], a[1] - 10, b[0], b[1] - 10, t, i, 3)); } s += sparks(hx, hy, t, live, 7); } return s; }
// برق حوالين الجسم
function bodyZap(x, y0, y1, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var yy = lerp(y0, y1, hash(i + Math.floor(t * 8) * 5)); s += op(k, bolt(x - 70, yy, x + 70, yy + (hash(i * 9 + Math.floor(t * 8)) - 0.5) * 60, t, i * 5, 3)); } return s; }
// فكري المنقذ
function rescuer(x, y, s, P, o) { o = o || {}; o.who = "fikri"; return person(x, y, s, P, o); }
// الموبايل برقم
function phone(x, y, s, num, k, t) { k = pop(k); if (k <= 0) return ""; var g = R(-60, -110, 120, 220, "#2b2a2a", 3, 16) + R(-50, -92, 100, 172, "#e9f1f4", 1.6, 4) + T(num, 0, -20, 46, INK, 900) + circle(0, 40, 22, "#2fa84f", false, 2.4) + shape("M-10 32 C-12 40 -2 52 8 50 L12 46 L6 40 L2 43 C-2 41 -4 38 -3 35 L1 32 L-4 26 Z", "#fff", false, 0); for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; g += op(1 - p, '<path d="M' + f(70 + p * 30) + ' -60 q16 40 0 80" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } return G(x, y, k * s, g, Math.sin(t * 20) * 2); }
// مقشة خشب
function broom(x, y, s, rot) { return G(x, y, s, R(-6, -260, 12, 260, WOOD, 2.4, 5) + '<rect x="-6" y="-260" width="12" height="260" fill="url(#hatch)" opacity=".4"/>' + shape("M-40 0 L40 0 L56 70 L-56 70 Z", "#d9b25a", true, 2.6) + R(-44, -6, 88, 16, "#8a3a2a", 2.2, 4), rot || 0); }
function plasticChair(x, y, s) { return G(x, y, s, R(-60, -150, 120, 90, PLAS, 2.6, 14) + R(-70, -60, 140, 18, PLAS, 2.6, 6) + shape("M-62 -42 L-74 70 L-60 70 L-46 -42 Z", PLAS, false, 2.4) + shape("M62 -42 L74 70 L60 70 L46 -42 Z", PLAS, false, 2.4) + R(-40, -130, 80, 10, "#fff", 0, 5, ' opacity=".5"')); }
function bookS(x, y, s) { return G(x, y, s, R(-70, -40, 140, 80, "#a8432e", 2.8, 6) + R(-62, -30, 124, 60, "#f6f3ea", 1.6, 2) + R(-70, -40, 20, 80, "#7e2f20", 2.4, 4) + line(-40, -14, 50, -14, "#bbb", 3) + line(-40, 0, 50, 0, "#bbb", 3) + line(-40, 14, 50, 14, "#bbb", 3)); }
function pipe(x, y, s, rot) { return G(x, y, s, R(-120, -14, 240, 28, "#9aa1a6", 2.6, 6) + R(-120, -14, 240, 9, "#c9cdd2", 0, 4) + R(-130, -20, 22, 40, "#7f868b", 2.4, 4), rot); }
function bucket(x, y, s, t) { var g = shape("M-70 -60 L70 -60 L56 70 L-56 70 Z", "#7aa6d6", true, 2.8) + E(0, -60, 70, 14, "#bfe0f2", 2.4) + '<path d="M-70 -60 C-70 -130 70 -130 70 -60" stroke="' + INK + '" stroke-width="4" fill="none"/>'; for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; g += op(1 - p, dropS(-30 + i * 30, -70 - p * 50, 0.35, "#9fd0e8")); } return G(x, y, s, g); }
function towel(x, y, s, t) { var g = shape("M-60 -80 L60 -80 L56 80 C30 90 -30 90 -56 80 Z", "#e9a3a0", true, 2.6) + line(-60, -50, 60, -50, "#fff", 6); for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(-30 + i * 30, 96 + p * 70, 0.3, "#9fd0e8")); } return G(x, y, s, g); }
function cardboard(x, y, w) { return R(x - w / 2, y - 14, w, 14, CARD, 2.4, 2) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - 14) + '" width="' + w + '" height="14" fill="url(#hatch)" opacity=".5"/>'; }
// عمود كهربا وشارع
function street(t) { var s = R(-600, -600, 1840, 2200, "#dfe9ee", 0) + R(-600, 640, 1840, 900, "#cfc6b2", 0) + '<rect x="-600" y="640" width="1840" height="900" fill="url(#hatch)" opacity=".35"/>' + line(-600, 640, 1240, 640, INK, 3); for (var i = 0; i < 4; i++) s += R(-200 + i * 260 - (t * 20) % 260, 820, 120, 12, "#fff", 0, 4); s += R(-600, 760, 1840, 4, "#a99", 0); return s; }
function pole(x, yB, t) { return R(x - 14, yB - 520, 28, 520, "#8a6a4a", 2.6, 4) + '<rect x="' + f(x - 14) + '" y="' + f(yB - 520) + '" width="28" height="520" fill="url(#hatch)" opacity=".5"/>' + R(x - 110, yB - 500, 220, 16, "#6e5a44", 2.4, 3) + circle(x - 90, yB - 512, 9, "#e9f1f4", false, 2) + circle(x + 90, yB - 512, 9, "#e9f1f4", false, 2); }
// جسم من قدام شفاف (ميه جوه). lvl مستوى المية
function bodyFront(x, y, s, t, o) {
  o = o || {}; var d = "M0 -250 C-30 -250 -36 -224 -34 -206 C-32 -186 -20 -176 -12 -172 L-12 -158 C-40 -154 -70 -146 -78 -130 L-96 -20 C-98 -8 -90 -4 -86 -14 L-66 -110 L-62 -40 L-58 20 L-52 140 L-50 236 L-24 236 L-14 50 L-4 40 L4 40 L14 50 L24 236 L50 236 L52 140 L58 20 L62 -40 L66 -110 L86 -14 C90 -4 98 -8 96 -20 L78 -130 C70 -146 40 -154 12 -158 L12 -172 C20 -176 32 -186 34 -206 C36 -224 30 -250 0 -250 Z";
  var g = shape(d, "#f4ece0", false, 3), lv = o.lvl == null ? 0 : o.lvl, top = lerp(236, -250, lv), w = Math.sin(t * 3) * 6;
  if (lv > 0) g += clipD(d, '<path d="M-120 ' + f(top) + ' Q-60 ' + f(top - w) + ' 0 ' + f(top) + ' T120 ' + f(top) + ' L120 260 L-120 260 Z" fill="#9fd0e8" opacity=".85"/>' + (o.ions ? (function () { var q = ""; for (var i = 0; i < 16; i++) { var px = -60 + hash(i) * 120 + Math.sin(t * 2 + i) * 8, py = lerp(top + 20, 220, hash(i * 3)) + Math.cos(t * 2.3 + i) * 8; q += circle(px, py, 7, i % 2 ? ORANGE : BLUE, false, 1.2) + T(i % 2 ? "+" : "−", px, py + 4, 11, "#fff", 900); } return q; })() : ""));
  if (o.heart != null) g += G(10, -110, 1, heartA(0, 0, 0.5, t, o.heart));
  g += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return G(x, y, s, g);
}
// قلب تشريحي بسيط. vf 0..1 بيترعش
function heartA(x, y, s, t, vf) { var b = vf > 0.5 ? 1 + 0.04 * Math.sin(t * 40) : 1 + 0.07 * Math.max(0, Math.sin(t * 7)), r = vf > 0.5 ? Math.sin(t * 50) * 3 : 0; return G(x, y, s * b, shape("M-10 -60 C-10 -90 30 -90 30 -60 L30 -40 C70 -50 90 -10 70 30 C50 70 10 90 -10 100 C-50 70 -90 40 -80 -10 C-74 -40 -40 -50 -20 -40 Z", "#c8484a", true, 3) + R(-8, -96, 18, 40, "#d9706a", 2.4, 6) + R(16, -100, 16, 44, "#6f8fb3", 2.4, 6), r); }
// رسم القلب: mode 0 طبيعي، 1 ملخبط، 2 خط
function ecg(x, y, w, h, t, mode) {
  var d = "", n = 80; for (var i = 0; i <= n; i++) { var px = i / n * w, tt = t * 1.4 - i / n * 2.2, ph = ((tt % 1) + 1) % 1, v = 0;
    if (mode === 0) v = ph < 0.05 ? -ph * 8 : ph < 0.08 ? -0.4 + (ph - 0.05) * 50 : ph < 0.11 ? 1.1 - (ph - 0.08) * 45 : ph > 0.3 && ph < 0.4 ? Math.sin((ph - 0.3) * 31) * 0.15 : 0;
    else if (mode === 1) v = Math.sin(tt * 37) * 0.35 + Math.sin(tt * 23 + 1) * 0.25 + (hash(i + Math.floor(t * 12)) - 0.5) * 0.2;
    d += (i ? " L" : "M") + f(x + px) + " " + f(y - v * h * 0.45); }
  return R(x - 14, y - h * 0.62, w + 28, h * 1.1, "#1f2a2a", 3, 10) + '<path d="' + d + '" stroke="' + (mode === 1 ? "#ff6a5a" : "#7ee08a") + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
}
// دراع من الجنب (أشعة): الكوع شمال والإيد يمين ماسكة سلك واقف. grip 0..1 الصوابع بتقفل، fl قوة القفل، ex قوة الفتح
function armX(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, "#1d2426", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatchW)" opacity=".06"/>', live = o.live || 0;
  var arm = "M40 440 C140 420 300 430 420 450 L470 450 C520 446 540 470 540 500 L540 560 C540 590 520 610 480 610 L420 606 C300 620 140 640 40 640 Z";
  s += shape(arm, "#f2c7a6", false, 3) + clipD(arm, '<rect x="0" y="400" width="640" height="260" fill="#e8b48f" opacity=".5"/>');
  s += shape("M40 520 C160 505 300 512 420 520 L420 534 C300 528 160 528 40 540 Z", BONE, false, 2.2) + shape("M40 548 C160 544 300 548 420 548 L420 562 C300 562 160 566 40 570 Z", BONE, false, 2.2);
  var cf = o.cf || 0, ce = o.ce || 0, puls = live > 0 ? 0.5 + 0.5 * Math.sin(t * 30) : 0;
  s += shape("M60 572 C150 " + f(600 + cf * 18) + " 300 " + f(600 + cf * 16) + " 420 582 L420 592 C300 " + f(614 + cf * 18) + " 150 " + f(620 + cf * 18) + " 60 598 Z", MUSC, true, 2.6);
  s += shape("M60 476 C150 " + f(466 - ce * 8) + " 300 " + f(466 - ce * 8) + " 420 472 L420 480 C300 " + f(482 - ce * 6) + " 150 " + f(486 - ce * 6) + " 60 494 Z", "#d98a7c", true, 2.2);
  if (live > 0) s += op(live * puls, clipD(arm, '<rect x="0" y="400" width="640" height="260" fill="' + ZAP + '" opacity=".25"/>'));
  // الكف والصوابع حوالين السلك
  var g = clamp(o.grip == null ? 1 : o.grip), cx = 600;
  s += R(cx - 14, 260, 28, 520, "#4a4642", 3, 10) + R(cx - 8, 470, 16, 120, COPPER, 1.8, 4);
  for (var i = 0; i < 4; i++) { var fy = 488 + i * 26, ex_ = lerp(640, 600, g), ey_ = fy + lerp(0, 22, g), d_ = "M520 " + f(fy) + " C" + f(lerp(600, 590, g)) + " " + f(fy - lerp(0, 14, g)) + " " + f(lerp(650, 628, g)) + " " + f(fy + lerp(0, 4, g)) + " " + f(ex_) + " " + f(ey_);
    s += '<path d="' + d_ + '" stroke="' + INK + '" stroke-width="25" fill="none" stroke-linecap="round"/><path d="' + d_ + '" stroke="#f2c7a6" stroke-width="20" fill="none" stroke-linecap="round"/>'; }
  s += G(520, 470, 1, R(0, -10, 58, 20, "#f2c7a6", 2.4, 10), lerp(-40, 10, g));
  if (live > 0) { s += bolt(cx, 300, cx + 2, 470, t, 1, 4) + bolt(560, 530, 300, 520, t, 4, 3 * live) + bolt(420, 560, 120, 540, t, 8, 2.5 * live); }
  return s;
}
// مولّد قديم (دينامو) بلون السيبيا
function dynamo(x, y, s, t) { var g = R(-150, 60, 300, 30, "#7a6248", 2.6, 4) + shape("M-120 60 L-100 -60 L100 -60 L120 60 Z", "#8c7556", true, 2.8) + circle(0, -20, 70, "#6b5a45", true, 3) + circle(0, -20, 50, "#a8895e", false, 2.4); for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 4; g += line(Math.cos(a) * 10, -20 + Math.sin(a) * 10, Math.cos(a) * 46, -20 + Math.sin(a) * 46, "#5a4a38", 4); } g += circle(180, -10, 60, "none", false, 3) + '<path d="M0 -90 L180 -70 M0 50 L180 50" stroke="' + INK + '" stroke-width="4"/>' + G(180, -10, 1, line(-60, 0, 60, 0, INK, 4) + line(0, -60, 0, 60, INK, 4), t * 200); return G(x, y, s, g); }
function eChair(x, y, s) { return G(x, y, s, R(-60, -200, 16, 200, WOOD, 2.6) + R(44, -200, 16, 200, WOOD, 2.6) + R(-70, -60, 140, 22, WOOD, 2.6, 4) + R(-60, -38, 14, 110, WOOD, 2.4) + R(46, -38, 14, 110, WOOD, 2.4) + R(-80, -110, 40, 14, WOOD, 2.2) + R(40, -110, 40, 14, WOOD, 2.2) + E(0, -214, 46, 16, "#8a8f93", 2.4) + '<path d="M30 -220 C80 -260 120 -200 140 -160" stroke="' + INK + '" stroke-width="5" fill="none"/>'); }
function sepiaBg(t) { return R(-600, -600, 1840, 2200, SEP, 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".25"/>' + R(-600, 860, 1840, 700, "#cdb488", 0) + line(-600, 860, 1240, 860, INK, 3); }
function frameSep(s) { return s + R(14, 180, 612, 820, "none", 6, 4, ' stroke="' + SEPD + '"'); }
function ambulance(x, y, s, t) { var g = R(-150, -110, 300, 120, "#fff", 2.8, 10) + R(60, -150, 90, 50, "#fff", 2.8, 8) + R(-150, -40, 300, 14, "#c8323a", 0) + R(-40, -96, 18, 50, "#c8323a", 0) + R(-56, -80, 50, 18, "#c8323a", 0) + R(80, -96, 60, 40, "#bfe0f2", 2, 4) + circle(-90, 14, 28, INK, false, 2) + circle(-90, 14, 12, "#aaa", false, 0) + circle(90, 14, 28, INK, false, 2) + circle(90, 14, 12, "#aaa", false, 0); var fl = Math.sin(t * 12) > 0; g += R(90, -166, 30, 16, fl ? "#3a8fe0" : "#c8323a", 2, 4) + op(0.5, circle(105, -158, 30, fl ? "#3a8fe0" : "#c8323a", false, 0)); return G(x, y, s, g); }
// جلد مقطوع: الطبقات، وحرق صغير فوق، وتلف كبير جوه
function skinSec(t, k) {
  var s = R(-600, -600, 1840, 2200, "#f6efe2", 0), lay = [[300, "#f2c7a6", "الجلد"], [370, "#e8a58e", ""], [460, "#f3dc9c", "دهون"], [580, "#c4524a", "عضلات"], [900, "#ead8c0", "عضم"]];
  var y0 = 300; for (var i = 0; i < lay.length - 1; i++) { s += R(-600, lay[i][0], 1840, lay[i + 1][0] - lay[i][0], lay[i][1], 2.6, 0) + '<rect x="-600" y="' + lay[i][0] + '" width="1840" height="' + (lay[i + 1][0] - lay[i][0]) + '" fill="url(#hatch)" opacity=".3"/>'; if (lay[i][2]) s += T(lay[i][2], 110, lay[i][0] + 40, 24, INK, 800); }
  s += E(320, 300, 30, 10, "#3a2a20", 2);
  var kk = ease(k || 0); if (kk > 0) s += op(0.85, shape("M300 300 C250 " + f(300 + 150 * kk) + " " + f(320 - 190 * kk) + " " + f(300 + 300 * kk) + " 320 " + f(300 + 330 * kk) + " C" + f(320 + 190 * kk) + " " + f(300 + 300 * kk) + " 390 " + f(300 + 150 * kk) + " 340 300 Z", "#6b2a24", true, 3)) + op(kk * (0.5 + 0.5 * Math.sin(t * 6)), circle(320, 300 + 200 * kk, 30, ZAP, false, 0));
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: زيزو ماسك السلك وبيتكهرب في المطبخ
shot(0, camMove([330, 600, 1.0], [330, 580, 1.08]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 1);
  s += tag("تعمل إيه؟", 330, 260, (u - 1.2) / 0.4, ORANGE, 34);
  return s;
});
// 1: فكري جاي يشده بإيده: علامة X واوعى
shot(1, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), k = ease((u - 0.2) / 1.6), rx = lerp(-60, 60, k), P = reach(rx, FLK - 96 * 2.2, 2.2, lerpPose(POSE.STAND, POSE.WALK, 0.3 * Math.sin(t * 6)), false, VX - 40, v[2] - 80, 1);
  var s = kitchen(t) + rescuer(rx, FLK - 96 * 2.2, 2.2, P, { mouth: 1 }) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.7);
  s += crossMark(150, 480, 1.4, (u - 2.1) / 0.4) + tag("اوعى!", 150, 300, (u - 2.4) / 0.4, ORANGE, 40);
  return s;
});
// 2: زووم على الإيد القافشة على السلك وعلامة استفهام
shot(2, camMove([380, 580, 1.3], [400, 570, 1.5]), function (u, d, t) {
  var v = victim(t, { shake: 0.7 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0];
  s += ring(v[1][0], v[1][1], 42, t, ease((u - 0.3) / 0.8)) + qMark(500, 440, (u - 0.9) / 0.4, t, 0.55);
  return s;
});
// 3: الدراع من جوه: الكهربا بتشد كل العضلات
shot(3, camMove([330, 520, 1.0], [330, 530, 1.06]), function (u, d, t) {
  var c = ease((u - 0.8) / 0.6), s = armX(t, { live: 1, cf: c, ce: c, grip: 0.4 + 0.6 * c });
  s += tag("عضلات", 240, 720, (u - 1.2) / 0.4, ORANGE, 28) + tag("عضلات", 240, 370, (u - 1.4) / 0.4, ORANGE, 28);
  s += tag("بتنشد كلها", 320, 880, (u - 1.9) / 0.4, ORANGE, 32);
  return s;
});
// 4: عضلات القفل أقوى من عضلات الفتح: الإيد بتقفش
shot(4, camMove([330, 530, 1.06], [360, 540, 1.12]), function (u, d, t) {
  var g = ease((u - 2.2) / 0.8), s = armX(t, { live: 1, cf: 1, ce: 0.5, grip: 0.7 + 0.3 * g });
  s += tag("عضلات القفل", 220, 740, (u - 0.2) / 0.4, OLIVE, 28) + tag("عضلات الفتح", 220, 350, (u - 0.9) / 0.4, BLUE, 24);
  s += pbub(470, 740, (u - 1.4) / 0.4, R(-70, -30, 140, 60, OLIVE, 3, 10) + T("أقوى", 0, 12, 30, "#fff", 900)) + pbub(450, 350, (u - 1.6) / 0.4, R(-60, -24, 120, 48, BLUE, 3, 10) + T("أضعف", 0, 9, 24, "#fff", 900));
  s += arrow(150, 660, 480, 660, ZAP, 6, ease((u - 2.0) / 0.6)) + tag("غصب عنه", 320, 900, (u - 3.2) / 0.4, ORANGE, 32);
  return s;
});
// 5: الدايرة: من الفيشة للسلك للإيد للجسم للرجل للأرض
shot(5, camMove([320, 620, 1.0], [320, 610, 1.03]), function (u, d, t) {
  var v = victim(t, { shake: 0.6 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 0.5) + v[0];
  var P = cablePts(v[1][0], v[1][1], 526, 690, 120).reverse().concat([[VX + 70, v[2] - 120], [VX + 10, v[2] - 60], [VX, v[2]], [VX + 4, FLK - 10], [VX + 4, FLK + 60], [-100, FLK + 60]]);
  var k = ease((u - 0.3) / 1.8); s += '<path d="' + poly(P) + '" stroke="' + ZAP + '" stroke-width="9" fill="none" stroke-dasharray="2000" stroke-dashoffset="' + f(2000 * (1 - k)) + '" opacity=".75" stroke-linejoin="round"/>';
  if (k > 0.9) s += flow(P, t, 14, ZAP, 0.4, 7);
  s += tag("جزء من الدايرة", 320, 280, (u - 1.0) / 0.4, ORANGE, 32) + label(-40, FLK + 60, 140, FLK + 110, "الأرض", OLIVE, ease((u - 2.0) / 0.6), 26);
  return s;
});
// 6: لو لمسته: التيار بيعدي في فكري كمان
shot(6, camMove([260, 600, 1.0], [260, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), tc = ease((u - 0.3) / 0.8), on = u > 1.2 ? 1 : 0, rx = lerp(-40, 60, tc), ry = FLK - 96 * 2.2;
  var P = reach(rx, ry, 2.2, POSE.STAND, false, VX - 30, v[2] - 90, 1); if (on) P = jolt(P, t, 3);
  var s = kitchen(t) + rescuer(rx + (on ? Math.sin(t * 57) * 3 : 0), ry, 2.2, P, { mouth: on }) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 1) + bodyZap(rx, ry - 150, ry + 60, t, on);
  s += tag("واحد", VX + 40, 280, (u - 1.6) / 0.4, ORANGE, 30) + tag("اتنين", rx - 10, 360, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 7: الجسم ستين في المية مية وأملاح
shot(7, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var lv = 0.6 * ease((u - 0.3) / 1.6), s = paper() + bodyFront(250, 620, 1.35, t, { lvl: lv, ions: u > 2.4 });
  s += nb(ar(Math.round(lv * 100)) + "٪", 500, 420, 1, 30) + label(270, 640, 500, 560, "مية", BLUE, ease((u - 1.0) / 0.6), 28) + label(240, 760, 500, 760, "أملاح", ORANGE, ease((u - 2.6) / 0.6), 28);
  s += tag("بيوصّل", 470, 940, (u - 3.4) / 0.4, OLIVE, 30);
  return s;
});
// 8: مية ملّي أمبير على القلب: الرسم بيتلخبط
shot(8, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var vf = u > 2.4 ? 1 : 0, s = paper() + bodyFront(250, 620, 1.35, t, { lvl: 0.6, heart: vf });
  var P = [[130, 500], [180, 470], [260, 470], [340, 470]], k = ease((u - 0.3) / 0.8);
  s += op(k, bolt(140, 500, 258, 470, t, 2, 3) + bolt(258, 470, 380, 500, t, 6, 3));
  s += nb(ar(counter(u, 0.4, 1.8, 0, 100)) + " mA", 480, 300, 1, 24) + ecg(380, 800, 200, 110, t, vf);
  s += tag("بتلخبطه", 480, 940, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 9: أول خطوة: اقطع الكهربا من المصدر (الكاميرا على لوحة الكهربا)
shot(9, camMove([300, 560, 1.0], [200, 500, 1.25]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.7);
  s += callout("1", 95, 255, (u - 0.2) / 0.4) + ring(95, 400, 110, t, ease((u - 1.0) / 0.8)) + tag("المصدر", 160, 560, (u - 1.4) / 0.4, ORANGE, 26);
  return s;
});
// 10: السكينة بتتقفل، أو الفيشة بتتشد: الكهربا بتقف
shot(10, camMove([260, 560, 1.12], [300, 590, 1.0]), function (u, d, t) {
  var off = ease((u - 0.8) / 0.4), live = 1 - off, v = victim(t, { shake: live }), rx = 95 + 45, P = reach(rx, FLK - 96 * 2.2, 2.2, POSE.STAND, true, 95, 380 - off * 30, 1);
  var s = kitchen(t, { pl: off }) + rescuer(rx, FLK - 96 * 2.2, 2.2, P, { flip: true }) + liveWire(v[1][0], v[1][1], t, live) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, live * 0.7);
  s += tag("OFF", 110, 250, (u - 1.2) / 0.4, OLIVE, 28);
  s += inset(520, 360, 100, socket(-30, 0, ease((u - 1.8) / 0.6)) + T("الفيشة", 0, 80, 22, INK, 800), (u - 1.6) / 0.4);
  return s;
});
// 11: مش عارف توصل؟ هات حاجة ناشفة
shot(11, camMove([300, 590, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.6);
  s += crossMark(95, 400, 0.9, (u - 0.3) / 0.4) + qMark(95, 250, (u - 0.6) / 0.4, t, 0.6);
  s += tag("ناشفة", 450, 280, (u - 1.6) / 0.4, OLIVE, 30) + tag("مش بتوصّل", 450, 360, (u - 2.0) / 0.4, BLUE, 26);
  return s;
});
// 12: مقشة خشب، كرسي بلاستيك، كتاب تخين
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), b = Math.sin(t * 2) * 5;
  s += pbub(130, 620 + b, (u - 0.1) / 0.4, broom(0, 120, 1.15, 0)) + pbub(320, 640 - b, (u - 1.0) / 0.4, plasticChair(0, 0, 1.3)) + pbub(510, 640 + b, (u - 1.8) / 0.4, bookS(0, 0, 1.2));
  s += tag("خشب", 130, 840, (u - 0.4) / 0.4, OLIVE, 26) + tag("بلاستيك", 320, 840, (u - 1.3) / 0.4, BLUE, 26) + tag("كتاب", 510, 840, (u - 2.1) / 0.4, ORANGE, 26);
  s += check(130, 340, (u - 0.6) / 0.4) + check(320, 340, (u - 1.5) / 0.4) + check(510, 340, (u - 2.3) / 0.4);
  return s;
});
// 13: فكري واقف على كرتونة وبيزق السلك بالمقشة
shot(13, camMove([300, 600, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var pk = ease((u - 1.6) / 1.0), live = 1 - pk, rx = 40, ry = FLK - 14 - 96 * 2.2, s = kitchen(t);
  var vv = victim(t, { shake: live, free: pk }), H = vv[1];
  var wx = lerp(H[0], H[0] + 110, pk), wy = lerp(H[1], H[1] + 160, pk);
  s += cardboard(rx + 10, FLK, 170) + label(rx + 10, FLK - 6, rx + 10, FLK + 70, "كرتونة", OLIVE, ease((u - 0.6) / 0.5), 24);
  var tip = [lerp(wx - 30, wx + 10, pk), wy - 20], P = reach(rx, ry, 2.2, POSE.STAND, false, tip[0] - 120, tip[1] + 60, 1); P = reach(rx, ry, 2.2, P, false, tip[0] - 150, tip[1] + 80, 2);
  s += rescuer(rx, ry, 2.2, P, {}) + cable(wx, wy, 526, 690, 120 - pk * 60) + vv[0];
  var ang = Math.atan2(tip[1] - (tip[1] + 100), tip[0] - (tip[0] - 170)) * 180 / Math.PI;
  s += broom(tip[0], tip[1], 0.9, ang - 90 + 180) ;
  if (live > 0.05) s += sparks(wx, wy, t, live, 6) + bodyZap(VX, vv[2] - 150, vv[2] + 60, t, live * 0.6);
  s += tag("بعيد عنه", 480, 300, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 14: حديد أو مبلول أو مية: لأ
shot(14, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 360, (u - 0.1) / 0.4, pipe(0, 0, 1.2, -12)) + pbub(160, 680, (u - 0.8) / 0.4, towel(0, 0, 1.1, t)) + pbub(470, 700, (u - 1.8) / 0.4, bucket(0, 0, 1.1, t));
  s += crossMark(320, 360, 1.1, (u - 0.5) / 0.4) + crossMark(160, 680, 1.0, (u - 1.2) / 0.4) + crossMark(470, 700, 1.0, (u - 2.2) / 0.4);
  s += tag("حديد", 320, 480, (u - 0.4) / 0.4, ORANGE, 26) + tag("مبلولة", 160, 870, (u - 1.1) / 0.4, BLUE, 26) + tag("مية", 470, 870, (u - 2.1) / 0.4, BLUE, 26);
  return s;
});
// 15: سلك ضغط عالي واقع في الشارع: ابعد عشرة متر واتصل ١٢١
shot(15, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = street(t) + pole(150, 640, t), gx = 300, gy = 720;
  s += '<path d="M60 128 C120 300 200 560 ' + gx + ' ' + gy + '" stroke="' + INK + '" stroke-width="6" fill="none"/>' + sparks(gx, gy, t, 1, 8) + bolt(gx - 40, gy + 4, gx + 50, gy - 6, t, 3, 3);
  var rk = ease((u - 1.0) / 1.0); s += '<ellipse cx="' + gx + '" cy="' + gy + '" rx="' + f(220 * rk) + '" ry="' + f(70 * rk) + '" fill="' + ORANGE + '" fill-opacity=".12" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>';
  s += nb("١٠ متر", 300, 860, ease((u - 1.6) / 0.4), 22);
  var P = lerpPose(POSE.PHONE, POSE.PHONE, 0); s += rescuer(570, 640 - 96 * 1.4, 1.4, P, { flip: true });
  s += phone(430, 360, 0.9, "١٢١", (u - 2.6) / 0.4, t);
  return s;
});
// 16: بعد ما بعد عن الكهربا: تقدر تلمسه عادي
var LX = 400, LS = 2.2;
function lying(t, o) { o = o || {}; var P = lerpPose(POSE.LIE, POSE.LIE, 0); P.hd = o.hd || 0; return person(LX, FLK - 13 * LS, LS, P, { who: "zizo", eyes: o.eyes == null ? 0 : o.eyes }); }
function kitchenOff(t) { return kitchen(t, { pl: 1 }) + cable(500, 840, 526, 690, 40); }
shot(16, camMove([330, 640, 1.06], [320, 640, 1.12]), function (u, d, t) {
  var s = kitchenOff(t), kx = 160, P = reach(kx, FLK - 60 * LS, LS, POSE.KNEEL, false, LX - 110, FLK - 26 * LS, 1);
  s += rescuer(kx, FLK - 60 * LS, LS, P, {}) + lying(t);
  s += tag("مش مكهرب", 330, 470, (u - 1.6) / 0.4, OLIVE, 32) + check(330, 360, (u - 2.0) / 0.4);
  return s;
});
// 17: بيتنفس ولا لأ؟ واتصل ١٢٣
shot(17, camMove([300, 640, 1.06], [300, 620, 1.0]), function (u, d, t) {
  var s = kitchenOff(t), kx = 110, P = lerpPose(POSE.KNEEL, POSE.KNEEL, 0); P.tr = -40; P.hd = 40;
  s += rescuer(kx, FLK - 60 * LS, LS, P, {}) + lying(t);
  s += bubble("بيتنفس؟", 300, 520, (u - 0.3) / 0.4, 30, -60);
  for (var i = 0; i < 3; i++) { var q = (t * 0.8 + i / 3) % 1; s += op((1 - q) * ease((u - 0.6) / 0.4), '<path d="M' + f(270 - q * 30) + ' ' + f(830 - q * 40) + ' q-10 -10 0 -20" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  s += phone(520, 420, 0.9, "١٢٣", (u - 1.9) / 0.4, t);
  return s;
});
// 18: تدليك القلب في نص الصدر، مية لمية وعشرين في الدقيقة
shot(18, camMove([330, 680, 1.15], [330, 680, 1.22]), function (u, d, t) {
  var s = kitchenOff(t), bp = Math.max(0, Math.sin(t * 2 * Math.PI * 1.85)), cx = LX - 95, cy = FLK - 25 * LS + bp * 10, kx = cx - 70, ky = FLK - 55 * LS - 6;
  var P = lerpPose(POSE.CPR, POSE.CPR, 0); P.tr = -60; P = reach(kx, ky + bp * 8, LS, P, false, cx, cy, 1); P = reach(kx, ky + bp * 8, LS, P, false, cx - 4, cy, 2);
  s += rescuer(kx, ky + bp * 8, LS, P, {}) + lying(t);
  s += ring(cx, cy, 40, t, ease((u - 0.4) / 0.6)) + tag("نص الصدر", cx, 560, (u - 0.8) / 0.4, ORANGE, 28);
  s += nb("١٠٠ – ١٢٠ / دقيقة", 330, 1000, ease((u - 2.2) / 0.4), 20) + op(ease((u - 2.2) / 0.4), heart(560, 560, 1 + bp * 0.25, "#c8323a"));
  return s;
});
// 19: قام وقال أنا كويس… لازم المستشفى
shot(19, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = kitchenOff(t), P = lerpPose(POSE.SIT, POSE.SIT, 0); P.th1 = -4; P.sh1 = 4; P.th2 = -8; P.sh2 = 0; P.tr = -78; P.ua1 = 40; P.fa1 = 10; P.ua2 = 110; P.fa2 = 100;
  s += person(160, FLK - 10 * LS, LS, P, { who: "zizo", mouth: 1 }) + bubble("أنا كويس!", 250, 420, (u - 0.2) / 0.4, 30, -30);
  s += crossMark(380, 380, 0.7, (u - 1.4) / 0.4) + pbub(470, 760, (u - 1.6) / 0.4, ambulance(0, 0, 0.9, t)) + tag("المستشفى", 470, 560, (u - 1.9) / 0.4, OLIVE, 30);
  return s;
});
// 20: الحرق من جوه أكبر، والقلب ممكن يتلخبط بعد ساعات
shot(20, camMove([320, 520, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = skinSec(t, (u - 1.0) / 1.6);
  s += label(320, 300, 440, 230, "اللي باين", INK, ease((u - 0.3) / 0.5), 26) + tag("اللي جوه", 470, 640, (u - 2.0) / 0.4, ORANGE, 28);
  var e = ease((u - 3.0) / 0.5); if (e > 0) s += op(e, ecg(120, 920, 260, 110, t, u > 4.0 ? 1 : 0)) + pbub(510, 900, e, circle(0, 0, 56, "#fff", false, 3) + line(0, 0, 0, -38, INK, 4) + G(0, 0, 1, line(0, 0, 30, 0, INK, 4), t * 120) + circle(0, 0, 5, INK, false, 0)) + tag("بعد ساعات", 510, 1000, (u - 3.4) / 0.4, ORANGE, 24);
  return s;
});
// 21: أمريكا ١٨٨١: أول واحد مات من كهربا مولّد
shot(21, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = sepiaBg(t) + dynamo(400, 720, 1.1, t), P = reach(150, 860 - 96 * 1.9, 1.9, POSE.STAND, false, 330, 680, 1);
  s += op(0.9, person(150, 860 - 96 * 1.9, 1.9, jolt(P, t, 2), { who: "zizo", pale: 1 })) + op(ease((u - 1.6) / 0.3), bolt(300, 690, 340, 680, t, 1, 4));
  s += nb("١٨٨١", 320, 300, ease((u - 3.0) / 0.4), 30) + tag("أمريكا", 320, 410, (u - 2.4) / 0.4, ORANGE, 30) + tag("مولّد", 420, 960, (u - 1.6) / 0.4, OLIVE, 26);
  return frameSep(s);
});
// 22: دكتور الأسنان شاف الحادثة… وطلعت فكرة الكرسي الكهربائي
shot(22, camMove([320, 600, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = sepiaBg(t), P = lerpPose(POSE.STAND, POSE.STAND, 0); P.hd = -14; P = reach(160, 860 - 96 * 2.1, 2.1, P, false, 196, 860 - 96 * 2.1 - 150, 1);
  s += rescuer(160, 860 - 96 * 2.1, 2.1, P, { coat: 1 }) + tag("دكتور أسنان", 160, 330, (u - 0.3) / 0.4, OLIVE, 26);
  s += pbub(440, 560, (u - 1.8) / 0.5, circle(-150, 180, 12, "#fff", false, 2.4) + circle(-120, 140, 18, "#fff", false, 2.4) + E(0, 0, 160, 170, "#fff", 3) + eChair(0, 100, 0.8));
  s += op(ease((u - 2.6) / 0.4), lamp(560, 330, t, 1, 0.8)) + tag("الكرسي الكهربائي", 400, 820, (u - 2.8) / 0.4, ORANGE, 26);
  return frameSep(s);
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
