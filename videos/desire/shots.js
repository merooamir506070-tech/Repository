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
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<circle cx="14" cy="-494" r="7" fill="#f0a58e"/>';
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
  if (o.bigN) body += '<path d="M38 -394 C46 -392 49 -384 55 -374 C57 -367 50 -364 40 -366 Z" fill="' + SKINB + '"/><path d="M38.5 -394 C46 -392 49 -384 55 -374 C57 -367 50 -364 40 -366" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  body += (o.shut ? '<path d="M18 -384 q6 5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' : circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2)) + line(14, -398, 32, -400, HAIRS, 2.6);
  if (o.worry) body += '<path d="M23 -355 q6 -7 13 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + line(16, -396, 31, -404, HAIRS, 3);
  else if (o.yawn) body += E(30, -357, 6, 5 + 4 * o.yawn, "#7a3a30", 1.8);
  else if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<circle cx="18" cy="-366" r="7" fill="#f0a58e" opacity=".7"/>';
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
// شخصيات الفيديو ده: المريض، والشاب بتاع برلين، وجاك جوزيف
var WHO = {   // الزوج: راجل جديد غير زيزو
  hub: { sh: "#4f7f6b", shD: "#3b6353", pa: "#5a5a66", paD: "#474752", hair: "#3b271c", beard: 1 }
};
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
  var C = WHO[o.who], HC = C ? C.hair : HAIRC, fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0.2);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (o.bigN) g += '<path d="M12.4 -4.4 C15.5 -4.4 17 -1.4 ' + f(16 + 4.5 * o.bigN) + ' 3 C' + f(16.5 + 4.6 * o.bigN) + ' 5.6 16 6 13 5.4 Z" fill="' + sk + '" stroke="none"/><path d="M12.6 -5 C15.5 -4.4 17 -1.4 ' + f(16 + 4.5 * o.bigN) + ' 3 C' + f(16.5 + 4.6 * o.bigN) + ' 5.6 16 6 13.4 5.6" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  if (C && C.beard) g += '<path d="M-1.5 5 C-1 10 3 14 7 14 C11 14 13.4 11.4 13.4 8.6 C11.6 9.6 9.6 9 8.6 7 C6 8.6 2 8 0.6 4.6 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width=".7"/>' + '<path d="M9.4 5.6 q2.4 -1.6 4.6 0.2" stroke="' + HC + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>';
  if (C && C.must) g += '<path d="M9.5 6.4 C11 4.4 13.5 4.6 15.4 6.8 C13.6 7.2 11.5 7.4 9.5 6.4 Z" fill="' + HC + '" stroke="' + INK + '" stroke-width=".6"/>';
  if (C && C.cap && !o.noCap) g += '<path d="M-12 -7 C-13 -17 -4 -21 4 -19 C10 -18 13 -14 13 -10 Z" fill="#6b6258" stroke="' + INK + '" stroke-width="1.3"/><path d="M8 -11.5 L19 -8.5 L12 -8 Z" fill="#544c44" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
  if (o.mask) g += '<path d="M7 1.6 L16.8 1.8 C17.4 6 16 10 12.5 13.4 C9 13.6 6 12 4.6 9.6 Z" fill="#a9d3d0" stroke="' + INK + '" stroke-width="1.1"/><path d="M7 1.8 L0 0 M5 9.4 L-1 4" stroke="' + INK + '" stroke-width=".8"/><path d="M8 5 h8 M8 8 h7" stroke="' + INK + '" stroke-width=".5" opacity=".5"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var C = WHO[o.who], J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : C ? C.sh : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = C ? C.pa : fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : C ? C.shD : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = C ? C.paD : fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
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
  if (!o.coat && !nw) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0.2);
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
// «ليه مراتك ممكن ترفضك النهارده»: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والنص (320, 522).
// الست رقم ٣ = w3()، والزوج = person() who "hub". سطور الهرمونات كلها على رسمة واحدة: chart().
var FY = 930, SKINB = "#e9b896", ES = "#d9642f", PR = "#3f74a8", HRT = "#c8474f", WALL = "#e9dfc6", WS = 1.28, MS2 = 3.9, HIP = 571;
function K(u, a, d) { return ease((u - a) / (d || 0.6)); }
function stroke(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function hatchBox(o) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity="' + (o || .15) + '"/>'; }
function roomW(col, t) { return paper() + R(-600, -600, 1840, 600 + FY, col, 0) + hatchBox(.13) + R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".4"/>' + line(-600, FY, 1240, FY, INK, 3) + R(-600, FY - 22, 1840, 22, "#d8c9a6", 2); }
function pose(b, o) { var r = {}, k; for (k in POSE[b]) r[k] = POSE[b][k]; for (k in o || {}) r[k] = o[k]; return r; }
function reach(P, Tg) { var J = joints(P), S = J.S, dx = Tg[0] - S[0], dy = Tg[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI, c = (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, E1 = add(S, a0 + al, LEN.ua), o = {}; for (var k in P) o[k] = P[k]; o.ua1 = a0 + al; o.fa1 = Math.atan2(Tg[1] - E1[1], Tg[0] - E1[0]) * 180 / Math.PI; return o; }
// الزوج عند x، وشه شمال لو flip، وإيده عند نقطة W في العالم
function man(x, t, o) { o = o || {}; var fl = o.flip === false ? 1 : -1, P = pose("STAND", { hd: (o.hd || 0) + 2 * Math.sin(t * 1.7) }); if (o.to) P = reach(P, [(o.to[0] - x) / MS2 * fl, (o.to[1] - HIP) / MS2]); return person(x, HIP, MS2, P, { who: "hub", flip: fl < 0, eyes: o.eyes, mouth: o.mouth }); }
// الست واقفة عند x، والإيد عند نقطة في العالم
function wife(x, t, o) { o = o || {}; var q = { stand: 1 }, k; for (k in o) q[k] = o[k]; var m = o.flip ? -1 : 1; if (o.to) q.hand = [(o.to[0] - x) / WS * m, (o.to[1] - 945) / WS]; var g = w3(x, 945, WS, t, q); return o.flip ? flip(x, g) : g; }
// ══ الست رقم ٣ ══ o: smile, worry, shut, yawn, kneel (متربعة على الكنبة)، hand مكان إيدها (إحداثيات محلية)
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function w3(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, dy = o.kneel ? 182 : 0;
  if (o.kneel) g += limb3([[-6, -66], [92, -30], [-30, -16]], TRD, 40) + E(-44, -12, 22, 11, SNK, 2) + limb3([[0, -60], [100, -26], [-20, -14]], TR, 40) + E(-34, -10, 22, 11, SNK, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, INK, 1.4, ' opacity=".4"');
  }
  var u = limb3([[-6, -388], [-18, -310], [o.kneel ? 24 : -4, -240]], SWTD, 22) + circle(o.kneel ? 30 : -2, -234, 10, SKINB, false, 1.8);
  u += shape("M-28 -400 Q2 -414 32 -400 L42 -226 Q2 -212 -42 -222 Z", SWT, true, 2.4) + stroke("M-41 -238 Q2 -228 41 -242", INK, 1.8);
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
  h += (o.shut ? stroke("M23 -485 q7 6 14 0", INK, 2.6) : '<ellipse cx="30" cy="-484" rx="3.6" ry="' + f(4.4 * bl) + '" fill="' + INK + '"/>' + line(32, -489, 38, -492, INK, 1.6)) + (o.worry ? "" : line(22, -498, 40, -500, HR4D, 2.6));
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.yawn) h += E(33, -456, 6, 4 + 5 * o.yawn, "#7a3a30", 1.8);
  else if (o.worry) h += stroke("M26 -453 q6 -7 13 -1", "#b8434f", 3);
  else if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  var H = o.hand || [36, -226], sx = 12, sy = -386, hx = H[0], hy = H[1] - dy, L1 = 84, dx = hx - sx, dz = hy - sy, dd = Math.max(1, Math.hypot(dx, dz)), of = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = (sx + hx) / 2 - dz / dd * of, ey = (sy + hy) / 2 + dx / dd * of;
  if (ey < (sy + hy) / 2) { ex = (sx + hx) / 2 + dz / dd * of; ey = (sy + hy) / 2 - dx / dd * of; }
  u += h + limb3([[sx, sy], [ex, ey], [hx, hy]], SWT, 22) + circle(hx, hy, 11, SKINB, false, 2);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '<g transform="translate(0 ' + f(dy + b) + ')">' + u + '</g></g>';
}
function calen(x, y, s, txt, t, fl) { var g = R(-62, -58, 124, 132, "#f8f2e4", 3, 8) + R(-62, -58, 124, 34, ORANGE, 3, 8) + circle(-30, -58, 6, INK, false, 0) + circle(30, -58, 6, INK, false, 0) + T(txt, 0, 44, 58, INK, 900); if (fl != null) g += '<g transform="translate(0 -24) scale(1 ' + f(Math.cos(fl * Math.PI)) + ')">' + R(-58, 0, 116, 94, "#fffaf0", 2.2, 3) + '</g>'; return G(x, y, s, g); }
function sofa(x, y) { return R(x - 220, y - 250, 440, 190, "#7d9a96", 3, 34) + R(x - 220, y - 250, 440, 190, "url(#hatch)", 0, 34) + R(x - 235, y - 112, 470, 82, "#92ada8", 3, 20) + R(x - 262, y - 180, 62, 156, "#6d8985", 3, 24) + R(x + 200, y - 180, 62, 156, "#6d8985", 3, 24) + R(x - 220, y - 26, 20, 28, WOOD, 2.4) + R(x + 200, y - 26, 20, 28, WOOD, 2.4); }
function plant(x, y, t) { var g = ""; for (var i = -2; i <= 2; i++) g += '<g transform="rotate(' + f(i * 22 + 3 * Math.sin(t * 1.5 + i)) + ')">' + shape("M0 0 C-22 -50 -16 -100 0 -130 C16 -100 22 -50 0 0 Z", OLIVE, true, 2.4) + '</g>'; return G(x, y - 76, 1, g) + shape("M" + (x - 38) + " " + (y - 80) + " H" + (x + 38) + " L" + (x + 28) + " " + y + " H" + (x - 28) + " Z", "#b9773f", true, 2.6); }
function frameP(x, y) { return R(x - 52, y - 64, 104, 128, WOOD, 3, 4) + R(x - 40, y - 52, 80, 104, "#dfe9ee", 2) + heart(x, y + 4, 1.1, HRT); }
function rise(x, y, w, h, t, n, col) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.32 + i / n) % 1; s += op(Math.sin(p * Math.PI), heart(x + w * Math.sin(i * 2.4) + 10 * Math.sin(t * 2 + i), y - h * p, 0.55 + 0.35 * ((i * 7) % 3) / 2, col || HRT)); } return s; }
function mol(x, y, s, col, t) { var hexa = function (a, b) { var P = []; for (var i = 0; i < 6; i++) { var q = Math.PI / 6 + i * Math.PI / 3; P.push([a + 20 * Math.cos(q), b + 20 * Math.sin(q)]); } return shape(poly(P) + " Z", col, false, 2.6); }; return G(x, y, s, hexa(-17, 0) + hexa(17.6, 0) + hexa(34.9, -30) + circle(-46, 14, 7, col, false, 2.2) + line(-34, 10, -40, 13, INK, 2.4), 8 * Math.sin(t * 1.3 + x)); }
function flash(x, y, s, t, a) { return G(x, y, s * (0.85 + 0.2 * Math.sin(t * 9 + x)), shape("M6 -34 L-16 6 L-2 6 L-8 34 L18 -8 L3 -8 L12 -34 Z", "#f0b429", false, 2.6), a || 0); }
function cloudG(x, y, s, col) { return G(x, y, s, shape("M-80 30 C-120 30 -118 -22 -76 -22 C-70 -64 -10 -70 4 -40 C30 -66 84 -44 74 -6 C112 -6 110 30 76 30 Z", col, true, 3)); }
function bulb(x, y, on) { return line(x, -200, x, y - 40, INK, 4) + (on ? '<circle cx="' + x + '" cy="' + y + '" r="' + f(130 * on) + '" fill="url(#glowW)"/>' : "") + shape("M" + (x - 50) + " " + (y) + " L" + (x - 22) + " " + (y - 42) + " H" + (x + 22) + " L" + (x + 50) + " " + y + " Z", "#c98f4a", true, 2.8) + circle(x, y + 8, 14, on ? "#fff0b0" : "#8b8478", false, 2.4); }
function dimR(k) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="#141a2c" opacity="' + f(k) + '"/>'; }

