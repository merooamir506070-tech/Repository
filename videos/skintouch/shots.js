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
  else if (o.who === "wife") {   // الست استايل ٢: شعر طويل مفرود وغرّة جانبية وحلق لولي
    g = '<path d="M-6 -12 C-16 -10 -20 2 -22 16 C-24 30 -26 40 -30 50 C-20 50 -12 40 -8 28 C-6 18 -4 10 -2 6 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="1.2"/>' + g;
    g += '<path d="M-11 2 C-14 -10 -7 -18 3 -18 C9 -18 13 -14 14 -8 C10 -12 5 -10 2 -6 C0 -9 -4 -8 -6 -4 C-7 -1 -9 2 -11 2 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="1.2"/>';
    g += '<path d="M6.4 -4.4 l-1 -1.2 M8 -4.9 l-.6 -1.4" stroke="' + INK + '" stroke-width=".7"/>' + circle(-0.5, 6.5, 1.3, "#f6f1e6", false, 0.6);
  }
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw", wf = o.who === "wife"; if (nw || wf) { o.belt = 0; o.collar = 0; }
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : wf ? "#cf7f86" : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : wf ? "#cbb38c" : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : wf ? "#ad6068" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : wf ? "#ab9370" : nw ? "#636a74" : "#333e4e";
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
  if (!o.coat && !nw && !wf) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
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
// تلامس الجلد أثناء النوم: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: سرير من فوق bedTop() والزوجين متغطيين لحد الرقبة، وقطاع الجلد skinT() للحرارة والأعصاب (4–6، 9–10)، وإيدين ماسكين بعض clasp().
var OXT = "#e0708a", COOL = "#5f9ccf", WARM = "#f08a3a", NERV = "#e8b93a", CRT = "#c9603a", WOODB = "#8c6a4a", HERC = "#d2688a", HIMC = "#4f86c6", NIGHTB = "#465170";
var PAJM = "#8fb3cf", PAJW = "#e9b3bd";

