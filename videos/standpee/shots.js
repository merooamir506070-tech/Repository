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
// ══ رسومات فيديو «أوعى تتبول وإنت واقف» ══ من غير أي منظر مكشوف: الراجل لابس دايمًا، والخيط بييجي من بره الكادر
function cue(i, word) { var l = LN[i], w = l.text.split(" "); for (var k = 0; k < w.length; k++) if (w[k].indexOf(word) === 0) return l.w[k] - l.start; throw new Error("cue " + i + " " + word); }
function nk(u, i, w, d) { return (u - cue(i, w) + 0.1) / (d || 0.35); }
FY = 930; var MS = 2.6;
var WALLC = "#e9e1cc", TILEC = "#dfe8e6", FLOORT = "#d9cdb3", CERA = "#f7f6f1", CERAD = "#d3d3cb", WATER = "#8fc3dc", WATERL = "#d3eaf3", PEE = "#e9c83f", PEED = "#a88a1c", OKG = "#6b8f3c", BODYC = "#f2d6c2", BLADW = "#e8a9a0", PROST = "#c98a5a", MUSC = "#c4532c", MUSCR = "#e3a48f", BONEC = "#f1e9d4", NIGHT = "#1d2a48";
// اسم جزء: نقطة وخط، والكلام متوسّط عند (lx, ly)
function lb(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var z = sz * 1.45, up = ly < py; return line(px, py, lerp(px, lx, k), lerp(py, ly + (up ? 10 : -z * 0.85), k), INK, 2) + circle(px, py, 5, col, false, 1.4) + op((k - 0.5) * 2, '<g stroke="#f8f2e4" stroke-width="7" stroke-linejoin="round" paint-order="stroke">' + T(text, lx, ly, z, col, 800) + '</g>'); }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function nightVeil(k) { return op(k, '<rect x="-600" y="-600" width="1840" height="2300" fill="' + NIGHT + '" opacity=".42"/>'); }

// ── الراجل من الجنب ──
function legIK(P, A, A2) {
  var o = {}; for (var k in P) o[k] = P[k];
  function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, al = Math.acos(clamp((LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d))) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; }
  var a = one(A), b = one(A2 || [A[0] - 4, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o;
}
var HIPW = FY - 130, HIPS = FY - 250;
var PSIT = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 16 - HIPW) / MS]);
var PPEE = { tr: -90, th1: 90, sh1: 90, th2: 84, sh2: 92, ua1: 92, fa1: 62, ua2: 84, fa2: 58, hd: 16 };
function man(x, y, P, o) { o = o || {}; o.who = o.who || "zizo"; return person(x, y, o.s || MS, P, o); }

// ── الراجل من ضهره (y = الأرض) ──
function manBack(x, y, s, t) {
  var g = "", b = Math.sin(t * 2) * 1.5;
  [[-1], [1]].forEach(function (q) { var m = q[0];
    g += shape("M" + 4 * m + " -210 L" + 50 * m + " -214 C" + 54 * m + " -140 " + 46 * m + " -60 " + 44 * m + " -14 L" + 14 * m + " -14 C" + 12 * m + " -80 " + 8 * m + " -140 " + 4 * m + " -186 Z", PANTS, true, 2.6);
    g += shape("M" + 10 * m + " -16 C" + 8 * m + " 2 " + 14 * m + " 8 " + 30 * m + " 8 C" + 48 * m + " 8 " + 50 * m + " 0 " + 46 * m + " -16 Z", "#2b2a2a", false, 2.2); });
  g += P_("M0 -186 L0 -214", INK, 2) + P_("M-34 -196 h20 v14 h-20 Z M14 -196 h20 v14 h-20 Z", "#2c3644", 1.6);
  var u = "";
  [[-1], [1]].forEach(function (q) { var m = q[0], d = "M" + 56 * m + " -372 C" + 82 * m + " -330 " + 84 * m + " -290 " + 74 * m + " -262 C" + 66 * m + " -244 " + 52 * m + " -236 " + 40 * m + " -232"; u += P_(d, INK, 31) + P_(d, "#44698c", 26); });
  u += shape("M-52 -212 C-54 -270 -62 -320 -64 -368 C-60 -392 -34 -398 -14 -402 L14 -402 C34 -398 60 -392 64 -368 C62 -320 54 -270 52 -212 Z", SHIRT, true, 2.6) + R(-52, -222, 104, 13, "#3a2a20", 2, 2) + P_("M-30 -366 C-12 -356 12 -356 30 -366 M0 -350 V-236", "#35546f", 2);
  u += R(-13, -422, 26, 26, SKINB, 2, 4) + P_("M-20 -400 Q0 -390 20 -400", "#35546f", 7) + circle(-37, -452, 8, SKINB, false, 2) + circle(37, -452, 8, SKINB, false, 2);
  u += shape("M-34 -436 C-42 -478 -28 -504 0 -504 C28 -504 42 -478 34 -436 C24 -418 -24 -418 -34 -436 Z", HAIRC, true, 2.4) + P_("M-14 -492 Q-22 -470 -18 -446 M6 -494 Q10 -470 6 -440 M22 -484 Q26 -466 22 -446", "#57493d", 2);
  return G(x, y, s, g + G(0, b, 1, u));
}
// ── القاعدة من قدام (y = الأرض) ──
function toiletF(x, y, s) {
  return G(x, y, s, R(-74, -330, 148, 140, CERA, 2.6, 10) + R(-82, -344, 164, 18, CERA, 2.4, 6) + R(-14, -354, 28, 11, "#b9bcc0", 2, 4) + shape("M-66 -130 C-70 -230 -40 -252 0 -252 C40 -252 70 -230 66 -130 Z", "#fbfaf5", true, 2.4) + shape("M-46 0 L46 0 C44 -40 66 -70 72 -118 L-72 -118 C-66 -70 -44 -40 -46 0 Z", CERA, false, 2.6) + E(0, -122, 76, 26, "#f1efe7", 2.6) + E(0, -122, 52, 15, "#c9ccc6", 2) + E(0, -118, 40, 9, WATER, 0));
}