// ══ رسمة الدورة المشتركة ══
var CE = [[1, .12], [4, .13], [8, .38], [11, .78], [13, 1], [14.5, .62], [16, .36], [19, .5], [21, .58], [24, .4], [27, .15], [28, .12]];
var CP = [[1, .05], [13, .05], [15, .16], [18, .62], [21, .92], [23, .78], [26, .26], [28, .06]];
function cv(C, d) {
  var n = C.length, i = 0, S = [], M = [], k; if (d <= C[0][0]) return C[0][1]; if (d >= C[n - 1][0]) return C[n - 1][1];
  for (k = 0; k < n - 1; k++) S.push((C[k + 1][1] - C[k][1]) / (C[k + 1][0] - C[k][0]));
  for (k = 0; k < n; k++) M.push(k === 0 || k === n - 1 || S[k - 1] * S[k] <= 0 ? 0 : 2 * S[k - 1] * S[k] / (S[k - 1] + S[k]));
  while (d > C[i + 1][0]) i++; var h = C[i + 1][0] - C[i][0], q = (d - C[i][0]) / h, q2 = q * q, q3 = q2 * q;
  return (2 * q3 - 3 * q2 + 1) * C[i][1] + (q3 - 2 * q2 + q) * h * M[i] + (3 * q2 - 2 * q3) * C[i + 1][1] + (q3 - q2) * h * M[i + 1];
}
var X0 = 78, X1 = 562, Y0 = 640, YH = 330;
function cx(d) { return lerp(X0, X1, (d - 1) / 27); }
function cy(C, d) { return Y0 - 14 - YH * cv(C, d); }
function curve(C, a, b, col, t, fade) {
  if (b <= a) return ""; var P = [], i, n = 70; for (i = 0; i <= n; i++) { var d = lerp(a, b, i / n); P.push([cx(d), cy(C, d) + 2.5 * Math.sin(t * 3 + d * 0.9)]); }
  var L_ = poly(P); return '<path d="' + L_ + ' L' + f(cx(b)) + ' ' + Y0 + ' L' + f(cx(a)) + ' ' + Y0 + ' Z" fill="' + col + '" opacity="' + (fade ? .06 : .2) + '"/>' + (fade ? stroke(L_, col, 4, ' opacity=".35" stroke-dasharray="4 12"') : stroke(L_, INK, 13) + stroke(L_, col, 8));
}
function bust(x, y, r, t, o) { var s = r / 62; return circle(x, y, r + 5, INK, false, 0) + clipD("M" + (x - r) + " " + y + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + " 0 Z", R(x - r, y - r, 2 * r, 2 * r, "#dfe6dc", 0) + (o.back || "") + w3(x - 6 * s, y + 480 * s, s, t, { stand: 1, smile: o.smile, worry: o.worry, shut: o.shut, hand: [30, -330] })) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'; }
function meter(x, y, w, k, t) { k = clamp(k); var b = 1 + 0.07 * Math.sin(t * (3 + 5 * k)); return T("الرغبة", x + w / 2, y - 46, 30, INK, 900, "middle") + R(x, y - 14, w, 34, "#efe6d2", 3, 17) + (k > .03 ? R(x, y - 14, Math.max(34, w * k), 34, HRT, 3, 17) : "") + heart(x + Math.max(20, w * k), y + 5, (1.1 + 0.5 * k) * b, HRT); }
// o: d اليوم الحالي، eTo/pTo لحد فين مرسوم، mode 'all' مرسوم كله، desire، face
function chart(t, o) {
  var s = paper() + card(30, 220, 580, 505), i, d = o.d == null ? 0 : o.d;
  for (i = 0; i < 4; i++) s += line(X0, Y0 - 90 * (i + 1), X1, Y0 - 90 * (i + 1), "#d8ccb2", 1.6);
  s += line(X0 - 14, Y0, X1 + 16, Y0, INK, 3.4) + line(X0 - 14, Y0, X0 - 14, 262, INK, 3.4);
  if (o.band) s += '<rect x="' + f(cx(o.band[0])) + '" y="262" width="' + f(cx(o.band[1]) - cx(o.band[0])) + '" height="' + (Y0 - 262) + '" fill="#f2cf73" opacity="' + f(.35 + .12 * Math.sin(t * 3)) + '"/>';
  if (o.ghost !== 0) s += curve(CP, 1, 28, PR, t, 1) + curve(CE, 1, 28, ES, t, 1);
  s += curve(CP, 1, o.pTo == null ? d : o.pTo, PR, t) + curve(CE, 1, o.eTo == null ? d : o.eTo, ES, t);
  for (i = 1; i <= 28; i++) { var on = d && i <= d + .3; s += R(cx(i) - 7.4, Y0 + 14, 14.8, 24, i <= 5 ? (on ? "#c8474f" : "#e5b9b4") : on ? "#d9b34a" : "#efe6d2", 1.6, 3); }
  [1, 7, 14, 21, 28].forEach(function (q) { s += T(ar(q), cx(q), Y0 + 70, 26, INK, 800); });
  if (d) { s += line(cx(d), 262, cx(d), Y0, INK, 2.4, ' stroke-dasharray="6 7"') + [[CP, PR], [CE, ES]].map(function (q) { return circle(cx(d), cy(q[0], d), 13 + 2 * Math.sin(t * 6), q[1], false, 3.4); }).join(""); }
  if (o.desire != null) s += bust(130, 880, 88, t, o.face || {}) + meter(260, 905, 310, o.desire, t);
  return s;
}
function names(k1, k2) { return tag("الإستروجين", 180, 170, k1, ES, 32) + tag("البروجسترون", 450, 170, k2, PR, 32); }

// ══════════════ المشاهد ══════════════
// 0: في السرير (منظور من فوق): النهارده مدياله ضهرها، وبعد كام يوم هي اللي بتلف وتمسك إيده
function bedTop(t, mid, warm) {
  var s = R(-600, -600, 1840, 2400, "#b99a6c", 0) + hatchBox(.2), i, b = 4 * Math.sin(t * 1.6);
  s += R(8, 150, 624, 96, "#8a5f3a", 4, 26) + R(26, 168, 588, 60, "#a37547", 2.4, 16) + R(22, 232, 596, 1100, "#f4efe0", 4, 18);
  s += [170, 470].map(function (x) { return R(x - 136, 262, 272, 250, "#dfe9ee", 3.4, 46) + stroke("M" + (x - 104) + " 300 q20 14 14 40 M" + (x + 104) + " 300 q-20 14 -14 40 M" + (x - 104) + " 478 q22 -10 18 -34", "#a9bcc6", 3); }).join("") + mid;
  s += '<path d="M14 ' + f(664 + b) + ' C120 ' + f(636 - b) + ' 220 ' + f(652 + b) + ' 320 ' + f(676 - b) + ' C430 ' + f(650 + b) + ' 530 ' + f(640 - b) + ' 626 ' + f(664 + b) + ' L640 1400 L0 1400 Z" fill="#8d7aa8" stroke="' + INK + '" stroke-width="4"/>';
  s += '<path d="M14 ' + f(664 + b) + ' C120 ' + f(636 - b) + ' 220 ' + f(652 + b) + ' 320 ' + f(676 - b) + ' C430 ' + f(650 + b) + ' 530 ' + f(640 - b) + ' 626 ' + f(664 + b) + ' L630 724 C520 700 430 712 320 738 C220 712 120 698 10 724 Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 9; i++) s += heart(70 + (i % 3) * 250 + (Math.floor(i / 3) % 2) * -40 + 20, 800 + Math.floor(i / 3) * 95, .8, "#a493bd");
  return s + stroke("M150 750 C190 860 170 960 200 1060 M470 750 C440 860 470 960 440 1060 M320 745 C316 860 326 960 320 1080", INK, 2.4, ' opacity=".35"');
}
shot(0, camMove([320, 522, .96], [320, 510, 1.0]), function (u, d, t) {
  var M = d * 0.43, k = K(u, M + .1, .5), dy = Math.max(0, Math.min(3.99, (u - M + .3) / .2)), q = lerp(-1, 1, k), h = K(u, M + .45, .5), HS = 4.6, mx = 482, hy = 772, br = 2 * Math.sin(t * 1.6);
  if (Math.abs(q) < .08) q = q < 0 ? -.08 : .08;
  var wx = 172, hand = [lerp(400, 338, h), lerp(610, 602, h)], P = pose("STAND", { hd: 2 + 2 * Math.sin(t * 1.5) }); P = reach(P, [-(hand[0] + 12 - mx) / HS, (hand[1] - hy) / HS]);
  var W = w3(0, 0, 1.52, t, { shut: k < .5, worry: k < .5, smile: k >= .5, hand: k < .5 ? [46, -372] : [lerp(60, (hand[0] - 10 - wx) / 1.52, h), lerp(-340, (hand[1] + 6 - 1130) / 1.52, h)] });
  var s = bedTop(t, person(mx, hy + br, HS, P, { who: "hub", flip: 1 }) + '<g transform="translate(' + wx + ' 1130) scale(' + f(q) + ' 1)">' + W + '</g>');
  s += dimR(lerp(.24, .0, k)) + calen(320, 178, 1.0, ar(4 + Math.floor(dy)), t, k > 0 && k < 1 ? (dy % 1) : null);
  if (u < M + .1) s += tag("النهارده", 320, 62, (u - .2) / .3, "#6b6258", 34) + qMark(560, 300, (u - .6) / .3, t, .6);
  else s += tag("بعد كام يوم", 320, 62, (u - M - .1) / .3, HRT, 34) + op(h, rise(328, 560, 46, 230, t, 6));
  return s;
});
// 1: إيه اللي اتغير؟
shot(1, camMove([320, 530, 1.02], [320, 480, 1.14]), function (u, d, t) {
  var s = roomW(WALL, t), i; for (i = 0; i < 5; i++) { var p = (t * .5 + i / 5) % 1; s += op(Math.sin(p * Math.PI) * 1.4, G(lerp(620, 20, p), 330 + 90 * Math.sin(i * 2.2 + p * 5), .75, calen(0, 0, 1, ar(4 + i), t), 24 * Math.sin(t * 2 + i))); }
  return s + man(320, t, { flip: false, to: [352 + 6 * Math.sin(t * 9), 262], hd: -10 }) + qMark(500, 260, (u - .1) / .3, t, 1) + qMark(140, 330, (u - .35) / .3, t, .7) + qMark(530, 520, (u - .5) / .3, t, .6);
});
// 2: الدورة، ٢٨ يوم
shot(2, camMove([320, 520, .96], [320, 520, 1.04]), function (u, d, t) {
  var s = paper(), n = clamp((u - .3) / (d * .72)) * 28, i; s += circle(320, 510, 292, "#f8f2e4", false, 3) + circle(320, 510, 222, "#e6e3cf", true, 3);
  s += clipD("M98 510 a222 222 0 1 0 444 0 a222 222 0 1 0 -444 0 Z", w3(300, 940, 1.12, t, { stand: 1, smile: 1, hand: [58, -330] }));
  s += '<circle cx="320" cy="510" r="222" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 28; i++) { var a = -Math.PI / 2 + i / 28 * 6.2832, on = i < n; s += circle(320 + 257 * Math.cos(a), 510 + 257 * Math.sin(a), on ? 25 : 21, on ? (i < 5 ? "#c8474f" : i > 10 && i < 15 ? "#e9a23b" : "#8fa8a0") : "#efe6d2", false, 2.4) + T(ar(i + 1), 320 + 257 * Math.cos(a), 519 + 257 * Math.sin(a), 24, on ? "#fff" : "#8b8274", 800); }
  return s + tag("حوالي ٢٨ يوم", 320, 900, (u - d * .55) / .4, ORANGE, 44) + tag("دورة الشهر", 320, 140, (u - .5) / .4, INK, 36);
});
// 3: هرمونين زي الموج
shot(3, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = clamp((u - .5) / (d * .75)) * 28, s = chart(t, { ghost: 0, eTo: Math.max(1, k), pTo: Math.max(1, k) }) + names((u - .9) / .4, (u - 1.3) / .4), i, j;
  for (j = 0; j < 2; j++) { var P = []; for (i = 0; i <= 40; i++) P.push([i * 19 - 60, 850 + j * 50 + 26 * Math.sin(i * .42 + t * (2.4 - j * .7) + j * 2)]); s += '<path d="' + poly(P) + ' L720 1300 L-60 1300 Z" fill="' + (j ? PR : ES) + '" opacity=".75"/>' + stroke(poly(P), INK, 3.4); }
  return s + G(320, 838 + 26 * Math.sin(16 * .42 + t * 2.4 + 1), 1, shape("M-60 -10 H60 L40 24 H-40 Z", WOOD, true, 3) + line(0, -10, 0, -92, INK, 5) + shape("M6 -90 L52 -24 H6 Z", "#f8f2e4", false, 2.6), 8 * Math.cos(t * 2.4));
});
// 4 و5: كل هرمون لوحده
function hormone(u, d, t, col, name, up) {
  var k = K(u, d * .45, 1.0), s = roomW(up ? "#f1dfc2" : "#d5dfe6", t), i; s += up ? sunS(520, 210, 52, t) : circle(520, 210, 54, "#f4efdc", false, 3) + circle(544, 194, 46, "#d5dfe6", false, 0) + star(420, 190, 12, "#f4efdc", 0) + star(600, 320, 10, "#f4efdc", 0);
  s += wife(190, t, up ? { smile: 1, hand: [40, -400] } : { shut: 1, hand: [34, -330] });
  for (i = 0; i < 7; i++) { var p = (t * .22 + i / 7) % 1; s += op(Math.sin(p * Math.PI) * 1.5, mol(330 + 120 * Math.sin(i * 1.9 + p * 2), lerp(up ? 860 : 330, up ? 330 : 860, p), .85, col, t)); }
  var v = up ? lerp(.25, .92, k) : lerp(.8, .25, k), hh = 420; s += R(505, 420, 74, hh, "#f8f2e4", 3.4, 37) + R(505, 420 + hh * (1 - v), 74, hh * v, HRT, 3, 37) + heart(542, 420 + hh * (1 - v), 2 * (1 + .08 * Math.sin(t * (up ? 8 : 3))), HRT) + T("الرغبة", 542, 890, 34, INK, 900);
  s += arrow(470, up ? 700 : 560, 470, up ? 560 : 700, col, 9, K(u, d * .5, .6));
  return s + tag(name, 250, 145, (u - .5) / .35, col, 46);
}
shot(4, camMove([320, 530, 1.0], [330, 520, 1.07]), function (u, d, t) { return hormone(u, d, t, ES, "الإستروجين", 1); });
shot(5, camMove([330, 520, 1.07], [320, 530, 1.0]), function (u, d, t) { return hormone(u, d, t, PR, "البروجسترون", 0); });
// 6: أول أيام الدورة
shot(6, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(1, 4, clamp(u / d)), s = chart(t, { d: q, band: [1, 5.5], desire: .16, face: { shut: 1, worry: 1 } });
  return s + tag("أول أيام الدورة", 320, 160, (u - .2) / .35, HRT, 38) + tag("أقل مستوى", 335, 480, (u - 1.4) / .35, INK, 36) + arrow(255, 520, 165, 590, INK, 6, K(u, 1.5, .4));
});
// 7: مغص وصداع وتعب
shot(7, camMove([320, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = roomW(WALL, t) + frameP(130, 280) + bulb(480, 210, .9) + sofa(320, FY + 10), sx = 285, sy = 838, S = 1.38;
  s += pillow(215, 760, 150, 70, -62, "#d9b34a") + w3(sx, sy, S, t, { kneel: 1, worry: 1, shut: 1, hand: [44, -100] });
  var bx = sx + 48 * S, by = sy - 92 * S; s += G(bx, by, 1.15, R(-10, -56, 20, 18, "#8c3a34", 2.4, 4) + R(-36, -42, 72, 88, HRT, 3, 18) + line(-20, -22, 20, -22, "#8c3a34", 3) + line(-20, 0, 20, 0, "#8c3a34", 3) + line(-20, 22, 20, 22, "#8c3a34", 3)) + circle(bx - 34, by + 8, 14, SKINB, false, 2.4);
  s += op(K(u, .9, .3), flash(bx + 78, by - 8, 1, t, 20) + flash(bx + 66, by + 62, .8, t, 60)) + op(K(u, 1.4, .3), flash(sx + 80, sy - 500, 1.0, t, 25) + flash(sx - 78, sy - 480, .9, t, -25));
  s += tag("مغص", 520, 600, (u - .9) / .3, HRT, 34) + tag("صداع", 480, 345, (u - 1.4) / .3, HRT, 34) + tag("تعب", 135, 520, (u - 1.9) / .3, HRT, 34);
  return s + tag("محتاجة ترتاح", 320, 990, (u - 3.1) / .35, OLIVE, 38);
});
// 8: الإستروجين بيعلى
shot(8, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(4, 11.4, ease(u / (d * .9))), s = chart(t, { d: q, desire: lerp(.18, .7, (q - 4) / 7.4), face: { smile: q > 8 } });
  return s + tag("الإستروجين بيعلى", 320, 160, (u - .3) / .35, ES, 38) + arrow(cx(q) - 75, cy(CE, q) + 60, cx(q) - 75, cy(CE, q) - 50, ES, 9, K(u, .5, .4));
});
// 9: القمة والتبويض
shot(9, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(11.4, 13, ease(u / 1.4)), s = chart(t, { d: q, band: [11, 15], desire: .9, face: { smile: 1 } }), k = K(u, 2.3, 1.1);
  s += tag("أعلى نقطة", 205, 160, (u - 1.3) / .35, ES, 40) + ring(cx(13), cy(CE, 13), 34, t, K(u, 1.4, .5));
  var ov = shape("M-96 10 C-100 -56 -40 -84 20 -76 C76 -68 92 -20 80 24 C66 74 -10 84 -52 68 C-82 58 -94 40 -96 10 Z", "#eec3b4", true, 3.4) + circle(-46, 26, 15, "#f6dcd0", false, 2.2) + circle(-8, 48, 11, "#f6dcd0", false, 2.2) + circle(-50, -22, 11, "#f6dcd0", false, 2.2) + circle(30, -14, 38 - 8 * k, "#f8e6c4", false, 3);
  ov += stroke("M112 -96 C92 -70 98 -40 118 -20 M126 -104 C140 -80 140 -50 126 -26", "#c97f70", 7) + G(lerp(30, 104, k), lerp(-14, -56, k), 1, circle(0, 0, 20, "#f0a04b", false, 3) + circle(4, -3, 7, "#c4532c", false, 1.6)) + (k > .1 && k < 1 ? sparkle(66, -40, t, 1, 5, 40) : "");
  return s + inset(450, 545, 142, ov, (u - 1.9) / .4) + tag("البويضة بتخرج", 450, 715, (u - 2.4) / .35, BLUE, 32);
});
// 10: هي اللي بتقرّب
shot(10, camMove([320, 540, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var k = K(u, 1.9, .8), x = lerp(130, 215, k), H = [lerp(230, 352, k), lerp(640, 575, k)], s = roomW("#f1dfc2", t) + sunS(540, 200, 46, t) + frameP(95, 260) + plant(610, FY + 4, t);
  s += man(478, t, { to: [H[0] + 14, H[1] + 4], mouth: k > .5 }) + wife(x, t, { smile: 1, to: H });
  s += G(300, 130, 1, R(-90, -26, 180, 52, "#f8f2e4", 3, 10) + R(90, -12, 12, 24, INK, 0, 3) + [0, 1, 2, 3].map(function (i) { return op(K(u, .5 + i * .25, .2), R(-80 + i * 42, -17, 34, 34, OLIVE, 0, 4)); }).join("")) + T("طاقتها", 300, 88, 32, INK, 900);
  return s + op(k, rise(345, 480, 80, 230, t, 7)) + ring(H[0] + 6, H[1], 46, t, K(u, 2.9, .5));
});
// 11: دراسة ٦٨ ست و٢٤٪
shot(11, camMove([320, 530, .95], [320, 530, .975]), function (u, d, t) {
  var s = paper() + card(30, 120, 580, 270), i, C = ["#8e4a63", "#7d9a96", "#d9b34a", "#8d7aa8"]; for (i = 0; i < 68; i++) { var x = 70 + (i % 17) * 31.2, y = 165 + Math.floor(i / 17) * 52; s += op(K(u, .2 + i * .014, .15), G(x, y + 2 * Math.sin(t * 3 + i), 1, shape("M-11 30 L-5 8 H5 L11 30 Z", C[(i * 7) % 4], false, 1.6) + circle(0, 0, 9, SKINB, false, 1.6) + '<path d="M-9 2 C-12 -14 12 -14 9 2 C6 -6 -6 -6 -9 2 Z" fill="#2b1d16"/>')); }
  s += tag("٦٨ ست", 320, 395, (u - .9) / .35, INK, 38);
  var k = K(u, 1.7, .9), B = 940, h = 270; s += line(70, B, 570, B, INK, 4) + R(120, B - h * k, 140, h * k, "#a9a294", 3.4, 4) + R(380, B - h * 1.24 * k, 140, h * 1.24 * k, HRT, 3.4, 4) + '<rect x="380" y="' + f(B - h * 1.24 * k) + '" width="140" height="' + f(h * 1.24 * k) + '" fill="url(#hatchW)"/>';
  s += line(110, B - h * k, 530, B - h * k, INK, 2.6, ' stroke-dasharray="8 8"') + T("باقي الأيام", 190, B + 42, 32, INK, 900) + T("قرب التبويض", 450, B + 42, 32, HRT, 900) + heart(450, B - 130, 2.2 * (1 + .08 * Math.sin(t * 6)) * Math.max(.01, k), "#f8dcd6");
  return s + numBox("+٢٤٪", 450, B - h * 1.24 - 60, (u - 2.8) / .4, 52);
});
// 12: كانوا مانعين الحمل
shot(12, camMove([320, 530, 1.0], [325, 510, 1.06]), function (u, d, t) {
  var s = roomW("#dfe6dc", t) + wife(170, t, { smile: 1, hand: [66, -400 + 6 * Math.sin(t * 3)] }), k = pop((u - .5) / .4), i, g = R(-135, -120, 270, 250, "#f8f2e4", 3.4, 12) + R(-135, -120, 270, 54, BLUE, 3.4, 12);
  for (i = 0; i < 20; i++) { var X = -104 + (i % 5) * 52, Y = -40 + Math.floor(i / 5) * 42; g += T(ar(i + 5), X, Y + 9, 26, INK, 700); if (i > 5 && i < 10) g += op(K(u, 2.2 + i * .04, .2), '<circle cx="' + X + '" cy="' + Y + '" r="20" fill="none" stroke="' + ORANGE + '" stroke-width="3.4"/>'); }
  s += G(440, 700, Math.max(.01, k), g) + crossMark(440, 715, 2, (u - 2.9) / .3) + tag("محدش كان بيحسبها", 420, 880, (u - 3.1) / .35, ORANGE, 32);
  s += pbub(440, 330, (u - .9) / .35, shape("M0 -120 C40 -92 80 -88 108 -90 C112 10 84 86 0 128 C-84 86 -112 10 -108 -90 C-80 -88 -40 -92 0 -120 Z", BLUE, true, 4) + circle(0, -8, 58, "#f8f2e4", false, 3) + circle(0, -10, 30, SKINB, false, 2.6) + stroke("M-6 -40 q10 -12 14 2", INK, 3) + circle(-10, -14, 3.4, INK, false, 0) + circle(10, -14, 3.4, INK, false, 0) + stroke("M-7 0 q7 7 14 0", "#b8434f", 3) + line(-42, 34, 42, -50, ORANGE, 9));
  return s + tag("مانعين الحمل", 440, 165, (u - 1.1) / .35, BLUE, 36);
});
// 13: البروجسترون بيعلى
shot(13, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = ease(u / (d * .8)), q = lerp(14.5, 21, k), s = chart(t, { d: q, desire: lerp(.75, .34, k), face: { shut: k > .5 } });
  return s + tag("بعد التبويض", 320, 92, (u - .1) / .3, INK, 34) + tag("البروجسترون بيعلى", 320, 168, (u - .9) / .3, PR, 32) + arrow(cx(q) + 60, cy(CP, q) + 100, cx(q) + 60, cy(CP, q) - 10, PR, 9, K(u, .8, .4));
});
// 14: الاتنين بينزلوا والمزاج بيتقلب
shot(14, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = ease(u / (d * .7)), q = lerp(22, 27.6, k), c = K(u, 2.6, .5), s = chart(t, { d: q, band: [23, 28], desire: lerp(.4, .18, k), face: { worry: 1 } }), i;
  s += tag("قبل الدورة الجاية", 320, 160, (u - .2) / .35, INK, 38) + arrow(516, 285, 516, 385, ES, 9, K(u, 1.6, .4)) + arrow(550, 285, 550, 385, PR, 9, K(u, 1.8, .4));
  if (c > 0) { s += op(c, cloudG(140, 772 + 5 * Math.sin(t * 2), .85, "#8b93a0") + flash(222, 838, .8, t, 10)); for (i = 0; i < 6; i++) { var p = (t * 1.4 + i / 6) % 1; s += op(c * (1 - p), line(78 + i * 24, 804 + 60 * p, 74 + i * 24, 820 + 60 * p, PR, 4)); } }
  return s;
});
// 15: نفس الست ونفس الحب
shot(15, camMove([320, 520, 1.0], [320, 510, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, -600, 920, 2400, "#f3d9b4", 0) + R(320, -600, 920, 2400, "#c9d8e4", 0) + hatchBox(.12), j, i;
  for (j = 0; j < 2; j++) { var P = [], x0 = j ? 320 : -80; for (i = 0; i <= 24; i++) P.push([x0 + i * (400 / 24), (j ? 800 : 520) + (j ? 12 : 46) * Math.sin(i * .5 + t * 2.4)]); s += '<path d="' + poly(P) + ' L' + (x0 + 400) + ' 1500 L' + x0 + ' 1500 Z" fill="' + (j ? PR : ES) + '" opacity=".45"/>' + stroke(poly(P), j ? PR : ES, 6); }
  s += w3(150, 1010, 1.3, t, { stand: 1, smile: 1, hand: [62, -400] }) + flip(490, w3(490, 1010, 1.3, t, { stand: 1, shut: 1, hand: [34, -330] })) + line(320, -100, 320, 1200, INK, 5);
  s += tag("من أسبوع", 160, 150, (u - 2.9) / .35, ES, 36) + tag("النهارده", 480, 150, (u - 2.2) / .35, PR, 36);
  return s + '<circle cx="320" cy="430" r="120" fill="url(#glowW)"/>' + heart(320, 432, 3.4 * (1 + .07 * Math.sin(t * 5)) * Math.max(.01, pop((u - .9) / .4)), HRT) + tag("نفس الحب", 320, 560, (u - 1.2) / .35, HRT, 34);
});
// 16: كل ست مختلفة
shot(16, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var s = roomW(WALL, t), W = [[110, "#8e4a63", 1.0, .5], [320, "#8fa47e", .35, .9], [528, "#d9a43a", 1.3, .3]], i, j;
  s += mama3(300, 945, 1.1, t, { smile: 1 }) + w3(90, 945, 1.1, t, { stand: 1, smile: 1, hand: [40, -330] }) + mom(495, 945, 1.1, t, { smile: 1 });
  for (i = 0; i < 3; i++) { var P = [], w = W[i]; for (j = 0; j <= 30; j++) P.push([-72 + j * 4.8, -36 * w[2] * Math.sin(j * .21 * (1 + w[3]) + i * 1.4 + t * 1.6) * (.5 + .5 * Math.sin(j * .1 + i))]); s += pbub(w[0], 225 + (i === 1 ? -20 : 0), (u - 1.5 - i * .3) / .35, R(-90, -66, 180, 132, "#f8f2e4", 3, 14) + line(-76, 46, 76, 46, INK, 2.4) + stroke(poly(P), INK, 10) + stroke(poly(P), w[1], 6)); }
  return s + tag("كل ست مختلفة", 320, 90, (u - 2.4) / .35, ORANGE, 38);
});
// 17: التعب وقلة النوم والزعل
function plates(t) { var g = ""; for (var i = 0; i < 5; i++) g += E(Math.sin(i * 2 + t * .8) * 3, 44 - i * 15, 56 - i * 3, 12, i % 2 ? "#dfe9ee" : "#f8f2e4", 2.6); return g + shape("M-26 -34 H22 L16 -66 H-20 Z", "#d9b34a", true, 2.6) + stroke("M22 -58 q20 2 0 18", INK, 4); }
function backs(t) { var one = function (c, hc) { return shape("M-8 60 C-10 16 4 -4 26 -4 C46 0 48 30 46 60 Z", c, true, 2.6) + circle(28, -30, 22, SKINB, false, 2.6) + '<path d="M8 -26 C2 -58 42 -62 48 -36 C36 -44 22 -42 14 -26 Z" fill="' + hc + '" stroke="' + INK + '" stroke-width="2"/>' + stroke("M40 -14 q-5 -5 -9 0", "#b8434f", 2.6); }; return G(14, 0, 1, one("#4f7f6b", "#3b271c")) + '<g transform="translate(-14 0) scale(-1 1)">' + one(SWT, HR4) + '</g>' + flash(0, -54, .7, t); }
shot(17, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var A = [.15, .9, 1.7], s = paper(), k = K(u, 2.9, .5), C = [["التعب", ORANGE], ["قلة النوم", BLUE], ["الزعل", HRT]], i;
  for (i = 0; i < 3; i++) { var x = 115 + i * 205, kk = (u - A[i]) / .35; s += pbub(x, 300, kk, card(-92, -130, 184, 270) + T(C[i][0], 0, 118, 36, C[i][1], 900) + G(0, -12, 1.15, i === 0 ? plates(t) : i === 1 ? circle(0, 0, 58, "#2f3b57", false, 3) + shape("M10 -36 A38 38 0 1 0 34 18 A30 30 0 1 1 10 -36 Z", "#f2d98a", false, 2.4) + star(-26 + 0, -26, 7, "#fff", t * 20) + zzz(40, -60, t, 1, INK) : backs(t))); s += stroke("M" + x + " 446 C" + x + " 540 320 520 320 " + f(600), C[i][1], 6, ' stroke-dasharray="14 12" stroke-dashoffset="' + f(-t * 60) + '" opacity="' + f(clamp(kk)) + '"'); }
  s += heart(320, 775, 6.2 * (1 + .03 * (1 - k) * Math.sin(t * 6)), k > .5 ? "#b98a86" : HRT);
  s += op(K(u, 2.6, .3), stroke("M" + (320 - 50) + " " + f(lerp(700, 735, k)) + " v-40 a50 50 0 0 1 100 0 v40", INK, 24) + stroke("M270 " + f(lerp(700, 735, k)) + " v-40 a50 50 0 0 1 100 0 v40", "#b9c0c4", 16) + R(245, 735, 150, 122, "#d9b34a", 4, 14) + circle(320, 782, 15, INK, false, 0) + R(313, 786, 14, 36, INK, 0, 4));
  return s + tag("الرغبة بتتقفل", 320, 975, (u - 3.3) / .35, INK, 36);
});
// 18: مش معناه إنها مش بتحبك
shot(18, camMove([320, 530, 1.0], [320, 510, 1.07]), function (u, d, t) {
  var y = u > .7 && u < 1.7 ? Math.sin((u - .7) * Math.PI) : 0, s = roomW(WALL, t) + plant(610, FY + 4, t), H = [330, 590];
  s += man(478, t, { to: [H[0] + 12, H[1] + 4], hd: 6 }) + wife(195, t, { shut: 1, yawn: y, smile: u > 1.8, to: H });
  s += bubble("مش قادرة النهارده", 215, 130, (u - .5) / .3, 32) + op(K(u, 1.9, .3), '<circle cx="345" cy="420" r="120" fill="url(#glowW)"/>') + heart(345, 420, 2.6 * (1 + .08 * Math.sin(t * 5)) * Math.max(.01, pop((u - 1.9) / .35)), HRT);
  return s + pbub(520, 100, (u - 2.1) / .3, card(-92, -66, 184, 132) + heart(0, 6, 2.1, "#b9b0a2") + stroke("M2 -34 L-10 -10 L12 6 L-4 34", "#f8f2e4", 7)) + crossMark(520, 103, 1.3, (u - 2.6) / .3);
});
// 19: احترم رفضها واسألها
shot(19, camMove([320, 530, 1.0], [330, 510, 1.07]), function (u, d, t) {
  var k = K(u, .3, .8), C = [lerp(390, 338, k), 592], s = roomW("#dfe6dc", t) + frameP(90, 270), i;
  s += wife(190, t, { smile: u > 1.2, to: [C[0] - 22, 606] }) + man(485, t, { to: [C[0] + 26, 604], hd: 4, mouth: u > 1.8 && Math.sin(t * 12) > 0 });
  s += G(C[0], C[1], 1, stroke("M22 -8 q20 2 0 22", INK, 6) + shape("M-26 -20 H26 L20 28 H-20 Z", "#f8f2e4", false, 3) + shape("M-23 -10 H23 L21 6 H-21 Z", "#a8562f", false, 0) + heart(0, 14, .45, HRT)); for (i = 0; i < 3; i++) s += stroke("M" + f(C[0] - 14 + i * 14) + " " + f(C[1] - 30) + " q" + f(8 * Math.sin(t * 3 + i)) + " -16 0 -32 q" + f(-8 * Math.sin(t * 3 + i)) + " -14 0 -26", "#9a9284", 3, ' opacity=".6"');
  return s + bubble("محتاجة إيه؟", 455, 140, (u - 1.9) / .3, 38);
});
// الست نايمة على السرير: راسها على المخدة شمال، ومتغطية
function bed(x, y, s, t) { var b = 5 * Math.sin(t * 1.6), g = R(-300, -215, 26, 235, WOOD, 3, 6) + R(270, -110, 24, 130, WOOD, 3, 6) + R(-280, -70, 560, 66, "#b98f5e", 3, 6) + R(-276, -112, 550, 50, "#f8f2e4", 3, 16);
  g += shape("M-262 -112 C-272 -160 -240 -172 -190 -168 C-130 -168 -108 -150 -112 -112 Z", "#dfe9ee", true, 3);
  g += '<path d="M-172 -196 C-222 -204 -238 -160 -230 -120 C-222 -92 -180 -88 -150 -100 L-140 -140 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.6"/>' + stroke("M-216 -168 C-222 -140 -212 -116 -190 -106 M-200 -180 C-206 -150 -196 -126 -176 -112", HR4D, 2);
  g += circle(-156, -156, 37, SKINB, false, 3) + '<path d="M-190 -146 C-196 -190 -150 -206 -124 -178 C-146 -184 -168 -176 -172 -146 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>' + stroke("M-150 -154 q7 6 14 0 M-133 -157 q6 5 11 -1", INK, 2.8) + stroke("M-145 -136 q9 7 17 -1", "#b8434f", 3.4) + '<circle cx="-154" cy="-142" r="7" fill="#f0a58e" opacity=".7"/>';
  g += shape("M-128 -112 C-122 -150 -80 " + f(-172 - b) + " -20 " + f(-170 - b) + " C80 " + f(-168 - b) + " 180 -166 240 -146 C272 -138 276 -90 274 -40 H-120 C-132 -60 -132 -90 -128 -112 Z", "#8d7aa8", true, 3) + stroke("M-124 -100 C-112 -130 -76 " + f(-150 - b) + " -30 " + f(-150 - b), "#f8f2e4", 9) + stroke("M20 " + f(-150 - b) + " C40 -110 36 -80 24 -48 M140 -148 C156 -110 150 -80 140 -48", INK, 2, ' opacity=".4"') + R(-290, -6, 20, 26, WOOD, 2.4) + R(268, -6, 20, 26, WOOD, 2.4);
  return G(x, y, s, g); }
