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
// ══ رسومات فيديو «متراميش الطفل في الهوا»: طفل شفاف بمفاصل، وأب جديد، ومروحة سقف ══
var ONE = "#f0c04f", ONED = "#c9962c", TEE = "#3f8f8a", TEED = "#2f6f6b", CHINO = "#c9b185", CHINOD = "#a68f64", HAIRP = "#4a3020", RED = "#d8362a", GRN = "#4f9a4a", BONEX = "#fdf6e4", XS = "#f4c3ab", XSE = "#c9705a";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gG"><stop offset="0" stop-color="#38b54a" stop-opacity=".9"/><stop offset=".5" stop-color="#4fc45a" stop-opacity=".45"/><stop offset="1" stop-color="#4fc45a" stop-opacity="0"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function bpath(P, col, w) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.6) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
// أوضاع الطفل: زوايا (0 يمين، 90 تحت). n ميل الرقبة، h ميل الراس (+ لقدام)
var BP = {
  UP:   { n: 0, h: 0, ua1: 70, fa1: 30, ua2: 100, fa2: 50, th1: 72, sh1: 96, th2: 88, sh2: 104 },
  FLY:  { n: -16, h: -26, ua1: -38, fa1: -70, ua2: -140, fa2: -100, th1: 60, sh1: 100, th2: 98, sh2: 120 },
  JERK: { n: 30, h: 34, ua1: 24, fa1: 10, ua2: 40, fa2: 14, th1: 48, sh1: 76, th2: 66, sh2: 92 },
  BACK: { n: -28, h: -30, ua1: 20, fa1: -20, ua2: 60, fa2: 20, th1: 60, sh1: 84, th2: 80, sh2: 100 },
  HAPPY:{ n: 5, h: 4, ua1: 10, fa1: -24, ua2: 40, fa2: 0, th1: 58, sh1: 100, th2: 84, sh2: 112 },
  SIT:  { n: 0, h: 0, ua1: 40, fa1: -10, ua2: 60, fa2: 10, th1: 4, sh1: 20, th2: 12, sh2: 26 }
};
var HEADB = "M-20 6 C-58 0 -84 -36 -80 -78 C-76 -130 -22 -154 22 -148 C62 -142 84 -110 80 -74 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
var BRB = "M-60 -42 C-80 -92 -36 -138 18 -134 C60 -130 74 -98 66 -76 C58 -58 32 -60 14 -48 C-6 -34 -42 -24 -60 -42 Z";
function brainB(o, t) {
  var g = '<path d="' + BRB + '" fill="' + BRAIN + '" stroke="' + INK + '" stroke-width="2"/>';
  ["M-58 -70 C-44 -78 -50 -94 -36 -100", "M-34 -52 C-22 -66 -34 -80 -16 -86", "M-30 -118 C-14 -128 -4 -112 8 -122", "M-8 -100 C6 -108 14 -92 28 -100", "M-10 -62 C2 -74 10 -66 18 -76", "M34 -118 C46 -112 44 -100 58 -98", "M30 -80 C40 -88 48 -76 60 -82", "M-52 -48 C-44 -56 -36 -48 -28 -56"].forEach(function (d) { g += '<path d="' + d + '" stroke="#b9726a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fbe1da" stroke-width="1.2" fill="none" stroke-linecap="round" transform="translate(-1.5 -2)"/>'; });
  return g + E(-34, -30, 24, 14, "#dd9d92", 1.8) + '<path d="M-54 -32 q20 -8 40 0 M-52 -26 q18 -7 38 0" stroke="#a9665e" stroke-width="1.4" fill="none"/>';
}
// راس الطفل، الصفر عند مفصل الرقبة. o: xray، mood (smile/calm/worry/sleep/cry/sick)، bx,by إزاحة المخ، csf
function headB(t, o) {
  var x = o.xray || 0, m = o.mood || "calm", g = "", sk = x ? XS : SKINB;
  g += '<path d="' + HEADB + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + HEADB + '" fill="url(#hatch)" opacity=".28"/>';
  if (x) {
    g += '<path d="M-24 0 C-58 -6 -78 -38 -74 -78 C-70 -124 -20 -148 22 -142 C58 -136 78 -106 74 -74 C74 -62 66 -56 62 -52 L40 -44 L8 -30 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>';
    g += '<path d="' + BRB + '" fill="#a9cfe6" stroke="#6fa3c4" stroke-width="' + (o.csf || 5) + '"/>' + G(o.bx || 0, o.by || 0, o.bs || 0.96, G(0, -4, 1, brainB(o, t)));
    g += '<path d="M10 2 C30 0 52 -2 62 -10" stroke="' + BONEX + '" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>';
  } else g += '<path d="M-78 -92 C-70 -134 -22 -154 22 -148 C48 -144 66 -130 74 -112 C52 -128 30 -122 14 -110 C-8 -120 -20 -100 -34 -104 C-36 -84 -52 -84 -56 -66 C-66 -62 -74 -72 -78 -92 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2"/><path d="M8 -146 C0 -168 22 -174 26 -160 C28 -152 18 -150 18 -156" stroke="' + HAIRP + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // ودن
  g += '<path d="M-14 -44 C-22 -62 4 -70 8 -50 C10 -38 0 -26 -8 -28 C-12 -30 -10 -38 -14 -44 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2"/><path d="M-6 -50 q8 -2 6 10" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
  // عين وحاجب
  if (m === "smile" || m === "sleep") g += '<path d="M44 -50 q9 ' + (m === "smile" ? -11 : 8) + ' 19 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else g += E(55, -51, 9, m === "worry" ? 11 : 9.5, "#fff", 1.8) + circle(58, -50, 5.4, "#4a3020", false, 0) + circle(60, -52, 1.8, "#fff", false, 0);
  g += m === "worry" || m === "cry" || m === "sick" ? '<path d="M42 -68 q10 -10 22 -10" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' : '<path d="M42 -72 q12 -8 24 -2" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += '<ellipse cx="44" cy="-28" rx="12" ry="8" fill="#ee8f7a" opacity=".5"/>';
  if (m === "smile") g += '<path d="M54 -27 C62 -22 72 -24 79 -27 C80 -14 72 -7 64 -9 C58 -11 54 -18 54 -27 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M61 -13 q7 -5 13 0" stroke="#e98a86" stroke-width="4" fill="none"/>';
  else if (m === "worry") g += E(72, -21, 6, 7, "#8a3a34", 1.8); else if (m === "sick") g += '<path d="M62 -18 q8 -8 17 -5" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  else g += '<path d="M64 -23 q8 3 15 -1" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  return g;
}
// الطفل كامل، الصفر عند الحوض، وشه يمين (flip = شمال). o.neck: "R" / "G" توهج الرقبة وk قوته
function bb(x, y, s, P, t, o) {
  o = o || {}; var X = o.xray || 0, g = "", sk = X ? XS : SKINB, c1 = X ? XS : ONE, S = [2, -98], H = [2, 10], BA = 118;
  var arm = function (a, b, far) { var e = add(S, a, 42), w = add(e, b, 36), r = limb2(S, e, w, 26, 22, 17, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? "#e3b08f" : sk, 2) + '<path d="M13 -4 h7 M13 1 h8" stroke="' + INK + '" stroke-width="1.4"/>', b); };
  var leg = function (a, b, far) { var kn = add(H, a, 48), an = add(kn, b, 44), r = limb2(H, kn, an, 38, 30, 20, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([H, kn], BONEX, 7) + bpath([kn, an], BONEX, 5.4); return r + G(an[0], an[1], 1, '<path d="M-9 -8 C4 -12 22 -8 28 0 C30 8 20 12 -4 11 C-12 8 -12 -2 -9 -8 Z" fill="' + (far ? "#e3b08f" : sk) + '" stroke="' + INK + '" stroke-width="2"/>', b - 90 + 8); };
  var J = add([0, -BA], -90 + P.n, 32), hr = P.n + P.h, nk = [[-2, -BA + 20], [0, -BA + 4], lp([0, -BA], add([0, -BA], -90 + P.n * 0.6, 18), 1), J];
  g += arm(P.ua2, P.fa2, 1) + leg(P.th2, P.sh2, 1);
  // الرقبة
  var hb = add(J, hr - 90, -4); g += '<path d="M' + f(-22) + ' ' + f(-BA + 14) + ' Q-14 ' + f(-BA - 4) + ' ' + f(hb[0] - 17) + ' ' + f(hb[1]) + ' L' + f(hb[0] + 17) + ' ' + f(hb[1]) + ' Q14 ' + f(-BA - 4) + ' 20 ' + f(-BA + 14) + ' Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var TB = "M-20 -120 C-40 -114 -46 -86 -42 -52 C-40 -22 -46 8 -34 26 L34 26 C50 6 54 -28 48 -56 C44 -90 36 -114 18 -122 Z";
  g += '<path d="' + TB + '" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  if (X) {
    for (var i = 0; i < 7; i++) { var yy = -104 + i * 11; g += '<path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + XSE + '" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + BONEX + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
    for (i = 0; i < 9; i++) g += R(-28 - 3 * Math.sin(i / 3), -106 + i * 13, 14, 10, BONEX, 1.5, 3);
    g += E(-6, 12, 24, 14, BONEX, 1.8) + '<path d="M-38 2 C-14 14 20 14 46 0 L38 30 C14 42 -16 42 -36 30 Z" fill="#f8f5ea" stroke="' + INK + '" stroke-width="2.2"/><path d="M-36 8 l14 4 M44 8 l-14 4" stroke="' + BLUE + '" stroke-width="3"/>';
  } else { g += '<path d="M-16 -118 Q2 -104 16 -119" stroke="#fff" stroke-width="5" fill="none"/>' + star(14, -58, 15, "#fff6dc", 0); }
  g += leg(P.th1, P.sh1, 0);
  if (o.neck) g += glowC(nk[2][0], nk[2][1] - 8, 62 + 5 * Math.sin(t * 7), "g" + o.neck, o.k == null ? 1 : o.k);
  // الراس، وبعدها فقرات الرقبة فوقها عشان تبان
  g += G(J[0], J[1], 1, headB(t, o), hr);
  if (X) { for (i = 0; i <= 5; i++) { var p = along(nk, i / 5), q = along(nk, Math.min(1, i / 5 + 0.05)), r = along(nk, Math.max(0, i / 5 - 0.05)), an = Math.atan2(q[1] - r[1], q[0] - r[0]) * 57.3 + 90; g += G(p[0] - 8, p[1], 1, R(-9, -4.4, 18, 8.8, o.neck === "R" ? mix(BONEX, "#ff7a66", 0.55 * (o.k == null ? 1 : o.k)) : o.neck === "G" ? "#d9f3cf" : BONEX, 1.5, 3) + '<path d="M-9 0 l-7 3" stroke="' + INK + '" stroke-width="2.4"/>', an); } }
  g += arm(P.ua1, P.fa1, 0);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f3(s * (o.flip ? -1 : 1)) + ' ' + f3(s) + ')">' + g + '</g>';
}
function f3(n) { return (+n).toFixed(3); }
// ══ الأب: شعر بني وفرق على جنب، دقن قصيرة، تيشيرت بترولي وبنطلون بيج. الصفر عند الحوض، وشه يمين ══
function ik(a, b, l1, l2, bend) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5), A = Math.atan2(dy, dx), c = Math.acos(clampR((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))); var e = A + bend * c, E_ = [a[0] + Math.cos(e) * l1, a[1] + Math.sin(e) * l1], W = [a[0] + Math.cos(A) * d, a[1] + Math.sin(A) * d]; return [E_, W, Math.atan2(W[1] - E_[1], W[0] - E_[0]) * 57.3]; }
function clampR(x) { return Math.max(-1, Math.min(1, x)); }
function headD(t, m) {
  var g = '<path d="M-24 14 C-28 -10 -52 -26 -50 -62 C-48 -100 -16 -116 14 -112 C40 -108 52 -88 50 -66 L51 -58 C56 -50 63 -43 60 -38 C58 -34 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 48 -12 C50 0 42 9 27 9 C15 9 8 4 4 4 L6 16 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M-8 -40 C-4 -26 6 -24 16 -30 C28 -34 40 -36 52 -34 L51 -24 L49 -12 C51 1 42 10 27 10 C12 9 -4 -6 -8 -40 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-42 -20 C-58 -40 -62 -96 -26 -116 C6 -134 50 -124 54 -84 C38 -94 24 -94 12 -88 C8 -76 2 -72 -2 -58 L-8 -42 L-20 -40 C-26 -30 -34 -22 -42 -20 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-30 -104 C-6 -120 22 -118 40 -104 M-44 -78 C-36 -96 -20 -102 -4 -100" stroke="#6d4a34" stroke-width="2.4" fill="none"/>';
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (m === "smile" || m === "laugh") g += '<path d="M27 -61 q8 -8 16 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; else g += E(36, -61, 7.5, m === "shock" ? 9 : 6, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += '<path d="M24 ' + (m === "shock" ? -80 : -75) + ' q11 -7 24 -1" stroke="' + HAIRP + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>';
  g += m === "shock" ? E(43, -16, 6, 9, "#7a2f2a", 1.8) : m === "funny" ? '<path d="M34 -24 C40 -20 48 -21 53 -24 L51 -14 C44 -10 36 -14 34 -24 Z" fill="#7a2f2a" stroke="' + INK + '" stroke-width="1.8"/><path d="M44 -16 C54 -18 68 -14 66 -5 C62 3 46 -2 42 -12 Z" fill="#e8737a" stroke="' + INK + '" stroke-width="1.8"/>' : m === "calm" ? '<path d="M38 -22 h13" stroke="#e9b8a8" stroke-width="3.6" stroke-linecap="round"/>' : '<path d="M31 -26 C38 -21 46 -22 53 -25 C53 -14 47 -9 41 -11 C35 -13 31 -19 31 -26 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
  return g;
}
function handD(w, a, skin, k) { return G(w[0], w[1], k || 1, '<path d="M-10 -12 C4 -16 20 -14 30 -9 C42 -7 46 -1 42 3 C46 7 40 13 30 12 C16 16 -2 15 -10 11 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M4 -13 C8 -27 22 -29 22 -18 C20 -12 16 -10 13 -9" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M26 -3 h16 M26 4 h15" stroke="' + INK + '" stroke-width="1.5"/>', a); }
// بيرجع {back, front}: back = الدراع البعيد والجسم، front = الدراع القريب (قدام الطفل). h1/h2 مكان الإيدين في العالم
function dad(x, y, s, t, o) {
  o = o || {}; var S = [4, -164], loc = function (p) { return [(p[0] - x) / s, (p[1] - y) / s]; }, wr = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f3(s) + ')">';
  var B = ik(S, loc(o.h2), 90, 88, 1), F = ik(S, loc(o.h1), 90, 88, 1), g = "", fr = "";
  g += limb2(S, B[0], B[1], 34, 25, 19, "#dba683") + '<path d="' + taperPath(S, lp(S, B[0], 0.72), 42, 36) + '" fill="' + TEED + '" stroke="' + INK + '" stroke-width="2.4"/>' + handD(B[1], o.a2 == null ? B[2] : o.a2, "#dba683");
  var L = o.legs || [[[26, 116], [10, 232]], [[-14, 118], [-34, 230]]], sho = function (p, c, r) { return G(p[0], p[1], 1, '<path d="M-20 -10 C-4 -16 12 -14 24 -4 C40 0 50 6 50 16 L-22 16 C-26 6 -24 -4 -20 -10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 14 H50" stroke="#fff" stroke-width="4"/>', r || 0); };
  g += limb2([0, 4], L[1][0], L[1][1], 58, 44, 30, CHINOD) + sho(L[1][1], DOCF ? "#7a4a32" : "#d5d0c2", L[1][2]) + limb2([2, 4], L[0][0], L[0][1], 60, 46, 32, CHINO) + sho(L[0][1], DOCF ? "#94593b" : "#f6f2e6", L[0][2]);
  g += '<path d="M-18 -178 L-20 -200 L20 -202 L24 -174 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var tb = "M-32 18 C-42 -30 -50 -90 -44 -140 C-40 -170 -26 -184 -6 -186 C14 -186 34 -176 40 -150 C48 -110 42 -50 36 18 Z";
  g += '<path d="' + tb + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.8"/><path d="' + tb + '" fill="url(#hatch)" opacity=".4"/><path d="M-20 -182 C-6 -170 14 -170 26 -178" stroke="' + TEED + '" stroke-width="5" fill="none"/>';
  g += (DOCF ? "" : shirtD()) + G(4, -200, 1, (DOCF ? headD : headM)(t, o.mood || "smile"), o.tilt || 0);
  fr += limb2(S, F[0], F[1], 36, 27, 20, SKINB) + '<path d="' + taperPath(add(S, 180, 0), lp(S, F[0], 0.74), 46, 39) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="22" fill="' + TEE + '"/>' + handD(F[1], o.a1 == null ? F[2] : o.a1, SKINB);
  return { back: wr + g + "</g>", front: wr + fr + "</g>" };
}
// الأب والطفل مع بعض. o.lift: ارتفاع الطفل عن إيده، o.P وضع الطفل، o.hx/hy مكان الصدر وهو في إيده
var FYT = 935, DX = 205, DY = 688;
function duo(t, o) {
  var sc = o.bs || 0.62, cx = o.hx || 352, cy = (o.hy || 432) - (o.lift || 0), hy = o.miss != null ? (o.hy || 432) + o.miss : (o.hy || 432) - Math.min(o.lift || 0, 14), hh = [cx - 34 - (o.open || 0), hy + 10];
  var D = dad(DX, DY, 1, t, { mood: o.mood, tilt: o.tilt == null ? -14 : o.tilt, h1: hh, h2: [hh[0] + 8, hh[1] - 12], a1: o.a1, a2: o.a2 });
  var B = bb(cx, cy + 62 * sc, sc, o.P || BP.HAPPY, t, Object.assign({ flip: 1, mood: "smile" }, o.b || {}));
  return D.back + B + D.front;
}
function tossY(t, T0, h) { var p = wrap(t / T0, 0, 1); return p < 0.62 ? h * 4 * (p / 0.62) * (1 - p / 0.62) : -16 * Math.sin((p - 0.62) / 0.38 * Math.PI); }
// ══ الصالة ومروحة السقف ══
function fan(x, y, s, t, k) {
  var g = R(-7, -150, 14, 130, "#8d8778", 2.4) + E(0, -150, 34, 12, "#b9b2a4", 2.4), a0 = t * 9;
  if (k !== 0) g += '<ellipse cx="0" cy="8" rx="236" ry="34" fill="#a8794a" opacity=".16"/><ellipse cx="0" cy="8" rx="236" ry="34" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 400) + '" opacity=".5"/>';
  for (var i = 0; i < 4; i++) { var a = a0 + i * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a), px = -sn * 26, py = c * 5; g += '<path d="M' + f(c * 30 + px * 0.5) + ' ' + f(sn * 5 + 8 + py * 0.5) + ' L' + f(c * 230 + px) + ' ' + f(sn * 32 + 8 + py) + ' L' + f(c * 230 - px) + ' ' + f(sn * 32 + 8 - py + 6) + ' L' + f(c * 30 - px * 0.5) + ' ' + f(sn * 5 + 14 - py * 0.5) + ' Z" fill="' + WOOD3 + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
  return G(x, y, s, g + shape("M-36 -24 H36 L42 10 C30 26 -30 26 -42 10 Z", "#d9d2c0", true, 2.6) + '<circle cy="28" r="17" fill="#fff3c4" stroke="' + INK + '" stroke-width="2.2"/>');
}
function lounge(t, o) {
  o = o || {}; var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>';
  for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, -720, 2040, 420, "#f8f2e4", 0) + line(-700, -300, 1340, -300, INK, 3) + R(-700, FYT - 24, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6);
  for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(452, 250, 150, 190, "#f8f2e4", 3, 4) + R(464, 262, 126, 166, "#bcd6e2", 2) + line(527, 262, 527, 428, INK, 2.4) + line(464, 345, 590, 345, INK, 2.4) + shape("M440 236 H470 C474 320 462 400 446 452 H436 Z M614 236 H584 C580 320 592 400 608 452 H618 Z", "#d98f76", true, 2.4);
  s += R(20, 270, 96, 120, "#a8794a", 2.6) + R(30, 280, 76, 100, "#f8f2e4", 1.6) + heart(68, 332, 0.9, "#d98f76");
  if (!o.nosofa) s += R(430, 690, 330, 150, "#9bb0a4", 3, 26) + R(450, 770, 330, 120, "#87a094", 3, 18) + R(420, 740, 60, 160, "#9bb0a4", 3, 20) + '<rect x="430" y="690" width="330" height="200" fill="url(#hatch)" opacity=".6"/>' + pillow(560, 750, 90, 74, 14, "#e2b23c") + R(440, 896, 20, 40, WOOD3, 2.4) + R(620, 896, 20, 40, WOOD3, 2.4);
  s += E(250, FYT + 60, 330, 44, "#c9705a", 2.4) + E(250, FYT + 60, 280, 34, "#e3b98c", 1.6);
  return s;
}
function xpaper(col) { return glowDefs() + paper() + (col ? '<rect x="-700" y="-700" width="2040" height="2500" fill="' + col + '" opacity=".35"/>' : ""); }
function haha(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14), T("هه", x + i * 34 - 20, y - p * 50 - i * 8, 34 + i * 4, ORANGE, 900)); } return s; }
// ══ جسم من قدام بنسبة راس متغيرة: fr = نسبة الراس، H الطول، base = القدم ══
function front(x, base, H, hd, kind, t) {
  var b = kind === "baby", sh = b ? 0.105 * H : 0.115 * H, nY = base - H * (b ? 0.75 : 0.875), cr = base - H * (b ? 0.26 : 0.47), w1 = b ? 0.085 * H : 0.062 * H, g = "", nk = b ? 0.012 * H : 0.03 * H;
  var A = function (d) { var S = [x + d * sh, nY + nk + w1 * 0.7], e = [x + d * (sh + 0.05 * H), nY + H * (b ? 0.19 : 0.21)], w = [x + d * (sh + (b ? 0.07 : 0.05) * H), nY + H * (b ? 0.32 : 0.38)]; return limb2(S, e, w, w1, w1 * 0.86, w1 * 0.66, b ? SKINB : (kind === "man" ? "#7d6a99" : SKINB)) + circle(w[0], w[1] + w1 * 0.3, w1 * 0.5, SKINB, false, 2.2); };
  var Lg = function (d) { var S = [x + d * sh * 0.5, cr], k = [x + d * sh * (b ? 0.95 : 0.55), cr + (base - cr) * 0.5], an = [x + d * sh * (b ? 0.7 : 0.55), base - H * 0.03]; return limb2(S, k, an, w1 * 1.35, w1 * 1.1, w1 * 0.8, b ? SKINB : PANTS) + E(an[0] + d * w1 * 0.3, base - H * 0.018, w1 * 0.75, H * 0.02, b ? SKINB : "#2b2a2a", 2.2); };
  g += E(x, base + 4, sh * 2.2, H * 0.018, "#cdbf9e", 0.1) + A(-1) + A(1) + Lg(-1) + Lg(1);
  var yT = nY + nk, yy = cr + H * 0.03;
  g += R(x - sh * 0.3, nY - H * 0.02, sh * 0.6, nk + H * 0.04, SKINB, 2.2) + shape("M" + f(x - sh * 0.5) + " " + f(yT) + " C" + f(x - sh * 1.3) + " " + f(yT + 4) + " " + f(x - sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x - sh * (b ? 1.12 : 0.86)) + " " + f(yy) + " H" + f(x + sh * (b ? 1.12 : 0.86)) + " C" + f(x + sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x + sh * 1.3) + " " + f(yT + 4) + " " + f(x + sh * 0.5) + " " + f(yT) + " Z", b ? SKINB : "#7d6a99", true, 2.6);
  if (b) g += shape("M" + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " H" + f(x + sh * 1.16) + " C" + f(x + sh) + " " + f(cr + H * 0.05) + " " + f(x + sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x) + " " + f(cr + H * 0.06) + " C" + f(x - sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x - sh) + " " + f(cr + H * 0.05) + " " + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " Z", "#f8f5ea", true, 2.4) + circle(x, cr - H * 0.1, 3, "#c98f70", false, 0);
  var r = hd / 2, c = nY - r + 2, q = hd / 100, F = E(-40, 8, 8, 12, SKINB, 2.4) + E(40, 8, 8, 12, SKINB, 2.4) + '<path d="M0 -50 C30 -50 42 -26 40 4 C38 34 20 50 0 50 C-20 50 -38 34 -40 4 C-42 -26 -30 -50 0 -50 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  F += b ? '<path d="M-39 -10 C-40 -64 40 -64 39 -10 C32 -30 16 -34 6 -28 C-8 -36 -30 -30 -39 -10 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.8"/>' : '<path d="M-42 0 C-48 -66 48 -66 42 0 C36 -18 26 -28 14 -28 C-4 -24 -26 -24 -34 -20 C-38 -14 -40 -8 -42 0 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="1.8"/>';
  var bl = wrap(t, 0, 3.1) < 0.12; F += [-15, 15].map(function (e) { return (bl ? line(e - 6, 6, e + 6, 6, INK, 2.6) : circle(e, 6, 4.6, INK, false, 0)) + '<path d="M' + (e - 8) + ' -8 q8 -5 16 0" stroke="' + HAIRP + '" stroke-width="2.8" fill="none"/>'; }).join("") + '<path d="M-3 18 q3 4 6 0 M-10 29 q10 8 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/><ellipse cx="25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/>';
  return g + G(x, c, q, F);
}
function speedo(x, y, s, v, t) {
  var g = circle(5, 7, 112, INK, false, 0) + circle(0, 0, 112, "#f8f2e4", false, 3.4), P = [], i; for (i = 0; i <= 20; i++) { var a = (-210 + i * 12) * Math.PI / 180; g += line(Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * (i % 5 ? 82 : 74), Math.sin(a) * (i % 5 ? 82 : 74), i > 13 ? RED : INK, i % 5 ? 2.4 : 4.4); }
  g += G(0, 0, 1, shape("M-6 10 L0 -78 L6 10 Z", ORANGE, false, 2), -120 + v / 20 * 240) + circle(0, 0, 11, INK, false, 0);
  return G(x, y, s, g + T(ar(Math.round(v)), 0, 64, 46, INK, 900) + T("كم/ساعة", 0, 92, 22, INK, 800));
}
function ambulance(x, y, s, t) {
  var g = E(0, 62, 150, 12, "#bda77f", 0.1) + shape("M-140 50 V-60 C-140 -72 -132 -78 -122 -78 H50 C76 -78 92 -40 104 -14 L132 -4 C140 0 142 8 142 16 V50 Z", "#fdfaf0", true, 3) + R(-140, 4, 282, 14, RED, 0) + shape("M56 -62 C74 -60 82 -34 90 -14 H50 V-62 Z", "#bcd6e2", false, 2.4) + R(-80, -58, 14, 50, RED, 0) + R(-98, -40, 50, 14, RED, 0);
  [-86, 86].forEach(function (w) { g += circle(w, 50, 27, "#2b2a2a", false, 2.6) + G(w, 50, 1, circle(0, 0, 12, "#cfc8b8", false, 2) + line(-12, 0, 12, 0, INK, 2) + line(0, -12, 0, 12, INK, 2), t * 500 % 360); });
  var on = Math.sin(t * 14) > 0; g += R(-16, -96, 40, 18, on ? RED : "#4f8fd0", 2.4, 5) + '<circle cx="4" cy="-90" r="60" fill="url(#' + (on ? "gR" : "glowW") + ')" opacity=".5"/>';
  return G(x, y + Math.sin(t * 22) * 1.5, s, g);
}
function note(x, y, s, col) { return G(x, y, s, '<path d="M0 0 V-46 L30 -54 V-8" stroke="' + INK + '" stroke-width="5" fill="none"/>' + E(-8, 2, 11, 8, col, 2.2) + E(22, -6, 11, 8, col, 2.2)); }