// ── الحمام من الجنب ──  o: win (شباك)، night (0..1)، towel
function bath(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0), n = o.night || 0;
  for (var y = FY - 468; y < FY; y += 52) for (var x = -600; x < 1240; x += 52) s += R(x, y, 52, 52, ((x / 52 | 0) + ((y - FY) / 52 | 0)) % 5 ? TILEC : "#cfdedb", 0.8);
  s += R(-600, FY - 482, 1840, 16, "#7fa39c", 2);
  if (o.win !== 0) { s += R(400, 210, 160, 150, n ? "#24345a" : "#cfe3ea", 2.8, 4); if (n) s += circle(452, 262, 22, "#f4e9b8", false, 0) + circle(462, 256, 19, "#24345a", false, 0) + [[520, 240], [536, 300], [430, 330], [500, 330]].map(function (q, i) { return op(0.5 + 0.5 * Math.sin(t * 3 + i * 2), circle(q[0], q[1], 3, "#fff", false, 0)); }).join(""); else s += op(0.8, E(450 + 14 * Math.sin(t * 0.6), 270, 34, 14, "#fff", 0)); s += line(480, 210, 480, 360, INK, 2.4) + line(400, 285, 560, 285, INK, 2.4) + R(390, 360, 180, 14, CERAD, 2.2, 3); }
  s += R(-600, FY, 1840, 800, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  for (var i = -10; i < 26; i++) s += line(i * 80, FY, i * 80 - 60, FY + 200, INK, 1, ' opacity=".22"');
  return s;
}
function toiletW(x, y) {   // من الجنب، وشها لليمين
  var s = R(x - 126, y - 300, 72, 160, CERA, 2.6, 8) + R(x - 134, y - 314, 88, 18, CERA, 2.4, 6) + R(x - 108, y - 324, 28, 11, "#b9bcc0", 2, 3);
  s += shape("M" + f(x - 60) + " " + f(y) + " L" + f(x + 34) + " " + f(y) + " C" + f(x + 36) + " " + f(y - 40) + " " + f(x + 80) + " " + f(y - 60) + " " + f(x + 84) + " " + f(y - 104) + " L" + f(x - 72) + " " + f(y - 104) + " C" + f(x - 70) + " " + f(y - 70) + " " + f(x - 52) + " " + f(y - 40) + " " + f(x - 60) + " " + f(y) + " Z", CERA, false, 2.6);
  s += P_("M" + f(x - 40) + " " + f(y - 20) + " C" + f(x - 30) + " " + f(y - 60) + " " + f(x + 40) + " " + f(y - 70) + " " + f(x + 60) + " " + f(y - 94), CERAD, 3);
  return s + R(x - 78, y - 118, 170, 14, "#fbfaf5", 2.4, 7) + R(x - 84, y - 126, 22, 10, "#b9bcc0", 1.6, 3);
}
function lidUp(x, y) { return G(x - 66, y - 118, 1, R(-10, -128, 14, 130, "#fbfaf5", 2.4, 6), -7); }

// ── قطاع القاعدة من الجنب (محلي: الأرض y=0، الحرف y=-220) ──
var RIMY = -220, WY = -128;
function toiletSec(x, y, s, t, o) {
  o = o || {}; var g = "", CAV = "M-78 -214 C-74 -160 -58 -112 -30 -84 C-6 -62 40 -62 66 -90 C100 -124 144 -166 152 -214 Z";
  g += shape("M-164 0 L74 0 C78 -60 168 -110 178 -220 L-164 -220 Z", "#fbfaf4", false, 3) + '<path d="M-164 0 L74 0 C78 -60 168 -110 178 -220 L-164 -220 Z" fill="url(#hatch)"/>';
  var TR = [[4, -74], [-34, -48], [-74, -62], [-92, -112], [-116, -118], [-130, -70], [-132, 10]];
  g += tube(TR, 26, "#e8ecea") + P_(smooth(TR.slice(0, 4)), WATER, 22);
  g += shape(CAV, "#e6ebe8", false, 2.6);
  var wv = "M-90 " + WY + " " + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return "Q" + f(-70 + i * 40) + " " + f(WY + (i % 2 ? 4 : -4) * Math.sin(t * 6 + (o.calm ? 0 : i))) + " " + f(-50 + i * 40) + " " + WY; }).join(" ") + " L200 0 L-90 0 Z";
  g += clipD(CAV, '<path d="' + wv + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6"/>' + P_("M-30 -104 h40 M30 -96 h30", "#fff", 2.4, ' opacity=".7"'));
  g += shape(CAV, "none", false, 2.6) + R(-90, -236, 34, 18, "#fff", 2.6, 8) + R(146, -236, 40, 18, "#fff", 2.6, 8) + R(-104, -372, 20, 146, "#fff", 2.6, 8);
  return G(x, y, s, g);
}
// خيط: P نقط المسار، cut = لحد فين متماسك (0..1)، بعده نقط ماشية
function stream(P, t, cut, k, r) {
  k = k == null ? 1 : k; r = r || 8; var A = [], i, n = 26, s = ""; for (i = 0; i <= n; i++) A.push(along(P, Math.min(cut, k) * i / n)); 
  var w = r * 1.5; s += P_(poly(A), INK, w + 3.4) + P_(poly(A), PEE, w) + P_(poly(A), "#fff3b0", w * 0.3, ' stroke-dasharray="22 34" stroke-dashoffset="' + f(-t * 260) + '"');
  if (k > cut) for (i = 0; i < 9; i++) { var p = cut + ((t * 1.5 + i / 9) % 1) * (1 - cut); if (p > k) continue; var q = along(P, p), j = (hash(i * 3) - 0.5) * 26 * (p - cut); s += E(q[0] + j, q[1], r * (0.72 + 0.35 * hash(i)), r * (0.85 + 0.4 * hash(i)), PEE, 1.8); }
  return s;
}
// رش: نقط بتتنطط من نقطة الخبطة
function splash(x, y, t, n, k, pw, r, up) {
  if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var p = (t * (0.9 + 0.5 * hash(i)) + hash(i + 40)) % 1, a = -Math.PI / 2 + (hash(i * 7 + 3) - 0.5) * 2.3, v = pw * (0.6 + 0.8 * hash(i * 5)); s += op(k * (p > 0.85 ? (1 - p) / 0.15 : 1), circle(x + Math.cos(a) * v * p, y + Math.sin(a) * v * (up || 1.5) * p + v * 1.7 * p * p, (r || 5) * (0.5 + 0.7 * hash(i * 11)), PEE, false, 1.3)); }
  return s;
}
function dotsAt(L_, k, t, r) { var s = ""; L_.forEach(function (q, i) { var kk = clamp(k * L_.length - i); if (kk > 0) s += circle(q[0], q[1], (r || 5) * (0.6 + 0.6 * hash(i + 9)) * kk * (1 + 0.12 * Math.sin(t * 5 + i)), PEE, false, 1.4); }); return s; }
function vRuler(x, y1, y2, col, k) { k = clamp(k); if (k <= 0) return ""; var ye = lerp(y1, y2, k), s = line(x, y1, x, ye, col, 7) + line(x - 18, y1, x + 18, y1, col, 6) + line(x - 18, ye, x + 18, ye, col, 6); return s; }
function warn(x, y, s, t) { return G(x, y, s * (1 + 0.05 * Math.sin(t * 6)), '<path d="M0 -62 L62 46 L-62 46 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/><path d="M0 -62 L62 46 L-62 46 Z" fill="#f2c14e" stroke="#f2c14e" stroke-width="8" stroke-linejoin="round"/>' + R(-7, -34, 14, 46, INK, 0, 6) + circle(0, 28, 8, INK, false, 0)); }
function magni(x, y, r, inner, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, P_("M" + f(-r * 0.72) + " " + f(r * 0.72) + " L" + f(-r * 1.1) + " " + f(r * 1.45), INK, 26) + P_("M" + f(-r * 0.74) + " " + f(r * 0.74) + " L" + f(-r * 1.1) + " " + f(r * 1.45), "#9a6a3e", 19) + inset(0, 0, r, inner) + circle(0, 0, r, "none", false, 10) + '<circle r="' + r + '" fill="none" stroke="#c9ccd0" stroke-width="5"/>'); }

