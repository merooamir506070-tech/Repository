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
  g += T("المتابعون ٢٫٩ مليون", 320, 570, 24, INK, 800);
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
    if (o.beard) g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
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
  else if (!nw) g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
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
var NIGHTW = "#3b4660", NIGHTF = "#5a5048", BEDC = "#8c6a4a", SHEETC = "#e9e4d6", BLANK = "#7e9cc4", BLANKD = "#5f7ea6", PILLOW = "#f4efe0";
var MUSR = "#c4524a", NERVE = "#f2c14e", FUR = "#7a5230", FURD = "#5c3c22", FACE = "#c9a07a", LEAF = "#6f8f4a", LEAFD = "#55733a", BARK = "#7a5a3a";
var BEDY = 640, SX = 340, SS = 2.8;   // سطح المرتبة، ومكان ومقاس النايم (الحوض)

POSE.SITUP = { tr: -130, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 70, fa1: 40, ua2: 100, fa2: 60, hd: -20 };
POSE.FLAIL = { tr: -110, th1: 40, sh1: 120, th2: 70, sh2: 30, ua1: -60, fa1: -120, ua2: -150, fa2: -100, hd: 10 };
POSE.SLIP = { tr: -110, th1: 50, sh1: 80, th2: 140, sh2: 120, ua1: -40, fa1: -90, ua2: -140, fa2: -170, hd: 20 };

// ══ أوضة نوم بالليل: شباك بقمر، وسرير، وساعة ══
function bedroom(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 1300 + BEDY, NIGHTW, 0) + '<rect x="-600" y="-600" width="1840" height="' + (1300 + BEDY) + '" fill="url(#hatchW)" opacity=".12"/>';
  s += R(-600, FY, 1840, 700, NIGHTF, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  // شباك وقمر ونجوم
  s += R(380, 170, 200, 240, "#1f2740", 3, 6);
  for (var i = 0; i < 9; i++) { var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7)); s += op(tw, circle(395 + hash(i) * 170, 185 + hash(i + 9) * 200, 2.4, "#fff8d8", false, 0)); }
  s += circle(520, 230, 30, "#f6e7a8", false, 2) + circle(532, 222, 26, "#1f2740", false, 0);
  s += line(480, 170, 480, 410, INK, 4) + line(380, 290, 580, 290, INK, 4);
  s += shape("M370 160 C380 260 360 360 372 430 L340 430 C330 330 346 240 340 160 Z", "#b5838a", true, 2.4) + shape("M590 160 C580 260 600 360 588 430 L620 430 C630 330 614 240 620 160 Z", "#b5838a", true, 2.4);
  // ساعة صغيرة على الحيطة
  if (o.clock !== 0) s += wallClock(200, 260, 44, t, 0.6);
  // السرير
  s += R(40, BEDY - 150, 34, 330, BEDC, 2.6, 6) + '<rect x="40" y="' + (BEDY - 150) + '" width="34" height="330" fill="url(#hatch)" opacity=".5"/>';
  s += R(60, BEDY, 560, 50, SHEETC, 2.6, 10) + R(60, BEDY + 50, 560, 70, BEDC, 2.6, 4) + '<rect x="60" y="' + (BEDY + 50) + '" width="560" height="70" fill="url(#hatch)" opacity=".5"/>';
  s += R(70, BEDY + 120, 22, 60, BEDC, 2.2, 3) + R(588, BEDY + 120, 22, 60, BEDC, 2.2, 3);
  s += E(120, BEDY - 8, 62, 22, PILLOW, 2.4);
  return s;
}
function blanket(t, k) {
  var b = Math.sin(t * 1.2) * 3, x0 = SX - 40;
  return shape("M" + x0 + " " + f(BEDY - 46 + b) + " C" + (x0 + 80) + " " + f(BEDY - 60 + b) + " " + (x0 + 200) + " " + f(BEDY - 44) + " 612 " + f(BEDY - 40) + " L630 " + (BEDY + 60) + " L" + (x0 - 20) + " " + (BEDY + 60) + " Z", BLANK, true, 2.6)
    + '<path d="M' + (x0 + 30) + ' ' + (BEDY - 40) + ' q40 30 20 90 M' + (x0 + 160) + ' ' + (BEDY - 44) + ' q30 30 10 90" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
}
// النايم على السرير: o.up (0..1 بيقوم مخضوض)، o.eyes، o.jx (نطة لفوق)، o.blank
function sleeper(t, o) {
  o = o || {}; var up = o.up || 0, br = Math.sin(t * 1.6) * 1.2;
  var P = lerpPose(POSE.LIE, POSE.SITUP, up), y = BEDY - 13 * SS - (o.jx || 0) + br * (1 - up);
  var s = person(SX, y, SS, P, { eyes: o.eyes || 0, mouth: o.mouth || 0 });
  if (o.blank !== 0) s += blanket(t);
  if (!o.eyes && up < 0.2) s += zzz(150, BEDY - 110, t, 1, "#cfe0ff");
  return s;
}
// نقطة من جسم النايم (local → world)
function SP(p) { return [SX + p[0] * SS, BEDY - 13 * SS + p[1] * SS]; }