// اسم جزء في كارت صغير، والخط بيوصله بالجزء
function lb(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; sz = sz || 32; var w = text.length * sz * 0.52 + 34, q = clamp(k * 1.6); return line(px, py, lerp(px, cx, q), lerp(py, cy, q), col, 3.4) + circle(px, py, 6, col, false, 2) + pbub(cx, cy, (k - 0.5) * 0.8, R(-w / 2 + 4, -sz * 0.8 + 5, w, sz * 1.6, INK, 0, sz * 0.5) + R(-w / 2, -sz * 0.8, w, sz * 1.6, "#f8f2e4", 2.8, sz * 0.5) + T(text, 0, sz * 0.34, sz, col, 900)); }
// ══ رسومات فيديو «تعليم المشي»: طفل بيمشي من الجنب tod()/stT()، ومن قدام وضهر fv()، وعمود فقري منوّر، وقطاع الكوع، وكنبة ══
var ROMP = "#9b86c9", ROMPD = "#7a66a8", CURLH = "#2a2322", TL = {}, L1 = 60, L2 = 56, A1 = 56, A2 = 50, SPR = "#e8412f", SPG = "#4aa84a";
var KID = { c: ROMP, cd: ROMPD, hair: CURLH, st: 1 }, KID2 = { c: "#8fa9d6", cd: "#6f8abc", hair: "#a5672f" };
// راس الطفل: شكل headB وفوقها شعر كيرلي
// شعر ناعم من الجنب: قصة قصيرة بغرة على الجبهة
function headS(t, mood, hair) {
  var sv = HAIRP; HAIRP = hair; var g = headB(t, { mood: mood }), hl = mix(hair, "#ffffff", 0.3); HAIRP = sv;
  g += '<path d="M-52 -34 C-74 -44 -88 -76 -82 -106 C-74 -146 -28 -164 18 -158 C52 -154 74 -136 77 -110 C76 -100 72 -94 66 -90 C64 -98 60 -102 56 -104 C56 -96 52 -90 46 -86 C44 -94 40 -100 34 -102 C34 -92 28 -86 22 -84 C20 -92 16 -98 10 -100 C10 -84 6 -74 -2 -68 C-16 -70 -24 -60 -24 -46 C-30 -36 -42 -30 -52 -34 Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += P_("M-4 -156 C-14 -172 -2 -182 8 -176 M2 -157 C2 -170 14 -174 20 -168", hair, 6) + P_("M-66 -96 C-58 -124 -34 -140 -6 -142 M-60 -74 C-58 -94 -46 -112 -28 -120 M14 -140 C34 -138 50 -130 58 -118", hl, 2.6);
  return g;
}
function headT(t, mood, hair) {
  if (hair === KID.hair) return headS(t, mood, hair);
  var g = headB(t, { mood: mood }), C = [[-66, -62, 17], [-74, -84, 19], [-66, -108, 21], [-46, -126, 22], [-20, -140, 22], [8, -146, 21], [34, -140, 19], [54, -124, 16], [-42, -96, 24], [-14, -114, 24], [16, -122, 20], [-52, -74, 18], [-34, -72, 13]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], hair, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + hair + '"/>'; });
  C.forEach(function (c, i) { if (i < 11) g += '<path d="M' + (c[0] - 9) + ' ' + (c[1] + 3) + ' a9 9 0 1 1 13 6" stroke="' + mix(hair, "#ffffff", 0.28) + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; });
  return g;
}
function dotsT() { var g = ""; for (var i = 0; i < 7; i++) for (var j = 0; j < 5; j++) g += circle(-44 + j * 22 + (i % 2) * 11, -106 + i * 21, 4.6, "#f8f2e4", false, 0); return g; }
function spineG(P, col, k, t) {   // فقرات على خط P، وتوهج بلون col
  var d = smooth(P), g = "", pu = 0.85 + 0.15 * Math.sin(t * 5), c = mix(BONEX, col, k * 0.85); if (k > 0) g += op(k * pu, P_(d, col, 50, ' opacity=".22"') + P_(d, col, 34, ' opacity=".35"'));
  for (var i = 0; i < 13; i++) { var p = i / 12, q = along(P, p), a = along(P, Math.max(0, p - 0.04)), b = along(P, Math.min(1, p + 0.04)), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 + 90, w = lerp(20, 13, p); g += G(q[0], q[1], 1, R(-w / 2, -4, w, 8, c, 1.4, 2.6) + '<path d="M' + f(-w / 2) + ' 0 l-6 3" stroke="' + INK + '" stroke-width="2"/>', an); }
  return g;
}
// الطفل من الجنب. الصفر عند الحوض، وشه يمين. o: lean, na, ha, f1/f2 كعب محلي [x,y,زاوية] أو l1/l2 زوايا، h1/h2 إيدين في العالم أو a1/a2 زوايا، x=شفاف، sp=[لون,قوة]، mus={belly,back,leg}
function tod(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, fl = o.flip ? -1 : 1, lean = o.lean || 0, na = o.na == null ? lean * 0.6 : o.na, ha = o.ha == null ? lean * 0.4 : o.ha, up = o.up || 0, m = o.mus || {}, sk = SKINB, skf = "#e3b08f", g = "";
  var S = rotP([2, -92 - 16 * up], lean), J = add(rotP([0, -112], lean), -90 + na, 18), loc = function (p) { return [(p[0] - x) / s * fl, (p[1] - y) / s]; }, wld = function (p) { return [x + p[0] * s * fl, y + p[1] * s]; };
  var arm = function (n) {
    var far = n === 2, A = o["a" + n], e, w, a; if (o["h" + n]) { var q = ik(S, loc(o["h" + n]), A1, A2, o.be || 1); e = q[0]; w = q[1]; a = q[2]; } else { A = A || [80, 60]; e = add(S, A[0], A1); w = add(e, A[1], A2); a = A[1]; }
    TL["h" + n] = wld(add(w, a, 8)); var r = limb2(S, e, w, 25, 21, 16, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); else r += '<path d="' + taperPath(S, lp(S, e, 0.45), 30, 28) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(S[0]) + '" cy="' + f(S[1]) + '" r="13" fill="' + (far ? K.cd : K.c) + '"/>';
    return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? skf : sk, 2) + '<path d="M12 -4 h8 M12 1 h9" stroke="' + INK + '" stroke-width="1.4"/>', a);
  };
  var leg = function (n) {
    var far = n === 2, H = [far ? 5 : -2, 2], F = o["f" + n], kn, an, fa; if (F) { var q = ik(H, F, L1, L2, -1); kn = q[0]; an = q[1]; fa = F[2] || 0; } else { var A = o["l" + n] || [88, 92]; kn = add(H, A[0], L1); an = add(kn, A[1], L2); fa = A[2] == null ? A[1] - 90 : A[2]; }
    var r = limb2(H, kn, an, 42, 31, 21, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) { if (o.lg) r += op(o.lg[1] * (0.8 + 0.2 * Math.sin(t * 5)), P_("M" + H + " L" + kn, o.lg[0], 38, ' opacity=".4"')); r += bpath([H, kn], o.lg ? mix(BONEX, o.lg[0], o.lg[1] * 0.85) : BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6); }
    TL["f" + n] = wld(an); if (m.leg && !far) r += op(m.leg, '<path d="' + taperPath(lp(H, kn, 0.2), lp(H, kn, 0.9), 30, 18) + '" fill="' + SPG + '" opacity=".6"/><path d="' + taperPath(lp(kn, an, 0.12), lp(kn, an, 0.7), 22, 10) + '" fill="' + SPG + '" opacity=".6"/>');
    r += '<path d="' + taperPath(H, lp(H, kn, 0.55), 47, 42) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>' + (X ? "" : '<circle cx="' + f(H[0]) + '" cy="' + f(H[1]) + '" r="22.5" fill="' + (far ? K.cd : K.c) + '"/>');
    return r + G(an[0], an[1], 1, '<path d="M-10 -9 C4 -12 20 -8 29 0 C32 8 20 12 -4 11 C-13 8 -13 -2 -10 -9 Z" fill="' + (far ? skf : sk) + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M22 1 v5 M17 -1 v5" stroke="' + INK + '" stroke-width="1.3"/>' + (X ? footB(o.ft, t) : ""), fa);
  };
  g += arm(2) + leg(2);
  var hb = add(J, na - 90, -2); g += limb2(rotP([-1, -104], lean), lp(rotP([0, -112], lean), J, 0.5), hb, 34, 31, 29, sk);
  var TB = "M-19 -114 C-36 -108 -40 -84 -36 -52 C-34 -30 -42 -6 -32 20 C-20 30 18 30 30 18 C46 0 48 -26 42 -52 C38 -86 32 -108 17 -116 Z", b = "";
  b += '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += (K.st ? clipD(TB, dotsT()) : clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-98 + i * 22) + ' q60 14 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join(""))) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else {
    b += clipD(TB, '<path d="M-60 -20 C-20 -6 20 -6 60 -22 V40 H-60 Z" fill="' + K.c + '" opacity=".6"/>');
    for (var i = 0; i < 6; i++) { var yy = -98 + i * 11, rd = "M-20 " + yy + " C-8 " + (yy + 11) + " 16 " + (yy + 15) + " " + f(29 - Math.abs(i - 3) * 2) + " " + (yy + 8); b += P_(rd, XSE, 6) + P_(rd, BONEX, 3.8); }
    if (m.belly) b += op(m.belly, '<path d="M30 -46 C42 -26 40 -4 26 14 C16 6 20 -30 30 -46 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/><path d="M27 -30 h11 M25 -14 h14 M25 0 h9" stroke="#e6f5dc" stroke-width="2.4"/>');
    b += '<path d="M-28 -4 C-8 8 14 8 28 -6 C32 10 20 24 2 22 C-16 26 -30 12 -28 -4 Z" fill="' + (o.lg ? mix(BONEX, o.lg[0], o.lg[1] * 0.85) : BONEX) + '" stroke="' + XSE + '" stroke-width="2"/>' + (o.lg ? op(o.lg[1] * 0.5, '<ellipse cx="0" cy="8" rx="42" ry="28" fill="' + o.lg[0] + '" opacity=".6"/>') : "");
    if (m.back) b += op(m.back, '<path d="M-34 -96 C-40 -60 -38 -30 -36 6 L-26 4 C-28 -30 -28 -60 -24 -96 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/>');
  }
  g += '<g transform="rotate(' + f(lean) + ')">' + b + '</g>' + leg(1);
  if (X) g += spineG([[-12, 8], [-20, -20], [-17, -50], [-20, -80], [-12, -106]].map(function (p) { return rotP(p, lean); }).concat([J]), o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t);
  g += G(J[0], J[1], 0.64, headT(t, o.mood || "calm", K.hair), ha) + arm(1);
  TL.head = wld(add(J, -90 + ha, 46)); TL.S = wld(S); TL.hip = [x, y];
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f((o.rot || 0)) + ') scale(' + f3(s * fl) + ' ' + f3(s) + ')">' + g + '</g>';
}
function wFoot(p, A, h) { p = wrap(p, 0, 1); return p < 0.5 ? [lerp(A, -A, p * 2), 0] : [lerp(-A, A, ease(p * 2 - 1)), h * Math.sin((p * 2 - 1) * Math.PI)]; }
// طفل واقف على رجليه عند X. o.lean ميل الجسم كله من القدم، tip على طراطيف صوابعه، w = سعة الخطوة، ph = طور المشي
function stT(X, FL, s, t, o) {
  o = Object.assign({}, o); var fl = o.flip ? -1 : 1, L = 111, le = o.lean || 0, tip = o.tip || 0, a = rotP([0, L], le), ah = lerp(11, 25, tip), w = o.w || 0, p = o.ph == null ? t / 0.9 : o.ph, F1 = w ? wFoot(p, w, 13) : [-3, 0], F2 = w ? wFoot(p + 0.5, w, 13) : [7, 0], bob = w ? 2 * Math.abs(Math.sin(p * Math.PI * 2)) : 0, fa = 46 * tip;
  o.f1 = [a[0] + F1[0], a[1] - F1[1] + bob, fa + F1[1]]; o.f2 = [a[0] + F2[0], a[1] - F2[1] + bob, fa + F2[1]];
  var y = FL - (a[1] + ah + bob) * s, x = X - a[0] * s * fl; return E(X + 6, FL + 3, 46 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(x, y, s, t, o);
}
// الطفل من قدام أو من ضهره. الصفر على الأرض
function fv(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, g = "", p = (o.ph == null ? t / 0.9 : o.ph) * Math.PI * 2, w = o.w || 0, sx = o.side || 0, sq = o.sq || 0, back = o.back, sw = w ? 4 * Math.sin(p) : 0, hy = -120 + 62 * sq;
  var lg = function (d) { var l = w * Math.max(0, Math.sin(p) * d), H = [d * 20 + sw, hy], an = [d * (24 + sx) , -12 - l], kn = [d * (30 + sx * 0.6 + 26 * sq) + sw * 0.5, lerp(hy, -12, 0.5) - l * 0.7], r = limb2(H, kn, an, 42, 31, 22, X ? XS : SKINB); if (X) r += bpath([H, kn], BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6); r += '<path d="' + taperPath(H, lp(H, kn, 0.6), 48, 44) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>'; return r + (back ? E(an[0] + d * 2, an[1] + 5, 14, 9, SKINB, 2.2) : E(an[0] + d * 4, an[1] + 5, 17, 10, SKINB, 2.2) + [-8, -2, 4, 10].map(function (q) { return circle(an[0] + d * 4 + q, an[1] + 11, 3.4, SKINB, false, 1.2); }).join("")); };
  var S = function (d) { return [d * 36 + sw * 0.6, hy - 92]; }, ar_ = function (d) { var h = d < 0 ? o.hl : o.hr, q = ik(S(d), h ? [(h[0] - x) / s, (h[1] - y) / s] : [d * (126 + 4 * Math.sin(t * 5)), hy - 128 - 12 * Math.sin(t * 5 + d)], A1, A2, d), r = limb2(S(d), q[0], q[1], 26, 21, 16, X ? XS : SKINB); if (X) r += bpath([S(d), q[0]], BONEX, 5) + bpath([q[0], q[1]], BONEX, 4.4); else r += '<path d="' + taperPath(S(d), lp(S(d), q[0], 0.45), 32, 28) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.2"/>'; return r + G(q[1][0], q[1][1], 1, E(8, 0, 13, 11, SKINB, 2) + '<path d="M13 -5 h7 M14 0 h8 M13 5 h7" stroke="' + INK + '" stroke-width="1.4"/>', q[2]); };
  g += lg(-1) + lg(1); if (back) g += ar_(-1) + ar_(1);
  var TB = "M-18 -112 C-44 -112 -52 -96 -46 -58 C-44 -34 -50 -6 -42 18 C-26 32 26 32 42 18 C50 -6 44 -34 46 -58 C52 -96 44 -112 18 -112 Z", b = '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += (K.st ? clipD(TB, dotsT()) : clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-94 + i * 22) + ' q60 12 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join(""))) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else { b += clipD(TB, '<rect x="-60" y="-16" width="120" height="60" fill="' + K.c + '" opacity=".6"/>'); for (var i = 0; i < 6; i++) [-1, 1].forEach(function (d) { var yy = -100 + i * 12, rd = "M" + d * 5 + " " + yy + " C" + d * 24 + " " + (yy - 6) + " " + d * 42 + " " + (yy + 2) + " " + d * (36 - Math.abs(i - 3)) + " " + (yy + 15) + (i < 4 ? " Q" + d * 24 + " " + (yy + 20) + " " + d * 14 + " " + (yy + 16) : ""); b += P_(rd, XSE, 5.6) + P_(rd, BONEX, 3.4); }); b += '<path d="M0 2 C-14 -8 -36 -10 -36 2 C-34 18 -16 26 0 18 C16 26 34 18 36 2 C36 -10 14 -8 0 2 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>' + spineG([[0, 6], [0, -50], [0, -112]], o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t); }
  g += R(-13 + sw, hy - 126, 26, 26, SKINB, 2.2) + G(sw * 0.8, hy, 1, b);
  var hd = "", m = o.mood || "smile", C = [];
  if (back) hd = E(-50, 2, 9, 13, SKINB, 2.2) + E(50, 2, 9, 13, SKINB, 2.2);
  else {
    hd = E(-50, 4, 9, 13, SKINB, 2.2) + E(50, 4, 9, 13, SKINB, 2.2) + '<path d="M0 -58 C36 -58 52 -32 50 2 C50 36 26 54 0 54 C-26 54 -50 36 -50 2 C-52 -32 -36 -58 0 -58 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
    var bl = wrap(t, 0, 2.9) < 0.12; hd += [-20, 20].map(function (e) { return (bl ? line(e - 7, 4, e + 7, 4, INK, 3) : E(e, 4, 8.5, 9.5, "#fff", 1.8) + circle(e, 5, 5.6, "#4a3020", false, 0) + circle(e + 2, 3, 1.9, "#fff", false, 0)) + P_("M" + (e - 9) + " -14 q9 -6 18 0", K.hair, 3.2); }).join("") + P_("M-4 16 q4 4 8 0", INK, 2.2) + '<ellipse cx="-33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/><ellipse cx="33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/>' + (m === "smile" ? '<path d="M-15 25 C-6 30 6 30 15 25 C14 40 6 44 0 44 C-6 44 -14 40 -15 25 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M-7 39 q7 -5 14 0" stroke="#e98a86" stroke-width="4" fill="none"/>' : P_("M-9 32 q9 " + (m === "worry" ? -7 : 5) + " 18 0", INK, 2.6));
  }
  if (K.st) {
    var hl = mix(K.hair, "#ffffff", 0.3);
    hd += back ? '<path d="M0 -70 C42 -70 62 -42 58 -4 C57 24 44 42 26 46 L18 40 L8 48 L-4 41 L-14 48 L-24 42 C-44 40 -57 24 -58 -4 C-62 -42 -42 -70 0 -70 Z" fill="' + K.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + P_("M0 -52 C-20 -40 -34 -18 -36 10 M4 -52 C22 -38 34 -16 36 10 M0 -44 C-6 -20 -8 6 -6 26 M6 -40 C14 -18 16 6 14 24", hl, 2.6)
      : '<path d="M-54 2 C-64 -40 -42 -72 0 -72 C42 -72 64 -40 54 2 C48 -8 46 -18 44 -28 C38 -24 32 -24 26 -30 C22 -22 12 -20 4 -28 C-2 -20 -12 -20 -18 -29 C-26 -22 -34 -22 -42 -28 C-46 -18 -48 -8 -54 2 Z" fill="' + K.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + P_("M-38 -44 C-28 -56 -14 -62 0 -62 M12 -60 C26 -58 36 -50 42 -40", hl, 2.6);
    hd += P_("M-2 -70 C-8 -84 4 -92 12 -84 M4 -70 C6 -80 14 -82 18 -78", K.hair, 6);
  } else {
  var cc = back ? [[-34, 22, 17], [-12, 32, 17], [12, 32, 17], [34, 22, 17], [-44, -2, 18], [44, -2, 18], [0, 8, 26], [-22, 0, 24], [22, 0, 24], [-40, -28, 20], [40, -28, 20], [-22, -48, 20], [22, -48, 20], [0, -56, 20], [0, -28, 28], [-22, -26, 22], [22, -26, 22]] : [[-46, -26, 15], [46, -26, 15], [-38, -44, 18], [38, -44, 18], [-18, -56, 19], [18, -56, 19], [0, -62, 19], [-16, -40, 14], [8, -42, 15], [28, -36, 12]];
  cc.forEach(function (c) { hd += circle(c[0], c[1], c[2], K.hair, false, 2.6); }); cc.forEach(function (c) { hd += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + K.hair + '"/>'; }); cc.forEach(function (c) { hd += P_("M" + (c[0] - 7) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", mix(K.hair, "#ffffff", 0.28), 2.2); });
  }
  g += G(sw * 1.2 + (o.hx || 0), hy - 164, 0.98, hd, (o.hr_ || 0) + sw * 0.7); if (!back) g += ar_(-1) + ar_(1);
  return E(x, y + 2, 62 * s, 9 * s, "#a98d62", 0, ' opacity=".5"') + G(x, y, s, g);
}
// إيد كبير جاية من (x0,y0) وماسكة عند p
function grab(x0, y0, p, s, a, sleeve) { var d = Math.atan2(p[1] - y0, p[0] - x0) * 57.3, w = add(p, d, -30 * s); return '<path d="' + taperPath([x0, y0], w, 44 * s, 27 * s) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>' + (sleeve === 0 ? "" : '<path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="3"/><path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="url(#hatch)" opacity=".4"/>') + handD(w, a == null ? d : a, SKINB, s); }
var KNEEL = [[[104, -22], [96, 44], 0], [[84, 10], [-6, 40], 0]];
function dLegs(y, a, b) { var q = function (p) { var k = ik([2, 4], [p[0], FYT - 14 - p[1] - y], 117, 117, -1); return [k[0], k[1], 0]; }; return [q(a), q(b)]; }
function lerpL(A, B, k) { return A.map(function (l, i) { return [lp(l[0], B[i][0], k), lp(l[1], B[i][1], k), 0]; }); }
// الأب ماشي ورا الطفل بالطريقة الغلط. x مكان قدم الطفل
function wrongWalk(x, t, o) {
  o = o || {}; var s = 0.7, dy = 716, kid = stT(x, FYT, s, t, Object.assign({ lean: 13, tip: 0.8, up: 1, w: 17, h1: [x + 26, 640], h2: [x + 40, 640], mood: "worry", be: -1 }, o.k || {})), a = wFoot(t / 1.4, 17, 14), b = wFoot(t / 1.4 + 0.5, 17, 14), dx = x - 62;
  var D = dad(dx, dy, 1, t, { mood: o.mood || "smile", tilt: 14, h1: TL.h1, h2: TL.h2, a1: 80, a2: 80, legs: dLegs(dy, a, b) }); return E(dx, FYT + 4, 90, 12, "#a98d62", 0, ' opacity=".4"') + D.back + kid + D.front;
}
// الأب نازل لمستوى الطفل والطفل ماشي ناحيته. rel: كل إيد سابت قد إيه
function rightWalk(x, t, o) {
  o = o || {}; var s = 0.7, y = 890, sh = FYT - 0.7 * (11 + 111 + 92), kid = stT(x, FYT, s, t, Object.assign({ flip: 1, lean: 3, w: 12, h1: [x - 74, sh + 10], h2: [x - 78, sh + 2], mood: "smile" }, o.k || {})), r1 = o.r1 || 0, r2 = o.r2 || 0, h1 = lp(TL.h1, [TL.h1[0] - 80, TL.h1[1] + 90], r1), h2 = lp(TL.h2, [TL.h2[0] - 90, TL.h2[1] + 60], r2);
  var D = dad(o.dx || 170, y, 1, t, { mood: "smile", tilt: 6, h1: add(h1, 0, -20), h2: add(h2, 0, -20), a1: 4 + 20 * r1, a2: 4 + 20 * r2, legs: KNEEL }); return D.back + kid + D.front;
}
// قطاع الكوع: out = راس الكعبرة سابت مكانها
function elbowB(t, out, glow) {
  var g = '<path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="' + XS + '" stroke="' + INK + '" stroke-width="4"/><path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="url(#hatch)" opacity=".3"/>';
  g += shape("M-20 340 L-18 110 C-22 80 -56 66 -58 40 C-60 16 -36 6 -14 20 C-4 26 4 24 12 14 C28 0 58 8 58 36 C58 62 24 80 20 110 L22 340 Z", BONEX, false, 3.4);
  g += shape("M-50 34 C-64 10 -56 -24 -38 -34 L-34 -330 H-12 L-8 -34 C-2 -14 -8 -2 -16 6 C-28 2 -40 14 -50 34 Z", BONEX, false, 3.4);
  g += G(0, -46 * out, 1, shape("M14 -6 C14 -14 56 -14 56 -4 V-20 C56 -28 46 -28 44 -40 L38 -330 H18 L22 -40 C20 -28 12 -28 12 -20 Z", BONEX, false, 3.4));
  g += '<ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="' + INK + '" stroke-width="15" transform="rotate(' + f(-16 * out) + ' 33 -20)"/><ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="#8fb0cf" stroke-width="10" transform="rotate(' + f(-16 * out) + ' 33 -20)"/>';
  return g + glowC(34, -14, 130 + 8 * Math.sin(t * 8), "gR", glow * 0.5);
}
// كنبة من قدام
function sofaF(t) {
  var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>'; for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, 911, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6); for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(70, 250, 110, 140, "#a8794a", 2.6) + R(82, 262, 86, 116, "#f8f2e4", 1.6) + heart(126, 324, 1, "#d98f76") + R(470, 230, 120, 120, "#a8794a", 2.6) + R(482, 242, 96, 96, "#bcd6e2", 1.6) + circle(550, 270, 14, "#f2cf5a", false, 2) + P_("M484 336 l28 -40 l22 24 l18 -20 l24 36", OLIVE, 5);
  s += R(-60, 500, 760, 390, "#87a094", 3, 34); [-40, 206, 452].forEach(function (x) { s += R(x, 516, 238, 210, "#9bb0a4", 3, 26) + R(x, 704, 238, 84, "#a9bdb1", 3, 20); }); s += R(-60, 780, 760, 116, "#87a094", 3, 10) + '<rect x="-60" y="500" width="760" height="396" fill="url(#hatch)" opacity=".4"/>' + R(0, 896, 22, 38, WOOD3, 2.4) + R(610, 896, 22, 38, WOOD3, 2.4) + pillow(560, 640, 110, 90, 12, "#e2b23c");
  return s + E(320, FYT + 58, 380, 40, "#c9705a", 2.4) + E(320, FYT + 58, 330, 30, "#e3b98c", 1.6);
}
function ball(x, y, r, a) { return G(x, y, r / 40, circle(0, 0, 40, "#e2705e", true, 3) + '<path d="M-38 -10 Q0 -34 38 -10 M-38 12 Q0 36 38 12" stroke="#f8f2e4" stroke-width="8" fill="none"/>', a); }
function footPr(x, y, a, s, L, col) { return G(x, y, s, '<g transform="scale(' + (L ? -1 : 1) + ' 1)"><path d="M-7 14 C-13 4 -11 -12 -3 -16 C8 -20 13 -8 9 2 C6 8 8 14 5 20 C1 26 -5 22 -7 14 Z" fill="' + col + '"/><circle cx="-6" cy="-23" r="4.4" fill="' + col + '"/><circle cx="2" cy="-25" r="3.4" fill="' + col + '"/><circle cx="8" cy="-22" r="3" fill="' + col + '"/><circle cx="12.5" cy="-17" r="2.6" fill="' + col + '"/></g>', a); }
// دكتور أطفال: نفس جسم الأب بألوان تانية
function doctor(x, y, t, o) {
  var sv = [TEE, TEED, CHINO, CHINOD, HAIRP]; TEE = "#fbf8ee"; TEED = "#d9d6ca"; CHINO = "#5c7f8c"; CHINOD = "#48666f"; HAIRP = "#9a958c"; DOCF = 1; var D = dad(x, y, 1, t, o); DOCF = 0; TEE = sv[0]; TEED = sv[1]; CHINO = sv[2]; CHINOD = sv[3]; HAIRP = sv[4];
  D.back += G(x, y, 1, P_("M-16 -178 C-14 -120 10 -110 24 -120 C34 -130 30 -160 24 -176", "#36424a", 6) + G(30, -262, 1, circle(4, 0, 15, "none", false, 3) + line(-11, 0, -34, 2, INK, 3)));
  return D;
}

// ══ الأب الجديد: شعر أسود كيرلي، دقن خفيفة، قميص نبيتي بكم مرفوع، جينز وكوتشي أبيض ══
var DOCF = 0, HAIRM = "#241d1b"; TEE = "#3f7f86"; TEED = "#2f6269"; CHINO = "#4d6a8c"; CHINOD = "#3b5470";
function shirtD() { return P_("M31 -168 C40 -120 36 -50 30 16", TEED, 4) + [-140, -106, -72, -38].map(function (y) { return circle(37, y, 2.8, "#f3e6d0", false, 1.2); }).join("") + shape("M-20 -186 C-8 -176 8 -172 20 -178 L34 -160 C22 -154 4 -158 -8 -164 Z", "#5a9aa0", false, 2.4) + P_("M-26 -4 q6 -14 2 -30", TEED, 3); }
function headM(t, m) {
  var FC = "M-24 14 C-28 -10 -50 -26 -48 -62 C-46 -100 -14 -114 14 -110 C40 -106 51 -88 49 -66 L51 -58 C57 -50 66 -42 62 -37 C59 -33 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 49 -11 C52 2 42 12 27 11 C15 10 8 4 4 4 L6 16 Z", g = '<path d="' + FC + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += clipD(FC, '<path d="M-14 -46 C-8 -30 6 -26 20 -29 C34 -34 44 -36 60 -34 L60 20 H0 C-8 0 -14 -20 -14 -46 Z" fill="' + HAIRM + '" opacity=".24"/>' + [[2, -14], [10, -4], [18, 4], [28, 6], [38, 4], [12, -18], [22, -8], [32, -2], [43, -3], [0, -26], [-6, -34]].map(function (p) { return line(p[0], p[1], p[0] + 1.5, p[1] + 3.5, HAIRM, 1.6); }).join(""));
  var C = [[-34, -26, 11], [-44, -42, 14], [-50, -62, 16], [-48, -84, 18], [-34, -104, 19], [-12, -118, 20], [12, -122, 20], [34, -114, 18], [50, -98, 14], [-28, -52, 14], [-30, -76, 19], [-8, -94, 21], [16, -100, 18], [36, -94, 12], [-16, -66, 11]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRM, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + HAIRM + '"/>'; });
  C.forEach(function (c, i) { if (i !== 14) g += P_("M" + (c[0] - 8) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", "#5c4c46", 2.2); });
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M-12 -50 q8 -4 8 6", INK, 1.5);
  if (m === "smile" || m === "laugh") g += P_("M27 -61 q8 -8 16 0", INK, 3); else g += E(36, -61, 7.5, 6.5, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += P_("M23 -76 q12 -8 26 0", HAIRM, 5.4);
  return g + (m === "calm" ? P_("M36 -20 q7 2 14 -2", "#8a4a40", 3) : '<path d="M29 -25 C37 -20 46 -21 52 -25 C52 -13 46 -7 40 -9 C34 -11 30 -17 29 -25 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>');
}
// ══ رسومات فيديو «المشاية»: المشاية walkerP()/babyW()، وقدم كبيرة footBig()، وسلم، وعلم كندا ══
var WKC = "#5fa79b", WKD = "#437f75", POLE = "#efe6d2", AMB = "#f08a2a";
function footB(ft, t) {   // عضم القدم جوه الطفل الشفاف
  var c = ft ? mix(BONEX, ft[0], ft[1] * 0.9) : BONEX, g = ft ? op(ft[1] * (0.8 + 0.2 * Math.sin(t * 6)), '<ellipse cx="8" cy="2" rx="30" ry="18" fill="' + ft[0] + '" opacity=".4"/>') : "";
  return g + P_("M-5 1 L8 -1 M8 -1 L24 0 M8 0 L23 4 M7 2 L20 7", INK, 5) + P_("M-5 1 L8 -1 M8 -1 L24 0 M8 0 L23 4 M7 2 L20 7", c, 3);
}
// نص المشاية الوراني والقدامي. الصفر على الأرض تحت الطفل، بوحدات الطفل
function walkerP(t, roll, o) {
  o = o || {}; var TY = -166, BR = 122, BY_ = -22, TR = 98, b = "", fr = "";
  var wh = function (x, y) { return circle(x, y, 10, "#4a4a4e", false, 2.4) + circle(x, y, 3.6, "#cfc8b6", false, 1.2) + line(x, y, x + Math.cos(roll + x) * 8, y + Math.sin(roll + x) * 8, "#cfc8b6", 2) + R(x - 5, y - 20, 10, 10, WKD, 1.8, 2); };
  var pole = function (x1, y1, x2, y2) { return '<path d="' + taperPath([x1, y1], [x2, y2], 11, 11) + '" fill="' + POLE + '" stroke="' + INK + '" stroke-width="2.2"/>'; };
  b += wh(-66, -24) + wh(66, -24) + '<path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 1 ' + BR + ' ' + BY_ + '" stroke="' + INK + '" stroke-width="16" fill="none"/><path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 1 ' + BR + ' ' + BY_ + '" stroke="' + WKD + '" stroke-width="11.5" fill="none"/>';
  b += pole(-58, TY, -70, -38) + pole(58, TY, 70, -38) + E(0, TY, TR, 17, WKC, 2.6) + E(0, TY - 1, 54, 10, "#6d5a45", 2);
  fr += '<path d="M-52 ' + (TY + 4) + ' C-46 -128 -30 -104 -6 -100 C20 -100 42 -126 52 ' + (TY + 4) + ' Z" fill="#e2b23c" opacity="' + (o.seat == null ? 0.55 : o.seat) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  fr += '<path d="M' + -TR + ' ' + TY + ' A' + TR + ' 17 0 0 0 ' + TR + ' ' + TY + ' L54 ' + TY + ' A54 10 0 0 1 -54 ' + TY + ' Z" fill="' + WKC + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + -TR + ' ' + TY + ' A' + TR + ' 17 0 0 0 ' + TR + ' ' + TY + ' V' + (TY + 13) + ' A' + TR + ' 17 0 0 1 ' + -TR + ' ' + (TY + 13) + ' Z" fill="' + WKD + '" stroke="' + INK + '" stroke-width="2.4"/>';
  fr += R(60, TY - 15, 26, 15, "#e2705e", 2, 4) + circle(67, TY - 18, 4.5, "#f2cf5a", false, 1.6) + circle(79, TY - 18, 4.5, "#7fb0c9", false, 1.6);
  fr += pole(-88, TY + 14, -112, -18) + pole(88, TY + 14, 112, -18);
  fr += '<path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 0 ' + BR + ' ' + BY_ + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M' + -BR + ' ' + BY_ + ' A' + BR + ' 20 0 0 0 ' + BR + ' ' + BY_ + '" stroke="' + WKC + '" stroke-width="12.5" fill="none" stroke-linecap="round"/>' + wh(-108, -7) + wh(108, -7) + wh(-34, 6) + wh(34, 6);
  return [b, fr];
}
// الطفل جوه المشاية. o.roll لفة العجل، o.rot ميل المشاية كلها، باقي الاختيارات بتروح لـtod
function babyW(x, FL, s, t, o) {
  o = Object.assign({ tip: 1, w: 13, lean: 5, mood: "smile" }, o || {}); var W = walkerP(t, o.roll == null ? t * 3 : o.roll, o), rot = o.rot || 0, w = function (g) { return G(x, FL, s, g); };
  if (!o.h1) { o.h1 = [x + 70 * s, FL - 188 * s + 5 * s * Math.sin(t * 5)]; o.h2 = [x + 52 * s, FL - 186 * s - 5 * s * Math.sin(t * 5)]; } delete o.rot;
  var g = w(E(4, 6, 132, 14, "#a98d62", 0, ' opacity=".45"') + W[0]) + stT(x - 2 * s, FL - 2, s, t, o) + w(W[1]);
  return rot ? '<g transform="rotate(' + f(rot) + ' ' + f(x + 108 * s) + ' ' + f(FL) + ')">' + g + '</g>' : g;
}
function emptyW(x, FL, s, t, rot) { var W = walkerP(t, t * 3, { seat: 1 }); return G(x, FL, s, E(4, 6, 132, 14, "#a98d62", 0, ' opacity=".45"') + W[0] + W[1], rot); }
// رجل كبيرة لحد الركبة. tip 0 مفرودة على الأرض، 1 على الصوابع
function footBig(x, FL, s, tip, col, t) {
  var a = 48 * tip, an = [0, -34 - 62 * tip], kn = [34 + 16 * tip, an[1] - 250], fa = '<path d="M-34 -30 C-20 -44 26 -40 62 -14 C92 -6 118 2 122 18 C122 32 92 34 60 33 L-22 34 C-46 32 -48 -10 -34 -30 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3.4"/>', g = "";
  g += '<path d="' + taperPath(kn, an, 112, 66) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3.4"/>';
  fa += '<ellipse cx="' + (tip ? 86 : 34) + '" cy="12" rx="' + (tip ? 56 : 92) + '" ry="34" fill="' + col + '" opacity="' + f(0.3 + 0.12 * Math.sin(t * 6)) + '"/>';
  var c = mix(BONEX, col, 0.75); fa += shape("M-34 4 C-36 -14 -12 -20 4 -12 C12 0 6 20 -12 22 C-28 22 -34 16 -34 4 Z", c, false, 2.6) + E(20, -10, 13, 11, c, 2.4) + E(26, 10, 12, 9, c, 2.4);
  [[36, -10, 74, 2], [38, 0, 76, 10], [38, 10, 72, 18]].forEach(function (q) { fa += bpath([[q[0], q[1]], [q[2], q[3]]], c, 7) + bpath([[q[2] + 10, q[3] + 2], [q[2] + 22, q[3] + 5]], c, 6) + bpath([[q[2] + 30, q[3] + 7], [q[2] + 34, q[3] + 8]], c, 5); });
  fa += P_("M100 16 q4 6 0 14 M112 16 q3 6 0 12", INK, 2);
  var r = rotP([92, 30], a); g += G(an[0], an[1], 1, fa, a) + bpath([kn, [an[0] + 2, an[1] - 16]], BONEX, 20) + bpath([[kn[0] - 24, kn[1]], [an[0] - 16, an[1] - 14]], BONEX, 9) + E(0, an[1] - 4, 22, 13, c, 2.6);
  return G(x, FL - (tip ? r[1] + an[1] + 6 : 0) * s * (tip ? 1 : 0), s, g);
}
function stairs(x, y) { var s = "", d = "M" + x + " " + y; for (var i = 0; i < 6; i++) d += " h74 v62"; s = '<path d="M-700 ' + y + ' H' + x + ' v62' + " h74 v62".repeat(6) + ' h900 V1900 H-700 Z" fill="#cfa97a" stroke="' + INK + '" stroke-width="4"/><path d="M-700 ' + y + ' H' + x + ' v62' + " h74 v62".repeat(6) + ' h900 V1900 H-700 Z" fill="url(#hatch)" opacity=".5"/>'; for (i = 0; i < 6; i++) s += R(x - 10 + i * 74, y - 6 + i * 62 , 0, 0, "#a8794a", 0); return s + R(-700, y - 8, 700 + x + 10, 18, "#a8794a", 3, 4) + [0, 1, 2, 3, 4, 5].map(function (i) { return R(x - 2 + i * 74, y + 56 + i * 62, 86, 14, "#a8794a", 3, 4); }).join(""); }
function flagCA(x, y, s, t) {
  var L = "M0 -74 L14 -48 L32 -58 L26 -22 L44 -40 L50 -28 L72 -32 L64 -10 L74 -4 L40 24 L44 38 L5 32 V66 H-5 V32 L-44 38 L-40 24 L-74 -4 L-64 -10 L-72 -32 L-50 -28 L-44 -40 L-26 -22 L-32 -58 L-14 -48 Z";
  return G(x, y, s, R(-206, -120, 14, 420, WOOD3, 3, 6) + G(0, 0, 1, card(-190, -110, 380, 220, "#fbf8ee") + R(-190, -110, 95, 220, "#d8433a", 2.6, 10) + R(95, -110, 95, 220, "#d8433a", 2.6, 10) + '<path d="' + L + '" fill="#d8433a" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>', 1.4 * Math.sin(t * 2)));
}
function pie(x, y, r, k) { var a = clamp(k) * 6.2829 - 1.5708; return circle(x, y, r, "#f8f2e4", false, 4) + (k <= 0 ? "" : k >= 1 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 6) + '" fill="#f0b04a"/>' : '<path d="M' + x + ' ' + y + ' V' + (y - r + 6) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 ' + (k > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * (r - 6)) + ' ' + f(y + Math.sin(a) * (r - 6)) + ' Z" fill="#f0b04a"/>') + line(x, y, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, INK, 6) + circle(x, y, 7, INK, false, 0); }
function banRing(x, y, r, k) { return pbub(x, y, k, '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="28"/><circle r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="22"/>' + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, INK, 28) + line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7, RED, 22)); }
// أضرار المشاية: مشهد لكل سطر. العالم 640×1045. أفكار المشاهد من الفيديو المرجعي، والرسم رسمنا
var WF = 915, WS = 1.62, FLR = "#dcc7a0";
function big(t, o, col) { return xpaper(col || "#f3c0a8") + R(-700, WF, 2040, 800, FLR, 2.6) + babyW(310, WF, WS, t, Object.assign({ x: 1 }, o)); }
function dash(x1, y1, x2, y2, col, w) { return line(x1, y1, x2, y2, col, w || 5, ' stroke-dasharray="15 12"'); }
// وقعة خفيفة على المقعدة: k من 0 واقف لـ1 قاعد
function fallT(X, FL, s, t, k, o) {
  var y = lerp(FL - 122 * s, FL - 30 * s, k), fx = lerp(-2, 96, ease(k)), fy = (FL - 11 * s - y) / s; return E(X, FL + 3, 56 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(X - 26 * k * s, y, s, t, Object.assign({ lean: -10 * Math.sin(k * 3.14), na: 6 * k, ha: 4, f1: [fx - 3, fy, -40 * k], f2: [fx + 9, fy - 6 * k, -46 * k], a1: [lerp(20, 70, k) - 60 * Math.sin(k * 3.14), lerp(-10, 40, k) - 60 * Math.sin(k * 3.14)], a2: [lerp(150, 60, k) + 40 * Math.sin(k * 3.14), lerp(170, 20, k)] }, o || {}));
}

// 0: الطفل في المشاية وبيبقى شفاف ورجليه منوّرة أحمر
shot(0, camMove([330, 600, 1.0], [325, 610, 1.1]), function (u, d, t) {
  var a = cue(0, "بتعلّم"), k = ease((u - a) / 0.35), s = lounge(t, { nosofa: 1 }), x = 270 + 24 * u;
  s += op(1 - k, babyW(x, WF, 1.5, t, {})) + op(k, glowC(x, WF - 150, 260, "gR", 0.4) + babyW(x, WF, 1.5, t, { x: 1, lg: [SPR, 1], ft: [SPR, 1] }));
  return s + qMark(545, 420, nk(u, 0, "المشي؟"), t, 1.1);
});
// 1: الأب فرحان، وبعدين العكس
shot(1, camMove([320, 580, 1.02], [330, 620, 1.12]), function (u, d, t) {
  var b = cue(1, "العكس."), k = ease((u - b + 0.1) / 0.4), h = 700 - 14 * Math.abs(Math.sin(t * 6)) * (1 - k), D = dad(120, 890, 1, t, { mood: k > 0.5 ? "calm" : "laugh", tilt: 6, h1: [220, lerp(h, 800, k)], h2: [236, lerp(h - 14, 790, k)], a1: lerp(-60, 0, k), a2: lerp(-60, 0, k), legs: KNEEL }), s = lounge(t, { nosofa: 1 });
  s += D.back + D.front + babyW(445, WF + 14, 0.92, t, { mood: k > 0.5 ? "worry" : "smile" });
  s += pbub(330, 400, nk(u, 1, "يمشي"), card(-190, -76, 380, 142) + T(k > 0.4 ? "بيتأخر؟" : "هيمشي بدري!", 0, -16, 44, k > 0.4 ? RED : GRN, 900) + hbar(-150, 2, 300, lerp(0.85, 0.22, k) + 0.02 * Math.sin(t * 6), k > 0.4 ? RED : GRN, "", t));
  return s;
});
// 2: مشاية فاضية وعلامات استفهام
shot(2, camPush(320, 600, 1.0, 1.08), function (u, d, t) {
  var s = xpaper("#d6e2ea") + R(-700, WF, 2040, 800, FLR, 2.6); s += emptyW(320 + 26 * Math.sin(t * 1.6), WF, 1.75, t);
  return s + qMark(150, 420, (u - 0.1) / 0.35, t, 0.9) + qMark(500, 400, nk(u, 2, "اسمها"), t, 1.15) + tag("تأخّر المشي؟", 320, 535, nk(u, 2, "تأخّر"), RED, 42);
});
// 3–5: الوزن والحوض
shot(3, camMove([320, 580, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var c = ease(nk(u, 3, "الكرسي")), k = ease(nk(u, 3, "بيشيل")), y = 6 * Math.sin(t * 6), s = big(t, { lg: [AMB, k], seat: 0.55 + 0.35 * c, w: 6 });
  s += op(c, glowC(310, WF - 215, 120, "glowO", 0.8)); s += op(k, arrow(215, 455 + y, 215, 610 + y, BLUE, 14) + arrow(160, 455 + y, 160, 610 + y, BLUE, 14));
  return s + lb(300, 730, 520, 480, "الكرسي", ORANGE, c, 34) + tag("جزء من وزنه", 172, 318, nk(u, 3, "وزنه."), BLUE, 28);
});
shot(4, camMove([320, 610, 1.05], [312, 660, 1.2]), function (u, d, t) {
  var a = ease(nk(u, 4, "الحوض")), b = ease(nk(u, 4, "والفخدين")), z = ease(nk(u, 4, "مش")), s = big(t, { lg: [z > 0.5 ? "#8f8a80" : AMB, 1], seat: 0.3, w: 5 });
  s += lb(296, 706, 140, 570, "الحوض", ORANGE, a, 30) + lb(330, 775, 482, 560, "الفخدين", ORANGE, b, 30);
  return s + pbub(180, 860, z, card(-104, -52, 208, 92) + T("شغل قليل", 0, -14, 26, INK, 900) + hbar(-84, -4, 168, lerp(0.8, 0.18, z), RED, "", t));
});
shot(5, camMove([320, 580, 1.0], [325, 570, 1.06]), function (u, d, t) {
  var q = ease(nk(u, 5, "يقف")), e = ease(nk(u, 5, "ويتوازن.")), w = Math.sin(t * 4) * lerp(7, 1.5, e), s = xpaper("#cfe0b8") + R(-700, WF, 2040, 800, FLR, 2.6);
  s += op(0.4 + 0.6 * e, dash(300, 260, 300, WF, e > 0.5 ? GRN : INK, 5)) + stT(300, WF, WS, t, { x: 1, lean: w, na: -w * 0.4, ha: -w * 0.5, a1: [-6 + w * 2, -20 + w * 2], a2: [186 + w * 2, 200 + w * 2], mood: "smile", lg: [SPG, 1], sp: [SPG, e], mus: { leg: 0.5 + 0.5 * q } });
  return s + lb(290, 720, 120, 830, "الحوض", GRN, ease(nk(u, 5, "عضلات")), 32) + lb(312, 800, 520, 800, "الفخد", GRN, ease(nk(u, 5, "محتاجها")), 32) + tag("توازن", 500, 400, nk(u, 5, "ويتوازن."), GRN, 42);
});
// 6: طراطيف الصوابع
shot(6, function (u, d) { var k = ease((u - 0.2) / 1.0); return [lerp(320, 310, k), lerp(580, 815, k), lerp(1.0, 2.05, k)]; }, function (u, d, t) {
  var q = ease(nk(u, 6, "بطراطيف")), s = big(t, { ft: [SPR, ease((u - 0.8) / 0.4)], seat: 0.35, w: 14, ph: t / 1.1 });
  var f1 = TL.f1, f2 = TL.f2; return s + op(q, ring(f1[0] + 26, f1[1] + 24, 30, t, 1) + ring(f2[0] + 26, f2[1] + 24, 30, t, 1)) + tag("على صوابعه", 312, 985, nk(u, 6, "صوابعه."), RED, 20);
});
// 7: على الصوابع ولا القدم كلها
shot(7, camPush(320, 580, 1.0, 1.04), function (u, d, t) {
  var a = cue(7, "يثبّت"), k = ease((u - a + 0.1) / 0.35), s = xpaper() + '<rect x="-700" y="-700" width="1020" height="2500" fill="#e9b0a0" opacity=".5"/><rect x="320" y="-700" width="1020" height="2500" fill="#cfe0b8" opacity=".75"/>' + R(-700, 860, 2040, 900, FLR, 3) + line(320, -700, 320, 1800, INK, 4);
  s += footBig(110, 848, 1.25, 1, RED, t) + op(0.3 + 0.7 * k, footBig(425, 860, 1.25, 0, GRN, t));
  s += arrow(48, 830, 48, 740 - 8 * Math.sin(t * 6), RED, 9) + op(k, [380, 450, 520, 580].map(function (x) { return arrow(x, 950, x, 885 + 5 * Math.sin(t * 5), GRN, 8); }).join(""));
  return s + T("على صوابعه", 160, 300, 44, RED, 900) + op(k, T("رجله كلها", 482, 300, 44, GRN, 900)) + crossMark(160, 385, 1.3, (u - 0.2) / 0.35) + check(482, 385, nk(u, 7, "كلها"));
});
// 8: المشاية ساندة الطفل
shot(8, camMove([320, 580, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var a = ease(nk(u, 8, "كل")), m = cue(8, "فمش"), k = ease((u - m) / 0.4), w = 11 * Math.sin(t * 2.6), y = 5 * Math.sin(t * 6), s = big(t, { lean: 3 + w, na: -w * 0.3, w: 4, h1: [420, 610], h2: [400, 614], mood: k > 0.5 ? "worry" : "smile", sp: [SPR, k] }, "#f3e0c0");
  s += op(a, arrow(80 + y, 655, 150 + y, 655, BLUE, 13) + arrow(545 - y, 655, 478 - y, 655, BLUE, 13)) + tag("سنداه", 540, 560, nk(u, 8, "ساندَاه"), BLUE, 34);
  return s + pbub(138, 400, (u - m) / 0.35, card(-90, -90, 180, 176) + G(0, 34, 1, line(0, 26, 0, -52, INK, 7) + line(-34, 28, 34, 28, INK, 7) + G(0, -52, 1, line(-56, 0, 56, 0, INK, 6) + P_("M-72 26 L-56 0 L-40 26 Z M40 26 L56 0 L72 26 Z", INK, 3) + E(-56, 28, 20, 7, ORANGE, 2.4) + E(56, 28, 20, 7, BLUE, 2.4), 12 * Math.sin(t * 3))) + crossMark(50, -54, 0.8, nk(u, 8, "نفسه.")));
});
// 9: الصينية مخبية رجليه
shot(9, camMove([320, 580, 1.0], [325, 600, 1.08]), function (u, d, t) {
  var a = cue(9, "تخبّي"), h = ease((u - 0.1) / 0.6), k = ease((u - a + 0.1) / 0.5), n = ease(nk(u, 9, "فمش")), s = big(t, { lean: 8, na: lerp(5, 22, h), ha: lerp(3, 36, h) + 2 * Math.sin(t * 2), mood: "calm", w: 9, seat: 0.4, ft: [SPR, n] }, "#f3e0c0");
  var e = [TL.head[0] + 40, TL.head[1] + 52], q = [e[0] + 14, WF - 166 * WS - 8]; s += op(k, dash(e[0], e[1], lerp(e[0], q[0], k), lerp(e[1], q[1], k), INK, 6)) + crossMark(q[0], q[1], 1.15, (u - a - 0.3) / 0.35);
  return s + op(n * (0.75 + 0.25 * Math.sin(t * 5)), dash(q[0], q[1] + 50, q[0] - 118, WF - 52, GREY, 5)) + tag("مش شايف رجليه", 320, 262, nk(u, 9, "بيشوف"), RED, 38);
});
// 10: دراسة أيرلندا
shot(10, camPush(320, 580, 1.0, 1.05), function (u, d, t) {
  var a = cue(10, "كل"), b = cue(10, "ساعة"), c = cue(10, "ارتبطت"), k = clamp((u - a) / (b - a + 0.5)), h = Math.round(24 * k), dn = u > cue(10, "تلات"), s = lounge(t, { nosofa: 1 });
  s += tod(300, WF - 31, 1.25, t, { x: 1, f1: [96, 19, -40], f2: [104, 12, -46], a1: [50 + 8 * Math.sin(t * 3), 20], a2: [66, 34], ha: 6 + 3 * Math.sin(t * 2), mood: "calm", lg: [SPR, ease((u - c) / 0.4)] }) + tag("دراسة من أيرلندا، ٢٠٠٢", 320, 270, nk(u, 10, "دراسة"), INK, 30);
  s += pbub(320, 440, (u - a + 0.1) / 0.35, card(-250, -92, 500, 178) + pie(-166, -4, 62, k) + T(ar(h) + " ساعة", -30, -4, 34, INK, 900) + T("استخدام", -26, 38, 26, GREY, 800) + op(ease((u - c) / 0.35), arrow(56, -14, 102, -14, INK, 7) + T(dn ? "+٣ أيام" : "؟", 174, -4, 36, RED, 900) + T("تأخير", 176, 38, 26, GREY, 800)));
  return s;
});
// 11: الخطر
shot(11, camMove([320, 580, 1.0], [320, 610, 1.16]), function (u, d, t) {
  var k = ease(nk(u, 11, "والخطر")), s = lounge(t, { nosofa: 1 }) + babyW(250 + 40 * u, WF, 1.25, t, { mood: "worry", roll: t * 7 });
  return s + '<rect x="-700" y="-700" width="2040" height="2500" fill="#d8332a" opacity="' + f(k * (0.17 + 0.07 * Math.sin(t * 8))) + '"/>' + pbub(490, 440, k, warnSign(0, 0, 2.1, t));
});
// 12: ٩٠ سنتي في ثانية
shot(12, camPush(320, 600, 1.02, 1.05), function (u, d, t) {
  var a = cue(12, "تجري") - 0.1, k = ease((u - a) / 1.0), x = lerp(120, 470, k), r = ease(nk(u, 12, "تسعين")), s = lounge(t, { nosofa: 1 }), i;
  for (i = 0; i < 5; i++) s += op(Math.sin(k * 3.14), line(x - 170 - i % 2 * 30, 640 + i * 56, x - 290 - i * 14, 640 + i * 56, INK, 6));
  s += babyW(x, WF - 6, 0.95, t, { lean: 5 - 14 * Math.sin(k * 3.14), roll: x * 0.12, mood: k > 0.1 ? "worry" : "smile", w: 17, ph: t / 0.5 });
  s += op(r, R(110, 965, 420 * r, 44, "#f2cf5a", 3, 4)); for (i = 0; i <= 18 * r; i++) s += op(r, line(110 + i * 23.3, 965, 110 + i * 23.3, 965 + (i % 6 ? 12 : 22), INK, 2.6)); s += op(r, T("+٩٠ سم", 320, 1003, 30, INK, 900));
  return s + pbub(320, 410, nk(u, 12, "ثانية"), card(-170, -80, 340, 152) + pie(-96, -4, 54, clamp((u - cue(12, "ثانية")) / 0.45)) + T("ثانية واحدة", 58, 10, 36, RED, 900));
});
// 13: خبطة قبل ما الإيد توصل
shot(13, camMove([320, 600, 1.02], [350, 640, 1.14]), function (u, d, t) {
  var a = cue(13, "يخبط"), k = clamp((u - a + 0.35) / 0.45), im = u - a - 0.1, h = ease(nk(u, 13, "إيدك", 0.6)), x = lerp(210, 402, k * k) - (im > 0 ? 14 * Math.exp(-im * 4) * Math.abs(Math.sin(im * 12)) : 0), sh = im > 0 ? 6 * Math.exp(-im * 4) * Math.sin(im * 40) : 0, s = lounge(t, { nosofa: 1 });
  s += R(520 + sh, 640, 300, 30, WOOD3, 3, 6) + R(536 + sh, 670, 30, 265, "#8c6238", 3) + G(600 + sh, 640, 1, R(-22, -60, 44, 60, "#7fb0c9", 2.6, 8) + P_("M0 -60 C-6 -100 -30 -110 -40 -120 M0 -60 C4 -100 24 -110 34 -124", OLIVE, 6), sh);
  s += babyW(x, WF, 0.98, t, { lean: im > 0 ? 15 : 4, mood: im > 0 ? "cry" : "worry", roll: x * 0.1, w: im > 0 ? 3 : 16 });
  if (im > 0) s += op(1.2 - im / 1.6, G(528, 800, 1, star(0, 0, 52, "#f2cf5a", t * 30) + star(-14, -84, 26, ORANGE, -t * 40) + star(44, -76, 20, "#f2cf5a", t * 50)));
  return s + op(h, grab(-260, 640, [lerp(-60, 150, h), 690], 1.35, 4, 0.55)) + tag("ملحقتش!", 180, 520, nk(u, 13, "توصله."), RED, 38);
});
// 14: حافة السلم
shot(14, camMove([320, 560, 0.98], [335, 640, 1.08]), function (u, d, t) {
  var a = cue(14, "السلم،"), k = ease((u + 0.1) / Math.max(0.5, a)), n = ease(nk(u, 14, "أغلب")), Y = 800, s = xpaper("#d6e2ea") + stairs(400, Y); s += babyW(lerp(130, 285, k), Y - 14, 1.02, t, { rot: k * (4 + 2.4 * Math.sin(t * 5)), roll: k * 14, mood: "worry", w: 9, x: 1, sp: [SPR, n] });
  s += pbub(530, 560, nk(u, 14, "السلم،"), warnSign(0, 0, 1.7, t)); return s + tag("أغلب الإصابات من السلم", 320, 330, nk(u, 14, "إصابات"), RED, 36) + op(ease(nk(u, 14, "الوقوع")), P_("M430 730 C520 740 570 800 600 890", RED, 8, ' stroke-dasharray="16 12"') + P_("M578 872 L602 896 L616 864", RED, 8));
});
// 15: كندا
shot(15, camPush(320, 580, 1.0, 1.05), function (u, d, t) {
  var s = xpaper("#d6e2ea") + R(-700, WF, 2040, 800, FLR, 2.6) + op(ease(nk(u, 15, "كندا", 0.4)), flagCA(330, 370, 1.0, t)) + emptyW(330, WF, 1.25, t * 0.3);
  return s + banRing(330, 800, 138, nk(u, 15, "منعت")) + tag("٢٠٠٤", 518, 590, nk(u, 15, "ألفين"), RED, 48);
});
// 16: الأرض
shot(16, camMove([320, 600, 1.02], [320, 660, 1.14]), function (u, d, t) {
  var a = cue(16, "الأرض!") - 0.15, k = ease((u - 0.2) / 0.8), e = ease((u - a) / 0.35), s = lounge(t, { nosofa: 1 }); s += emptyW(lerp(420, 900, k), WF, 1.1, t * 2, 0) + E(290, FYT + 24, 290 * (0.3 + 0.7 * k), 40, "#8fb573", 3) + E(290, FYT + 24, 240 * (0.3 + 0.7 * k), 30, "#b9d29b", 2);
  s += tod(260, FYT - 31, 1.2, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [lerp(60, -30, e) + 10 * Math.sin(t * 8) * e, lerp(30, -60, e)], a2: [lerp(70, -50, e), lerp(40, -80, e)], ha: 4, mood: e > 0.4 ? "smile" : "calm" }) + ball(500, FYT - 22, 32, t * 20);
  return s + tag("الأرض!", 320, 440, (u - a) / 0.35, GRN, 58) + sparkle(320, 440, t, e, 6, 170);
});
// 17: الزحف والعضلات
shot(17, camMove([310, 640, 1.06], [330, 690, 1.2]), function (u, d, t) {
  var x = 190 + 22 * u, k = ease(nk(u, 17, "الزحف")), p = t / 1.1 * 6.283, A = 13 * Math.sin(p), s = lounge(t, { nosofa: 1 }), z = 1.32, y = FYT - z * 74, b = ease(nk(u, 17, "وضهره")), l = ease(nk(u, 17, "ورجليه.")), r = ease(nk(u, 17, "دراعاته")), g = '<circle cx="' + f(x + 60) + '" cy="780" r="270" fill="url(#glowW)" opacity="' + f(k) + '"/>';
  s += g + E(x + 50, FYT + 4, 170, 10, "#a98d62", 0, ' opacity=".5"') + tod(x, y, z, t, { lean: 74, na: 20, ha: -8, a1: [92 + A, 88 + A], a2: [88 - A, 84 - A], l1: [82 - A, 176, 96], l2: [82 + A, 176, 96], mood: "smile", x: k > 0.5 ? 1 : 0, sp: [SPG, b], lg: [SPG, l], mus: { belly: k * 0.6, back: b, leg: l } });
  s += op(r * (0.8 + 0.2 * Math.sin(t * 5)), line(TL.S[0], TL.S[1] + 24, TL.h1[0], TL.h1[1] - 14, SPG, 26, ' opacity=".5"')); return s + lb(TL.S[0] + 4, TL.S[1] + 70, 500, 960, "الدراعات", GRN, r, 30) + lb(x + 70, y - 44, 170, 560, "الضهر", GRN, b, 30) + lb(x + 6, y + 50, 175, 1005, "الرجلين", GRN, l, 30);
});
// 18: يشد نفسه على الكنبة
shot(18, camPush(320, 620, 1.08, 1.18), function (u, d, t) {
  var k = ease((u - cue(18, "ويشد") + 0.1) / 1.1), s = sofaF(t); s += fv(320, FYT, 1.02, t, { back: 1, sq: 0.75 * (1 - k), hl: [222, 712], hr: [418, 712], hr_: 4 * Math.sin(t * 2) });
  return s + op(1 - ease((u - cue(18, "ويشد")) / 0.3), ring(220, 712, 34, t, ease(nk(u, 18, "هيمسك"))) + ring(420, 712, 34, t, ease(nk(u, 18, "هيمسك")))) + arrow(520, 880, 520, 700 - 8 * Math.sin(t * 6), GRN, 12, k) + check(520, 610, nk(u, 18, "يقف."));
});
// 19: خطوة بالجنب ونقل الوزن
shot(19, camMove([320, 620, 1.06], [330, 640, 1.14]), function (u, d, t) {
  var c = cue(19, "خطوة"), n = cue(19, "ينقل"), m = ease((u - c) / 0.6), m2 = ease((u - n) / 0.6), X = 270 + 50 * m + 50 * m2, mv = Math.sin(m * 3.14) + Math.sin(m2 * 3.14), wt = 0.5 + 0.5 * Math.sin((u - n) * 3.2), e = ease((u - n + 0.1) / 0.3), s = sofaF(t);
  s += fv(X, FYT, 1.02, t, { back: 1, x: 1, sp: [SPG, 1], side: 15 * mv, w: mv > 0.05 ? 12 : 0, ph: m + m2, hl: [X - 98, 712], hr: [X + 98, 712], hx: 14 * (wt - 0.5) * e });
  s += op(1 - e, arrow(X + 60, 985, X + 190, 985, GRN, 13, m)); return s + op(e, [-1, 1].map(function (q) { var v = q < 0 ? 1 - wt : wt; return glowC(X + q * 30, 920, 40 + 50 * v, "glowW", v) + op(0.25 + 0.75 * v, arrow(X + q * 78, 800, X + q * 78, 830 + 70 * v, GRN, 8 + 10 * v)); }).join("")) + tag("وزنه بينقل", 320, 440, nk(u, 19, "وزنه"), GRN, 36);
});
// 20: وقعة بسيطة
shot(20, camMove([330, 680, 1.12], [330, 720, 1.26]), function (u, d, t) {
  var g = cue(20, "ويقوم،") + 0.15, k = u < g ? clamp((u - 0.2) / 0.4) : 1 - ease((u - g) / 0.6), k2 = k * k, im = u - 0.6, up = u > g + 0.6, s = lounge(t, { nosofa: 1 }), D = dad(130, 890, 1, t, { mood: up ? "laugh" : "smile", tilt: 6, h1: [214, up ? 700 + 16 * Math.sin(t * 9) : 812], h2: [238, up ? 700 - 16 * Math.sin(t * 9) : 800], legs: KNEEL, a1: up ? -60 : 0, a2: up ? -60 : 0 });
  s += D.back + D.front + (up ? stT(430, FYT, 0.95, t, { flip: 1, lean: 5 * Math.sin(t * 4), a1: [-10 + 10 * Math.sin(t * 4), -30], a2: [190, 214], mood: "smile", w: 8 }) : fallT(430, FYT, 0.95, t, k2, { flip: 1, mood: k > 0.4 ? "worry" : "smile" }));
  if (im > 0 && im < 0.8) s += op(1 - im / 0.8, [-1, 1].map(function (q) { return circle(446 + q * (80 + im * 60), 922 - im * 20, 14 + im * 10, "#f8f2e4", false, 2.2); }).join(""));
  return s + tag("بيتعلم التوازن", 330, 510, nk(u, 20, "بتعلّمه"), GRN, 34) + check(540, 610, nk(u, 20, "التوازن."));
});
// 21: الاتنين طبيعي
shot(21, camPush(320, 580, 1.02, 1.06), function (u, d, t) {
  var b = ease((u - cue(21, "وأطفال") + 0.1) / 0.35), c = nk(u, 21, "طبيعي."), s = lounge(t, { nosofa: 1 }), page = function (x, m, k) { return pbub(x, 390, k, card(-92, -88, 184, 172) + R(-92, -88, 184, 46, ORANGE, 2.6, 12) + T(ar(m), 0, 28, 76, INK, 900) + T("شهر", 0, 66, 30, INK, 800)); };
  s += stT(170, FYT, 0.98, t, { w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }) + op(0.3 + 0.7 * b, stT(480, FYT, 0.98, t + 0.35, { kid: KID2, w: 17, a1: [-10, -40], a2: [190, 220], mood: "smile" }));
  return s + page(170, 11, nk(u, 21, "قبل")) + page(480, 18, nk(u, 21, "سنة")) + check(170, 540, c) + check(480, 540, c - 0.3);
});
// 22: دكتور أطفال
shot(22, function (u, d) { var k = ease((u - cue(22, "اسأل") + 0.2) / 0.5); return [320, lerp(560, 640, k), lerp(1.0, 1.12, k)]; }, function (u, d, t) {
  var a = cue(22, "اسأل") - 0.15, e = ease((u - a) / 0.35), s = "", nn = Math.min(18, Math.round(lerp(12, 18, clamp(u / (cue(22, "ونص") + 0.2)))));
  if (e < 1) s += lounge(t, { nosofa: 1 }) + tod(330, FYT - 31, 1.05, t, { f1: [96, 19, -40], f2: [104, 12, -46], a1: [60 + 6 * Math.sin(t * 3), 30], a2: [70, 40], ha: 6, mood: "calm" }) + ball(530, FYT - 26, 28, 0) + pbub(320, 390, (u + 0.05) / 0.35, card(-120, -120, 240, 230) + R(-120, -120, 240, 60, ORANGE, 2.6, 14) + T(ar(nn), 0, 30, 100, nn === 18 ? RED : INK, 900) + T("شهر", 0, 84, 40, INK, 800)) + pbub(540, 520, nk(u, 22, "لوحده،"), warnSign(0, 0, 1.1, t));
  if (e > 0) {
    var z = '<rect x="-700" y="-700" width="2040" height="2500" fill="#dbe7e4"/>' + R(-700, FYT, 2040, 900, "#b9ccc8", 2.6) + R(410, 300, 180, 210, "#f8f2e4", 3, 6) + fv(500, 494, 0.42, 0, {}) + line(424, 494, 576, 494, INK, 2.4); for (var i = 0; i < 6; i++) z += line(424, 330 + i * 28, i % 2 ? 436 : 446, 330 + i * 28, INK, 2.4);
    z += R(330, 800, 330, 34, "#8fb0cf", 3, 10) + R(352, 834, 22, 100, GREY, 2.6) + R(610, 834, 22, 100, GREY, 2.6); var kid = tod(478, 800 - 0.78 * 24, 0.78, t, { flip: 1, l1: [18, 84 + 8 * Math.sin(t * 4)], l2: [12, 80 - 8 * Math.sin(t * 4)], a1: [70, 40], a2: [76, 50], ha: 4, mood: "smile" }), hx = 424 + 4 * Math.sin(t * 3), D = doctor(286, 700, t, { mood: "smile", tilt: 8, h1: [hx - 34, 690], h2: [400, 620], a1: 6, a2: -20 });
    z += D.back + kid + P_("M306 590 C330 700 370 760 " + f(hx) + " 706", "#36424a", 6) + D.front + circle(hx + 6, 706, 13, "#c9d6d2", false, 3) + tag("دكتور أطفال", 200, 330, nk(u, 22, "الدكتور."), BLUE, 34); s += op(e, z);
  }
  return s;
});

// 23: كل حاجة في وقتها
shot(23, function (u, d) { var k = ease((u - cue(23, "وهيمشي") + 0.25) / 0.6); return [320, lerp(570, 610, k), lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var a = cue(23, "وهيمشي") - 0.25, e = ease((u - a) / 0.4), s = "", c1 = nk(u, 23, "يزحف"), c2 = nk(u, 23, "ويقف"), c3 = nk(u, 23, "ويقع،");
  if (e < 1) { s += xpaper("#cfe0b8") + pbub(320, 330, (u - 0.05) / 0.35, wallClock(0, 0, 84, t, 1.2)); [[c1, "يزحف"], [c2, "يقف"], [c3, "يقع"]].forEach(function (q, i) { var x = 14 + i * 206; s += op(ease(q[0]), card(x, 500, 196, 330, "#f8f2e4") + T(q[1], x + 98, 806, 40, GRN, 900)); });
    s += op(ease(c1), tod(76, 720 - 0.6 * 74, 0.6, t, { lean: 74, na: 20, ha: -8, a1: [92, 88], a2: [84, 80], l1: [82, 176, 96], l2: [90, 176, 96], mood: "smile" })) + op(ease(c2), stT(314, 740, 0.62, t, { a1: [-10, -40], a2: [190, 220], lean: 3 * Math.sin(t * 4), mood: "smile" })) + op(ease(c3), fallT(516, 740, 0.66, t, 1, { mood: "smile" })); }
  if (e > 0) { var z = sofaF(t), k = clamp((u - a) / (d - a + 0.3)); z += '<circle cx="320" cy="660" r="330" fill="url(#glowW)" opacity=".55"/>' + fv(320, lerp(930, 985, k), lerp(1.2, 1.5, k), t, { x: 1, sp: [SPG, 1], w: 17, mood: "smile" }); for (var i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1); z += op(Math.sin(p * 3.14), heart(80 + i * 96, 520 - p * 220, 0.9, i % 2 ? "#e0424b" : "#f08a7a")); } s += op(e, z); }
  return s;
});