function handTap(x, y, s, rot) { return hand(x, y, s, rot); }
function glowAt(x, y, r, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#glowO)" opacity="' + f(clamp(k)) + '"/>'; }
function strokeP(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }

// ══ راس شرح جديدة (قطاع سهمي بشكل زيزو): كتاف بقميص أزرق وياقة، شعر قصير، ودن، والمخ متلوّن بفصوصه، وتحت المهاد والغدة النخامية واضحين ══
var HNN = 0;
function headNew(x, y, s, t, o) {
  o = o || {}; var id = "hn" + (++HNN), g = "";
  var HEAD = "M-46 300 L-40 200 C-150 186 -224 108 -226 -8 C-228 -150 -126 -236 8 -236 C134 -236 214 -160 220 -58 C222 -34 220 -20 226 -4 C234 16 246 36 258 60 C250 70 240 72 232 74 C236 88 234 100 228 110 C232 126 226 142 212 150 C206 176 190 196 160 200 C128 204 108 214 100 240 L96 300 Z";
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<defs><clipPath id="' + id + 'b"><path d="' + BR + '"/></clipPath></defs>';
  // كتاف وقميص بياقة
  g += shape("M-250 420 C-250 330 -170 290 -60 280 L120 280 C220 290 290 330 290 420 Z", SHIRT, true, 2.8);
  g += shape("M-50 276 L20 330 L-20 360 L-70 290 Z", "#44698c", false, 2.2) + shape("M100 276 L40 330 L80 358 L118 290 Z", "#44698c", false, 2.2);
  for (var b = 0; b < 2; b++) g += circle(30, 370 + b * 30, 4, INK, false, 0);
  // الراس والرقبة
  g += '<path d="' + HEAD + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="' + HEAD + '" fill="url(#hatch)" opacity=".3"/>';
  // شعر قصير بخصلات
  g += '<path d="M-232 -10 C-238 -130 -160 -238 0 -246 C130 -250 204 -186 222 -110 C200 -120 190 -150 160 -166 C150 -150 130 -156 120 -176 C100 -160 70 -170 60 -190 C40 -172 0 -180 -14 -196 C-40 -176 -90 -180 -110 -196 C-130 -170 -170 -160 -190 -120 C-200 -80 -210 -40 -232 -10 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الجمجمة رفيعة
  g += '<path d="' + SK + '" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>';
  // المخ بفصوصه
  g += '<g clip-path="url(#' + id + 'b)">';
  g += '<path d="M30 -260 L300 -260 L300 100 L70 100 L50 20 Z" fill="#f2c48d"/>';
  g += '<path d="M30 -260 L50 20 L-60 -20 L-130 -260 Z" fill="#d9c6e8"/>';
  g += '<path d="M-130 -260 L-60 -20 L-90 120 L-260 120 L-260 -260 Z" fill="#bcd6ea"/>';
  g += '<path d="M-60 -20 L50 20 L70 100 L-90 120 Z" fill="#cfe2b8"/>';
  ["M-170 -60 C-150 -90 -160 -120 -130 -140", "M-140 0 C-110 -30 -130 -60 -96 -84", "M-80 -160 C-50 -176 -20 -168 0 -192", "M70 -176 C96 -150 120 -166 140 -146", "M120 -100 C150 -80 156 -50 178 -48", "M90 -40 C110 -30 120 -10 150 -14", "M-40 -110 C-20 -90 0 -110 20 -94", "M-10 30 C10 20 30 34 50 30", "M-60 60 C-40 46 -20 60 0 52"].forEach(function (d) { g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>'; });
  g += '<path d="M40 -214 C30 -140 60 -60 50 20" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>';
  g += '</g><path d="' + BR + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  // الجسم الجاسئ
  g += '<path d="M-90 -14 C-70 -70 60 -84 104 -26 C76 -50 -46 -50 -70 -4 Z" fill="#fbf4ea" stroke="' + INK + '" stroke-width="2"/>';
  // المخيخ بخطوط
  g += E(-108, 108, 56, 34, "#e3a79c", 2.4);
  for (var i = 0; i < 5; i++) g += '<path d="M' + (-156 + i * 6) + ' ' + (92 + i * 8) + ' q44 -14 94 0" stroke="#b96f66" stroke-width="2" fill="none"/>';
  // جذع المخ والحبل الشوكي
  g += '<path d="M-20 46 C-24 90 -16 112 -26 140 C-34 168 -38 200 -42 300 L-8 300 C-4 200 4 168 12 140 C22 110 20 86 18 50 Z" fill="#f0c49a" stroke="' + INK + '" stroke-width="2.4"/>';
  // تحت المهاد والغدة النخامية
  g += '<path d="M40 56 L54 76" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + E(56, 84, 14, 10, "#e58fa8", 2.2) + E(38, 50, 22, 14, "#f6b5c8", 2.2) + '<ellipse cx="38" cy="50" rx="22" ry="14" fill="url(#hatch)" opacity=".4"/>';
  // الوش: عين مقفولة مرتاحة وحاجب ودن
  g += '<path d="M194 -4 q16 8 30 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M196 2 l-3 6 M206 6 l-1 6 M216 5 l1 6" stroke="' + INK + '" stroke-width="1.4"/>';
  g += '<path d="M190 -26 q18 -10 36 -2" stroke="' + HAIRC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M220 150 q8 5 14 -2" stroke="#9a5a4a" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}

function hearts(x, y, t, k, n, col) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = (t * 0.4 + i / (n || 6)) % 1; s += op(k * Math.sin(p * 3.14), heart(x + Math.sin(p * 6 + i) * 30 + (hash(i) - 0.5) * 80, y - p * 200, 0.5 + 0.3 * hash(i + 4), col || OXT)); } return s; }
// ══ وش من قدام (نايم): m راجل / w ست ══
function faceTop(x, y, s, rot, who, o) {
  o = o || {}; var w = who === "w", H = w ? "#2b1d16" : HAIRC, g = "";
  if (w) g += shape("M-58 -20 C-70 -90 60 -96 62 -22 C70 20 92 60 86 118 C60 128 40 116 34 80 L-34 60 C-52 40 -56 10 -58 -20 Z", H, false, 2.4) + strokeP("M58 0 C66 40 78 70 74 108 M48 20 C54 60 62 80 58 108", "#4a3226", 2);
  else g += E(-55, 6, 10, 15, SKINS, 2) + E(55, 6, 10, 15, SKINS, 2);
  g += shape("M-52 -14 C-52 -70 52 -70 52 -14 C53 24 34 66 0 68 C-34 66 -53 24 -52 -14 Z", SKINB, false, 2.6);
  g += E(-29, 26, 11, 7, "#f0a58e", 0, ' opacity=".55"') + E(29, 26, 11, 7, "#f0a58e", 0, ' opacity=".55"');
  if (w) g += shape("M-54 0 C-60 -74 -10 -78 6 -74 C52 -72 60 -30 56 6 C48 -14 34 -34 8 -44 C-10 -32 -42 -26 -54 0 Z", H, false, 2.2);
  else g += shape("M-54 -2 C-62 -60 -30 -82 4 -80 C44 -80 62 -48 54 -2 C50 -18 46 -30 40 -38 C20 -32 -10 -32 -30 -42 C-42 -34 -50 -20 -54 -2 Z", H, false, 2.2);
  g += strokeP("M-34 -14 q11 -7 22 -1 M12 -15 q11 -6 22 1", H, w ? 3 : 5);
  if (o.awake) g += E(-22, 4, 9, 6, "#fff", 1.8) + E(22, 4, 9, 6, "#fff", 1.8) + circle(-20 + (o.look || 0), 4, 4, "#3a2a20", false, 0) + circle(24 + (o.look || 0), 4, 4, "#3a2a20", false, 0);
  else g += strokeP("M-33 3 q11 9 22 0 M11 3 q11 9 22 0", INK, 2.8) + (w ? strokeP("M-32 6 l-4 4 M-24 9 l-1 5 M32 6 l4 4 M24 9 l1 5", INK, 1.8) : "");
  g += strokeP("M-2 8 q-6 14 3 16", "#b9785c", 2.2);
  g += o.sad ? strokeP("M-10 46 q10 -7 20 0", "#a8514a", 3) : strokeP("M-12 42 q12 9 24 0", w ? "#c4535a" : "#a8514a", w ? 4 : 3);
  if (!w) g += '<path d="M-44 28 C-34 62 -14 68 0 68 C14 68 34 62 44 28 C36 50 20 54 0 54 C-20 54 -36 50 -44 28 Z" fill="' + HAIRC + '" opacity=".13"/>';
  return G(x, y, s, g, rot);
}
// ══ السرير من فوق. o.gap البعد بينهم، o.paj بيجامات باينة، o.warm نور عند التلامس، o.core توهج الحرارة، o.clothes البيجامات مطوية جنب السرير ══
function bedTop(t, o) {
  o = o || {}; var br = Math.sin(t * 1.5) * 4, gp = o.gap || 0, s = "", top = o.paj ? 500 : 432;
  s += R(-600, -600, 1840, 2300, NIGHTB, 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchW)" opacity=".10"/>';
  for (var i = 0; i < 12; i++) s += line(-600, i * 110 - 100, 1240, i * 110 - 100, "#39435e", 2);
  s += R(20, 640, 600, 470, "#8a6f86", 2.4, 24) + R(34, 654, 572, 440, "none", 2, 18).replace('fill="none"', 'fill="none" stroke-dasharray="10 8"');
  s += R(60, 130, 520, 60, WOODB, 2.8, 14) + '<rect x="60" y="130" width="520" height="60" rx="14" fill="url(#hatch)" opacity=".5"/>';
  s += R(76, 178, 488, 850, "#efe9da", 2.8, 22);
  [[196, -3], [444, 3]].forEach(function (p) { s += G(p[0], 312, 1, shape("M-104 -76 C-60 -90 60 -90 104 -76 C116 -30 116 30 104 76 C60 88 -60 88 -104 76 C-116 30 -116 -30 -104 -76 Z", "#fbf7ec", false, 2.4) + strokeP("M-88 -56 q14 10 16 26 M88 56 q-14 -10 -16 -26", "#cfc6b0", 2.4), p[1]); });
  var mx = 238 - gp, wx = 402 + gp;
  if (o.paj) {
    s += shape("M" + (mx - 118) + " 560 C" + (mx - 118) + " 440 " + (mx - 60) + " 418 " + mx + " 416 C" + (mx + 50) + " 418 " + (mx + 92) + " 440 " + (mx + 92) + " 560 Z", PAJM, true, 2.6) + strokeP("M" + (mx - 26) + " 416 L" + mx + " 450 L" + (mx + 26) + " 416", INK, 2.4);
    s += shape("M" + (wx - 86) + " 560 C" + (wx - 86) + " 444 " + (wx - 50) + " 420 " + wx + " 418 C" + (wx + 56) + " 420 " + (wx + 106) + " 444 " + (wx + 106) + " 560 Z", PAJW, true, 2.6) + strokeP("M" + (wx - 24) + " 418 L" + wx + " 450 L" + (wx + 24) + " 418", INK, 2.4);
    s += R(mx - 13, 386, 26, 36, SKINB, 0) + R(wx - 12, 386, 24, 36, SKINB, 0);
  }
  s += faceTop(wx, 338 + br * 0.3, 1.12, -9, "w", o) + faceTop(mx, 334 - br * 0.3, 1.18, 9, "m", o);
  // البطانية
  var b = "M60 " + f(top + 14) + " C120 " + f(top - 8 + br) + " 180 " + f(top - 14 + br) + " " + f(mx) + " " + f(top - 6 + br) + " C" + f(mx + 50) + " " + f(top + 2 + br) + " " + f(wx - 50) + " " + f(top + 2 + br) + " " + f(wx) + " " + f(top - 6 + br) + " C470 " + f(top - 14 + br) + " 530 " + f(top - 8 + br) + " 580 " + f(top + 14);
  s += '<path d="' + b + ' L590 1036 C400 1052 240 1052 50 1036 Z" fill="#7e9cc4" stroke="' + INK + '" stroke-width="2.8"/><path d="' + b + ' L590 1036 C400 1052 240 1052 50 1036 Z" fill="url(#hatch)" opacity=".35"/>';
  s += clipD(b + " L590 " + (top + 62) + " C400 " + (top + 76) + " 240 " + (top + 76) + " 50 " + (top + 62) + " Z", R(0, top - 40, 640, 140, "#dbe6f2", 0)) + '<path d="M54 ' + (top + 62) + ' C240 ' + (top + 76) + ' 400 ' + (top + 76) + ' 586 ' + (top + 62) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  s += strokeP("M" + (mx - 100) + " " + (top + 110) + " C" + (mx - 122) + " 720 " + (mx - 80) + " 860 " + (mx - 60) + " 990 M" + (mx + 74) + " " + (top + 120) + " C" + (mx + 60) + " 740 " + (mx + 50) + " 860 " + (mx + 30) + " 990 M" + (wx + 104) + " " + (top + 110) + " C" + (wx + 118) + " 720 " + (wx + 80) + " 860 " + (wx + 56) + " 990 M" + (wx - 40) + " 700 C" + (wx - 60) + " 800 " + (wx - 40) + " 900 " + (wx - 30) + " 990", "#5f7ea6", 3);
  if (o.core) s += glowAt(mx - 10, 640, 150 + 8 * Math.sin(t * 3), o.core) + glowAt(wx + 10, 640, 140 + 8 * Math.sin(t * 3 + 1), o.core);
  if (o.warm) s += glowAt(320, 400, 100 + 8 * Math.sin(t * 3), o.warm);
  if (o.dim) s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.45 * o.dim) + '"/>';
  return s;
}
// بيجامة مطوية
function folded(x, y, s, col, rot) { return G(x, y, s, R(-60, 10, 120, 26, col, 2.4, 8) + R(-56, -18, 112, 30, col, 2.4, 8) + '<rect x="-56" y="-18" width="112" height="30" rx="8" fill="url(#hatch)" opacity=".5"/>' + strokeP("M-20 -18 L0 0 L20 -18", INK, 2.2), rot || 0); }

// ══ قطاع الجلد. o.heat حرارة طالعة، o.block القماش حابسها، o.cloth قماش (0..1)، o.lift رفعه، o.sweat عرق، o.evap بيتبخر، o.nerve أعصاب ظاهرة، o.fire الأعصاب بتنبض ══
var SY = 610;
var LOOPX = [110, 330, 540], NM = [[760, 985], [600, 940], [470, 870], [390, 800]];
var NB = [[[600, 940], [560, 820], [580, 740], [566, 672]], [[470, 870], [470, 780], [444, 720], [452, 668]], [[390, 800], [398, 740], [380, 700], [386, 668]], [[390, 800], [300, 770], [270, 720], [262, 670]], [[390, 800], [220, 810], [190, 740], [196, 670]]];
function skinT(t, o) {
  o = o || {}; var s = paper(), i, j, n;
  s += R(-600, SY + 300, 1840, 700, "#f3dc8e", 0); for (i = 0; i < 26; i++) s += E(-180 + (i % 13) * 82 + (i > 12 ? 40 : 0), SY + 345 + Math.floor(i / 13) * 66, 40, 30, "#f7e6a8", 1.6);
  s += R(-600, SY + 56, 1840, 256, "#f6d9c8", 0) + '<rect x="-600" y="' + (SY + 56) + '" width="1840" height="256" fill="url(#hatch)" opacity=".18"/>';
  s += strokeP("M-300 " + (SY + 310) + " C0 " + (SY + 290) + " 300 " + (SY + 328) + " 940 " + (SY + 304), INK, 2);
  // البشرة: صفوف خلايا
  var bw = "M-300 " + SY; for (i = -300; i <= 940; i += 40) bw += " Q" + (i + 20) + " " + (SY - 7) + " " + (i + 40) + " " + SY;
  var bb = ""; for (i = 960; i > -300; i -= 40) bb += " Q" + (i - 20) + " " + (SY + 74) + " " + (i - 40) + " " + (SY + 54);
  s += '<path d="' + bw + " L980 " + (SY + 54) + " L960 " + (SY + 54) + bb + ' Z" fill="#efbfa2" stroke="' + INK + '" stroke-width="2.6"/>';
  for (j = 0; j < 3; j++) for (i = 0; i < 22; i++) s += E(-90 + i * 40 + (j % 2) * 20, SY + 13 + j * 15, 15, 4.6, "#f7d3bd", 1, ' opacity=".8"');
  // الشعيرات الدموية: شريان أحمر ووريد أزرق وحلقات
  if (!o.noVes) {
    var A = [[-100, SY + 280], [160, SY + 268], [420, SY + 286], [760, SY + 270]], V = [[-100, SY + 306], [200, SY + 296], [460, SY + 312], [760, SY + 298]], vw = 9 + 5 * (o.wide || 0);
    s += tube(V, 11, "#7f9fc6") + tube(A, 12, "#c4544a");
    LOOPX.forEach(function (x) { var P = [[x - 22, SY + 274], [x - 20, SY + 170], [x - 10, SY + 92], [x + 6, SY + 86], [x + 16, SY + 100], [x + 24, SY + 180], [x + 28, SY + 300]]; s += tube(P.slice(3), vw, "#8fa6cc") + tube(P.slice(0, 4), vw, "#d0665a") + flow(P, t, 5, "#fbe0d8", 0.35, 3.6); });
    s += flow(A, t, 9, "#fbe0d8", 0.18, 4);
  }
  // غدة عرق
  if (o.gland) { var GX = 220; s += tube([[GX, SY + 2], [GX + 8, SY + 40], [GX - 6, SY + 90], [GX + 4, SY + 170]], 7, "#9cc3dd") + tube([[GX + 4, SY + 170], [GX - 30, SY + 190], [GX + 34, SY + 206], [GX - 32, SY + 222], [GX + 30, SY + 238], [GX - 14, SY + 250]], 12, "#9cc3dd"); }
  // الأعصاب
  if (o.nerve) { var nk = clamp(o.nerve), fr = o.fire || 0, nn = "";
    NB.forEach(function (P) { nn += tube(P, 5, NERV); }); nn += tube(NM, 12, NERV);
    NB.forEach(function (P) { var e = P[3]; nn += glowAt(e[0], e[1], 34 + 6 * Math.sin(t * 7), fr) + strokeP("M" + e[0] + " " + e[1] + " l-11 -14 M" + e[0] + " " + e[1] + " l0 -18 M" + e[0] + " " + e[1] + " l11 -14", INK, 5) + strokeP("M" + e[0] + " " + e[1] + " l-11 -14 M" + e[0] + " " + e[1] + " l0 -18 M" + e[0] + " " + e[1] + " l11 -14", NERV, 2.6); });
    if (fr > 0) { NB.forEach(function (P, q) { nn += op(fr, flow(P.slice().reverse(), t + q * 0.17, 2, "#fff6c8", 0.8, 5.5)); }); nn += op(fr, flow(NM.slice().reverse(), t, 5, "#fff6c8", 0.7, 7)); }
    s += op(nk, nn); }
  // الحرارة
  if (o.heat) { var ht = o.block ? SY - 14 - (o.lift || 0) * 300 : SY - 300; for (i = 0; i < 7; i++) { var hx = 60 + i * 88, p0 = (t * 0.32 + hash(i)) % 1, y0 = SY + 90, y1 = Math.max(ht, SY - 300); s += op(clamp(o.heat) * 0.9, waveRay(hx, y0, hx, y1, t, WARM, 8, 46, 1, 5)) + op(clamp(o.heat) * Math.sin(p0 * 3.14), glowAt(hx, lerp(y0, y1, p0), 24, 1)) + (o.block && !(o.lift > 0.3) ? "" : op(clamp(o.heat), strokeP("M" + (hx - 12) + " " + (y1 + 12) + " L" + hx + " " + (y1 - 6) + " L" + (hx + 12) + " " + (y1 + 12), WARM, 5))); } }
  if (o.block && o.block > 0) for (i = 0; i < 6; i++) { var q = (t * 0.5 + i / 6) % 1, bx = 100 + i * 88; s += op(o.block * Math.sin(q * 3.14), strokeP("M" + (bx - 26) + " " + f(SY - 24) + " q26 -26 52 0 l-4 " + f(16) + " m4 -16 l-16 2", CRT, 5)); }
  // عرق على السطح
  var sw = o.sweat || 0, ev = o.evap || 0;
  if (sw > 0) for (i = 0; i < 9; i++) { var k = clamp(sw * 9 - i) * (1 - 0.85 * ev); s += E(50 + i * 68 + hash(i) * 20, SY - 6, 20 * k, 13 * k, "#a9d3ec", 2) + E(44 + i * 68 + hash(i) * 20, SY - 10, 5 * k, 3 * k, "#fff", 0); }
  if (ev > 0) for (i = 0; i < 16; i++) { var pe = (t * 0.4 + hash(i + 2)) % 1; s += op(ev * Math.sin(pe * 3.14), circle(40 + hash(i) * 560 + pe * 60, SY - 20 - pe * 260, 5 + 4 * hash(i + 5), "#cfe6f4", false, 1.4)); }
  // القماش التقيل
  if (o.cloth) { var cy = SY - 130 - (o.lift || 0) * 420, c = ""; c += '<path d="M-300 ' + cy; for (i = -300; i < 940; i += 62) c += " q15.5 -12 31 0 t31 0"; c += " V" + (cy + 96) + " H-300 Z" + '" fill="#6f5a86" stroke="' + INK + '" stroke-width="2.8"/>'; for (j = 0; j < 3; j++) for (i = 0; i < 34; i++) c += strokeP("M" + (-200 + i * 32 + (j % 2) * 16) + " " + (cy + 24 + j * 27) + " l9 10 l9 -10", "#a793bd", 4); s += op(o.cloth, c); }
  return s;
}
// صباع بيلمس السطح عند x
function finger(x, y, rot) {
  var g = shape("M-46 -60 C-46 6 46 6 46 -60 L58 -560 L-60 -560 Z", SKINB, true, 3) + shape("M40 -40 C50 -60 52 -100 49 -132 C36 -134 28 -120 28 -92 C28 -66 32 -46 40 -40 Z", "#fbe4d8", false, 2.2);
  g += strokeP("M-46 -196 q18 9 36 2 M-47 -212 q18 9 34 3 M-52 -390 q20 10 40 2", "#c98f70", 2.6);
  return G(x, y, 1, '<g transform="scale(-1 1)">' + g + "</g>", rot);
}
// ══ ترمومتر: v من 0 لـ1 ══
function therm(x, y, h, v, t, col) {
  var g = R(-20, -h, 40, h + 10, "#fdfaf2", 3, 20) + circle(0, 26, 36, col, false, 3) + R(-10, -h * v, 20, h * v + 14, col, 0, 10);
  for (var i = 1; i < 8; i++) g += line(20, -h * i / 8, i % 2 ? 30 : 38, -h * i / 8, INK, 2.4);
  return G(x, y, 1, g + E(-12, 14, 7, 10, "#fff", 0, ' opacity=".6"'));
}
// ══ إيدين ماسكين بعض: دراع من الشمال (الراجل) ودراع من اليمين (الست) ══
function clasp(x, y, s, t, k) {
  k = k == null ? 1 : clamp(k); var dx = (1 - k) * 190, sq = Math.sin(t * 2) * 1.5, g = "", fg = "";
  // إيد الست (ورا)
  var L2 = shape("M420 -58 L190 -44 C150 -52 110 -58 60 -50 C20 -46 -30 -34 -52 -18 C-66 -4 -54 8 -36 6 C-46 20 -34 32 -18 30 C-20 44 -4 52 12 46 C20 60 44 62 70 56 C120 62 160 56 190 48 L420 66 Z", "#f7d3b8", true, 3);
  L2 += shape("M440 -84 L236 -62 C228 -20 228 30 236 68 L440 92 Z", BLOUSE, true, 3) + shape("M252 -66 L230 -62 C222 -20 222 30 230 70 L252 72 Z", BLOUSED, false, 2.4);
  // إيد الراجل (قدام): ضهر الإيد، والصوابع ملفوفة
  var P = shape("M-440 -66 L-190 -52 C-150 -62 -110 -66 -70 -58 C-44 -52 -22 -42 -8 -28 C6 0 2 34 -18 54 C-60 72 -130 70 -190 60 L-440 78 Z", SKINB, true, 3);
  P += shape("M-460 -96 L-240 -74 C-230 -26 -230 36 -240 80 L-460 104 Z", SHIRT, true, 3) + shape("M-258 -76 L-232 -74 C-222 -26 -222 36 -232 82 L-258 80 Z", "#44698c", false, 2.4);
  for (var i = 0; i < 4; i++) { var fy = -36 + i * 25; fg += shape("M-34 " + (fy - 12) + " C10 " + (fy - 18) + " 50 " + (fy - 15) + " " + (76 - Math.abs(i - 1.3) * 9) + " " + (fy - 8) + " C" + (90 - Math.abs(i - 1.3) * 9) + " " + (fy - 2) + " " + (88 - Math.abs(i - 1.3) * 9) + " " + (fy + 12) + " " + (72 - Math.abs(i - 1.3) * 9) + " " + (fy + 13) + " C40 " + (fy + 14) + " 6 " + (fy + 12) + " -34 " + (fy + 13), SKINB, false, 2.6) + strokeP("M14 " + (fy - 8) + " q5 8 0 15", "#c98f70", 2); }
  var th = shape("M-96 -56 C-70 -86 -30 -92 6 -84 C28 -80 30 -60 10 -56 C-14 -54 -34 -48 -52 -34 Z", SKINB, false, 2.8);
  g += G(dx, sq, 1, L2) + G(-dx, -sq, 1, P + (k > 0.6 ? fg + th : fg + th));
  return G(x, y, s, g);
}
// ══ خطوط نبض ══
function ecgP(x, y, w, t, col, ph, sw) { var P = "", N = 150; for (var i = 0; i <= N; i++) { var q = ((i / N * 3.2 - t * 0.9 + ph) % 1 + 1) % 1, v = 0; if (q > 0.40 && q < 0.44) v = 14; else if (q >= 0.44 && q < 0.48) v = -62; else if (q >= 0.48 && q < 0.52) v = 26; else if (q > 0.62 && q < 0.76) v = -12 * Math.sin((q - 0.62) / 0.14 * 3.14); P += (i ? "L" : "M") + f(x + w * i / N) + " " + f(y + v) + " "; } return strokeP(P, col, sw || 5); }
// وصول إيد لنقطة (IK): يرجع زوايا الدراع
function armTo(P, s, x, y, tx, ty, n, bend) { var J = joints(P), S = [x + J.S[0] * s, y + J.S[1] * s], dx = (tx - S[0]) / s, dy = (ty - S[1]) / s, D = Math.min(57, Math.max(4, Math.hypot(dx, dy))), a = Math.atan2(dy, dx), c = Math.acos(clamp((900 + D * D - 784) / (60 * D) * 0.5 + 0.5) * 2 - 1); var ua = a + (bend || 1) * c, ex = Math.cos(ua) * 30, ey = Math.sin(ua) * 30, fx = Math.cos(a) * D - ex, fy = Math.sin(a) * D - ey; var Q = {}; for (var k in P) Q[k] = P[k]; Q["ua" + n] = ua * 57.296; Q["fa" + n] = Math.atan2(fy, fx) * 57.296; return Q; }
function chair(x, y, s) { return G(x, y, s, R(-52, 0, 92, 14, WOODB, 2.6, 4) + R(-60, -130, 14, 250, WOODB, 2.6, 4) + R(24, 14, 12, 106, WOODB, 2.6, 3) + R(-60, -130, 14, 20, "#a8794a", 2.2, 4)); }
// اسم جزء: خط من النقطة لكارت
function lab(px, py, x, y, txt, col, k, sz) { k = clamp(k); return k <= 0 ? "" : line(px, py, lerp(px, x, ease(k)), lerp(py, y, ease(k)), INK, 3) + circle(px, py, 7, col, false, 2) + tag(txt, x, y, (k - 0.4) * 1.5, col, sz || 26); }
function badge(x, y, k, inner, txt, col) { return pbub(x, y, k, circle(0, 0, 64, "#f8f2e4", false, 3.4) + inner) + tag(txt, x, y + 98, k - 0.3, col, 24); }
// كارت نتيجة أسابيع
function pants(x, y, s, sq, t) { var w = 1 - 0.16 * sq + 0.01 * Math.sin(t * 5); return G(x, y, s, strokeP("M0 -190 C0 -218 26 -216 24 -196 C22 -184 0 -186 0 -166 M-90 -130 L0 -168 L90 -130", INK, 6) + '<g transform="scale(' + f(w * 100) / 100 + ' 1)">' + shape("M-88 -130 L88 -130 C96 -60 100 40 86 250 L22 250 C18 130 10 60 0 20 C-10 60 -18 130 -22 250 L-86 250 C-100 40 -96 -60 -88 -130 Z", "#4c668e", true, 3) + R(-90, -134, 180, 26, "#3d5476", 2.6, 4) + circle(0, -120, 6, "#d9b25a", false, 1.6) + strokeP("M0 -106 V16 M-80 -96 q24 34 50 -10 M80 -96 q-24 34 -50 -10 M-54 30 V240 M54 30 V240", "#2f4160", 2.6) + "</g>"); }
function sperm(x, y, a, t, k) { return op(k, G(x, y, 1, strokeP("M-8 0 q-10 " + f(8 * Math.sin(t * 9)) + " -20 0 t-20 0 t-14 0", INK, 2.6) + E(2, 0, 11, 7.5, "#dfeaf2", 2.2), a)); }

// ══════════════ المشاهد ══════════════
// 0: السرير من فوق بالليل
shot(0, camMove([320, 540, 1.0], [320, 470, 1.14]), function (u, d, t) {
  var s = bedTop(t, { warm: 0.75 * ease((u - 2.0) / 0.8) });
  s += zzz(130, 250, t, 1, "#dfe9ff") + zzz(480, 240, t + 1, 1, "#ffdfe6");
  return s + G(320, 690, 1, tag("تلامس الجلد", 0, 0, (u - 2.4) / 0.4, ORANGE, 32)) + qMark(320, 820, (u - 3.0) / 0.4, t, 0.9);
});
// 1: حرارة وأعصاب وهرمونات
shot(1, camMove([320, 522, 1.0], [320, 522, 1.05]), function (u, d, t) {
  var s = bedTop(t, { dim: 0.55 });
  s += op(1 - ease((u - 1.6) / 0.3), pbub(320, 560, (u - 0.2) / 0.3, heart(0, 0, 2.4, OXT)));
  s += badge(130, 620, (u - 1.75) / 0.35, G(0, 14, 0.46, therm(0, 0, 100, 0.65, t, WARM)), "حرارة", WARM);
  s += badge(320, 700, (u - 2.2) / 0.35, strokeP("M-40 34 C-16 20 -12 0 0 -4 C16 -10 20 -26 36 -34 M0 -4 C-6 -20 -20 -26 -30 -34 M0 -4 C20 4 26 14 40 20", INK, 10) + strokeP("M-40 34 C-16 20 -12 0 0 -4 C16 -10 20 -26 36 -34 M0 -4 C-6 -20 -20 -26 -30 -34 M0 -4 C20 4 26 14 40 20", NERV, 6), "أعصاب", "#a87a10");
  s += badge(510, 620, (u - 2.45) / 0.35, heart(-16, -8 + Math.sin(t * 4) * 3, 0.8, OXT) + heart(20, 16 - Math.sin(t * 4) * 3, 0.6, OXT) + circle(18, -26, 8, "#8a6bbf", false, 2) + circle(-24, 26, 7, NERV, false, 2), "هرمونات", OXT);
  return s;
});
// 2: إيدين بيقربوا ويتمسكوا
shot(2, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var k = ease((u - 0.1) / 1.0), s = paper() + glowAt(320, 640, 190 + 10 * Math.sin(t * 3), k * 0.8) + clasp(310, 640, 1.0, t, k);
  return s + qMark(320, 360, (u - 0.9) / 0.4, t, 1.3) + zzz(430, 340, t, ease((u - 1.2) / 0.4), BLUE);
});
// 3: الحرارة بتنزل درجة
shot(3, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.9) / 1.6), s = bedTop(t, { core: 1 - 0.65 * k, dim: 0.35 });
  s += card(420, 440, 180, 470) + therm(490, 830, 330, lerp(0.8, 0.52, k), t, k > 0.7 ? COOL : WARM) + arrow(565, 560, 565, 690, COOL, 7, ease((u - 1.4) / 0.6));
  s += tag("حرارة جسمك من جوه", 230, 640, (u - 0.6) / 0.4, WARM, 25) + numBox("حوالي درجة", 220, 750, (u - 1.9) / 0.4, 32);
  return s;
});
// 4: قطاع الجلد والحرارة طالعة
shot(4, camMove([320, 620, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = skinT(t, { heat: ease((u - 0.2) / 0.5), wide: ease(u / 1.0) });
  s += tag("الحرارة بتخرج", 320, 210, (u - 0.7) / 0.4, WARM, 32) + lab(560, SY + 28, 540, 500, "الجلد", ORANGE, (u - 0.8) / 0.6, 30) + lab(354, SY + 200, 320, 985, "أوعية دموية", "#b8483e", (u - 0.2) / 0.6, 28);
  return s;
});
// 5: قماش تقيل حابس الحرارة
shot(5, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var dn = 1 - ease(u / 0.5), s = skinT(t, { heat: 1, block: ease((u - 0.5) / 0.4), cloth: 1, lift: dn, sweat: ease((u - 1.4) / 1.0), gland: 1, wide: 1 });
  s += tag("هدوم تقيلة", 320, 370, (u - 0.4) / 0.4, "#6f5a86", 32) + tag("الحرارة محبوسة", 320, 260, (u - 1.0) / 0.4, CRT, 28) + lab(222, SY + 222, 320, 985, "غدة عرق", COOL, (u - 1.4) / 0.6, 28);
  return s;
});
// 6: القماش بيتشال والهوا بيعدي
shot(6, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var l = ease((u - 0.1) / 0.7), s = skinT(t, { heat: 1, block: 1 - l, cloth: 1 - ease((u - 0.5) / 0.3), lift: l, sweat: 1, evap: ease((u - 1.5) / 1.4), gland: 1, wide: 1 });
  s += op(ease((u - 0.8) / 0.4), wind(t, 0, SY - 230, 640, 190, 9, COOL)) + tag("الهوا بيوصل", 320, 210, (u - 1.0) / 0.4, COOL, 32) + tag("العرق بيتبخر", 320, 300, (u - 2.0) / 0.4, OLIVE, 28);
  return s;
});
// 7: بنطلون ضيق وترمومتر، وعدسة ميكروسكوب العدد فيها بيقل
shot(7, camMove([320, 540, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var sq = ease((u - 0.7) / 0.6), h = ease((u - 1.6) / 1.4), less = ease((u - 3.8) / 1.4), s = paper();
  s += glowAt(200, 440, 130 + 8 * Math.sin(t * 4), h) + pants(200, 400, 1.15, sq, t) + arrow(40, 440, 86, 440, CRT, 7, sq) + arrow(360, 440, 314, 440, CRT, 7, sq) + tag("ضيقة", 200, 170, (u - 0.7) / 0.4, CRT, 28);
  s += therm(500, 540, 280, lerp(0.35, 0.85, h), t, h > 0.5 ? "#d8504a" : WARM) + arrow(575, 460, 575, 330, "#d8504a", 7, ease((u - 2.0) / 0.5));
  var inn = '<rect x="-200" y="-200" width="400" height="400" fill="#e8f1f4"/>'; for (var i = 0; i < 16; i++) { var a = hash(i) * 360, px = Math.sin(t * 0.5 + i) * 14 + (hash(i + 3) - 0.5) * 200, py = Math.cos(t * 0.6 + i * 2) * 12 + (hash(i + 8) - 0.5) * 200; inn += sperm(px, py, a, t + i, i < 6 ? 1 : 1 - clamp(less * 10 - (i - 6))); }
  s += inset(320, 850, 135, inn, (u - 3.2) / 0.4) + tag("العدد ممكن يقل", 320, 1010, (u - 4.0) / 0.4, BLUE, 25);
  return s;
});
// 8: بيجامة خفيفة… واللمس حاجة تانية
shot(8, camMove([320, 540, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var k = ease((u - 1.5) / 0.7), s = paper(), sh = Math.sin(t * 2) * 5;
  var pj = strokeP("M0 -150 C0 -178 26 -176 24 -156 C22 -146 0 -146 0 -126 M-80 -92 L0 -128 L80 -92", INK, 6) + shape("M-46 -96 L-90 -84 L-160 20 L-112 56 L-84 14 L-88 160 L88 160 L84 14 L112 56 L160 20 L90 -84 L46 -96 C30 -72 -30 -72 -46 -96 Z", PAJM, true, 3) + strokeP("M0 -76 V158 M-46 -96 L0 -56 L46 -96", INK, 2.6) + circle(8, -20, 4, "#fff", false, 1.6) + circle(8, 30, 4, "#fff", false, 1.6) + circle(8, 80, 4, "#fff", false, 1.6) + R(-66, 0, 44, 46, "none", 2.4, 4);
  s += G(320, lerp(560, 330, k), lerp(1.4, 0.8, k), pj, sh) + op(1 - k, wind(t, 0, 480, 640, 200, 7, COOL)) + check(lerp(500, 440, k), lerp(380, 250, k), (u - 0.6) / 0.4);
  if (k > 0) s += op(k, glowAt(320, 730, 180 + 10 * Math.sin(t * 3), 0.8) + clasp(310, 730, 0.95, t, ease((u - 1.7) / 0.7)));
  return s + tag("هدوم خفيفة", 320, lerp(850, 510, k), (u - 0.3) / 0.4, COOL, 28) + tag("اللمس شغل تاني", 320, 930, (u - 2.4) / 0.4, ORANGE, 32);
});
// 9: أعصاب C-tactile تحت الجلد
shot(9, camMove([320, 560, 1.0], [350, 680, 1.22]), function (u, d, t) {
  var s = skinT(t, { nerve: ease((u - 0.3) / 0.6), fire: ease((u - 1.4) / 0.5), noVes: 1 });
  s += tag("أعصاب اللمسة الحنينة", 350, 420, (u - 1.0) / 0.4, ORANGE, 27) + lab(430, 835, 290, 955, "C-tactile", "#a87a10", (u - 2.5) / 0.6, 34);
  return s;
});
// 10: صباع بيمشي ببطء على الجلد
shot(10, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var x = lerp(200, 430, 0.5 - 0.5 * Math.cos(u * 1.1)), s = skinT(t, { nerve: 1, fire: 1, noVes: 1 });
  s += glowAt(x, SY + 10, 90, 0.9) + finger(x, SY + 34, 42);
  s += arrow(180, 565, 90, 565, BLUE, 0.1, 0) + tag("بطيئة", 120, 250, (u - 0.6) / 0.4, BLUE, 32) + tag("دافية", 120, 345, (u - 1.2) / 0.4, WARM, 32) + tag("زي حرارة الجلد", 320, 985, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 11: الإشارة من الدراع للمخ
shot(11, camMove([320, 700, 1.12], [320, 500, 1.0]), function (u, d, t) {
  var s = paper() + headNew(330, 400, 0.98, t, {}), kk = ease((u - 0.2) / 1.2), W = [[60, 905], [170, 870], [282, 830], [300, 690], [302, 560], [312, 460], [345, 390]];
  s += shape("M-60 860 C60 830 160 838 270 850 L270 940 C160 948 60 960 -60 960 Z", SKINB, true, 2.8) + shape("M250 836 L700 800 L700 990 L250 952 Z", SHIRT, true, 2.8);
  s += op(kk, strokeP(smooth(W), INK, 11) + strokeP(smooth(W), NERV, 7) + flow(W, t, 8, "#fff6c8", 0.45, 7));
  s += glowAt(60, 850, 60 + 6 * Math.sin(t * 5), 0.9) + hand(62, 985, 1.15, 4);
  s += glowAt(355, 380, 120 + 10 * Math.sin(t * 5), ease((u - 1.4) / 0.6)) + pbub(355, 380, (u - 1.6) / 0.4, heart(0, 4, 1.1 + 0.08 * Math.sin(t * 6), OXT));
  s += tag("مناطق المشاعر", 440, 105, (u - 1.8) / 0.4, OXT, 27) + tag("أمان", 480, 890, (u - 3.0) / 0.4, OLIVE, 34);
  return s;
});
// 12: حضن وهما واقفين بهدومهم، والأوكسيتوسين
shot(12, camMove([320, 560, 1.0], [320, 540, 1.07]), function (u, d, t) {
  var s = floorBg(t), S = 3.3, y = FY - 93 * S, b = Math.sin(t * 1.6), Z = lerpPose(POSE.STAND, POSE.STAND, 0), W = lerpPose(POSE.STAND, POSE.STAND, 0);
  Z.ua1 = 32 + b; Z.fa1 = -8; Z.ua2 = 14; Z.fa2 = 18; Z.hd = 12; W.ua1 = 24 - b; W.fa1 = -22; W.ua2 = 40; W.fa2 = 10; W.hd = 14;
  s += glowAt(320, 440, 250, 0.7) + person(382, y + 12, S * 0.96, W, { who: "wife", flip: 1, eyes: 0 }) + person(262, y, S, Z, { who: "zizo", eyes: 0 });
  s += hearts(180, 420, t, ease((u - 0.8) / 0.5), 6, OXT) + hearts(470, 420, t + 0.5, ease((u - 0.8) / 0.5), 6, OXT);
  return s + tag("الأوكسيتوسين", 320, 180, (u - 1.4) / 0.4, OXT, 36) + tag("هرمون الترابط", 320, 990, (u - 2.2) / 0.4, OLIVE, 28);
});
// 13: مساج رقبة وكتف
function massage(t) {
  var S = 3.1, zy = FY - 93 * S, cx = 380, cy = FY - 120 * 1.2, s = "", m = Math.sin(t * 5) * 7;
  var W = lerpPose(POSE.SIT, POSE.SIT, 0); W.tr = -92; W.th1 = 2; W.sh1 = 88; W.th2 = 6; W.sh2 = 92; W.ua1 = 72; W.fa1 = 20; W.ua2 = 76; W.fa2 = 16; W.hd = 8;
  var wy = cy - 26, J = joints(W), sx = cx + J.S[0] * S, sy = wy + J.S[1] * S;
  var Z = lerpPose(POSE.STAND, POSE.STAND, 0); Z.tr = -84; Z.hd = 14; Z = armTo(Z, S, 190, zy, sx - 30, sy + 8 + m, 1, 1); Z = armTo(Z, S, 190, zy, sx - 16, sy - 2 - m, 2, 1);
  s += chair(cx - 8, cy, 1.2) + person(cx, wy, S, W, { who: "wife", eyes: 0 }) + person(190, zy, S, Z, { who: "zizo" });
  return { s: s, x: sx, y: sy };
}
shot(13, camMove([320, 560, 1.0], [330, 520, 1.1]), function (u, d, t) {
  var M = massage(t), s = floorBg(t) + glowAt(M.x, M.y, 120, 0.7) + M.s;
  s += tag("مساج للرقبة والكتف", 330, 190, (u - 1.0) / 0.4, ORANGE, 30) + pbub(540, 330, (u - 3.0) / 0.4, warnSign(0, 0, 1, t)) + tag("موقف صعب", 520, 420, (u - 3.2) / 0.4, CRT, 24);
  return s;
});
// 14: عمودين كورتيزول
shot(14, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = ease((u - 0.8) / 1.4), s = paper(), W = Math.sin(t * 3) * 0.008;
  s += line(80, 860, 580, 860, INK, 4) + line(80, 860, 80, 300, INK, 4);
  for (var i = 1; i < 5; i++) s += line(80, 860 - i * 120, 580, 860 - i * 120, "#cfc4a6", 2, ' stroke-dasharray="8 8"');
  s += barC(210, 858, 120, 270, OLIVE, a * 0.9 + 0.1 + W) + barC(450, 858, 120, 500, CRT, a * 0.92 + 0.08 + W);
  s += G(210, 930, 1.5, mini(0, 0, 1, "#cf7f86")) + G(450, 930, 1.5, mini(0, 0, 1, PUTTY)) + tag("مع مساج", 210, 1000, (u - 0.5) / 0.4, OLIVE, 24) + tag("من غير", 450, 1000, (u - 0.7) / 0.4, CRT, 24);
  s += tag("الكورتيزول: هرمون التوتر", 320, 190, (u - 0.1) / 0.4, CRT, 29) + tag("زاد أقل", 210, 520, (u - 2.4) / 0.4, OLIVE, 32);
  return s;
});
// 15: أربع أسابيع وجهاز الضغط
shot(15, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = floorBg(t), n = Math.min(4, 1 + Math.floor(clamp((u - 0.7) / 1.4) * 4)), k = ease((u - 3.2) / 1.2), S = 2.9, cy = FY - 120 * 1.15, P = lerpPose(POSE.SIT, POSE.SIT, 0);
  P.tr = -90; P.th1 = 2; P.sh1 = 88; P.th2 = 6; P.sh2 = 92; P.ua1 = 58; P.fa1 = -4; P.ua2 = 74; P.fa2 = 14;
  var J = joints(P), px = 170, py = cy - 24, ax = px + (J.S[0] * 0.45 + J.E1[0] * 0.55) * S, ay = py + (J.S[1] * 0.45 + J.E1[1] * 0.55) * S;
  s += chair(px - 8, cy, 1.15) + person(px, py, S, P, { who: "zizo" }) + G(ax, ay, 1, R(-24, -26, 48, 52, "#3f8f8a", 3, 8) + line(-24, -8, 24, -8, "#2f6f6a", 3), -32);
  var g = R(-120, -120, 240, 240, INK, 0, 30) + circle(0, 0, 104, "#fdfaf2", false, 4); for (var i = 0; i <= 10; i++) { var a = (150 + i * 24) * Math.PI / 180; g += line(Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a) * 94, Math.sin(a) * 94, i > 6 ? "#d8504a" : INK, 5); }
  var na = lerp(330, 235, k) + Math.sin(t * 8) * 3; g += G(0, 0, 1, shape("M-14 -6 L78 0 L-14 6 Z", k > 0.6 ? OLIVE : "#d8504a", false, 2), na) + circle(0, 0, 11, INK, false, 0) + T("ضغط الدم", 0, 66, 25, INK, 800);
  s += strokeP("M" + f(ax + 20) + " " + f(ay + 10) + " C" + f(ax + 90) + " " + f(ay + 130) + " 440 760 470 660", INK, 8) + G(470, 540, 1, g);
  s += pbub(200, 270, (u - 0.4) / 0.4, G(0, 0, 1.05, calPage(0, 0, "", 1)) + T("أسبوع", 0, 14, 28, INK, 800) + T(ar(n), 0, 70, 56, ORANGE, 900)) + arrow(604, 470, 604, 610, OLIVE, 8, k) + tag("أقل", 470, 730, (u - 3.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: معمل النوم: ١٢ سرير وشاشة موجات
function miniBed(x, y, s, t, i) { var b = Math.sin(t * 1.6 + i) * 1.5; return G(x, y, s, R(-52, -62, 104, 126, "#efe9da", 2.6, 10) + R(-46, -56, 44, 30, "#fff", 1.6, 8) + R(2, -56, 44, 30, "#fff", 1.6, 8) + E(17, -34, 17, 19, "#2b1d16", 1.6) + circle(-17, -36, 15, HAIRC, false, 1.6) + circle(-16, -33, 12, SKINB, false, 1.4) + circle(16, -33, 12, SKINB, false, 1.4) + strokeP("M-21 -32 q3 3 6 0 M-14 -32 q3 3 5 0 M11 -32 q3 3 5 0 M18 -32 q3 3 5 0", INK, 1.6) + shape("M-54 " + f(-16 + b) + " Q0 " + f(-24 + b) + " 54 " + f(-16 + b) + " L54 66 L-54 66 Z", "#7e9cc4", true, 2.4)); }
shot(16, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2300, "#3b4660", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchW)" opacity=".12"/>';
  s += R(70, 130, 500, 190, "#1f2a2a", 4, 16); for (var j = 0; j < 3; j++) { var P = []; for (var i = 0; i <= 60; i++) P.push([90 + i * 7.6, 175 + j * 50 + Math.sin(i * (0.5 + j * 0.3) - t * 5) * (8 + 6 * Math.sin(i * 0.17 + t + j))]); s += strokeP(poly(P), ["#7ee08a", "#9fe6ff", "#ffb3c4"][j], 3.4); }
  for (var n = 0; n < 12; n++) s += pbub(115 + (n % 4) * 137, 445 + Math.floor(n / 4) * 172, (u - 1.0 - n * 0.12) / 0.3, miniBed(0, 0, 1.08, t, n));
  return s + tag("١٢ زوج", 320, 960, (u - 2.4) / 0.4, ORANGE, 36);
});
// 17: نوم الأحلام +١٠٪
shot(17, camMove([320, 540, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var g = ease((u - 0.9) / 1.0), s = G(0, 330, 1, bedTop(t, { dim: 0.25 }));
  s = R(-600, -600, 1840, 2300, NIGHTB, 0) + s;
  s += trailDots(320, 600, 320, 470, g) + cloud(320, 290, lerp(1.4, 2.1, g), "", (u - 0.5) / 0.4);
  s += op(ease((u - 0.8) / 0.4), star(180, 230, 20, "#f2c14e", t * 20) + star(470, 250, 16, "#f2c14e", -t * 20) + heart(450, 350, 0.7, OXT) + G(195, 345, 0.8, '<path d="M8 -26 A28 28 0 1 0 26 14 A22 22 0 1 1 8 -26 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2.4"/>'));
  s += op(ease((u - 0.9) / 0.4), T("نوم الأحلام", 320, 270, 36, BLUE, 900)) + pbub(320, 350, (u - 1.8) / 0.4, T("+" + ar(counter(u, 1.8, 2.9, 0, 10)) + "٪", 0, 16, 72, ORANGE, 900));
  return s;
});
// 18: مراحل النوم بتتطابق
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8), s = paper() + card(50, 340, 540, 420), ST = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 0], SB = [1, 0, 3, 1, 3, 0, 2, 0, 3, 1, 0, 2];
  ["صاحي", "أحلام", "خفيف", "عميق"].forEach(function (n, i) { s += T(n, 545, 428 + i * 88, 22, GREY, 800) + line(74, 420 + i * 88, 500, 420 + i * 88, "#d8cdb0", 2, ' stroke-dasharray="6 8"'); });
  function hyp(A, dy, col) { var P = ""; for (var i = 0; i < 12; i++) { var x0 = 78 + i * 35, y = 420 + A[i] * 88 + dy; P += (i ? "L" : "M") + f(x0) + " " + f(y) + " L" + f(x0 + 35) + " " + f(y) + " "; } return strokeP(P, INK, 11) + strokeP(P, col, 7); }
  var B = SB.map(function (v, i) { return lerp(v, ST[i], k); }), hx = 78 + ((t * 0.35) % 1) * 420;
  s += hyp(ST, -7, HIMC) + hyp(B, 7, HERC) + line(hx, 370, hx, 730, ORANGE, 3, ' opacity=".7"');
  s += G(200, 230, 0.85, faceTop(0, 0, 1, 0, "m")) + G(440, 215, 0.85, faceTop(0, 0, 1, 0, "w")) + R(160, 300, 80, 12, HIMC, 2, 6) + R(380, 304, 80, 12, HERC, 2, 6);
  return s + tag("ماشيين مع بعض", 320, 860, (u - 0.8) / 0.35, OLIVE, 34);
});
// 19: للأمانة: عدسة على البحث
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + G(320, 560, 1, R(-196, -276, 400, 560, INK, 0, 10) + R(-204, -284, 400, 560, "#fffdf6", 3, 10), -2), i;
  s += G(320, 560, 1, T("بحث علمي", 0, -220, 34, INK, 900) + line(-160, -196, 160, -196, INK, 3), -2);
  for (i = 0; i < 9; i++) s += G(320, 560, 1, R(-160 + (i % 3 === 2 ? 90 : 0), -160 + i * 42, i % 3 === 2 ? 230 : 320, 12, "#d8cdb0", 0, 6), -2);
  var lx = 320 + Math.sin(u * 1.3) * 100, ly = 540 + Math.cos(u * 1.0) * 90;
  s += line(lx + 74, ly + 74, lx + 168, ly + 168, INK, 30) + line(lx + 78, ly + 78, lx + 164, ly + 164, WOODB, 21) + '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="104" fill="#eef6fa" stroke="' + INK + '" stroke-width="16"/><circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="104" fill="none" stroke="#9aa3ad" stroke-width="9"/>' + T("؟", lx, ly + 44, 130, ORANGE, 900);
  return s + tag("للأمانة", 320, 190, (u - 0.1) / 0.4, OLIVE, 36) + tag("لسه مفيش إثبات مباشر", 320, 940, (u - 1.6) / 0.4, CRT, 29);
});
// 20: بيجامات قطن وحضن دافي
shot(20, camMove([320, 540, 1.0], [320, 470, 1.12]), function (u, d, t) {
  var c = 1 - ease((u - 1.4) / 0.5), k = ease((u - 1.3) / 0.6), s = bedTop(t, { paj: 1, gap: lerp(26, 0, k), warm: k * 0.8, awake: c > 0.5, look: 0 });
  for (var i = 0; i < 9; i++) { var p = (t * 0.25 + hash(i)) % 1, x = 90 + hash(i + 4) * 460, y = 200 + p * 420; s += op(c * Math.sin(p * 3.14), G(x, y, 1, strokeP("M-14 0 H14 M-7 -12 L7 12 M7 -12 L-7 12", "#e8f4ff", 4), t * 40)); }
  s += op(c, tag("بردان؟", 320, 680, (u - 0.2) / 0.4, COOL, 32)) + tag("قطن خفيف", 320, 700, (u - 1.9) / 0.4, OLIVE, 32) + tag("حضن دافي", 320, 800, (u - 2.8) / 0.4, OXT, 32);
  return s;
});
// 21: ماسك إيدها وهي بتتوجع: النبض والنفس بيتطابقوا
shot(21, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var S = 2.75, cy = FY - 120 * 1.12, k = ease((u - 1.4) / 0.8), sy = ease((u - 4.0) / 1.2), s = floorBg(t), P = lerpPose(POSE.SIT, POSE.SIT, 0);
  P.tr = lerp(-86, -72, k); P.th1 = 2; P.sh1 = 88; P.th2 = 6; P.sh2 = 92; P.ua2 = 74; P.fa2 = 16; P.hd = -6; var W = lerpPose(P, P, 0); W.hd = lerp(12, -4, sy);
  var hy = cy - 92, zx = 124, wx = 516; P = armTo(P, S, zx, cy - 22, lerp(260, 318, k), hy + lerp(30, 0, k), 1, 1); var mir = 2 * wx - lerp(380, 322, k); W = armTo(W, S, wx, cy - 22, mir, hy, 1, 1);
  s += chair(zx - 8, cy, 1.12) + flip(wx, chair(wx - 8, cy, 1.12)) + glowAt(320, hy, 80 + 6 * Math.sin(t * 5), k) + person(wx, cy - 22, S, W, { who: "wife", flip: 1, eyes: sy > 0.5 ? 1 : 0 }) + person(zx, cy - 22, S, P, { who: "zizo" });
  s += op(ease((u - 2.0) / 0.3) * (1 - 0.7 * sy), G(432, 505 + Math.sin(t * 9) * 4, 0.9, shape("M10 -44 L-24 6 L-2 6 L-12 44 L26 -10 L2 -10 Z", "#d8504a", false, 3)));
  s += op(ease((u - 3.4) / 0.4), card(60, 120, 520, 250) + heart(104, 200, 0.8 + 0.12 * Math.max(0, Math.sin(t * 5.6)), HIMC) + heart(104, 300, 0.8 + 0.12 * Math.max(0, Math.sin(t * 5.6 + 2 * (1 - sy))), HERC) + ecgP(140, 205, 410, t, HIMC, 0) + ecgP(140, 310, 410, t, HERC, 0.43 * (1 - sy)));
  return s + tag("مع بعض", 320, 430, (u - 5.4) / 0.4, OLIVE, 32);
});
// 22: الوجع بيقل من لمسة إيد
shot(22, camMove([320, 560, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var k = ease((u - 0.1) / 0.8), s = paper() + glowAt(320, 680, 210 + 10 * Math.sin(t * 4), 0.9) + clasp(310, 680, 1.05, t, 1) + hearts(320, 610, t, ease((u - 0.8) / 0.4), 6, OXT);
  s += R(110, 280, 420, 54, "#f8f2e4", 3, 27) + R(116, 286, lerp(400, 130, k), 42, k > 0.6 ? OLIVE : "#d8504a", 0, 21) + T("الوجع", 320, 250, 36, INK, 900) + arrow(480, 380, 330, 380, OLIVE, 8, k);
  return s + tag("لمسة إيد", 320, 900, (u - 0.8) / 0.35, OXT, 38);
});
// 23: مشهد المتابعة: لايك، وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp_ = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp_), hy = lerp(900, 670, hp_) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp_ > 0.01) s += handTap(hx + 30, hy + 85, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  return s;
});
