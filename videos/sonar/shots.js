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
// السونار بيشوف إزاي جوه الرحم: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: أوضة الكشف examRoom() (الست رقم ٣ نايمة + فكري الدكتور + الشاشة)، وقطاع البطن sec() (المسبار، الجيل، الطبقات، المية، البيبي)،
// وقطاع المسبار من جوه probeCut()، وشاشة السونار الكبيرة bigScreen() بصورة usImg().
var FYR = 930, MT = 700;
var FAT = "#efd9a2", MUS2 = "#d98c7c", UTW = "#e6a7a2", FLUID = "#c4dde8", BACKC = "#e9c3a8", GEL = "#9fd3ea", CRYS = "#e3a23e", PSHELL = "#e9e6de", SCR = "#2b2d31";
function deg(a) { return a * Math.PI / 180; }
function arcD(cx, cy, r, a0, a1) { return "M" + f(cx + Math.cos(deg(a0)) * r) + " " + f(cy + Math.sin(deg(a0)) * r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(cx + Math.cos(deg(a1)) * r) + " " + f(cy + Math.sin(deg(a1)) * r); }
// موجات بتطلع من نقطة: o {n, sp, r0, R, a0, a1, col, w, k}
function fronts(cx, cy, t, o) {
  o = o || {}; var s = "", n = o.n || 5, k = o.k == null ? 1 : o.k; if (k <= 0) return "";
  for (var i = 0; i < n; i++) { var p = (t * (o.sp || 0.7) + i / n) % 1, r = (o.r0 || 8) + p * (o.R || 400); s += '<path d="' + arcD(cx, cy, r, o.a0 == null ? 62 : o.a0, o.a1 == null ? 118 : o.a1) + '" stroke="' + (o.col || BLUE) + '" stroke-width="' + (o.w || 4) + '" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p * 0.85)) + '"/>'; }
  return s;
}
function front1(cx, cy, r, a0, a1, col, w, o_) { return r <= 0 ? "" : '<path d="' + arcD(cx, cy, r, a0, a1) + '" stroke="' + col + '" stroke-width="' + (w || 5) + '" fill="none" stroke-linecap="round" opacity="' + f(o_ == null ? 1 : o_) + '"/>'; }
function mixC(a, b, k) { k = clamp(k); var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }

// ══ المسبار: وشه عند (x, y) ولفوق جسمه، rot لفّة بالدرجات ══
function probeS(x, y, s, rot, o) {
  o = o || {}; var g = '<path d="M0 -168 C0 -230 40 -250 60 -300" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 -168 C0 -230 40 -250 60 -300" stroke="#4a4f57" stroke-width="8" fill="none" stroke-linecap="round"/>';
  g += shape("M-40 -20 C-44 -70 -26 -112 -18 -170 L18 -170 C26 -112 44 -70 40 -20 Z", PSHELL, true, 2.6);
  g += line(-20, -120, 20, -120, INK, 1.6, ' opacity=".5"') + line(-24, -100, 24, -100, INK, 1.6, ' opacity=".5"') + R(-10, -150, 20, 8, "#5b7fa3", 1.4, 3);
  g += R(-42, -22, 84, 22, "#8fa9b8", 2.4, 8);
  return G(x, y, s, g, rot || 0);
}
// ══ قطاع المسبار من جوه (كبير): o {vib (رعشة)، zap (كهربا)، wave (موجات طالعة)} ══
function probeCut(x, y, s, t, o) {
  o = o || {}; var g = "", vib = o.vib || 0;
  g += '<path d="M0 -330 C0 -380 30 -420 50 -470" stroke="' + INK + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M0 -330 C0 -380 30 -420 50 -470" stroke="#4a4f57" stroke-width="15" fill="none" stroke-linecap="round"/>';
  var OUT = "M-110 -40 C-118 -150 -70 -230 -46 -340 L46 -340 C70 -230 118 -150 110 -40 Z";
  g += shape(OUT, PSHELL, false, 3.2);
  // الجزء المقطوع: من جوه
  g += clipD(OUT, R(-90, -330, 180, 300, "#d9d4c8", 0) + '<rect x="-90" y="-330" width="180" height="300" fill="url(#hatch)"/>');
  g += R(-86, -120, 172, 50, "#5a5550", 2.2, 4);
  // الأسلاك
  for (var i = 0; i < 8; i++) { var cx = -70 + i * 20; g += '<path d="M' + f(cx * 0.2) + ' -330 C' + f(cx * 0.2) + ' -230 ' + f(cx) + ' -200 ' + f(cx) + ' -120" stroke="' + (o.zap ? "#c79a2c" : "#8b6f3a") + '" stroke-width="2.6" fill="none"/>'; if (o.zap) { var P = [[cx * 0.2, -330], [cx * 0.2, -260], [cx * 0.6, -200], [cx, -150], [cx, -120]]; g += flow(P, t + i * 0.13, 2, "#f2c14e", 1.1, 4, 1, "#9a7a20"); } }
  // البلورات
  for (var j = 0; j < 8; j++) { var bx = -78 + j * 20, ph = Math.sin(t * 38 + j * 0.9) * 3.2 * vib; g += R(bx - ph * 0.3, -70 - ph, 16 + ph * 0.6, 34 + ph * 2, CRYS, 2, 2); if (o.zap) g += op(0.4 + 0.6 * Math.abs(Math.sin(t * 20 + j)), '<path d="M' + f(bx + 8) + ' -66 l-5 10 l7 0 l-5 12" stroke="#fff6c8" stroke-width="2" fill="none"/>'); }
  if (vib > 0) for (var m = 0; m < 2; m++) { var sd = m ? 1 : -1; g += op(vib * (0.5 + 0.5 * Math.sin(t * 30)), '<path d="M' + f(sd * 100) + ' -70 q' + f(sd * 10) + ' 10 0 20 M' + f(sd * 112) + ' -76 q' + f(sd * 14) + ' 16 0 32" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  g += R(-104, -36, 208, 36, "#8fa9b8", 2.8, 12) + '<rect x="-104" y="-36" width="208" height="36" rx="12" fill="url(#hatch)"/>';
  g += shape(OUT, "none", false, 3.2);
  if (o.wave) g += clipD("M-400 0 H400 V600 H-400 Z", fronts(0, -10, t, { n: 6, sp: 1.6, R: 520, a0: 55, a1: 125, col: BLUE, w: 5, k: o.wave }));
  return G(x, y, s, g);
}

// ══ الجنين في القطاع (وشه لليمين، راسه يمين): o {bone (عضم منور)، heart (قلب بينبض)، xr} ══
var HEAD = [438, 712, 62], HEARTP = [360, 752];
function fetus(t, o) {
  o = o || {}; var g = "", bn = o.bone || 0, sk = "#f0c4a6";
  // رجلين
  g += tube([[232, 770], [292, 816], [236, 846]], 26, sk) + E(226, 850, 16, 10, sk, 2);
  // جسم
  g += shape("M196 742 C190 690 250 668 320 668 C370 668 392 690 400 720 C410 770 380 800 330 806 C270 812 202 800 196 742 Z", sk, false, 2.4);
  g += tube([[262, 782], [306, 826], [258, 856]], 24, "#f4cfb4") + E(250, 860, 15, 9, "#f4cfb4", 2);
  // راس
  g += circle(HEAD[0], HEAD[1], HEAD[2], sk, false, 2.4);
  g += '<path d="M478 730 q8 4 2 12" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M462 708 q6 -4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + E(418, 714, 9, 12, "#e5ad8f", 1.6);
  // دراع
  var wv = Math.sin(t * 2.4) * 6 * (o.wave || 0);
  g += tube([[372, 744], [404, 784], [440 + wv, 770 - wv]], 18, "#f4cfb4") + circle(444 + wv, 768 - wv, 10, "#f4cfb4", false, 1.8);
  // الحبل السري
  g += '<path d="M330 800 C340 860 300 900 250 920" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M330 800 C340 860 300 900 250 920" stroke="#c9b6d9" stroke-width="8" fill="none"/>';
  // قلب
  var hb = 1 + 0.18 * Math.max(0, Math.sin(t * 15));
  if (o.heart) g += G(HEARTP[0], HEARTP[1], 0.6 * hb, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", "#d24b45", false, 3));
  // العضم منور
  if (bn > 0) {
    g += op(bn, '<circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] + 14) + '" fill="url(#glowW)"/>' + '<circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] - 5) + '" fill="none" stroke="#fffdf4" stroke-width="9"/><circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] - 5) + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/>');
    for (var i = 0; i < 9; i++) { var q = along([[214, 728], [250, 690], [320, 682], [384, 696]], i / 8); g += op(bn, circle(q[0], q[1], 7, "#fffdf4", false, 1.4)); }
  }
  return g;
}
// ══ قطاع البطن: الستة طبقات على شكل قبة، والمسبار فوق ══
// o {lift (المسبار مرفوع: فيه هوا)، gel (0..1)، air (فقاعات)، bone، heart، wave، ruler}
var SKX = 320, SKY = 330, SKC = 780;
function dome(rx, ry, bot) { return "M" + f(SKX - rx) + " " + f(SKC + 200) + " L" + f(SKX - rx) + " " + SKC + " A" + rx + " " + ry + " 0 0 1 " + f(SKX + rx) + " " + SKC + " L" + f(SKX + rx) + " " + f(bot) + " L" + f(SKX - rx) + " " + f(bot) + " Z"; }
var SKIN_D = dome(470, 450, 1200), FLUID_D = dome(372, 352, 975);
function sec(t, o) {
  o = o || {}; var g = paper();
  g += shape(SKIN_D, "#e8b496", false, 3);
  g += shape(dome(458, 438, 1200), FAT, true, 1.6);
  g += shape(dome(428, 408, 1200), MUS2, true, 1.8);
  g += shape(dome(404, 384, 1200), UTW, false, 2.2);
  g += shape(FLUID_D, FLUID, false, 2.2);
  g += op(0.5, dots(t, 60, 470, 520, 460, 18, "#ffffff", 0.3));
  // ضهر الأم وعمودها الفقري تحت
  g += R(-300, 975, 1240, 300, BACKC, 2.6) + '<rect x="-300" y="975" width="1240" height="300" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) g += R(20 + i * 70, 1000, 54, 34, BONE, 2, 8);
  g += fetus(t, o);
  // الجيل
  var lift = o.lift || 0, py = SKY - 2 - lift;
  if (o.gel > 0) { var gw = 60 + 50 * o.gel; g += shape("M" + f(SKX - gw) + " " + f(SKY + 4) + " Q" + SKX + " " + f(SKY - 18 - lift) + " " + f(SKX + gw) + " " + f(SKY + 4) + " Z", GEL, false, 2); g += op(0.7, '<path d="M' + f(SKX - gw * 0.5) + ' ' + f(SKY - 4) + ' q10 -6 20 0" stroke="#fff" stroke-width="3" fill="none"/>'); }
  if (o.air > 0) for (var b = 0; b < 7; b++) g += op(o.air, circle(SKX - 34 + b * 11, SKY - 6 - (b % 2) * 6, 4 + (b % 3), "#ffffff", false, 1.2));
  g += probeS(SKX, py, 0.9, 0);
  return g;
}

// ══ صورة السونار: مروحة رأسها عند (0, 0) ونازلة لتحت. o {build (0..1 بتترسم)، wave، beat} ══
function fanD(R0, R1, a0, a1) { return "M" + f(Math.cos(deg(a0)) * R0) + " " + f(Math.sin(deg(a0)) * R0) + " L" + f(Math.cos(deg(a0)) * R1) + " " + f(Math.sin(deg(a0)) * R1) + " A" + R1 + " " + R1 + " 0 0 1 " + f(Math.cos(deg(a1)) * R1) + " " + f(Math.sin(deg(a1)) * R1) + " L" + f(Math.cos(deg(a1)) * R0) + " " + f(Math.sin(deg(a1)) * R0) + " A" + R0 + " " + R0 + " 0 0 0 " + f(Math.cos(deg(a0)) * R0) + " " + f(Math.sin(deg(a0)) * R0) + " Z"; }
var FAN = fanD(26, 300, 50, 130);
function usImg(t, o) {
  o = o || {}; var g = '<path d="' + FAN + '" fill="#4a4a4a"/>', sp = "";
  for (var i = 0; i < 260; i++) { var x = -230 + hash(i) * 460, y = 20 + hash(i + 50) * 290, c = 90 + Math.floor(hash(i + 7) * 120); sp += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1.5 + hash(i + 3) * 3) + '" fill="rgb(' + c + ',' + c + ',' + c + ')" opacity=".7"/>'; }
  g += sp;
  g += '<path d="' + arcD(0, -40, 150, 40, 140) + '" stroke="#c9c9c9" stroke-width="10" fill="none" opacity=".8"/>';
  g += '<ellipse cx="0" cy="196" rx="190" ry="92" fill="#070707"/>';
  var wv = Math.sin(t * 2.4) * 8 * (o.wave || 0);
  g += '<ellipse cx="-50" cy="208" rx="82" ry="44" fill="#808080" transform="rotate(-6 -50 208)"/>';
  g += '<path d="M-110 236 q40 40 -6 52" stroke="#8a8a8a" stroke-width="18" fill="none" stroke-linecap="round"/>';
  g += '<path d="M10 226 q24 24 ' + f(46 + wv) + ' ' + f(6 - wv) + '" stroke="#909090" stroke-width="13" fill="none" stroke-linecap="round"/>';
  g += '<circle cx="76" cy="186" r="52" fill="#8c8c8c"/><circle cx="76" cy="186" r="48" fill="none" stroke="#f4f4f4" stroke-width="6"/>';
  for (var j = 0; j < 8; j++) { var q = along([[-122, 196], [-90, 172], [-30, 166], [24, 176]], j / 7); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4.5" fill="#f0f0f0"/>'; }
  var hb = 0.6 + 0.4 * Math.max(0, Math.sin(t * 15));
  g += '<circle cx="2" cy="206" r="' + f(9 + 3 * hb) + '" fill="#1a1a1a" stroke="#dcdcdc" stroke-width="' + f(1.5 + 2 * hb * (o.beat || 0)) + '"/>';
  var id = "fan" + (++CLIPN), out = '<clipPath id="' + id + '"><path d="' + FAN + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '</g>';
  if (o.build != null) {
    var a = 50 + 80 * clamp(o.build), id2 = "fb" + (++CLIPN);
    out = '<path d="' + FAN + '" fill="#111"/><clipPath id="' + id2 + '"><path d="M0 0 L' + f(Math.cos(deg(50)) * 400) + ' ' + f(Math.sin(deg(50)) * 400) + ' A400 400 0 0 1 ' + f(Math.cos(deg(a)) * 400) + ' ' + f(Math.sin(deg(a)) * 400) + ' Z"/></clipPath><g clip-path="url(#' + id2 + ')">' + out + '</g>';
    out += '<path d="M' + f(Math.cos(deg(a)) * 26) + ' ' + f(Math.sin(deg(a)) * 26) + ' L' + f(Math.cos(deg(a)) * 300) + ' ' + f(Math.sin(deg(a)) * 300) + '" stroke="#9fe0ff" stroke-width="4" opacity=".9"/>';
  }
  return out + '<path d="' + FAN + '" fill="none" stroke="#9aa" stroke-width="1.6" opacity=".6"/>';
}
// ══ شاشة السونار الكبيرة في نص الكادر ══
function bigScreen(t, o) {
  o = o || {}; var g = paper();
  g += R(36, 238, 568, 452, INK, 0, 22) + R(30, 230, 568, 452, SCR, 3, 22) + R(52, 252, 524, 408, "#111316", 2, 10);
  g += G(314, 280, 1.12, usImg(t, o));
  g += T("12 cm", 540, 290, 15, "#8fd", 700) + T("B-MODE", 110, 290, 15, "#8fd", 700);
  for (var i = 0; i < 6; i++) g += line(560, 320 + i * 55, 570, 320 + i * 55, "#8fd", 2);
  g += R(80, 700, 480, 110, "#d9d4c8", 3, 18) + '<rect x="80" y="700" width="480" height="110" rx="18" fill="url(#hatch)"/>';
  for (var k = 0; k < 7; k++) g += R(110 + k * 44, 724, 32, 22, "#f4efe0", 1.8, 4);
  g += circle(470, 756, 30, "#6b6560", false, 2.4) + circle(470, 756, 18, "#9aa0a6", false, 1.6);
  return g;
}
// يحوّل نقطة من صورة السونار لمكانها في الشاشة الكبيرة
function scr(x, y) { return [314 + x * 1.12, 280 + y * 1.12]; }

// ══ أوضة الكشف: الست رقم ٣ نايمة على السرير، وفكري الدكتور واقف ورا السرير، والشاشة على الحيطة ══
var BELLY = [292, 592];
function lady(t, o) {
  o = o || {}; var g = "";
  g += E(96, 694, 62, 18, "#f4efe0", 2.4);
  // الطرحة والراس
  g += shape("M70 690 C52 650 70 612 106 610 C140 610 150 640 146 664 C160 676 168 690 172 700 L70 700 Z", HIJ, true, 2.4);
  g += shape("M108 616 C132 612 150 630 148 652 C146 668 132 676 116 672 C104 668 98 650 100 634 Z", SKINB, false, 2);
  g += '<path d="M110 616 C100 634 102 660 118 674" stroke="' + HIJD + '" stroke-width="4" fill="none"/>';
  g += '<path d="M146 640 l8 4 l-7 4" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linejoin="round"/>';
  g += (o.smile ? '<path d="M128 630 q6 -5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<path d="M128 628 q6 4 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  g += o.smile ? '<path d="M134 660 q8 2 10 -6" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : line(136, 660, 144, 656, INK, 2.2);
  g += circle(112, 660, 3, "#d9b04a", false, 1);
  // الجسم: كارديجان، بلوزة، البطن، الجينز
  g += shape("M150 700 L150 662 C172 646 210 642 240 646 L248 700 Z", CARD3, true, 2.4);
  g += shape("M226 700 L228 648 C236 640 246 636 252 638 L256 700 Z", TOP3, false, 2);
  g += shape("M246 700 L246 640 C258 606 296 584 326 600 C350 614 360 660 360 700 Z", SKINB, false, 2.4);
  g += '<path d="M300 650 q4 4 0 8" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += shape("M352 700 L350 652 C380 644 412 630 434 644 C452 654 468 664 476 668 L476 700 Z", JEAN, true, 2.4);
  g += '<path d="M360 684 C400 676 430 666 470 684" stroke="' + JEAND + '" stroke-width="2" fill="none"/>';
  g += shape("M472 700 L470 652 C470 640 490 640 492 652 L494 700 Z", SHOE3, false, 2.2);
  // الدراع
  g += tube([[180, 664], [214, 690], [238, 664]], 15, CARD3D) + circle(242, 660, 9, SKINB, false, 1.8);
  if (o.gel) g += op(o.gel, shape("M262 612 C280 592 310 588 326 604 C312 600 286 604 262 612 Z", GEL, false, 1.8));
  return g;
}
function ikArm(X, Y, s, P, tx, ty, flp) {
  var J = joints(P), lx = (tx - X) / s * (flp ? -1 : 1), ly = (ty - Y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5);
  var a = Math.atan2(dy, dx) * 180 / Math.PI, c = Math.acos(clamp((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d))) * 180 / Math.PI, ua = a + c, El = add(J.S, ua, LEN.ua);
  return { ua: ua, fa: Math.atan2(ly - El[1], lx - El[0]) * 180 / Math.PI };
}
function monitorW(t, o) {
  o = o || {}; var g = R(616, 300, 40, 24, "#9aa0a6", 2) + line(560, 330, 630, 312, "#6b6560", 8) + R(422, 284, 200, 160, SCR, 3, 12) + R(434, 296, 176, 136, "#111316", 1.6, 6);
  g += G(522, 300, 0.43, usImg(t, o));
  return g;
}
function examRoom(t, o) {
  o = o || {}; var g = '<rect x="-600" y="-600" width="1840" height="' + (FYR + 600) + '" fill="#e9eef0"/><rect x="-600" y="-600" width="1840" height="' + (FYR + 600) + '" fill="url(#grid)" opacity=".6"/>';
  g += '<rect x="-600" y="' + FYR + '" width="1840" height="900" fill="#cfd8d6"/>' + line(-600, FYR, 1240, FYR, INK, 3) + R(-600, FYR - 22, 1840, 22, "#dfe6e4", 2);
  // ستارة وحاجات على الحيطة
  g += shape("M-40 120 C-30 300 -50 500 -36 760 L60 760 C46 500 66 300 56 120 Z", "#a9c3cf", true, 2.4) + R(-60, 110, 200, 12, "#8a9aa0", 2, 4);
  g += R(170, 250, 120, 150, "#f8f2e4", 2.6, 6) + T("+", 230, 345, 80, "#c8403a", 900);
  g += monitorW(t, o);
  // الدكتور (فكري) ورا السرير، وشه للشمال، ماسك المسبار على البطن
  var X = 440, Y = 706, S = 2.6, P = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 70, fa2: 110, hd: 18 };
  var pr = o.probeRot == null ? 22 : o.probeRot, sw = Math.sin(t * 1.3) * (o.scan == null ? 1 : o.scan), bx = BELLY[0] + sw * 14, by = BELLY[1] + Math.abs(sw) * 4;
  var hx = bx + Math.sin(deg(pr)) * 40, hy = by - Math.cos(deg(pr)) * 40, a = ikArm(X, Y, S, P, hx, hy, true); P.ua1 = a.ua; P.fa1 = a.fa;
  g += person(X, Y, S, P, { who: "fikri", coat: 1, flip: 1 });
  // السرير
  g += R(30, MT, 480, 34, "#f4efe0", 2.6, 10) + R(40, MT + 34, 460, 26, "#9aa0a6", 2.4, 4) + R(60, MT + 60, 16, FYR - MT - 60, "#7d8590", 2) + R(460, MT + 60, 16, FYR - MT - 60, "#7d8590", 2) + R(40, FYR - 40, 460, 14, "#7d8590", 2, 4);
  g += lady(t, o);
  g += probeS(bx, by, 0.36, pr);
  // إيد الدكتور فوق المسبار
  g += circle(hx, hy, 10, SKINB, false, 1.8);
  return g;
}

// ══ حاجات صغيرة ══
function earS(x, y, s) { return G(x, y, s, shape("M6 -46 C42 -50 56 -14 38 10 C26 26 28 42 8 48 C-8 52 -14 38 -6 30 C2 22 -4 10 -12 4 C-30 -10 -26 -44 6 -46 Z", SKINB, false, 2.6) + '<path d="M10 -30 C30 -30 34 -10 22 4 C14 12 14 22 8 28" stroke="' + SKINS + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); }
function stopwatch(x, y, r, t, k) { k = pop(k); if (k <= 0) return ""; var a = t * 6; return G(x, y, k, R(-10, -r - 22, 20, 14, GREY, 2, 3) + circle(0, 0, r, "#f8f2e4", false, 3) + line(0, 0, Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, ORANGE, 4) + circle(0, 0, 5, INK, false, 0)); }
function mountain(t) {
  var g = paper() + shape("M-140 120 L-40 -60 L10 10 L70 -110 L160 120 Z", "#b9b2a4", true, 2.4) + shape("M70 -110 L50 -70 L88 -76 Z", "#f4efe0", false, 1.6);
  g += figure(-110, 90, 0.5, t, ORANGE) + fronts(-96, 50, t, { n: 3, sp: 0.8, R: 110, a0: -30, a1: 20, col: BLUE, w: 3 }) + fronts(40, 30, t + 0.6, { n: 3, sp: 0.8, R: 110, a0: 160, a1: 210, col: ORANGE, w: 3 });
  return g;
}
function xrayMachine(x, y, s, t) { var g = R(-20, -260, 40, 220, "#9aa0a6", 2.4) + R(-90, -300, 180, 60, "#e6d8bd", 2.6, 12) + R(-50, -240, 100, 50, "#cfcabd", 2.4, 6); g += op(0.45 + 0.3 * Math.sin(t * 6), shape("M-40 -190 L-110 -20 L110 -20 L40 -190 Z", "#f2c14e", false, 0)); g += R(-120, -40, 240, 40, "#7d8590", 2.4, 6); return G(x, y, s, g); }
function trefoil(x, y, r, k) { k = pop(k); if (k <= 0) return ""; var g = circle(0, 0, r, "#f2c14e", false, 3); for (var i = 0; i < 3; i++) { var a = -90 + i * 120; g += '<path d="M0 0 L' + f(Math.cos(deg(a - 30)) * r * 0.85) + ' ' + f(Math.sin(deg(a - 30)) * r * 0.85) + ' A' + f(r * 0.85) + ' ' + f(r * 0.85) + ' 0 0 1 ' + f(Math.cos(deg(a + 30)) * r * 0.85) + ' ' + f(Math.sin(deg(a + 30)) * r * 0.85) + ' Z" fill="' + INK + '"/>'; } return G(x, y, k, g + circle(0, 0, r * 0.2, "#f2c14e", false, 2)); }
function sepia(k) { return op(k, '<rect x="-600" y="-600" width="1840" height="2200" fill="#c9a66b" style="mix-blend-mode:multiply" opacity=".45"/>'); }
function oldMachine(x, y, s, t) {
  var g = R(-120, -230, 240, 230, "#8a7a62", 3, 10) + '<rect x="-120" y="-230" width="240" height="230" rx="10" fill="url(#hatch)"/>' + circle(-30, -140, 62, "#1d2a22", false, 3) + circle(-30, -140, 52, "#24402f", false, 1.6);
  var tr = "M-78 -130"; for (var i = 0; i <= 24; i++) { var xx = -78 + i * 4, yy = -130 - (i === 6 ? 40 : i === 7 ? -10 : i === 17 ? 28 : i === 18 ? -6 : Math.sin(t * 20 + i) * 2); tr += " L" + xx + " " + f(yy); } g += '<path d="' + tr + '" stroke="#8ff0a0" stroke-width="2.6" fill="none"/>';
  for (var k = 0; k < 3; k++) g += circle(70, -190 + k * 50, 14, "#d9cbb0", false, 2) + line(70, -190 + k * 50, 70 + Math.cos(t + k) * 10, -190 + k * 50 + Math.sin(t + k) * 10, INK, 2);
  g += R(-100, -40, 200, 40, "#6b5a45", 2.4, 4);
  return G(x, y, s, g);
}

// ══════════════ المشاهد ══════════════
// 0: الست على سرير الكشف، فكري بيحرك المسبار، وعلى الشاشة البيبي
shot(0, camMove([300, 580, 1.0], [360, 520, 1.1]), function (u, d, t) {
  var s = examRoom(t, { wave: 1 });
  s += op(ease((u - 2.4) / 0.4), ring(522, 380, 70, t, ease((u - 2.4) / 0.8)));
  return s;
});
// 1: صوت ← ؟ ← صورة
shot(1, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper();
  s += card(40, 380, 220, 260) + G(150, 510, 1, R(-50, -36, 40, 72, GREY, 2.4, 6) + shape("M-10 -36 L40 -76 L40 76 L-10 36 Z", "#cdc9bb", true, 2.4) + fronts(46, 0, t, { n: 3, sp: 0.9, R: 60, a0: -40, a1: 40, col: BLUE, w: 4 }));
  s += T("صوت", 150, 610, 32, BLUE, 900);
  s += card(380, 380, 220, 260, SCR) + G(490, 410, 0.62, usImg(t, { wave: 1 })) + T("صورة", 490, 610, 32, "#f8f2e4", 900);
  s += arrow(270, 510, 370, 510, ORANGE, 6, ease((u - 0.3) / 0.6));
  s += qMark(320, 330, (u - 0.6) / 0.5, t, 0.9);
  return s;
});
// 2: زوم على المسبار في إيد الدكتور
shot(2, camMove([320, 560, 1.0], [300, 560, 1.9]), function (u, d, t) {
  var s = examRoom(t, { wave: 1, scan: 0.4 });
  s += label(300, 548, 360, 430, "المسبار", OLIVE, ease((u - 1.6) / 0.6), 22);
  return s;
});
// 3: المسبار من جوه: البلورات والكهربا
shot(3, camMove([320, 600, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var z = u > 1.8, s = paper() + probeCut(320, 860, 1.25, t, { zap: z, vib: ease((u - 2.0) / 0.5) });
  s += label(260, 770, 120, 900, "بلورات", OLIVE, ease((u - 0.8) / 0.6), 26);
  s += label(300, 520, 520, 470, "كهربا", ORANGE, ease((u - 1.8) / 0.6), 26);
  return s;
});
// 4: الرعشة بتطلع موجات صوت
shot(4, camMove([320, 640, 1.08], [320, 560, 0.95]), function (u, d, t) {
  var s = paper() + probeCut(320, 600, 1.0, t, { zap: 1, vib: 1, wave: ease((u - 0.3) / 0.6) });
  s += nb("٢–٥ مليون ذبذبة / ثانية", 320, 900, (u - 1.4) / 0.4, 22);
  return s;
});
// 5: ودنك بتسمع لحد ٢٠ ألف بس
shot(5, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  s += R(40, 600, 560, 60, "#f8f2e4", 3, 30) + R(40, 600, 200, 60, OLIVE, 3, 30) + R(380, 600, 220, 60, ORANGE, 3, 30) + '<rect x="380" y="600" width="220" height="60" rx="30" fill="url(#hatch)"/>';
  s += T("صوتنا", 140, 642, 28, "#fff", 900) + T("السونار", 490, 642, 28, "#fff", 900);
  s += T("٢٠ ألف", 240, 710, 24, INK, 900) + line(240, 590, 240, 672, INK, 3) + T("٢–٥ مليون", 490, 710, 24, INK, 900);
  s += earS(140, 470, 1.6) + check(220, 400, (u - 0.6) / 0.4);
  s += op(ease((u - 1.8) / 0.4), earS(490, 470, 1.6) + fronts(380, 480, t, { n: 4, sp: 1.2, R: 70, a0: -30, a1: 30, col: ORANGE, w: 4 })) + crossMark(490, 470, 1.4, (u - 2.6) / 0.4);
  return s;
});
// 6: الهوا بيرجّع الصوت
shot(6, camMove([320, 520, 1.0], [320, 420, 1.3]), function (u, d, t) {
  var s = sec(t, { lift: 18, air: 1 });
  s += label(300, 316, 200, 420, "هوا", BLUE, ease((u - 1.8) / 0.6), 26);
  var inner = R(-160, -160, 320, 120, PSHELL, 2) + R(-160, -60, 320, 26, "#8fa9b8", 2) + R(-160, 40, 320, 200, "#e8b496", 2.4) + '<rect x="-160" y="40" width="320" height="200" fill="url(#hatch)"/>';
  for (var b = 0; b < 9; b++) inner += circle(-130 + b * 32, -4 + (b % 2) * 14, 9 + (b % 3) * 2, "#ffffff", false, 1.6);
  inner += waveRay(-80, -30, 0, 38, t, BLUE, 6, 18, 1, 4) + waveRay(0, 38, 80, -30, t, ORANGE, 6, 18, ease((u - 2.4) / 0.5), 4);
  s += inset(430, 200, 105, G(0, 0, 0.75, inner), (u - 1.2) / 0.4) + crossMark(430, 240, 0.7, (u - 3.4) / 0.4);
  return s;
});
// 7: الجيل بيطرد الهوا والصوت يدخل
shot(7, camMove([320, 420, 1.5], [320, 560, 1.0]), function (u, d, t) {
  var g = ease(u / 1.2), s = sec(t, { lift: 18 * (1 - g), air: 1 - g, gel: 1 });
  s += label(370, 320, 520, 230, "جيل", BLUE, ease((u - 0.3) / 0.6), 26);
  s += clipD(SKIN_D, fronts(SKX, SKY, t, { n: 5, sp: 0.8, R: 640, a0: 62, a1: 118, col: BLUE, w: 4, k: ease((u - 1.4) / 0.6) }));
  return s;
});
// 8: الصوت بيمشي بسرعة ١٥٤٠ متر في الثانية
shot(8, camMove([320, 560, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), p = (u * 0.55) % 1;
  s += clipD(SKIN_D, front1(SKX, SKY, 10 + p * 640, 62, 118, BLUE, 7, 1 - p * 0.5) + front1(SKX, SKY, p * 640 - 30, 64, 116, BLUE, 3, 0.5));
  s += nb("١٥٤٠ متر / ثانية", 320, 220, (u - 1.6) / 0.4, 24);
  return s;
});
// 9: الصوت يخبط في البيبي ويرجع صدى، زي الجبل
shot(9, camMove([320, 600, 1.03], [360, 560, 1.08]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), p = clamp(u / 1.3), r = p * 330;
  s += clipD(SKIN_D, front1(SKX, SKY, 10 + r, 62, 118, BLUE, 6, 1 - p * 0.3));
  if (u > 1.3) s += clipD(SKIN_D, fronts(HEAD[0], HEAD[1] - HEAD[2], t, { n: 4, sp: 0.9, R: 300, a0: 215, a1: 290, col: ORANGE, w: 5 }));
  s += label(470, 652, 480, 540, "صدى", ORANGE, ease((u - 1.6) / 0.6), 26);
  s += inset(170, 230, 110, G(0, 0, 0.7, mountain(t)), (u - 2.6) / 0.4);
  return s;
});
// 10: المسبار ساكت ومستني
shot(10, camMove([320, 500, 1.2], [320, 440, 1.4]), function (u, d, t) {
  var s = sec(t, { gel: 1 });
  s += clipD(SKIN_D, fronts(HEAD[0], HEAD[1] - HEAD[2], t, { n: 4, sp: 0.6, R: 300, a0: 215, a1: 290, col: ORANGE, w: 5 }));
  s += earS(410, 220, 0.9) + op(0.5 + 0.5 * Math.sin(t * 5), fronts(400, 220, t, { n: 2, sp: 1, R: 30, a0: 150, a1: 210, col: ORANGE, w: 3 }));
  var bx = 120, bw = 400, by = 540, sc = (u * 0.5) % 1;
  s += card(90, 490, 460, 150);
  s += R(bx, by, bw, 44, "#f8f2e4", 2.6, 22) + R(bx, by, 16, 44, ORANGE, 2.4, 8) + R(bx + 16, by, bw - 16, 44, BLUE, 2.4, 22) + '<rect x="' + (bx + 16) + '" y="' + by + '" width="' + (bw - 16) + '" height="44" rx="22" fill="url(#hatch)"/>';
  s += line(bx + sc * bw, by - 10, bx + sc * bw, by + 54, INK, 4);
  s += T("بيبعت", bx + 10, by - 18, 20, ORANGE, 900) + T("بيسمع… تقريبًا كل الوقت", bx + bw / 2 + 20, by + 82, 22, BLUE, 900);
  return s;
});
// 11: الوقت ← العمق
shot(11, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), top = HEAD[1] - HEAD[2];
  s += clipD(SKIN_D, fronts(HEAD[0], top, t, { n: 3, sp: 0.6, R: 300, a0: 215, a1: 290, col: ORANGE, w: 4 }));
  var k = ease((u - 0.6) / 0.8);
  s += op(k, R(84, SKY, 26, top - SKY, "#f8f2e4", 2.4, 4)); for (var i = 0; i <= 8; i++) s += op(k, line(84, SKY + i * (top - SKY) / 8, 98, SKY + i * (top - SKY) / 8, INK, 2));
  s += op(k, line(110, top, HEAD[0], top, ORANGE, 3, ' stroke-dasharray="8 7"'));
  s += stopwatch(530, 220, 52, t, (u - 0.2) / 0.4);
  s += nb("عمق", 150, top + 50, (u - 2.2) / 0.4, 22);
  return s;
});
// 12: قوة الصدى ← اللون
shot(12, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + '<defs><linearGradient id="gBW" x1="0" x2="1"><stop offset="0" stop-color="#050505"/><stop offset=".5" stop-color="#808080"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>';
  s += R(60, 560, 520, 80, "url(#gBW)", 3, 14);
  var W = [[110, 2, "ضعيف"], [320, 7, "متوسط"], [530, 14, "قوي"]];
  W.forEach(function (w, i) { var k = ease((u - 0.2 - i * 0.3) / 0.4); s += op(k, waveRay(w[0], 300, w[0], 540, t, ORANGE, 6, 20, k, w[1]) + T(w[2], w[0], 280, 28, INK, 900)); });
  s += T("أسود", 110, 690, 26, INK, 900) + T("رمادي", 320, 690, 26, INK, 900) + T("أبيض", 530, 690, 26, INK, 900);
  return s;
});
// 13–15: الشاشة الكبيرة: المية سودا، اللحم رمادي، العضم أبيض
shot(13, camMove([320, 500, 1.0], [300, 520, 1.15]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(-150, 220);
  s += ring(a[0], a[1], 40, t, ease((u - 0.6) / 0.7)) + label(a[0], a[1] - 40, 170, 190, "مية = سودا", INK, ease((u - 1.2) / 0.6), 26);
  return s;
});
shot(14, camMove([300, 520, 1.15], [290, 520, 1.25]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(-50, 208);
  s += ring(a[0], a[1], 70, t, ease((u - 0.4) / 0.7)) + label(a[0], a[1] - 40, 330, 190, "لحم = رمادي", INK, ease((u - 1.0) / 0.6), 26);
  return s;
});
shot(15, camMove([290, 520, 1.25], [340, 500, 1.3]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(76, 186);
  s += op(0.5 + 0.5 * Math.sin(t * 5), '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="80" fill="url(#glowW)"/>');
  s += ring(a[0], a[1], 66, t, ease((u - 0.4) / 0.7)) + label(a[0], a[1] - 66, 300, 190, "عضم = أبيض", INK, ease((u - 1.0) / 0.6), 26);
  return s;
});
// 16: الصورة بتترسم وبتتعاد ٣٠ مرة في الثانية
shot(16, camMove([340, 500, 1.3], [320, 560, 1.0]), function (u, d, t) {
  var s = bigScreen(t, { build: (u * 2.2) % 1 });
  s += nb("+٣٠ صورة / ثانية", 320, 900, (u - 2.4) / 0.4, 24);
  return s;
});
// 17: البيبي بيتحرك لايف والأم بتبتسم
shot(17, camMove([320, 560, 1.0], [380, 500, 1.15]), function (u, d, t) {
  var s = examRoom(t, { wave: 1.6, smile: 1, scan: 0.3 });
  s += G(470, 260, 1, R(-44, -18, 88, 36, "#f8f2e4", 2.4, 18) + op(0.4 + 0.6 * Math.abs(Math.sin(t * 4)), circle(-26, 0, 8, "#d63b2f", false, 1.4)) + T("لايف", 10, 9, 22, INK, 900));
  return s;
});
// 18: الصدى من القلب بيرجع بنغمة مختلفة
shot(18, camMove([320, 560, 1.0], [350, 600, 1.3]), function (u, d, t) {
  var s = sec(t, { gel: 1, heart: 1 });
  s += waveRay(SKX, SKY + 10, HEARTP[0], HEARTP[1] - 14, t, BLUE, 7, 26, ease(u / 1.0), 4);
  s += waveRay(HEARTP[0] + 8, HEARTP[1] - 14, SKX + 110, SKY + 40, t, ORANGE, 7, 12, ease((u - 1.2) / 1.0), 4);
  s += label(HEARTP[0] + 10, HEARTP[1], 470, 860, "قلب", OLIVE, ease((u - 0.8) / 0.6), 22);
  s += tag("نغمة مختلفة", 470, 470, (u - 2.4) / 0.4, ORANGE, 22);
  return s;
});
// 19: الجهاز بيسمّعك نبض البيبي
shot(19, camMove([320, 560, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bigScreen(t, { beat: 1, wave: 0.3 });
  var tr = "M80 860", x0 = (t * 120) % 80;
  s += R(60, 820, 520, 90, "#111316", 3, 10);
  for (var i = 0; i < 60; i++) { var x = 70 + i * 8.6, ph = ((x + x0 * 1) % 80) / 80, y = 880 - (ph < 0.12 ? Math.sin(ph / 0.12 * Math.PI) * 50 : 0); tr += (i ? " L" : "M") + f(x) + " " + f(y); }
  s += '<path d="' + tr + '" stroke="#7ee08a" stroke-width="3" fill="none"/>';
  var hb = 1 + 0.15 * Math.max(0, Math.sin(t * 15));
  s += heart(560, 200, 1.3 * hb, "#d24b45") + nb("١١٠ – ١٦٠ نبضة / دقيقة", 280, 200, (u - 2.0) / 0.4, 22);
  return s;
});
// 20: صوت بس… من غير إشعاع
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  s += card(30, 300, 270, 420) + probeS(165, 640, 0.75, 0) + clipD("M30 640 H300 V720 H30 Z", fronts(165, 640, t, { n: 4, sp: 0.9, R: 150, col: BLUE, w: 4 })) + T("صوت", 165, 360, 34, BLUE, 900) + check(165, 790, (u - 0.8) / 0.4);
  s += card(340, 300, 270, 420) + xrayMachine(475, 690, 0.95, t) + T("أشعة إكس", 475, 360, 30, INK, 900) + trefoil(475, 520, 34, (u - 1.6) / 0.4) + crossMark(475, 790, 1.2, (u - 2.4) / 0.4);
  return s;
});
// 21: سنة ١٩٥٦، إيان دونالد في اسكتلندا
shot(21, camMove([320, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#ece0c4"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += '<rect x="-600" y="' + FYR + '" width="1840" height="900" fill="#cdbb98"/>' + line(-600, FYR, 1240, FYR, INK, 3);
  s += R(60, 230, 180, 220, "#cfe0e6", 3, 4) + line(150, 230, 150, 450, INK, 3) + line(60, 340, 240, 340, INK, 3);
  s += oldMachine(440, FYR - 120, 1.15, t) + R(330, FYR - 120, 220, 120, "#7a6a52", 2.6, 4);
  s += person(240, 706, 2.6, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -20, ua2: 84, fa2: 92, hd: 0 }, { who: "fikri", coat: 1 });
  s += sepia(1);
  s += tag("١٩٥٦", 470, 300, (u - 1.0) / 0.4, ORANGE, 40) + tag("اسكتلندا", 470, 400, (u - 1.8) / 0.4, INK, 26);
  return s;
});
// 22: الجهاز كان بيكشف الشروخ في حديد المراجل والمراكب
shot(22, camMove([320, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#ece0c4"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += R(-600, 470, 1840, 120, "#9cbccb", 0) + wind(t, -100, 480, 840, 90, 5, "#6f93a6") + line(-600, 470, 1240, 470, INK, 2.4);
  s += shape("M40 330 L630 330 L590 480 L110 480 Z", "#6b7a86", true, 3) + R(140, 250, 220, 80, "#e6d8bd", 2.6, 4) + R(400, 210, 50, 120, "#c8403a", 2.6) + R(400, 230, 50, 16, INK, 0);
  for (var w = 0; w < 6; w++) s += circle(170 + w * 32, 290, 9, "#cfe3ee", false, 1.8);
  s += op(0.45 + 0.3 * Math.sin(t * 2), circle(430 + Math.sin(t) * 6, 170, 26, "#cdc9bb", false, 0) + circle(456, 132, 20, "#cdc9bb", false, 0));
  s += circle(300, 420, 30, "none", false, 3) + '<path d="M270 432 L60 620 M330 432 L580 620" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 7"/>';
  s += T("مركب", 110, 230, 30, INK, 900) + T("حديد", 100, 860, 28, INK, 900);
  s += R(40, 620, 560, 200, "#9aa0a6", 3) + '<rect x="40" y="620" width="560" height="200" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) s += circle(70 + i * 62, 640, 7, "#7d8590", false, 1.6);
  s += '<path d="M380 700 L400 730 L388 750 L412 790" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linejoin="round"/>';
  s += probeS(330, 618, 0.5, 0) + clipD("M40 620 H600 V820 H40 Z", fronts(330, 620, t, { n: 4, sp: 0.8, R: 160, col: BLUE, w: 4 }) + fronts(392, 712, t + 0.3, { n: 3, sp: 0.8, R: 90, a0: 200, a1: 280, col: ORANGE, w: 4, k: ease((u - 1.4) / 0.5) }));
  s += label(398, 740, 520, 900, "شرخ", ORANGE, ease((u - 2.2) / 0.6), 26);
  s += sepia(0.6);
  return s;
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