// ══ الجسم بالأشعة نايم على السرير (راسه على المخدة، وشه لفوق) — إحداثيات بالنسبة لسطح المرتبة BEDY ══
// o: xr (0..1)، relax (0..1 العضلات بتهدى واحدة واحدة)، hr (سرعة القلب)، br (سرعة النفس)، bs (جذع المخ منوّر)، zap (0..1)، flash، jx (نطة)
var XB = "#1c2833", XL = "#9fd0e6";
var XP = { brain: [104, -50], bs: [128, -30], heart: [222, -58], lung1: [200, -62], lung2: [236, -60] };
function bodyX(t, o) {
  o = o || {}; var xr = clamp(o.xr == null ? 1 : o.xr), rl = o.relax || 0, g = "";
  if (xr <= 0) return "";
  var sil = function (fill, st) {
    var q = "";
    q += tube([[392, -28], [500, -30]], 46, fill) + tube([[500, -28], [598, -22]], 32, fill);                       // رجل
    q += shape("M592 -10 C590 -40 598 -66 612 -70 C622 -70 624 -50 620 -10 Z", fill, false, 2.4);                 // رجل (القدم لفوق)
    q += shape("M158 -6 C148 -40 154 -82 186 -88 C240 -98 290 -84 322 -78 C352 -74 376 -66 398 -58 L404 -6 Z", fill, false, 2.6);   // الجسم
    q += tube([[138, -40], [166, -40]], 28, fill);                                                                // رقبة
    q += circle(108, -46, 36, fill, false, 2.6) + shape("M96 -80 C100 -96 112 -100 116 -84 Z", fill, false, 2);   // راس ومناخير
    q += tube([[182, -46], [268, -34], [346, -32]], 20, fill) + circle(352, -32, 11, fill, false, 2);            // دراع على جنبه
    return q;
  };
  g += '<g opacity="' + f(xr) + '">' + sil(XB).split('stroke="' + INK + '"').join('stroke="' + XL + '"') + '<g opacity=".25">' + sil("url(#hatchW)") + '</g>';
  // عضلات: فخد، سمانة، ضهر، بطن، دراع، كتف، رقبة
  var MS = [[[446, -30], 46, 17], [[548, -26], 40, 12], [[270, -16], 70, 9], [[300, -64], 36, 10], [[226, -40], 34, 8], [[306, -33], 30, 7], [[150, -40], 12, 9]];
  MS.forEach(function (q, i) { var rr = clamp(rl * 8 - i), col = rr > 0.5 ? "#ead2cc" : MUSR; g += op(1 - rr * 0.5, E(q[0][0], q[0][1], q[1], q[2], col, 1.6) + (rr < 0.5 ? '<path d="M' + (q[0][0] - q[1] * 0.7) + ' ' + q[0][1] + ' h' + f(q[1] * 1.4) + '" stroke="#f2a59b" stroke-width="2"/>' : "")); });
  // رئتين بتتنفس، وقلب بينبض
  var bp = 1 + 0.12 * Math.sin(t * (o.br || 2.4)), hp = 1 + 0.28 * Math.max(0, Math.sin(t * (o.hr || 7)));
  g += E(XP.lung1[0], XP.lung1[1], 26 * bp, 15 * bp, "#9fc6d6", 1.8) + E(XP.lung2[0], XP.lung2[1], 22 * bp, 14 * bp, "#9fc6d6", 1.8);
  g += heart(XP.heart[0], XP.heart[1] + 4, 0.62 * hp, "#d8504a");
  // المخ وجذع المخ والحبل الشوكي والأعصاب
  g += E(XP.brain[0], XP.brain[1], 26, 22, BRAIN, 1.8) + '<path d="M92 -58 q10 -6 20 0 M96 -44 q10 -6 18 2" stroke="' + BRAIND + '" stroke-width="2" fill="none"/>';
  if (o.bs) g += '<circle cx="' + XP.bs[0] + '" cy="' + XP.bs[1] + '" r="' + f(20 + 2 * Math.sin(t * 8)) + '" fill="url(#glowO)"/>';
  g += '<path d="M120 -36 L134 -24" stroke="' + (o.bs ? "#ffb347" : BRAIND) + '" stroke-width="7" stroke-linecap="round"/>';
  var CORD = [[134, -24], [200, -14], [300, -12], [390, -16]], LEG = [[390, -16], [500, -24], [596, -20]], ARM = [[160, -20], [230, -36], [340, -32]];
  [CORD, LEG, ARM].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + NERVE + '" stroke-width="2.4" fill="none" opacity=".9"/>'; });
  if (o.zap) [CORD.concat(LEG.slice(1)), [[134, -24], [160, -20]].concat(ARM.slice(1))].forEach(function (P, w) { for (var i = 0; i < 5; i++) { var p = ((t * 1.3 + i / 5 + w * 0.1) % 1) * clamp(o.zap * 1.5), q = along(P, p); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="14" fill="url(#glowO)"/>' + circle(q[0], q[1], 4, "#fff3b0", false, 1); } });
  if (o.flash) g += op(o.flash * 0.7, sil("#ffe27a"));
  g += '</g>';
  return G(0, BEDY - (o.jx || 0), 1, g);
}
function XW(p) { return [p[0], BEDY + p[1]]; }
// أوضة متغمّقة شوية عشان الأشعة تبان
function dim(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.45 * k) + '"/>'; }

// ══ رسومات «شعر المناخير»: وش من الجنب prof()، نفق المناخير tunnel()، قطاع الراس sec()، المخاط والأهداب epi()، قطاع الجلد skinS()، الوش من قدام manF() ══
var HK = "#2a211d", HKL = "#51423a", TEE = "#6b8a5a", TEED = "#4f6a42", MUC = "#d8d98a", MUCD = "#b3b45a", TILEB = "#cfe0dc", MUCO = "#e39a90", MUCOD = "#c9746a", AIRL = "#fdf3e2", BONEC = "#f3e7c8", NOSEH = "#5a3a28";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gB"><stop offset="0" stop-color="#4aa3e8" stop-opacity=".9"/><stop offset=".5" stop-color="#5fb0ee" stop-opacity=".45"/><stop offset="1" stop-color="#5fb0ee" stop-opacity="0"/></radialGradient><radialGradient id="hole"><stop offset="0" stop-color="#2a0d10"/><stop offset=".62" stop-color="#4a171b"/><stop offset="1" stop-color="#8a3f42"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function bgCol(c) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/>'; }
function tiles(t, c) { var s = glowDefs() + bgCol(c || TILEB), i; for (i = -8; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#a9c6c0", 3) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#a9c6c0", 3); for (i = 0; i < 7; i++) s += P_("M" + (30 + i * 184) + " " + (60 + (i * 276) % 900) + " l26 -26 M" + (44 + i * 184) + " " + (66 + (i * 276) % 900) + " l16 -16", "#f4fbf9", 5); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>'; }
function noX(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 22) + '<circle r="' + r + '" fill="none" stroke="' + RED_ + '" stroke-width="15"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED_, 15)); }
var RED_ = "#d8392e";
// ── الجسيمات ──
function dustP(x, y, s, r, i) { var a = [], n = 7, j; for (j = 0; j < n; j++) { var A = j / n * 6.283, q = 20 + 9 * hash((i || 0) * 7 + j); a.push(f(Math.cos(A) * q) + " " + f(Math.sin(A) * q)); } return G(x, y, s, shape("M" + a.join(" L") + " Z", "#a8957c", true, 2.6) + E(-6, -6, 5, 4, "#c9b9a2", 0) + E(7, 5, 3.4, 3, "#7f6f5a", 0), r); }
function pollen(x, y, s, r) { var d = "", j; for (j = 0; j < 24; j++) { var A = j / 24 * 6.283, q = j % 2 ? 19 : 27; d += (j ? " L" : "M") + f(Math.cos(A) * q) + " " + f(Math.sin(A) * q); } return G(x, y, s, shape(d + " Z", "#f0b429", false, 2.6) + circle(0, 0, 13, "#f7d06a", false, 1.6) + circle(-4, -4, 3.4, "#fff4cf", false, 0), r); }
function germ(x, y, s, r, dead) { var c = dead ? "#a9b19c" : "#6aa84a"; return G(x, y, s, P_("M-26 0 q-10 -7 -18 0 q-8 7 -16 0", INK, 2.6) + R(-26, -13, 52, 26, c, 2.8, 13) + E(-8, -5, 11, 3, "#fff", 0, ' opacity=".5"') + (dead ? P_("M-12 -4 l8 8 M-4 -4 l-8 8 M6 -4 l8 8 M14 -4 l-8 8", INK, 2.4) : circle(-8, 2, 2.6, "#33591f", false, 0) + circle(4, -4, 2.6, "#33591f", false, 0) + circle(13, 3, 2.6, "#33591f", false, 0)), r); }
function smokeP(x, y, s, r) { return G(x, y, s, circle(-11, 4, 13, "#8b8a88", false, 2.2) + circle(11, 5, 12, "#8b8a88", false, 2.2) + circle(0, -8, 15, "#9d9c99", false, 2.2) + circle(0, 4, 13, "#9d9c99", false, 0), r); }
function part(i, x, y, s, r) { return [dustP, pollen, germ, smokeP][i % 4](x, y, s, r, i % 4 === 0 ? i : 0); }
// ── أدوات ──
function tweezB(x, y, s, rot, open) {   // الطرف عند (0,0) والجسم على +x
  var a = open || 0, arm = function (z, c, c2) { return shape("M0 " + f(z * a) + " L46 " + f(z * (a + 13)) + " C150 " + f(z * 46) + " 210 " + f(z * 44) + " 560 " + f(z * 10) + " L560 " + f(-z * 4) + " C230 " + f(z * 22) + " 150 " + f(z * 24) + " 0 " + f(z * (a - 3) + z) + " Z", c, false, 3.4) + P_("M70 " + f(z * (a + 15)) + " C150 " + f(z * 38) + " 220 " + f(z * 36) + " 400 " + f(z * 20), c2, 5); };
  return G(x, y, s, arm(-1, "#8f99a6", "#c9d2da") + arm(1, "#aab4c0", "#eef3f6"), rot);
}
function hairB(x, y, L, bend, rot, s) {   // شعرة منتوفة: ممسوكة من فوق (0,0) وبصيلتها تحت
  return G(x, y, s || 1, P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, INK, 11) + P_("M0 0 C" + f(bend) + " " + f(L * 0.3) + " " + f(bend * 1.2) + " " + f(L * 0.65) + " " + f(bend * 0.6) + " " + L, NOSEH, 6) + E(bend * 0.55, L + 16, 13, 22, "#fbf3e4", 3) + E(bend * 0.52, L + 32, 8, 7, "#d8392e", 2.4), rot);
}
function scis(x, y, s, rot, op_) {   // مقص طرفه مدوّر، الطرف على اليسار
  var b = function (z) { return '<g transform="rotate(' + f(z * op_ * 15) + ')">' + shape("M6 " + f(-z * 10) + " L-178 " + f(-z * 9) + " A11 11 0 0 " + (z > 0 ? 0 : 1) + " -178 " + f(z * 9) + " L20 " + f(z * 8) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + shape("M0 " + f(-z * 9) + " L120 " + f(z * 24) + " L112 " + f(z * 42) + " L-6 " + f(z * 10) + " Z", z > 0 ? "#dfe6ea" : "#b7c1c9", false, 3) + '<ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse cx="164" cy="' + f(z * 48) + '" rx="54" ry="34" fill="none" stroke="' + ORANGE + '" stroke-width="15"/></g>'; };
  return G(x, y, s, b(-1) + b(1) + circle(0, 0, 9, "#8f99a6", false, 2.6), rot);
}
function trimmer(x, y, s, rot, t) { var v = Math.sin(t * 70) * 1.6; return G(x + v, y, s, R(-6, -17, 60, 34, "#c3ccd3", 3, 8) + [0, 1, 2, 3].map(function (i) { return line(4 + i * 10, -13, 4 + i * 10, 13, INK, 3); }).join("") + shape("M54 -26 C90 -44 300 -44 330 -30 Q346 0 330 30 C300 44 90 44 54 26 Z", "#3f5570", true, 3.2) + R(130, -13, 60, 26, "#7ea04a", 2.6, 13) + circle(176, 0, 10, "#f8f2e4", false, 2), rot); }
// ══ وش من الجنب بيبص يمين. طرف المناخير (200,0)، الفتحة عند (122,26) ══
var PROF = "M-700 -700 L40 -700 C84 -600 92 -480 92 -400 C100 -350 104 -320 98 -292 C90 -262 84 -246 86 -226 C104 -180 156 -96 192 -34 C210 -6 208 22 186 38 C166 52 136 58 108 64 C98 78 98 100 104 118 C112 134 130 142 128 158 C126 168 116 172 110 176 C122 182 126 198 116 212 C104 226 88 232 86 250 C86 274 108 292 106 326 C104 368 66 398 20 402 C-20 406 -50 416 -60 450 C-70 540 -66 700 -60 1100 L-700 1100 Z";
var NHX = 122, NHY = 25;
// o: hair (0..1 طول)، gap (شعرة ناقصة وجرح)، shut، red، wide
function prof(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, SKINB, false, 3.4), i, L = o.hair == null ? 1 : o.hair;
  g += clipD(PROF, '<path d="M-60 460 C-40 400 60 420 120 330 L130 420 L-20 460 L-40 1100 L-120 1100 Z" fill="#dd9f7c" opacity=".65"/><path d="M34 26 C52 -26 110 -34 172 0 C196 12 190 36 160 46 L98 64 C62 62 30 52 34 26 Z" fill="#dd9f7c" opacity=".75"/><path d="M130 206 C90 240 60 226 86 262 L40 262 Z" fill="#dd9f7c" opacity=".7"/><path d="M-700 -700 H20 V1100 H-700 Z" fill="url(#hatch)" opacity=".5"/>');
  // شعر الراس، الودن، العين
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -560 -30 -560 -70 -500 C-96 -440 -110 -330 -150 -260 L-176 -110 L-220 -120 C-240 -200 -300 -240 -320 -100 L-700 0 Z", HK, false, 3.4) + P_("M-40 -640 C-100 -600 -140 -480 -170 -360 M-120 -690 C-190 -620 -220 -500 -236 -380", HKL, 6);
  g += shape("M-300 -170 C-290 -250 -200 -250 -196 -170 C-194 -110 -230 -90 -236 -40 C-240 0 -290 0 -296 -50 Z", SKINB, false, 3.4) + P_("M-276 -160 C-262 -206 -222 -196 -224 -160 C-226 -130 -250 -120 -254 -84", INK, 3);
  g += shape("M-62 -334 C-10 -376 60 -372 90 -340 C92 -326 86 -322 78 -322 C40 -340 -10 -340 -58 -318 Z", HK, false, 2.4);
  if (o.shut) g += P_("M-26 -238 Q20 -214 60 -240", INK, 6) + P_("M-10 -226 l-8 14 M12 -220 l-2 15 M36 -224 l6 14", INK, 3.4) + P_("M-34 -262 q14 6 30 6 M-40 -216 q16 2 26 -6", INK, 3);
  else g += '<path d="M-30 -236 C0 -278 44 -276 62 -262 C66 -244 62 -226 56 -216 C24 -206 -6 -212 -30 -236 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.4"/>' + E(44, -240, 13, 21, "#5a3a22", 2.4) + E(49, -240, 6, 11, "#1a1210", 0) + circle(51, -248, 3.6, "#fff", false, 0) + P_("M-30 -236 C0 -278 44 -278 66 -262", INK, 6) + P_("M50 -270 l14 -12 M34 -274 l10 -15", INK, 3.4);
  if (o.tear) for (i = 0; i < 2; i++) { var p = wrap(t * 0.8 + i / 2, 0, 1); g += op(Math.sin(p * 3.14) * 2, dropS(30 - p * 6, -190 + p * 170, 0.55, "#bfe0ef")); }
  g += P_("M112 176 C70 172 30 " + f(o.shut ? 190 : 162) + " -14 " + f(o.shut ? 206 : 160), INK, 4.4) + P_("M104 120 q-34 16 -70 30", "#c98a6a", 3) + '<path d="M128 158 C90 146 50 148 0 162 C50 168 90 174 112 176 Z" fill="#d98a7a" opacity=".8"/><path d="M110 176 C80 178 50 172 20 168 C50 196 90 214 116 208 Z" fill="#d98a7a" opacity=".8"/>';
  // الفتحة
  g += P_("M50 44 C34 20 44 -16 74 -30", INK, 3.4) + P_("M86 2 q36 -14 72 4", "#b9775a", 3);
  g += '<g transform="rotate(-3 ' + NHX + ' ' + NHY + ')">' + E(NHX, NHY, 50, 17, "#4a171b", 3.2) + '<path d="M76 20 q46 -16 92 2 q-46 -6 -92 -2 Z" fill="#7a2f33"/></g>';
  if (o.glow) g += glowC(NHX, NHY, 90 + 8 * Math.sin(t * 7), "gR", o.glow);
  g += nhairs(t, L, o.gap);
  if (o.gap) g += circle(134, 26, 7 + Math.sin(t * 7), "#d8392e", false, 2) + circle(132, 24, 2, "#fff", false, 0);
  return G(x, y, s, g);
}
function nhairs(t, L, gap) {
  var g = "", g2 = "", i; for (i = 0; i < 15; i++) { if (gap && i === 9) continue; var x0 = 80 + i * 6.1, y0 = 22 + 7 * Math.sin(i * 2.1) + 5 * hash(i), ln = (52 + 26 * hash(i + 5)) * lerp(0.2, 1, L), w = Math.sin(t * 2 + i) * 2.4, dx = (NHX + 8 - x0) * -0.15 + (hash(i + 3) - 0.5) * 26 * L + w, d = "M" + f(x0) + " " + f(y0) + " Q" + f(x0 + dx * 0.2 + (hash(i + 8) - 0.5) * 34 * L) + " " + f(y0 + ln * 0.55) + " " + f(x0 + dx + 6) + " " + f(y0 + ln); g += P_(d, INK, 5.4); g2 += P_(d, NOSEH, 2.8); }
  return g + g2;
}
function NH(x, y, s, dx, dy) { return [x + (NHX + (dx || 0)) * s, y + (NHY + (dy || 0)) * s]; }
// ══ النفق: بنبص من الفتحة لجوه. hk 0..1 كمية الشعر، fall الشعر بيقع، n عدد ══
var TX = 320, TY = 560, THS = [];
(function () { for (var i = 0; i < 74; i++) { var a = i * 2.39996, r = 150 + 520 * Math.pow(hash(i + 11), 0.8); THS.push([a, r, r * (0.42 + 0.26 * hash(i + 31)), (hash(i + 51) - 0.5) * 0.7, hash(i + 71)]); } THS.sort(function (p, q) { return p[1] - q[1]; }); })();
function tunnelBg(t) {
  var s = glowDefs() + bgCol("#d98b84"), i; [[640, "#d98b84"], [520, "#d2807a"], [420, "#c9746f"], [330, "#bd6663"], [250, "#ad5656"], [180, "#984748"], [120, "#7d3538"]].forEach(function (q, j) { var d = "", n = 26, k; for (k = 0; k <= n; k++) { var a = k / n * 6.283, r = q[0] * (1 + 0.05 * Math.sin(a * 5 + j * 1.3) + 0.012 * Math.sin(t * 1.4 + j)); d += (k ? " L" : "M") + f(TX + Math.cos(a) * r) + " " + f(TY + Math.sin(a) * r * 1.08); } s += '<path d="' + d + ' Z" fill="' + q[1] + '" stroke="#8a3f42" stroke-width="1.6" stroke-opacity=".35"/>'; });
  for (i = 0; i < 26; i++) { var a = i * 2.4, r = 190 + 380 * hash(i + 4); s += line(TX + Math.cos(a) * r, TY + Math.sin(a) * r, TX + Math.cos(a) * r * 1.16, TY + Math.sin(a) * r * 1.16, "#f0b3aa", 4, ' opacity=".6"'); }
  return s + '<ellipse cx="' + TX + '" cy="' + TY + '" rx="' + f(78 + 3 * Math.sin(t * 1.4)) + '" ry="' + f(86 + 3 * Math.sin(t * 1.4)) + '" fill="url(#hole)" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
}
function tHairs(t, hk, fall) {
  var s = "", i, n = THS.length; hk = hk == null ? 1 : hk; fall = fall || 0;
  for (i = 0; i < n; i++) {
    var h = THS[i]; if (hash(i + 90) > hk) continue; var fl = clamp(fall * 1.8 - h[4] * 0.8); if (fl >= 1) continue;
    var a = h[0], w = Math.sin(t * 1.6 + i) * 0.03, r = h[1], r2 = r - h[2], x0 = TX + Math.cos(a) * r, y0 = TY + Math.sin(a) * r * 1.05, a2 = a + h[3] + w, x1 = TX + Math.cos(a2) * r2, y1 = TY + Math.sin(a2) * r2 * 1.05, am = a + h[3] * 0.1, rm = r - h[2] * 0.6, xm = TX + Math.cos(am) * rm * 1.02, ym = TY + Math.sin(am) * rm * 1.05, sw = 3 + r / 46, d = "M" + f(x0) + " " + f(y0) + " Q" + f(xm) + " " + f(ym) + " " + f(x1) + " " + f(y1), g = E(x0, y0, sw * 1.1, sw * 0.9, "#8a3f42", 0) + P_(d, INK, sw + 4) + P_(d, NOSEH, sw) + P_(d, "#8a6248", sw * 0.28);
    s += fl > 0 ? op(1 - fl, '<g transform="translate(' + f(Math.sin(i) * 60 * fl) + ' ' + f(520 * fl * fl) + ') rotate(' + f((hash(i) - 0.5) * 80 * fl) + ' ' + f(x0) + ' ' + f(y0) + ')">' + g + '</g>') : g;
  }
  return s;
}
function TP(a, r) { return [TX + Math.cos(a) * r, TY + Math.sin(a) * r * 1.05]; }
// ══ قطاع الراس من الجنب (نفس خطوط الوش) ══
var NPT = [[142, 70], [138, 26], [112, -14], [50, -34], [-30, -34], [-90, -10], [-112, 50], [-112, 150]];   // الأنف → الزور
var TRC = [[-112, 150], [-104, 260], [-74, 350], [-70, 480], [-70, 900]], ESP2 = [[-112, 150], [-118, 260], [-128, 360], [-132, 480], [-132, 900]];
var CAV = "M106 64 L172 46 C190 30 186 -2 170 -28 L98 -152 C66 -194 0 -200 -56 -178 C-116 -154 -142 -104 -144 -40 L-146 190 L-82 200 C-82 160 -84 130 -78 112 C-70 84 -50 66 -20 64 Z";
function sec(x, y, s, t, o) {
  o = o || {}; var g = shape(PROF, "#f3cdb0", false, 3.4), i; g += '<path d="' + PROF + '" fill="url(#hatch)" opacity=".4"/>';
  g += shape("M-700 -760 L60 -760 C70 -690 92 -600 80 -520 C40 -580 -60 -640 -160 -640 L-700 -640 Z", HK, false, 3.4);
  // جمجمة ومخ
  var B = "M56 -340 C70 -470 -20 -590 -200 -600 C-420 -600 -520 -440 -500 -280 C-480 -160 -380 -140 -300 -150 C-240 -160 -230 -210 -180 -226 C-100 -240 10 -250 56 -340 Z";
  g += '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="44"/><path d="' + B + '" fill="' + BONEC + '" stroke="' + BONEC + '" stroke-width="37"/>' + shape(B, "#efc2b8", true, 2.6);
  g += P_("M-10 -400 q-40 -40 -80 -6 q-30 26 -60 -8 M-40 -500 q-40 -30 -76 6 q-30 24 -60 -10 M-140 -330 q-30 -36 -66 -6 q-30 24 -60 -6 M-240 -520 q-40 -20 -66 14 q-24 26 -60 0 M-260 -420 q-36 -30 -70 4 q-26 22 -56 0 M-320 -300 q-30 -26 -60 0 M-30 -310 q-30 -20 -56 4", "#c5877b", 5);
  // العضم بتاع الوش والأنف
  g += shape("M94 -330 C104 -300 92 -250 90 -222 L106 -186 L84 -170 C40 -214 -60 -220 -120 -196 L-170 -150 L-190 -210 C-120 -240 0 -250 40 -300 Z", BONEC, true, 2.6);
  // جيوب: جبهي ووتدي
  var sk = o.sin || 0, pl = 0.5 + 0.5 * Math.sin(t * 5);
  g += shape("M70 -330 C88 -330 88 -290 78 -262 C70 -244 54 -254 54 -276 C52 -300 56 -326 70 -330 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6) + shape("M-118 -204 C-150 -214 -178 -200 -178 -178 C-176 -156 -140 -152 -122 -164 C-108 -174 -104 -196 -118 -204 Z", mix("#e8b8a8", "#9fd4f0", sk), false, 2.6);
  if (sk) g += glowC(70, -292, 50 + 10 * pl, "gB", sk) + glowC(-144, -182, 60 + 10 * pl, "gB", sk);
  // فقرات
  for (i = 0; i < 12; i++) g += R(-262 + Math.min(i, 5) * 5, -100 + i * 72, 66, 58, BONEC, 2.6, 12) + E(-280 + Math.min(i, 5) * 5, -70 + i * 72, 12, 20, BONEC, 2);
  // قصبة ومريء
  g += tube(ESP2.slice(1), 26, "#e2a497") + tube(TRC, 44, AIRL); for (i = 0; i < 9; i++) g += P_("M" + (-92 + (i ? 0 : -4)) + " " + (400 + i * 54) + " q22 9 44 0", "#c9b08a", 6);
  // لسان وفك وحنك
  g += shape("M100 172 C60 118 0 104 -50 126 C-84 146 -88 200 -74 262 L20 300 C70 280 100 230 100 172 Z", "#d97f7c", true, 2.8) + shape("M100 190 C112 250 92 300 50 330 L10 318 C50 296 72 250 78 192 Z", BONEC, true, 2.6) + R(84, 150, 17, 34, "#fff", 2.4, 5);
  // تجويف الأنف
  g += shape(CAV, MUCO, true, 3) + '<g transform="translate(6 -6) scale(.93 .95)">' + '<path d="' + CAV + '" fill="' + AIRL + '"/></g>';
  if (o.warm) { var id = "wg" + (++CLIPN); g += '<linearGradient id="' + id + '" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7fb6e6"/><stop offset=".5" stop-color="#f0c9a0"/><stop offset="1" stop-color="#ee8a4a"/></linearGradient><g transform="translate(6 -6) scale(.93 .95)" opacity="' + f(0.75 * o.warm) + '"><path d="' + CAV + '" fill="url(#' + id + ')"/></g>'; }
  [["M96 -112 C40 -140 -30 -134 -76 -112 C-60 -92 40 -92 88 -100 Z"], ["M126 -72 C60 -100 -40 -96 -92 -66 C-70 -46 60 -44 116 -56 Z"], ["M116 20 C60 -12 -40 -12 -92 22 C-70 46 60 48 106 38 Z"]].forEach(function (q, j) { g += shape(q[0], "#dd8b80", true, 2.6) + P_(["M70 -114 C20 -126 -20 -122 -50 -112", "M96 -72 C40 -86 -20 -82 -60 -68", "M84 14 C40 0 -20 0 -60 18"][j], "#f3b9ae", 5); });
  g += shape("M106 62 L-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 L96 90 Z", BONEC, true, 2.8) + shape("M-20 62 C-56 64 -74 84 -82 112 C-90 140 -92 160 -84 166 C-70 150 -56 104 -20 92 Z", "#dd8b80", true, 2.6) + R(84, 90, 17, 34, "#fff", 2.4, 5);
  if (o.muc) g += P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", INK, 13) + P_("M112 58 L-20 58 C-60 60 -78 82 -88 116 M88 -150 C40 -186 -30 -186 -80 -160 C-124 -130 -134 -80 -136 -20 L-138 150", MUC, 9);
  // الشعر عند الباب
  for (i = 0; i < 11; i++) { var u = i / 10, w = Math.sin(t * 2 + i) * 2, l = i % 2; var ax = l ? 174 - u * 4 : 108 + u * 10, ay = l ? 44 - u * 60 : 58 - u * 66, bx = ax + (l ? -30 : 30); if (o.hair !== 0) g += P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), INK, 4) + P_("M" + f(ax) + " " + f(ay) + " Q" + f((ax + bx) / 2) + " " + f(ay + 2) + " " + f(bx) + " " + f(ay + 16 + w), NOSEH, 2); }
  g += o.over || "";
  return G(x, y, s, g);
}
function chev(P, t, n, sp, col, k, wd) { var r = "", i; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), A = along(P, p), B = along(P, Math.min(1, p + 0.012)), A0 = p > 0.985 ? along(P, p - 0.012) : A, B0 = p > 0.985 ? A : B, h = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 57.3; r += op((k == null ? 1 : k) * Math.min(1, Math.sin(p * 3.14) * 2.6), G(A[0], A[1], 1, P_("M-16 0 H4 M-4 -9 L8 0 L-4 9", typeof col === "function" ? col(p) : col, wd || 6), h)); } return r; }
// ══ بطانة الأنف من قريب: خلايا، أهداب، مخاط ══
function epi(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#f7e6d6") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>', i, sp = o.sp || 0, my = 610, j;
  for (i = 0; i < 6; i++) s += P_("M" + f(wrap(60 + i * 150 - t * 60, -100, 740)) + " " + (300 + (i * 67) % 230) + " q-26 -14 -52 0 t-52 0", "#a9c3d6", 5);
  // الخلايا
  for (i = -4; i < 12; i++) { var cx = i * 76 + 10; s += shape("M" + cx + " 760 Q" + (cx + 38) + " 748 " + (cx + 76) + " 760 L" + (cx + 74) + " 1000 Q" + (cx + 38) + " 1016 " + (cx + 2) + " 1000 Z", i % 4 === 2 ? "#e9c98a" : "#eba79c", true, 2.8) + (i % 4 === 2 ? [[24, 800], [50, 812], [32, 838], [54, 856]].map(function (q) { return circle(cx + q[0], q[1], 13, MUC, false, 2); }).join("") : "") + E(cx + 38, 930, 17, 23, "#b85f5a", 2.4); }
  s += R(-900, 1004, 2440, 900, "#d98b84", 3) + P_("M-300 1040 q80 -20 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0", "#d8483c", 12);
  // المخاط
  var top = "M-300 1000", d = "M-300 " + my, x; for (x = -300; x <= 940; x += 20) d += " L" + x + " " + f(my + 9 * Math.sin(x / 60 + t * 2.4) + 5 * Math.sin(x / 23 + t * 3.3));
  s += '<path d="' + d + ' L940 716 L-300 716 Z" fill="' + MUC + '" stroke="' + INK + '" stroke-width="3" opacity=".96"/><path d="' + d + '" stroke="#f3f3c4" stroke-width="7" fill="none" transform="translate(0 13)"/>';
  for (i = 0; i < 14; i++) s += E(wrap(i * 74 - t * 60 * sp, -100, 740), 650 + (i * 37) % 52, 11 + 7 * hash(i), 5, "#eeefb4", 0);
  // الأهداب
  for (i = -4; i < 12; i++) if (((i % 4) + 4) % 4 !== 2) for (j = 0; j < 7; j++) { x = i * 76 + 18 + j * 10; var a = Math.sin(t * 7 * (sp ? 1 : 0.35) + x / 46) * 20 - 6 * sp; s += P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", INK, 6) + P_("M" + x + " 757 Q" + f(x + a * 0.2) + " 730 " + f(x + a) + " 704", "#f6c7bb", 3.2); }
  return s;
}
// ══ قطاع الجلد جوه المناخير: pull 0..1 شعرة رقم 3 بتطلع ══
var SKY = 520;
function skinS(t, o) {
  o = o || {}; var s = glowDefs() + bgCol("#dbe7ee"), i, sw = o.swell || 0, PX = 318, top = "M-300 " + SKY + " C100 " + (SKY - 6) + " 180 " + SKY + " 220 " + f(SKY - 6 * sw) + " C260 " + f(SKY - 30 * sw) + " 280 " + f(SKY - 120 * sw) + " " + (PX + 10) + " " + f(SKY - 122 * sw) + " C380 " + f(SKY - 120 * sw) + " 400 " + f(SKY - 30 * sw) + " 440 " + f(SKY - 6 * sw) + " C500 " + SKY + " 700 " + (SKY + 4) + " 940 " + SKY;
  s += '<rect x="-900" y="-900" width="2440" height="1500" fill="url(#hatch)" opacity=".25"/>';
  s += shape(top + " V1300 H-300 Z", "#e9a79c", true, 3) + P_(top, INK, 30) + P_(top, "#f3c9a8", 25);
  s += R(-300, 860, 1240, 700, "#efd28c", 3); for (i = 0; i < 46; i++) s += circle(-60 + (i * 97) % 780, 892 + Math.floor(i / 8) * 40 + 14 * hash(i), 18 + 10 * hash(i + 3), "#f7e2a8", false, 2);
  s += P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", INK, 17) + P_("M-300 690 C-100 640 60 740 220 690 S520 640 940 700", "#c9453c", 12) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", INK, 17) + P_("M-300 830 C-60 800 120 850 320 822 S640 800 940 834", "#5f7fae", 12);
  if (sw) s += glowC(PX - 10, 600, 230 + 12 * Math.sin(t * 6), "gR", sw * 0.75);
  for (i = 0; i < 9; i++) {
    var x0 = -122 + i * 110, me = i === 4, bx = x0 - 46, by = 770, hy = SKY - 150 - 30 * hash(i + 2), tx = x0 + 44 + 10 * Math.sin(t * 1.6 + i), pk = me ? (o.pull || 0) : 0, col = me && pk > 0.05 ? mix("#f6d9bd", "#b3241c", clamp(pk * 2)) : "#f6d9bd", yo = me ? -122 * sw : 0;
    s += shape("M" + (x0 - 17) + " " + f(SKY - 8 + yo) + " L" + (bx - 20) + " " + (by - 14) + " C" + (bx - 28) + " " + (by + 30) + " " + (bx + 24) + " " + (by + 32) + " " + (bx + 18) + " " + (by - 10) + " L" + (x0 + 17) + " " + f(SKY - 8 + yo) + " Z", col, false, 2.8);
    if (pk >= 1) { s += circle(bx, by + 4, 12, "#7a1410", false, 2); continue; }
    var dx = 330 * pk * 0.42, dy = -620 * pk; s += G(dx, dy, 1, P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), INK, 13) + P_("M" + bx + " " + by + " L" + x0 + " " + (SKY - 8) + " Q" + (x0 + 18) + " " + (SKY - 80) + " " + f(tx) + " " + f(hy), NOSEH, 8) + E(bx - 1, by + 4, 14, 20, "#fbf3e4", 2.8) + E(bx - 3, by + 18, 8, 7, "#d8392e", 2)); if (me && o.tw) s += tweezB(tx + dx, hy + dy + 10, 1.15, -62, 0);
  }
  if (sw) s += E(PX + 10, SKY - 112 * sw, 34 * sw, 24 * sw, "#f6e9a8", 2.6);
  return s;
}
// ══ الوش من قدام ══
// o: mood (calm|wince|smile|worry)، hair (شعر باين من الفتحة 0..1)، look
function manF(x, y, s, t, o) {
  o = o || {}; var md = o.mood || "calm", g = "", bl = wrap(t, 0, 3.1) < 0.12;
  g += shape("M-62 176 C-130 236 -300 246 -340 420 L-360 900 L360 900 L340 420 C300 246 130 236 62 176 Z", TEE, true, 3.4) + shape("M-66 150 L-70 228 C-50 290 50 290 70 228 L66 150 Z", SKINB, false, 3.2) + '<path d="M-66 178 C-30 226 40 226 66 178 L68 214 C30 250 -40 246 -68 214 Z" fill="#dd9f7c" opacity=".75"/>' + P_("M-86 222 C-54 306 54 306 86 222", INK, 13) + P_("M-86 222 C-54 306 54 306 86 222", TEED, 9);
  [-1, 1].forEach(function (z) { g += shape("M" + z * 144 + " -40 C" + z * 182 + " -66 " + z * 188 + " -10 " + z * 170 + " 30 C" + z * 162 + " 52 " + z * 146 + " 46 " + z * 142 + " 30 Z", SKINB, false, 3.2) + P_("M" + z * 154 + " -28 q" + z * 18 + " 10 " + z * 6 + " 40", INK, 2.6); });
  g += shape("M0 -210 C100 -210 156 -140 152 -30 C150 50 132 116 92 164 C64 196 30 206 0 206 C-30 206 -64 196 -92 164 C-132 116 -150 50 -152 -30 C-156 -140 -100 -210 0 -210 Z", SKINB, false, 3.4);
  g += '<path d="M152 -40 C150 50 132 116 92 164 C64 196 30 206 0 206 C70 180 116 100 118 -20 Z" fill="#dd9f7c" opacity=".55"/><path d="M-96 120 C-60 176 60 176 96 120 C84 176 50 204 0 204 C-50 204 -84 176 -96 120 Z" fill="' + HK + '" opacity=".13"/>';
  // شعر الراس
  g += shape("M-156 -30 C-176 -120 -164 -220 -90 -256 C-20 -296 110 -290 146 -220 C172 -170 166 -90 156 -30 C146 -60 144 -110 126 -140 C70 -128 0 -150 -40 -172 C-70 -150 -120 -140 -134 -108 C-144 -84 -148 -50 -156 -30 Z", HK, false, 3.4) + P_("M-110 -210 C-60 -254 20 -262 80 -240 M-60 -206 C0 -236 60 -230 110 -196 M-130 -160 C-120 -180 -110 -190 -96 -198", HKL, 6);
  [-1, 1].forEach(function (z) {
    var L_ = o.look || [Math.sin(t * 1.1) * 3, 0];
    if (md === "wince" && z > 0 || bl) g += P_("M" + (z * 64 - 26) + " -14 q26 " + (md === "wince" ? -14 : 14) + " 52 0", INK, 6) + (md === "wince" ? P_("M" + z * 96 + " -30 l14 -8 M" + z * 98 + " -14 l16 0 M" + z * 96 + " 0 l14 8", INK, 3) : "");
    else if (md === "wince") g += P_("M" + (z * 64 - 26) + " -14 q26 -14 52 0", INK, 6) + P_("M" + z * 96 + " -30 l-14 -8 M" + z * 98 + " -14 l-16 0", INK, 3);
    else g += '<path d="M' + (z * 64 - 31) + ' -12 Q' + z * 64 + ' -46 ' + (z * 64 + 31) + ' -12 Q' + z * 64 + ' 12 ' + (z * 64 - 31) + ' -12 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + circle(z * 64 + L_[0], -15 + L_[1], 13, "#5a3a22", false, 2) + circle(z * 64 + L_[0], -15 + L_[1], 6, "#1a1210", false, 0) + circle(z * 64 + L_[0] + 4, -20 + L_[1], 3.4, "#fff", false, 0) + P_("M" + (z * 64 - 31) + " -12 Q" + z * 64 + " -48 " + (z * 64 + 31) + " -12", INK, 5);
    var up = md === "worry" ? 10 : 0, dn = md === "wince" ? 12 : 0;
    g += shape("M" + z * 30 + " " + (-54 - up + dn) + " Q" + z * 70 + " " + (-82 + dn * 0.5) + " " + z * 106 + " " + (-50 + up * 0.6) + " Q" + z * 70 + " " + (-66 + dn * 0.5) + " " + z * 32 + " " + (-40 - up + dn) + " Z", HK, false, 2);
  });
  // الأنف
  g += P_("M-16 -24 C-20 10 -26 34 -36 48 C-44 66 -28 78 -16 72 Q0 84 16 72 C28 78 44 66 36 48", INK, 3.4) + '<path d="M14 -20 C18 14 30 34 36 50 C40 66 26 74 14 70 C22 50 14 10 14 -20 Z" fill="#dd9f7c" opacity=".6"/>' + E(-18, 66, 11, 7, "#4a171b", 2.4) + E(18, 66, 11, 7, "#4a171b", 2.4);
  if (o.hair) [-1, 1].forEach(function (z) { for (var i = 0; i < 5; i++) { if (o.gone && z > 0 && i === 2) continue; g += P_("M" + (z * 18 - 8 + i * 4) + " 66 q" + (i - 2) * 1.6 + " 9 " + f((i - 2) * 2.6 + Math.sin(t * 3 + i)) + " " + f((13 + 6 * hash(i + z)) * o.hair), NOSEH, 2.6); } });
  if (md === "wince") g += shape("M-44 118 Q0 104 44 118 Q46 142 0 140 Q-46 142 -44 118 Z", "#fff", false, 3) + P_("M-22 114 V138 M0 110 V140 M22 114 V138 M-44 128 H44", INK, 2.4);
  else if (md === "smile") g += shape("M-48 112 Q0 128 48 112 Q34 152 0 152 Q-34 152 -48 112 Z", "#8a3b3b", false, 3) + shape("M-40 115 Q0 129 40 115 L36 126 Q0 138 -36 126 Z", "#fff", false, 0);
  else g += P_(md === "worry" ? "M-34 132 Q0 118 34 132" : "M-36 124 Q0 134 36 124", INK, 5) + P_("M-16 146 q16 6 32 0", "#c98a6a", 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ رئتين ══
function lungs(x, y, s, t, o) {
  o = o || {}; var b = 1 + 0.03 * Math.sin(t * 2.4), g = "", c = o.sick ? "#e08a84" : "#f1b3ab", i;
  var L = "M-24 -60 C-60 -120 -120 -70 -140 10 C-160 90 -160 160 -130 170 C-90 180 -40 150 -30 110 C-24 70 -20 0 -24 -60 Z";
  [1, -1].forEach(function (z) { g += '<g transform="scale(' + f(z * b) + ' ' + f(b) + ')">' + shape(L, c, true, 3) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", INK, o.sick ? 10 : 13) + P_("M-6 -60 C-30 -40 -50 -20 -70 20 M-46 -16 C-60 0 -90 0 -106 20 M-66 16 C-66 60 -80 90 -100 116 M-68 50 C-60 80 -54 90 -50 112", o.sick ? "#d8392e" : "#f8e6d8", o.sick ? 5 : 8) + '</g>'; });
  g += tube([[0, -170], [0, -62]], 24, AIRL); for (i = 0; i < 4; i++) g += P_("M-12 " + (-156 + i * 24) + " q12 6 24 0", "#c9b08a", 5);
  for (i = 0; i < (o.n || 0); i++) { var p = wrap(t * 0.24 + i / o.n, 0, 1), z = i % 2 ? 1 : -1, q = along([[0, -180], [0, -70], [z * 60, 10], [z * (70 + 40 * hash(i)), 60 + 70 * hash(i + 4)]], p); g += part(i, q[0], q[1], 0.5, t * 60 + i * 40); }
  return G(x, y, s, g);
}
// بانيو أيزومتري مليان هوا
function tub(x, y, s, t, i) { return G(x, y, s, shape("M-92 -8 L10 -54 L96 -14 L-6 34 Z", "#f8f6ee", false, 3) + shape("M-92 -8 L-6 34 L-6 82 L-84 42 Z", "#cfd6da", true, 3) + shape("M96 -14 L-6 34 L-6 82 L90 32 Z", "#e6ebec", false, 3) + shape("M-72 -8 L10 -44 L78 -13 L-6 24 Z", "#a9d3ea", false, 2.4) + P_("M-34 -8 q14 -12 28 -4 t28 -4 M-14 8 q14 -10 26 -3", "#fff", 4.4) + G(0, -34 - 8 * Math.abs(Math.sin(t * 2 + i)), 1, op(0.8, P_("M-20 0 q10 -10 20 0 t20 0", "#6fa9c9", 4)))); }
// ══ رسومات «الجلدة اللي جنب الضفر»: fingA() صباع كبير بضفر وجلدة، pinch() صباعين بيشدوا، skinH() قطاع الجلد، manK() راجل جديد (والدكتور)، clipN() قصافة ══
var SK1 = "#f0c09c", SK2 = "#d99a76", SK3 = "#c27f5e", NAILC = "#f4c9bd", DRY = "#ecd3a2", DRYD = "#cda96c", RAW = "#d8392e", RAWD = "#9c2218", NRV = "#f2c14e", KNIT = "#b5583a", KNITD = "#8d4029", CURLH = "#5a3826", CURLL = "#8a5c40", WALLB = "#d5dfe3";
function defsN() { return glowDefs() + '<defs><radialGradient id="gY"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd24a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient><linearGradient id="fgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfae"/><stop offset=".6" stop-color="#eeb993"/><stop offset="1" stop-color="#cf8c68"/></linearGradient><linearGradient id="nlA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe0d8"/><stop offset=".55" stop-color="#f1bdb0"/><stop offset="1" stop-color="#dc9a8c"/></linearGradient></defs>'; }
function wallN(c, t) { var s = defsN() + bgCol(c || WALLB), i; for (i = -9; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#b9c9cf", 2.4) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#b9c9cf", 2.4); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>'; }
function plainN(c) { return defsN() + bgCol(c) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".28"/>'; }
// شريط الجلد: القاعدة (0,0) والطرف على +x. red احمرار القاعدة، cut الطرف مقصوص
function strip(L, w, bend, red, cut) {
  if (cut > 0.5) return shape("M0 " + f(-w / 2) + " L" + f(L * (1 - cut)) + " " + f(-w * 0.42) + " L" + f(L * (1 - cut)) + " " + f(w * 0.42) + " L0 " + f(w / 2), "#eab48e", false, 3.2); if (cut) { bend *= 1 - cut; L *= 1 - cut; } var h = w / 2, e = L, y = bend, tip = cut ? "L" + f(e) + " " + f(y + h * 0.5) : "L" + f(e + 13) + " " + f(y - h * 0.3) + " L" + f(e + 3) + " " + f(y) + " L" + f(e + 16) + " " + f(y + h * 0.3) + " L" + f(e - 2) + " " + f(y + h * 0.66);
  var d = "M0 " + f(-h) + " C" + f(L * 0.35) + " " + f(-h * 1.05) + " " + f(L * 0.7) + " " + f(y - h) + " " + f(e) + " " + f(y - h * 0.62) + " " + tip + " C" + f(L * 0.7) + " " + f(y + h * 0.9) + " " + f(L * 0.35) + " " + f(h * 1.1) + " 0 " + f(h) + " Z", id = "sg" + (++CLIPN);
  return '<linearGradient id="' + id + '"><stop offset="0" stop-color="' + (red > 0 ? mix("#eab08a", RAW, clamp(red)) : "#eab48e") + '"/><stop offset="' + f(0.3 + 0.3 * red) + '" stop-color="' + DRY + '"/><stop offset="1" stop-color="#f4e6c4"/></linearGradient>' + '<path d="' + d + '" fill="url(#' + id + ')"/>' + P_(d.replace(' Z', ''), INK, 3.4, ' stroke-linejoin="round"') + P_("M" + f(L * 0.12) + " " + f(-h * 0.35) + " C" + f(L * 0.4) + " " + f(-h * 0.4) + " " + f(L * 0.7) + " " + f(y - h * 0.4) + " " + f(e * 0.93) + " " + f(y - h * 0.2) + " M" + f(L * 0.2) + " " + f(h * 0.3) + " C" + f(L * 0.4) + " " + f(h * 0.35) + " " + f(L * 0.65) + " " + f(y + h * 0.3) + " " + f(e * 0.86) + " " + f(y + h * 0.2), DRYD, 2.4);
}
// ══ الصباع الكبير: طرفه يمين، والضفر قدامنا، والجلدة فوق عند الحرف ══
// o: tear 0..1، ang زاوية الجلدة، len، cut، none (من غير جلدة)، wound، swell، pus، crack، glow، wet
var FGP = "M-1100 -112 C-500 -118 -300 -116 -160 -106 C-90 -100 -10 -118 80 -118 C196 -116 288 -72 292 2 C288 82 200 126 86 126 C-10 126 -80 114 -160 116 C-300 124 -500 126 -1100 126 Z", NLP = "M34 -70 C90 -84 170 -82 216 -70 C242 -40 242 46 218 74 C160 86 90 86 36 76 C12 40 12 -36 34 -70 Z";
function rootA(o) { return [78 - 104 * (o.tear || 0), -88 - 6 * (o.tear || 0)]; }
function tipA(x, y, s, o) { var r = rootA(o), a = (o.ang == null ? -48 : o.ang) * Math.PI / 180, L = (o.len || 84) + 96 * (o.tear || 0); return [x + (r[0] + Math.cos(a) * L) * s, y + (r[1] + Math.sin(a) * L) * s]; }
function fingA(x, y, s, t, o) {
  o = o || {}; var g = "", tr = o.tear || 0, r = rootA(o), sw = o.swell || 0, i, wd = o.wound == null ? tr : o.wound;
  if (sw) g += shape("M-60 -100 C-30 " + f(-108 - 52 * sw) + " 110 " + f(-112 - 56 * sw) + " 150 -100 Z", "#e88a72", false, 3.4);
  g += shape(FGP, "url(#fgA)", false, 3.6);
  if (sw) g += clipD(FGP, glowC(40, -80, 190 + 10 * Math.sin(t * 6), "gR", 0.85 * sw)) + '<path d="M-54 -96 C-20 ' + f(-102 - 48 * sw) + ' 104 ' + f(-106 - 52 * sw) + ' 144 -96 Z" fill="#e2664f" opacity="' + f(0.85 * sw) + '"/>';
  g += clipD(FGP, '<path d="M-1100 70 C-300 80 60 110 292 10 L292 200 H-1100 Z" fill="url(#hatch)" opacity=".7"/>') + P_("M-214 -98 q-16 60 -4 128 M-196 -100 q-14 62 -2 134 M-176 -96 q-10 50 -2 104 M-560 -106 q-18 90 0 214 M-532 -106 q-16 90 0 214", SK3, 4);
  if (o.crack) for (i = 0; i < 9; i++) g += op(o.crack, P_("M" + (-150 + i * 40) + " " + (i % 2 ? 98 : -98 + (i > 4 ? 6 : 0)) + " l12 " + (i % 2 ? -14 : 14) + " l-4 " + (i % 2 ? -10 : 10) + " l12 " + (i % 2 ? -10 : 10), "#a8573c", 3.2));
  g += '<path d="' + NLP + '" fill="none" stroke="' + SK3 + '" stroke-width="17" opacity=".75"/>' + shape(NLP, "url(#nlA)", false, 3.4) + clipD(NLP, '<path d="M204 -100 C222 -40 222 40 204 100 H300 V-100 Z" fill="#fffaf0" stroke="#c9a08e" stroke-width="2"/><ellipse cx="18" cy="2" rx="36" ry="46" fill="#fff" opacity=".45"/><path d="M60 -56 C100 -64 150 -64 180 -58" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/>');
  g += P_("M20 -64 C6 -30 6 36 22 70", SK3, 6);
  if (wd > 0) { var wx = r[0] - 14 - (o.wound != null ? 80 * wd : 0); g += shape("M" + f(wx) + " -92 C" + f(wx + 20) + " -108 70 -110 100 -92 C70 -76 " + f(wx + 20) + " -78 " + f(wx) + " -92 Z", RAW, false, 2.8) + P_("M" + f(wx + 18) + " -93 C40 -99 60 -99 82 -93", "#f28a78", 4); }
  if (o.pus) g += G(44, -106 - 34 * sw, o.pus, E(0, 0, 44, 20, "#f8edb4", 3) + E(-12, -6, 14, 5, "#fff", 0));
  if (!o.none) g += G(r[0], r[1], 1, strip((o.len || 84) + 96 * tr, 27, 7 * Math.sin(t * 2.3), Math.min(1, tr * 2) + (o.red || 0), o.cut), o.ang == null ? -48 + 3 * Math.sin(t * 2) : o.ang);
  if (o.glow) g += glowC(r[0], r[1], 90 + 12 * Math.sin(t * 8), "gR", o.glow);
  return G(x, y, s, g + (o.over || ""), o.rot || 0);
}
// نجمة وجع
function ouch(x, y, r, t, k) { if (k <= 0) return ""; var g = "", i; for (i = 0; i < 9; i++) { var a = i / 9 * 6.283 + 0.2, p = 0.8 + 0.2 * Math.sin(t * 14 + i * 2); g += P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), INK, 11) + P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), "#ffb52e", 6); } return op(k, G(x, y, 1, g)); }
// صباعين ماسكين نقطة (0,0) وجايين من +x
function pinch(x, y, s, rot, gap) {
  gap = gap || 0; var d = "M-14 4 C-18 -50 34 -92 120 -94 C260 -98 400 -104 1100 -120 L1100 40 C400 34 260 30 130 28 C60 28 -8 34 -14 4 Z", nl = "M2 -34 C14 -66 50 -84 96 -84 C104 -70 104 -50 96 -40 C60 -38 30 -30 8 -16 C0 -20 0 -28 2 -34 Z";
  var F = function (z) { return '<g transform="translate(0 ' + f(z * gap) + ') rotate(' + (z > 0 ? 15 : -9) + ') scale(1 ' + (z > 0 ? -1.08 : 1) + ')">' + shape(d, z > 0 ? "#e9b18b" : "url(#fgA)", false, 3.6) + shape(nl, "url(#nlA)", false, 2.8) + '<path d="M2 -34 C14 -66 50 -84 96 -84 C70 -76 34 -56 14 -20 L8 -16 C0 -20 0 -28 2 -34 Z" fill="#fffaf0"/>' + P_("M236 -92 q14 30 4 60 M256 -92 q14 30 4 60 M276 -92 q12 24 4 48", SK3, 4) + '</g>'; };
  return G(x, y, s, F(1) + F(-1), rot);
}
// ══ قطاع الجلد. سطحه SYH. o: root مكان الجذر (بيتحرك شمال مع السلخ)، dep العمق 0..1، ang، len، cut، none، glow (الأعصاب)، red، pulse، blood، over (فوق الطبقات) ══
var SYH = 540, XD = 452;
var TRX = [-150, -50, 50, 150, 250, 350, 450, 550, 650, 750, 850];
function treeN(x, t, k, wob) {
  var by = SYH + 238, tips = [[-40, 92], [-19, 74], [2, 66], [22, 76], [42, 94]], o1 = "", i, w = (wob || 0);
  var d = "M" + (x - 40) + " " + by + " C" + (x - 20) + " " + (by - 40) + " " + (x - 4) + " " + (by - 60) + " " + x + " " + (by - 92), P = tips.map(function (q, j) { var xx = x + q[0] + w * Math.sin(t * 22 + j * 2), yy = SYH + q[1]; return [xx, yy, "M" + x + " " + (by - 90 + (j === 2 ? 0 : 14 - Math.abs(j - 2) * 14)) + " Q" + f(x + q[0] * 0.75) + " " + f(by - 104) + " " + f(xx) + " " + f(yy)]; });
  o1 += P_(d, INK, 15); P.forEach(function (q) { o1 += P_(q[2], INK, 10); }); o1 += P_(d, NRV, 9.5); P.forEach(function (q) { o1 += P_(q[2], NRV, 5.4); });
  P.forEach(function (q, j) { if (k > 0) o1 += glowC(q[0], q[1], 32 + 8 * Math.sin(t * 11 + j), "gY", k); o1 += circle(q[0], q[1], 7.5, k > 0.4 ? "#fff0a0" : "#f7d571", false, 2.4); });
  return o1;
}
function skinH(t, o) {
  o = o || {}; var rx = o.root == null ? 372 : o.root, dp = o.dep || 0, d = lerp(16, 124, dp), S = SYH, i, j, s = defsN() + bgCol(o.bg || "#dbe7ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>';
  s += o.back || "";
  var wv = "M-400 " + S, x; for (x = -380; x < rx - 10; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var TRO = o.heal ? " L" + XD + " " + S : " L" + f(rx) + " " + S + " C" + f(rx + 4) + " " + f(S + d * 0.5) + " " + f(rx + 2) + " " + f(S + d) + " " + f(rx + 26) + " " + f(S + d) + " C" + f(lerp(rx, XD, 0.55)) + " " + f(S + d * 0.96) + " " + f(XD - 34) + " " + f(S + d * 0.55) + " " + XD + " " + S; wv += TRO;
  for (x = XD + 40; x < 1100; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var full = wv + " V1700 H-400 Z", g = R(-400, S - 40, 1600, 80, "#f5dfb8", 0);
  g += '<path d="M-400 ' + (S + 24) + ' H1100 V' + (S + 112) + ' H-400 Z" fill="#eeab98"/>';
  for (j = 0; j < 3; j++) for (i = 0; i < 42; i++) { x = -390 + i * 36 + (j % 2) * 18; g += E(x, S + 36 + j * 25, 17, 11 + j, ["#f6c9b4", "#efaf9c", "#dd8a7a"][j], 1.8) + E(x, S + 36 + j * 25, 5, 4, "#a8483f", 0); }
  g += '<path d="M-400 ' + (S + 104) + ' ' + Array.apply(null, Array(38)).map(function (_, k) { return "q20 " + (k % 2 ? -16 : 16) + " 40 0"; }).join(" ") + ' V' + (S + 380) + ' H-400 Z" fill="#dc7f69" stroke="' + INK + '" stroke-width="2.6"/>';
  for (i = 0; i < 34; i++) g += P_("M" + f(-120 + (i * 137) % 900) + " " + f(S + 140 + (i * 53) % 190) + " q14 -8 26 2", "#bf5c4c", 3.4);
  g += R(-400, S + 372, 1600, 900, "#efcf86", 3); for (i = 0; i < 66; i++) g += circle(-90 + (i % 13) * 66 + (Math.floor(i / 13) % 2) * 33, S + 402 + Math.floor(i / 13) * 50, 31, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var q = "M-400 " + y + " C-200 " + (y - 26) + " -60 " + (y + 24) + " 120 " + y + " S420 " + (y - 22) + " 640 " + y + " S900 " + (y + 20) + " 1100 " + y, r = P_(q, INK, 31) + P_(q, c, 25) + P_(q, l, 5); for (var k = 0; k < 9; k++) { var xx = wrap(k * 110 + t * 70 * ph, -100, 800); r += E(xx, y + 5 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(S + 294, "#c8372e", "#f0897c", 1) + V(S + 340, "#3f6fa8", "#8fb4dc", -1);
  if (o.red) g += glowC((rx + XD) / 2, S + 90, 260 + 14 * Math.sin(t * 6), "gR", o.red);
  var mn = "M-400 " + (S + 240) + " C-100 " + (S + 226) + " 100 " + (S + 254) + " 320 " + (S + 240) + " S800 " + (S + 228) + " 1100 " + (S + 242); g += P_(mn, INK, 19) + P_(mn, NRV, 13) + P_(mn, "#fbe39a", 3.4);
  TRX.forEach(function (tx) { var near = tx > rx - 60 && tx < XD + 60; g += treeN(tx, t, (o.glow || 0) * (o.all || near ? 1 : 0.15), near ? (o.glow || 0) * 3 : 0); });
  if (o.pulse) for (i = 0; i < 12; i++) { var p = wrap(t * 0.55 + i / 12, 0, 1), bx = [350, 250, 450, 150, 550, 50][i % 6], q = along([[bx, S + 72], [bx, S + 146], [bx - 40, S + 238], [bx - 240, S + 240], [bx - 560, S + 236]], p); g += glowC(q[0], q[1], 26, "gY", o.pulse) + op(o.pulse, circle(q[0], q[1], 8, "#fff", false, 2)); }
  g += o.over || "";
  s += clipD(full, g) + P_(wv, INK, 4);
  if (!o.heal && dp > 0.12) s += '<path d="M' + f(rx) + ' ' + S + TRO.slice(TRO.indexOf(" C")) + '" fill="none" stroke="' + RAW + '" stroke-width="' + f(5 + 6 * dp) + '" stroke-linecap="round"/>';
  if (o.blood) { s += op(o.blood, shape("M" + f(rx + 6) + " " + f(S + d * 0.76) + " Q" + f(rx + 60) + " " + f(S + d * 0.76 - 6 + 4 * Math.sin(t * 4)) + " " + f(rx + 176) + " " + f(S + d * 0.76) + " C" + f(rx + 130) + " " + f(S + d * 0.95) + " " + f(rx + 80) + " " + f(S + d * 0.99) + " " + f(rx + 26) + " " + f(S + d - 1) + " C" + f(rx + 8) + " " + f(S + d - 2) + " " + f(rx + 6) + " " + f(S + d * 0.9) + " " + f(rx + 6) + " " + f(S + d * 0.76) + " Z", "#b81c16", false, 2.8) + P_("M" + f(rx + 30) + " " + f(S + d * 0.83) + " h60", "#ff8a7a", 4)); for (i = 0; i < 4; i++) { var bp = 1 - wrap(t * 0.35 + i / 4, 0, 1), b1 = 1 - bp, B = function (a, b, c, e) { return b1 * b1 * b1 * a + 3 * b1 * b1 * bp * b + 3 * b1 * bp * bp * c + bp * bp * bp * e; }; s += op(o.blood * Math.min(1, bp * 5) * Math.min(1, b1 * 8), circle(B(rx + 26, lerp(rx, XD, 0.55), XD - 34, XD) - 3, B(S + d, S + d * 0.96, S + d * 0.55, S) - 7, 8, "#c8241c", false, 2.2)); } }
  if (!o.none) s += G(rx + (o.ang < -90 ? -30 : 6), o.ang < -90 ? S + 12 : S + d * 0.36, 1, strip((o.len || 176) + (372 - rx) * 0.9, 30 + d * 0.42, o.bend == null ? 8 * Math.sin(t * 2) : o.bend, Math.min(1, dp * 1.6), o.cut), o.ang == null ? -40 + 3 * Math.sin(t * 1.8) : o.ang);
  return s + (o.top || "");
}
function tipH(o, L0) { var rx = o.root == null ? 372 : o.root, d = lerp(16, 124, o.dep || 0), L = (o.len || 176) + (372 - rx) * 0.9, a = (o.ang == null ? -40 : o.ang) * Math.PI / 180; return [rx + 6 + Math.cos(a) * L * (L0 || 1), SYH + d * 0.36 + Math.sin(a) * L * (L0 || 1)]; }
// دايرة منقطة ومعاها كارت بسهم
function mark(px, py, r, tx, ty, txt, col, k, sz) { if (k <= 0) return ""; var q = clamp(k); return op(q, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="5" stroke-dasharray="15 9"/>' + P_("M" + f(px + (tx > px ? 1 : -1) * r * 0.7) + " " + f(py + (ty > py ? 1 : -1) * r * 0.7) + " L" + f(tx) + " " + f(ty), INK, 4)) + tag(txt, tx, ty, k, col || ORANGE, sz || 36); }
// ══ راجل جديد: شعر بني كيرلي، دقن خفيفة، سويتر طوبي. doc: الدكتور (شعر رمادي، نضارة، بالطو) ══
function manK(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", D = o.doc, g = "", bl = wrap(t, 0, 3.3) < 0.12, L_ = o.look || [3 * Math.sin(t * 1.1), 6], h1 = D ? "#a9a8a4" : o.polo ? HRN : CURLH, h2 = D ? "#d4d2cc" : CURLL, top = D ? "#f6f3ea" : o.polo ? POLO : KNIT, i;
  g += shape("M-70 176 C-150 226 -290 250 -330 420 L-350 1100 H350 L330 420 C290 250 150 226 70 176 Z", top, true, 3.6) + shape("M-62 140 L-66 220 C-40 276 40 276 66 220 L62 140 Z", SK1, false, 3.2) + '<path d="M-64 172 C-30 222 36 222 64 172 L66 212 C36 246 -36 246 -66 212 Z" fill="' + SK2 + '"/>';
  if (D) g += shape("M-70 214 L-20 420 L0 330 L20 420 L70 214 C40 276 -40 276 -70 214 Z", "#6fa3a8", true, 3) + P_("M-72 206 L-130 330 L-84 350 L0 560 L84 350 L130 330 L72 206", INK, 3.4) + P_("M-90 240 C-110 420 -40 470 -50 540 M92 240 C120 380 90 420 96 470", "#3d4a5c", 8) + circle(96, 486, 17, "#b9c3ca", false, 3);
  else if (o.polo) g += shape("M-88 200 L-40 330 L0 268 L40 330 L88 200 C50 262 -50 262 -88 200 Z", "#f4e7cf", false, 3.8) + P_("M0 268 V430", INK, 4) + circle(0, 330, 7, "#f4e7cf", false, 2.4) + circle(0, 384, 7, "#f4e7cf", false, 2.4) + P_("M-228 470 C-238 640 -240 800 -240 1000 M228 470 C238 640 240 800 240 1000", POLOD, 5);
  else { g += P_("M-84 214 C-56 292 56 292 84 214", INK, 30) + P_("M-84 214 C-56 292 56 292 84 214", KNITD, 23); for (i = 0; i < 9; i++) g += P_("M" + (-240 + i * 60) + " " + (380 + (i % 2) * 10) + " v700", KNITD, 3); }
  [-1, 1].forEach(function (z) { g += shape("M" + z * 142 + " -30 C" + z * 178 + " -58 " + z * 186 + " -6 " + z * 168 + " 34 C" + z * 158 + " 54 " + z * 144 + " 44 " + z * 140 + " 28 Z", SK1, false, 3.2) + P_("M" + z * 154 + " -20 q" + z * 16 + " 12 " + z * 4 + " 38", SK3, 3.4); });
  g += shape("M0 -200 C108 -200 156 -130 150 -20 C148 70 120 150 60 186 C24 204 -24 204 -60 186 C-120 150 -148 70 -150 -20 C-156 -130 -108 -200 0 -200 Z", SK1, false, 3.6) + '<path d="M150 -30 C148 70 120 150 60 186 C24 204 -10 202 -30 198 C60 180 112 90 116 -30 Z" fill="' + SK2 + '" opacity=".55"/>';
  if (!D && !o.polo) g += '<path d="M-148 20 C-140 80 -114 150 -60 186 C-24 204 24 204 60 186 C114 150 140 80 148 20 C128 60 112 92 84 92 C40 84 -40 84 -84 92 C-112 92 -128 60 -148 20 Z" fill="' + CURLH + '" opacity=".3"/>';
  // الشعر
  if (D) g += shape("M-154 -20 C-190 -170 -120 -270 10 -262 C140 -262 184 -160 154 -20 C146 -70 132 -110 108 -140 C40 -150 -50 -130 -112 -150 C-136 -110 -146 -70 -154 -20 Z", h1, false, 3.4) + P_("M-110 -190 C-60 -236 40 -240 100 -206 M-80 -170 C-20 -200 50 -200 96 -180", h2, 7);
  else if (o.polo) g += shape("M-156 -14 C-176 -120 -170 -214 -76 -248 C10 -288 150 -262 168 -150 C174 -100 166 -50 156 -14 C148 -54 142 -84 126 -112 C60 -92 -30 -106 -84 -158 C-98 -110 -140 -84 -156 -14 Z", HRN, false, 3.8) + P_("M-64 -206 C-10 -150 70 -138 126 -150 M-30 -226 C30 -190 90 -184 136 -192 M-136 -90 C-132 -140 -120 -176 -96 -204", HRL, 7);
  else { var C = [[-146, -70, 34], [-150, -120, 40], [-126, -172, 46], [-80, -214, 50], [-22, -236, 52], [42, -232, 52], [98, -202, 48], [138, -156, 44], [152, -104, 38], [148, -62, 30], [-70, -168, 38], [-10, -178, 40], [52, -174, 38], [100, -150, 32], [-112, -136, 30]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 1.8, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 1.6, h1, false, 0); }); C.forEach(function (c, k) { g += P_("M" + (c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), h2, 4.4); }); }
  // العينين
  [-1, 1].forEach(function (z) {
    var ex = z * 62;
    if (m === "ow") g += P_("M" + (ex + z * 30) + " -34 L" + (ex - z * 20) + " -14 L" + (ex + z * 30) + " 4", INK, 8);
    else if (bl && m !== "oh") g += P_("M" + (ex - 28) + " -14 q28 14 56 0", INK, 6);
    else { var R_ = m === "oh" ? 38 : 31; g += E(ex, -16, R_, R_ * 0.92, "#fff", 3.2) + circle(ex + L_[0], -16 + L_[1], 15, "#6a4a2c", false, 2) + circle(ex + L_[0], -16 + L_[1], 8, "#1a1210", false, 0) + circle(ex + L_[0] + 5, -22 + L_[1], 4.4, "#fff", false, 0) + (m === "firm" || m === "calm" || m === "smile" ? '<path d="M' + (ex - 34) + ' -22 Q' + ex + ' -62 ' + (ex + 34) + ' -22 Q' + ex + ' ' + (m === "firm" ? -18 : -36) + ' ' + (ex - 34) + ' -22 Z" fill="' + SK2 + '" stroke="' + INK + '" stroke-width="3"/>' : ""); }
    var a = { ow: [-52, -74], oh: [-92, -86], worry: [-90, -66], firm: [-50, -74], calm: [-68, -70], smile: [-76, -74] }[m] || [-68, -70];
    g += P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], INK, 17) + P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], h1, 12);
    if (D) g += '<rect x="' + (ex - 46) + '" y="-56" width="92" height="76" rx="22" fill="#dff0f6" fill-opacity=".25" stroke="' + INK + '" stroke-width="6"/>';
  });
  if (D) g += P_("M-16 -26 q16 -12 32 0", INK, 6);
  g += shape("M-12 -6 C-18 22 -40 40 -30 56 C-18 70 18 70 30 56 C40 40 18 22 12 -6", SK1, false, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"') + P_("M-10 0 C-16 26 -38 42 -28 56 C-16 68 16 68 28 56 C36 44 26 34 22 26", INK, 3.6);
  if (m === "ow") g += shape("M-50 100 C-40 82 40 82 50 100 C56 146 30 160 0 160 C-30 160 -56 146 -50 100 Z", "#7a2424", false, 3.4) + shape("M-42 100 C-30 90 30 90 42 100 L38 114 H-38 Z", "#fff", false, 2) + E(0, 148, 26, 10, "#d8685e", 0);
  else if (m === "oh") g += E(0, 118, 22, 28 + 3 * Math.sin(t * 9), "#7a2424", 3.4);
  else if (m === "bite") g += shape("M-54 98 C-30 86 30 86 54 98 C52 140 -52 140 -54 98 Z", "#7a2424", false, 3.4) + shape("M-50 98 C-28 88 28 88 50 98 L46 114 H-46 Z", "#fff", false, 2.4) + P_("M-24 92 V114 M0 90 V114 M24 92 V114", INK, 2.2);
  else if (m === "smile") g += shape("M-50 98 Q0 118 50 98 Q36 146 0 146 Q-36 146 -50 98 Z", "#7a2424", false, 3.4) + shape("M-43 101 Q0 119 43 101 L38 114 Q0 128 -38 114 Z", "#fff", false, 0);
  else g += P_(m === "worry" ? "M-30 124 Q0 106 30 124" : m === "firm" ? "M-32 116 H32" : "M-32 112 Q0 124 32 112", INK, 6);
  if (o.polo && m !== "ow") g += shape("M0 76 C-18 66 -44 74 -56 94 C-36 98 -16 94 0 88 C16 94 36 98 56 94 C44 74 18 66 0 76 Z", HRN, false, 3);
  if (D) g += shape("M0 74 C-20 66 -56 78 -62 96 C-40 98 -16 96 0 90 C16 96 40 98 62 96 C56 78 20 66 0 74 Z", h1, false, 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ أدوات ══
function clipN(x, y, s, rot, k) {   // قصافة: الفك عند (0,0) والجسم على +x، k 1 مقفولة
  var a = 9 * (1 - (k || 0)), arm = function (z) { return '<g transform="rotate(' + f(z * a) + ' 250 0)">' + shape("M-4 " + (z * 2) + " C-10 " + z * 26 + " 14 " + z * 38 + " 40 " + z * 34 + " L300 " + z * 22 + " L300 0 L40 0 C20 0 6 " + z * 8 + " -4 " + z * 2 + " Z", z > 0 ? "#aeb9c2" : "#d5dde2", false, 3.4) + P_("M46 " + z * 20 + " L280 " + z * 13, "#f4f8fa", 4) + '</g>'; };
  return G(x, y, s, arm(1) + arm(-1) + '<g transform="rotate(' + f(-16 + 13 * (k || 0)) + ' 74 -30)">' + shape("M58 -46 C130 -60 260 -72 340 -70 C360 -66 360 -48 340 -46 C250 -42 140 -34 70 -28 Z", "#e6ecef", true, 3.4) + circle(322, -58, 7, INK, false, 0) + '</g>' + R(62, -48, 20, 92, "#8c98a2", 3, 6) + circle(290, 0, 12, "#8c98a2", false, 3), rot);
}
function lemonH(x, y, s, t) { return G(x, y, s, shape("M-96 0 A96 96 0 0 1 96 0 C70 26 -70 26 -96 0 Z", "#f2c92e", true, 3.6) + E(0, 2, 94, 28, "#fbf3c4", 3) + E(0, 2, 80, 21, "#f6dc55", 2) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i / 7 * 6.283; return line(0, 2, Math.cos(a) * 80, 2 + Math.sin(a) * 21, "#fbf3c4", 4); }).join("")); }
function foam(x, y, r) { return circle(x, y, r, "#e9f5fa", false, 2.2) + E(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.17, "#fff", 0); }
function handO(x, y, s, t, o) {   // كف مفتوح
  o = o || {}; var F = [[-96, 110, -262, -66, 78], [-88, 0, -122, -262, 74], [-20, -20, -24, -316, 76], [48, -6, 74, -272, 74], [108, 30, 162, -180, 64]], g = "", D = function (c, e) { return P_("M-76 60 L92 60 L84 260 L-56 270 Z", c, 110 + e, ' stroke-linejoin="round"') + F.map(function (q) { return P_("M" + q[0] + " " + q[1] + " L" + q[2] + " " + q[3], c, q[4] + e); }).join("") + P_("M12 260 V900", c, 176 + e); };
  g += D(INK, 8) + D(SK1, 0) + '<path d="M-76 60 L92 60 L84 260 L-56 270 Z" fill="' + SK1 + '"/>' + P_("M-120 70 C-60 60 -20 110 -40 230 M-90 20 C-30 60 50 50 120 40 M-70 -6 C0 40 70 20 130 10", SK3, 5);
  F.forEach(function (q, i) { [0.36, 0.66].forEach(function (p) { if (i || p > 0.5) g += P_("M" + f(lerp(q[0], q[2], p) - 18) + " " + f(lerp(q[1], q[3], p) + 3) + " h36", SK3, 4); }); g += glowC(q[2], q[3], 78 + 10 * Math.sin(t * 6 + i), "gR", (o.glow || 0) * clamp((o.seq == null ? 9 : o.seq) - i)); });
  return G(x, y, s, g);
}
function tipsH(x, y, s) { return [[-262, -66], [-122, -262], [-24, -316], [74, -272], [162, -180]].map(function (q) { return [x + q[0] * s, y + q[1] * s]; }); }
function band(x, y, s, k) { if (k <= 0) return ""; return G(x, y, s, '<g transform="scale(1 ' + f(clamp(k)) + ')">' + shape("M-66 -128 C-30 -138 40 -140 76 -132 C86 -40 86 50 74 134 C36 142 -30 140 -66 130 C-74 50 -74 -40 -66 -128 Z", "#e0a878", true, 3.6) + R(-34, -62, 78, 124, "#f0c9a2", 2.6, 12) + [0, 1, 2, 3].map(function (i) { return circle(-14 + (i % 2) * 38, i < 2 ? -98 : 98, 4.4, "#b57c50", false, 0); }).join("") + '</g>'); }
function tubeC(x, y, s, rot) { return G(x, y, s, shape("M0 -16 L40 -20 L40 20 L0 16 Z", "#46698a", false, 3.4) + shape("M40 -30 C120 -66 260 -66 380 -60 L380 60 C260 66 120 66 40 30 Z", "#f8f2e4", true, 3.6) + shape("M380 -64 H404 V64 H380 Z", "#c9d2d8", false, 3.4) + R(130, -38, 180, 76, "#8fb0a4", 2.6, 14) + T("مرطب", 220, 15, 44, "#fff", 900), rot); }
// ══ رسومات «الثآليل الأخمصية»: soleF() باطن القدم، wartT/cornT/callT النتوءات من فوق، secW() قطاع الجلد، vir() الفيروس، wbcW() خلية مناعة، footSide() القدم من الجنب (من فيديو الكعب) ══
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
var MUS = "#c9404a", MUSD = "#8f2530", TEN = "#f3ead6", NAIL = "#f4d3c4", OKG = "#6b8f3c", SKO = "#7d4a33", HOT = "#e0322e";
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
function pd(P) { return P.map(function (q) { return f(q[0]) + " " + f(q[1]); }); }
function footGeo(h) {
  var a = Math.asin(clamp(h / 150)), c = Math.cos(a), n = Math.sin(a), r = function (x, y) { return [x * c - y * n, x * n + y * c]; }, A = r(-118, -70);
  return { r: r, A: A, a: a, L: function (x, y) { return [A[0] + x, A[1] + y]; } };
}
function footSide(x, y, s, h, t, o) {
  o = o || {}; var g = footGeo(h), r = g.r, L = g.L, H = 370, q = "", hk = clamp(h / 110), sh = o.shoe;
  var P = [L(38, -H), L(42, -290), L(40, -200), L(32, -96), L(29, -42), r(-58, -70), r(-14, -46), [22, -34], [48, -29], [66, -17], [64, -4], [34, 0], [0, 1], r(-40, -6), r(-74, -19), r(-112, -5), r(-146, 0), r(-170, -11), r(-175, -36), L(-39, -44), L(-44, -112), L(-72 - 8 * hk, -205 - 14 * hk), L(-78 - 8 * hk, -280), L(-52, -H)];
  var d = closed(P), cl = o.clear || 0, bk = "", fr = "", gy = 8;
  // الجزمة
  if (sh) {
    var fill = { pump: "url(#fBlk)", block: "url(#fRed)", low: "url(#fRed)", flat: "url(#fTan)" }[sh], tip = sh === "pump" || sh === "block" ? [116, 0] : [88, -8], tt = sh === "pump" || sh === "block" ? [70, -30] : [84, -34];
    var hb = r(-182, 2), hf = r(-128, 5), gx = r(-156, 0)[0], w = sh === "pump" ? 7 : sh === "flat" ? 26 : 25;
    if (h > 6) bk += '<path d="M' + pd([hb])[0] + ' C' + f(gx - w - 6) + ' ' + f(hb[1] + 30) + ' ' + f(gx - w) + ' ' + f(gy - 40) + ' ' + f(gx - w) + ' ' + gy + ' L' + f(gx + w) + ' ' + gy + ' C' + f(gx + w) + ' ' + f(gy - 40) + ' ' + f(gx + w + 8) + ' ' + f(hf[1] + 16) + ' ' + pd([hf])[0] + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + R(gx - w - 1, gy - 6, 2 * w + 2, 7, INK, 0, 2);
    var U = pd([r(-182, 4), r(-190, -30), r(-180, -66), r(-150, -34), r(-90, -24), r(-40, -30), [6, -48], [34, -46], tt, [tip[0], tip[1] - 6], tip, [60, gy], [0, gy], r(-60, -8), r(-110, 6)]);
    var ud = "M" + U[0] + " C" + U[1] + " " + U[1] + " " + U[2] + " C" + U[3] + " " + U[4] + " " + U[5] + " Q" + pd([r(-10, -44)])[0] + " " + U[6] + " C" + U[7] + " " + U[8] + " " + U[9] + " Q" + pd([[tip[0] + 6, tip[1] + 2]])[0] + " " + U[10] + " L" + U[11] + " L" + U[12] + " C" + U[13] + " " + U[14] + " " + U[0] + " Z";
    fr += op(1 - cl * 0.86, '<path d="' + ud + '" fill="' + fill + '"/>') + op(cl * 0.5, '<path d="' + ud + '" fill="#dceaf2"/>') + '<path d="' + ud + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>';
    fr += op(1 - cl * 0.4, P_("M" + pd([[22, -38]])[0] + " Q" + pd([[60, -30]])[0] + " " + pd([[tip[0] - 22, tip[1] - 9]])[0], "#fff", 4, ' opacity=".55"') + P_("M" + pd([r(-178, -14)])[0] + " Q" + pd([r(-182, -36)])[0] + " " + pd([r(-174, -52)])[0], "#fff", 4, ' opacity=".45"'));
  }
  // الساق والقدم
  if (o.thigh) q += '<path d="' + closed([L(40, -H + 40), L(46, -H - 20), L(52, -H - 50), L(46, -H - 90), L(66, -H - 260), L(74, -H - 420), L(-86, -H - 420), L(-80, -H - 220), L(-54, -H - 70), L(-54, -H + 40)]) + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>';
  q += '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  if (o.thigh) q += '<path d="' + closed([L(37, -H + 60), L(43, -H - 20), L(49, -H - 50), L(43, -H - 80), L(-50, -H - 80), L(-51, -H + 60)]) + '" fill="url(#fSk)"/>' + P_("M" + pd([L(20, -H - 66)])[0] + " Q" + pd([L(4, -H - 42)])[0] + " " + pd([L(22, -H - 16)])[0], SKO, 2.4, ' opacity=".6"');
  var inn = "";
  inn += '<path d="' + smooth([L(24, -350), L(26, -200), L(18, -90)]) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".28" stroke-linecap="round"/>';
  if (o.musc) {   // السمانة والوتر
    var mb = o.short == null ? hk : o.short, yb = lerp(-150, -196, mb), bl = lerp(0, 9, mb), hp = r(-168, -34);
    var tn = [L(-52, yb - 26), L(-46, yb + 30), L(-36, -52), hp];
    inn += op(o.musc, P_(smooth(tn), INK, 21) + P_(smooth(tn), TEN, 16) + P_(smooth(tn), "#cdbd9b", 2) + P_(smooth(tn.map(function (p) { return [p[0] + 5, p[1]]; })), "#cdbd9b", 1.6)
      + (o.ten ? P_(smooth(tn), HOT, 16, ' opacity="' + f(o.ten * (0.45 + 0.3 * Math.sin(t * 9))) + '"') : "")
      + '<path d="' + closed([L(-46, -H + 14), L(-26, -H + 34), L(-16 + bl, lerp(-H, yb, 0.36)), L(-18 + bl, lerp(-H, yb, 0.62)), L(-36, yb - 14), L(-50, yb + 6), L(-60, yb - 12), L(-80 - bl, lerp(-H, yb, 0.66)), L(-84 - bl, lerp(-H, yb, 0.4)), L(-70, -H + 36)]) + '" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.8"/>'
      + [-16, 0, 16].map(function (z) { return P_("M" + pd([L(-46 + z * 0.4, -H + 30)])[0] + " Q" + pd([L(-46 + z * 1.7, lerp(-H, yb, 0.5))])[0] + " " + pd([L(-48 + z * 0.4, yb - 12)])[0], MUSD, 2, ' opacity=".7"'); }).join(""));
  }
  if (o.ball) inn += hot(6, -8, 62, 34, o.ball) + hot(6, -6, 40, 20, o.ball);
  if (o.heel) inn += hot(r(-146, -6)[0], r(-146, -6)[1], 46, 30, o.heel);
  q += clipD(d, inn);
  // صوابع: ضفر وخط الصباع الكبير
  q += '<path d="M50 -28 Q66 -26 66 -15 Q54 -15 48 -22 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M28 -10 Q20 -18 26 -28", SKO, 2, ' opacity=".7"') + P_("M" + pd([r(-92, -72)])[0] + " q8 -10 16 -2", SKO, 2.2, ' opacity=".7"');
  if (o.hem !== 0 && !o.thigh) { var hx = L(-8, -H + 26), sw = 2 * Math.sin(t * 1.6); q += '<path d="M' + f(hx[0] - 74 + sw) + ' ' + f(hx[1]) + ' Q' + f(hx[0]) + ' ' + f(hx[1] + 18) + ' ' + f(hx[0] + 74 + sw) + ' ' + f(hx[1]) + ' L' + f(hx[0] + 82) + ' ' + f(hx[1] - 700) + ' H' + f(hx[0] - 82) + ' Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M" + f(hx[0] - 72 + sw) + " " + f(hx[1] - 16) + " q74 18 145 0", "#8a7650", 2.2) + P_("M" + f(hx[0] - 20) + " " + f(hx[1] - 10) + " V" + f(hx[1] - 600), "#a18a60", 2.4); }
  return G(x, y, s, bk + q + fr);
}
KNIT = "#5d7d5a"; KNITD = "#43603f"; CURLH = "#2b2523"; CURLL = "#5a4d48";   // راجل جديد: شعر أسود وسويتر زيتوني
var WY = "#e9cf8c", WYD = "#c79a4e", VIO = "#8a4fae", VIOD = "#5b2d7a", GLV = "#5b9ccf", GLVD = "#3b76a8", CLOT = "#24100e", TILW = "#7f98a3";
// ── فيروس HPV ──
function vir(x, y, s, r) { var g = "", i; for (i = 0; i < 10; i++) { var a = i / 10 * 6.283; g += circle(Math.cos(a) * 21, Math.sin(a) * 21, 6.4, "#b583d3", false, 2.2); } g += circle(0, 0, 20, VIO, false, 2.6); [[0, 0], [-10, -5], [9, -7], [-5, 10], [8, 8], [0, -13]].forEach(function (q) { g += circle(q[0], q[1], 4.6, "#b583d3", false, 1.2); }); return G(x, y, s, g, r || 0); }
function wbcW(x, y, s, t, i) { var P = [], k; for (k = 0; k < 9; k++) { var a = k / 9 * 6.283, r = 36 + 5 * Math.sin(t * 4 + k * 2.1 + (i || 0)); P.push([Math.cos(a) * r, Math.sin(a) * r]); } return G(x, y, s, '<path d="' + closed(P) + '" fill="#f4faff" stroke="' + INK + '" stroke-width="3"/>' + shape("M-20 -4 C-20 -22 4 -22 4 -8 C14 -20 28 -4 16 8 C8 20 -4 14 -4 6 C-14 14 -24 6 -20 -4 Z", "#8fa9dc", false, 2.2)); }
// ── النتوءات من فوق (نص قطرها حوالي 60) ──
function lobe(r, n, am, sd) { var P = [], i; for (i = 0; i < n; i++) { var a = i / n * 6.283; P.push([Math.cos(a) * (r + am * Math.sin(i * 2.4 + sd)), Math.sin(a) * (r + am * Math.cos(i * 1.7 + sd))]); } return closed(P); }
var WDOT = [[-20, -14], [8, -24], [26, -2], [-4, 4], [-28, 14], [14, 20], [-8, 28], [34, -22], [-12, -34]];
function wartT(x, y, s, t, o) {
  o = o || {}; var g = "", i, d = lobe(60, 14, 4, 1), n = o.dots == null ? 9 : o.dots;
  g += '<path d="' + lobe(74, 14, 4, 1) + '" fill="#d98f6c" opacity=".75"/>' + shape(d, WY, false, 3.6);
  for (i = 0; i < 46; i++) { var a = i * 2.4, r = 8.2 * Math.sqrt(i); g += circle(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 7.6 + 2 * hash(i), i % 3 ? "#f3e0a8" : "#e2bd72", false, 1.3).replace('stroke="' + INK + '"', 'stroke="' + WYD + '"'); }
  for (i = 0; i < WDOT.length; i++) { var k = pop((n - i) * 1); if (k > 0) g += circle(WDOT[i][0], WDOT[i][1], 5.4 * k, CLOT, false, 0) + circle(WDOT[i][0] - 1.6, WDOT[i][1] - 1.8, 1.3 * k, "#b0645a", false, 0); }
  if (o.cold) g += '<path d="' + d + '" fill="#eef8ff" opacity="' + f(0.85 * o.cold) + '"/>';
  return G(x, y, s, g + (o.over || ""));
}
function cornT(x, y, s) { return G(x, y, s, circle(0, 0, 50, "#e3a57e", false, 0).replace("/>", ' opacity=".8"/>') + shape(lobe(38, 10, 1.6, 2), "#f0d9a0", false, 3.4) + circle(0, 0, 25, "#e4c27a", false, 2) + circle(0, 0, 13, "#fbf0cc", false, 2.4) + P_("M-26 -14 q8 -14 22 -16", "#fff", 5)); }
function callT(x, y, s) { var g = '<path d="' + lobe(104, 12, 9, 3) + '" fill="#f0d49a" stroke="' + WYD + '" stroke-width="3" stroke-dasharray="10 8"/><path d="' + lobe(74, 12, 8, 5) + '" fill="#f6e3b4"/>', i; g += clipD(lobe(100, 12, 9, 3), [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (i) { return P_("M-120 " + (i * 22) + " q60 -14 120 0 t120 0", "#d8a866", 3.4); }).join("")); return G(x, y, s, g); }
// ── باطن القدم: النقطة (0,0) = مكان النتوء على كورة القدم، الصباع الكبير يمين ──
var SOL = [[-172, -92], [-104, -140], [10, -160], [120, -164], [184, -112], [194, -20], [170, 90], [134, 210], [126, 330], [146, 440], [112, 540], [18, 578], [-78, 544], [-112, 446], [-122, 310], [-152, 170], [-190, 30]];
var TOS = [[116, -242, 74, 98, 4], [14, -250, 42, 80, -2], [-60, -222, 38, 70, -7], [-124, -178, 35, 60, -13], [-178, -122, 33, 50, -20]];
function toeP(T0) { var a = T0[2], b = T0[3]; return "M" + f(-a * 0.66) + " " + f(b * 1.2) + " C" + f(-a * 0.7) + " " + f(b * 0.5) + " " + f(-a * 1.08) + " " + f(b * 0.3) + " " + -a + " " + f(-b * 0.2) + " C" + f(-a * 0.94) + " " + f(-b * 1.08) + " " + f(a * 0.94) + " " + f(-b * 1.08) + " " + a + " " + f(-b * 0.2) + " C" + f(a * 1.08) + " " + f(b * 0.3) + " " + f(a * 0.7) + " " + f(b * 0.5) + " " + f(a * 0.66) + " " + f(b * 1.2) + " Z"; }
function soleF(x, y, s, t, o) {
  o = o || {}; var g = "", bd = closed(SOL), i, w = 1.6 * Math.sin(t * 2.2);
  if (o.leg !== 0) g += shape("M-90 300 C-220 330 -420 470 -900 640 L-900 1000 C-420 820 -200 640 -30 560 Z", "#dc9c78", true, 3.6);
  g += TOS.map(function (T0, i) { return '<g transform="translate(' + T0[0] + ' ' + T0[1] + ') rotate(' + f(T0[4] + w * (i % 2 ? 1 : -1) * 0.6) + ')"><path d="' + toeP(T0) + '" fill="#f0b793" stroke="' + INK + '" stroke-width="3.6"/>' + E(2, -T0[3] * 0.26, T0[2] * 0.68, T0[3] * 0.5, "#fad3b8", 0) + E(-T0[2] * 0.2, -T0[3] * 0.5, T0[2] * 0.24, T0[3] * 0.16, "#fff", 0, ' opacity=".5"') + '</g>'; }).join("");
  g += '<path d="' + bd + '" fill="url(#slG)" stroke="' + INK + '" stroke-width="3.6"/>' + clipD(bd, E(4, -60, 168, 104, "#fad3b8", 0) + E(14, 470, 100, 92, "#fad3b8", 0) + '<path d="M-190 40 C-60 130 -70 300 -112 420 L-300 420 V40 Z" fill="#d98f6c" opacity=".45"/><path d="M210 -160 C150 60 100 200 126 340 C140 420 150 480 60 590 H300 V-160 Z" fill="url(#hatch)" opacity=".8"/>'
    + P_("M-150 96 C-80 124 40 120 150 76 M-136 150 C-70 176 30 168 128 138 M-118 206 C-60 226 30 220 112 196 M-108 262 C-50 278 30 274 108 254 M-104 318 C-50 332 30 330 108 312 M-96 372 C-50 384 30 384 104 372", "#c97f5e", 3.4, ' opacity=".75"') + P_("M-168 -70 C-90 -112 20 -128 170 -128", "#c97f5e", 4, ' opacity=".7"'));
  if (o.red) g += glowC(0, 0, 120 + 12 * Math.sin(t * 8), "gR", o.red);
  g += (o.les == null ? wartT(0, 0, 0.72, t, o.w || {}) : o.les) + (o.over || "");
  return G(x, y, s, g, o.rot || 0);
}
function plainW(c) { return plainN(c) + '<defs><linearGradient id="slG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2a07a"/><stop offset=".35" stop-color="#f3bf9d"/><stop offset=".8" stop-color="#f0b793"/><stop offset="1" stop-color="#d68e6a"/></linearGradient></defs>'; }
// ── سطح جلد القدم من قريب بخطوطه: dv 1 الخطوط بتلف حوالين (cx,cy) ──
function ridges(cx, cy, r, dv, col) { var g = "", i, x; for (i = -16; i <= 16; i++) { var y0 = i * 24 + 12, d = "", up = false; for (x = -420; x <= 420; x += 14) { var e = Math.exp(-x * x / (r * r * 1.5)), sg = y0 < 0 ? -1 : 1, ps = dv * sg * r * 0.92 * e * Math.exp(-Math.abs(y0) / (r * 1.5)), y = y0 + ps + 7 * Math.sin(x / 70 + i * 0.25); d += (up ? " L" : "M") + f(cx + x) + " " + f(cy + y); up = true; } g += P_(d, col || "#cf8b66", 5.4); } return g; }
// ── صباع: طرفه (0,0) وجسمه على +x. gl جوانتي ──
function fing(x, y, s, rot, gl, fl) { return G(x, y, s, '<g transform="scale(1 ' + (fl ? -1 : 1) + ')">' + shape("M0 6 C-10 -36 30 -66 110 -68 C250 -74 420 -84 1200 -96 L1200 92 C420 78 250 66 110 60 C40 56 6 40 0 6 Z", gl ? GLV : "url(#fgA)", false, 3.8) + (gl ? P_("M60 -40 C130 -52 220 -54 300 -56", "#b9dcf2", 8) + P_("M250 -60 q14 50 2 110 M276 -62 q14 52 2 112", GLVD, 4) : shape("M8 -20 C22 -48 56 -62 108 -62 C116 -48 114 -34 106 -26 C70 -26 36 -18 14 -4 C8 -8 6 -14 8 -20 Z", "url(#nlA)", false, 2.8) + P_("M250 -56 q14 48 2 100 M276 -58 q14 50 2 102", SK3, 4)) + '</g>', rot); }
function blade(x, y, s, rot) { return G(x, y, s, shape("M-96 -46 H96 L88 -28 V28 L96 46 H-96 L-88 28 V-28 Z", "#cfd9df", true, 3.6) + P_("M-94 -38 H94 M-94 38 H94", "#fff", 6) + shape("M-60 -7 H-20 A20 20 0 0 1 20 -7 H60 V7 H20 A20 20 0 0 1 -20 7 H-60 Z", "#5b656c", false, 3), rot); }
function magn(x, y, r, t) { return P_("M" + f(x + r * 0.72) + " " + f(y + r * 0.72) + " L" + f(x + r * 1.7) + " " + f(y + r * 1.7), INK, 34) + P_("M" + f(x + r * 0.74) + " " + f(y + r * 0.74) + " L" + f(x + r * 1.68) + " " + f(y + r * 1.68), "#8c5a3a", 25) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="#c3ccd2" stroke-width="13"/>' + P_("M" + f(x - r * 0.68) + " " + f(y - r * 0.3) + " q" + f(r * 0.14) + " " + f(-r * 0.36) + " " + f(r * 0.46) + " " + f(-r * 0.42), "#fff", 8, ' opacity=".8"'); }
function lens(x, y, r, inner, bg) { return '<circle cx="' + f(x + 5) + '" cy="' + f(y + 7) + '" r="' + f(r + 5) + '" fill="' + INK + '" opacity=".35"/>' + clipD("M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z", (bg ? '<rect x="' + f(x - r) + '" y="' + f(y - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + bg + '"/>' : "") + inner) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="#f3d9b4" stroke-width="8"/>'; }
function patch(cx, cy, w, h) { return R(cx - w, cy - h, 2 * w, 2 * h, "#f3bf9d", 0); }
// ══ قطاع الجلد. السطح WS. o: type wart|corn|call|none، U بروز لبره، D نزول لجوه، w العرض، inf خلايا مصابة، ves أوعية طالعة، clot تجلط، crack شق، dead، cold، red، nerve ══
var WS = 480, WVX = [212, 250, 288, 326, 364, 402, 434];
function secG(o) {
  var ty = o.type || "wart", U = o.U || 0, D = o.D || 0, W = o.w || 160, core = o.core || 0;
  var bl = function (x) { return Math.exp(-Math.pow(Math.abs((x - 320) / W), ty === "call" ? 4 : 3.4)); };
  return { bl: bl, top: function (x) { return WS - U * bl(x) + (ty === "wart" ? (U + D > 10 ? 1 : 0) * 5 * Math.sin(x / 7.3) * bl(x) : 0); }, cor: function (x) { return WS + 46 + (ty === "wart" ? Math.min(30, D * 0.3) * bl(x) : ty === "call" ? D * 0.8 * bl(x) : 0) + core * 150 * Math.exp(-Math.pow((x - 320) / 40, 2)); }, bot: function (x) { return WS + 150 + D * bl(x) + 10 * Math.sin(x / 17) + core * 74 * Math.exp(-Math.pow((x - 320) / 74, 2)); } };
}
function ln(fn, a, b, st) { var d = "", x; for (x = a; x <= b; x += st || 8) d += (d ? " L" : "") + f(x) + " " + f(fn(x)); return d; }
function rl(fn, a, b) { var d = "", x; for (x = b; x >= a; x -= 8) d += " L" + f(x) + " " + f(fn(x)); return d; }
function secW(t, o) {
  o = o || {}; var q = secG(o), A = -260, B = 900, s = plainN(o.bg || "#dbe7ee"), g = "", i, j, x, inf = o.inf || 0, cl = o.clot || 0, wart = (o.type || "wart") === "wart" && (o.U || 0) + (o.D || 0) > 6;
  s += o.back || "";
  // الأدمة والدهون
  g += '<path d="M' + ln(q.bot, A, B) + ' V1700 H' + A + ' Z" fill="#df8570" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 40; i++) { x = -200 + (i * 137) % 1040; g += P_("M" + f(x) + " " + f(q.bot(x) + 46 + (i * 53) % 210) + " q14 -8 28 2", "#c4604e", 3.6); }
  g += '<path d="M' + A + ' 900 C0 886 200 914 420 900 S800 890 ' + B + ' 902 V1800 H' + A + ' Z" fill="#efcf86" stroke="' + INK + '" stroke-width="3"/>'; for (i = 0; i < 70; i++) g += circle(-170 + (i % 14) * 70 + (Math.floor(i / 14) % 2) * 35, 940 + Math.floor(i / 14) * 54, 33, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var p = "M" + A + " " + y + " C-60 " + (y - 22) + " 60 " + (y + 20) + " 200 " + y + " S480 " + (y - 18) + " 640 " + y + " S860 " + (y + 14) + " " + B + " " + y, r = P_(p, INK, 30) + P_(p, c, 24) + P_(p, l, 4.6), k; for (k = 0; k < 10; k++) { var xx = wrap(k * 110 + t * 70 * ph, -180, 860); r += E(xx, y + 4 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(826, "#c8372e", "#f0897c", 1) + V(872, "#3f6fa8", "#8fb4dc", -1);
  if (o.nerve) { var nb0 = q.bot(320), dN = "M" + A + " 780 C0 770 180 790 300 770 C316 760 320 740 320 " + f(nb0 + 44); g += P_(dN, INK, 14) + P_(dN, NRV, 9); [-34, -12, 12, 34].forEach(function (z, k) { var e = "M320 " + f(nb0 + 50) + " Q" + f(320 + z * 0.6) + " " + f(nb0 + 34) + " " + f(320 + z) + " " + f(nb0 + 14); g += P_(e, INK, 9) + P_(e, NRV, 5) + glowC(320 + z, nb0 + 14, 34, "gY", o.nerve - 0.2) + circle(320 + z, nb0 + 14, 7, "#fff0a0", false, 2.2); }); }
  // شعيرات قصيرة عادية
  for (x = -180; x < 860; x += 54) if (!wart || q.bl(x) < 0.25) { var yb = q.bot(x), dl = "M" + (x - 7) + " " + f(yb + 90) + " V" + f(yb + 28) + " a7 9 0 0 1 14 0 V" + f(yb + 90); g += P_(dl, INK, 9) + P_(dl, "#d2342c", 5); }
  // البشرة
  var ep = "M" + ln(q.top, A, B) + rl(q.bot, A, B) + " Z";
  g += '<path d="' + ep + '" fill="#f2b8a2" stroke="' + INK + '" stroke-width="3"/>';
  var ce = ""; for (i = 0; i < 34; i++) { x = -250 + i * 34; var a = q.cor(x), b = q.bot(x), n = Math.max(3, Math.round((b - a) / 27)), h = (b - a) / n; for (j = 0; j < n; j++) { var y = a + (j + 0.5) * h, xx = x + (j % 2) * 17, hi = hash(i * 13 + j * 7), sick = inf > 0 && q.bl(xx) > 0.22 && hi < inf, dp = (j + 0.5) / n, dd = sick && o.dead > hi, c = dd ? "#b9c4cc" : sick ? mix("#d9b3e2", "#b57fcb", hi) : mix("#fadcc9", "#e79a88", dp), yy = y + (sick ? 1.6 * Math.sin(t * 5 + i + j) : 0); ce += E(xx, yy, 16, Math.min(h * 0.48, 14), c, 1.8) + E(xx, yy, sick ? 7 : 5, sick ? 6 : 4, dd ? "#7f8d96" : sick ? VIOD : "#a8483f", 0); if (dd) ce += P_("M" + f(xx - 11) + " " + f(yy - 7) + " l8 6 l-3 5 l10 5", INK, 2.2); } }
  g += clipD(ep, ce);
  // الطبقة السطحية
  var co = "M" + ln(q.top, A, B) + rl(q.cor, A, B) + " Z", lx = "", k;
  for (k = 1; k < 5; k++) { var fk = (function (k) { return function (x) { return lerp(q.top(x), q.cor(x), k / 5); }; })(k); lx += P_("M" + ln(fk, A, B), "#c9a05c", 2.6, ' stroke-dasharray="' + (26 + k * 3) + ' 7"'); }
  g += '<path d="' + co + '" fill="' + (wart ? "url(#wkG)" : "#f5dfae") + '" stroke="' + INK + '" stroke-width="2.6"/>' + clipD(co, lx);
  if (o.core) { var cn = "M286 " + f(q.top(286)) + " L354 " + f(q.top(354)) + " C350 " + f(WS + 90) + " 334 " + f(WS + 40 + 150 * o.core) + " 320 " + f(WS + 46 + 148 * o.core) + " C306 " + f(WS + 40 + 150 * o.core) + " 290 " + f(WS + 90) + " 286 " + f(q.top(286)) + " Z"; g += shape(cn, "#e0b45c", true, 3.4) + P_("M302 " + (WS + 6) + " L316 " + f(WS + 120 * o.core + 20) + " M338 " + (WS + 6) + " L326 " + f(WS + 120 * o.core + 20), "#f8e6b0", 4); }
  // الأوعية الطالعة جوه الثؤلول
  if (o.ves) WVX.forEach(function (vx, i) { var kv = clamp(o.ves * 1.6 - i * 0.09), y0 = Math.min(q.bot(vx) + 24, 744), y1 = lerp(q.bot(vx) + 20, q.top(vx) + 26 + (i % 3) * 9, ease(kv)), c = clamp(cl * 1.7 - (i * 3 % 7) * 0.1), col = "#d8342b", ym = lerp(y1, y0 + 60, 0.4), dk = "M" + (vx - 6) + " " + f(ym) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(ym + 10), d = "M" + (vx - 6) + " " + f(y0 + 60) + " V" + f(y1 + 8) + " a6 8 0 0 1 12 0 V" + f(y0 + 60), z;
    if (kv <= 0) return; g += P_("M" + vx + " " + f(y0 + 48) + " V" + f(y1 + 14), "#e58e7a", 25) + P_(d, INK, 9.4) + P_(d, col, 5.6) + op(c, P_(dk, CLOT, 7));
    if (c < 0.95) for (z = 0; z < 3; z++) { var p = wrap(t * 0.5 * (1 - c) + z / 3 + i * 0.13, 0, 1); g += op(1 - c, circle(p < 0.5 ? vx - 6 : vx + 6, lerp(y0 + 50, y1 + 6, p < 0.5 ? p * 2 : 2 - p * 2), 4.4, "#ffb3a6", false, 0)); }
    if (c > 0) g += E(vx, y1 + 6, 10 * c, 11 * c, CLOT, 1.5) + E(vx, q.top(vx) + 5, 6 * c, 3.6 * c, CLOT, 0); });
  if (o.cold) g += '<path d="M' + ln(q.top, 60, 580) + rl(function (x) { return q.top(x) + (q.bot(x) - q.top(x)) * 0.94 * Math.pow(q.bl(x), 0.6); }, 60, 580) + ' Z" fill="#dff1fc" opacity="' + f(0.62 * o.cold) + '"/>';
  if (o.crack) { var cr = o.crack, dC = "M304 " + (WS - 1) + " L" + 313 + " " + f(WS + 40 * cr) + " L306 " + f(WS + 76 * cr) + " L318 " + f(WS + 122 * cr) + " L326 " + f(WS + 74 * cr) + " L322 " + f(WS + 38 * cr) + " L336 " + (WS - 1) + " Z"; g += shape(dC, "#8c3a30", false, 3.4) + '<path d="M307 ' + (WS - 4) + ' H333 V' + (WS + 3) + ' H307 Z" fill="' + (o.bg || "#dbe7ee") + '"/>'; }
  if (o.red) g += glowC(320, q.bot(320), 220 + 14 * Math.sin(t * 7), "gR", o.red);
  return '<defs><linearGradient id="wkG" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="580" y2="0"><stop offset="0" stop-color="#f5dfae"/><stop offset=".25" stop-color="#e6bd66"/><stop offset=".5" stop-color="#edcf86"/><stop offset=".75" stop-color="#e6bd66"/><stop offset="1" stop-color="#f5dfae"/></linearGradient></defs>' + s + g + P_("M" + ln(q.top, A, B), INK, 4) + (o.over || "");
}
// ── أدوات ──
function wetFloor(y, t, pool) { var s = R(-900, y, 2440, 900, TILW, 0), i; for (i = -8; i < 14; i++) s += P_("M" + f(320 + (i * 130 - 330) * 0.7) + " " + y + " L" + f(320 + (i * 130 - 330) * 2.6) + " " + (y + 700), "#5f7681", 4); [0, 60, 150, 270, 420].forEach(function (z) { s += line(-900, y + z, 1540, y + z, "#5f7681", 4); }); [[140, 40, 120], [500, 90, 150], [260, 190, 190], [600, 260, 130], [60, 290, 110]].forEach(function (q, k) { s += E(q[0], y + q[1], q[2] + 5 * Math.sin(t * 2 + k), q[2] * 0.17, "#bfe3f0", 2.4, ' opacity=".8"') + P_("M" + (q[0] - q[2] * 0.5) + " " + (y + q[1] - 4) + " q" + q[2] * 0.3 + " -8 " + q[2] * 0.6 + " 0", "#fff", 5); }); return s + line(-900, y, 1540, y, INK, 4); }
function poolB(y, t) { var s = plainW("#cfe6ea"), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) s += R(-60 + i * 92, 190 + j * 92, 88, 88, (i + j) % 2 ? "#e4f1f2" : "#d5e9ec", 1.6, 4); s += R(-900, y - 170, 2440, 172, "#4fb0d0", 3.4); for (j = 0; j < 4; j++) { var d = "M-100 " + (y - 140 + j * 38); for (i = 0; i < 16; i++) d += " q15 " + (i % 2 ? 12 : -12) + " 30 0 t30 0"; s += '<g transform="translate(' + f(24 * Math.sin(t * 1.3 + j)) + ' 0)">' + P_(d, "#bfe9f4", 5) + '</g>'; } return s + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", INK, 15) + P_("M470 " + (y - 210) + " V" + (y - 60) + " M540 " + (y - 210) + " V" + (y - 60) + " M470 " + (y - 210) + " q0 -40 -34 -40 M540 " + (y - 210) + " q0 -40 -34 -40 M470 " + (y - 150) + " H540 M470 " + (y - 105) + " H540", "#d5dde2", 9); }
function flopS(x, y, s, h, t, front) { var g = footGeo(h), r = g.r, a = [r(-186, 2), r(-100, 0), [0, 5], [84, 2]], b = [[88, 20], [0, 26], r(-100, 24), r(-190, 26)]; return G(x, y, s, front ? P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], INK, 25) + P_("M44 -28 C20 -66 -40 -78 " + pd([r(-92, -8)])[0], "#e07a3a", 18) + P_("M36 -36 C14 -62 -30 -72 " + pd([r(-74, -30)])[0], "#ffb27a", 5) : '<path d="M' + pd(a).join(" L") + " Q" + "98 10 88 20 L" + pd(b.slice(1)).join(" L") + ' Z" fill="#2f7f8a" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>'); }
function cryo(x, y, s, t, k) { var g = shape("M0 -12 L70 -20 L70 20 L0 12 Z", "#dfe6ea", false, 3.4) + shape("M70 -34 H250 C262 -34 262 34 250 34 H70 Z", "#aeb9c2", true, 3.6) + R(110, -36, 44, 72, "#3f86b8", 3, 4) + P_("M84 -20 H240", "#fff", 7) + shape("M250 -30 H700 V30 H250 Z", "#8c98a2", false, 3.6), i; if (k > 0) for (i = 0; i < 12; i++) { var p = wrap(t * 1.6 + i / 12, 0, 1); g += op(k * (1 - p) * 0.85, E(-10 - 90 * p, (hash(i) - 0.5) * 90 * p, 10 + 34 * p, 10 + 34 * p, "#f3fbff", 0)); } return G(x, y, s, g, -28); }
function frost(x, y, r, k) { if (k <= 0) return ""; var g = "", i, j; for (i = 0; i < 12; i++) { var d = "M0 0 V" + f(-r * k * (i % 2 ? 0.72 : 1)); for (j = 1; j < 5; j++) { var yy = -r * k * (i % 2 ? 0.72 : 1) * (0.35 + j * 0.14), w = 20 * k * (1.2 - j * 0.18); d += " M" + f(-w) + " " + f(yy - w) + " L0 " + f(yy) + " L" + f(w) + " " + f(yy - w); } g += '<g transform="rotate(' + i * 30 + ')">' + P_(d, "#7fb2d3", 9) + P_(d, "#fbfeff", 5) + '</g>'; } return G(x, y, 1, g); }
function thermo(x, y, k) { var h = 330 * k; return G(x, y, 1, R(-26, -210, 52, 400, "#f8f2e4", 4, 26) + circle(0, 204, 44, "#4f94c8", false, 4) + R(-12, 190 - h, 24, h + 20, "#4f94c8", 0, 10) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return line(30, -180 + i * 52, 48, -180 + i * 52, INK, 4); }).join("")); }
function calW(x, y, s, top, big, k, fl) { return pbub(x, y, k, G(0, 0, s, card(-90, -96, 180, 196) + R(-90, -96, 180, 54, RED_, 3, 12) + T(top, 0, -57, 32, "#fff", 900) + T(big, 0, 54, String(big).length > 3 ? 46 : 84, INK, 900) + line(-46, -110, -46, -82, INK, 8) + line(46, -110, 46, -82, INK, 8) + (fl > 0 && fl < 1 ? '<g transform="translate(0 -42) scale(1 ' + f(Math.cos(fl * 3.14)) + ')">' + R(-88, 0, 176, 138, "#fffaf0", 3, 8) + '</g>' : ""))); }
// ── ولد صغير (راس وكتاف) ──
function kidW(x, y, s, t) { var bl = wrap(t, 0, 3) < 0.12, g = shape("M-60 110 C-150 130 -190 190 -200 340 H200 C190 190 150 130 60 110 Z", "#e2a13c", true, 3.6) + P_("M-60 126 C-30 160 30 160 60 126", "#fff6df", 13) + [230, 280, 330].map(function (y) { return P_("M-190 " + y + " H190", "#fff6df", 11); }).join("") + shape("M-34 90 V126 C-20 150 20 150 34 126 V90 Z", SK1, false, 3.2);
  g += [-1, 1].map(function (z) { return E(z * 128, 6, 24, 30, SK1, 3.4) + P_("M" + z * 126 + " -6 q" + z * 12 + " 10 " + z * 2 + " 24", SK3, 3.4); }).join("") + shape("M0 -136 C96 -136 130 -70 126 8 C122 80 70 122 0 122 C-70 122 -122 80 -126 8 C-130 -70 -96 -136 0 -136 Z", "#f6cba8", false, 3.8);
  g += shape("M-130 -12 C-146 -120 -80 -176 0 -174 C92 -176 146 -110 130 -10 C118 -48 100 -70 84 -78 C60 -56 20 -60 6 -82 C-20 -56 -70 -54 -92 -70 C-112 -54 -122 -34 -130 -12 Z", "#8a5230", true, 3.6) + P_("M-70 -130 q30 -24 66 -20 M20 -146 q40 2 64 30", "#b87a4c", 6) + shape("M-10 -170 C-20 -206 14 -214 26 -196 C14 -196 12 -182 16 -170 Z", "#8a5230", false, 3.2);
  g += [-1, 1].map(function (z) { return (bl ? P_("M" + (z * 48 - 20) + " 10 q20 12 40 0", INK, 6) : E(z * 48, 8, 21, 25, "#fff", 3) + circle(z * 48, 12, 13, "#4a3020", false, 0) + circle(z * 48 + 5, 6, 4.6, "#fff", false, 0)) + P_("M" + (z * 48 - 22) + " -34 q22 -14 44 0", "#8a5230", 7) + E(z * 82, 54, 20, 12, "#ee9a86", 0, ' opacity=".7"'); }).join("") + P_("M-8 34 q8 10 16 0", INK, 4.4) + shape("M-42 62 Q0 78 42 62 Q30 104 0 104 Q-30 104 -42 62 Z", "#7a2424", false, 3.4) + shape("M-36 65 Q0 79 36 65 L31 77 Q0 90 -31 77 Z", "#fff", false, 0);
  return G(x, y, s, g); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.56 + (text.match(/[شسصض]/g) || []).length * sz * 0.38 + 48; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
// ══ رسومات «شظية الخشب»: splin() شظية، woodT() ترابيزة خشب، fingS() صباع من الجنب، fingP() صباع من ناحية البصمة، tweezV() ملقاط ══
var SPL = "#9a5a26", SPLD = "#5e3212", SPLL = "#c98a4c", TB = "#b98552", TBD = "#8a5a30", TBL = "#d0a06c", STEEL = "#c3cdd3", STEELD = "#8b99a3";
// السن عند (0,0) والجسم على +x بطول L وعرض w. cut=[a,b] يرسم جزء بس، والكسر مسنن
function splin(x, y, s, rot, L, w, cut) {
  var h = w / 2, d = "M0 0 L" + f(L * 0.3) + " " + f(-h * 0.62) + " L" + f(L * 0.62) + " " + f(-h * 0.9) + " L" + f(L - 14) + " " + f(-h) + " L" + f(L + 8) + " " + f(-h * 0.72) + " L" + f(L - 10) + " " + f(-h * 0.4) + " L" + f(L + 20) + " " + f(-h * 0.1) + " L" + f(L - 8) + " " + f(h * 0.2) + " L" + f(L + 10) + " " + f(h * 0.6) + " L" + f(L - 12) + " " + f(h) + " L" + f(L * 0.55) + " " + f(h * 0.86) + " L" + f(L * 0.25) + " " + f(h * 0.5) + " Z";
  var g = shape(d, SPL, false, 3.4) + P_("M" + f(L * 0.16) + " " + f(-h * 0.12) + " L" + f(L * 0.92) + " " + f(-h * 0.5), SPLL, 3.4) + P_("M" + f(L * 0.3) + " " + f(h * 0.2) + " L" + f(L * 0.9) + " " + f(h * 0.12) + " M" + f(L * 0.42) + " " + f(h * 0.5) + " L" + f(L * 0.88) + " " + f(h * 0.6), SPLD, 2.6);
  if (w > 150) for (var i = 0; i < 26; i++) { var u0 = 0.25 + 0.7 * hash(i), v0 = (hash(i + 40) - 0.5) * 1.5 * (0.35 + 0.6 * u0), l0 = L * (0.08 + 0.12 * hash(i + 80)); g += P_("M" + f(L * u0) + " " + f(h * v0) + " q" + f(l0 / 2) + " " + f(9 * (hash(i + 9) - 0.5)) + " " + f(Math.min(l0, L * 0.96 - L * u0)) + " 0", i % 3 ? SPLD : SPLL, i % 3 ? 4 : 6, ' opacity=".75"'); }
  if (cut) {
    var J = function (c, up) { var P = [[c - 3, -h - 9], [c + 9, -h * 0.55], [c - 9, -h * 0.2], [c + 13, h * 0.15], [c - 7, h * 0.55], [c + 5, h + 9]]; return (up ? P : P.reverse()).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); };
    var a = cut[0], b = cut[1], lo = a > 0 ? J(a, 0) : "-20 " + f(h + 30) + " L-20 " + f(-h - 30), hi = b < L ? J(b, 1) : f(L + 40) + " " + f(-h - 30) + " L" + f(L + 40) + " " + f(h + 30);
    g = clipD("M" + lo + " L" + hi + " Z", g) + clipD(d, (a > 0 ? P_("M" + lo, INK, 7) : "") + (b < L ? P_("M" + hi, INK, 7) : ""));
  }
  return G(x, y, s, g, rot);
}
// ترابيزة خشب: y مكان الحافة البعيدة
function woodT(y) {
  var g = R(-900, y, 2440, 1400, TB, 0), i, k;
  for (i = 0; i < 26; i++) { var yy = y + 26 + i * i * 1.5 + i * 13, c = i % 3 ? TBD : TBL, a = 5 + i * 0.7; g += '<path d="M-900 ' + f(yy) + [0, 1, 2, 3, 4, 5].map(function (q) { var x0 = -900 + q * 400; return " C" + (x0 + 130) + " " + f(yy - a * (1 + hash(i * 7 + q))) + " " + (x0 + 270) + " " + f(yy + a * (1 + hash(i * 3 + q))) + " " + (x0 + 400) + " " + f(yy); }).join("") + '" fill="none" stroke="' + c + '" stroke-width="' + f(2 + i * 0.09) + '" opacity="' + (i % 3 ? 0.55 : 0.9) + '"/>'; }
  [[560, y + 95, 0.6], [90, y + 380, 1.25], [600, y + 560, 1.1]].forEach(function (q) { for (k = 3; k > 0; k--) g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + 26 * k * q[2] + '" ry="' + 9 * k * q[2] + '" fill="' + (k === 1 ? TBD : TB) + '" stroke="' + TBD + '" stroke-width="3"/>'; });
  return g + line(-900, y, 1540, y, INK, 4);
}
var FGS = "M-1100 -150 C-760 -140 -480 -128 -330 -124 C-210 -124 -70 -110 -22 -52 C14 -8 8 52 -40 86 C-104 126 -230 104 -330 108 C-560 118 -800 132 -1100 140 Z";
// صباع من الجنب، طرفه عند (0,0) وداخل من الشمال. red احمرار حوالين مكان الدخول (-6,34)
function fingS(x, y, s, rot, o) {
  o = o || {}; var g = shape(FGS, "url(#fgS)", false, 4.4), i, k = o.red || 0;
  var inn = '<path d="M-1100 60 C-600 70 -330 58 -200 66 C-110 70 -60 60 -10 34 L0 180 H-1100 Z" fill="#c9785a" opacity=".3"/>';
  for (i = 0; i < 6; i++) inn += P_("M" + (-250 + i * 12) + " " + (92 - i * 13) + " C" + (-150 + i * 10) + " " + (98 - i * 14) + " " + (-76 + i * 4) + " " + (84 - i * 13) + " " + (-34 + i * 5) + " " + (46 - i * 11), "#c98463", 2.6);
  inn += '<circle cx="-6" cy="34" r="' + f(96 * k + 0.1) + '" fill="url(#gR)" opacity="' + f(k) + '"/>';
  g += clipD(FGS, inn) + P_(FGS, INK, 4.4);
  // الضفر
  var N = "M-262 -121 C-280 -96 -268 -66 -230 -60 C-160 -50 -84 -34 -26 -38 C-6 -42 -12 -62 -34 -78 C-70 -104 -190 -124 -262 -121 Z";
  g += P_("M-276 -122 C-300 -92 -286 -52 -236 -46 C-190 -40 -140 -34 -100 -26", "#b9704f", 4) + shape(N, "#f3b9ab", false, 3.4) + '<path d="M-262 -121 C-280 -96 -268 -66 -230 -60 C-244 -78 -246 -100 -236 -120 Z" fill="#fbe3da"/>' + '<path d="M-26 -38 C-6 -42 -12 -62 -34 -78 L-62 -90 C-46 -74 -44 -54 -58 -39 Z" fill="#fbf5e8" stroke="' + INK + '" stroke-width="2.4"/>' + P_("M-216 -100 C-160 -100 -110 -92 -74 -78", "#fff", 7);
  g += P_("M-420 -124 C-404 -104 -404 -84 -416 -64 M-452 -126 C-436 -104 -436 -80 -450 -58 M-410 108 C-398 94 -398 82 -406 70", "#b9704f", 4);
  return G(x, y, s, g, rot);
}
// صباع قايم والبصمة ناحيتنا. القمة عند (330,498)، bump بيشد الجلد لفوق عند الجرح
function fingP(t, o) {
  o = o || {}; var b = o.bump || 0, i, d = "M70 1700 C96 1240 92 940 112 770 C126 650 176 560 " + f(250) + " " + f(520) + " C268 " + f(511) + " 276 " + f(508 - b) + " 290 " + f(505 - b) + " C304 " + f(504 - b) + " 312 499 334 498 C450 500 534 610 548 770 C562 940 558 1240 584 1700 Z";
  var g = '<path d="M440 480 C540 540 520 760 530 900 L560 1700 H760 V480 Z" fill="#c9785a" opacity=".3" filter="url(#soft)"/>';
  for (i = 1; i < 15; i++) { var w = 14 + i * 19, h = 16 + i * 23, cy = 730 + i * 3; g += '<path d="M' + f(330 - w) + ' ' + f(cy + h * 0.75) + ' C' + f(330 - w * 1.2) + ' ' + f(cy - h * 0.5) + ' ' + f(330 - w * 0.6) + ' ' + f(cy - h) + ' 330 ' + f(cy - h) + ' C' + f(330 + w * 0.6) + ' ' + f(cy - h) + ' ' + f(330 + w * 1.2) + ' ' + f(cy - h * 0.5) + ' ' + f(330 + w) + ' ' + f(cy + h * 0.75) + '" fill="none" stroke="#cf8b69" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>'; }
  for (i = 0; i < 5; i++) g += P_("M60 " + (1010 + i * 26) + " C200 " + (1040 + i * 26) + " 440 " + (1040 + i * 26) + " 600 " + (1010 + i * 26), "#cf8b69", 3);
  g += P_("M150 760 C158 680 186 620 230 580", "#fbdcc4", 16) + '<circle cx="290" cy="520" r="' + f(150 * (o.red || 0) + 0.1) + '" fill="url(#gR)" opacity="' + f(clamp(o.red || 0)) + '"/>' + (o.inn || "");
  return shape(d, "url(#slG)", false, 4.6) + clipD(d, g) + P_(d, INK, 4.6);
}
// ملقاط: الطرفين عند (±gap,0) والجسم لفوق
function tweezV(x, y, s, rot, gap) {
  var g = ""; [-1, 1].forEach(function (z) { var q = z * gap, m = z * (54 + gap * 1.2), a = "M" + f(q) + " 0 L" + f(q + z * 7) + " -58 C" + f(q + z * 14) + " -130 " + f(m) + " -190 " + f(m + z * 14) + " -300 C" + f(m + z * 24) + " -480 " + f(z * 50) + " -760 " + f(z * 14) + " -1000";
    g += '<g fill="none" stroke-linejoin="round" stroke-linecap="butt"><path d="' + a + '" stroke="' + INK + '" stroke-width="33"/><path d="' + a + '" stroke="' + STEEL + '" stroke-width="25"/></g><g transform="translate(' + z * 6 + ' 0)">' + P_(a, STEELD, 6) + '</g><g transform="translate(' + -z * 6 + ' 0)">' + P_(a, "#f5f9fa", 5) + '</g>' + P_("M" + f(q - 16) + " 1 H" + f(q + 16), INK, 4) + [0, 1, 2].map(function (i) { return P_("M" + f(q - z * 11) + " " + (-10 - i * 10) + " h" + z * 12, INK, 2.4); }).join(""); });
  return G(x, y, s, g, rot);
}
function defsS() { return '<defs><linearGradient id="fgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d3b6"/><stop offset=".5" stop-color="#f0b793"/><stop offset="1" stop-color="#d68e6a"/></linearGradient></defs>'; }
// الراجل في الفيديو ده: شعر أسود كيرلي وسويتر أخضر
CURLH = "#2b2422"; CURLL = "#5f5049"; KNIT = "#4c8a78"; KNITD = "#35685a";
// ══ قطاع الجلد المشترك ══ السطح عند y=SS. الشظية العميقة DEEP والسطحية SHAL
var SS = 330, DEEP = { x: 372, y: 770, a: -106, L: 400, w: 74 }, SHAL = { x: 470, y: 392, a: -169, L: 250, w: 34 };
function bulge(b, x, y) { return b ? b * Math.exp(-Math.pow((x - 330) / 190, 2)) * clamp(1 - (y - SS) / 640) : 0; }
// خلية مناعة بوش. mood: calm / alert / bite / tired
function wbcF(x, y, s, t, i, mood, dx) {
  var P = [], k, b = mood === "tired" ? 3 : 5; for (k = 0; k < 9; k++) { var a = k / 9 * 6.283, r = 44 + b * Math.sin(t * 4 + k * 2.1 + i); P.push([Math.cos(a) * r, Math.sin(a) * r * (mood === "tired" ? 0.86 : 1)]); }
  var g = '<path d="' + closed(P) + '" fill="#f1f7fd" stroke="' + INK + '" stroke-width="3.6"/>' + E(-14, 20, 13, 9, "#c3d3ee", 0) + E(12, 23, 12, 8, "#c3d3ee", 0), l = (dx == null ? 3 : dx);
  if (mood === "tired") g += P_("M-24 -8 q9 7 18 0 M6 -8 q9 7 18 0", INK, 4) + P_("M-9 14 q9 -8 18 0", INK, 3.6) + G(34, -28 + 6 * Math.sin(t * 3 + i), 0.5, dropS(0, 0, 1, "#7fc3e6"));
  else { g += circle(-15, -10, 11, "#fff", false, 2.6) + circle(15, -10, 11, "#fff", false, 2.6) + circle(-15 + l, -9, 5.4, "#28406e", false, 0) + circle(15 + l, -9, 5.4, "#28406e", false, 0);
    if (mood === "alert") g += P_("M-28 -28 L-8 -20 M28 -28 L8 -20", INK, 5) + E(0, 14, 8, 9, "#7a2424", 2.6);
    else if (mood === "bite") { var o = 4 + 13 * Math.abs(Math.sin(t * 8 + i)); g += P_("M-28 -28 L-8 -20 M28 -28 L8 -20", INK, 5) + shape("M-20 8 Q0 2 20 8 Q18 " + f(10 + o) + " 0 " + f(12 + o) + " Q-18 " + f(10 + o) + " -20 8 Z", "#7a2424", false, 2.8) + P_("M-14 9 l5 7 l5 -8 l5 8 l5 -8 l5 7", "#fff", 3.4); }
    else g += P_("M-9 12 q9 8 18 0", INK, 3.4); }
  return G(x, y, s, g);
}
function bac(x, y, s, r, t) { return G(x, y, s, P_("M-30 0 q-10 " + f(-10 * Math.sin(t * 9 + x)) + " -20 0 t-18 0", INK, 3.4) + R(-30, -17, 60, 34, "#7bab3f", 3.4, 17) + E(-6, -8, 16, 4, "#c4e08a", 0) + circle(6, -2, 6, "#fff", false, 1.8) + circle(20, -2, 6, "#fff", false, 1.8) + circle(8, -1, 2.8, INK, false, 0) + circle(22, -1, 2.8, INK, false, 0) + P_("M0 -11 L10 -7 M26 -11 L18 -7", INK, 2.8) + P_("M9 9 q5 -4 10 0", INK, 2.4), r); }
// o: bulge, red, wide (توسيع الأوعية), nerve, deep (0..1 نزول الشظية), shal ({k: زق لبره}), noDead, flake, eyes, back, over, pus, hot (توهج الخشب)
function secP(t, o) {
  o = o || {}; var b = o.bulge || 0, D = function (x, y) { return y - bulge(b, x, y); }, s = defsN() + defsS() + bgCol("#d3e6ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".2"/>' + (o.back || ""), i, j, x, g = "", w = 1 + 0.75 * (o.wide || 0);
  var stick = "", shal_ = "", top = [], ed = [], fat = []; for (x = -200; x <= 840; x += 20) { top.push(f(x) + " " + f(D(x, SS + 4 * Math.sin(x / 31)))); ed.push(f(x) + " " + f(D(x, SS + 290 + 17 * Math.sin(x / 34)))); fat.push(f(x) + " " + f(SS + 640 + 14 * Math.sin(x / 60))); }
  // الأدمة والدهون
  g += '<path d="M' + top.join(" L") + ' V1900 H-200 Z" fill="#ef9f8a"/>' + '<path d="M' + ed.join(" L") + ' V1900 H-200 Z" fill="#e58d79"/>';
  for (i = 0; i < 46; i++) { x = -160 + (i * 197) % 980; var y = SS + 330 + (i * 71) % 290; g += P_("M" + x + " " + f(D(x, y)) + " q22 " + (i % 2 ? -11 : 10) + " 48 2", i % 3 ? "#cf6f5e" : "#f4b3a2", 3.4); }
  g += '<path d="M' + fat.join(" L") + ' V1900 H-200 Z" fill="#edc873" stroke="' + INK + '" stroke-width="3"/>';
  for (j = 0; j < 4; j++) for (i = 0; i < 14; i++) { var fx = -160 + i * 74 + (j % 2) * 37, fy = SS + 688 + j * 58; g += circle(fx, fy, 37, j % 2 ? "#f3d68a" : "#f8dfa0", false, 2.6) + E(fx - 11, fy - 14, 10, 6, "#fff4cf", 0); }
  // شعيرات طالعة لفوق، وبعدين الشريان والوريد
  [[60, 0], [150, 1], [250, 0], [470, 1], [560, 0], [650, 1], [-40, 1]].forEach(function (c, q) { var cx = c[0], y0 = SS + 590, y1 = SS + 336 + (q % 2) * 24, d = "M" + (cx - 13) + " " + f(D(cx, y0)) + " C" + (cx - 30) + " " + f(D(cx, y0 - 100)) + " " + (cx - 20) + " " + f(D(cx, y1 + 40)) + " " + (cx - 8) + " " + f(D(cx, y1)), e = "M" + (cx - 8) + " " + f(D(cx, y1)) + " C" + (cx + 4) + " " + f(D(cx, y1 - 24)) + " " + (cx + 24) + " " + f(D(cx, y1 + 10)) + " " + (cx + 20) + " " + f(D(cx, y1 + 60)) + " S" + (cx + 6) + " " + f(D(cx, y0 - 60)) + " " + (cx + 22) + " " + f(D(cx, y0 + 30)); g += P_(d + e.replace(/^M[^C]*/, " "), INK, 14 * w) + P_(e, "#4b76b0", 9 * w) + P_(d, "#cf3b30", 9 * w); });
  [[SS + 548, "#cf3b30", "#f49487", 1, 30], [SS + 600, "#44699f", "#93b6de", -1, 27]].forEach(function (v) { var W = v[4] * (1 + 0.55 * (o.wide || 0)) * (1 + 0.04 * Math.sin(t * 7)), y = v[0], d = "M-220 " + y + " C-60 " + (y - 30) + " 60 " + (y + 26) + " 220 " + y + " S480 " + (y - 26) + " 640 " + y + " S800 " + (y + 20) + " 880 " + y; g += P_(d, INK, W + 8) + P_(d, v[1], W) + P_(d, v[2], W * 0.18); for (var k = 0; k < 10; k++) { var xx = wrap(k * 104 + t * 95 * v[3], -200, 840); g += E(xx, y + 7 * Math.sin((xx + 40) / 70), 11, 6.4, v[2], 0); } });
  // العصب
  var nv = "M-220 " + (SS + 486) + " C-40 " + (SS + 470) + " 90 " + (SS + 500) + " 210 " + (SS + 484) + " S640 " + (SS + 470) + " 880 " + (SS + 488); g += P_(nv, INK, 17) + P_(nv, NRV, 11) + P_(nv, "#fdeaa8", 3);
  [[108, 316], [208, 306], [520, 312], [606, 322]].forEach(function (n, q) { var d = "M" + (n[0] - 34) + " " + (SS + 484) + " C" + n[0] + " " + f(D(n[0], SS + 450)) + " " + (n[0] - 14) + " " + f(D(n[0], SS + 390)) + " " + n[0] + " " + f(D(n[0], SS + n[1])); g += P_(d, INK, 11) + P_(d, NRV, 6.4) + circle(n[0], D(n[0], SS + n[1]), 8, NRV, false, 2.8); if (o.nerve) g += glowC(n[0], D(n[0], SS + n[1]), 62 + 16 * Math.sin(t * 14 + q), "gY", o.nerve); });
  if (o.nerve) for (i = 0; i < 9; i++) g += glowC(wrap(320 - i * 90 - t * 420, -200, 720), SS + 482, 34, "gY", o.nerve);
  // خلايا البشرة الحية
  var RC_ = ["#f7cfb4", "#f3bca2", "#efa893", "#e99585", "#e08074", "#d56c65"];
  g += '<path d="M' + ed.join(" L") + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  for (j = 0; j < 6; j++) { var cw = 66 - j * 3, ch = 27 + j * 2.6, cy = SS + 82 + j * 34 + j * j * 0.8; for (i = -3; i < 13; i++) { x = i * cw + (j % 2) * cw / 2 + 8 * hash(i + j * 20); var yy = D(x, cy + (j > 3 ? 10 * Math.sin(x / 34) * (j - 3) / 2 : 0)) + 1.6 * Math.sin(t * 2 + i + j); if (o.rise) yy -= 9 * o.rise * Math.sin(t * 5 - j * 0.9); g += R(x - cw / 2 + 1.5, yy - ch / 2, cw - 3, ch, RC_[j], 2.6, 12) + (o.eyes && j > 0 && Math.abs(x - 312) > 40 && Math.abs(x - 312) < 40 + 200 * o.eyes ? [-9, 9].map(function (q) { return circle(x + q, yy - 1, 7.4, "#fff", false, 1.8) + circle(x + q + (x > 312 ? -3 : 3), yy - 1, 3.4, INK, false, 0); }).join("") : j > 0 ? E(x, yy, 8, 5.4, "#a9453f", 0) : ""); } }
  // الطبقة الميتة: رقايق
  for (j = 3; j >= 0; j--) for (i = -2; i < 9; i++) { x = i * 92 + (j % 2) * 46; yy = D(x, SS + 8 + j * 14); var lift = o.flake && j === 0 ? clamp(o.flake * 1.5 - hash(i + 9) * 0.6) : 0; if (lift < 1) g += G(x + 60 * lift, yy - 110 * lift * lift, 1, op(1 - lift * lift, shape("M-50 2 C-30 -9 26 -10 50 -1 C34 9 -26 11 -50 2 Z", ["#f3e0bd", "#ecd3aa", "#f0dab4", "#e8caa0"][j], false, 2.6)), 30 * lift); }
  if (o.red) g += glowC(330, D(330, SS + 190), 330 + 14 * Math.sin(t * 6), "gR", 0.85 * o.red) + glowC(330, D(330, SS + 300), 260, "gR", 0.5 * o.red);
  g += o.mid || "";
  if (o.deep != null) { var q = DEEP, a = q.a * Math.PI / 180, up = (1 - o.deep) * 330, dx = q.x + Math.cos(a) * up, dy = q.y + Math.sin(a) * up - bulge(b, 340, SS + 260); if (o.hot) g += glowC(dx + Math.cos(a) * 200, dy + Math.sin(a) * 200, 250 + 20 * Math.sin(t * 8), "gY", o.hot); g += splin(dx, dy, 1, q.a, q.L + 10, q.w + 14).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#8e332a"').replace(/stroke="#(?!2a|2b)[0-9a-f]{6}"/g, 'stroke="#8e332a"') + (stick = splin(dx, dy, 1, q.a, q.L, q.w)); }
  if (o.shal) { var z = o.shal.k || 0; g += shal_ = splin(SHAL.x - 118 * z, SHAL.y - 96 * z, 1, SHAL.a - 8 * z, SHAL.L, SHAL.w); }
  s += clipD("M" + top.join(" L") + " V1900 H-200 Z", g) + (o.deep != null && o.deep < 0.95 ? stick : "") + P_("M" + top.join(" L"), INK, 4.4) + (o.shal ? shal_ : "");
  return s + (o.over || "");
}
function bigUp(x, y0, y1, w, col) { return shape("M" + x + " " + y1 + " L" + (x + w) + " " + (y1 + w * 1.1) + " H" + (x + w * 0.45) + " V" + y0 + " H" + (x - w * 0.45) + " V" + (y1 + w * 1.1) + " H" + (x - w) + " Z", col, false, 4); }
function plank(x, y, rot) { var g = R(-420, -62, 840, 124, TB, 4.4, 8), i; for (i = 0; i < 4; i++) g += P_("M-410 " + (-38 + i * 26) + " C-200 " + (-52 + i * 28) + " 40 " + (-22 + i * 24) + " 410 " + (-40 + i * 27), i % 2 ? TBL : TBD, 3.6); g += E(120, 8, 44, 17, TB, 3) + E(120, 8, 22, 8, TBD, 0); for (i = 0; i < 7; i++) g += P_("M" + (-380 + i * 118) + " -62 l26 -20", SPLD, 6); return G(x, y, 1, g, rot); }
function grip(x, y, s, t) { var g = "", i; for (i = 0; i < 4; i++) g += shape("M" + (-84 + i * 42) + " -58 C" + (-84 + i * 42) + " -84 " + (-46 + i * 42) + " -84 " + (-46 + i * 42) + " -58 V34 C" + (-46 + i * 42) + " 58 " + (-84 + i * 42) + " 58 " + (-84 + i * 42) + " 34 Z", SK1, false, 3.4) + P_("M" + (-76 + i * 42) + " -14 h22", SK3, 3); return G(x, y, s, g); }
// إيد ماسكة ملقاط أفقي: طرف الملقاط عند (x,y) والجسم ناحية اليمين
function tweezH(x, y, rot, gap, far) { return G(x, y, 1, fing((far || 210) + 10, 70, 0.9, 24, 0, 1) + tweezV(0, 0, 1, 90, gap) + fing(far || 210, -62, 0.95, -20), rot); }
function needleS(x, y, rot) { return G(x, y, 1, shape("M0 0 L120 -8 L430 -10 C450 -10 450 10 430 10 L120 8 Z", STEEL, false, 3.4) + P_("M30 -1 L400 -4", "#fff", 3) + E(412, 0, 13, 4, INK, 0), rot); }
function xrayF(t, k) {   // أشعة إيد: عضم بس
  var g = R(76, 150, 488, 760, "#8d99a1", 4, 14) + R(98, 172, 444, 716, "#12222e", 3, 8), F = [[196, 520, 150, 330], [262, 480, 246, 250], [336, 476, 344, 226], [408, 500, 436, 272]], i;
  g += '<g opacity=".28" stroke="#9fc4da" stroke-linecap="round" fill="none">' + F.map(function (q) { return '<path d="M' + q[0] + ' ' + q[1] + ' L' + q[2] + ' ' + q[3] + '" stroke-width="62"/>'; }).join("") + '<path d="M420 700 L506 520" stroke-width="66"/><path d="M300 610 V830" stroke-width="200"/></g>';
  var bone = function (x1, y1, x2, y2, w) { return P_("M" + f(x1) + " " + f(y1) + " L" + f(x2) + " " + f(y2), "#dfeef5", w) + circle(x1, y1, w * 0.72, "#dfeef5", false, 0) + circle(x2, y2, w * 0.66, "#dfeef5", false, 0); };
  F.forEach(function (q) { [[0.06, 0.4], [0.5, 0.72], [0.82, 0.97]].forEach(function (p, j) { g += bone(lerp(q[0], q[2], p[0]), lerp(q[1], q[3], p[0]), lerp(q[0], q[2], p[1]), lerp(q[1], q[3], p[1]), 17 - j * 3); }); g += bone(lerp(q[0], 300, 0.12), q[1] + 26, lerp(q[0], 300, 0.55), 690, 17); });
  g += bone(400, 700, 446, 626, 17) + bone(458, 602, 484, 556, 15) + [[250, 722], [292, 730], [334, 724], [270, 754], [316, 758]].map(function (c) { return circle(c[0], c[1], 19, "#dfeef5", false, 2); }).join("") + bone(262, 800, 258, 880, 26) + bone(328, 800, 334, 880, 30);
  g += '<rect x="98" y="' + f(172 + 700 * wrap(t * 0.4, 0, 1)) + '" width="444" height="12" fill="#8fd4f2" opacity=".35"/>';
  return g;
}
// الست رقم ٢ من قدام (من فيديو فيلر الشفايف)
var HR3 = "#2b1d16", HR3D = "#4a3226", HR3L = "#6a4a38", SW3 = "#cf7f86", SW3D = "#ad6068", GEL = "#a9dde6", GELD = "#3f93a8", WAT = "#6db4dd", LIPC = "#cf6a6c", LIPD = "#a8434c", GLOVE = "#7fa9cf", MUSM = "#c8695a", ENZ = "#7ea04a";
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
// ══ رسومات فيديو مدة البوسة: الزوجين من الجنب pair()، الحضن hugB()، ساعة الإيقاف sw()، المخ brainK()، قطاع الراس secK()، البكتيريا bug() ══
var TEA = "#3f8288", TEAD = "#2c6066", TEAL_ = "#69a8ac", ROS = "#cf7f86", ROSD = "#ad6068", HM = "#4a2f22", HML = "#7a5640", PINK = "#e0607c", LIPK = "#cf6a6c";
function GB(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }
function bgK(c, c2) { return plainW(c) + '<circle cx="320" cy="570" r="420" fill="' + c2 + '"/>'; }
function hrt(x, y, s, c, rot) { return GB(x, y, s, shape("M0 92 C-40 62 -104 18 -104 -36 C-104 -82 -68 -100 -44 -100 C-20 -100 -6 -84 0 -66 C6 -84 20 -100 44 -100 C68 -100 104 -82 104 -36 C104 18 40 62 0 92 Z", c || "#d8392e", false, 5) + P_("M-74 -40 C-74 -62 -60 -72 -44 -74", "#fff", 10, ' opacity=".7"'), rot); }
function hearts(x, y, t, n, w, h, k) { var g = "", i; for (i = 0; i < n; i++) { var p = wrap(t * 0.5 + i / n, 0, 1); g += op(k * Math.sin(p * 3.14), hrt(x + (hash(i) - 0.5) * w + 14 * Math.sin(t * 2 + i), y - p * h, 0.16 + 0.14 * hash(i + 7), i % 2 ? "#e0607c" : "#d8392e", 14 * Math.sin(t * 2 + i))); } return g; }

// ── وش من الجنب باصص يمين. الشفايف عند (174,142). o: w ست، shut، smile، sec قطاع ──
var HDP = "M118 -150 C150 -112 154 -72 148 -42 C142 -28 142 -16 146 -6 C158 20 188 50 198 66 C204 82 188 92 168 93 C160 95 158 101 160 108 C166 114 178 120 176 132 C174 138 166 140 158 142 C168 146 175 155 169 166 C163 174 153 175 151 183 C153 200 160 218 145 238 C126 260 90 260 60 255 C34 252 18 266 14 292 L16 420 L-126 420 L-122 250 C-156 160 -172 60 -152 -60 C-120 -190 60 -222 118 -150 Z";
function profK(x, y, s, t, o) {
  o = o || {}; var w = o.w, g = "", bl = o.shut || wrap(t + (w ? 1.3 : 0), 0, 3.4) < 0.12, sw = 5 * Math.sin(t * 1.5);
  if (w) g += shape("M60 -220 C-60 -262 -200 -200 -204 -40 C-212 140 " + f(-226 + sw) + " 340 " + f(-214 + sw) + " 560 L" + f(-10 + sw) + " 560 C-30 400 0 250 -10 120 Z", "#2b1d16", true, 4.4);
  g += shape("M-118 330 C-220 372 -306 440 -322 640 L-330 1400 H236 L214 640 C204 490 130 404 14 352 Z", w ? ROS : TEA, true, 4.4);
  g += shape(HDP, SK1, false, 4.4) + clipD(HDP, '<path d="M-130 200 C-60 300 60 250 120 262 L30 300 L20 430 H-130 Z" fill="' + SK2 + '" opacity=".65"/>' + (w ? '<ellipse cx="86" cy="98" rx="40" ry="26" fill="#ee8f7c" opacity=".42"/>' : '<path d="M-6 40 C8 70 22 104 58 124 C88 140 104 116 130 104 C146 98 164 98 172 110 L190 250 C130 290 70 276 20 262 C0 220 -10 130 -6 40 Z" fill="' + HM + '" opacity=".3"/>'));
  g += shape(w ? "M-120 346 C-60 400 0 400 18 352 L40 372 C10 440 -90 440 -150 366 Z" : "M-126 340 C-70 396 0 396 18 346 L34 364 C6 430 -96 430 -150 362 Z", w ? ROSD : TEAD, false, 4);
  // ودن وشعر
  if (!w) {
    g += shape("M-40 12 C-62 -14 -14 -36 -2 0 C6 28 -8 62 -26 62 C-40 62 -36 36 -40 12 Z", SK1, false, 4) + P_("M-26 2 q16 4 8 34", SK3, 4);
    var C = [[100, -158, 34], [56, -194, 44], [0, -210, 48], [-58, -198, 48], [-110, -166, 48], [-148, -118, 46], [-166, -62, 42], [-166, -6, 38], [-152, 44, 32], [-132, 84, 26], [60, -142, 34], [10, -148, 44], [-50, -130, 50], [-104, -84, 52], [-116, -24, 44], [-102, 32, 34], [-22, -92, 34], [-60, -50, 36], [-78, 2, 24], [4, -50, 17]];
    C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 2.4, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 2, HM, false, 0); }); C.forEach(function (c) { if (c[2] > 30) g += P_("M" + f(c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), HML, 5); });
  } else {
    g += shape("M122 -142 C112 -226 0 -262 -90 -226 C-180 -186 -206 -60 -204 60 C-204 200 " + f(-216 + sw) + " 360 " + f(-204 + sw) + " 540 C-170 556 -110 556 " + f(-84 + sw) + " 540 C-104 400 -66 250 -62 150 C-50 60 -30 20 10 -30 C50 -76 96 -104 122 -142 Z", "#2b1d16", true, 4.4) + P_("M70 -196 C-30 -210 -120 -150 -138 -20 C-152 120 " + f(-156 + sw) + " 300 " + f(-148 + sw) + " 500 M96 -160 C10 -130 -70 -70 -86 60 C-98 200 " + f(-116 + sw) + " 340 " + f(-112 + sw) + " 480", "#6a4a38", 6);
    g += circle(-28, 92, 12, "#f8f3e6", false, 3);
  }
  // عين وحاجب وشفايف
  if (bl) g += P_("M78 -4 q24 20 50 2", INK, 7) + (w ? P_("M84 6 l-8 12 M100 12 l-4 14 M116 8 l2 13", INK, 4) : "");
  else g += shape("M82 2 C92 -24 122 -26 134 -10 C134 6 130 14 122 16 C106 18 92 14 82 2 Z", "#fff", false, 3.4) + circle(122, -2, 11, "#5a3a22", false, 2) + circle(124, -2, 5.4, "#120b08", false, 0) + circle(127, -6, 3, "#fff", false, 0) + P_("M78 0 C90 -30 122 -32 138 -12", INK, 7) + (w ? P_("M130 -20 l12 -12 M118 -26 l8 -14", INK, 4) : "");
  g += P_("M72 -48 C92 -66 122 -62 142 -48", w ? "#4a3226" : HM, w ? 9 : 14) + P_("M170 90 q-14 -2 -12 -14", SK3, 4);
  g += shape("M161 111 C168 115 179 122 176 132 C173 139 164 140 156 142 L132 " + (o.smile ? 134 : 143) + " C142 130 152 116 161 111 Z", w ? LIPK : "#c98272", false, 3) + shape("M132 " + (o.smile ? 134 : 143) + " L156 142 C168 146 175 155 169 166 C158 172 142 160 132 " + (o.smile ? 134 : 143) + " Z", w ? "#dc8081" : "#d99582", false, 3);
  return GB(x, y, s, g + (o.over || ""));
}
// الزوجين قصاد بعض: g المسافة بين الشفايف. المركز (x,y) نقطة التلامس
function pair(x, y, s, gap, t, o) {
  o = o || {}; var r = o.rot || 0, A = function (w, d) { return '<g transform="translate(' + f(x - d * gap / 2) + ' ' + f(y) + ') scale(' + d + ' 1) rotate(' + f(r) + ')">' + profK(-176 * s, -142 * s, s, t, { w: w, shut: o.shut, smile: o.smile }) + '</g>'; };
  return A(0, 1) + A(1, -1);
}
// الراجل من قدام (نفس الراجل)
function manT(x, y, s, t, o) { return GB(x, y, s, manK(0, 0, 1, t, o || {}).split(KNITD).join(TEAD).split(KNIT).join(TEA).split(CURLH).join(HM).split(CURLL).join(HML)); }
// باحث كبير: من غير سماعة، وجاكيت بلون
function expert(x, y, s, t, o) { o = o || {}; o.doc = 1; var g = manK(0, 0, 1, t, o); g = g.replace(P_("M-90 240 C-110 420 -40 470 -50 540 M92 240 C120 380 90 420 96 470", "#3d4a5c", 8), "").replace(circle(96, 486, 17, "#b9c3ca", false, 3), ""); if (o.coat !== 1) g = g.replace('fill="#f6f3ea"', 'fill="#8a6b4c"').replace('fill="#6fa3a8"', 'fill="#e8dcc0"'); return GB(x, y, s, g); }

// ── كف بصوابع: المعصم عند (0,0) والصوابع على +x ──
function palmK(c) { return shape("M-30 -40 C10 -52 60 -54 84 -50 C130 -52 176 -48 178 -34 C180 -24 170 -18 160 -18 C178 -16 188 -8 186 2 C184 12 172 14 164 13 C174 18 180 26 174 36 C168 44 154 42 148 40 C152 50 146 60 134 60 C90 62 30 54 -30 42 Z", c || SK1, false, 4.4) + P_("M96 -20 H160 M98 12 H164 M94 40 H148", SK3, 4.4) + shape("M0 -38 C20 -78 58 -96 74 -86 C84 -74 62 -54 56 -36", c || SK1, false, 4.4); }
function sleeve(P, w, c, cd) { var d = "M" + P[0][0] + " " + P[0][1] + " Q" + P[1][0] + " " + P[1][1] + " " + P[2][0] + " " + P[2][1]; return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 9) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="url(#hatch)" stroke-width="' + w + '" stroke-linecap="round"/>'; }
// ── الحضن: الست وشها باين فوق كتف الراجل، وهو ضهره لينا (المركز 0,0، العرض ±300) ──
function hugB(x, y, s, t, o) {
  o = o || {}; var b = 4 * Math.sin(t * 2.2), g = "";
  g += GB(112, -110 + b * 0.5, 0.82, wF(0, 0, 1, t, { lid: o.lid == null ? 0.95 : o.lid, c: o.c == null ? -66 : o.c }), -7);
  // جسم الراجل من ورا
  g += shape("M-150 84 C-250 110 -330 180 -338 330 L-330 900 H190 L196 330 C190 230 150 150 50 110 C10 96 -10 90 -20 70 Z", TEA, true, 4.6) + P_("M-210 420 C-214 560 -212 700 -212 900 M90 420 C96 560 92 700 92 900 M-62 190 V700", TEAD, 5);
  g += shape("M-136 40 L-146 112 C-100 146 -30 140 8 104 L0 20 Z", SK2, false, 4.4) + P_("M-150 110 C-100 150 -24 142 14 104", INK, 27) + P_("M-150 110 C-100 150 -24 142 14 104", TEAD, 19);
  g += shape("M-206 -60 C-236 -84 -232 -14 -206 2 Z", SK1, false, 4) + shape("M64 -60 C94 -84 90 -14 64 2 Z", SK1, false, 4);
  var C = [[-70, -236, 54], [-130, -216, 52], [-176, -166, 50], [-196, -106, 42], [-190, -50, 38], [-166, 0, 36], [-10, -222, 52], [34, -176, 50], [54, -112, 42], [48, -52, 38], [24, 0, 36], [-122, 30, 34], [-70, 38, 36], [-20, 30, 34], [-70, -170, 64], [-130, -110, 62], [-10, -110, 62], [-70, -40, 72], [-120, -30, 50], [-20, -30, 50]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 2.4, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 2, HM, false, 0); }); C.forEach(function (c) { g += P_("M" + f(c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), HML, 5); });
  // دراعات الست حوالين ضهره
  var k = o.loose ? 30 * o.loose : 0;
  // إيد من ناحية الشمال (من تحت باطه) وإيد من ناحية اليمين (فوق كتفه)
  g += sleeve([[-372, 440], [-320, 470], [-196 - k, 424 + b]], 90, ROS) + GB(-190 - k, 424 + b, 1, '<g transform="scale(1 1)">' + palmK() + '</g>', -10);
  g += sleeve([[262, 200], [220 + k, 290], [84 + k, 256 - b]], 90, ROS) + GB(76 + k, 254 - b, 1, '<g transform="scale(-1 1)">' + palmK() + '</g>', 10);
  return GB(x, y, s, g);
}
// ── إيدين ماسكين بعض ──
function clasp(x, y, s, t) { var b = 4 * Math.sin(t * 2); return GB(x, y + b, s, sleeve([[-460, 130], [-300, 70], [-170, 22]], 128, TEA) + GB(-118, 8, 1.25, palmK(SK2), 6) + sleeve([[460, 130], [300, 60], [170, 4]], 118, ROS) + '<g transform="scale(-1 1)">' + GB(-118, -18, 1.25, palmK(), 12) + '</g>'); }

// ── ساعة الإيقاف: o.n رقم، o.f لفة العقرب، o.mood وش (sad/shock/happy) ──
function sw(x, y, s, t, o) {
  o = o || {}; var g = P_("M0 -176 V-140", INK, 30) + R(-34, -212, 68, 44, "#c4532c", 5, 10) + GB(0, 0, 1, R(-20, -190, 40, 34, "#8b99a3", 5, 6), 42) + circle(0, 0, 150, "#8fa3ad", false, 6) + circle(0, 0, 122, "#fdf9ee", false, 5), i, m = o.mood;
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += line(Math.sin(a) * 104, -Math.cos(a) * 104, Math.sin(a) * (i % 3 ? 112 : 92), -Math.cos(a) * (i % 3 ? 112 : 92), INK, 5); }
  if (o.f != null) { var q = o.f * 6.283; g += '<path d="M0 0 L0 -100 A100 100 0 ' + (o.f % 1 > 0.5 ? 1 : 0) + ' 1 ' + f(Math.sin(q) * 100) + ' ' + f(-Math.cos(q) * 100) + ' Z" fill="#e0607c" opacity=".35"/>'; if (!m) g += line(0, 0, Math.sin(q) * 96, -Math.cos(q) * 96, RED_, 7); }
  if (m) { var sh = m === "shock"; [-1, 1].forEach(function (d) { g += E(d * 38, -18, sh ? 30 : 25, sh ? 34 : 29, "#fff", 4.4) + circle(d * 38 + (o.gx || 0), -14 + (m === "sad" ? 8 : 0), 12, INK, false, 0) + circle(d * 38 + 4 + (o.gx || 0), -19 + (m === "sad" ? 8 : 0), 4, "#fff", false, 0) + P_("M" + d * 16 + " " + (m === "sad" ? -66 : -56) + " L" + d * 66 + " " + (m === "sad" ? -50 : sh ? -68 : -62), INK, 8); }); g += m === "sad" ? P_("M-28 58 Q0 32 28 58", INK, 8) + P_("M62 14 q-10 20 0 28 q12 -8 0 -28", "#5aa9d6", 8) : sh ? E(0, 50, 15, 20, "#7a2424", 4) : P_("M-32 36 Q0 68 32 36", INK, 8); }
  else if (o.n != null) g += circle(0, 0, 60, "#fdf9ee", false, 4.4) + T(ar(o.n), 0, 30, 84, INK, 900);
  return GB(x, y, s, g);
}
// ── المخ: o.face وش، o.strip شريط الإحساس 0..1، o.hi توهج منطقة الشفايف ──
var BRK = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
function brainK(x, y, s, t, o) {
  o = o || {}; var g = shape("M-20 60 C-24 110 -22 150 -30 190 L10 192 C14 150 20 110 24 62 Z", "#e2b08c", false, 4) + E(-96, 104, 60, 36, "#d48d84", 4) + P_("M-146 92 q50 -14 100 0 M-144 108 q50 -14 98 0 M-136 122 q44 -12 84 0", "#a8635b", 4) + shape(BRK, "#eeb3aa", false, 4.6), i;
  ["M-160 -40 C-140 -70 -150 -100 -118 -122", "M-120 -10 C-96 -40 -112 -74 -76 -96", "M-74 -150 C-44 -170 -24 -160 -14 -186", "M60 -176 C76 -152 100 -168 122 -150", "M122 -116 C146 -94 150 -64 172 -62", "M-176 40 C-150 26 -136 50 -106 38", "M-90 -56 C-70 -76 -50 -70 -40 -96", "M76 -120 C96 -110 96 -80 120 -90", "M110 -40 C134 -30 140 -10 166 -18", "M-130 76 C-100 60 -80 76 -56 62", "M50 30 C66 16 84 24 100 2"].forEach(function (d) { g += P_(d, "#b9726a", 5); });
  if (o.strip) { var q = clamp(o.strip), S_ = [[40, -206, 26], [34, -178, 24], [30, -126, 64], [30, -40, 96]], CC = ["#8fb0cf", "#a9c68a", "#f0c060", "#e0607c"]; g += clipD(BRK, op(q, '<g stroke="' + INK + '" stroke-width="4">' + S_.map(function (r, j) { var tp = r[1] - r[2] / 2 - (j ? 0 : 20), h = r[2] + (j ? 0 : 20); return '<path d="M' + f(r[0] - 30) + ' ' + f(tp) + ' h54 l-4 ' + h + ' h-54 Z" fill="' + CC[j] + '"/>'; }).join("") + '</g>')); if (o.hi) g += op(o.hi * (0.6 + 0.4 * Math.sin(t * 7)), '<path d="M0 -88 h54 l-4 96 h-54 Z" fill="none" stroke="#ffd23f" stroke-width="10"/>'); }
  if (o.face) { var sl = o.face === "sleep"; [-1, 1].forEach(function (d) { g += sl ? P_("M" + (d * 52 - 24) + " -40 q24 18 48 0", INK, 8) : E(d * 52, -46, 34, 38, "#fff", 4.6) + circle(d * 52 + 6 * Math.sin(t * 3), -42, 15, INK, false, 0) + circle(d * 52 + 6 + 6 * Math.sin(t * 3), -50, 5, "#fff", false, 0) + P_("M" + (d * 52 - 28) + " " + (-102 - 4 * d) + " q28 -14 56 0", INK, 9); }); g += sl ? E(0, 24, 12, 9, "#7a2424", 4) : shape("M-34 14 Q0 26 34 14 Q24 58 0 58 Q-24 58 -34 14 Z", "#7a2424", false, 4.4); }
  return GB(x, y, s, g);
}
// ── قطاع الراس: المخ والعصب من الشفايف. o.sig قوة الإشارة، o.hit نور المخ ──
var NRK = [[166, 134], [120, 120], [70, 100], [22, 92], [2, 40], [14, -40], [22, -96]], NRK2 = [[164, 160], [120, 158], [70, 138], [22, 92], [2, 40], [14, -40], [22, -96]];
function secK(x, y, s, t, o) {
  o = o || {}; var hi = o.hit || 0, N = function (P) { return P_(smooth(P), INK, 15) + P_(smooth(P), "#f2c14e", 9); }, g = (hi > 0 ? glowC(0, -60, 210, "glowO", hi * (0.7 + 0.2 * Math.sin(t * 8))) : "") + GB(-10, -54, 0.78, brainK(0, 0, 1, t, {}));
  g += N(NRK) + N(NRK2) + P_("M166 134 l-10 -14 M152 128 l-16 -12 M164 160 l-10 14 M150 162 l-14 12", "#f2c14e", 6);
  if (o.sig) [NRK, NRK2].forEach(function (P, j) { for (var i = 0; i < 6; i++) { var q = along(P, wrap(t * 0.9 + i / 6 + j * 0.08, 0, 1)); g += op(o.sig, circle(q[0], q[1], 13, "#ffe98a", false, 3.4)); } });
  return profK(x, y, s, t, { w: o.w, shut: o.shut, over: clipD(HDP, '<path d="M-150 40 C-172 -130 -40 -214 60 -184 C140 -154 148 -50 112 16 C90 60 60 90 44 130 C30 180 20 220 16 300 L-64 300 C-60 220 -60 170 -76 130 C-110 120 -144 90 -150 40 Z" fill="#f6e3d0" stroke="' + INK + '" stroke-width="4.4"/>') + g + (o.lip ? glowC(172, 142, 70, "gR", o.lip * (0.6 + 0.3 * Math.sin(t * 8))) : "") });
}
// ── بكتيريا بوش ──
var BGC = ["#7fb04a", "#5aa9a0", "#a678c4", "#e09a3c", "#d8708a"];
function bug(x, y, s, t, i, o) {
  o = o || {}; var c = o.c || BGC[i % 5], b = Math.sin(t * 7 + i * 1.9), g = P_("M-52 8 q-18 " + f(-12 * b) + " -34 0 t-30 " + f(8 * b), INK, 9) + P_("M-52 8 q-18 " + f(-12 * b) + " -34 0 t-30 " + f(8 * b), c, 4) + P_("M-26 34 l" + f(-6 + 8 * b) + " 24 M0 36 l" + f(-8 * b) + " 24 M26 34 l" + f(6 + 8 * b) + " 24 M-26 -36 l-6 -18 M0 -38 l0 -20 M26 -36 l8 -18", INK, 6);
  g += shape("M-34 -38 H34 C84 -38 84 38 34 38 H-34 C-84 38 -84 -38 -34 -38 Z", c, true, 4.6) + P_("M-38 -24 H-6", "#fff", 7, ' opacity=".55"');
  g += [8, 42].map(function (X) { return circle(X, -6, 14, "#fff", false, 3.4) + circle(X + 4, -5, 6.4, INK, false, 0); }).join("") + P_("M12 18 Q26 30 40 16", INK, 5);
  return GB(x, y + 3 * b, s, o.flip ? '<g transform="scale(-1 1)">' + g + '</g>' : g, 4 * b);
}
// سهم كبير (لفوق d=-1 أو لتحت d=1)
function arrK(x, y, s, d, c) { return GB(x, y, s, '<g transform="scale(1 ' + d + ')">' + shape("M-32 -96 H32 V10 H74 L0 100 L-74 10 H-32 Z", c, false, 5.4) + '</g>'); }
// عداد نص دايرة: v من 0 لـ1 (أخضر → أحمر)
function gaugeK(x, y, s, v, inner) { var a = (-90 + 180 * v) * Math.PI / 180, g = circle(0, 0, 0.1, INK, false, 0), i; for (i = 0; i < 5; i++) { var p = Math.PI * (1 - i / 5), q = Math.PI * (1 - (i + 1) / 5); g += '<path d="M' + f(110 * Math.cos(p)) + ' ' + f(-110 * Math.sin(p)) + ' A110 110 0 0 1 ' + f(110 * Math.cos(q)) + ' ' + f(-110 * Math.sin(q)) + ' L' + f(66 * Math.cos(q)) + ' ' + f(-66 * Math.sin(q)) + ' A66 66 0 0 0 ' + f(66 * Math.cos(p)) + ' ' + f(-66 * Math.sin(p)) + ' Z" fill="' + ["#7fae4a", "#b5c850", "#f2c94c", "#ee9440", "#d8392e"][i] + '" stroke="' + INK + '" stroke-width="4"/>'; } return GB(x, y, s, g + line(0, 0, Math.sin(a) * 92, -Math.cos(a) * 92, INK, 11) + circle(0, 0, 15, INK, false, 0) + (inner || "")); }
// وش صغير: m من -1 زعلان لـ1 مبسوط
function emo(x, y, s, m, c) { return GB(x, y, s, circle(0, 0, 60, c, false, 5) + circle(-20, -12, 8, INK, false, 0) + circle(20, -12, 8, INK, false, 0) + P_("M-28 " + f(22 - 6 * m) + " Q0 " + f(22 + 28 * m) + " 28 " + f(22 - 6 * m), INK, 8)); }
function paperK(x, y, s, t, rot, extra) { return GB(x, y, s, R(-96, -130, 200, 264, INK, 0, 6) + R(-104, -136, 200, 264, "#fdf9ee", 4.6, 6) + R(-82, -112, 116, 20, "#8fb0cf", 0) + P_("M-82 -66 H72 M-82 -36 H72 M-82 -6 H72 M-82 24 H30", "#b8ab92", 8) + (extra || ""), rot); }
function labW(t) { return plainW("#cfdfe4") + R(-300, 640, 1300, 900, "#b9cdd3", 4) + [0, 1].map(function (i) { return R(36 + i * 420, 190, 150, 190, "#eef5f4", 4, 6) + P_("M" + (60 + i * 420) + " 230 h100 M" + (60 + i * 420) + " 262 h100 M" + (60 + i * 420) + " 294 h66", "#9fb5bd", 6); }).join(""); }
function homeW(t) { return plainW("#ead9bd") + R(390, 250, 190, 700, "#a8744a", 4.4, 6) + R(416, 290, 138, 230, "#bd8a5c", 3.4, 4) + R(416, 560, 138, 260, "#bd8a5c", 3.4, 4) + circle(412, 560, 11, "#e5c05a", false, 3) + R(-400, 930, 1500, 500, "#c79b6c", 4.4) + R(60, 260, 150, 120, "#f8f2e4", 4, 4) + P_("M70 370 L110 310 L140 346 L164 322 L200 370", OLIVE, 6); }
// ══ رسومات فيديو الشيشة: الشيشة SHI() (قطاع)، الحجر والفحم bowlZ()، القزازة vaseZ()، الجزيئات mol()، زيزو من الجنب zP() ومن قدام zF()، الرئة lungZ()، كرة الدم العربية carZ() ══
var SHB = "#4f7aa0", SHD = "#3b6184", HRZ = "#2c211b", BRS = "#d2a24a", BRSD = "#a87a2c", WAT = "#8cc6dc", WATD = "#5ea3c0", GLS = "#dcecee", HOS = "#8d2f3c", HOSD = "#6a2029", COR = "#d8392e", COG = "#4a4f57", OXY = "#4fa3dc", NIC = "#d99a2b", TAR = "#4a3022", CAR = "#8a4f9e", MSL = "#7c2b22";
function pathPt(P, p) { var L_ = [0], i, n = P.length; for (i = 1; i < n; i++) L_[i] = L_[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); var d = clamp(p) * L_[n - 1]; for (i = 1; i < n - 1 && L_[i] < d; i++); var k = (d - L_[i - 1]) / (L_[i] - L_[i - 1] || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
function puff(x, y, r, o, c) { return '<g opacity="' + f(o == null ? 0.7 : o) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (c || "#a7a19a") + '"/><circle cx="' + f(x + r * 0.7) + '" cy="' + f(y + r * 0.25) + '" r="' + f(r * 0.7) + '" fill="' + (c || "#a7a19a") + '"/><circle cx="' + f(x - r * 0.65) + '" cy="' + f(y + r * 0.3) + '" r="' + f(r * 0.65) + '" fill="' + (c || "#a7a19a") + '"/></g>'; }
// دخان طالع بخطوط
function smk(x, y, h, t, k, c, n) { var g = "", i; n = n || 8; for (i = 0; i < n; i++) { var p = wrap(t * 0.28 + i / n, 0, 1); g += puff(x + 34 * Math.sin(p * 7 + i) * p, y - p * h, 12 + 34 * p, k * 0.62 * Math.sin(Math.PI * Math.min(1, p * 1.05)), c); } return g; }
// جزيء: co / o2 / nic / tar / car، وo.face وش
function mol(x, y, s, kd, t, o) {
  o = o || {}; var g = "", w = 4;
  if (kd === "co") g = circle(20, 6, 30, COR, false, w) + circle(-24, 0, 34, COG, false, w) + (o.face ? "" : T("C", -24, 11, 32, "#fff", 900) + T("O", 21, 16, 28, "#fff", 900)) + P_("M-44 -14 q6 -12 18 -12", "#fff", 5, ' opacity=".6"');
  if (kd === "o2") g = circle(20, 0, 30, OXY, false, w) + circle(-22, 0, 30, OXY, false, w) + (o.face ? "" : T("O", -22, 11, 30, "#fff", 900) + T("O", 20, 11, 30, "#fff", 900)) + P_("M-40 -12 q5 -10 15 -10", "#fff", 5, ' opacity=".7"');
  if (kd === "nic") g = shape("M0 -30 L26 -15 V15 L0 30 L-26 15 V-15 Z", NIC, false, w) + circle(0, 0, 11, "#f6dc9a", false, 3);
  if (kd === "tar") g = shape("M-30 4 C-34 -22 -8 -34 8 -26 C30 -30 38 -4 28 10 C26 30 2 34 -8 26 C-22 30 -32 20 -30 4 Z", TAR, false, w) + P_("M-14 -12 q6 -8 14 -6", "#a98a70", 5);
  if (kd === "car") { var d = "", i; for (i = 0; i < 16; i++) { var a = i / 16 * 6.283, r = i % 2 ? 20 : 36; d += (i ? "L" : "M") + f(r * Math.cos(a)) + " " + f(r * Math.sin(a)) + " "; } g = shape(d + "Z", CAR, false, w) + circle(0, 0, 8, "#e9cdf2", false, 3); }
  if (o.face) { var bad = o.face === "bad"; [-1, 1].forEach(function (d) { g += circle(d * 15 - 2, -4, 9, "#fff", false, 2.6) + circle(d * 15 + (o.gx || 0), -3, 4, INK, false, 0) + P_(bad ? "M" + (d * 15 - 10 * d + 6 * d - 2) + " -12 L" + (d * 24 - 2) + " -20" : "M" + (d * 15 - 9) + " -18 q8 -6 16 0", INK, 5); }); g += o.face === "sad" ? P_("M-12 18 q10 -9 20 0", "#fff", 5) : shape("M-16 10 Q-2 18 14 10 Q8 26 -2 26 Q-12 24 -16 10 Z", "#fff", false, 3); }
  return GB(x, y, s, g, (o.rot == null ? 10 * Math.sin((t || 0) * 2 + x * 0.1) : o.rot));
}
var KN = ["co", "nic", "co", "tar", "car", "nic", "co", "tar"];
function flowZ(P, n, t, sp, s, a, b, smc) { var g = "", i; a = a || 0; b = b == null ? 1 : b; for (i = 0; i < n; i++) { var p = wrap(t * sp + i / n, 0, 1), q = pathPt(P, lerp(a, b, p)), o = clamp(Math.min(p, 1 - p) * 10); g += puff(q[0] + 4 * Math.sin(i * 3 + t * 3), q[1], 30 * s + 5, 0.55 * o, smc); } for (i = 0; i < n; i++) { p = wrap(t * sp + (i + 0.5) / n, 0, 1); q = pathPt(P, lerp(a, b, p)); g += op(clamp(Math.min(p, 1 - p) * 10), mol(q[0] + 9 * s * Math.sin(i * 5), q[1], s, KN[i % 8], t + i)); } return g; }

// ── الفحم: مكعب متوهج ──
function coal(x, y, s, t, i, h) { h = h == null ? 1 : h; var q = 0.6 + 0.4 * Math.sin(t * 3 + i * 2); return GB(x, y, s, '<circle r="120" fill="url(#glowO)" opacity="' + f(h * (0.55 + 0.35 * q)) + '"/>' + shape("M-52 -30 L-22 -58 L60 -50 L54 30 L26 56 L-54 46 Z", "#3a3330", false, 5) + shape("M-52 -30 L30 -22 L60 -50 L-22 -58 Z", "#8d857d", false, 4) + P_("M-52 -30 L30 -22 L26 56 M30 -22 L60 -50", INK, 4) + op(h, '<path d="M-44 -18 L20 -12 L18 44 L-44 36 Z" fill="#ff7a2a" opacity="' + f(0.55 + 0.35 * q) + '"/>' + P_("M-40 4 L-18 -4 L-6 16 L14 6 M-18 -4 L-22 -18 M-6 16 L-10 40", "#ffd45a", 6)), (i % 2 ? 6 : -5)); }
// ── حجر الشيشة قطاع: المركز = نص القصدير. o.sm دخان نازل، o.heat حرارة، o.co غاز طالع ──
function bowlZ(x, y, s, t, o) {
  o = o || {}; var g = "", i, h = o.hot == null ? 1 : o.hot, D = "M-220 0 C-214 90 -170 150 -96 186 C-70 200 -60 226 -60 270 H60 C60 226 70 200 96 186 C170 150 214 90 220 0 Z", N = "M-186 12 C-180 84 -140 126 -84 156 C-44 178 -30 210 -30 272 H30 C30 210 44 178 84 156 C140 126 180 84 186 12 Z";
  g += shape(D, "#c47a4e", true, 5.5) + shape(N, "#f3dfc4", false, 4);
  g += clipD(N, '<path d="M-190 40 C-120 22 -60 44 0 32 C60 22 120 44 190 34 L150 128 C90 150 40 140 0 146 C-40 140 -90 150 -150 128 Z" fill="' + MSL + '"/>' + [[-130, 62], [-84, 84], [-40, 62], [0, 92], [44, 66], [90, 88], [132, 62], [-100, 116], [-20, 122], [62, 120], [-62, 104], [20, 58]].map(function (p, j) { return GB(p[0], p[1], 1, shape("M-24 4 C-20 -14 10 -16 24 -4 C20 14 -8 18 -24 4 Z", ["#a8402f", "#93382b", "#bd5a3a"][j % 3], false, 3) + P_("M-12 -2 q8 -6 16 -4", "#f0a47e", 3), j * 37); }).join("") + P_("M-170 138 H170", "#8a5334", 9, ' stroke-dasharray="26 14"') + (o.sm ? op(o.sm, [-90, -40, 10, 60, 100].map(function (a, j) { var p = wrap(t * 0.55 + j * 0.23, 0, 1); return puff(lerp(a, 0, ease(p * 1.1)), 70 + p * 200, 20, 0.75 * Math.sin(p * 3.14)); }).join("")) : ""));
  g += P_("M-226 2 C-120 -8 120 -8 226 2", INK, 15) + P_("M-226 2 C-120 -8 120 -8 226 2", "#cfd5d8", 8) + P_("M-232 2 v22 M232 2 v22", INK, 9) + P_("M-180 0 H180", "#7f888d", 3.4, ' stroke-dasharray="6 20"');
  [-122, 2, 124].forEach(function (a, j) { g += coal(a, -62 - (j === 1 ? 4 : 0), 1, t, j, h); });
  if (o.co) g += op(o.co, [0, 1, 2, 3, 4, 5, 6].map(function (j) { var p = wrap(t * 0.24 + j / 7, 0, 1); return op(clamp(Math.min(p, 1 - p) * 7), mol(-150 + 50 * j + 46 * Math.sin(p * 5 + j), -130 - p * (o.ch || 360), 0.62 + 0.3 * p, "co", t + j, { face: o.cf })); }).join(""));
  if (o.heat) g += op(o.heat, [-130, -65, 0, 65, 130].map(function (a, j) { var q = wrap(t * 1.1 + j * 0.3, 0, 1); return G(a, 4 + q * 46, 1, P_("M0 -34 q12 12 0 24 q-12 12 0 24", "#fff3d8", 13) + P_("M0 -34 q12 12 0 24 q-12 12 0 24", "#f0702a", 7)); }).join(""));
  return GB(x, y, s, g);
}
// ── قزازة الشيشة قطاع: القاع عند y=0، الرقبة -300. o: lvl مستوى المية، pipe، bub، parts، inside ──
var VZ = "M-34 -306 L-34 -262 C-44 -226 -128 -190 -138 -104 C-144 -40 -116 -6 -84 0 H84 C116 -6 144 -40 138 -104 C128 -190 44 -226 34 -262 L34 -306 Z";
function vaseZ(x, y, s, t, o) {
  o = o || {}; var lv = o.lvl == null ? -152 : o.lvl, g = "", i, w = 4 * Math.sin(t * 3), b = o.bub == null ? 1 : o.bub, c = "";
  g += E(0, 6, 120, 16, "#cdbb97", 0) + shape(VZ, GLS, false, 6);
  c += '<path d="M-160 ' + f(lv + w) + ' Q-80 ' + f(lv - w * 1.6) + ' 0 ' + f(lv + w) + ' T160 ' + f(lv + w) + ' V20 H-160 Z" fill="' + WAT + '"/><path d="M-160 ' + f(lv + 46) + ' Q-80 ' + f(lv + 36) + ' 0 ' + f(lv + 46) + ' T160 ' + f(lv + 46) + ' V20 H-160 Z" fill="' + WATD + '" opacity=".4"/>' + P_("M-160 " + f(lv + w) + " Q-80 " + f(lv - w * 1.6) + " 0 " + f(lv + w) + " T160 " + f(lv + w), INK, 4);
  if (o.air) c += op(o.air, [0, 1, 2, 3, 4].map(function (j) { return puff(-60 + 30 * j + 12 * Math.sin(t + j), lv - 26 - 12 * Math.sin(t * 1.4 + j * 2), 24, 0.5); }).join(""));
  if (!o.nopipe) c += R(-14, -330, 28, 250, "#eef1ef", 4.4) + (o.pip || "");
  if (b) for (i = 0; i < 11; i++) { var p = wrap(t * 0.85 + i / 11, 0, 1), sd = i % 2 ? 1 : -1, bx = sd * (20 + 56 * Math.sqrt(p) * (0.5 + 0.5 * hash(i))) + 5 * Math.sin(t * 6 + i), by = lerp(-72, lv + 4, p), br = 7 + 10 * hash(i + 4) * (0.5 + p); c += op(b, circle(bx, by, br, o.sm ? "#d6d3cd" : "#eef8fa", false, 2.6) + (o.sm && br > 9 ? mol(bx, by, br / 62, KN[i % 8], t) : P_("M" + f(bx - br * 0.45) + " " + f(by - br * 0.2) + " q1 -5 5 -6", "#fff", 2.4))); }
  g += clipD(VZ, c + (o.inside || "")) + P_(VZ, INK, 6) + P_("M-112 -120 C-108 -156 -78 -178 -60 -190 M-116 -92 V-70", "#fff", 9, ' opacity=".85"') + P_("M-96 -18 H96", "#b08a3a", 5, ' opacity=".6"');
  return GB(x, y, s, g);
}
// ── الشيشة كاملة، القاع عند (x,y)، الطول 880. o.cut قطاع، o.fl كثافة الدخان، o.to أقصى نقطة للدخان على الخط (0..1)، o.H نقط الخرطوم المحلية ──
var PTH = [[0, -770], [0, -84], [44, -120], [40, -200], [14, -290], [60, -352], [170, -366]];
function hoseZ(P, t, tip) { var d = "M" + P[0][0] + " " + P[0][1] + " C" + P[1][0] + " " + P[1][1] + " " + P[2][0] + " " + P[2][1] + " " + P[3][0] + " " + P[3][1]; var a = Math.atan2(P[3][1] - P[2][1], P[3][0] - P[2][0]) * 57.3; return P_(d, INK, 31) + P_(d, HOS, 22) + '<path d="' + d + '" fill="none" stroke="' + BRS + '" stroke-width="22" stroke-dasharray="5 21"/>' + (tip ? GB(P[3][0], P[3][1], 1, shape("M-10 -17 L30 -14 L104 -8 V8 L30 14 L-10 17 Z", "#b9803f", false, 4.4) + R(22, -17, 12, 34, BRS, 3.6, 3), a) : ""); }
function bzP(P, k) { var q = 1 - k; return [0, 1].map(function (i) { return q * q * q * P[0][i] + 3 * q * q * k * P[1][i] + 3 * q * k * k * P[2][i] + k * k * k * P[3][i]; }); }
function SHI(x, y, s, t, o) {
  o = o || {}; var g = "", cut = o.cut, H = o.H || [[160, -366], [330, -400], [330, -120], [230, -60]], D = o.flip ? -1 : 1;
  g += hoseZ(H, t, 1);
  g += shape("M20 -378 H120 L168 -384 V-348 L120 -354 H20 Z", BRS, false, 4.6) + R(112, -388, 14, 40, BRSD, 4, 3);
  g += vaseZ(0, 0, 1, t, { bub: o.bub == null ? 1 : o.bub, sm: cut, air: cut || o.air ? 1 : 0, inside: o.inside });
  // الجسم المعدني
  var B = "M-44 -300 H44 C52 -318 52 -330 40 -342 L30 -400 C60 -420 60 -452 30 -470 L24 -520 C46 -536 46 -560 24 -576 L22 -672 H-22 L-24 -576 C-46 -560 -46 -536 -24 -520 L-30 -470 C-60 -452 -60 -420 -30 -400 L-40 -342 C-52 -330 -52 -318 -44 -300 Z";
  g += shape(B, BRS, true, 5) + P_("M-34 -330 H34 M-28 -400 H28 M-28 -470 H28 M-22 -520 H22 M-22 -576 H22", BRSD, 5) + P_("M-34 -436 q4 -16 12 -20 M-20 -650 v50", "#fbe7b4", 6);
  if (cut) g += R(-15, -700, 30, 400, "#f4ead2", 4) + R(-15, -330, 30, 40, "#f4ead2", 0) + P_("M-15 -340 V-282 M15 -340 V-282", INK, 4) + R(14, -376, 140, 20, "#f4ead2", 0);
  g += E(0, -676, 150, 17, BRS, 5) + E(0, -681, 132, 10, "#ecc877", 3);
  g += bowlZ(0, -800, 0.36, t, { sm: o.fl ? 1 : 0, hot: o.hot });
  if (o.fl) { g += op(o.fl, flowZ(PTH, 15, t, 0.11, 0.3, 0, o.to == null ? 1 : o.to)); if (o.hf) for (var i = 0; i < 6; i++) { var q = bzP(H, wrap(t * 0.35 + i / 6, 0, 1)); g += mol(q[0], q[1], 0.3, KN[i], t); } }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(D * s * 100) / 100 + ' ' + s + ')">' + g + '</g>';
}
// ── سيجارة والعة: الفلتر عند 0,0 وطولها لفوق ──
function cigZ(x, y, s, t, rot) { return GB(x, y, s, R(-26, -120, 52, 120, "#d99a52", 5, 4) + P_("M-14 -100 h6 M6 -84 h6 M-10 -54 h6 M8 -34 h5 M-12 -20 h5", "#a86c2c", 5) + R(-26, -420, 52, 302, "#fdfaf1", 5) + R(-26, -128, 52, 9, BRS, 3) + shape("M-26 -420 V-468 C-16 -486 18 -486 26 -466 V-420 Z", "#8d857d", true, 5) + '<path d="M-24 -424 h48 v-14 q-24 -12 -48 0 Z" fill="#ff6a22" opacity="' + f(0.7 + 0.3 * Math.sin(t * 5)) + '"/>', rot); }

// ── الرئة والقلب ──
function lungZ(x, y, s, t, o) {
  o = o || {}; var b = 1 + (o.br == null ? 0.02 : o.br) * Math.sin(t * 2), k = clamp(o.k || 0), g = P_("M0 -170 V-60 M0 -62 L-58 -6 M0 -62 L58 -6", INK, 30) + P_("M0 -170 V-60 M0 -62 L-58 -6 M0 -62 L58 -6", "#f0cdb8", 21) + P_("M-9 -150 h18 M-9 -128 h18 M-9 -106 h18 M-9 -84 h18", SK3, 4);
  [-1, 1].forEach(function (d) { var D = d < 0 ? "M-40 -80 C-84 -150 -150 -60 -168 60 C-178 130 -168 176 -140 176 C-104 176 -60 150 -36 140 C-20 130 -28 60 -30 0 Z" : "M40 -80 C84 -150 150 -60 168 60 C178 130 168 176 140 176 C104 176 90 150 62 132 C40 116 62 60 32 20 Z"; var q = "M" + d * 52 + " -10 C" + d * 80 + " 10 " + d * 100 + " 40 " + d * 120 + " 90 M" + d * 72 + " 6 C" + d * 74 + " 50 " + d * 76 + " 80 " + d * 84 + " 110 M" + d * 84 + " 18 C" + d * 110 + " 14 " + d * 120 + " 0 " + d * 116 + " -30";
    g += '<g transform="scale(' + b.toFixed(4) + ')">' + shape(D, mixC(o.c || "#ef9f95", "#6f625c", k * 0.85), true, 5) + P_(q, "#b5574f", 6, ' opacity=".7"') + clipD(D, (k > 0 ? [0, 1, 2, 3, 4].map(function (j) { return puff(d * (70 + 40 * Math.sin(j * 2 + t * 0.7)), 130 - j * 42 + 8 * Math.sin(t + j), 32, 0.6 * k, "#8f8a84"); }).join("") : "") + (o.red ? '<rect x="-200" y="-180" width="400" height="400" fill="#e0281c" opacity="' + f(o.red * (0.4 + 0.3 * Math.sin(t * 6))) + '"/>' : "")) + '</g>'; });
  return GB(x, y, s, g);
}
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
function hrtA(x, y, s, t, o) { o = o || {}; var b = 1 + 0.07 * Math.abs(Math.sin(t * (o.sp || 4))); return GB(x, y, s * b, P_("M-6 -50 C-10 -90 30 -100 46 -70 M20 -50 V-96", INK, 26) + P_("M-6 -50 C-10 -90 30 -100 46 -70", "#d8574a", 17) + P_("M20 -50 V-96", "#5f86b5", 17) + shape("M-4 -56 C-50 -66 -78 -20 -62 24 C-50 60 -10 80 24 92 C60 60 76 10 62 -28 C50 -60 20 -66 -4 -56 Z", o.c || "#c9473c", true, 5) + P_("M-10 -40 C0 -4 16 30 24 78 M6 8 C22 4 36 -4 46 -18", "#8d2a22", 5) + P_("M-46 -14 q2 -18 16 -24", "#fff", 7, ' opacity=".6"')); }

// ── زيزو من الجنب، باصص يمين. الشفايف عند (174,142). o.hose الخرطوم، o.xr الصدر شفاف، o.in نفس داخل، o.k دخان في الرئة ──
function fistZ(c) { return shape("M-52 -34 C-30 -52 30 -56 50 -40 C66 -24 62 34 44 50 C20 62 -30 58 -48 42 C-62 24 -62 -18 -52 -34 Z", c || SK1, false, 4.6) + P_("M4 -18 H52 M4 6 H54 M2 30 H48", SK3, 4.6) + shape("M-34 -26 C-10 -44 24 -30 30 -12 C26 4 6 2 -14 0", c || SK1, false, 4.4); }
function zP(x, y, s, t, o) {
  o = o || {}; var g = "", bl = o.shut || wrap(t, 0, 3.6) < 0.12, br = o.in ? 14 * o.in : 3 * Math.sin(t * 2), W = "M-118 322 C-210 352 -286 430 -300 620 L-306 1400 H" + (236 + br) + " L" + (232 + br) + " 660 C" + (222 + br) + " 480 130 394 16 346 Z";
  if (o.hand) g += armP(o.hand);
  g += shape(W, SHB, true, 4.6);
  if (o.xr) g += op(o.xr, clipD(W, '<path d="' + W + '" fill="#1f3446" opacity=".82"/>')) + op(o.xr, GB(-36 + br * 0.5, 566, 1.08 + (o.in || 0) * 0.14, '<g>' + lungZ(0, 0, 1, t, { k: o.k, br: 0.01 }) + '</g>'));
  g += shape(HDP, SK1, false, 4.6) + clipD(HDP, '<path d="M-130 200 C-60 300 60 250 120 262 L30 300 L20 430 H-130 Z" fill="' + SK2 + '" opacity=".65"/><path d="M40 250 C90 262 140 246 152 200 L170 260 L60 290 Z" fill="#b98a72" opacity=".25"/>');
  if (o.xr) g += op(o.xr, P_("M150 142 C100 150 62 166 30 220 C0 270 -26 300 -30 380", INK, 26) + P_("M150 142 C100 150 62 166 30 220 C0 270 -26 300 -30 380", "#f0cdb8", 17));
  g += shape("M-128 338 C-70 392 0 396 20 342 L62 372 C40 410 20 432 -4 452 C-60 440 -116 410 -160 362 Z", SHD, false, 4.4) + P_("M20 352 C70 380 90 420 104 480", SHD, 5);
  g += shape("M-40 12 C-62 -14 -14 -36 -2 0 C6 28 -8 62 -26 62 C-40 62 -36 36 -40 12 Z", SK1, false, 4) + P_("M-26 2 q16 4 8 34", SK3, 4);
  g += shape("M132 -128 C150 -176 110 -214 50 -222 C-50 -240 -150 -190 -168 -90 C-180 -20 -160 60 -128 110 C-104 120 -84 100 -86 70 C-74 50 -64 30 -60 4 C-44 -24 -14 -20 -2 2 L16 4 C20 -30 30 -60 54 -84 C84 -96 116 -100 132 -128 Z", HRZ, false, 4.6) + P_("M108 -176 C60 -200 -20 -198 -70 -164 M96 -150 C50 -166 0 -160 -40 -130 M-130 -100 C-146 -40 -138 20 -118 66 M-96 -104 C-112 -50 -106 0 -92 40", "#5a463a", 5);
  if (bl) g += P_("M78 -4 q24 20 50 2", INK, 7);
  else g += shape("M82 2 C92 -24 122 -26 134 -10 C134 6 130 14 122 16 C106 18 92 14 82 2 Z", "#fff", false, 3.4) + circle(122, -2, 11, "#4a3020", false, 2) + circle(124, -2, 5.4, "#120b08", false, 0) + circle(127, -6, 3, "#fff", false, 0) + P_("M78 0 C90 -30 122 -32 138 -12", INK, 6);
  g += P_(o.brow ? "M74 -62 C92 -78 122 -76 144 -58" : "M72 -48 C92 -66 122 -62 142 -48", HRZ, 13) + P_("M170 90 q-14 -2 -12 -14", SK3, 4);
  g += shape("M161 111 C168 115 179 122 176 132 C173 139 164 140 156 142 L132 " + (o.smile ? 134 : 143) + " C142 130 152 116 161 111 Z", "#c98272", false, 3) + shape("M132 " + (o.smile ? 134 : 143) + " L156 142 C168 146 175 155 169 166 C158 172 142 160 132 " + (o.smile ? 134 : 143) + " Z", "#d99582", false, 3);
  return GB(x, y, s, g + (o.over || "") + (o.hand ? GB(o.hand[0], o.hand[1] + 10, 1, fistZ()) : ""));
}
function armP(h) { var d = "M60 640 L" + (h[0] + 76) + " " + (h[1] + 420) + " L" + h[0] + " " + (h[1] + 60); return P_(d, INK, 109) + P_(d, SHB, 100) + '<path d="' + d + '" fill="none" stroke="url(#hatch)" stroke-width="100" stroke-linecap="round" stroke-linejoin="round"/>' + P_("M" + (h[0] - 46) + " " + (h[1] + 64) + " q46 20 92 0", SHD, 14); }

// ── زيزو من قدام لحد الوسط. الراس حوالين (0,-190)، الكتاف ±215. o.mood، o.xr صدر شفاف، o.brain، o.head إيد على الراس ──
function zF(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", g = "", bl = o.shut || wrap(t, 0, 3.3) < 0.11, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], b = 3 * Math.sin(t * 2);
  var TR = "M-60 -14 C-150 10 -214 24 -226 110 L-196 760 H196 L226 110 C214 24 150 10 60 -14 C40 30 -40 30 -60 -14 Z";
  // دراعات
  var ar_ = function (d) { var D = "M" + d * 196 + " 110 C" + d * 250 + " 260 " + d * 262 + " 400 " + d * 250 + " 520"; return P_(D, INK, 89) + P_(D, SHB, 80) + P_(D, "url(#hatch)", 80) + P_("M" + (d * 250 - 42) + " 548 h84", SHD, 16) + GB(d * 250, 606, 0.95, fistZ(), 90); };
  g += ar_(-1) + (o.head ? "" : ar_(1));
  g += shape("M-52 -70 L-58 0 C-30 40 30 40 58 0 L52 -70 Z", SK2, false, 4.6);
  g += shape(TR, SHB, true, 4.8) + shape("M-60 -14 C-92 -4 -96 20 -70 60 C-50 48 -20 40 0 34 C20 40 50 48 70 60 C96 20 92 -4 60 -14 C40 30 -40 30 -60 -14 Z", SHD, false, 4.4) + P_("M0 40 V760", SHD, 6);
  if (o.xr) { var X = "M-172 70 Q-172 50 -150 50 H150 Q172 50 172 70 V450 Q172 474 150 474 H-150 Q-172 474 -172 450 Z"; g += op(o.xr, shape(X, "#1f3446", false, 6) + clipD(X, P_("M-150 120 Q0 70 150 120 M-156 190 Q0 140 156 190 M-156 260 Q0 210 156 260 M-156 330 Q0 284 156 330 M-150 400 Q0 356 150 400", "#8fb0c4", 11, ' opacity=".4"') + lungZ(0, 262, 0.94, t, { k: o.k, red: o.lr }) + hrtA(20, 300, 0.78, t, { c: o.hc, sp: o.hs }) + (o.hr ? '<circle cx="24" cy="306" r="120" fill="url(#glowO)" opacity="' + f(o.hr * (0.7 + 0.3 * Math.sin(t * 7))) + '"/>' : ""))); }
  // الراس
  var h = ""; var FC = "M-112 -230 C-116 -130 -104 -60 -62 -30 C-30 -8 30 -8 62 -30 C104 -60 116 -130 112 -230 C108 -330 -108 -330 -112 -230 Z";
  h += shape("M-110 -196 C-142 -214 -138 -138 -106 -138 Z", SK1, false, 4.2) + shape("M110 -196 C142 -214 138 -138 106 -138 Z", SK1, false, 4.2) + shape(FC, SK1, false, 4.8);
  h += shape("M-116 -196 C-134 -300 -84 -350 0 -350 C84 -350 134 -300 116 -196 C108 -210 106 -236 96 -258 C60 -262 20 -270 -20 -288 C-40 -270 -76 -262 -96 -258 C-106 -236 -108 -210 -116 -196 Z", HRZ, false, 4.8) + P_("M-70 -316 C-30 -336 30 -336 74 -312 M-90 -288 C-60 -306 -40 -310 -20 -312 M30 -306 C60 -302 84 -290 98 -274", "#5a463a", 5);
  if (o.brain) h += op(o.brain, GB(6, -288, 0.42, '<circle r="200" fill="url(#glowW)" opacity="' + f(0.6 * (o.bl == null ? 1 : o.bl)) + '"/>' + GB(-4, 30, 1, brainK(0, 0, 1, t, {})) + (o.bl != null ? '<path d="' + BRK + '" fill="#20262c" opacity="' + f(0.65 * (1 - o.bl)) + '" transform="translate(-4 30)"/>' : "")));
  [-1, 1].forEach(function (d) {
    var X = d * 46, Y = -172;
    if (m === "dizzy") h += P_("M" + (X - 20) + " " + Y + " q20 -22 30 0 q-4 20 -20 12 q-8 -10 6 -14", INK, 6);
    else if (bl) h += P_("M" + (X - 24) + " " + Y + " q24 16 48 0", INK, 7);
    else h += E(X, Y, m === "oh" ? 29 : 25, m === "oh" ? 29 : 21, "#fff", 4) + circle(X + lx, Y + ly, 11.5, "#4a3020", false, 2) + circle(X + lx, Y + ly, 5.5, "#120b08", false, 0) + circle(X + lx + 4, Y + ly - 4, 3.2, "#fff", false, 0);
    var bi = m === "worry" || m === "dizzy" ? 12 : m === "oh" ? -6 : 0; h += P_("M" + (X - d * 26) + " " + (-212 - bi) + " Q" + X + " " + (-222 - bi * 0.3) + " " + (X + d * 28) + " " + (-208 + bi * 0.4), HRZ, 12);
  });
  h += P_("M-4 -166 C-12 -140 -18 -126 -8 -118 q10 5 18 -1", SK3, 5);
  h += m === "smile" ? P_("M-32 -84 Q0 -56 34 -86", INK, 7) : m === "oh" ? E(0, -74, 17, 21, "#7a2424", 5) : m === "worry" ? P_("M-26 -66 Q0 -88 28 -66", INK, 7) : m === "dizzy" ? P_("M-32 -74 q10 -14 20 0 q10 14 20 0 q10 -14 20 0", INK, 7) : P_("M-24 -76 Q2 -70 26 -78", INK, 7);
  if (o.mr) h += '<circle cx="0" cy="-76" r="74" fill="url(#zRed)" opacity="' + f(o.mr * (0.75 + 0.25 * Math.sin(t * 7))) + '"/>';
  g += '<g transform="translate(0 ' + f(b) + ') rotate(' + f(o.tilt || 0) + ' 0 -40)">' + h + '</g>';
  if (o.head) { var D2 = "M196 110 C330 190 320 60 236 -60 L150 -196"; g += P_(D2, INK, 87) + P_(D2, SHB, 78) + P_(D2, "url(#hatch)", 78) + GB(126, -226, 0.9, fistZ(), -128); }
  if (o.pale) g = g.split(SK1).join(mixC("#f4c8a8", "#dfe0c8", o.pale)); return GB(x, y, s, g);
}
var ZDEF = '<defs><radialGradient id="zRed"><stop offset="0" stop-color="#e8301c" stop-opacity=".95"/><stop offset="1" stop-color="#e8301c" stop-opacity="0"/></radialGradient></defs>';

// ── كرة دم حمرا على شكل عربية بتشيل أكسجين. o.load مين راكب ──
function carZ(x, y, s, t, o) {
  o = o || {}; var g = "", w = t * 320, b = 4 * Math.sin(t * 9 + x * 0.02);
  [-66, 66].forEach(function (a) { g += GB(a, 58, 1, circle(0, 0, 27, "#3a2a26", false, 5) + circle(0, 0, 12, "#cfd5d8", false, 4) + P_("M-22 0 H22 M0 -22 V22", "#8f989d", 4), w); });
  var body = (o.load || []).map(function (L_, i) { return L_ ? mol((i ? 1 : -1) * 52, -72 + 3 * Math.sin(t * 8 + i), 0.86, L_[0], t, { face: L_[1] || "smile", rot: 0 }) : ""; }).join("") + shape("M-134 -10 C-138 -52 -98 -58 -70 -40 C-30 -22 30 -22 70 -40 C98 -58 138 -52 134 -10 C130 42 80 58 0 58 C-80 58 -130 42 -134 -10 Z", "#cf3d2e", true, 5.4) + P_("M-108 -10 C-60 14 60 14 108 -10", "#8d2a22", 6) + circle(112, 12, 11, "#ffe28a", false, 4) + (o.name ? T("هيموجلوبين", 0, 42, 30, "#fff", 800) : "");
  return GB(x, y, s, g + G(0, b, 1, body));
}
// ── قهوة بلدي في الخلفية ──
function cafe(t) {
  var g = plainW("#e9cfa2") + R(-300, 760, 1300, 700, "#9c5f3c", 5), i, j; for (i = 0; i < 6; i++) g += P_("M-300 " + (800 + i * 46) + " H1000", "#7d482b", 4);
  g += R(-300, 560, 1300, 200, "#5f8a86", 4.6); for (i = -4; i < 16; i++) g += P_("M" + i * 64 + " 566 v188", "#4a716d", 4);
  for (i = 0; i < 2; i++) g += GB(70 + i * 500, 400, 1, shape("M-110 130 V-70 C-110 -190 110 -190 110 -70 V130 Z", "#8d5a38", false, 5) + shape("M-88 130 V-66 C-88 -164 88 -164 88 -66 V130 Z", "#f7e6b6", false, 4) + P_("M0 -140 V130 M-88 20 H88 M-88 -70 H88", "#8d5a38", 9));
  for (i = 0; i < 3; i++) g += GB(70 + i * 250, 60, 1, '<g transform="rotate(' + f(3 * Math.sin(t * 1.3 + i * 2)) + ')">' + P_("M0 -400 V30", INK, 4) + '<circle cy="74" r="100" fill="url(#glowW)" opacity=".8"/>' + shape("M-22 30 H22 L42 66 L24 116 H-24 L-42 66 Z", "#f0b445", false, 4.6) + P_("M-42 66 H42 M-10 30 L-14 66 L-8 116 M10 30 L14 66 L8 116", BRSD, 4) + '</g>');
  return g;
}
function dropZ(x, y, s, t, o) { o = o || {}; return GB(x, y, s, (o.arms === 0 ? "" : P_("M-96 40 C-150 20 -170 -10 -176 -54", INK, 30) + P_("M-96 40 C-150 20 -170 -10 -176 -54", WAT, 20) + P_("M96 40 C150 20 170 -10 176 -54", INK, 30) + P_("M96 40 C150 20 170 -10 176 -54", WAT, 20)) + shape("M0 -170 C40 -100 112 -40 112 40 C112 108 60 150 0 150 C-60 150 -112 108 -112 40 C-112 -40 -40 -100 0 -170 Z", WAT, false, 6) + P_("M-78 30 C-76 -6 -56 -36 -40 -56", "#fff", 11, ' opacity=".8"') + [-1, 1].map(function (d) { return E(d * 36, 24, 22, 26, "#fff", 4.4) + circle(d * 36 + (o.gx || 0), 28, 11, INK, false, 0) + P_("M" + d * 16 + " " + (o.worry ? -18 : -4) + " L" + d * 58 + " " + (o.worry ? -4 : -18), INK, 8); }).join("") + (o.worry ? P_("M-26 92 Q0 68 26 92", INK, 7) : P_("M-28 78 Q0 102 28 78", INK, 7)), 3 * Math.sin(t * 3)); }
// ══ رسومات فيديو الفيب: الترابيزة bench()، الفيب من بره vapeV() وقطاع vapeSec()، قطاع السيجارة cigSec()، فص رئة lobe()، جدار الشعبة airSec()، الحويصلات alvS()، الميزان balV() ══
var VP = "#8f78c9", VPL = "#c3b3ea", VPD = "#5d479a", SMG = "#8d867e", LIQ = "#f0c77a", VBD = "#2f3a4a";
// زراير المقارنة فوق: 0 مفيش، 1 سجاير، 2 فيب، 3 الاتنين
var PSEQ = [3, 3, 3, 3, 1, 2, 3, 1, 1, 2, 2, 2, 3, 1, 1, 2, 2, 3, 3, 3, 1, 2, 2, 0, 0];
function PILLS(n, u, t) {
  var v = PSEQ[n]; if (!v) return "";
  return [[1, "سجاير", 178, "#c4532c"], [2, "فيب", 462, VPD]].map(function (q) { var on = v & q[0], bt = on ? 1 + 0.02 * Math.sin(t * 5) : 0.94; return GB(q[2], 70, bt * 0.94, R(-124, -30, 256, 66, INK, 0, 33) + R(-128, -34, 256, 66, on ? q[3] : "#efe7d4", 3.6, 33) + T(q[1], 0, 13, 36, on ? "#fff" : "#a59c89", 900)); }).join("");
}
function mist(x, y, h, t, k, n) { return smk(x, y, h, t, k, VPL, n); }
// الفيب من بره: المبسم عند (0,0) وجسمه لفوق، نفس طول السيجارة
function vapeV(x, y, s, t, rot) { return GB(x, y, s, shape("M-20 0 H20 L26 -60 H-26 Z", "#55606f", false, 5) + R(-38, -172, 76, 114, "#e6eef0", 5, 8) + '<rect x="-33" y="' + f(-150 + 2 * Math.sin(t * 3)) + '" width="66" height="88" fill="' + LIQ + '"/>' + R(-7, -172, 14, 114, "#f6f3ea", 3) + R(-38, -172, 76, 114, "none", 5, 8) + R(-42, -470, 84, 300, VBD, 5, 16) + P_("M-26 -440 V-210", "#7d8b9f", 7) + circle(6, -250, 15, "#55606f", false, 4) + '<circle cx="6" cy="-320" r="30" fill="url(#glowW)" opacity="' + f(0.5 + 0.4 * Math.sin(t * 5)) + '"/>' + circle(6, -320, 8, VPL, false, 3), rot); }
// الفيب والمبسم لفوق
function vapeU(x, y, s, t, rot) { return GB(x, y, s, vapeV(0, 0, 1, t, 180), rot); }
// فص رئة إزازي بشجرة شعب. d=-1 شمال. مدخل الشعبة عند (0,0). o.k امتلاء، o.c لون الدخان، o.base لون الرئة
var LOB = "M6 -30 C30 -150 96 -176 140 -96 C186 -10 204 110 190 204 C184 236 150 226 118 206 C84 186 40 186 14 198 C-4 200 -2 150 8 110 C16 70 10 30 6 -30 Z";
var TREE = (function () { var L_ = [], E_ = []; function br(x, y, a, l, w, n) { var X = x + l * Math.cos(a), Y = y + l * Math.sin(a); L_.push([x, y, X, Y, w]); if (!n) { E_.push([X, Y]); return; } br(X, Y, a - 0.5 - 0.12 * n * 0.3, l * 0.7, w * 0.68, n - 1); br(X, Y, a + 0.48, l * 0.72, w * 0.68, n - 1); } br(0, 10, 0.35, 56, 13, 0); E_.pop(); br(50, 28, -0.95, 52, 10, 4); br(50, 28, 1.05, 62, 10, 4); return { l: L_, e: E_ }; })();
function lobe(x, y, s, d, t, o) {
  o = o || {}; var k = clamp(o.k || 0), c = o.c || SMG, b = 1 + 0.018 * Math.sin(t * 2), g = shape(LOB, mixC(o.base || "#f4ebe0", c, k * 0.62), true, 5), q = "", i;
  q += TREE.l.map(function (l) { return P_("M" + f(l[0]) + " " + f(l[1]) + " L" + f(l[2]) + " " + f(l[3]), o.tc || mixC("#c98a7c", "#5a4a44", k * (o.dk == null ? 0.6 : o.dk)), l[4]); }).join("") + TREE.e.map(function (e, j) { return '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(5.4 + Math.sin(t * 3 + j)) + '" fill="' + mixC("#e7a99c", o.dot || "#fbf3e2", k) + '"/>'; }).join("");
  if (k > 0) for (i = 0; i < 9; i++) q += puff(40 + 120 * hash(i + 3) + 12 * Math.sin(t * 0.9 + i), -90 + 280 * hash(i + 11) + 10 * Math.cos(t + i), 26 + 16 * hash(i), 0.42 * clamp(k * 9 - i * 0.7), c);
  g += clipD(LOB, q + (o.red ? '<rect x="-20" y="-190" width="240" height="440" fill="#e0281c" opacity="' + f(o.red * (0.3 + 0.2 * Math.sin(t * 6))) + '"/>' : "")) + P_(LOB, INK, 5) + P_("M160 -40 C176 10 184 60 182 110", "#fff", 8, ' opacity=".55"');
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(d * s * b * 100) / 100 + ' ' + (s * b).toFixed(4) + ')">' + g + '</g>';
}
// رئتين كاملين بقصبة. o.L/o.R خيارات كل فص
function lungs2(x, y, s, t, a, b) { return GB(x, y, s, P_("M0 -290 V-70 L-44 -6 M0 -70 L44 -6", INK, 40) + P_("M0 -290 V-70 L-44 -6 M0 -70 L44 -6", "#f0cdb8", 29) + [0, 1, 2, 3, 4, 5].map(function (i) { return P_("M-12 " + (-270 + i * 32) + " h24", SK3, 5); }).join("") + lobe(-38, 0, 1, -1, t, a) + lobe(38, 0, 1, 1, t, b)); }
// حامل معمل: قاعدته عند (x,y)، الجهاز فوق، أنبوبة إزاز، وفص رئة. d=-1 سيجارة شمال، 1 فيب يمين
function rig(x, y, d, t, k, o) {
  o = o || {}; var v = d > 0, g = "", P = [[0, -470], [0, -262], [d * 84, -196]], D = "M0 -470 V-262 L" + d * 84 + " -196", i;
  g += E(-d * 34, 0, 46, 12, "#8b959b", 4.4) + R(-d * 34 - 6, -640, 12, 638, "#aab4ba", 4);
  g += lobe(d * 74, -198, 0.88, d, t, { k: k, c: v ? VP : "#6f665e", dk: v ? 0.1 : 0.9, base: "#f6ede2" });
  g += P_(D, INK, 41) + P_(D, "#e6f0f0", 31);
  if (o.fl) for (i = 0; i < 9; i++) { var p = wrap(t * 0.5 + i / 9, 0, 1), q = pathPt(P, p); g += puff(q[0], q[1], 11, 0.8 * clamp(Math.min(p, 1 - p) * 9) * o.fl, v ? VP : "#77706a"); }
  g += P_("M-9 -450 V-270", "#fff", 5, ' opacity=".8"') + [-430, -330].map(function (Y) { return R(Math.min(-d * 34, 0) - 24, Y, 82, 14, "#8b959b", 4, 6); }).join("") + R(-27, -486, 54, 30, VBD, 4.4, 5);
  g += v ? vapeV(0, -484, 0.62, t) : smk(0, -766, 190, t, 0.8) + cigZ(0, -484, 0.62, t);
  return G(x, y, 1, g);
}
function labV(t) { return plainW("#e9e2d2") + '<circle cx="320" cy="480" r="430" fill="#f6f0e2"/>'; }
function desk(y) { return R(-400, y, 1500, 600, "#b88458", 5) + R(-400, y, 1500, 26, "#cf9c6c", 4); }
function bench(t, kc, kv, fl) { return labV(t) + desk(880) + rig(258, 908, -1, t, kc, { fl: fl }) + rig(382, 908, 1, t, kv, { fl: fl }); }
// شارة رقم النقطة
function badge(n, x, y, k, c) { return pbub(x, y, k, circle(5, 6, 62, INK, false, 0) + circle(0, 0, 62, c || "#c4532c", false, 5) + T(n, 0, 26, 74, "#fff", 900)); }
// ترمومتر: v 0..1، القاع عند (0,0)
function thermV(x, y, s, v, c, t) { v = clamp(v); var h = 430 * v + 4 * Math.sin(t * 6); return GB(x, y, s, R(-36, -480, 72, 480, "#fdf9ee", 6, 36) + circle(0, 20, 66, "#fdf9ee", false, 6) + circle(0, 20, 48, c, false, 4) + '<rect x="-15" y="' + f(-h) + '" width="30" height="' + f(h + 20) + '" rx="12" fill="' + c + '"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return P_("M36 " + (-430 + i * 48) + " h-" + (i % 2 ? 12 : 20), INK, 4); }).join("") + P_("M-22 -440 V-60", "#fff", 6, ' opacity=".8"')); }
// قطاع السيجارة من فوق لتحت: الجمرة عند y=0، العرض ±130. o.h توهج
function cigSec(x, y, s, t, o) {
  o = o || {}; var h = o.h == null ? 1 : o.h, g = "", i, q = 0.7 + 0.3 * Math.sin(t * 5), B = "M-116 20 C-70 -10 70 -14 116 20 V760 H-116 Z";
  g += R(-134, 0, 268, 760, "#fdfaf1", 6);
  var c = '<rect x="-116" y="-30" width="232" height="800" fill="#7d5126"/>'; for (i = 0; i < 190; i++) { var X = -116 + 232 * hash(i), Y = 20 + 740 * hash(i + 300), a = (hash(i + 77) - 0.5) * 2.6, l = 20 + 22 * hash(i + 9); c += P_("M" + f(X - l * Math.cos(a)) + " " + f(Y - l * Math.sin(a)) + " q" + f(l * Math.cos(a) + 5) + " " + f(l * Math.sin(a) - 7) + " " + f(2 * l * Math.cos(a)) + " " + f(2 * l * Math.sin(a)), Y < 150 ? (i % 3 ? "#3a241a" : "#a33a1c") : ["#b9803f", "#94622f", "#cf9a55", "#6a4220"][i % 4], 9); }
  c += '<rect x="-120" y="-30" width="240" height="120" fill="#ff5a1c" opacity="' + f(h * (0.5 + 0.35 * q)) + '"/>'; for (i = 0; i < 26; i++) c += circle(-106 + 212 * hash(i + 50), 4 + 84 * hash(i + 90), 5 + 6 * hash(i), i % 2 ? "#ffd45a" : "#ff8a2a", false, 0);
  g += clipD(B, c) + P_(B, INK, 5);
  g += '<ellipse cx="0" cy="10" rx="250" ry="170" fill="url(#glowO)" opacity="' + f(h * (0.55 + 0.25 * q)) + '"/>';
  g += shape("M-134 14 C-146 -40 -120 -96 -70 -104 C-30 -124 40 -120 74 -100 C124 -90 146 -36 134 14 C80 -14 -70 -12 -134 14 Z", "#a39b92", true, 6) + P_("M-100 -40 q30 -20 60 -6 M-20 -76 q34 -14 66 4 M30 -34 q40 -16 74 2", "#6f6860", 6);
  return GB(x, y, s, g);
}
// قطاع الفيب: المبسم فوق. السلك عند (0,0). o.h سخونة السلك، o.m رذاذ طالع، o.metal حبيبات معدن
function coilV(t, h, w) { var i, g = '<ellipse rx="' + (w + 90) + '" ry="110" fill="url(#glowO)" opacity="' + f(h * (0.7 + 0.25 * Math.sin(t * 6))) + '"/>' + R(-w - 34, -24, 2 * w + 68, 48, "#f6f0de", 4.6, 16) + P_("M" + (-w - 20) + " -6 H" + (w + 20) + " M" + (-w - 20) + " 9 H" + (w + 20), "#cfc4a4", 4), n = 7; for (i = 0; i < n; i++) { var X = -w + 2 * w * i / (n - 1), d = "M" + f(X - 9) + " 40 C" + f(X - 20) + " 10 " + f(X - 2) + " -46 " + f(X + 9) + " -40"; g += P_(d, INK, 17) + P_(d, mixC("#aeb7bd", "#ff5a1c", h * (0.8 + 0.2 * Math.sin(t * 7 + i))), 10); } return g; }
function vapeSec(x, y, s, t, o) {
  o = o || {}; var h = clamp(o.h || 0), m = clamp(o.m || 0), g = "", i;
  g += shape("M-62 -470 H62 L82 -352 H-82 Z", "#55606f", true, 6) + R(-156, -356, 312, 470, "#e6eef0", 6, 22);
  var lv = -250 + 5 * Math.sin(t * 2.4), TK = "M-140 -340 H140 V96 H-140 Z";
  g += clipD(TK, '<path d="M-160 ' + f(lv) + ' Q-80 ' + f(lv - 10) + ' 0 ' + f(lv) + ' T160 ' + f(lv) + ' V120 H-160 Z" fill="' + LIQ + '"/>' + P_("M-160 " + f(lv) + " Q-80 " + f(lv - 10) + " 0 " + f(lv) + " T160 " + f(lv), INK, 4) + [0, 1, 2, 3, 4, 5, 6].map(function (j) { var p = wrap(t * 0.5 + j / 7, 0, 1); return circle((j % 2 ? 1 : -1) * (72 + 46 * hash(j)), lerp(80, lv + 12, p), 6 + 7 * hash(j + 5), "#fbe6b8", false, 2.6); }).join(""));
  g += R(-46, -470, 92, 580, "#f8f5ec", 5) + R(-41, -478, 82, 30, "#f8f5ec", 0);
  if (m) for (i = 0; i < 12; i++) { var p = wrap(t * 0.5 + i / 12, 0, 1); g += puff(18 * Math.sin(i * 2 + t * 2), lerp(-30, o.top || -620, p), 15 + 24 * p, 0.72 * m * clamp(Math.min(p * 8, (1 - p) * 4)), VPL); }
  g += coilV(t, h, 62);
  if (h > 0.4) for (i = 0; i < 8; i++) { p = wrap(t * 1.3 + i / 8, 0, 1); g += op((h - 0.3) * (1 - p), circle(-60 + 120 * hash(i + 2), -40 - 60 * p, 5 + 7 * hash(i), "#fff6da", false, 2.6)); }
  if (o.metal) for (i = 0; i < 9; i++) { p = wrap(t * 0.34 + i / 9, 0, 1); g += op(o.metal * clamp(Math.min(p, 1 - p) * 8), vmol(26 * Math.sin(i * 2.4 + t), lerp(-30, -440, p), 0.36, i % 2 ? "ni" : "cr", t + i)); }
  g += R(-172, 112, 344, 420, VBD, 6, 20) + R(-112, 176, 224, 330, "#6f9a6a", 5, 14) + R(-34, 158, 68, 22, "#c9d1d6", 4, 4) + P_("M0 240 v60 M-30 270 h60 M-30 430 h60", "#fff", 11) + P_("M-90 110 V60 L-96 20 M90 110 V60 L96 20", "#d9573c", 7);
  return GB(x, y, s, g);
}
// مكونات الرذاذ: pg/vg/fl/ni/cr
function vmol(x, y, s, k, t) {
  var g = "";
  if (k === "pg") g = P_("M-50 10 L0 -18 L50 10 M0 -18 V-58", INK, 11) + circle(-50, 10, 25, COG, false, 4) + circle(0, -18, 27, COG, false, 4) + circle(50, 10, 25, COG, false, 4) + circle(0, -62, 20, COR, false, 4) + circle(86, -10, 20, COR, false, 4);
  if (k === "vg") g = P_("M-54 0 L0 -12 L54 0 M-54 0 V46 M0 -12 V-58 M54 0 V46", INK, 11) + circle(-54, 0, 25, "#7d9a4a", false, 4) + circle(0, -12, 27, "#7d9a4a", false, 4) + circle(54, 0, 25, "#7d9a4a", false, 4) + circle(-54, 48, 19, COR, false, 4) + circle(0, -62, 19, COR, false, 4) + circle(54, 48, 19, COR, false, 4);
  if (k === "fl") g = shape("M0 74 C-50 46 -74 0 -58 -28 C-40 -50 -14 -46 0 -36 C14 -46 40 -50 58 -28 C74 0 50 46 0 74 Z", "#e2465a", true, 5) + [[-28, -8], [0, 4], [28, -8], [-16, 28], [16, 28]].map(function (p) { return E(p[0], p[1], 4, 6, "#ffe28a", 0); }).join("") + shape("M0 -34 L-40 -52 L-18 -60 L-22 -84 L0 -66 L22 -84 L18 -60 L40 -52 Z", "#6b9a3c", false, 4.4);
  if (k === "ni" || k === "cr") g = shape("M-44 14 L-30 -30 L10 -46 L44 -18 L38 26 L0 46 Z", k === "ni" ? "#c6b26a" : "#9fb0bd", false, 5) + P_("M-44 14 L-4 -4 L10 -46 M-4 -4 L0 46 M-4 -4 L38 26", INK, 4) + P_("M-22 -20 L2 -32", "#fff", 6);
  return GB(x, y, s, g, 8 * Math.sin((t || 0) * 2 + x * 0.1));
}
// جدار الشعبة الهوائية من جوه: السطح عند y. o.dead الشعيرات واقعة، o.mu بلغم، o.red التهاب، o.kind جزيئات، o.v رذاذ فيب
function airSec(y, t, o) {
  o = o || {}; var g = "", i, j, D = clamp(o.dead || 0), M = clamp(o.mu || 0), R_ = clamp(o.red || 0), sw = 16 * R_, c = mixC("#f3b8a6", "#e2604c", R_ * 0.8);
  g += R(-100, y - sw, 860, 700, mixC("#eaa08e", "#cf4f3e", R_ * 0.7), 0);
  for (i = -1; i < 11; i++) { var X = i * 68; g += shape("M" + X + " " + f(y - sw + 4 * Math.sin(t * 2 + i)) + " Q" + (X + 34) + " " + f(y - sw - 12) + " " + (X + 68) + " " + f(y - sw + 4 * Math.sin(t * 2 + i + 1)) + " V" + (y + 150) + " H" + X + " Z", c, true, 4.6) + E(X + 34, y + 84, 17, 25, mixC("#b5574f", "#8d2a22", R_), 3.6); }
  for (i = 0; i < 6; i++) g += P_("M" + (i * 130 - 40) + " " + (y + 210) + " q60 " + (i % 2 ? 30 : -30) + " 130 0", mixC("#c9584c", "#b01e14", R_), 14 + 12 * R_);
  // شعيرات
  for (i = -1; i < 42; i++) { var bx = i * 16.5 + 6, lean = lerp(20 * Math.sin(t * 7 - i * 0.35), 62 * (hash(i + 3) > 0.5 ? 1 : 0.8), D), hh = lerp(86, 20 + 16 * hash(i), D), cut = D > 0.5 && hash(i * 3) > 0.6 ? 0.35 : 1, d = "M" + f(bx) + " " + f(y - sw - 4) + " q" + f(lean * 0.15) + " " + f(-hh * 0.6 * cut) + " " + f(lean * cut) + " " + f(-hh * cut); g += P_(d, INK, 9) + P_(d, mixC("#f9e8cf", "#a08a74", D), 4.6); }
  if (M > 0) { var top = y - sw - lerp(70, 210, M), w = function (q) { return f(top + 12 * Math.sin(t * 1.6 + q)); }; g += '<path d="M-60 ' + w(0) + ' C60 ' + w(2) + ' 140 ' + w(3) + ' 260 ' + w(1) + ' S480 ' + w(4) + ' 720 ' + w(2) + ' V' + f(y - sw - 6) + ' H-60 Z" fill="#b9c46a" stroke="' + INK + '" stroke-width="5" opacity=".86"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (q) { return circle(40 + q * 94, lerp(y - 40, top + 50, hash(q + 2)), 10 + 9 * hash(q), "#d9e09a", false, 3); }).join(""); }
  return g;
}
// الحويصلات قطاع: k تكسير الجدران
var ALV = [[-120, -150], [0, -190], [120, -150], [-190, -30], [-62, -62], [62, -62], [190, -30], [-130, 84], [0, 56], [130, 84], [-66, 180], [66, 180]];
function alvS(x, y, s, t, k) {
  k = clamp(k); var g = "", br = 1 + 0.03 * Math.sin(t * 2.2) * (1 - k * 0.8), W = ALV.map(function (a) { return [a[0] * (1 + 0.1 * k), a[1] * (1 + 0.1 * k)]; });
  g += P_("M0 -420 V-230", INK, 76) + P_("M0 -420 V-220", "#f0b3a2", 64) + P_("M0 -420 V-200", "#fbe7da", 36);
  g += W.map(function (a) { return circle(a[0], a[1], 92, INK, false, 0); }).join("") + W.map(function (a) { return circle(a[0], a[1], 86, "#ef9f8d", false, 0); }).join("");
  g += W.map(function (a) { return '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(lerp(64, 84, k)) + '" fill="' + mixC("#fbe3d6", "#d3bfb2", k) + '"/>'; }).join("");
  if (k > 0) { g += op(k, W.slice(4, 9).concat([[0, 0], [0, -110], [0, 120], [-90, 20], [90, 20]]).map(function (a) { return '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="82" fill="' + mixC("#fbe3d6", "#d3bfb2", k) + '"/>'; }).join("")); [[-66, -120, 30], [70, -118, -30], [-128, -28, 80], [126, -26, 100], [-96, 130, 40], [92, 128, -40], [0, 128, 0]].forEach(function (b, i) { g += GB(b[0], b[1] + 26 * k * Math.sin(i), 1, P_("M-22 0 l12 -7 l10 9 l20 -6", INK, 20) + P_("M-22 0 l12 -7 l10 9 l20 -6", "#c9584c", 12), b[2] + 8 * Math.sin(t * 2 + i)); }); }
  return GB(x, y, s * br, g);
}
// ميزان: a ميل (موجب = الكفة الشمال بتنزل). L,Rr رسمة جوه الكفة
function balV(x, y, s, a, l, r) {
  var q = a * Math.PI / 180, W = 200, lx = -W * Math.cos(q), ly = W * Math.sin(q), pan = function (X, Y, c) { return G(X, Y, 1, P_("M0 0 L-92 190 M0 0 L92 190", INK, 5) + c + shape("M-112 190 H112 C100 250 -100 250 -112 190 Z", "#d2a24a", true, 5)); };
  return GB(x, y, s, R(-13, -30, 26, 560, "#b9803f", 5) + shape("M-120 560 C-110 516 110 516 120 560 Z", "#b9803f", true, 5) + pan(lx, ly, l) + pan(-lx, -ly, r) + P_("M" + f(lx) + " " + f(ly) + " L" + f(-lx) + " " + f(-ly), INK, 27) + P_("M" + f(lx) + " " + f(ly) + " L" + f(-lx) + " " + f(-ly), "#d2a24a", 17) + circle(0, 0, 25, "#c4532c", false, 5));
}
function chainV(P, t) { var g = "", i, n = 9; for (i = 0; i < n; i++) { var q = pathPt(P, (i + 0.5) / n), e = pathPt(P, (i + 0.6) / n), a = Math.atan2(e[1] - q[1], e[0] - q[0]) * 57.3; g += GB(q[0], q[1] + 4 * Math.sin(t * 4 + i), 1, E(0, 0, i % 2 ? 20 : 20, i % 2 ? 6 : 13, "none", 14) + '<ellipse rx="20" ry="' + (i % 2 ? 6 : 13) + '" fill="none" stroke="#aeb7bd" stroke-width="7"/>', a); } return g; }
// ══ المشاهد (نفس ترتيب script.txt) ══
var still_ = function (z) { return camPush(320, 530, z || 1, (z || 1) + 0.06); };
// 0: الترابيزة، الرئتين بيتملوا
shot(0, function (u, d) { return [320, 530, lerp(0.9, 0.95, ease(u / d))]; }, function (u, d, t) { var k = ease((u - 0.5) / 2.2); return bench(t, k, k, 1) + qMark(320, 300, nk(u, 0, "فعلًا؟"), t, 0.8); });
// 1: الاتنين داخلين على صدر واحد
shot(1, still_(0.98), function (u, d, t) {
  var k = ease((u - 0.5) / 1.6), S = bgK("#dfe6df", "#eef3ea"), i;
  S += zF(320, 560, 0.98, t, { mood: "calm", look: [0, 5] });
  var X = "M-176 74 Q-176 54 -156 54 H156 Q176 54 176 74 V440 Q176 464 156 464 H-156 Q-176 464 -176 440 Z";
  S += GB(320, 560, 0.98, shape(X, "#1f3446", false, 6) + clipD(X, lungs2(0, 220, 0.7, t, { k: k, c: "#6f665e", dk: 0.9 }, { k: k, c: VP, dk: 0.1 })));
  for (i = 0; i < 7; i++) { var p = wrap(t * 0.5 + i / 7, 0, 1), a = pathPt([[110, 640], [190, 420], [306, 490]], p), b = pathPt([[530, 640], [450, 420], [334, 490]], p), o = clamp(Math.min(p, 1 - p) * 8) * 0.85; S += puff(a[0], a[1], 17, o, "#77706a") + puff(b[0], b[1], 17, o, VP); }
  S += cigZ(66, 900, 0.66, t, 8) + vapeV(574, 900, 0.66, t, -8);
  return S + tag("مش واحد!", 320, 985, nk(u, 1, "مش"), "#c4532c", 52);
});
// 2: جنب بعض
shot(2, still_(1), function (u, d, t) {
  var k = ease((u - 0.1) / 0.7), S = '<rect x="-400" y="-400" width="720" height="2000" fill="#e5dccd"/><rect x="320" y="-400" width="720" height="2000" fill="#ddd5ee"/>' + P_("M320 -300 V1400", INK, 6);
  S += E(160, 925, 110, 20, INK, 0, ' opacity=".18"') + E(480, 925, 110, 20, INK, 0, ' opacity=".18"');
  S += smk(lerp(-260, 160, k), 430, 200, t, 0.9) + cigZ(lerp(-260, 160, k), 910, 1.02, t) + mist(lerp(900, 480, k), 440, 190, t, 0.9) + vapeU(lerp(900, 480, k), 430, 1.02, t);
  return S + pbub(320, 650, (u - cue(2, "جنب")) / 0.35, circle(6, 7, 74, INK, false, 0) + circle(0, 0, 74, "#fdf9ee", false, 6) + T("ضد", 0, 22, 62, "#c4532c", 900));
});
// 3: الحرارة
shot(3, still_(1), function (u, d, t) {
  var S = bgK("#f5cfb4", "#fbe5d4"), q = nk(u, 3, "الحرارة."), v = 0.3 + 0.25 * ease(q);
  S += '<circle cx="320" cy="640" r="380" fill="url(#glowO)" opacity="' + f(0.5 + 0.2 * Math.sin(t * 5)) + '"/>' + thermV(320, 830, 1, v + 0.3 * clamp(q), "#d8392e", t) + cigZ(130, 900, 0.9, t, -6) + smk(90, 470, 180, t, 0.8) + vapeU(510, 474, 0.9, t, 6) + mist(520, 470, 180, t, 0.8);
  return S + badge("١", 320, 235, (u - 0.05) / 0.35) + tag("الحرارة", 320, 965, q, "#c4532c", 56);
});
// 4: السيجارة بتحرق لحد 900
shot(4, function (u, d) { var k = ease((u - cue(4, "وطرفها")) / 1); return [320, lerp(600, 540, k), lerp(1, 1.08, k)]; }, function (u, d, t) {
  var k = ease((u - cue(4, "وطرفها")) / 2), S = bgK("#4a3c38", "#63504a") + smk(230, 380, 330, t, 1, "#b5aea6", 11) + cigSec(230, 480, 1.05, t, { h: 0.6 + 0.4 * k });
  S += thermV(520, 860, 1, lerp(0.06, 0.9, k), "#ff5a1c", t) + tag("تبغ", 230, 880, nk(u, 4, "التبغ،"), "#7a4a1c", 48);
  return S + (k > 0.02 ? tag(ar(Math.round(900 * k / 10) * 10) + "°", 500, 300, k * 3, "#d8392e", 64) : "");
});
// 5: الفيب: سلك بيسخن سائل
shot(5, function (u, d) { var a = cue(5, "سلك") - 0.2, b = cue(5, "لحد"), k = ease((u - a) / 0.8), q = ease((u - b) / 0.9); return [lerp(lerp(320, 300, k), 320, q), lerp(lerp(560, 640, k), 530, q), lerp(lerp(0.98, 1.12, k), 1, q)]; }, function (u, d, t) {
  var h = ease((u - cue(5, "سلك")) / 0.8), m = ease((u - cue(5, "بيسخن") - 0.3) / 0.9), S = bgK("#d9d2ec", "#ece7f7") + vapeSec(215, 640, 0.84, t, { h: h, m: m, top: -560 });
  S += thermV(545, 870, 0.78, lerp(0.06, 0.28, h), VP, t) + pbub(545, 360, nk(u, 5, "حرق،"), GB(0, 0, 0.9, shape("M0 -62 C34 -30 52 0 44 32 C36 62 -36 62 -44 32 C-50 8 -26 -4 -24 -28 C-10 -20 -4 -34 0 -62 Z", "#ff7a2a", false, 5) + shape("M0 -6 C16 8 22 24 16 38 C10 50 -12 50 -16 38 C-20 24 -6 16 0 -6 Z", "#ffd45a", false, 0))) + noX(545, 360, 56, (u - cue(5, "حرق،") - 0.15) / 0.3);
  S += label(277, 640, 385, 590, "سلك", "#c4532c", ease((u - cue(5, "سلك")) / 0.5), 28) + label(310, 500, 375, 470, "سائل", "#9a6510", ease((u - cue(5, "سائل")) / 0.5), 28);
  return S + tag("رذاذ", 400, 205, nk(u, 5, "رذاذ."), VPD, 50);
});
// 6: إيه اللي طالع منهم
shot(6, still_(1), function (u, d, t) {
  var q = nk(u, 6, "إيه"), S = labV(t) + desk(900) + smk(160, 640, 360, t, 1, "#8f8880", 13) + mist(480, 640, 360, t, 1, 13) + cigZ(160, 905, 0.62, t) + vapeU(480, 614, 0.62, t);
  [[160, "#77706a"], [480, VP]].forEach(function (p, i) { S += pbub(p[0], 440, (q * 0.35 - i * 0.15) / 0.35, P_("M58 74 L112 138", INK, 34) + P_("M58 74 L112 138", "#b9803f", 22) + circle(0, 0, 98, "#fdfaf1", false, 9) + puff(-6, 10, 42, 0.9, p[1]) + T("؟", 0, 34, 100, INK, 900)); });
  return S + badge("٢", 320, 235, (u - 0.05) / 0.35);
});
// 7: 7000 مادة و70 مسرطنة
shot(7, still_(1), function (u, d, t) {
  var b = cue(7, "منهم") - 0.15, S = bgK("#cfc8bd", "#e6e0d5"), i, n = Math.round(7000 * ease((u - cue(7, "أكتر")) / 1.4));
  if (u < b) { S += cigZ(320, 1120, 0.9, t) + smk(320, 720, 420, t, 1, "#9b948b", 12); for (i = 0; i < 30; i++) { var p = wrap(t * 0.2 + i / 30, 0, 1); S += op(clamp(Math.min(p, 1 - p) * 9), mol(320 + (hash(i) - 0.5) * 660 * Math.sqrt(p), 720 - p * 520, 0.45 + 0.45 * hash(i + 8), KN[i % 8], t + i)); } return S + (n ? tag("+" + ar(n), 320, 800, 1, "#c4532c", 92) + tag("مادة كيميائية", 320, 925, nk(u, 7, "مادة،"), INK, 42) : ""); }
  var v = u - b; S += card(40, 255, 560, 450, "#fdf9ee"); for (i = 0; i < 700; i++) { var X = 66 + (i % 35) * 15, Y = 282 + Math.floor(i / 35) * 21, r = i % 100 === 37 + 6 * (Math.floor(i / 100) % 5), on = r && v > 0.25 + (i / 700) * 0.6; S += '<circle cx="' + X + '" cy="' + Y + '" r="' + f(on ? 11 + 2 * Math.sin(t * 6 + i) : 4.6) + '" fill="' + (on ? "#d8392e" : "#b9ac95") + '"' + (on ? ' stroke="' + INK + '" stroke-width="3"' : "") + '/>'; }
  S += T("كل نقطة = ١٠ مواد", 320, 752, 30, "#6f6552", 800) + tag("٧٠ مادة", 320, 840, nk(u, 7, "سبعين"), "#d8392e", 72) + tag("معروف إنها مسرطنة", 320, 955, nk(u, 7, "سرطان."), INK, 42); return S;
});
// 8: القطران بيلزق، وCO بياخد مكان الأكسجين
shot(8, function (u, d) { var c = cue(8, "وأول") - 0.15; return u < c ? [320, 560, lerp(1, 1.08, u / c)] : [320, 530, lerp(1, 1.06, (u - c) / 2.8)]; }, function (u, d, t) {
  var c = cue(8, "وأول") - 0.15, S, i, v = u - c;
  if (u < c) {
    S = bgK("#f3d3cf", "#f9e6e0") + airSec(800, t, { dead: 0.5 }); var W = [[70, 760], [180, 742], [300, 764], [410, 738], [520, 760], [600, 742], [125, 700], [245, 694], [360, 700], [470, 690]];
    W.forEach(function (w, i) { var k = clamp((u - 0.35 - i * 0.12) / 0.45), y = lerp(200, w[1], k * k); S += k > 0 ? (k === 1 ? P_("M" + (w[0] - 20) + " " + (y + 18) + " q-4 34 2 " + (40 + 10 * Math.sin(t + i)), INK, 21) + P_("M" + (w[0] - 20) + " " + (y + 18) + " q-4 34 2 " + (40 + 10 * Math.sin(t + i)), TAR, 13) : "") + mol(w[0], y, 1.5, "tar", t, { rot: i * 40 }) : ""; });
    return S + smk(320, 560, 260, t, 0.7, "#8f8880") + tag("القطران", 320, 330, nk(u, 8, "القطران"), TAR, 62);
  }
  var sw = ease((u - cue(8, "بياخد")) / 0.8); S = bgK("#e9a79c", "#f2c3b8") + R(-200, 300, 1100, 50, "#c9473c", 6) + R(-200, 850, 1100, 50, "#c9473c", 6);
  for (i = 0; i < 6; i++) S += GB(wrap(i * 150 + t * 160, -60, 760), 390 + 440 * hash(i + 4), 0.5, E(0, 0, 70, 40, "#d9574a", 6) + E(0, 0, 36, 16, "#a8352a", 0), 20 * i);
  S += carZ(320, 690, 1.75, t, { name: 1, load: [sw < 0.5 ? ["o2", "smile"] : null, sw < 0.5 ? ["o2", "smile"] : null] });
  if (sw >= 0.5) S += mol(229, 552, 1.5, "co", t, { face: "bad", rot: 0 }) + mol(411, 552, 1.5, "co", t, { face: "bad", rot: 0 }); else S += mol(lerp(-60, 170, sw * 2), lerp(390, 500, sw * 2), 1.5, "co", t, { face: "bad" }) + mol(lerp(700, 470, sw * 2), lerp(390, 500, sw * 2), 1.5, "co", t, { face: "bad" });
  if (sw >= 0.5) { var z = (sw - 0.5) * 2; S += mol(lerp(229, 110, z), lerp(540, 400, z) + 5 * Math.sin(t * 4), 1.3, "o2", t, { face: "sad" }) + mol(lerp(411, 530, z), lerp(540, 400, z) + 5 * Math.cos(t * 4), 1.3, "o2", t, { face: "sad" }); }
  return S + tag("أول أكسيد الكربون", 320, 225, nk(u, 8, "أكسيد"), "#d8392e", 46) + tag("بياخد مكان الأكسجين", 320, 975, nk(u, 8, "مكان"), INK, 42);
});
// 9: بخار مية؟ لأ
shot(9, still_(1), function (u, d, t) {
  var x = cue(9, "مش"), S = bgK("#d9d2ec", "#ece7f7") + vapeU(320, 850, 0.6, t), i, k = clamp(u / 0.8);
  for (i = 0; i < 16; i++) { var a = i * 2.4; S += puff(320 + k * 190 * Math.cos(a) * hash(i + 2) + 9 * Math.sin(t + i), 560 + k * 150 * Math.sin(a) * hash(i + 5) + 9 * Math.cos(t * 1.2 + i), 78 * k, 0.5, i % 2 ? VPL : "#d6cbf2"); }
  S += mist(320, 850, 210, t, 0.9);
  var w = nk(u, 9, "بخار"); S += u < x + 0.9 ? pbub(320, 560, w, dropZ(0, 0, 0.9, t, { worry: u > x })) + tag("بخار مية", 320, 330, w, "#2f7f9c", 62) + noX(320, 545, 130, (u - x) / 0.3) : "";
  return S + tag("مش كده خالص!", 320, 1000, nk(u, 9, "خالص."), "#c4532c", 48);
});
// 10: عدسة على نقطة الرذاذ
function dropBig(t) { return circle(320, 590, 290, "#e4dbf7", false, 8) + '<circle cx="320" cy="590" r="270" fill="' + VPL + '" opacity=".35"/>' + P_("M110 500 C130 430 180 380 240 356", "#fff", 18, ' opacity=".9"'); }
shot(10, still_(0.98), function (u, d, t) {
  var S = bgK("#cabfe6", "#d9d0ef"), i; for (i = 0; i < 14; i++) S += circle(hash(i) * 700 - 30, wrap(hash(i + 20) * 1000 - t * 40, 200, 1060), 10 + 16 * hash(i + 3), "#e4dbf7", false, 3.4);
  S += dropBig(t); for (i = 0; i < 6; i++) S += op(0.5, circle(320 + 220 * Math.cos(i * 1.05 + t * 0.3), 590 + 220 * Math.sin(i * 1.05 + t * 0.3), 9, VP, false, 2.6));
  [["pg", "بروبيلين جليكول", "بروبيلين", 320, 410, "#3d4a5c"], ["vg", "جلسرين نباتي", "وجلسرين", 320, 600, "#56702a"], ["fl", "مواد نكهة", "مواد", 320, 790, "#c2334a"]].forEach(function (q, j) { var z = nk(u, 10, q[2]); S += pbub(q[3], q[4] - 42 + 5 * Math.sin(t * 2 + j), z, vmol(0, 0, 0.72, q[0], t)) + tag(q[1], q[3], q[4] + 46, z, q[5], 36); });
  return S;
});
// 11: معادن من السلك
shot(11, camMove([320, 520, 1], [320, 500, 1.08]), function (u, d, t) {
  var k = ease((u - cue(11, "آثار") + 0.2) / 0.5), i, S = bgK("#d9d2ec", "#ece7f7") + R(190, -200, 260, 880, "#f8f5ec", 6) + R(-100, 640, 840, 260, LIQ, 6);
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.4 + i / 12, 0, 1); S += puff(320 + 60 * Math.sin(i * 2 + t), lerp(680, 120, p), 34 + 30 * p, 0.6 * clamp(Math.min(p, 1 - p) * 7), VPL); }
  S += GB(320, 730, 2.1, coilV(t, 1, 84));
  for (i = 0; i < 9; i++) { p = wrap(t * 0.3 + i / 9, 0, 1); S += op(k * clamp(Math.min(p, 1 - p) * 8), vmol(320 + 90 * Math.sin(i * 2.4 + t * 0.6), lerp(680, 200, p), 0.78, i % 2 ? "ni" : "cr", t + i)); }
  S += pbub(100, 420, nk(u, 11, "معادن"), vmol(0, 0, 1.1, "ni", t)) + tag("نيكل", 100, 520, nk(u, 11, "معادن"), "#7d6a1e", 40) + pbub(545, 420, nk(u, 11, "طالعة"), vmol(0, 0, 1.1, "cr", t)) + tag("كروم", 545, 520, nk(u, 11, "طالعة"), "#4f6473", 40);
  return S + tag("السلك", 320, 925, nk(u, 11, "السلك"), "#c4532c", 50);
});
// 12: بيعملوا إيه في الرئة
shot(12, still_(1), function (u, d, t) {
  var k = ease(u / 1.8), S = bgK("#f3d3cf", "#f9e6e0"), i; S += lungs2(320, 600, 1.2, t, { k: k, c: "#6f665e", dk: 0.9 }, { k: k, c: VP, dk: 0.1 });
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.7 + i / 6, 0, 1); S += puff(308, lerp(190, 500, p), 13, 0.8 * (1 - p), "#77706a") + puff(334, lerp(190, 500, p), 13, 0.8 * (1 - p), VP); }
  return S + badge("٣", 320, 235, (u - 0.05) / 0.35) + qMark(320, 915, nk(u, 12, "إيه"), t, 1.1);
});
// 13: الشعيرات تقع، بلغم والتهاب
shot(13, function (u, d) { var k = ease(u / d); return [320, lerp(660, 570, k), lerp(1.14, 1, k)]; }, function (u, d, t) {
  var a = cue(13, "بتبوظ"), b = cue(13, "فالبلغم"), D = ease((u - a) / 1.3), M = ease((u - b) / 1.2), r = ease((u - cue(13, "والشعب")) / 0.7), S = bgK("#f3d3cf", "#f9e6e0"), i;
  S += smk(320, 560, 330, t, 0.5 + 0.5 * D, "#8f8880", 12) + airSec(790, t, { dead: D, mu: M, red: r });
  for (i = 0; i < 12; i++) { var x = wrap(hash(i) * 740 + t * (1 - D) * 120, -40, 690), y = lerp(560 + 90 * hash(i + 4), 690 + 50 * hash(i + 4), D); S += mol(x, y, 0.62, ["tar", "nic", "car"][i % 3], t + i); }
  S += tag("الشعيرات", 320, 420, nk(u, 13, "الشعيرات") * (u < b ? 1 : 0), "#2f6b8a", 54) + tag("بلغم متراكم", 320, 330, nk(u, 13, "يتراكم"), "#6b7420", 54) + tag("التهاب", 320, 960, nk(u, 13, "تلتهب."), "#d8392e", 56);
  return S;
});
// 14: جدران الحويصلات بتتكسر
shot(14, still_(1), function (u, d, t) {
  var k = ease((u - cue(14, "بتكسر")) / 1.3), S = bgK("#f0d4c8", "#f8e8de") + alvS(320, 590, 1.12, t, k) + op(0.9 * k, smk(320, 380, 200, t, 0.8, "#8f8880")), i;
  if (k > 0 && k < 1) for (i = 0; i < 7; i++) S += ouch(200 + 240 * hash(i), 450 + 260 * hash(i + 5), 46, t, 0.8);
  return S + tag("جدران الحويصلات", 320, 925, nk(u, 14, "جدران") * (u < cue(14, "وده") ? 1 : 0), "#a8352a", 46) + tag("انتفاخ الرئة", 320, 930, nk(u, 14, "انتفاخ"), "#d8392e", 62);
});
// 15: رذاذ الفيب لعمق الرئة
shot(15, function (u, d) { var c = cue(15, "وممكن") - 0.15; return u < c ? [320, lerp(500, 550, ease(u / c)), lerp(1, 1.04, ease(u / c))] : [320, lerp(590, 560, (u - c) / 2.4), lerp(1.06, 1, (u - c) / 2.4)]; }, function (u, d, t) {
  var c = cue(15, "وممكن") - 0.15, S, i, k = ease(u / 2);
  if (u < c) { S = bgK("#dcd3ee", "#ece7f7") + lungs2(320, 600, 1.2, t, { k: k, c: VP, dk: 0.1, base: "#f4b9ae" }, { k: k, c: VP, dk: 0.1, base: "#f4b9ae" }); [[-1, 130], [1, 130], [-1, 245], [1, 245], [-1, -60], [1, -60]].forEach(function (q, j) { for (i = 0; i < 4; i++) { var p = wrap(t * 0.45 + i / 4 + j * 0.07, 0, 1), P = pathPt([[320, 190], [320, 500], [320 + q[0] * 108, 634], [320 + q[0] * 178, 634 + q[1] * 0.85]], p); S += op(clamp(Math.min(p, 1 - p) * 8), circle(P[0], P[1], 11, "#efe8ff", false, 3.6)); } }); return S + tag("عمق الرئة", 320, 930, nk(u, 15, "لعمق"), VPD, 52); }
  var r = ease((u - cue(15, "يهيّج")) / 0.8); S = bgK("#e6dcef", "#f2ebf7") + mist(200, 560, 300, t, 0.9) + mist(460, 560, 300, t, 0.9) + airSec(790, t, { dead: 0.25 * r, red: r * 0.85, mu: 0.12 * r });
  for (i = 0; i < 18; i++) { var p2 = wrap(t * 0.5 + i / 18, 0, 1); S += op(1 - p2 * 0.6, circle(660 * hash(i), lerp(260, 740, p2), 8 + 9 * hash(i + 3), "#e4dbf7", false, 3.4)); }
  return S + tag("تهيّج والتهاب", 320, 330, nk(u, 15, "يهيّج"), "#d8392e", 54);
});
// 16: دراسات، ولسه بيتدرس
shot(16, still_(1), function (u, d, t) {
  var c = cue(16, "بس") - 0.1, S = bgK("#dfe6df", "#eef3ea"), i;
  if (u < c) { var a = nk(u, 16, "دراسات"), b1 = nk(u, 16, "بالتهاب"), b2 = nk(u, 16, "وانتفاخ");
    S += vapeU(320, 260, 0.62, t); S += (b1 > 0 ? P_("M300 560 L180 660", VPD, 9, ' stroke-dasharray="4 20"') : "") + (b2 > 0 ? P_("M340 560 L460 660", VPD, 9, ' stroke-dasharray="4 20"') : "");
    S += pbub(170, 770, a, paperK(0, 0, 1.06, t, -5)) + pbub(470, 770, a, paperK(0, 0, 1.06, t, 5)) + tag("التهاب الشعب", 180, 950, b1, "#a8352a", 31) + tag("انتفاخ الرئة", 464, 950, b2, "#a8352a", 31);
    var gx = 320 + 150 * Math.sin(t * 1.6), gy = 760 + 30 * Math.cos(t * 2); return S + GB(gx, gy, 0.8, P_("M58 62 L118 130", INK, 34) + P_("M58 62 L118 130", "#b9803f", 22) + circle(0, 0, 84, "#cfe8f2", false, 9).replace('fill="#cfe8f2"', 'fill="#cfe8f2" fill-opacity=".45"') + P_("M-46 -26 q12 -26 40 -32", "#fff", 8)); }
  var v = u - c, k = ease(v / 0.9), q = ease((v - 0.5) / 0.6); S += card(30, 300, 580, 470, "#fdf9ee") + T("بقالهم معانا قد إيه؟", 320, 366, 38, INK, 900);
  S += R(580 - 520 * k, 440, 520 * k + 1, 56, "#c4532c", 5, 10) + T("السجاير: أكتر من ١٠٠ سنة", 320, 480, 32, "#fff", 800);
  S += q > 0 ? R(60, 600, 130 * q, 56, VP, 5, 10) + P_("M200 628 H" + f(200 + 300 * q), VPD, 8, ' stroke-dasharray="2 20"') + T("الفيب: من ٢٠٠٣", 340, 585, 32, VPD, 900) + qMark(545, 640, (v - 0.9) / 0.3, t, 0.6) : "";
  S += P_("M60 715 H580 M60 700 v30 M580 700 v30", INK, 5); return S + tag("لسه بيتدرس", 320, 880, nk(u, 16, "لسه"), VPD, 60);
});
// 17: الإدمان
shot(17, still_(1), function (u, d, t) {
  var S = bgK("#d8d3c6", "#e9e5da"), k = nk(u, 17, "الإدمان."); S += zF(320, 640, 0.94, t, { mood: "worry", look: [9 * Math.sin(t * 2), 6] });
  S += cigZ(78, 860, 0.72, t, -4) + smk(58, 520, 170, t, 0.9) + vapeU(560, 520, 0.72, t, 4) + mist(560, 510, 170, t, 0.9);
  S += k > 0 ? op(k, chainV([[110, 760], [200, 800], [320, 780], [440, 800], [530, 760]], t)) + GB(320, 790, pop(k), P_("M-30 -20 V-56 C-30 -96 30 -96 30 -56 V-20", INK, 26) + P_("M-30 -20 V-56 C-30 -96 30 -96 30 -56 V-20", "#aeb7bd", 15) + R(-54, -26, 108, 92, "#d99a2b", 5.4, 10) + circle(0, 12, 12, INK, false, 0) + P_("M0 14 V38", INK, 10)) : "";
  return S + badge("٤", 320, 200, (u - 0.05) / 0.35) + tag("الإدمان", 320, 965, k, "#c4532c", 60);
});
// 18: النيكوتين من الاتنين للمخ
shot(18, still_(1), function (u, d, t) {
  var a = clamp((u - cue(18, "السيجارة")) / 0.5), b = clamp((u - cue(18, "ومعظم")) / 0.5), S = bgK("#f0dfc0", "#f9eed6"), i, q = 0.3 + 0.35 * a + 0.35 * b;
  S += '<circle cx="320" cy="430" r="300" fill="url(#glowO)" opacity="' + f(q * (0.75 + 0.25 * Math.sin(t * 7))) + '"/>' + brainK(330, 440, 1.05, t, { face: 1 });
  [[a, 130, 1], [b, 510, -1]].forEach(function (p) { for (i = 0; i < 6; i++) { var w = wrap(t * 0.55 + i / 6, 0, 1), P = pathPt([[p[1], 660], [p[1] + p[2] * 30, 560], [320 - p[2] * 90, 470]], w); S += op(p[0] * clamp(Math.min(w, 1 - w) * 8), mol(P[0], P[1], 0.85, "nic", t + i)); } });
  S += cigZ(130, 890, 0.5, t) + smk(130, 660, 90, t, 0.7, null, 5) + vapeU(510, 655, 0.5, t);
  S += tag("نيكوتين", 145, 955, nk(u, 18, "نيكوتين،"), "#9a6510", 42) + tag("نيكوتين", 495, 955, nk(u, 18, "نيكوتين."), "#9a6510", 42);
  return S + pbub(320, 800, nk(u, 18, "زي"), circle(5, 6, 62, INK, false, 0) + circle(0, 0, 62, "#fdf9ee", false, 5) + P_("M-28 -14 H28 M-28 14 H28", "#c4532c", 15));
});
// 19-20: الميزان
function balSc(t, a, k) { var l = cigZ(0, 186, 0.42, t) + smk(0, -14, 70, t, 0.8, null, 5), r = vapeV(0, -12, 0.42, t, 180), i; for (i = 0; i < 8; i++) { var z = pop((k * 8 - i) / 1.2); l += z ? mol((i % 4 - 1.5) * 46, 172 - Math.floor(i / 4) * 44, 0.62 * z, KN[i % 8 === 2 ? 3 : i], t + i) : ""; if (i < 3) r += z ? vmol((i - 1) * 56, 166, 0.46 * z, ["pg", "fl", "ni"][i], t) : ""; } return bgK("#e8dcc0", "#f5edd9") + desk(925) + balV(320, 395, 0.98, a, l, r); }
shot(19, still_(1), function (u, d, t) { return balSc(t, 5 * Math.sin(t * 4), 0) + qMark(320, 290, nk(u, 19, "أخطر؟"), t, 1); });
shot(20, still_(1), function (u, d, t) { var k = ease((u - 0.3) / 1); return balSc(t, 15 * k + Math.sin(t * 3), ease((u - cue(20, "دخانها")) / 1.1)) + tag("أخطر", 130, 300, nk(u, 20, "أخطر،"), "#d8392e", 54) + tag("مواد سامة أكتر", 320, 970, nk(u, 20, "سامة"), INK, 48); });
// 21: أقل ضرر مش معناها آمن
shot(21, still_(1), function (u, d, t) {
  var S = bgK("#d9d2ec", "#ece7f7") + mist(320, 380, 190, t, 1, 10) + vapeU(320, 380, 1.15, t, 2 * Math.sin(t * 2)), k = nk(u, 21, "آمن.");
  S += tag("أقل ضرر", 320, 300, nk(u, 21, "أقل"), OLIVE, 54);
  return S + GB(320, 650, 1, '<g transform="rotate(-9)">' + tag("آمن", 0, 0, nk(u, 21, "مش"), OLIVE, 110) + '</g>') + noX(320, 650, 150, (u - cue(21, "آمن.") + 0.05) / 0.3) + (k > 1 ? sparkle(320, 650, t, 1, 6, 240) : "");
});
// 22: رئة سليمة بيدخلها ضرر جديد
shot(22, still_(0.98), function (u, d, t) {
  var b = cue(22, "ده"), k = ease((u - b) / 1.7), v = ease((u - cue(22, "فالفيب") + 0.2) / 0.5), S = bgK("#d5e6dc", "#eaf4ec"), i, X = "M-176 74 Q-176 54 -156 54 H156 Q176 54 176 74 V440 Q176 464 156 464 H-156 Q-176 464 -176 440 Z";
  S += zF(290, 560, 0.98, t, { mood: u > b ? "worry" : "smile", look: [v * 9, 3] }) + GB(290, 560, 0.98, shape(X, "#1f3446", false, 6) + clipD(X, lungs2(0, 220, 0.7, t, { k: k, c: VP, dk: 0.1, base: "#f4a598" }, { k: k, c: VP, dk: 0.1, base: "#f4a598" })));
  S += vapeU(lerp(800, 540, v), 560, 0.72, t, 8); if (k > 0) for (i = 0; i < 8; i++) { var p = wrap(t * 0.5 + i / 8, 0, 1), q = pathPt([[540, 555], [470, 440], [300, 486]], p); S += puff(q[0], q[1], 18, 0.85 * clamp(Math.min(p, 1 - p) * 8), VP); }
  return S + tag("مش بيدخن", 190, 985, nk(u, 22, "مش") * (u < cue(22, "فالفيب") ? 1 : 0), OLIVE, 46) + tag("مش بديل", 320, 985, nk(u, 22, "بديل،") * (u < b ? 1 : 0), "#c4532c", 54) + tag("ضرر جديد", 320, 985, nk(u, 22, "ضرر"), "#d8392e", 58);
});
// 23: الهوا النضيف
shot(23, camMove([320, 560, 1.08], [320, 530, 1]), function (u, d, t) {
  var S = plainW("#bfe0ea") + sunS(540, 300, 52, t) + [[90, 270, 1], [330, 245, 0.7]].map(function (c) { return GB(c[0] + 14 * Math.sin(t * 0.6 + c[1]), c[1], c[2], puff(0, 0, 50, 1, "#fff")); }).join("") + shape("M-200 800 C0 690 200 760 340 730 C500 690 660 740 900 700 V1400 H-200 Z", "#9cc07a", true, 5), i;
  S += [[50, 790, 1], [600, 760, 0.9]].map(function (p, j) { return GB(p[0], p[1], p[2], R(-14, -90, 28, 120, "#8a5a34", 5) + circle(-34, -130, 52, "#6b9a4a", true, 5) + circle(36, -134, 54, "#7aa854", true, 5) + circle(0, -184, 58, "#86b55e", true, 5), 2 * Math.sin(t * 1.4 + j)); }).join("");
  var br = 1 + 0.05 * Math.sin(t * 2); S += GB(320, 640, 1.3 * br, lungs2(0, 0, 1, t, { base: "#f79f92" }, { base: "#f79f92" }));
  for (i = 0; i < 5; i++) { var p = wrap(t * 0.4 + i / 5, 0, 1); S += op(Math.sin(p * 3.14), GB(320, lerp(160, 470, p), 0.3, arrK(0, 0, 1, 1, "#4fa3dc"))) + op(Math.sin(p * 3.14) * 0.9, mol(70 + 125 * i, lerp(420, 230, p), 0.6, "o2", t + i)); }
  return S + tag("هوا نضيف", 320, 985, nk(u, 23, "الهوا"), "#2f7f4a", 62);
});
// 24: المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(24, "لايك") - 0.15, tap = cue(24, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