// ── قطاع الحوض من الجنب (القدام يمين): مثانة وبروستاتا ومجرى وعضلات ──
// o: fill (0..1)، big (تضخم 0..1)، flow (0..1)، relax (0..1)، lab:{bl,pr,ur,mu}
var BODYP = "M-210 -300 L-190 -300 C-206 -190 -214 -80 -180 30 C-160 110 -110 170 -50 214 L30 220 C90 214 140 196 176 168 C204 140 216 90 218 20 L212 -300 Z";
function pelM(x, y, s, t, o) {
  o = o || {}; var fl = o.fill == null ? 0.7 : o.fill, big = o.big || 0, rx = o.relax || 0, g = shape(BODYP, BODYC, false, 3) + '<path d="' + BODYP + '" fill="url(#hatch)" opacity=".35"/>', inn = "";
  // عمود فقري وعجز
  [[-158, -270], [-160, -214], [-158, -158]].forEach(function (q) { inn += R(q[0] - 24, q[1] - 22, 50, 44, BONEC, 2.2, 9); });
  inn += shape("M-184 -128 C-150 -140 -128 -128 -126 -110 C-128 -50 -112 0 -78 44 C-66 62 -82 70 -96 58 C-150 10 -178 -50 -184 -128 Z", BONEC, true, 2.4);
  // مستقيم
  var RC = [[-70, -300], [-96, -190], [-100, -90], [-74, 0], [-46, 70], [-56, 130], [-84, 190]]; inn += tube(RC, 38, "#dca093") + P_(smooth(RC), "#f0cbbf", 14);
  // عضمة العانة
  inn += G(156, 66, 1, E(0, 0, 27, 46, BONEC, 2.6) + '<ellipse rx="27" ry="46" fill="url(#hatch)"/>', -24);
  // المجرى
  var bw = 34 + 14 * big, bh = 30 + 16 * big, py = 78, UR = [[34, 34], [34, 80], [38, 122], [56, 156], [96, 162], [134, 150], [180, 160]], uw = lerp(13, 3.5, big);
  inn += P_(smooth(UR.slice(2)), INK, 25) + P_(smooth(UR.slice(2)), "#efc3b6", 21) + P_(smooth(UR.slice(2)), "#fbeee6", 11);
  // عضلات قاع الحوض
  var sg = 16 * rx, MU = "M-84 74 C-50 " + f(118 + sg) + " -14 " + f(122 + sg) + " 14 " + f(124 + sg) + " M58 " + f(124 + sg) + " C92 " + f(124 + sg) + " 124 " + f(112 + sg * 0.6) + " 140 98", mw = 19 - 5 * rx;
  if (o.lab && o.lab.mu) inn += op(0.5 + 0.3 * Math.sin(t * 5), P_(MU, "#ffb27a", mw + 18));
  inn += P_(MU, INK, mw + 4) + P_(MU, rx > 0.5 ? MUSCR : MUSC, mw) + P_(MU, "#fff", 1.6, ' stroke-dasharray="3 9" opacity=".7"');
  // المثانة: بتكبر وتصغر، قاعها ثابت عند 38
  var h = lerp(66, 178, fl), w = lerp(56, 88, Math.sqrt(fl)), cx = 34, tb = 42, wob = 2 * Math.sin(t * 2.2), bd = function (e) { return "M" + f(cx) + " " + f(tb - e) + " C" + f(cx - w * 0.7 + e) + " " + f(tb - 12 - e) + " " + f(cx - w + e) + " " + f(tb - h * 0.35) + " " + f(cx - w + e) + " " + f(tb - h * 0.6) + " C" + f(cx - w + e) + " " + f(tb - h - wob + e) + " " + f(cx + w - e) + " " + f(tb - h - wob + e) + " " + f(cx + w - e) + " " + f(tb - h * 0.6) + " C" + f(cx + w - e) + " " + f(tb - h * 0.35) + " " + f(cx + w * 0.7 - e) + " " + f(tb - 12 - e) + " " + f(cx) + " " + f(tb - e) + " Z"; };
  inn += shape(bd(0), BLADW, true, 2.8) + shape(bd(11), "#fbe9df", false, 1.6);
  var top = tb - 11 - (h - 24) * clamp(0.18 + fl); inn += clipD(bd(11), '<path d="M-90 ' + f(top) + ' Q-20 ' + f(top - 6 * Math.sin(t * 4)) + ' 34 ' + f(top) + ' T160 ' + f(top) + ' V80 H-90 Z" fill="' + PEE + '" stroke="' + PEED + '" stroke-width="2"/>');
  // البروستاتا
  inn += E(cx, py, bw, bh, PROST, 2.8) + '<ellipse cx="' + cx + '" cy="' + py + '" rx="' + f(bw) + '" ry="' + f(bh) + '" fill="url(#hatch)" opacity=".8"/>' + P_("M34 40 V126", INK, uw + 3) + P_("M34 40 V126", "#fbeee6", uw);
  if (o.flow) { var PF = UR, fr = o.flow; inn += P_(smooth(PF), PEE, Math.max(2.4, uw * 0.7) * fr) + P_(smooth(PF), "#fff6c0", 2.2 * fr, ' stroke-dasharray="8 16" stroke-dashoffset="' + f(-t * 120) + '"'); }
  g += clipD(BODYP, inn) + shape(BODYP, "none", false, 3);
  if (o.flow) for (var i = 0; i < 4; i++) { var p = (t * 1.6 + i / 4) % 1; g += op((1 - p) * o.flow, E(180 + p * 10, 172 + p * 90, 6, 8, PEE, 1.4)); }
  var L_ = o.lab || {};
  if (L_.bl) g += lb(60, -40, 60, -200, "المثانة", BLUE, L_.bl, 25); if (L_.pr) g += lb(cx - bw * 0.6, py + 8, -90, 276, "البروستاتا", OLIVE, L_.pr, 25);
  if (L_.ur) g += lb(96, 162, 130, 276, "مجرى البول", PEED, L_.ur, 24); if (L_.mu) g += lb(-30, 118 + sg, 50, 290, "عضلات الحوض", MUSC, L_.mu, 25);
  return G(x, y, s, g);
}
function balloon(x, y, k, t) { var r = lerp(30, 92, k); return G(x, y, 1, P_("M0 0 q10 30 -4 56 q-10 24 6 50", INK, 2.6) + E(0, -r * 1.12, r, r * 1.15, "#d9695a", 2.8) + '<ellipse cx="0" cy="' + f(-r * 1.12) + '" rx="' + f(r) + '" ry="' + f(r * 1.15) + '" fill="url(#hatch)" opacity=".5"/>' + E(-r * 0.38, -r * 1.5, r * 0.14, r * 0.3, "#fff", 0, ' opacity=".7"') + shape("M-9 8 L0 -6 L9 8 Z", "#b8483e", false, 2), Math.sin(t * 1.5) * 4); }
// مثانة لوحدها ببواقي (للمقارنة)
function bladOnly(x, y, s, t, lv) { var d = "M0 90 C-54 74 -96 30 -96 -26 C-96 -100 96 -100 96 -26 C96 30 54 74 0 90 Z", d2 = "M0 74 C-46 60 -80 24 -80 -24 C-80 -82 80 -82 80 -24 C80 24 46 60 0 74 Z", y0 = lerp(74, -70, lv); return G(x, y, s, R(-13, 80, 26, 44, "#efc3b6", 2.4, 6) + shape(d, BLADW, true, 3) + shape(d2, "#fbe9df", false, 2) + clipD(d2, '<path d="M-90 ' + f(y0) + ' Q-40 ' + f(y0 - 7 * Math.sin(t * 4)) + ' 0 ' + f(y0) + ' T90 ' + f(y0) + ' V100 H-90 Z" fill="' + PEE + '" stroke="' + PEED + '" stroke-width="2.4"/>')); }
// ── حوض غسيل، سرير، جهاز ضغط ──
function sink(x, y) { return shape("M" + f(x - 26) + " " + y + " L" + f(x - 18) + " " + f(y - 170) + " L" + f(x + 24) + " " + f(y - 170) + " L" + f(x + 32) + " " + y + " Z", CERA, true, 2.6) + shape("M" + f(x - 92) + " " + f(y - 226) + " L" + f(x + 84) + " " + f(y - 226) + " C" + f(x + 80) + " " + f(y - 180) + " " + f(x + 40) + " " + f(y - 164) + " " + f(x) + " " + f(y - 164) + " C" + f(x - 50) + " " + f(y - 164) + " " + f(x - 86) + " " + f(y - 186) + " " + f(x - 92) + " " + f(y - 226) + " Z", CERA, false, 2.8) + R(x - 100, y - 238, 192, 15, "#fff", 2.6, 7) + P_("M" + f(x + 62) + " " + f(y - 238) + " v-44 q0 -20 -24 -20 h-18 v14", INK, 15) + P_("M" + f(x + 62) + " " + f(y - 238) + " v-44 q0 -20 -24 -20 h-18 v14", "#b9bcc0", 10); }
function bed(x, y) { return R(x - 300, y - 250, 26, 250, "#8a5a36", 2.6, 8) + R(x - 280, y - 86, 470, 40, "#a8703f", 2.6, 6) + R(x - 262, y - 48, 20, 48, "#8a5a36", 2.4) + R(x + 156, y - 48, 20, 48, "#8a5a36", 2.4) + R(x - 280, y - 132, 470, 50, "#f3efe4", 2.6, 16) + R(x - 268, y - 172, 120, 48, "#fff", 2.6, 20) + shape("M" + f(x - 130) + " " + f(y - 140) + " C" + f(x - 60) + " " + f(y - 168) + " " + f(x + 10) + " " + f(y - 150) + " " + f(x + 50) + " " + f(y - 138) + " L" + f(x + 50) + " " + f(y - 84) + " L" + f(x - 130) + " " + f(y - 84) + " Z", "#7d9ab5", true, 2.4); }
function gaugeP(x, y, k, t) { var a = lerp(200, 340, k) * Math.PI / 180, s = card(-112, -112, 224, 206, "#f8f2e4"), arc = function (a0, a1, c) { var p = [], i; for (i = 0; i <= 10; i++) { var b = lerp(a0, a1, i / 10) * Math.PI / 180; p.push([Math.cos(b) * 80, 14 + Math.sin(b) * 80]); } return P_(poly(p), c, 18, ' style="stroke-linecap:butt"'); }; s += arc(190, 245, "#c0392b") + arc(245, 295, "#e2b23c") + arc(295, 350, OKG) + line(0, 14, Math.cos(a) * 66, 14 + Math.sin(a) * 66, INK, 7) + circle(0, 14, 11, INK, false, 0) + T("ضغط الدم", 0, 68, 29, INK, 800); return G(x, y, 1, s); }
function starsHead(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 5; i++) { var a = t * 3 + i / 5 * 6.283; s += star(x + Math.cos(a) * 62, y + Math.sin(a) * 18, 13, "#f2c14e", t * 90); } return op(k, s); }
// ── ألمانيا ──
var GER = "M-20 -200 L8 -196 L20 -172 L48 -168 L62 -182 L104 -170 L122 -140 L126 -90 L138 -50 L146 -6 L120 6 L70 26 L58 40 L82 84 L108 112 L88 132 L92 164 L40 170 L0 176 L-34 160 L-78 166 L-84 124 L-66 88 L-112 74 L-122 44 L-134 16 L-126 -26 L-138 -44 L-108 -70 L-112 -116 L-92 -138 L-54 -132 L-40 -150 L-38 -186 Z";
function germany(x, y, s, t) { var w = 3 * Math.sin(t * 2); return G(x, y, s, G(7, 8, 1, '<path d="' + GER + '" fill="' + INK + '"/>') + clipD(GER, R(-200, -220, 400, 145, "#33302e", 0) + R(-200, -78 + w, 400, 125, "#b8483e", 0) + R(-200, 44 + w, 400, 200, "#dcae3c", 0) + '<rect x="-200" y="-220" width="400" height="440" fill="url(#hatchW)"/>') + '<path d="' + GER + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'); }
function icoStand(col) { return circle(0, -96, 15, col, false, 0) + P_("M0 -74 V-34 M0 -34 L-10 4 M0 -34 L10 4 M0 -68 L20 -46", col, 13); }
function icoSit(col) { return circle(-6, -84, 15, col, false, 0) + P_("M-6 -62 V-24 H26 V6 M-4 -54 L22 -42", col, 13) + P_("M-34 -56 V-22 M-34 -18 H0 L-8 6 H-26 Z", col, 6); }
function signDE(x, y, s, t) { var g = line(-60, -190, 0, -236, INK, 3) + line(60, -190, 0, -236, INK, 3) + circle(0, -238, 7, "#b9bcc0", false, 2) + card(-170, -190, 340, 400, "#fbfaf4") + R(-156, -176, 312, 62, "#46698a", 2, 8) + T("Bitte hinsetzen", 0, -134, 34, "#fff", 800) + G(-80, 40, 1.1, icoStand("#8a8070")) + crossMark(-80, -8, 1.9, 1) + G(84, 40, 1.1, icoSit(OKG)) + T("اقعد من فضلك", 0, 150, 42, INK, 900) + line(-120, 176, 120, 176, OKG, 5); return G(x, y, s, g, Math.sin(t * 1.4) * 2); }
// أوعى تتبول وإنت واقف: مشهد لكل سطر (0 لـ26). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
var TX = 190, SX = 372;   // القاعدة والراجل الواقف في مشاهد الجنب
function standing(t, dx, o) { o = o || {}; o.flip = 1; return man(SX + (dx || 0), HIPS, PPEE, o); }
function sitting(t, x, o) { return man(x == null ? TX : x, HIPW, PSIT, o || {}); }
// الخيط طالع من ورا إيديه ونازل جوه القاعدة (بيترسم ورا القاعدة وورا الراجل)
function sideStream(t, k) {
  var w = jw(SX, HIPS, MS, PPEE, "W1", 1), x0 = w[0] + 4, y0 = w[1] + 12, x1 = TX + 8, y1 = FY - 98, P = [];   // قوس بينزل في نص القاعدة
  for (var i = 0; i <= 16; i++) { var p = i / 16; P.push([lerp(x0, x1, p), y0 + (y1 - y0) * (0.12 * p + 0.88 * p * p)]); }
  return stream(P, t, 0.5, k, 5) + splash(x1, FY - 118, t, 8, clamp((k - 0.8) / 0.2), 60, 4);
}
// قطاع القاعدة المشترك
var QX = 270, QY = 960, QS = 1.75, HIT = [QX + 30 * QS, QY + WY * QS], ST = [[590, 220], [540, 262], [468, 360], [396, 510], [340, 640], [HIT[0], HIT[1]]];
function qsec(t) { return paper() + R(-600, QY, 1840, 700, FLOORT, 0) + line(-600, QY, 1240, QY, INK, 3) + toiletSec(QX, QY, QS, t); }
function srcDot() { return circle(590, 220, 15, INK, false, 0); }

shot(0, camMove([310, 610, 1.0], [310, 630, 1.14]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY), k = ease(u / 0.5);
  s += sideStream(t, k) + toiletW(TX, FY) + standing(t);
  s += pbub(165, 370, nk(u, 0, "أوعى"), warn(0, 0, 1.1, t)) + pbub(490, 370, nk(u, 0, "عارف"), G(0, 0, 1.1, circle(0, 0, 54, ORANGE, false, 3) + T("؟", 0, 28, 84, "#fff", 900), Math.sin(t * 3) * 8));
  return s;
});
shot(1, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + sideStream(t, 1) + toiletW(TX, FY) + standing(t);
  var inn = clipR(-90, -80, 180, 150, toiletSec(-14, 66, 0.44, t) + stream([[74, -76], [40, -50], [10, -10], [0, 8]], t, 1, 1, 3.4));
  return s + trailDots(352, 440, 300, 372, nk(u, 1, "إن", 0.6)) + cloud(230, 280, 1.45, inn, nk(u, 1, "إن")) + check(388, 212, nk(u, 1, "وخلاص"));
});
var SPOTS = [[270, 806], [262, 822], [250, 812], [292, 900], [306, 938], [330, 954], [290, 962], [410, 962], [448, 944], [356, 880], [366, 840], [352, 860], [360, 790], [374, 760], [240, 950], [470, 968]];
shot(2, camMove([330, 640, 1.1], [320, 660, 1.25]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t);
  SPOTS.forEach(function (q, i) { s += op(clamp(nk(u, 2, "حواليك", 0.8)) * (0.55 + 0.45 * Math.sin(t * 5 + i * 1.7)), '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="' + PEE + '" fill-opacity=".35" stroke="' + ORANGE + '" stroke-width="2.6" stroke-dasharray="5 4"/>'); });
  return s + qMark(500, 600, nk(u, 2, "إيه"), t, 0.8) + qMark(120, 560, nk(u, 2, "حواليك"), t + 1, 0.65) + qMark(520, 800, nk(u, 2, "مش"), t + 2, 0.55);
});
shot(3, camMove([380, 440, 1.0], [370, 500, 1.06]), function (u, d, t) {
  var k = ease(u / 1.0); return qsec(t) + stream(ST, t, 0.42, Math.min(k, 0.42), 10) + srcDot() + lb(470, 356, 270, 262, "خيط واحد متماسك", BLUE, ease(nk(u, 3, "خيط", 0.6)), 27);
});
shot(4, camMove([370, 500, 1.06], [340, 560, 1.0]), function (u, d, t) {
  var k = 0.42 + 0.58 * clamp(nk(u, 4, "بيتقطع", 0.6)), c = along(ST, 0.42), s = qsec(t) + stream(ST, t, 0.42, k, 10) + srcDot();
  var m = ease(nk(u, 4, "بعد", 0.8)); s += op(m, P_("M" + f(612) + " 246 L" + f(lerp(612, c[0] + 34, m)) + " " + f(lerp(246, c[1] + 24, m)), BLUE, 5, ' stroke-dasharray="4 10"')) + tag("١٥ سم", 535, 500, nk(u, 4, "خمستاشر"), BLUE, 38);
  s += splash(HIT[0], HIT[1], t, 6, clamp(nk(u, 4, "لنقط")), 60, 5);
  var z = ""; for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; z += E(60 - p * 120 + 10 * Math.sin(i * 3), -120 + p * 240, 15 + 6 * hash(i), 18 + 7 * hash(i + 2), PEE, 2.4) + circle(54 - p * 120 + 10 * Math.sin(i * 3), -126 + p * 240, 4, "#fff", false, 0); }
  return s + op(clamp(nk(u, 4, "لنقط")), line(400, 500, 262, 400, INK, 2)) + inset(170, 350, 112, z, nk(u, 4, "لنقط")) + tag("نقط صغيرة", 170, 505, nk(u, 4, "صغيرة"), ORANGE, 30);
});
shot(5, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bath(t, { win: 0 }), y1 = FY - 128, yT = HIPS + 26, k = ease(nk(u, 5, "المسافة", 0.8)), k2 = ease(nk(u, 5, "قاعد", 0.4));
  s += clipR(320, -600, 920, 2300, toiletW(430, FY) + man(565, HIPS, PPEE, { flip: 1 })) + clipR(-600, -600, 920, 2300, toiletW(160, FY) + sitting(t, 160)) + line(320, 130, 320, 1200, INK, 5);
  s += vRuler(494, yT, FY - 70, ORANGE, k) + vRuler(168, FY - 100, FY - 69, OKG, k2);
  s += tag("واقف", 480, 260, nk(u, 5, "وإنت"), ORANGE, 34) + tag("قاعد", 160, 260, k2 > 0 ? nk(u, 5, "قاعد") : 0, OKG, 34) + pbub(490, 380, nk(u, 5, "خمس"), nb("٥ أضعاف", 0, 0, 1, 27));
  return s;
});
shot(6, camMove([330, 640, 1.05], [320, 690, 1.25]), function (u, d, t) {
  var k = clamp(nk(u, 6, "وترش", 0.4)), s = qsec(t) + stream(ST, t * 1.4, 0.42, 1, 10);
  for (var i = 0; i < 2; i++) { var p = (t * 1.6 + i / 2) % 1; s += op(1 - p, E(HIT[0], HIT[1], 14 + p * 60, 5 + p * 12, "none", 2.4)); }
  s += splash(HIT[0], HIT[1], t, 14, clamp(u / 0.4), 90, 7) + splash(HIT[0], HIT[1] - 10, t * 1.1, 34, k, 330, 8, 2.0);
  return s + op(k, arrow(270, 560, 170, 470, ORANGE, 7, k) + arrow(420, 600, 540, 560, ORANGE, 7, k) + arrow(320, 540, 320, 430, ORANGE, 7, k));
});
var SP1 = [[252, 806], [264, 812], [276, 806], [240, 812], [270, 822], [226, 806]], SP2 = [[262, 958], [292, 972], [326, 952], [236, 976], [400, 976], [440, 956], [306, 990]], SP3 = [[358, 890], [352, 850], [364, 820], [356, 790], [368, 866], [362, 752], [350, 916], [372, 720]];
shot(7, function (u, d) { var k = ease(u / d); return [310, lerp(720, 750, k), lerp(1.25, 1.45, k)]; }, function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t), a = nk(u, 7, "حرف"), b = nk(u, 7, "الأرض،") || 0, c = nk(u, 7, "رجلك");
  b = (u - LN[7].w[4] + LN[7].start + 0.1) / 0.35;
  s += splash(240, 800, t, 12, 0.8, 110, 4) + dotsAt(SP1, a, t, 6) + dotsAt(SP2, b, t, 7) + dotsAt(SP3, c, t, 6);
  s += ring(254, 812, 46, t, ease(a)) + op(clamp(b), '<ellipse cx="340" cy="970" rx="150" ry="36" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>') + op(clamp(c), '<ellipse cx="364" cy="826" rx="42" ry="120" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  return s + tag("الحرف", 180, 700, a, ORANGE, 24) + tag("الأرض", 170, 1010, b, ORANGE, 24) + tag("هدومك", 480, 720, c, ORANGE, 24);
});
shot(8, camMove([320, 600, 1.0], [330, 600, 1.06]), function (u, d, t) {
  var s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + standing(t), z = R(-200, -200, 400, 400, PANTS, 0) + '<rect x="-200" y="-200" width="400" height="400" fill="url(#hatchW)"/>'; 
  for (var i = 0; i < 16; i++) z += line(-200, -190 + i * 26, 200, -170 + i * 26, "#4d5b70", 1.6);
  for (i = 0; i < 24; i++) { var r = 5 + 9 * hash(i * 3 + 1), q = [(hash(i) - 0.5) * 230, (hash(i + 77) - 0.5) * 230 + 4 * Math.sin(t * 2 + i)]; z += circle(q[0], q[1], r, PEE, false, 1.6) + circle(q[0] - r * 0.3, q[1] - r * 0.3, r * 0.25, "#fff", false, 0); }
  s += op(clamp(nk(u, 8, "الرذاذ")), line(364, 830, 250, 460, INK, 2.4)) + ring(364, 830, 26, t, ease(nk(u, 8, "الرذاذ")));
  s += magni(215, 330 + 6 * Math.sin(t * 2), 142, z, nk(u, 8, "الرذاذ"));
  return s + tag("مش باين بالعين", 420, 1000, nk(u, 8, "هتلاحظه"), ORANGE, 30);
});
shot(9, camMove([300, 620, 1.05], [300, 610, 1.0]), function (u, d, t) {
  var k = ease(nk(u, 9, "بتقصر", 0.6)), k3 = ease(nk(u, 9, "بيقل", 0.7)), pk = ease((u - 0.1) / 0.6), s = bath(t, { win: 0 }) + toiletW(TX, FY);
  s += pk < 1 ? man(lerp(SX - 60, TX, pk), lerp(HIPS, HIPW, pk), lerpPose(POSE.STAND, PSIT, pk), {}) : sitting(t);
  s += vRuler(TX + 8, FY - 100, FY - 69, OKG, k) + op(k, line(TX + 34, FY - 84, 400, 960, INK, 2)) + tag("المسافة قصيرة", 400, 990, k > 0.1 ? nk(u, 9, "بتقصر") : 0, OKG, 27);
  s += card(400, 300, 190, 330) + T("الرش", 495, 346, 36, INK, 900) + R(455, 370, 80, 230, "#efe6d0", 2.4, 8) + R(455, 370 + 200 * k3, 80, 230 - 200 * k3, lerp(0, 1, k3) > 0.6 ? OKG : ORANGE, 2.4, 8);
  return s + arrow(436, 390, 436, lerp(400, 560, k3), OKG, 7, k3) + check(560, 650, nk(u, 9, "جدًا"));
});
shot(10, function (u, d) { var k = ease((u - 0.25) / 1.1); return [320, lerp(600, 660, k), lerp(1.0, 1.55, k)]; }, function (u, d, t) {
  var s = paper() + R(-600, FY, 1840, 700, FLOORT, 0) + line(-600, FY, 1240, FY, INK, 3) + man(300, FY - 260 * 1.0, POSE.STAND, { s: 2.7 });
  return s + ring(306, 668, 78, t, ease(u / 0.5)) + inset(306, 668, 74, pelM(-6, 6, 0.31, t, { fill: 0.7 }), nk(u, 10, "نشوف"));
});
shot(11, function (u, d) { var k = ease(nk(u, 11, "وتحتها", 0.7)); return [320, lerp(560, 610, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var k = 0.25 + 0.6 * ease(u / 1.5), b = 1 - ease(nk(u, 11, "وتحتها", 0.5)), s = paper() + pelM(330, 600, 1.12, t, { fill: k, lab: { bl: ease(u / 0.5), pr: ease(nk(u, 11, "البروستاتا", 0.6)), ur: ease(nk(u, 11, "مجرى", 0.6)) } });
  return s + op(b, G(110, 420, 0.95, balloon(0, 0, k, t)));
});
shot(12, camMove([320, 580, 0.95], [320, 590, 0.98]), function (u, d, t) {
  var fl = 0.9 - 0.88 * ease((u - 0.8) / 1.9), fw = fl > 0.05 ? clamp((u - 0.7) / 0.3) : 0, s = paper();
  s += card(24, 170, 286, 800) + card(330, 170, 286, 800);
  s += clipR(28, 174, 278, 420, pelM(166, 372, 0.55, t, { fill: fl, flow: fw, relax: 0.6 })) + clipR(334, 174, 278, 420, pelM(472, 372, 0.55, t, { fill: fl, flow: fw }));
  s += G(140, 865, 0.6, toiletW(0, 0) + man(0, -130, PSIT, {})) + G(440, 865, 0.6, toiletW(0, 0) + man(150, -250, PPEE, { flip: 1 }));
  s += T("قاعد", 166, 935, 40, INK, 900) + T("واقف", 472, 935, 40, INK, 900);
  return s + check(566, 520, nk(u, 12, "واقف")) + check(260, 520, nk(u, 12, "قاعد"));
});
shot(13, camMove([330, 580, 1.05], [335, 640, 1.2]), function (u, d, t) {
  var k = ease(nk(u, 13, "تكبر", 0.8)), s = paper() + pelM(330, 590, 1.12, t, { fill: 0.85, big: k, flow: 0.7, lab: { pr: ease(nk(u, 13, "البروستاتا", 0.5)) } });
  for (var i = 0; i < 4; i++) { var a = [200, 160, 340, 20][i] * Math.PI / 180, r = 60 + 14 * Math.sin(t * 5); s += op(k * (1 - clamp((u - 2.4) / 0.4)), arrow(368 + Math.cos(a) * r, 677 + Math.sin(a) * r, 368 + Math.cos(a) * (r + 34), 677 + Math.sin(a) * (r + 34), ORANGE, 6)); }
  return s + tag("المجرى ضاق", 455, 985, nk(u, 13, "وتضيّق"), ORANGE, 26);
});
shot(14, camMove([320, 580, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease(nk(u, 14, "بترتاح", 0.7)), s = paper() + pelM(370, 540, 1.05, t, { fill: 0.7 - 0.3 * k, big: 1, relax: k, flow: 0.6 + 0.4 * k, lab: { mu: ease(nk(u, 14, "عضلات", 0.5)) } });
  s += pbub(135, 900, u / 0.35, G(0, 0, 1, card(-100, -150, 220, 230)) + G(-10, 66, 0.56, toiletW(0, 0) + man(0, -130, PSIT, {})));
  return s + tag("مرتاحة", 450, 960, nk(u, 14, "بترتاح"), OKG, 32);
});
shot(15, camMove([320, 590, 0.95], [320, 580, 0.98]), function (u, d, t) {
  var e = ease((u - 0.5) / 2.4), k = ease(nk(u, 15, "بيفضل", 0.8)), s = paper() + card(24, 200, 286, 760) + card(330, 200, 286, 760);
  s += T("واقف", 472, 262, 42, ORANGE, 900) + T("قاعد", 166, 262, 42, OKG, 900);
  s += bladOnly(472, 400, 1.05, t, lerp(0.85, 0.42, e)) + bladOnly(166, 400, 1.05, t, lerp(0.85, 0.16, e));
  s += G(150, 930, 0.58, toiletW(0, 0) + man(0, -130, PSIT, {})) + G(430, 930, 0.58, toiletW(0, 0) + man(150, -250, PPEE, { flip: 1 }));
  s += op(k, line(376, 414, 568, 414, ORANGE, 4, ' stroke-dasharray="9 7"') + line(70, 453, 262, 453, OKG, 4, ' stroke-dasharray="9 7"'));
  return s + tag("فاضل أكتر", 472, 580, nk(u, 15, "بيفضل"), ORANGE, 28) + tag("فاضل أقل", 166, 580, nk(u, 15, "بيقل"), OKG, 28);
});
shot(16, camMove([330, 610, 1.0], [320, 610, 1.08]), function (u, d, t) {
  var k = clamp((u - 0.2) / (d - 0.6)), s = bath(t, { night: 1 }) + lidUp(TX, FY) + toiletW(TX, FY), x = lerp(640, SX + 60, k), mv = k < 1;
  s += nightVeil(1) + man(x, HIPS + (mv ? Math.abs(Math.sin(t * 5)) * 5 : 0), mv ? walkPose(t, 5) : POSE.STAND, { flip: 1, eyes: Math.sin(t * 2.2) > 0.2 ? 1 : 0 });
  s += G(150, 330, 1, wallClock(0, 0, 74, 0, 0) + line(0, 0, 44, 0, INK, 8) + line(0, 0, 0, -56, ORANGE, 5) + circle(0, 0, 8, INK, false, 0)) + zzz(x - 60, 400, t, nk(u, 16, "النوم"), "#fff");
  return s;
});
shot(17, camMove([330, 610, 1.0], [340, 590, 1.12]), function (u, d, t) {
  var k = ease(nk(u, 17, "ينزل", 0.8)), z = ease(nk(u, 17, "فتدوخ", 0.5)), sw = z * Math.sin(t * 3.4) * 5, P = lerpPose(PPEE, POSE.DIZZY, z); P.tr += sw;
  var s = bath(t, { night: 1, win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + nightVeil(1) + man(SX + 20, HIPS, P, { flip: 1, pale: z > 0.4, eyes: nk(u, 17, "يغمى") > 0.6 ? 0 : 1 });
  var h = jw(SX + 20, HIPS, MS, P, "C", 1);
  return s + G(0, 0, 1, gaugeP(172, 340, 0.9 - 0.75 * k, t)) + arrow(316, 270, 316, 400, "#c0392b", 9, k) + starsHead(h[0], h[1] - 62, t, z);
});
shot(18, camMove([330, 620, 1.0], [350, 660, 1.14]), function (u, d, t) {
  var k = ease((u - 0.25) / 1.2), PF = { tr: -58, th1: 122, sh1: 108, th2: 112, sh2: 118, ua1: 10, fa1: -30, ua2: -40, fa2: -60, hd: -14 }, P = lerpPose(POSE.STAND, PF, k), x = lerp(250, 262, k), J = joints(P), y = FY - 16 - Math.max(J.A1[1], J.A2[1]) * MS;
  var s = bath(t, { night: 1, win: 0 }) + sink(520, FY) + toiletW(90, FY) + nightVeil(0.8) + man(x, y, P, { eyes: 0, pale: 1 });
  s += op(k, P_("M200 440 q50 -40 110 -20 M180 520 q40 -30 80 -24", "#fff", 4)) + ring(440, FY - 226, 48, t, ease(nk(u, 18, "تخبط"))) + pbub(175, 330, nk(u, 18, "راسك"), warn(0, 0, 1, t));
  return s + tag("الحوض", 540, 590, nk(u, 18, "الحوض"), ORANGE, 28) + op(clamp(nk(u, 18, "السيراميك")), '<ellipse cx="380" cy="' + (FY + 26) + '" rx="150" ry="28" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>') + tag("السيراميك", 380, FY + 92, nk(u, 18, "السيراميك"), ORANGE, 28);
});
shot(19, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = nk(u, 19, "ويقوم");
  if (b < 0.3) {
    var s = bath(t, { night: 1, win: 0 }) + toiletW(TX, FY) + nightVeil(1) + sitting(t);
    s += man(500, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -10 + 8 * Math.sin(t * 4), ua2: 84, fa2: 92, hd: 6 }, { who: "fikri", coat: 1, flip: 1 });
    return s + bubble("الأحسن تقعد", 440, 330, nk(u, 19, "بينصحوا"), 34, 50) + check(TX, 470, nk(u, 19, "يقعد"));
  }
  var k = ease((u - cue(19, "ويقوم") - 0.15) / 0.9), PB = legIK({ tr: -84, ua1: 84, fa1: 60, ua2: 90, fa2: 66, hd: 6 }, [42, 46]), g = paper() + R(-600, FY, 1840, 700, "#cdb793", 0) + line(-600, FY, 1240, FY, INK, 3) + R(400, 250, 150, 170, "#24345a", 2.8, 4) + circle(470, 320, 26, "#f4e9b8", false, 0) + circle(482, 313, 22, "#24345a", false, 0) + bed(270, FY) + nightVeil(0.7);
  g += man(lerp(410, 440, k), lerp(FY - 148, HIPS, k), lerpPose(PB, POSE.STAND, k), {});
  return g + arrow(570, 700, 570, 520, OKG, 9, 0.4 + 0.6 * k) + tag("بالراحة", 200, 520, nk(u, 19, "بالراحة"), OKG, 36);
});
shot(20, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + pbub(320, 360, (u + 0.1) / 0.35, germany(-50, 0, 0.95, t)), k = clamp(nk(u, 20, "أربعين", 0.9));
  for (var i = 0; i < 10; i++) { var on = i < 4 && k * 4 > i, x = 540 - (i % 5) * 110, y = 730 + (i > 4 ? 150 : 0); s += G(x, y + (on ? -4 * Math.abs(Math.sin(t * 4 + i)) : 0), on ? 1.12 : 1, circle(0, -62, 20, on ? OKG : "#cfc7b2", false, 2.4) + shape("M-30 14 C-32 -40 32 -40 30 14 Z", on ? OKG : "#cfc7b2", true, 2.4)); }
  return s + nb(ar(Math.round(40 * ease(k))) + "٪", 520, 330, nk(u, 20, "أربعين"), 44);
});
shot(21, camMove([320, 560, 1.0], [320, 520, 1.16]), function (u, d, t) {
  return bath(t, { win: 0 }) + toiletF(320, FY + 14, 1.1) + pbub(320, 430, nk(u, 21, "هتلاقي"), signDE(0, 0, 0.95, t));
});
shot(22, camMove([320, 610, 1.0], [310, 630, 1.1]), function (u, d, t) {
  var k = ease(nk(u, 22, "قرّب", 0.9)), x = lerp(520, 336, k), mv = k > 0 && k < 1, s = bath(t, { win: 0 }) + lidUp(TX, FY) + toiletW(TX, FY) + man(x, HIPS, mv ? walkPose(t, 9) : (k < 1 ? POSE.STAND : PPEE), { flip: 1 });
  s += qMark(250, 380, (u / 0.35) * (k > 0.2 ? 0 : 1), t, 0.9) + line(276, FY + 40, x - 26, FY + 40, k > 0.9 ? OKG : ORANGE, 7) + line(276, FY + 26, 276, FY + 54, INK, 4) + line(x - 26, FY + 26, x - 26, FY + 54, INK, 4);
  return s + tag("قرّب", 190, 520, nk(u, 22, "قرّب"), OKG, 38) + arrow(300, 520, 250, 520, OKG, 0.1, 0);
});
shot(23, camMove([330, 640, 1.05], [330, 680, 1.2]), function (u, d, t) {
  var W = [QX + 92 * QS, QY - 118 * QS], WL = [QX - 58 * QS, QY - 158 * QS], P2 = [[590, 220], [500, 300], [380, 430], [270, 560], [WL[0], WL[1]]], b = clamp(nk(u, 23, "مش", 0.3)), s = qsec(t);
  s += stream(P2, t, 0.42, ease(u / 0.7), 9) + splash(WL[0] + 4, WL[1], t, 5, clamp((u - 0.7) / 0.3), 34, 4) + srcDot();
  s += P_("M" + f(WL[0]) + " " + f(WL[1] + 8) + " q14 44 40 70", PEE, 7) + ring(WL[0], WL[1], 40, t, ease(nk(u, 23, "جدار"))) + lb(WL[0], WL[1], 235, 480, "الجدار", OKG, ease(nk(u, 23, "جدار", 0.5)), 30);
  return s + crossMark(QX + 40 * QS, QY + WY * QS + 34, 0.85, b) + lb(QX + 40 * QS + 24, QY + WY * QS + 60, 440, 1010, "مش المية", ORANGE, b, 28) + tag("رش أقل", 480, 520, nk(u, 23, "يقل"), OKG, 32);
});
shot(24, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = nk(u, 24, "اكشف");
  if (b < 0.3) {
    var s = paper() + pelM(340, 480, 0.92, t, { fill: 0.8, big: 1, flow: 0.45 }) + tag("ضعيف", 520, 780, nk(u, 24, "ضعيف"), ORANGE, 32), k = nk(u, 24, "بتقوم");
    for (var i = 0; i < 3; i++) s += pbub(130 + i * 190, 920, k - i * 0.9, R(-76, -76, 152, 152, "#24345a", 2.8, 20) + circle(-34, -34, 16, "#f4e9b8", false, 0) + circle(-26, -39, 14, "#24345a", false, 0) + T(["١", "٣", "٥"][2 - i] + " ص", 6, 40, 48, "#fff", 900));
    return s;
  }
  var g = paper() + R(-600, FY, 1840, 700, "#d8cbb0", 0) + line(-600, FY, 1240, FY, INK, 3) + R(60, 175, 210, 215, "#f8f2e4", 2.8, 8) + clipR(64, 179, 202, 207, pelM(165, 294, 0.37, t, { fill: 0.6, big: 0.4 }));
  g += man(180, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -20, ua2: 84, fa2: 92, hd: 4 }, {}) + man(480, HIPS, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: -30 + 10 * Math.sin(t * 4), ua2: 84, fa2: 92, hd: 6 }, { who: "fikri", coat: 1, flip: 1 });
  return g + tag("دكتور مسالك", 450, 330, nk(u, 24, "دكتور"), OKG, 32);
});
shot(25, camMove([300, 620, 1.05], [310, 600, 1.0]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(TX + 40, FY) + sitting(t, TX + 40) + sparkle(TX + 40, FY - 60, t, clamp(u / 0.5), 6, 170) + sparkle(420, FY + 20, t + 1, clamp(u / 0.5), 4, 120);
  s += tag("أنضف", 150, 300, nk(u, 25, "أنضف"), BLUE, 40) + tag("أأمن", 150, 400, nk(u, 25, "وأأمن"), OKG, 40);
  return s + check(500, 560, nk(u, 25, "وأأمن"));
});
shot(26, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(26, "لايك") - 0.15, tap = cue(26, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
