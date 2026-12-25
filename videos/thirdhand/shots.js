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
// من فيديو الضوافر: وش البيبي من قدام faceF() والست رقم ٣ mama4()، وراس البيبي
var NAILE = "#fdf8f1";
function curl(x, y, s) { return G(x, y, s, '<path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + HAIRB + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".5"/>'); }
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-38 -16 C-36 -44 4 -54 28 -40 C14 -42 -2 -40 -14 -32 C-24 -26 -32 -20 -38 -16 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>' + curl(-2, -46, 1.1);
  g += circle(24, 16, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".75"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 5.5, 7 * bl, INK, 0) + circle(25.5, -10.5, 2, "#fff", false, 0); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="#c4535a" stroke-linecap="round"/>';
  else if (o.oh) g += E(32, 22, 5, 6, "#7a3a30", 1.6);
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -22, 30, -16, INK, 2.2);
  if (o.scr) g += op(o.scr, '<path d="M8 4 l16 10 M4 12 l14 9" stroke="' + BLOOD + '" stroke-width="2.4" stroke-linecap="round"/>');
  // الياقة الكريمي
  return g;
}
babyF = (function (old) { return function (o, t) { return old(o, t) + curl(-2, -32, 0.8); }; })(babyF);

// ── وش البيبي من قدام (نص الوش 0,0، نص القطر 150) ──
// o: sleep, cry, smile, oh, scr 0..1 (خربوشة على الخد)، eye 0..1 (خربوشة جنب العين)، suck (صباع في بقه)، red 0..1 (التهاب)
function faceF(x, y, s, t, o) {
  o = o || {}; var g = "", bl = Math.abs(Math.sin(t * 0.8)) > 0.975 ? 0.15 : 1;
  g += shape("M-110 150 C-100 200 100 200 110 150 L120 260 L-120 260 Z", ONES, true, 2.6) + shape("M-60 160 C-30 200 30 200 60 160 C40 176 -40 176 -60 160 Z", "#fbf1e2", false, 2);
  g += E(-150, 10, 26, 34, SKINB, 2.4) + E(150, 10, 26, 34, SKINB, 2.4) + '<path d="M-156 0 q10 10 0 22 M156 0 q-10 10 0 22" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += E(0, 0, 152, 160, SKINB, 3);
  g += '<path d="M-126 -76 C-110 -150 90 -170 130 -80 C96 -118 40 -130 -6 -122 C-60 -116 -100 -98 -126 -76 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="2"/>' + curl(-6, -136, 2.4);
  g += E(-88, 52, 30, 20, BLUSH, 0, ' opacity=".55"') + E(88, 52, 30, 20, BLUSH, 0, ' opacity=".55"');
  if (o.sleep) g += '<path d="M-74 -6 q22 16 44 0 M30 -6 q22 16 44 0" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if (o.cry) g += '<path d="M-76 -10 l40 8 M76 -10 l-40 8" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + op(0.8, dropS(-60, 30 + (t * 40) % 40, 0.4, "#bfe0ec") + dropS(60, 30 + (t * 40 + 20) % 40, 0.4, "#bfe0ec"));
  else g += E(-52, -6, 15, 19 * bl, INK, 0) + circle(-47, -12, 5, "#fff", false, 0) + E(52, -6, 15, 19 * bl, INK, 0) + circle(57, -12, 5, "#fff", false, 0) + '<path d="M-72 -38 q20 -10 38 -2 M34 -40 q20 -8 38 2" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-10 30 q10 10 20 0" stroke="' + SKINS + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  if (o.cry) g += E(0, 92, 30, 20 + 6 * Math.abs(Math.sin(t * 8)), "#7a3a30", 2.4);
  else if (o.suck) g += E(0, 86, 18, 16, "#c4535a", 2);
  else if (o.oh) g += E(0, 88, 14, 17, "#7a3a30", 2.2);
  else if (o.smile) g += '<path d="M-30 78 q30 30 60 0" stroke="' + INK + '" stroke-width="3" fill="#c4535a" stroke-linecap="round"/>';
  else g += '<path d="M-18 86 q18 10 36 0" stroke="#b8434f" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if ((o.red || 0) > 0) g += op(o.red * (0.6 + 0.3 * Math.sin(t * 5)), E(84, 50, 54, 36, "#e8735e", 0, ' opacity=".55"'));
  if ((o.scr || 0) > 0) { var k = clamp(o.scr); g += '<path d="M60 22 l' + f(56 * k) + ' ' + f(40 * k) + ' M50 42 l' + f(52 * k) + ' ' + f(36 * k) + ' M58 64 l' + f(40 * k) + ' ' + f(26 * k) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  if ((o.eye || 0) > 0) { var e = clamp(o.eye); g += '<path d="M78 -30 l' + f(30 * e) + ' ' + f(30 * e) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  return G(x, y, s, g);
}

// ── إيد البيبي من قريب (ضهر الإيد، الرسغ عند 0,0، الصوابع لفوق) ──
// o: len 0..1 (طول الضفر الزيادة)، sharp (طرف مسنن)، round (قص مدوّر)، dirt 0..1، mitt 0..1، press (صباع الأم بيدوس طرف صباع)، glow (لمعة على الأطراف)، hl رقم الصباع المنوّر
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
// الأوضة: ورق + أرضية + شباك
// ══ رسومات فيديو التدخين التالت: الأب الجديد، البقايا، الصالة والبلكونة، الجزيئات، الرئتين، السينما ══
ONES = "#8dbfd0"; ONESD = "#6ba1b5"; ONES2 = ONES; ONES2D = ONESD; HAIRB = "#4a3020"; DIAP = "#fbf6ea";
var RES = "#7d5a9c", RESL = "#b79ad0", RED = "#c9402e", NIGHT = "#2f3b5c", SOFA = "#c8755a", SOFAD = "#a85a42", RUGC = "#e6c677", FLN = 800;
var DAD = { top: "#d9b06a", topD: "#b98f4b", pant: "#4a5f80", hair: "#5a3a24", shoe: "#8a5a3a", curly: 1, beard: 1 };
var CLEAN = { top: "#8fb08a", topD: "#6f9069", pant: "#4a5f80", hair: "#5a3a24", shoe: "#8a5a3a", curly: 1, beard: 1 };
// نقطة بقايا
function rd(x, y, r, t, i, col) { var p = 1 + 0.16 * Math.sin((t || 0) * 4 + (i || 0) * 1.9); return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * p) + '" fill="' + (col || RES) + '" stroke="#fbf4e6" stroke-width="2"/><circle cx="' + f(x - r * 0.3) + '" cy="' + f(y - r * 0.3) + '" r="' + f(r * 0.3) + '" fill="' + RESL + '"/>'; }
// مجموعة نقط بتظهر واحدة واحدة: k من 0 لـ1
function rds(P, k, t, r, col) { var s = "", n = P.length; for (var i = 0; i < n; i++) { var q = pop((k * (n + 4) - i) / 4); if (q > 0) s += rd(P[i][0], P[i][1], (r || 6) * q * (0.75 + 0.5 * hash(i + 5)), t, i, col); } return s; }
// نقط طايرة من A لـB، f0 نقطة من كل واحدة
function fly2(A, B, k, t, r, arc) { var s = ""; for (var i = 0; i < B.length; i++) { var a = A[i % A.length], b = B[i], q = clamp(k * 1.8 - 0.8 * i / B.length); if (q <= 0) continue; var e = ease(q); s += rd(lerp(a[0], b[0], e) + Math.sin(q * 6 + i) * 10 * (1 - q), lerp(a[1], b[1], e) - (arc || 60) * Math.sin(q * Math.PI), (r || 6) * (0.8 + 0.4 * hash(i)), t, i); } return s; }
// دخان طالع
function smoke(x, y, t, k, n, h, w) { if (k <= 0) return ""; var s = ""; n = n || 6; h = h || 150; for (var i = 0; i < n; i++) { var p = wrap(t * 0.28 + i / n, 0, 1); s += '<circle cx="' + f(x + Math.sin(p * 7 + i) * 14 + p * (w || 26)) + '" cy="' + f(y - p * h) + '" r="' + f(7 + p * 22) + '" fill="#d9d6d0" stroke="#8b8782" stroke-width="2" opacity="' + f(k * 0.85 * Math.sin(Math.min(1, p * 1.25 + 0.12) * Math.PI)) + '"/>'; } return s; }
// سيجارة: الفلتر عند 0,0 والجمرة ناحية +x
function cig(x, y, s, rot, lit, t, len) { len = len || 78; return G(x, y, s, (lit > 0 ? '<circle cx="' + len + '" r="' + f(17 + 3 * Math.sin(t * 9)) + '" fill="url(#glowO)" opacity="' + f(lit) + '"/>' : "") + R(0, -6, 24, 12, "#e39a4c", 2, 2) + R(24, -6, len - 36, 12, "#fdfaf3", 2, 1) + R(len - 12, -6, 12, 12, lit > 0.3 ? "#e8542c" : "#8b8782", 2, 3) + line(27, -6, 27, 6, "#b9742c", 2), rot || 0); }
function noSmoke(x, y, s, k, t) { return pbub(x, y, k, G(0, 0, s, circle(0, 0, 62, "#fdfaf3", false, 3) + cig(-40, 4, 1, 0, 1, t || 0) + '<circle r="56" fill="none" stroke="' + RED + '" stroke-width="13"/>' + line(-39, -39, 39, 39, RED, 13))); }

// ── راجل من قدام: الأصل عند الرقبة، القدم عند y=505 ──
// C ألوان، o: arms، armF (الدراعات قدام)، face، res 0..1 (بقايا عليه)، walk، cig (0..1 الإيد عند البق)، noLeg، hands (لون)
var DP = (function () { var P = [], i; for (i = 0; i < 20; i++) P.push([(wrap(i * 0.7549 + 0.3, 0, 1) - 0.5) * 96, 30 + 160 * wrap(i * 0.5698 + 0.1, 0, 1)]); return P; })();
var DHAIR = [[-30, -104], [-14, -116], [4, -119], [22, -112], [34, -98], [-38, -90]], DLEG = [[-22, 250], [24, 280], [-26, 330], [28, 370], [-24, 410], [20, 240]];
function manF(x, y, s, C, t, o) {
  o = o || {}; var g = "", oh = HAIRC, aw = 28, P0 = o.arms || [ARM0.M, ARM0.M], w = o.walk || 0, sw = Math.sin(t * 7) * w;
  var AL = [[-64, 26], [-P0[0][0][0], P0[0][0][1]], [-P0[0][1][0], P0[0][1][1]]], AR = [[64, 26], P0[1][0].slice(), P0[1][1].slice()];
  if (o.cig != null) { var ck = ease(o.cig); AR = [[64, 26], [lerp(96, 100, ck), lerp(104, 88, ck)], [lerp(74, 34, ck), lerp(150, -14, ck)]]; }
  HAIRC = C.hair; y -= Math.abs(sw) * 5 * s;
  var foot = function (d, up) { return shape("M" + d * 12 + " " + f(474 - up) + " C" + d * 8 + " " + f(502 - up) + " " + d * 10 + " " + f(514 - up) + " " + d * 30 + " " + f(513 - up) + " C" + d * 54 + " " + f(514 - up) + " " + d * 50 + " " + f(500 - up) + " " + d * 40 + " " + f(474 - up) + " Z", C.shoe, false, 2.6) + line(d * 12, 508 - up, d * 50, 508 - up, "#f3ead6", 4); };
  if (!o.noLeg) [-1, 1].forEach(function (d) { var up = Math.max(0, sw * d) * 26; g += foot(d, up) + shape("M" + d * 1 + " 200 L" + d * 48 + " 200 L" + d * 46 + " " + f(484 - up) + " L" + d * 8 + " " + f(484 - up) + " Z", C.pant, true, 2.8) + P_("M" + d * 30 + " 216 L" + d * 32 + " " + f(470 - up), "#33435c", 1.8, ' opacity=".6"'); });
  g += R(-14, -28, 28, 38, SKINB, 2.4);
  var arm = function (P) { return P_(smooth(P), INK, aw + 7) + P_(smooth(P), C.top, aw + 2) + P_(poly([lp(P[1], P[2], 0.8), P[2]]), C.topD, aw + 2) + circle(P[2][0] + (P[2][0] - P[1][0]) * 0.14, P[2][1] + (P[2][1] - P[1][1]) * 0.14, aw * 0.56, SKINB, false, 2.6); };
  if (!o.armF && o.cig == null) g += arm(AL) + arm(AR); else if (o.cig != null) g += arm(AL);
  var tor = "M-14 -8 C-18 6 -54 6 -68 20 C-70 50 -58 84 -56 120 C-56 160 -56 190 -54 212 C-20 222 20 222 54 212 C56 190 56 160 56 120 C58 84 70 50 68 20 C54 6 18 6 14 -8 Z";
  g += shape(tor, C.top, true, 3) + P_("M-54 200 C-20 210 20 210 54 200", C.topD, 11) + P_("M-54 212 C-20 222 20 222 54 212", INK, 2.8) + P_("M-22 0 C-14 20 14 20 22 0", C.topD, 10);
  if (C.pocket) g += R(16, 60, 28, 30, C.topD, 2, 4);
  if (o.res > 0) g += rds(DP, o.res, t, 6);
  if (o.res > 0 && !o.noLeg) g += rds(DLEG, o.res * 1.2 - 0.2, t, 5.5);
  if (o.armF) g += arm(AL) + arm(AR);
  if (C.long) g = '<path d="M-44 -84 C-58 -30 -58 20 -48 60 H48 C58 20 58 -30 44 -84 Z" fill="' + C.hair + '" stroke="' + INK + '" stroke-width="2.4"/>' + g;
  g += faceC("M", t, o.face || {});
  if (C.curly) [[-40, -78], [-41, -94], [-33, -108], [-20, -118], [-4, -123], [13, -121], [28, -113], [38, -99], [41, -83]].forEach(function (c) { g += circle(c[0], c[1], 11.5, C.hair, false, 1.8); });
  if (C.curly) g += '<path d="M-38 -84 C-34 -114 30 -118 38 -86 C24 -94 -20 -96 -38 -84 Z" fill="' + C.hair + '"/>';
  if (C.beard) { var m = (o.face || {}).mood; g += '<path d="M-39 -60 C-38 -36 -26 -7 0 -5 C26 -7 38 -36 39 -60 C35 -48 27 -42 15 -42 C6 -46 -6 -46 -15 -42 C-27 -42 -35 -48 -39 -60 Z" fill="' + C.hair + '" stroke="' + INK + '" stroke-width="1.8"/>' + (m === "smile" ? '<path d="M-11 -34 q11 12 22 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' : m === "annoy" || m === "tired" ? P_("M-9 -28 q9 -7 18 0", "#e8a08e", 4) : m === "blow" ? E(0, -31, 6, 5, "#6a2f28", 1.8) : P_("M-8 -32 q8 4 16 0", "#e8a08e", 4)); }
  if (o.cig != null) { g += arm(AR); var hx = AR[2][0] + (AR[2][0] - AR[1][0]) * 0.14, hy = AR[2][1] + (AR[2][1] - AR[1][1]) * 0.14; g += cig(lerp(hx - 2, 4, ck), lerp(hy - 4, -30, ck), 0.55, lerp(-20, 14, ck), 1, t); g += smoke(lerp(hx + 34, 46, ck), lerp(hy - 22, -22, ck), t, 1, 5, 110, 30); }
  if (o.res > 0) { g += rds(DHAIR, o.res * 1.3, t, 5.5); [AL, AR].forEach(function (P) { g += rds([[P[2][0] - 6, P[2][1] + 4], [P[2][0] + 7, P[2][1] + 12], [P[1][0], P[1][1] + 8], [P[1][0] - 4, P[1][1] - 34]], o.res * 1.2, t, 5.5); }); }
  HAIRC = oh; return G(x, y, s, g);
}
function smokeCyc(t) { var p = wrap(t * 0.42, 0, 1); return p < 0.4 ? clamp(p / 0.12) : 1 - clamp((p - 0.4) / 0.12); }

// ── الصالة بالليل: البلكونة يمين، الكنبة والسجادة، وسرير البيبي بعيد ناحية الشمال ──
function sky(t) {
  var s = R(300, 180, 360, 640, NIGHT, 0) + R(300, 520, 360, 120, "#5d5a86", 0, 0, ' opacity=".6"') + R(300, 600, 360, 220, "#8a6a86", 0, 0, ' opacity=".5"');
  for (var i = 0; i < 14; i++) s += dotC(350 + hash(i) * 250, 250 + hash(i + 20) * 230, 1.6 + 1.2 * Math.abs(Math.sin(t * 2 + i)), "#fdf3cf");
  s += circle(408, 312, 26, "#f7e6b0", false, 2.4) + '<circle cx="418" cy="305" r="21" fill="' + NIGHT + '"/>';
  [[340, 590, 60], [396, 540, 54], [446, 610, 50], [500, 560, 62], [560, 600, 60]].forEach(function (b, j) { s += R(b[0], b[1], b[2], 260, "#232c47", 2); for (var q = 0; q < 6; q++) if (hash(j * 7 + q) > 0.35) s += R(b[0] + 10 + (q % 2) * 22, b[1] + 16 + (q >> 1) * 34, 11, 14, Math.sin(t * 0.7 + j * 3 + q) > -0.8 ? "#f2c760" : "#4a4f63", 0); });
  s += line(330, 700, 630, 700, "#15192a", 8); for (i = 0; i < 12; i++) s += line(344 + i * 24, 700, 344 + i * 24, 800, "#15192a", 4); return s;
}
function balcony(t, o) {
  var op1 = ease(o.open || 0), X = 352, W = 252, Y = 236, H = FLN - Y, s = R(X - 14, Y - 14, W + 28, H + 14, "#f4ead4", 3.4, 4);
  s += clipD("M" + X + " " + Y + " H" + (X + W) + " V" + FLN + " H" + X + " Z", sky(t) + (o.out || ""));
  var pane = function (x) { return R(x, Y, W / 2, H, "none", 3) + '<rect x="' + f(x + 5) + '" y="' + (Y + 5) + '" width="' + (W / 2 - 10) + '" height="' + (H - 10) + '" fill="none" stroke="#f4ead4" stroke-width="10"/><rect x="' + f(x + 10) + '" y="' + (Y + 10) + '" width="' + (W / 2 - 20) + '" height="' + (H - 20) + '" fill="#cfe4f2" opacity=".13" stroke="' + INK + '" stroke-width="2"/><path d="M' + f(x + 26) + ' ' + (Y + 150) + ' L' + f(x + 84) + ' ' + (Y + 50) + ' M' + f(x + 26) + ' ' + (Y + 200) + ' L' + f(x + 100) + ' ' + (Y + 74) + '" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>'; };
  s += pane(X) + pane(X + W / 2 - op1 * (W / 2 - 14)) + R(X + W / 2 - op1 * (W / 2 - 14) + 14, 540, 8, 60, "#8a6a4a", 2, 4);
  var b = Math.sin(t * 1.3) * 4;
  s += line(320, 206, 640, 206, "#7a5638", 10) + shape("M602 208 C612 400 " + f(596 + b) + " 620 " + f(604 + b) + " 806 H662 V208 Z", "#8aa79a", true, 3) + P_("M622 214 C628 420 " + f(616 + b) + " 640 " + f(624 + b) + " 800", "#6b897c", 3);
  return s;
}
var SOFP = [], RUGP = [], CRP = [];
(function () { for (var i = 0; i < 16; i++) SOFP.push([-40 + wrap(i * 0.618, 0, 1) * 310, i % 3 ? 690 + 14 * hash(i) : 600 + 60 * hash(i)]); for (i = 0; i < 24; i++) { var a = i * 2.4, r = Math.sqrt((i + 1) / 25); RUGP.push([250 + Math.cos(a) * r * 285, 925 + Math.sin(a) * r * 50]); } for (i = 0; i < 12; i++) CRP.push([-440 + wrap(i * 0.618 + 0.1, 0, 1) * 270, i % 2 ? 612 + 8 * hash(i) : 742 + 12 * hash(i)]); })();
function sofa(t) {
  return R(-86, 560, 400, 200, SOFA, 3.2, 40) + '<rect x="-86" y="560" width="400" height="200" rx="40" fill="url(#hatch)" opacity=".6"/>' + G(20, 650, 1, R(-46, -46, 92, 86, "#e9d3a0", 2.6, 14) + P_("M-30 -30 L30 28 M30 -30 L-30 28", "#c9a95f", 3), -8 + Math.sin(t) * 0.6) + G(214, 652, 1, R(-44, -44, 88, 84, "#7fa39a", 2.6, 14) + circle(0, -2, 20, "#a9c4bb", false, 2), 9) +
    R(-76, 684, 380, 64, "#d98a6e", 3, 18) + R(-80, 738, 388, 70, SOFAD, 3, 14) + '<rect x="-80" y="738" width="388" height="70" rx="14" fill="url(#hatch)" opacity=".6"/>' + R(268, 640, 58, 176, SOFA, 3.2, 26) + R(-60, 806, 18, 20, "#6a452c", 2) + R(270, 814, 18, 18, "#6a452c", 2);
}
function toys(t) { var s = E(500, 948, 40, 9, "#b89b63", 2.4) + line(500, 946, 500, 866, "#8a6a4a", 8); [["#c4532c", 36, 934], ["#e2a33a", 29, 914], ["#7f9a4a", 22, 896], ["#4f7aa0", 16, 880]].forEach(function (q) { s += E(500, q[2], q[1], 10, q[0], 2.6); }); return s + circle(500, 862, 9, "#e9d3a0", false, 2.4) + G(570, 930, 1, circle(0, 0, 24, "#7fb0c4", false, 2.6) + P_("M-22 -6 q22 14 44 0 M-10 -22 q-10 22 4 46", "#f8f2e4", 3.4), Math.sin(t * 0.8) * 8); }
function cribS(t, inner) {
  var x = -450, w = 290, s = R(x, 590, 16, 240, "#a8794a", 2.8, 6) + R(x + w - 16, 590, 16, 240, "#a8794a", 2.8, 6) + R(x + 12, 740, w - 24, 34, "#f8f2e4", 2.6, 8) + (inner || "");
  for (var i = 1; i < 11; i++) s += line(x + 6 + i * 26, 622, x + 6 + i * 26, 780, "#c79a68", 6); return s + R(x + 4, 604, w - 8, 18, "#b98a5a", 2.8, 9) + R(x + 4, 772, w - 8, 22, "#b98a5a", 2.8, 6);
}
// o: open، out (اللي في البلكونة)، dust {sofa, rug, crib}، baby (رسمة)، noSofa
function salon(t, o) {
  o = o || {}; var s = paper() + R(-900, -600, 2140, 1400, "#ecd6b0", 0), i;
  for (i = 0; i < 22; i++) s += line(-880 + i * 96, -600, -880 + i * 96, 660, "#dcc296", 2.4);
  s += R(-900, 660, 2140, 140, "#d6b88a", 2.8); for (i = 0; i < 16; i++) s += R(-880 + i * 130, 680, 108, 98, "none", 2, 4, ' opacity=".5"');
  s += R(-900, FLN, 2140, 700, "#b98e62", 0) + '<rect x="-900" y="800" width="2140" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-900, FLN, 1240, FLN, INK, 3.4); for (i = 0; i < 4; i++) s += line(-900, 852 + i * 60, 1240, 852 + i * 60, "#8f6a44", 2);
  // لوحة ورف وأباجورة
  s += R(60, 250, 116, 146, "#8a5a3a", 3, 4) + R(72, 262, 92, 122, "#f4ead4", 2) + P_("M74 356 L102 316 L122 342 L138 324 L162 356", "#7f9a6a", 7) + circle(138, 292, 12, "#e2a33a", false, 2);
  s += R(210, 330, 96, 12, "#8a5a3a", 2.8, 3) + shape("M236 330 L232 300 H270 L266 330 Z", "#c4532c", false, 2.4) + P_("M250 300 C246 280 230 274 222 278 M251 300 C252 274 262 262 272 264 M250 300 C250 278 246 264 240 256", "#6d8a45", 6);
  s += '<circle cx="-20" cy="450" r="150" fill="url(#glowO)" opacity=".55"/>' + line(-20, 470, -20, 566, "#6a452c", 6) + shape("M-62 474 L-40 408 H0 L22 474 Z", "#f7dfa0", false, 3);
  s += balcony(t, o) + (o.noCrib ? "" : cribS(t, o.inCrib));
  if (!o.noSofa) s += sofa(t);
  s += E(250, 925, 308, 62, "#cda557", 3) + E(250, 921, 308, 60, RUGC, 3) + '<ellipse cx="250" cy="921" rx="276" ry="48" fill="none" stroke="#c4532c" stroke-width="5" stroke-dasharray="16 12"/>';
  var D = o.dust || {}; s += rds(SOFP, D.sofa || 0, t, 6.5) + rds(RUGP, D.rug || 0, t, 6.5) + rds(CRP, D.crib || 0, t, 6.5);
  return s + (o.noToys ? "" : toys(t));
}
var BBX = 190, BBY = 946;
// بوزات البيبي (الـlerp بتاع نقط، مش زوايا)
function bmix(A, B, k) { k = ease(k); var P = {}; for (var j in A) P[j] = lp(A[j], B[j], k); return P; }
var SITP = Object.assign({}, SIT, { elF: [46, -104], haF: [78, -128] }), SITM = Object.assign({}, SIT, { hd: [16, -186], elF: [66, -112], haF: [56, -164] }), SITUP = Object.assign({}, SIT, { elF: [46, -132], haF: [84, -168], elB: [40, -126], haB: [70, -176] });
function babyPlay(x, y, s, t, o) { return E(x + 40 * s, y + 2, 84 * s, 12 * s, "#a88444", 0.1) + baby(x, y, s, bmix(SIT, SITP, 0.5 + 0.5 * Math.sin(t * 3)), t, Object.assign({ smile: 1 }, o || {})); }
function crawlP(t) { var P = {}, a = Math.sin(t * 6) * 16; for (var j in CRAWL) P[j] = CRAWL[j].slice(); P.haF[0] += a; P.elF[0] += a * 0.6; P.haB[0] -= a; P.elB[0] -= a * 0.6; P.knF[0] -= a * 0.7; P.knB[0] += a * 0.7; P.hd[1] += Math.sin(t * 6) * 3; return P; }
// بيبي من قدام نايم على ضهره (الراس فوق). o: sleep, xray 0..1, red 0..1 (التهاب)، br سرعة النفس
function babyFront(x, y, s, t, o) {
  o = o || {}; var g = "", b = 1 + 0.03 * Math.sin(t * (o.br || 4)), up = o.armsUp === 0 ? 0 : 1;
  [-1, 1].forEach(function (d) { g += tube([[d * 50, 330], [d * 100, 400], [d * 66, 470]], 62, ONES) + E(d * 58, 486, 30, 22, SKINB, 3) + tube(up ? [[d * 80, 190], [d * 160, 190], [d * 176, 110]] : [[d * 80, 190], [d * 130, 250], [d * 128, 320]], 48, ONES) + circle(d * (up ? 176 : 128), up ? 84 : 338, 27, SKINB, false, 3); });
  g += '<g transform="translate(0 260) scale(' + f(b * 100) / 100 + ' 1) translate(0 -260)">' + shape("M-70 150 C-120 160 -124 250 -112 330 C-104 390 104 390 112 330 C124 250 120 160 70 150 Z", ONES, true, 3.2) + '</g>';
  if (o.xray > 0) g += op(o.xray, shape("M-86 176 C-60 160 60 160 86 176 C100 230 96 290 84 312 C40 326 -40 326 -84 312 C-96 290 -100 230 -86 176 Z", "#f8ecdf", false, 2.4) + lungs(0, 236, 0.62, 0.5 + 0.5 * Math.sin(t * (o.br || 4)), t, o.red || 0));
  return G(x, y, s, g + faceF(0, -10, 0.92, t, { sleep: o.sleep, smile: o.smile, oh: o.oh }).replace(/<path d="M-110 150 C[^>]*>(<path d="M-110 150 C[^>]*>)?<path d="M-60 160[^>]*>/, ""));
}
// رئتين: k النفس 0..1، red التهاب
function lungs(x, y, s, k, t, red) {
  var z = 0.92 + 0.12 * k, c = mix("#efb7a8", "#d9584a", (red || 0) * (0.7 + 0.3 * Math.sin(t * 6))), g = "";
  g += P_("M0 -118 V-40 M0 -44 L-34 -14 M0 -44 L34 -14", INK, 20) + P_("M0 -118 V-40 M0 -44 L-34 -14 M0 -44 L34 -14", "#e9d9c0", 14); for (var i = 0; i < 5; i++) g += line(-6, -110 + i * 14, 6, -110 + i * 14, "#b9a583", 2.4);
  var lobe = shape("M14 -56 C40 -92 92 -40 100 30 C106 80 92 100 66 92 C44 84 20 76 16 50 Z", c, true, 3.2) + P_("M34 -14 L58 18 L82 34 M58 18 L56 60 M46 2 L38 34", "#a8584a", 4);
  g += '<g transform="scale(' + f(z * 100) / 100 + ')">' + lobe + '<g transform="scale(-1 1)">' + lobe + '</g></g>';
  if (red > 0) [[52, 20], [-60, 44], [66, 66], [-40, -8]].forEach(function (q, i) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(20 + 5 * Math.sin(t * 6 + i)) + '" fill="' + RED + '" opacity="' + f(0.5 * red) + '"/>'; });
  return G(x, y, s, g);
}
// ── جزيئات: nic نيكوتين، gas غاز، bad مادة مسرطنة ──
function atom(x, y, r, c) { return circle(x, y, r, c, false, 2.6) + dotC(x - r * 0.3, y - r * 0.3, r * 0.25, "#fff"); }
function mol(x, y, s, kind, rot) {
  var g = "", i, a, H = [], Q = [], c = kind === "bad" ? "#e0604c" : "#a585c4";
  if (kind === "gas") g = line(-30, 8, 0, -10, INK, 9) + line(0, -10, 32, 8, INK, 9) + atom(-30, 8, 17, "#8cc0de") + atom(0, -10, 20, "#4f86b3") + atom(32, 8, 17, "#8cc0de");
  else {
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3; H.push([-34 + Math.cos(a) * 36, Math.sin(a) * 36]); } for (i = 0; i < 5; i++) { a = i * Math.PI * 0.4 + Math.PI; Q.push([48 + Math.cos(a) * 30, Math.sin(a) * 30]); }
    g += P_(poly(H) + " Z", INK, 9) + P_(poly(Q) + " Z", INK, 9) + line(2, 0, 18, 0, INK, 9); H.concat(Q).forEach(function (q, j) { g += atom(q[0], q[1], 12, j === 4 || j === 8 ? "#4f7aa0" : c); });
    if (kind === "bad") g += line(76, 18, 104, 34, INK, 9) + atom(106, 36, 16, "#f2c14e") + line(106, 36, 128, 12, INK, 8) + atom(130, 10, 13, "#c9402e");
  }
  return G(x, y, s, g, rot || 0);
}
// بيت صغير بقطاع
function houseS(x, y, s, t, col, inner) { return G(x, y, s, R(-110, -130, 220, 190, "#f8f2e4", 3.4, 4) + shape("M-134 -126 L0 -226 L134 -126 Z", col, true, 3.4) + R(-24, -6, 48, 66, "#a8794a", 2.6, 3) + circle(14, 30, 4, "#f2c14e", false, 1.6) + R(-88, -96, 46, 44, "#f7dfa0", 2.6, 3) + R(42, -96, 46, 44, "#f7dfa0", 2.6, 3) + (inner || "")); }
// كوباية عينة
function cupU(x, y, s, t, k) { var top = lerp(80, -40, clamp(k)); return G(x, y, s, clipD("M-84 -100 L-66 110 H66 L84 -100 Z", R(-100, -110, 200, 230, "#eef5f6", 0) + '<path d="M-100 ' + f(top) + ' Q-50 ' + f(top - 8 + 5 * Math.sin(t * 3)) + ' 0 ' + f(top) + ' T100 ' + f(top) + ' V130 H-100 Z" fill="#f0cf5a"/>') + P_("M-84 -100 L-66 110 H66 L84 -100", INK, 4) + R(-96, -128, 192, 32, "#d9694a", 3.2, 8) + R(-52, 14, 104, 58, "#fdfaf3", 2.4, 4) + P_("M-38 34 H38 M-38 50 H16", "#8b8782", 3.4)); }