// 20: ساعة نوم زيادة = ١٤٪
shot(20, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var s = roomW("#a9b3c6", t) + R(60, 150, 190, 220, "#24304a", 4, 6) + circle(190, 215, 30, "#f4e6b0", false, 2.4) + star(110, 210, 9, "#fff", t * 20) + star(140, 300, 7, "#fff", -t * 20) + star(210, 320, 6, "#fff", t * 15) + line(155, 150, 155, 370, INK, 4) + line(60, 260, 250, 260, INK, 4);
  s += bed(320, FY + 10, 1.0, t) + zzz(215, 720, t, 1, "#2f3b57"); var k = K(u, 2.4, 1.0), a = -60 + 30 * k; 
  var r = 92, X = 440, Y = 265, ang = function (q) { q = (q - 90) * Math.PI / 180; return [X + r * .8 * Math.cos(q), Y + r * .8 * Math.sin(q)]; }, A0 = ang(-60), A1 = ang(a), i; s += circle(X, Y, r, "#f8f2e4", false, 5); for (i = 0; i < 12; i++) { var q = i * Math.PI / 6; s += line(X + r * .82 * Math.cos(q), Y + r * .82 * Math.sin(q), X + r * .93 * Math.cos(q), Y + r * .93 * Math.sin(q), INK, 4); }
  if (k > .02) s += '<path d="M' + X + ' ' + Y + ' L' + f(A0[0]) + ' ' + f(A0[1]) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(A1[0]) + ' ' + f(A1[1]) + ' Z" fill="' + ORANGE + '" opacity=".55"/>';
  s += line(X, Y, X + (A1[0] - X) * .75, Y + (A1[1] - Y) * .75, INK, 8) + line(X, Y, X + 66 * Math.sin(k * 6.283), Y - 66 * Math.cos(k * 6.283), INK, 5) + circle(X, Y, 8, INK, false, 0);
  s += tag("١٧١ ست", 155, 420, (u - .8) / .35, INK, 32) + tag("+ ساعة نوم", 440, 400, (u - 2.6) / .35, ORANGE, 36);
  return s + arrow(440, 440, 440, 505, HRT, 8, K(u, 4.4, .4)) + heart(300, 560, 1.9 * (1 + .08 * Math.sin(t * 5)) * Math.max(.01, pop((u - 4.6) / .35)), HRT) + numBox("+١٤٪", 455, 575, (u - 5.2) / .4, 54);
});
// 21: شيل عنها شوية وسيبها تنام
shot(21, camMove([320, 530, .95], [320, 530, .975]), function (u, d, t) {
  var off = K(u, 3.4, .4), s = roomW("#efe2c4", t), i, wx = 418 + 9 * Math.sin(t * 7), wy = 598 + 6 * Math.cos(t * 7);
  // باب مفتوح على أوضة النوم
  s += R(6, 380, 306, FY - 380, WOOD, 4, 4) + clipD("M20 394 H298 V" + FY + " H20 Z", R(20, 394, 278, 560, "#8f9bb5", 0) + R(20, 870, 278, 80, "#a78e69", 2) + R(180, 430, 90, 110, "#24304a", 3, 4) + circle(226, 474, 17, "#f4e6b0", false, 2) + bed(186, 888, .62, t) + zzz(120, 740, t, 1, "#2f3b57") + '<rect x="20" y="394" width="278" height="560" fill="#141a2c" opacity="' + f(.5 * off) + '"/>') + R(20, 394, 278, FY - 394, "none", 3);
  // المطبخ
  s += bulb(480, 170, 1) + R(360, 640, 160, FY - 640, "#b98f5e", 3.4, 4) + R(345, 622, 190, 24, "#dcd8cc", 3, 4) + line(440, 660, 440, FY - 14, INK, 2.6) + '';
  s = s + man(568, t, { to: [wx + 26, wy], hd: 10 });
  s += stroke("M380 622 V520 q0 -34 34 -34 q26 0 26 30", INK, 17) + stroke("M380 622 V520 q0 -34 34 -34 q26 0 26 30", "#b9c4c8", 11) + stroke("M440 524 V612", "#7fb0cf", 8, ' stroke-dasharray="18 7" stroke-dashoffset="' + f(-t * 160) + '"');
  s += G(wx, wy, 1, E(0, 0, 40, 30, "#f8f2e4", 3) + E(0, 0, 25, 18, "#dfe9ee", 2)); for (i = 0; i < 9; i++) { var p = (t * .5 + i / 9) % 1; s += op(1 - p, circle(400 + i * 13 + 8 * Math.sin(i + t), 618 - 60 * p, 6 + (i % 3) * 4, "#e8f3f8", false, 2)); }
  s += R(350, 604, 200, 44, "#9fb0b4", 3, 10);
  return s + tag("سيبها ترتاح", 160, 330, (u - 3.0) / .35, HRT, 36) + rise(160, 560, 50, 170, t, 4);
});