// رقم في بوكس غامق بمقاس مظبوط
function numB(txt, x, y, k, sz, w) { return pbub(x, y, k, R(-w / 2, -sz * 0.85, w, sz * 1.5, INK, 0, 12) + '<text x="0" y="' + f(sz * 0.24) + '" text-anchor="middle" direction="ltr" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:#fff">' + txt + '</text>'); }
// راس البيبي من الجنب: خد من غير خط، وابتسامة أوضح
babyHead = function (o, t) {
  var g = circle(-10, 4, 11, SKINB, false, 2) + circle(0, 0, 44, SKINB, false, 2.4) + '<path d="M-41 -14 C-40 -46 2 -58 30 -38 C14 -40 -4 -38 -16 -30 C-26 -24 -34 -18 -41 -14 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>' + curl(-2, -46, 1.1);
  g += '<circle cx="14" cy="14" r="9" fill="' + BLUSH + '" opacity=".7"/><path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += P_("M16 -8 q7 6 14 0", INK, 2.6); else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(25, -7, 4.8, 6.4 * bl, INK, 0.1) + dotC(26.5, -9.5, 1.8, "#fff"); }
  return g + (o.smile ? P_("M24 19 q7 8 14 1", "#a8434f", 3.2) : P_("M28 22 q5 1 9 -1", INK, 2.4)) + P_("M19 -21 q6 -4 12 -1", HAIRB, 2.8);
};
// التدخين في البلكونة والرضيع: مشهد لكل سطر (0 لـ23). العالم 640×1045 ونص الكاميرا (320, 522)
var OUTX = 528, OUTY = 452, OUTS = 0.66, INX = 455, INY = 372, INS = 1.03;
function dadOut(t, o) { return manF(OUTX, OUTY, OUTS, DAD, t, Object.assign({ cig: smokeCyc(t), face: { mood: "calm", gx: -0.4 } }, o || {})) + smoke(OUTX + 16, OUTY - 30, t, 1, 6, 130, 20); }
function dadIn(t, o) { return E(INX, INY + 516 * INS, 74, 12, "#8f6a44", 0.1) + manF(INX, INY, INS, DAD, t, Object.assign({ face: { mood: "smile", gx: -1, lid: 0 } }, o || {})); }
var HOLD = [[[96, 104], [40, 128]], [[98, 104], [44, 150]]];
// 0
shot(0, camMove([330, 520, 1.0], [262, 640, 1.28]), function (u, d, t) {
  return salon(t, { out: dadOut(t) }) + babyPlay(BBX, BBY, 1.05, t) + qMark(372, 610, nk(u, 0, "أمان؟"), t, 0.9);
});
// 1: بيطفي السيجارة، يفتح الباب، ويدخل
shot(1, camMove([360, 520, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var off = ease(u / 0.6), op1 = ease((u - cue(1, "والدخان") + 0.3) / 0.6), w = ease((u - cue(1, "ودخلت") + 0.1) / 1.0), s;
  var tray = R(556, 716, 60, 84, "#6a4a34", 2.6, 4) + E(586, 716, 30, 8, "#b9bcc0", 2.4) + (u > 0.5 ? cig(578, 712, 0.42, -28, 0, t, 50) + smoke(596, 700, t, 1 - ease((u - 1.1) / 1), 4, 90, 10) : "");
  var arm = { arms: [ARM0.M, [[lerp(98, 92, off), 96], [lerp(60, 74, off), lerp(-6, 190, off)]]], face: { mood: "calm" } };
  s = salon(t, { open: op1, out: tray + (w <= 0 ? manF(OUTX, OUTY, OUTS, DAD, t, off < 0.98 && u < 0.35 ? { cig: 1 - off } : arm) : "") });
  s += babyPlay(BBX, BBY, 1.05, t);
  if (w > 0) s += manF(lerp(OUTX, INX, w), lerp(OUTY, INY, w), lerp(OUTS, INS, w), DAD, t, { walk: w < 1 ? 1 : 0, arms: [[[96, 104], [lerp(102, 92, w), lerp(202, 170, w)]], ARM0.M], face: { mood: "smile", gx: -1, lid: 0 } });
  return s;
});
// 2: النقط اللي دخلت معاه
shot(2, camMove([330, 540, 1.0], [430, 470, 1.32]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.4), P = []; for (var i = 0; i < 18; i++) P.push([INX + (hash(i) - 0.5) * 130, INY + 20 + hash(i + 9) * 380]);
  return salon(t, { open: 1 }) + babyPlay(BBX, BBY, 1.05, t) + dadIn(t, { res: k }) + fly2([[590, 420], [600, 520], [585, 620]], P, k * (1 - ease((u - 1.7) / 0.4)), t, 6, 30) + qMark(272, 380, nk(u, 2, "شايفه؟"), t, 0.95);
});
// 3: السيجارة من قريب
shot(3, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var s = paper(), i, n = cue(3, "النيكوتين"), cols = ["#8cc0de", "#e2a33a", "#a9bd6a", "#d98c86", "#b9a583", "#7fa39a"];
  s += G(0, 0, 1, '<ellipse cx="410" cy="500" rx="330" ry="380" fill="#ddd8ce" opacity=".5"/>');
  s += smoke(520, 640, t, 1, 9, 480, -190) + smoke(500, 640, t + 1.6, 1, 8, 500, -330);
  for (i = 0; i < 30; i++) { var p = wrap(t * 0.16 + i / 30, 0, 1), k = clamp(u * 2.4 - i * 0.05); s += op(k * Math.sin(p * Math.PI), atom(500 - p * (60 + 380 * hash(i)) + Math.sin(t * 2 + i) * 12, 640 - p * (300 + 230 * hash(i + 7)), 9 + 9 * hash(i + 2), cols[i % 6])); }
  s += cig(60, 760, 5.4, -12, 1, t, 84);
  s += tag("آلاف المواد", 200, 196, nk(u, 3, "آلاف"), RED, 42);
  if (u > n - 0.2) s += pbub(330, 400, (u - n + 0.15) / 0.35, circle(0, 0, 138, "#f8f2e4", false, 4) + '<circle r="138" fill="none" stroke="' + RES + '" stroke-width="7"/>' + mol(-4, -16, 1.25, "nic", 6 * Math.sin(t * 2)) + T("النيكوتين", 0, 92, 38, RES, 900));
  return s;
});
// 4: الهدوم والشعر والإيدين
shot(4, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = nk(u, 4, "هدومك"), b = nk(u, 4, "وشعرك"), c = nk(u, 4, "وجلد"), s = paper() + '<circle cx="180" cy="520" r="330" fill="url(#glowO)" opacity=".35"/>' + E(190, 946, 120, 18, "#d6c8a6", 0.1);
  s += manF(190, 330, 1.18, DAD, t, { res: ease(u / 1.5), face: { mood: "calm", gx: 0.6 } });
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.4 + i / 12, 0, 1), an = i * 2.4; s += op(Math.sin(p * Math.PI), rd(190 + Math.cos(an) * lerp(200, 60, p), 480 + Math.sin(an) * lerp(320, 170, p), 6, t, i)); }
  var weave = ""; for (i = -5; i < 6; i++) weave += P_("M-130 " + i * 26 + " q13 -12 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0", i % 2 ? "#b98f4b" : "#c99f58", 13);
  var hair = ""; for (i = 0; i < 9; i++) hair += P_("M" + (-120 + i * 30) + " 130 C" + (-150 + i * 30) + " 40 " + (-70 + i * 30) + " -20 " + (-110 + i * 32) + " -130", i % 2 ? "#5a3a24" : "#7a5236", 15);
  var skin = R(-140, -140, 280, 280, SKINB, 0) + P_("M-130 -50 Q0 -20 130 -60 M-130 10 Q0 40 130 0 M-130 70 Q0 96 130 60 M-60 -130 Q-40 0 -70 130 M50 -130 Q70 0 40 130", SKINS, 4);
  var pd = function (n) { var P = []; for (var j = 0; j < 9; j++) P.push([(wrap(j * 0.7549 + n, 0, 1) - 0.5) * 170, (wrap(j * 0.5698 + n, 0, 1) - 0.5) * 160]); return P; };
  s += inset(476, 268, 116, a, R(-140, -140, 280, 280, "#d9b06a", 0) + weave + rds(pd(0.1), a / 3, t, 13), DAD.topD) + inset(476, 536, 116, b, R(-140, -140, 280, 280, "#e3c7a2", 0) + hair + rds(pd(0.4), b / 3, t, 13), DAD.hair) + inset(476, 804, 116, c, skin + rds(pd(0.7), c / 3, t, 13), SKINS);
  return s + tag("هدومك", 476, 386, a, INK, 30) + tag("شعرك", 476, 654, b, INK, 30) + tag("إيديك", 476, 922, c, INK, 30);
});
// 5: النفس لحد دقيقة ونص
shot(5, camMove([330, 520, 1.1], [320, 530, 1.02]), function (u, d, t) {
  var c = cue(5, "دقيقة"), s = salon(t, { open: 0 }), n = Math.round(90 * ease((u - cue(5, "لحد") + 0.1) / 1.5)), i;
  s += babyPlay(120, BBY, 0.95, t) + dadIn(t, { res: 1, arms: [[[96, 104], [70, 180]], ARM0.M], face: { mood: "blow", gx: -0.8, lid: 0 } });
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.3 + i / 12, 0, 1), x = INX - 14 - p * 300, y = INY - 28 + p * p * 260 + Math.sin(i * 3 + t * 2) * 16 * p; s += op(0.9 * Math.sin(Math.min(1, p + 0.12) * Math.PI), circle(x, y, 9 + p * 30, "#e2ded6", false, 1.8)) + (i % 2 ? op(Math.sin(p * Math.PI), rd(x + 4, y, 7, t, i)) : ""); }
  var k = pop(nk(u, 5, "لحد")); if (k > 0) s += G(168, 250, k, circle(5, 7, 104, INK, false, 0) + circle(0, 0, 104, "#f8f2e4", false, 4) + P_("M0 -84 A84 84 0 " + (n > 45 ? 1 : 0) + " 1 " + f(84 * Math.sin(n / 90 * 6.27)) + " " + f(-84 * Math.cos(n / 90 * 6.27)), ORANGE, 15) + T(ar(n), 0, 14, 62, INK, 900) + T("ثانية", 0, 50, 30, INK, 800));
  return s;
});
// 6: الدخان بيختفي والبقايا بتفضل
shot(6, camPush(300, 560, 1.0, 1.1), function (u, d, t) {
  var g = 1 - ease((u - cue(6, "الدخان") + 0.1) / 0.8), s = salon(t, { dust: { sofa: ease(u / 1.2), rug: ease(u / 1.4) } }), i;
  s += op(g * 0.95, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return circle(40 + hash(i) * 520 + Math.sin(t + i) * 22, 430 + hash(i + 4) * 330, 54 + 34 * hash(i + 8), "#d9d6d0", false, 1.8).replace("<circle", '<circle opacity=".62"'); }).join(""));
  return s + tag("التدخين التالت", 300, 480, nk(u, 6, "التدخين"), RES, 50) + (g < 0.3 ? ring(120, 700, 74, t, ease((u - cue(6, "يختفي.")) / 0.5)) : "");
});
// 7: من هدومه للكنبة للسجادة لسرير البيبي
shot(7, function (u, d) { var k = ease((u - cue(7, "والسجادة") - 0.15) / 1.1), z = ease(u / 1.4); return [lerp(lerp(350, 280, z), -230, k), lerp(540, 600, k), lerp(1.02, 1.12, k)]; }, function (u, d, t) {
  var a = ease((u - cue(7, "بتتنقل") + 0.1) / 1.2), b = ease((u - cue(7, "والسجادة") + 0.45) / 0.9), c = ease((u - cue(7, "وسرير") + 0.5) / 0.9);
  var src = DP.map(function (q) { return [INX + q[0] * INS, INY + q[1] * INS]; });
  var s = salon(t, { dust: { sofa: a > 0.98 ? 1 : 0, rug: b > 0.98 ? 1 : 0, crib: c > 0.98 ? 1 : 0 }, inCrib: G(-310, 742, 1, circle(-60, -14, 9, "#e9d3a0", false, 2) + circle(-26, -14, 9, "#e9d3a0", false, 2) + circle(-44, -26, 21, "#d9b887", false, 2.6) + dotC(-50, -28, 2.4, INK) + dotC(-38, -28, 2.4, INK)) });
  s += dadIn(t, { res: 1, face: { mood: "calm", gx: -1 } });
  if (a < 0.99) s += fly2(src, SOFP, a, t, 6.5, 70); if (b < 0.99) s += fly2(src, RUGP, b, t, 6.5, 40); if (c > 0 && c < 0.99) s += fly2(SOFP, CRP, c, t, 6.5, 110);
  return s + G(-310, 470, 1, line(0, -400, 0, 0, INK, 2.4) + line(-70, 0, 70, 0, "#8a5a3a", 6) + [-66, 0, 66].map(function (x, i) { return line(x, 0, x, 40, INK, 2) + star(x, 60 + 4 * Math.sin(t * 2 + i), 22, ["#e2a33a", "#8dbfd0", "#c8755a"][i], 10 * Math.sin(t * 2 + i)); }).join(""), 3 * Math.sin(t * 1.5));
});
// 8: التفاعل على السطح
shot(8, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var g = cue(8, "غاز"), m = cue(8, "ويكوّن"), k = ease((u - g + 0.1) / (m - g)), b = u > m, s = paper() + R(-600, -600, 1840, 1300, "#e4eef2", 0, 0, ' opacity=".7"'), i;
  for (i = 0; i < 7; i++) s += P_("M-100 " + (790 + i * 46) + " " + Array(16).join("q30 -34 60 0 t60 0 "), i % 2 ? SOFAD : SOFA, 40);
  s += P_("M-100 768 " + Array(16).join("q30 -34 60 0 t60 0 "), INK, 3) + T("نسيج الكنبة", 320, 985, 38, "#fdf3e2", 900);
  if (!b) s += mol(300, 690 + 3 * Math.sin(t * 3), 1.7, "nic", -4) + tag("نيكوتين لازق", 250, 850, nk(u, 8, "اللازق"), RES, 34);
  for (i = 0; i < 5; i++) s += op(0.75, mol(wrap(i * 150 + t * 34, -80, 720), 220 + 120 * hash(i) + 14 * Math.sin(t * 2 + i), 0.75, "gas", 20 * Math.sin(t + i)));
  if (!b && k > 0) s += mol(lerp(540, 450, k), lerp(240, 620, k), 1.35, "gas", 40 * k);
  s += tag("غاز في الهوا", 420, 200, nk(u, 8, "غاز"), BLUE, 36);
  if (b) { var e = clamp((u - m) / 0.5); s += '<circle cx="330" cy="660" r="' + f(330 * ease(e)) + '" fill="url(#glowO)" opacity="' + f(1.2 - e * 0.6) + '"/>'; if (e < 1) for (i = 0; i < 12; i++) { var a = i * 0.5236; s += line(330 + Math.cos(a) * (90 + 120 * e), 650 + Math.sin(a) * (90 + 120 * e), 330 + Math.cos(a) * (120 + 170 * e), 650 + Math.sin(a) * (120 + 170 * e), RED, 7 * (1 - e) + 1); } s += mol(280, 660 + 5 * Math.sin(t * 4), 1.8 * pop((u - m) / 0.4), "bad", 4 * Math.sin(t * 3)) + warnSign(320, 400, 1.7, t) + tag("ممكن تبقى مسرطنة", 320, 850, (u - cue(8, "مسرطنة.") + 0.3) / 0.35, RED, 38); }
  return s;
});
// 9: البوتاجاز
shot(9, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1300, "#dfe7e0", 0), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 5; j++) s += R(-60 + i * 92, 180 + j * 92, 86, 86, (i + j) % 4 ? "#eef2ea" : "#c9d8cd", 1.8, 4);
  s += R(-600, 650, 1840, 26, "#8a6a4a", 3) + R(-600, 676, 1840, 700, "#c9b48a", 3) + line(20, 676, 20, 1200, INK, 3) + line(620, 676, 620, 1200, INK, 3) + R(90, 640, 460, 500, "#e9e6de", 3.6, 12) + R(90, 640, 460, 34, "#4a4642", 3, 8) + R(130, 790, 380, 220, "#3a3632", 3.4, 14) + R(160, 816, 320, 150, "#5a4a3c", 2.6, 8) + R(150, 770, 340, 12, "#b9bcc0", 2.6, 6);
  [160, 240, 320, 400, 480].forEach(function (x, i) { s += circle(x, 716, 20, "#4a4642", false, 2.8) + line(x, 716, x + 12 * Math.cos(i === 1 ? 0 : -1.57), 716 + 12 * Math.sin(i === 1 ? 0 : -1.57), "#fff", 4); });
  s += R(230, 616, 180, 16, "#4a4642", 2.6, 6); for (i = 0; i < 11; i++) { var h = 40 + 12 * Math.sin(t * 13 + i * 2); s += shape("M" + (230 + i * 17) + " 616 Q" + (224 + i * 17) + " " + f(616 - h * 0.6) + " " + (238 + i * 17) + " " + f(616 - h) + " Q" + (252 + i * 17) + " " + f(616 - h * 0.6) + " " + (246 + i * 17) + " 616 Z", i % 2 ? "#4f9ad0" : "#7cc0e8", false, 1.8); }
  s += R(170, 556, 300, 10, "#3a3632", 2.4, 4) + R(210, 420, 220, 136, "#c8553c", 3.4, 14) + '<rect x="210" y="420" width="220" height="136" rx="14" fill="url(#hatch)" opacity=".6"/>' + R(180, 450, 34, 16, "#3a3632", 2.4, 8) + R(426, 450, 34, 16, "#3a3632", 2.4, 8) + G(320, 412 - Math.abs(Math.sin(t * 9)) * 5, 1, R(-118, -12, 236, 18, "#d9745c", 3, 9) + circle(0, -22, 11, "#3a3632", false, 2.4)) + smoke(320, 392, t, 0.45, 4, 130, 16);
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.24 + i / 9, 0, 1), sd = i % 2 ? 1 : -1; s += op(clamp(u * 2 - i * 0.12) * Math.sin(p * Math.PI), mol(320 + sd * (150 + 90 * p + 14 * Math.sin(t * 2 + i)), 580 - p * 400, 0.85, "gas", 60 * p)); }
  return s + tag("نفس الغاز", 320, 210, (u - 0.3) / 0.35, BLUE, 44);
});
// 10: البيبي في وسط البقايا
shot(10, camMove([330, 540, 1.0], [250, 740, 1.42]), function (u, d, t) {
  var s = salon(t, { dust: { sofa: 1, rug: 1 } }) + dadIn(t, { res: 0.8, face: { mood: "calm", gx: -1 } }) + '<ellipse cx="' + (BBX + 30) + '" cy="850" rx="220" ry="170" fill="url(#glowO)" opacity="' + f(0.5 + 0.2 * Math.sin(t * 4)) + '"/>';
  for (var i = 0; i < 12; i++) { var a = i * 0.5236 + t * 0.5; s += rd(BBX + 30 + Math.cos(a) * 170, 850 + Math.sin(a) * 118, 7, t, i); }
  return s + babyPlay(BBX, BBY, 1.05, t, { smile: 1 });
});
// 11: بيحبي ويلمس، وبعدين إيده في بقه
shot(11, camMove([200, 800, 1.42], [300, 800, 1.62]), function (u, d, t) {
  var m = cue(11, "وبعدها"), x = lerp(120, 262, clamp(u / m)), k = clamp((u - m + 0.05) / 0.45), h = clamp((u - cue(11, "يحط") + 0.1) / 0.45), s = salon(t, { dust: { sofa: 1, rug: 1 }, noToys: 1 });
  var P = k <= 0 ? crawlP(t) : bmix(bmix(CRAWL, SITP, k), SITM, h), bx = x + (k <= 0 ? 0 : 0);
  s += E(bx, BBY + 2, 110, 12, "#a88444", 0.1) + baby(bx, BBY, 1.05, P, t, { smile: h < 0.5 });
  var H = [bx + P.haF[0] * 1.05, BBY + P.haF[1] * 1.05]; s += rds([[H[0] - 5, H[1] - 5], [H[0] + 7, H[1] - 2], [H[0], H[1] + 8], [H[0] - 9, H[1] + 5], [H[0] + 5, H[1] + 7]], ease(u / 1.1), t, 5);
  if (h > 0.9) for (var i = 0; i < 6; i++) { var a = -1.15 + i * 0.46; s += line(H[0] + 6 + Math.cos(a) * 60, H[1] + Math.sin(a) * 60, H[0] + 6 + Math.cos(a) * 78, H[1] + Math.sin(a) * 78, RED, 5); }
  return s;
});
// 12: نفس البيبي أسرع
shot(12, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var s = paper() + R(320, -600, 920, 2300, "#f4d6c0", 0, 0, ' opacity=".55"') + line(320, 110, 320, 1100, INK, 3.4), wa = 1.6, wb = 4.4, g = nk(u, 12, "وجسمه");
  s += clipD("M-20 110 H318 V520 H-20 Z", manF(160, 262, 0.95, DAD, t, { noLeg: 1, face: { mood: "calm", lid: 0 } })) + clipD("M322 110 H700 V520 H322 Z", babyFront(482, 296, 0.72, t, { smile: 1, br: wb }));
  s += R(14, 470, 292, 290, "#f8f2e4", 3.2, 16) + R(336, 470, 292, 290, "#f8f2e4", 3.2, 16) + lungs(160, 628, 1.12, 0.5 + 0.5 * Math.sin(t * wa), t, 0) + lungs(482, 634, 0.8, 0.5 + 0.5 * Math.sin(t * wb), t, 0);
  s += R(14, 780, 292, 100, "#26302f", 3, 12) + R(336, 780, 292, 100, "#26302f", 3, 12) + trace(28, 830, 264, function (q) { return -28 * Math.sin(q * 10 + t * wa); }, "#8fd0a0", 6) + trace(350, 830, 264, function (q) { return -28 * Math.sin(q * 27 + t * wb); }, "#ff9a6a", 6);
  s += T("إنت", 160, 936, 42, INK, 900) + T("البيبي", 482, 936, 42, INK, 900) + tag("الضعف وأكتر", 482, 764, nk(u, 12, "بمرتين"), RED, 32);
  return s + tag("جسمه لسه بيتكوّن", 320, 1000, g, ORANGE, 32);
});
// 13: باحثة بتاخد مسحة
shot(13, camMove([320, 540, 1.0], [270, 600, 1.16]), function (u, d, t) {
  var LAB = { top: "#f3efe4", topD: "#d9d2c0", pant: "#6f7f9a", hair: "#2f2a2a", shoe: "#5a4a40", long: 1, pocket: 1 }, w = Math.sin(t * 5) * 16, s = salon(t, { dust: { sofa: 1 }, noToys: 1 });
  s += manF(430, 372, 1.0, LAB, t, { armF: 1, arms: [[[112, 120], [168 - w * 0.6, 208]], [[92, 104], [60, 150]]], face: { mood: "calm", gx: -1, lid: 0 } });
  s += R(462, 498, 62, 74, "#a8794a", 2.8, 5) + R(468, 508, 50, 60, "#fdfaf3", 2, 2) + P_("M476 524 H508 M476 538 H508 M476 552 H496", "#8b8782", 3);
  s += line(262 + w * 0.6, 590, 210 + w, 676, "#e9d3a0", 7) + E(208 + w, 680, 10, 16, "#fdfaf3", 2.4) + rds([[204 + w, 676], [212 + w, 684], [207 + w, 690]], ease(u / 1.2), t, 4);
  s += baby(80, BBY + 6, 0.82, SIT, t, { smile: 1 });
  return s + inset(150, 300, 116, (u - 0.7) / 0.35, R(-130, -130, 260, 260, "#e4eef2", 0) + G(0, 10, 2.6, line(30, -60, 0, 0, "#e9d3a0", 9) + E(0, 4, 17, 26, "#fdfaf3", 2)) + rds([[-20, 4], [14, 26], [-6, 48], [18, -6], [-14, 28], [4, 8]], ease((u - 0.8) / 1), t, 11), BLUE);
});
// 14: خمس لسبع مرات
shot(14, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var k = ease((u - cue(14, "أعلى") + 0.1) / 1.4), a = pop((u - 0.05) / 0.35), c = pop((u - cue(14, "غير") + 0.25) / 0.35), s = paper(), i;
  s += line(20, 712, 620, 712, INK, 4);
  s += op(c, G(480, 890, 0.72, houseS(0, 0, 1, t, "#8fb08a", heart(0, -58, 0.8, "#8fb08a")))) + G(170, 890, 0.72 * a, houseS(0, 0, 1, t, SOFA, rds([[-70, -20], [60, -20], [-50, 20], [78, 30], [-84, 40], [20, -70], [-10, -110]], 1, t, 8)) + G(166, -34, 0.34, manF(0, -180, 1, DAD, t, { cig: smokeCyc(t) })));
  var h1 = 70, B0 = 712, y7 = B0 - h1 * 7;
  s += barC(480, B0, 130, h1, "#8fb08a", ease((u - cue(14, "بيوت") - 0.1) / 0.5)) + barC(170, B0, 130, h1 * 5, RES, k) + (k > 0.7 ? op((k - 0.7) * 3.3, '<rect x="105" y="' + y7 + '" width="130" height="' + h1 * 2 + '" fill="' + RES + '" opacity="' + f(0.38 + 0.12 * Math.sin(t * 4)) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 7"/>') : "");
  s += rds([[130, 640], [204, 590], [150, 530], [196, 470], [136, 430], [182, 680]], k, t, 9);
  s += numB("٥–٧×", 440, 370, nk(u, 14, "خمس"), 88, 270) + T("بيدخنوا بره", 170, 985, 34, INK, 900) + op(c, T("مش مدخنين", 480, 985, 34, INK, 900));
  return s + op(ease((u - cue(14, "لسبع") - 0.3) / 0.4), T("دراسة صغيرة: ٤٩ رضيع", 440, 480, 28, "#6b6258", 800));
});
// 15: العينة
shot(15, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 500, "#cfd8d6", 0) + line(-600, 860, 1240, 860, INK, 3.4), k = ease(u / 0.8), b = nk(u, 15, "بول");
  s += E(470, 860, 110, 16, "#a9b5b2", 0.1) + baby(478, 862, 1.05, SIT, t, { smile: 1 }) + E(150, 860, 90, 12, "#a9b5b2", 0.1) + cupU(150, 732, 1.12, t, k);
  s += inset(300, 370, 172, (u - 0.35) / 0.35, R(-190, -190, 380, 380, "#f5dc7c", 0) + [0, 1, 2, 3, 4, 5].map(function (i) { return op(0.5, circle(-150 + wrap(i * 60 + t * 20, 0, 320), -120 + 230 * hash(i), 10 + 8 * hash(i + 3), "#fbeeb4", false, 1.4)); }).join("") + mol(-50, -40, 1.05, "nic", 16 * Math.sin(t)) + mol(50, 66, 0.9, "nic", -20 + 14 * Math.sin(t * 1.2)), RES) + line(196, 508, 158, 640, INK, 4, ' stroke-dasharray="10 8"');
  return s + tag("أثر النيكوتين", 290, 566, (u - 0.7) / 0.35, RES, 38);
});
// 16: درع بس فيه شروخ
shot(16, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(16, "أحسن"), c = nk(u, 16, "حماية"), sw = ease((u - a + 0.2) / 0.6), s = paper(), i, bars = [["جوه", 300, RED, 0], ["بره", 66, "#e2a33a", a - 0.4], ["من غير", 11, "#8fb08a", a + 0.4]];
  s += R(40, 130, 560, 370, "#f8f2e4", 3.4, 18) + T("كمية البقايا", 320, 178, 32, INK, 900) + line(80, 450, 560, 450, INK, 3.4);
  bars.forEach(function (q, j) { var x = 480 - j * 160; s += barC(x, 450, 90, q[1] * 0.8, q[2], ease((u - q[3]) / 0.6)) + T(q[0], x, 487, 30, INK, 900); });
  var P = "M320 560 C400 596 466 600 500 596 C512 760 454 900 320 976 C186 900 128 760 140 596 C174 600 240 596 320 560 Z";
  s += shape(P, "#bcd5c4", true, 5) + clipD(P, '<ellipse cx="320" cy="760" rx="150" ry="170" fill="#f8f2e4" opacity=".7"/>' + babyFront(320, 716, 0.5, t, { smile: 1 }));
  if (c > 0) { var k = ease(c / 2); s += P_("M186 640 l34 26 l-14 26 l40 34", INK, 6 * k) + P_("M476 690 l-40 18 l12 28 l-44 22", INK, 6 * k) + P_("M212 850 l34 -20 l14 14 l28 -24", INK, 6 * k); }
  for (i = 0; i < 14; i++) { var p = wrap(t * 0.4 + i / 14, 0, 1), sd = i % 2 ? 1 : -1, y = 620 + 260 * hash(i), thru = c > 0 && i % 3 === 0, x = 320 + sd * (thru ? lerp(330, 110, p) : p < 0.55 ? lerp(330, 196, p / 0.55) : lerp(196, 300, (p - 0.55) / 0.45)); s += op(Math.sin(p * Math.PI), rd(x, y - (thru ? 0 : Math.max(0, p - 0.55) * 90), 8, t, i)); }
  return s;
});
// 17: الصدر، وبعدين النوم
shot(17, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var n = cue(17, "والموت") - 0.25;
  if (u < n) { var x = ease((u - 0.8) / 0.8), r = ease((u - cue(17, "خطر") + 0.1) / 0.6), s = paper() + '<circle cx="320" cy="560" r="420" fill="url(#glowO)" opacity="' + f(0.3 + 0.3 * r) + '"/>' + babyFront(320, 370, 1.12, t, { xray: x, red: r, br: 6 }), i; s += smoke(60, 640, t, 1, 7, 420, 90) + smoke(580, 640, t + 1, 1, 7, 420, -90); for (i = 0; i < 8; i++) { var p = wrap(t * 0.35 + i / 8, 0, 1); s += op(Math.sin(p * Math.PI) * x, rd(320 + (i % 2 ? 1 : -1) * lerp(280, 30, p), lerp(300 + 200 * hash(i), 600, p), 8, t, i)); } return s + tag("التهابات الصدر", 320, 960, nk(u, 17, "التهابات"), RED, 44); }
  var g = paper() + R(-600, -600, 1840, 2300, "#2f3b5c", 0) + windowN(230, 130, 180, 150, t) + R(110, 330, 420, 660, "#a8794a", 4, 26) + R(136, 356, 368, 608, "#f3efe4", 3, 14);
  g += babyFront(320, 540, 0.72, t, { sleep: 1, br: 1.6 }); for (var j = 0; j < 9; j++) g += line(110, 390 + j * 68, 136, 390 + j * 68, "#6a4a30", 7) + line(504, 390 + j * 68, 530, 390 + j * 68, "#6a4a30", 7);
  return g + '<rect x="98" y="318" width="444" height="684" rx="34" fill="none" stroke="' + RED + '" stroke-width="' + f(8 + 5 * Math.sin(t * 5)) + '" opacity=".85"/>' + warnSign(536, 330, 1.3, t);
});
// 18: مش على نفس السرير
shot(18, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var k = nk(u, 18, "أوعى"), e = (u - cue(18, "نفس") + 0.1) / 0.35, s = roomBed(t, {});
  s += manF(BMX, BNY, 0.98, DAD, t, { res: 1, noLeg: 1, face: { mood: "calm", lid: 1 } }) + quilt(BMX, 520, 250, "#6f86a8", "#536a8c", t, {}) + babyFront(BW, 440, 0.5, t, { sleep: 1, br: 2 });
  for (var i = 0; i < 12; i++) { var p = wrap(t * 0.33 + i / 12, 0, 1); s += op(Math.sin(p * Math.PI), (i % 2 ? "" : circle(BMX + 20 + p * 220, 372 - 60 * Math.sin(p * 3) + 30 * p, 10 + 12 * p, "#e2ded6", false, 1.6)) + rd(BMX + 30 + p * 210, 380 - 50 * Math.sin(p * 3) + 40 * hash(i), 6.5, t, i)); }
  s += bedEnd() + crossMark(330, 560, 2.5, k);
  return s + pbub(320, 812, e, R(-256, -130, 512, 270, INK, 0, 24, ' opacity=".9" transform="translate(6 8)"') + R(-256, -130, 512, 270, "#f8f2e4", 4, 24) + G(-120, 0, 1, R(-100, -96, 200, 176, "#a8794a", 3.4, 16) + R(-86, -82, 172, 148, "#fdfaf3", 2.6, 8) + babyFront(0, -34, 0.23, t, { sleep: 1, br: 2 })) + T("سرير لوحده", 132, 34, 40, OLIVE, 900) + G(132, -52, 0.8, check(0, 0, 1)));
});
// 19: يغيّر ويغسل
shot(19, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var w = cue(19, "واغسل") - 0.15, s = paper(), i;
  if (u < w) {
    var k = ease((u - cue(19, "غيّر") + 0.1) / 0.5); s += R(-600, -600, 1840, 1480, "#e3e6d6", 0) + R(-600, 880, 1840, 500, "#b98e62", 0) + line(-600, 880, 1240, 880, INK, 3.4) + R(380, 200, 270, 690, "#a8794a", 3.6, 8) + R(396, 216, 238, 650, "#6a4a34", 2.6) + line(396, 270, 634, 270, "#d9c39a", 8);
    ["#8dbfd0", "#c8755a", "#8fb08a", "#e9d3a0"].forEach(function (c, j) { if (j === 2 && k > 0.3) return; s += G(430 + j * 56, 270, 1, P_("M0 0 v14", INK, 3) + shape("M-22 22 L0 12 L22 22 L24 150 H-24 Z", c, true, 2.6), 2 * Math.sin(t * 2 + j)); });
    s += E(210, 900, 90, 14, "#8f6a44", 0.1) + manF(210, 350, 1.06, k < 0.5 ? DAD : CLEAN, t, { res: k < 0.5 ? 1 - k * 0.6 : 0, arms: [ARM0.M, ARM0.M], face: { mood: k > 0.5 ? "smile" : "calm" } });
    s += shape("M430 800 L446 960 H590 L606 800 Z", "#d9c39a", true, 3.4) + (k > 0 ? G(lerp(210, 518, k), lerp(480, 812, k) - 160 * Math.sin(k * Math.PI), 1, shape("M-56 -30 C-20 -44 30 -44 56 -26 L50 26 C10 40 -30 36 -54 24 Z", DAD.top, true, 3) + rds([[-30, -8], [6, -18], [30, 4], [-8, 12], [40, -14]], 1, t, 7), 200 * k) : "") + shape("M424 800 H612 V826 H424 Z", "#c4a978", false, 3.2);
    if (k > 0.9) s += sparkle(210, 460, t, 1, 6, 120); return s;
  }
  var v = u - w; for (i = 0; i < 8; i++) for (var j = 0; j < 12; j++) s += R(-20 + i * 88, 90 + j * 88, 84, 84, (i * 3 + j) % 5 ? "#e4eef0" : "#cfe0e4", 1.6, 4);
  s += R(130, 130, 380, 430, "#a8794a", 4, 22) + R(148, 148, 344, 394, "#d5e7ec", 3, 12) + clipD("M148 148 H492 V542 H148 Z", manF(320, 400, 1.45, CLEAN, t, { noLeg: 1, face: { mood: "calm", lid: Math.sin(t * 3) > 0 ? 1 : 0 } }) + [0, 1, 2, 3, 4, 5].map(function (i) { return dropS(272 + i * 20, 300 + wrap(t * 90 + i * 37, 0, 90), 0.3, "#bfe0ec"); }).join("") + P_("M170 330 L270 190 M190 400 L330 200", "#fff", 7, ' opacity=".5"'));
  s += P_("M320 640 V600 Q320 576 350 576 H372", INK, 30) + P_("M320 640 V600 Q320 576 350 576 H372", "#b9bcc0", 23) + R(364, 574, 24, 22, "#b9bcc0", 2.8, 4) + '<rect x="366" y="596" width="20" height="190" fill="#9fd0e6" opacity=".85"/>' + shape("M70 760 H570 C560 900 480 960 320 960 C160 960 80 900 70 760 Z", "#fdfaf3", true, 4) + E(320, 766, 236, 34, "#d5e7ec", 3);
  var hb = Math.sin(t * 9) * 8; s += tube([[70, 900], [200, 780], [322 + hb, 700]], 50, CLEAN.top) + tube([[620, 900], [540, 790], [420 - hb, 712]], 50, CLEAN.top) + E(344 + hb, 694, 46, 30, SKINB, 3.2) + E(400 - hb, 706, 46, 30, SKINB, 3.2);
  for (i = 0; i < 9; i++) s += circle(320 + hash(i) * 110 + hb, 666 + hash(i + 4) * 60, 9 + 10 * hash(i + 2), "#fff", false, 1.8);
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.8 + i / 9, 0, 1); s += op((1 - p) * (1.3 - v * 0.35), rd(330 + hash(i) * 90 + p * 20 * (i % 2 ? 1 : -1), 720 + p * 70, 7, t, i)); }
  return s;
});
// 20: العربية
shot(20, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1420, "#d5e7ec", 0), i, b = Math.sin(t * 9) * 2; s += circle(520, 250, 46, "#f2c14e", false, 3);
  for (i = 0; i < 6; i++) { var x = wrap(i * 190 - t * 110, -200, 940); s += R(x - 10, 660, 20, 150, "#8a6a4a", 2.6) + circle(x, 610, 66, i % 2 ? "#a9bd6a" : "#8fb08a", true, 3); }
  s += R(-600, 810, 1840, 700, "#8b8782", 0) + line(-600, 810, 1240, 810, INK, 3.4); for (i = 0; i < 6; i++) s += R(wrap(i * 170 - t * 330, -200, 820), 930, 90, 14, "#f8f2e4", 0, 4);
  var g = shape("M-262 30 C-266 -30 -240 -56 -180 -64 L-126 -168 C-116 -186 -100 -192 -80 -192 H70 C96 -192 110 -184 124 -164 L176 -72 C230 -64 262 -50 266 0 V52 H-262 Z", "#c8755a", true, 4);
  var win = "M-150 -68 L-104 -154 C-100 -162 -92 -166 -80 -166 H66 C82 -166 90 -162 98 -150 L146 -68 Z"; g += shape(win, "#e9f2f4", false, 3.4);
  // العربية ماشية يمين: السواق قدام، وكرسي البيبي الفاضي ورا
  g += clipD(win, G(76, -104, 2.3, (function () { var o = HAIRC; HAIRC = DAD.hair; var q = headR({ who: "nw" }, 0); HAIRC = o; return q; })()) + shape("M36 -64 C40 -90 104 -92 116 -64 Z", CLEAN.top, false, 3) + R(-118, -132, 22, 80, "#6f86a8", 2.8, 8) + shape("M-104 -124 C-70 -140 -44 -120 -46 -90 L-50 -56 H-100 Z", "#e9d3a0", true, 3)) + line(4, -166, 4, -68, INK, 9);
  var bl = 0.55 + 0.45 * Math.abs(Math.sin(t * 3)); g += '<g opacity="' + f(bl * ease((u - cue(20, "حتى") + 0.1) / 0.4)) + '"><circle cx="-72" cy="-106" r="19" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="7 5"/><path d="M-90 -66 Q-72 -96 -54 -66" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="7 5"/></g>';
  g += line(4, -60, 4, 46, INK, 2.6) + R(20, -40, 30, 9, "#f8f2e4", 2, 4) + R(-140, -40, 30, 9, "#f8f2e4", 2, 4) + E(254, -14, 13, 17, "#f7e6b0", 2.6) + R(-268, -30, 16, 32, RED, 2.4, 4);
  [-160, 160].forEach(function (x) { g += circle(x, 54, 50, "#2f2c2a", false, 4) + circle(x, 54, 26, "#b9bcc0", false, 3) + [0, 1, 2, 3].map(function (q) { var a = q * 1.57 + t * 9; return line(x, 54, x + 24 * Math.cos(a), 54 + 24 * Math.sin(a), INK, 3.4); }).join(""); });
  return s + G(310, 790 + b, 1.12, g) + noSmoke(320, 340, 1.75, (u - 0.7) / 0.35, t);
});
// 21: يرمي العلبة، والدكتور يساعده
shot(21, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var n = cue(21, "والدكتور") - 0.2, s;
  if (u < n) {
    var k = ease((u - cue(21, "تبطّل،") + 0.5) / 0.6); s = salon(t, { noCrib: 1, noSofa: 1, noToys: 1 }) + mama4(110, 960, 1.24, t, { hold: 1, smile: 1 });
    s += manF(440, 392, 1.05, CLEAN, t, { arms: [[[106, 96], [lerp(120, 134, k), lerp(110, 150, k)]], ARM0.M], face: { mood: "smile", gx: -0.8, lid: 0 } });
    s += G(300, lerp(556, 860, k), 1.15, R(-26, -36, 52, 72, "#fdfaf3", 3, 5) + shape("M-26 -36 H26 V-4 L0 14 L-26 -4 Z", RED, false, 2.6) + cig(-14, -34, 0.4, -90, 0, t, 60) + cig(4, -34, 0.4, -90, 0, t, 60), 140 * k) + shape("M236 836 L250 1000 H350 L364 836 Z", "#8b9a9a", true, 3.4) + R(228, 820, 144, 20, "#a9b5b2", 3, 8);
    return s + (k > 0.95 ? sparkle(300, 790, t, 1, 6, 90) : "");
  }
  var DOC = { top: "#f3efe4", topD: "#d9d2c0", pant: "#6f9f94", hair: "#8d8a86", shoe: "#3a3632", pocket: 1 }, v = u - n;
  s = paper() + R(-600, -600, 1840, 1440, "#dfe9e4", 0) + R(-600, 840, 1840, 500, "#c9b48a", 0) + line(-600, 840, 1240, 840, INK, 3.4) + R(230, 170, 180, 130, "#f8f2e4", 3, 6) + lungs(320, 245, 0.42, 0.5 + 0.5 * Math.sin(t * 2), t, 0);
  s += manF(170, 390, 1.0, DOC, t, { armF: 1, arms: [ARM0.M, [[108, 104], [142, 148 + 6 * Math.sin(t * 7)]]], face: { mood: "smile", gx: 1, lid: 0 } }) + G(170, 390, 1, P_("M-24 8 C-26 60 -14 84 0 90 M24 8 C26 60 14 84 0 90", "#444", 5) + circle(0, 98, 11, "#b9bcc0", false, 2.6));
  s += manF(476, 390, 1.0, CLEAN, t, { armF: 1, arms: [[[108, 104], [142, 148 + 6 * Math.sin(t * 7)]], ARM0.M], face: { mood: "smile", gx: -1, lid: 0 } });
  return s + heart(323, 440 - 6 * Math.abs(Math.sin(t * 4)), 1.7 * pop(v / 0.35), "#8fb08a");
});
// ── سينما ──
function cinema(t, o) {
  var fl = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 3.7), s = paper() + R(-600, -600, 1840, 2300, "#3a2430", 0), i, j;
  for (i = 0; i < 16; i++) s += line(-60 + i * 50, 100, -60 + i * 50, 700, "#52323f", 12);
  s += '<path d="M90 470 L-120 1100 H760 L550 470 Z" fill="#fdf3cf" opacity="' + f(0.13 * fl) + '"/>' + R(70, 180, 500, 290, "#1c1418", 4, 10) + R(84, 194, 472, 262, mix("#d5e7ec", "#fdf6df", fl), 2.4, 4);
  s += clipD("M84 194 H556 V456 H84 Z", circle(440, 270, 34, "#f2b84e", false, 3) + shape("M60 470 L190 320 L270 400 L370 290 L580 470 Z", "#8fb08a", true, 3) + G(wrap(t * 60, 60, 620), 400, 1, shape("M-40 0 H40 L28 24 H-28 Z", "#c8755a", false, 2.6) + shape("M0 -4 V-60 L34 -10 Z", "#fdfaf3", false, 2.6)));
  for (j = 0; j < 3; j++) { var y = 640 + j * 140, sz = 1 + j * 0.16; for (i = 0; i < 7; i++) { var x = 320 + (i - 3) * 116 * sz + (j % 2 ? 40 : 0); if (o.ppl && hash(i + j * 9) > 0.35) s += circle(x, y - 40, 30 * sz, ["#3a2a22", "#6a452c", "#23262b", "#8a6a4a"][(i + j) % 4], false, 3) + (o.res ? rds([[x - 12, y - 52], [x + 14, y - 40], [x, y - 60]], o.res, t, 5) : ""); s += R(x - 48 * sz, y - 14, 96 * sz, 130, "#a8433f", 3.2, 20) + '<rect x="' + f(x - 48 * sz) + '" y="' + (y - 14) + '" width="' + f(96 * sz) + '" height="130" rx="20" fill="url(#hatch)" opacity=".6"/>'; } }
  return s;
}
// 22
shot(22, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var a = cue(22, "السجاير") - 0.5, k = ease((u - cue(22, "العلماء") + 0.2) / 0.6), s = cinema(t, {}), i;
  s += op(1 - k, noSmoke(320, 330, 1.7, nk(u, 22, "ممنوع"), t) + tag("من ١٥ سنة", 320, 520, nk(u, 22, "خمستاشر"), BLUE, 46));
  for (i = 0; i < 26; i++) { var p = wrap(t * 0.12 + i / 26, 0, 1), x0 = 30 + hash(i) * 580, y0 = 500 + hash(i + 4) * 360; s += op(ease((u - a) / 0.8) * (0.5 + 0.5 * Math.sin(p * Math.PI)), rd(lerp(x0, 330, i % 3 ? 0.1 * Math.sin(t + i) : p), lerp(y0, 640, i % 3 ? 0.1 * Math.cos(t + i) : p), 8, t, i)); }
  if (k > 0) s += G(330, lerp(1250, 800, k), 1.1, line(0, 90, -90, 260, INK, 11) + line(0, 90, 90, 260, INK, 11) + line(0, 90, 0, 260, INK, 11) + R(-120, -70, 240, 170, "#d8d2c2", 4, 16) + R(-98, -50, 134, 96, "#1f2a2a", 3, 8) + trace(-90, 10, 118, function (q) { return -36 * ease((u - a) / 1.2) * Math.pow(Math.abs(Math.sin(q * 9 + t * 2)), 3) + 10; }, "#ff9a6a", 5) + circle(76, -20, 18, "#e2a33a", false, 3) + circle(76, 30, 12, Math.sin(t * 9) > 0 ? RED : "#7a3a30", false, 3) + R(-16, -128, 32, 60, "#8b8782", 3.2, 6) + E(0, -130, 34, 12, "#4a4642", 3));
  return s + tag("مواد السجاير!", 320, 560, nk(u, 22, "مواد"), RED, 44);
});
// 23
shot(23, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var c = cue(23, "المواد") - 0.15, r = ease((u - c) / 0.9), s = paper() + R(-600, -600, 1840, 2300, "#5a3440", 0), i;
  for (i = 0; i < 12; i++) s += line(-20 + i * 62, 100, -20 + i * 62, 860, "#6b4250", 14);
  s += R(190, 210, 260, 640, "#231a20", 4, 6) + '<rect x="196" y="216" width="248" height="634" fill="#fdf3cf" opacity="' + f(0.16 + 0.06 * Math.sin(t * 9)) + '"/>' + R(180, 140, 280, 64, "#f2c14e", 3.6, 10) + T("السينما", 320, 186, 44, INK, 900);
  s += R(-600, 850, 1840, 600, "#7f3a3a", 0) + '<rect x="-600" y="850" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, 850, 1240, 850, INK, 3.4) + shape("M200 850 H440 L560 1300 H80 Z", "#b8483e", true, 3);
  var A = { top: "#8dbfd0", topD: "#6ba1b5", pant: "#5a5048", hair: "#2f2a2a", shoe: "#3a3632" }, B = { top: "#e2a33a", topD: "#b9802a", pant: "#6f7f9a", hair: "#6a3a22", shoe: "#5a4a40", long: 1 }, w = Math.sin(t * 1.2) * 4;
  s += manF(320 + w, 420, 0.8, { top: "#8fb08a", topD: "#6f9069", pant: "#4a4642", hair: "#8d8a86", shoe: "#3a3632" }, t + 1, { walk: 0.8, res: r, face: { mood: "calm" } }) + manF(486, 400, 1.02, B, t + 0.5, { walk: 0.8, res: r, face: { mood: "smile" } }) + manF(154, 400, 1.02, A, t, { walk: 0.8, res: r, face: { mood: "smile" } });
  if (r > 0) for (i = 0; i < 16; i++) { var p = wrap(t * 0.3 + i / 16, 0, 1); s += op(r * Math.sin(p * Math.PI), rd([154, 320, 486][i % 3] + (hash(i) - 0.5) * 170, 620 - p * 330, 7, t, i)); }
  return s + op(1 - ease((u - c + 0.3) / 0.4), noSmoke(320, 560, 1.9, (u - 0.25) / 0.35, t));
});
