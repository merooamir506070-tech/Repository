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
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 58; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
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
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = ""; if (o.sh) sh = o.sh; if (o.pa) pa = o.pa;
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e"; if (o.shD) shD = o.shD; if (o.paD) paD = o.paD;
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
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, o.leg || pa) + shoeR(J.A1, P.sh1 - 90);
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
// ══ رسومات «التنميل»: bedN() ملاية السرير، armN() الإيد والدراع من فوق (تنميل / أشعة / عصب)، sleepN() راجل نايم على دراعه، pricks() شرارات ══
var NPIN = 0;   // مكان الزنقة على الدراع
var SKN = "#e2a883", SKND = "#b97a58", NUM = "#9a8fa6", BED = "#86a3a1", BEDD = "#6d8b89", BEDL = "#a4bdb9", TEEN = "#d9a23c", TEED = "#b17f27", NRVG = "#ffe08a", HRN = "#2c211c";
function defsNb() { return '<defs><linearGradient id="skN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0bd99"/><stop offset=".55" stop-color="#e2a883"/><stop offset="1" stop-color="#c98a68"/></linearGradient><radialGradient id="gNv"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffd24a" stop-opacity=".65"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient><radialGradient id="gRd"><stop offset="0" stop-color="#e5482f" stop-opacity=".85"/><stop offset="1" stop-color="#e5482f" stop-opacity="0"/></radialGradient></defs>'; }
function gl(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + clamp(k).toFixed(2) + '"/>'; }
// الملاية: مربعات مايلة وكسرات قماش
function bedN() {
  var s = defsNb() + '<rect x="-1200" y="-900" width="3100" height="4300" fill="' + BED + '"/>', i;
  for (i = -14; i < 30; i++) s += line(-1200, i * 150, 1900, i * 150 + 560, BEDL, 13, ' opacity=".34"') + line(i * 150 - 900, -900, i * 150 - 1700, 3400, BEDL, 13, ' opacity=".22"');
  [[-300, 260, 300], [640, 420, 260], [-260, 900, 260], [560, 1080, 330], [-330, 1420, 300], [640, 700, 200], [-200, 560, 160], [700, 1500, 220]].forEach(function (q) {
    s += P_("M" + q[0] + " " + q[1] + " q" + q[2] * 0.5 + " 34 " + q[2] + " -26", BEDD, 9) + P_("M" + (q[0] + 16) + " " + (q[1] + 15) + " q" + q[2] * 0.5 + " 30 " + q[2] * 0.8 + " -20", BEDL, 5); });
  return s + '<rect x="-1200" y="-900" width="3100" height="4300" fill="url(#hatch)" opacity=".28"/>';
}
// الصوابع: [قاعدة x,y، طول، عرض، زاوية]
var FNG = [[226, 494, 208, 58, -13], [290, 470, 256, 62, -4], [356, 474, 238, 60, 4], [417, 504, 182, 52, 13]];
var THB = [448, 664, 205, 66, 47];
function fingP(L, w) { var h = w / 2; return "M" + f(-h * 1.02) + " 40 C" + f(-h * 1.08) + " " + f(-L * 0.3) + " " + f(-h * 0.84) + " " + f(-L * 0.42) + " " + f(-h * 0.94) + " " + f(-L * 0.55) + " C" + f(-h * 0.98) + " " + f(-L * 0.8) + " " + f(-h * 0.82) + " " + f(-L) + " 0 " + f(-L) + " C" + f(h * 0.82) + " " + f(-L) + " " + f(h * 0.98) + " " + f(-L * 0.8) + " " + f(h * 0.94) + " " + f(-L * 0.55) + " C" + f(h * 0.84) + " " + f(-L * 0.42) + " " + f(h * 1.08) + " " + f(-L * 0.3) + " " + f(h * 1.02) + " 40 Z"; }
function fingN(q, tw, xr, thumb) {
  var L = q[2], w = q[3], h = w / 2, d = fingP(L, w), s = '<path d="' + d + '" fill="url(#skN)" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>' + clipD(d, '<rect x="' + f(h * 0.35) + '" y="' + f(-L - 10) + '" width="60" height="' + (L + 60) + '" fill="url(#hatch)" opacity=".7"/>');
  var J = thumb ? [0.5] : [0.36, 0.68]; J.forEach(function (j) { s += P_("M" + f(-h * 0.52) + " " + f(-L * j) + " q" + f(h * 0.5) + " -7 " + f(h * 1.04) + " 0 M" + f(-h * 0.42) + " " + f(-L * j + 8) + " q" + f(h * 0.42) + " -6 " + f(h * 0.84) + " 0", SKND, 2.8); });
  var nw = w * 0.31, nt = -L + w * 0.13, nb = -L + w * 0.86;
  s += shape("M" + f(-nw) + " " + f(nb - 8) + " L" + f(-nw) + " " + f(nt + 14) + " C" + f(-nw) + " " + f(nt - 3) + " " + f(nw) + " " + f(nt - 3) + " " + f(nw) + " " + f(nt + 14) + " L" + f(nw) + " " + f(nb - 8) + " C" + f(nw * 0.8) + " " + f(nb + 5) + " " + f(-nw * 0.8) + " " + f(nb + 5) + " " + f(-nw) + " " + f(nb - 8) + " Z", "#f6d3c4", false, 2.4) + P_("M" + f(-nw * 0.45) + " " + f(nt + 16) + " v" + f(w * 0.3), "#fff", 4.5);
  return G(q[0], q[1], 1, s, q[4] + (tw || 0));
}
var PALM = "M196 500 C188 560 192 640 214 706 C224 742 236 762 240 800 L400 800 C404 768 424 742 446 706 C470 662 462 570 446 512 C430 486 408 492 388 484 C372 466 340 462 324 474 C308 458 272 456 258 478 C240 478 206 478 196 500 Z";
var ARMP = "M240 780 C232 900 208 1040 206 1180 C204 1290 220 1330 218 1400 C210 1560 196 1760 178 2000 L470 2000 C456 1760 446 1560 436 1400 C434 1330 446 1270 440 1170 C430 1030 404 900 400 780 Z";
var NERV = [[330, 2010], [326, 1800], [318, 1660], [322, 1500], [330, 1340], [326, 1180], [322, 1000], [320, 850], [322, 740]];
function tipF(q, k) { var a = q[4] * Math.PI / 180; return [q[0] + Math.sin(a) * q[2] * k, q[1] - Math.cos(a) * q[2] * k]; }
function smN(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 1; i < P.length - 1; i++) d += " Q" + f(P[i][0]) + " " + f(P[i][1]) + " " + f((P[i][0] + P[i + 1][0]) / 2) + " " + f((P[i][1] + P[i + 1][1]) / 2); return d + " L" + f(P[P.length - 1][0]) + " " + f(P[P.length - 1][1]); }
function branches() { return FNG.map(function (q) { return [[322, 740], [lerp(322, q[0], 0.4), 640], [q[0], q[1]], tipF(q, 0.5), tipF(q, 0.84)]; }).concat([[[322, 740], [392, 700], [THB[0], THB[1]], tipF(THB, 0.8)]]); }
// العصب: k ظهوره، weak ضعف الإشارة بعد الزنقة
function nerveN(t, k, weak) {
  if (k <= 0) return ""; var s = "", B = branches(), D = [smN(NERV)].concat(B.map(smN)), W = [15, 7, 7, 7, 7, 7], i;
  D.forEach(function (d, j) { s += '<path d="' + d + '" stroke="#ffd24a" stroke-width="' + W[j] * 3 + '" fill="none" stroke-linecap="round" opacity=".28"/>'; });
  D.forEach(function (d, j) { s += P_(d, INK, W[j] + 5); }); D.forEach(function (d, j) { s += P_(d, "#f2c14e", W[j]); }); s += P_(D[0], "#fff0b4", 4);
  for (i = 0; i < 11; i++) { var p = wrap(t * 0.32 + i / 11, 0, 1), q = along(NERV, p), a = q[1] < (NPIN || 1560) ? 1 - weak * (0.65 + 0.35 * Math.sin(t * 17 + i * 3)) : 1; s += gl(q[0], q[1], 38, "gNv", a) + op(a, circle(q[0], q[1], 7.5, "#fffbe6", false, 2)); }
  B.forEach(function (b, j) { for (i = 0; i < 2; i++) { var q = along(b, wrap(t * 0.8 + i / 2 + j * 0.17, 0, 1)); s += gl(q[0], q[1], 24, "gNv", 1 - weak * 0.6); } });
  return op(k, s);
}
function bone(x1, y1, x2, y2, w) { var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), h = w / 2; return G(x1, y1, 1, shape("M0 " + f(-h * 1.3) + " C" + f(L * 0.12) + " " + f(-h * 1.3) + " " + f(L * 0.14) + " " + f(-h * 0.8) + " " + f(L * 0.2) + " " + f(-h * 0.8) + " H" + f(L * 0.8) + " C" + f(L * 0.86) + " " + f(-h * 0.8) + " " + f(L * 0.88) + " " + f(-h * 1.3) + " " + f(L) + " " + f(-h * 1.3) + " C" + f(L + h) + " " + f(-h) + " " + f(L + h) + " " + f(h) + " " + f(L) + " " + f(h * 1.3) + " C" + f(L * 0.88) + " " + f(h * 1.3) + " " + f(L * 0.86) + " " + f(h * 0.8) + " " + f(L * 0.8) + " " + f(h * 0.8) + " H" + f(L * 0.2) + " C" + f(L * 0.14) + " " + f(h * 0.8) + " " + f(L * 0.12) + " " + f(h * 1.3) + " 0 " + f(h * 1.3) + " C" + f(-h) + " " + f(h) + " " + f(-h) + " " + f(-h) + " 0 " + f(-h * 1.3) + " Z", "#f3ead4", true, 2.6), a); }
function bonesN() {
  var s = bone(384, 830, 380, 1300, 38) + bone(268, 830, 272, 1300, 30) + bone(322, 1366, 322, 1960, 56);
  [[270, 790], [302, 796], [336, 796], [368, 790], [288, 762], [322, 764], [356, 760]].forEach(function (q) { s += E(q[0], q[1], 17, 14, "#f3ead4", 2.4); });
  FNG.forEach(function (q, i) { var a = tipF(q, 0.06), b = tipF(q, 0.33), c = tipF(q, 0.4), d = tipF(q, 0.64), e = tipF(q, 0.71), g = tipF(q, 0.9), m = 274 + i * 32; s += bone(m, 738, q[0], q[1], 19) + bone(a[0], a[1] - 4, b[0], b[1], 18) + bone(c[0], c[1], d[0], d[1], 15) + bone(e[0], e[1], g[0], g[1], 12); });
  var a = tipF(THB, 0.02), b = tipF(THB, 0.42), c = tipF(THB, 0.5), d = tipF(THB, 0.86); return s + bone(390, 744, a[0], a[1], 20) + bone(a[0] + 9, a[1] - 9, b[0], b[1], 18) + bone(c[0], c[1], d[0], d[1], 15);
}
// o: numb زُرقة التنميل 0..1، xr شفافية 0..1، nerve، weak، tw رعشة صوابع
function armN(t, o) {
  o = o || {}; var all = PALM + " " + ARMP, tw = (o.tw || 0) * Math.sin(t * 9), s = "", i, body = "";
  var F = FNG.map(function (q, i) { return fingN(q, tw * (i % 2 ? 1 : -1)); }).join("") + fingN(THB, tw, 0, 1);
  // ضل على الملاية
  s += '<g transform="translate(26 22)" opacity=".32">' + '<path d="' + all + '" fill="#1f2d30"/>' + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2], q[3]) + '" fill="#1f2d30"/>', q[4]); }).join("") + '</g>';
  body += '<path d="' + ARMP + '" fill="url(#skN)" stroke="' + INK + '" stroke-width="4"/>' + F + '<path d="' + PALM + '" fill="url(#skN)"/>' + P_("M196 500 C188 560 192 640 214 706 C224 742 236 762 240 800 M400 800 C404 768 424 742 438 720", INK, 3.8);
  body += P_("M196 500 q3 -10 8 -14 M250 482 q8 -8 14 -6 M318 476 q8 -8 14 -4 M384 486 q8 -4 12 2 M443 508 q7 40 9 88", INK, 3.4);
  body += clipD(ARMP + " " + PALM, '<path d="M400 480 C420 700 372 800 384 1000 C400 1200 392 1500 410 2000 H520 V480 Z" fill="url(#hatch)" opacity=".8"/>');
  body += P_("M232 520 q14 -12 28 0 M294 500 q14 -12 30 0 M354 504 q14 -12 28 0 M408 530 q12 -10 24 2", SKND, 3.4) + P_("M250 790 q70 16 142 0 M256 804 q64 14 130 0", SKND, 3) + P_("M246 560 q12 60 28 110 M312 540 q2 60 6 120 M374 548 q-6 60 -20 110", "#cf9472", 3.6) + P_("M232 1350 q40 14 74 2 M330 1356 q44 10 88 -6", SKND, 3.2);
  for (i = 0; i < 34; i++) body += P_("M" + f(236 + hash(i) * 160) + " " + f(880 + i * 26) + " q5 6 3 13", "#b98263", 1.8);
  s += body;
  if (o.numb) s += op(o.numb * 0.6, '<path d="' + PALM + '" fill="' + NUM + '"/>' + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2] - 2, q[3] - 4) + '" fill="' + NUM + '"/>', q[4]); }).join("") + clipD(ARMP, '<linearGradient id="nmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + NUM + '"/><stop offset="1" stop-color="' + NUM + '" stop-opacity="0"/></linearGradient><rect x="150" y="800" width="350" height="420" fill="url(#nmG)"/>'));
  if (o.xr) s += op(o.xr * 0.8, clipD(ARMP + " " + PALM, '<rect x="100" y="440" width="460" height="1600" fill="#7b5146"/>') + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2] - 3, q[3] - 6) + '" fill="#7b5146"/>', q[4]); }).join("")) + op(o.xr, bonesN());
  return s + nerveN(t, o.nerve || 0, o.weak || 0);
}
// شرارات التنميل على الإيد: نجوم رباعية. k الكمية
function spark4(x, y, r, rot, col) { var q = r * 0.17; return G(x, y, 1, '<path d="M0 ' + f(-r) + ' L' + f(q) + ' ' + f(-q) + ' L' + f(r) + ' 0 L' + f(q) + ' ' + f(q) + ' L0 ' + f(r) + ' L' + f(-q) + ' ' + f(q) + ' L' + f(-r) + ' 0 L' + f(-q) + ' ' + f(-q) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(clamp(r / 22) * 1.8) + '" stroke-linejoin="round"/>', rot); }
var PRK = (function () { var P = [], i; for (i = 0; i < 74; i++) P.push([212 + hash(i) * 226, 500 + hash(i + 90) * 270]); FNG.concat([THB]).forEach(function (q, j) { for (i = 0; i < 9; i++) { var p = tipF(q, 0.08 + i * 0.108); P.push([p[0] + (hash(i + j * 11) - 0.5) * 44, p[1] + (hash(i + j * 7 + 3) - 0.5) * 16]); } }); return P; })();
function pricks(t, k, big) { if (k <= 0) return ""; var s = ""; PRK.forEach(function (p, i) { if (hash(i + 40) > k) return; var a = wrap(t * (1.1 + hash(i + 5) * 0.9) + hash(i), 0, 1), v = Math.sin(a * Math.PI); if (v < 0.3) return; s += spark4(p[0], p[1], (13 + hash(i + 9) * 15) * v * (big || 1), hash(i + 2) * 50 - 25, i % 5 === 0 ? "#fff" : i % 3 === 0 ? "#ff9d3c" : "#ffd94f"); }); return s; }
// الراجل النايم: راسه فوق الدراع، وشه لليمين، وجسمه لتحت
function sleepN(t, o) {
  o = o || {}; var br = Math.sin(t * 1.7), s = "", skin = "#e6ae8a";
  var body = "M196 1930 C150 1960 110 2010 96 2110 L60 2900 H640 L590 2140 C580 2030 540 1960 452 1922 C400 1950 260 1952 196 1930 Z";
  s += '<path d="' + body + '" transform="translate(28 20)" fill="#1f2d30" opacity=".3"/>' + shape(body, "#a9c4d8", true, 4) + clipD(body, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return P_("M" + (80 + i * 56) + " 1900 q-14 200 0 420", "#6f93ae", 7); }).join("")) + P_("M206 1932 C260 1976 390 1978 446 1926", "#f8f2e4", 15) + P_("M206 1932 C260 1976 390 1978 446 1926", INK, 3) + P_("M150 2060 q40 30 60 90 M520 2030 q-20 50 -10 110", "#6f93ae", 6);
  // الرقبة
  s += shape("M236 1780 C240 1850 226 1900 208 1934 C264 1974 390 1974 440 1926 C414 1890 412 1850 418 1800 Z", skin, false, 3.8) + clipD("M236 1780 C240 1850 226 1900 208 1934 C264 1974 390 1974 440 1926 C414 1890 412 1850 418 1800 Z", '<rect x="200" y="1780" width="300" height="70" fill="url(#hatch)"/>');
  // الراس من الجنب، العين مقفولة
  var H = "M190 1640 C186 1540 250 1478 338 1480 C424 1482 478 1530 482 1598 C484 1618 478 1630 482 1644 C492 1668 512 1690 514 1702 C514 1712 498 1714 490 1716 C488 1726 496 1732 494 1742 C488 1748 490 1752 492 1760 C488 1774 478 1776 480 1790 C482 1822 452 1838 420 1834 C384 1830 360 1816 340 1800 C300 1812 240 1812 226 1776 C200 1740 192 1700 190 1640 Z";
  s += '<path d="' + H + '" transform="translate(24 18)" fill="#1f2d30" opacity=".28"/>' + shape(H, skin, false, 4);
  s += clipD(H, '<path d="M332 1806 C346 1770 356 1748 362 1730 C400 1776 440 1770 478 1778 C520 1800 470 1850 420 1846 Z" fill="#8a6a58" opacity=".42"/>' + gl(436, 1704, 34, "gRd", 0.28));
  var hair = "M184 1650 C176 1530 250 1464 342 1466 C420 1466 470 1500 482 1560 C452 1572 424 1566 408 1580 C396 1600 398 1626 384 1642 C376 1656 372 1684 362 1700 C352 1690 352 1668 340 1658 C312 1650 302 1690 312 1724 C304 1750 290 1770 272 1790 C246 1800 226 1790 216 1764 C196 1730 186 1694 184 1650 Z";
  s += shape(hair, HRN, false, 3.6); for (var i = 0; i < 13; i++) s += P_("M" + f(214 + i * 18) + " " + f(1548 - Math.sin(i / 12 * 3) * 42) + " q" + f(-14 + i * 2.4) + " 34 " + f(-8 + i * 1.8) + " " + f(64 - i * 2.4), "#5b463a", 3.4);
  s += shape("M318 1668 C326 1646 356 1650 358 1676 C360 1700 346 1722 334 1722 C322 1720 312 1690 318 1668 Z", skin, false, 3.4) + P_("M328 1674 q14 -10 20 6 q0 16 -12 24", SKND, 3);
  s += P_("M422 1622 q22 -14 46 -4", HRN, 8) + P_("M426 1658 q18 13 40 2", INK, 4.6) + P_("M432 1663 l-4 8 M442 1666 l-1 9 M453 1665 l3 8", INK, 2.6) + P_("M462 1750 q14 5 28 -3", "#9c4a3c", 4.4) + P_("M488 1706 q-8 0 -10 7", SKND, 3.2);
  // الدراع التاني قدامه
  if (!o.one) s += limb3([[500, 2010], [600, 2170], [700, 2060]], "#e6ae8a", 78) + shape("M446 1950 C520 1950 566 2010 596 2090 C574 2130 530 2146 490 2140 C470 2080 440 2020 446 1950 Z", "#a9c4d8", true, 3.8) + G(700, 2060, 1.25, shape("M-30 14 C-34 -30 -10 -58 16 -84 C28 -94 38 -82 30 -70 L52 -92 C64 -100 74 -86 64 -76 L72 -82 C84 -84 88 -72 78 -62 L80 -60 C90 -56 86 -46 78 -40 C60 -14 44 10 30 32 C10 44 -20 38 -30 14 Z", "#e6ae8a", false, 3) + P_("M30 -70 L14 -48 M64 -76 L38 -46 M78 -62 L52 -34", SKND, 2.8));
  // البطانية
  var bl = "M-1200 2230 C-500 2180 -60 2210 160 " + f(2186 + br * 5) + " C360 " + f(2160 + br * 7) + " 620 2210 900 2196 C1300 2180 1600 2210 1900 2200 V3400 H-1200 Z";
  s += shape(bl, "#c9705a", true, 4) + P_("M-1200 2276 C-500 2226 -60 2256 160 " + f(2232 + br * 5) + " C360 " + f(2206 + br * 7) + " 620 2256 900 2242 C1300 2226 1600 2256 1900 2246", "#f3dfc4", 22);
  return s;
}

// ══ أوضة النوم بالليل: راجل نايم على جنبه ووشه لينا، ودراعه محشور تحته وطالع مدلدل من على السرير ══
var AX = 432, AY = 1112, AS = 0.34;   // مكان الدراع المدلدل (armN مقلوبة)
function AP(x, y) { return [AX - x * AS, AY - y * AS]; }
function nightN(t) {
  var s = defsNb() + '<rect x="-900" y="-900" width="2440" height="1850" fill="#4c5f7d"/>', i; for (i = -10; i < 20; i++) s += line(i * 80, -900, i * 80, 900, "#576b8a", 20);
  s += '<rect x="-900" y="-900" width="2440" height="1850" fill="url(#hatch)" opacity=".3"/>';
  s += R(386, 150, 200, 218, "#f0e3c8", 3.6, 8) + R(402, 166, 168, 186, "#22304f", 2.6) + gl(516, 222, 74, "gNv", 0.5) + '<path d="M530 192 a34 34 0 1 0 14 52 a30 30 0 0 1 -14 -52 Z" fill="#fbeeb8" stroke="' + INK + '" stroke-width="2.4"/>';
  [[430, 200], [452, 262], [430, 318], [492, 322], [546, 300]].forEach(function (q, j) { s += op(0.55 + 0.45 * Math.sin(t * 3 + j * 2), circle(q[0], q[1], 3.6, "#fff6d0", false, 0)); });
  s += line(486, 166, 486, 352, "#f0e3c8", 8) + line(402, 258, 570, 258, "#f0e3c8", 8);
  s += R(-900, 962, 2440, 900, "#7d5f4b", 3.6) + '<rect x="-900" y="962" width="2440" height="900" fill="url(#hatch)" opacity=".6"/>';
  // السرير: ضهر، مرتبة، قاعدة
  s += shape("M-6 1010 V420 C-6 372 50 372 50 420 V1010 Z", "#8d5f3e", true, 4) + R(40, 846, 1000, 78, "#9c6b47", 4) + '<rect x="40" y="846" width="1000" height="78" fill="url(#hatch)" opacity=".6"/>' + R(70, 924, 36, 72, "#7c5237", 3.6);
  return s + R(42, 636, 1000, 214, "#ece4d2", 4, 22) + line(60, 700, 1000, 700, "#c9bda3", 4) + line(60, 818, 1000, 818, "#c9bda3", 4) + shape("M48 690 C40 600 70 560 130 566 C190 556 244 580 252 640 C256 676 240 692 190 690 Z", "#f8f2e4", true, 3.8) + P_("M80 600 q24 14 30 40 M214 600 q-8 20 2 44", "#cfc3a8", 4);
}
// وش نايم من قدام (الراس لفوق، والرقبة لتحت عند y=112)
function faceN(t, o) {
  o = o || {}; var sk = "#e6ae8a", H = "M-76 -20 C-80 -84 -46 -112 0 -112 C46 -112 80 -84 76 -20 C76 32 62 74 32 98 C14 110 -14 110 -32 98 C-62 74 -76 32 -76 -20 Z", s = E(-78, 2, 14, 24, sk, 3.4) + E(78, 2, 14, 24, sk, 3.4) + shape(H, sk, false, 4);
  s += clipD(H, '<path d="M-80 26 C-60 46 -40 34 0 34 C40 34 60 46 80 26 V120 H-80 Z" fill="#8a6a58" opacity=".36"/>' + gl(-46, 26, 24, "gRd", 0.35) + gl(46, 26, 24, "gRd", 0.35) + '<path d="M-80 -120 H-34 C-62 -50 -62 40 -26 112 H-80 Z" fill="url(#hatch)"/>');
  s += shape("M-80 -14 C-96 -84 -58 -132 -4 -130 C58 -134 96 -84 80 -12 C72 -36 66 -52 54 -62 C36 -48 14 -62 -2 -56 C-22 -48 -44 -62 -56 -54 C-68 -44 -74 -30 -80 -14 Z", HRN, false, 3.6) + P_("M-52 -92 q10 18 4 30 M-22 -108 q8 24 2 40 M12 -110 q8 22 4 40 M44 -98 q8 18 8 32", "#5b463a", 3.4);
  var dr = o.droop || 0;
  s += P_("M-54 " + f(-26 - (o.up || 0)) + " q17 -11 34 -3", HRN, 6.4) + P_("M20 " + f(-29 - (o.up || 0) + 12 * dr) + " q17 -8 34 3", HRN, 6.4) + P_("M-4 2 q-10 24 -8 30 q10 8 22 0", SKND, 3.6);
  if (o.open) [-36, 36].forEach(function (x, j) { var h = j ? 12 - 7 * dr : 12, b = wrap(t, 0, 3.4) < 0.13 ? 0.1 : 1, y = j ? 5 * dr : 0; s += E(x, y, 16, h * b, "#fff", 3) + (b > 0.5 ? circle(x + (o.lx || 0), y + (o.ly || 0), Math.min(7, h * 0.7), "#3a2a20", false, 0) : ""); });
  else s += P_("M-52 -2 q16 13 32 1 M20 -1 q16 12 32 -1", INK, 4.4) + P_("M-46 5 l-4 7 M-36 7 l-1 8 M36 6 l1 8 M46 4 l4 7", INK, 2.4);
  if (!o.open) return s + E(2, 62, 15, 6 + 3 * Math.sin(t * 1.7), "#8c3f36", 2.8);
  if (dr) return s + P_("M-26 60 C-10 58 8 60 " + f(28) + " " + f(60 + 22 * dr), "#8c3f36", 6) + op(dr, P_("M44 26 q-6 22 0 40", SKND, 3.4));
  return s + (o.mood === "smile" ? P_("M-24 54 Q0 78 26 54", "#8c3f36", 6) : o.mood === "worry" ? P_("M-20 68 Q0 52 22 68", "#8c3f36", 6) : P_("M-18 62 q20 5 38 0", "#8c3f36", 6));
}
// o: زي armN، press ضغط الجسم
function sleepBed(t, o) {
  o = o || {}; NPIN = 1330; var br = Math.sin(t * 1.7), PJ = "#a9c4d8", PJD = "#6f93ae", sk = "#e6ae8a", s = "", i;
  s += G(AX, AY, AS, armN(t, o), 180 + 1.2 * Math.sin(t * 1.3)) + (o.over || "");
  var B = "M268 " + f(478 - br * 2) + " C300 " + f(436 - br * 4) + " 350 " + f(416 - br * 5) + " 420 " + f(420 - br * 6) + " C520 " + f(424 - br * 6) + " 640 430 700 440 V690 H330 C290 690 262 664 256 624 Z", st = "";
  for (i = 0; i < 12; i++) st += P_("M" + (270 + i * 36) + " 380 q-22 160 6 330", PJD, 5);
  s += shape("M218 520 C240 500 262 496 290 500 L292 640 C262 640 236 630 220 612 Z", sk, false, 3.8) + '<path d="' + B + '" fill="' + PJ + '"/>' + clipD(B, st + '<rect x="240" y="600" width="500" height="100" fill="url(#hatch)"/>') + P_(B, INK, 4) + P_("M270 480 C296 530 296 590 262 634", "#f8f2e4", 13) + P_("M279 474 C308 530 306 596 270 646", INK, 3);
  s += G(160, 566, 0.98, faceN(t), -82 + br * 0.6);
  // البطانية
  var Q = "M462 " + f(398 - br * 6) + " C540 372 700 384 1100 400 V800 C1000 822 900 786 800 808 C700 826 640 790 560 806 C520 812 500 800 486 776 C500 640 440 520 462 " + f(398 - br * 6) + " Z";
  s += shape(Q, "#c9705a", true, 4) + P_("M488 " + f(400 - br * 6) + " C470 520 528 650 514 790", "#f3dfc4", 20) + P_("M600 440 q-14 120 20 230 M690 420 q-20 150 6 320", "#a5553f", 5);
  // الدراع اللي فوق
  s += limb3([[392, 486 - br * 4], [440, 590], [338, 610]], sk, 44) + limb3([[384, 470 - br * 4], [434, 574]], PJ, 66) + P_("M362 " + f(462 - br * 4) + " L404 584 M390 " + f(448 - br * 4) + " L442 566", PJD, 5) + G(342, 610, 0.62, shape("M20 -34 C-20 -44 -60 -40 -92 -26 C-106 -20 -100 -4 -88 -8 L-108 -2 C-120 4 -114 20 -102 16 L-104 18 C-114 26 -104 38 -92 32 C-94 42 -82 48 -70 42 C-40 40 0 40 20 34 Z", sk, false, 4.6) + P_("M-88 -8 L-50 -10 M-102 16 L-54 10 M-92 32 L-52 26", SKND, 4), -4);
  return s;
}
// ══ باقي رسومات التنميل: nsec() قطاع العصب المشترك، footN() الرجل، kneeN() الركبة، bodyV() جسم من قدام، living() الصالة، pj() الراجل بالجنب ══
var NRVC = "#f2c14e", REDN = "#d8392e", BLUN = "#4f86c0", GRNN = "#5f8f3f", MUSN = "#cf7060";
var PJO = { who: "zizo", sh: "#a9c4d8", shD: "#7fa3bd", pa: "#46587a", paD: "#35445f", belt: 0 };
function pj(x, y, s, P, o) { return person(x, y, s, P, Object.assign({}, PJO, o || {})); }
var SITN = { tr: -84, th1: -2, sh1: 86, th2: -6, sh2: 80, ua1: 62, fa1: 10, ua2: 55, fa2: 5, hd: 0 };
var CROSS = { tr: -96, th1: -20, sh1: 38, th2: -4, sh2: 88, ua1: 66, fa1: -8, ua2: 40, fa2: -30, hd: 4 };
function bgN(c) { return defsNb() + '<rect x="-1200" y="-1200" width="3040" height="3600" fill="' + (c || "#ecdcc0") + '"/><rect x="-1200" y="-1200" width="3040" height="3600" fill="url(#hatch)" opacity=".24"/>'; }
function pulseG(x, y, r, k) { return gl(x, y, r * 3.6, "gNv", k) + op(k, circle(x, y, r, "#fffbe6", false, 2.2)); }
// ── الصالة: كنبة ولمبة وبرواز ──
var LFY = 900;
function living(t, o) {
  o = o || {}; var s = bgN("#e9d3b0"), i; for (i = -8; i < 20; i++) s += line(i * 84, -900, i * 84, LFY, "#dcc198", 3);
  s += R(-900, LFY, 2440, 900, "#b98a62", 4) + '<rect x="-900" y="' + LFY + '" width="2440" height="900" fill="url(#hatch)" opacity=".5"/>' + E(330, LFY + 66, 330, 40, "#8fb0a6", 3.6) + E(330, LFY + 66, 280, 30, "none", 3, ' stroke-dasharray="14 10"');
  if (o.pic !== 0) s += R(404, 190, 170, 130, "#f8f2e4", 4, 4) + '<path d="M414 310 L460 240 L496 284 L522 258 L564 310 Z" fill="#8aa678" stroke="' + INK + '" stroke-width="2.6"/>' + circle(530, 226, 13, "#f2c14e", false, 2.4);
  if (o.sofa !== 0) s += shape("M-60 880 V470 C-60 430 70 430 78 470 L104 760 H400 C432 760 440 780 440 806 V880 Z", "#5f8d84", true, 4.2) + R(66, 756, 366, 62, "#79a89e", 4, 16) + R(-30, 878, 26, 24, "#6d4a34", 3) + R(400, 878, 26, 24, "#6d4a34", 3) + P_("M10 500 L34 744", "#4a736b", 5);
  if (o.plant !== 0) s += shape("M540 900 L528 800 H610 L598 900 Z", "#c4532c", true, 3.6) + [-34, -12, 14, 38].map(function (a, j) { return G(568, 802, 1, shape("M0 0 C-22 -40 -20 -110 0 -140 C20 -110 22 -40 0 0 Z", j % 2 ? "#6f9a5c" : "#86ad6c", false, 3), a + 2 * Math.sin(t * 1.4 + j)); }).join("");
  return s;
}
// ── الرجل من الجنب: الكعب عند (0,0) والصوابع يمين ──
var FTP = "M-66 -1300 L-52 -760 C-40 -560 -34 -380 -40 -270 C-44 -200 -84 -120 -78 -52 C-74 -8 -44 4 -8 2 C60 -2 90 -20 140 -16 C190 -10 240 4 292 2 L312 -58 C290 -92 224 -120 176 -160 C130 -200 122 -270 124 -340 C128 -480 148 -620 150 -760 L160 -1300 Z";
var FNV = [[62, -1300], [60, -780], [54, -560], [48, -360], [44, -230], [84, -130], [180, -78], [280, -44], [350, -34]], FAR = [[96, -1300], [92, -780], [88, -560], [84, -360], [84, -220], [130, -120], [220, -72], [296, -40]];
// o: wig تحريك صوابع، xr، nerve، blood 0..1، still الدم واقف، weak، grey لون باهت، stone
function footN(x, y, s, t, o) {
  o = o || {}; var g = "", w = (o.wig || 0) * (10 + 16 * Math.sin(t * 6)), i, sk = o.col || "url(#skN)";
  g += '<path d="' + FTP + '" fill="#2a2622" opacity=".16" transform="translate(22 14)"/>';
  for (i = 3; i > 0; i--) g += G(286 + i * 2, -26 - i * 9, 1, shape("M-10 -20 C20 -26 " + f(58 - i * 5) + " -24 " + f(64 - i * 5) + " -4 C" + f(62 - i * 5) + " 14 20 16 -10 12 Z", o.col || "#dda27d", false, 3.2), -w * (0.7 + i * 0.12));
  var toe = G(290, -28, 1, shape("M-12 -34 C24 -46 78 -40 86 -8 C88 20 50 32 -8 30 Z", sk, false, 3.8) + shape("M52 -34 C68 -32 84 -22 84 -8 C74 -4 60 -10 50 -18 Z", o.col ? "#cfd8e2" : "#f8dccf", false, 2.4), -w);
  g += shape(FTP, sk, false, 4) + toe + '<path d="M280 -84 L300 -4" stroke="none"/>' + clipD(FTP, '<path d="M60 -1300 L60 -760 C40 -300 60 -160 240 -70 L320 -60 V-1300 Z" fill="url(#hatch)" opacity=".75"/>');
  g += E(40, -178, 25, 25, o.col || "#eab592", 0) + P_("M18 -190 q22 -20 46 0", SKND, 4) + P_("M-60 -40 q20 26 60 26 M120 -34 q50 -8 90 12", SKND, 3.4) + P_("M-34 -250 q14 40 -6 86", SKND, 3.2);
  if (o.grey) g += op(o.grey, shape(FTP, "#a99db3", false, 4));
  if (o.xr) g += op(o.xr * 0.74, clipD(FTP, '<rect x="-120" y="-1300" width="460" height="1320" fill="#7b5146"/>')) + op(o.xr, bone(28, -1300, 40, -230, 50) + shape("M-60 -30 C-70 -90 -20 -130 30 -120 C70 -110 70 -60 40 -34 C0 -14 -46 -8 -60 -30 Z", "#f3ead4", true, 3) + E(52, -178, 40, 30, "#f3ead4", 3) + bone(116, -112, 236, -52, 32) + bone(262, -44, 300, -34, 20) + bone(316, -30, 350, -28, 15));
  if (o.blood) { var d = smN(FAR); g += op(o.blood, P_(d, INK, 19) + P_(d, o.still ? "#8a5a5c" : REDN, 13)); for (i = 0; i < 12; i++) { var p = o.still ? i / 12 : wrap(t * 0.4 + i / 12, 0, 1), q = along(FAR, p); g += op(o.blood, circle(q[0], q[1], 5, "#ffc2b0", false, 1.6)); } }
  if (o.nerve) { var n = smN(FNV); g += op(o.nerve, P_(n, "#ffd24a", 40, ' opacity=".3"') + P_(n, INK, 19) + P_(n, NRVC, 13) + P_(n, "#fff0b4", 4) + P_("M180 -78 q40 34 100 52 M84 -130 q-30 60 -100 80", INK, 11) + P_("M180 -78 q40 34 100 52 M84 -130 q-30 60 -100 80", NRVC, 6)); for (i = 0; i < 8; i++) { var q2 = along(FNV, wrap(t * 0.45 + i / 8, 0, 1)); g += pulseG(q2[0], q2[1], 8, o.nerve * (1 - (o.weak || 0) * 0.8)); } }
  if (o.cuff) return G(x, y, s, clipD("M-300 -640 H600 V200 H-300 Z", g) + shape("M-84 -800 H186 L196 -600 H-92 Z", "#46587a", true, 5) + P_("M-90 -630 H194", "#35445f", 9)); return G(x, y, s, g + (o.over || ""));
}
var FPR = (function () { var P = [], i; for (i = 0; i < 70; i++) { var u = hash(i * 3 + 1), v = hash(i * 5 + 2); P.push(u < 0.42 ? [-20 + v * 130, -200 - hash(i + 60) * 330] : [-50 + v * 400, -20 - hash(i + 60) * Math.max(24, 130 - v * 110)]); } return P; })();
function fpricks(x, y, s, t, k, big) { if (k <= 0) return ""; var g = ""; FPR.forEach(function (p, i) { if (hash(i + 40) > k) return; var v = Math.sin(wrap(t * (1.1 + hash(i + 5) * 0.9) + hash(i), 0, 1) * Math.PI); if (v > 0.3) g += spark4(p[0], p[1], (14 + hash(i + 9) * 15) * v * (big || 1), hash(i + 2) * 50 - 25, i % 5 === 0 ? "#fff" : i % 3 === 0 ? "#ff9d3c" : "#ffd94f"); }); return G(x, y, s, g); }
function pinN(x, y, rot, s, col) { return G(x, y, s, P_("M0 0 V-52", INK, 6) + P_("M0 0 V-50", "#c9cdd2", 3) + shape("M-15 -52 H15 L10 -66 V-90 L17 -100 H-17 L-10 -90 V-66 Z", col || REDN, false, 3) + P_("M-5 -88 V-68", "#fff", 3), rot); }
// ── قطاع العصب بالعرض: ضغط من فوق، عضم من تحت، والشعيرات حواليه ──
var CYN = 560, HN = 118;
function gau(x) { return Math.exp(-Math.pow((x - 320) / 100, 2)); }
// o: pin الزنقة، cap فتحة الشعيرات، o2 كمية الأكسجين، sig قوة الإشارة بعد الزنقة، rand لخبطة، noP من غير ضغط
function nsec(t, o) {
  o = o || {}; var pin = o.pin || 0, cap = o.cap == null ? 1 : o.cap, o2 = o.o2 == null ? 1 : o.o2, sig = o.sig == null ? 1 : o.sig, rnd = o.rand || 0, s = bgN("#e8a08e"), i, x, k;
  var H = function (x) { return HN * (1 - 0.58 * pin * gau(x)); }, C = function (x) { return CYN + 62 * pin * gau(x) + 4 * Math.sin(x / 90 + t * 1.2); };
  var L = function (fn) { var P = []; for (x = -140; x <= 780; x += 20) P.push([x, fn(x)]); return P; };
  for (i = 0; i < 46; i++) s += P_("M" + f(-160 + hash(i) * 920) + " " + f(60 + hash(i + 50) * 300) + " q36 -14 74 4", "#d6826f", 5);
  s += R(-300, CYN + HN + 62, 1300, 700, "#f3ead4", 4.6) + '<rect x="-300" y="' + (CYN + HN + 62) + '" width="1300" height="34" fill="#e2d3b2"/>'; for (i = 0; i < 44; i++) s += E(-140 + hash(i + 7) * 920, CYN + HN + 124 + hash(i + 17) * 270, 10 + 14 * hash(i), 6 + 9 * hash(i + 3), "#dcc9a2", 2.2);
  // العصب
  var up = L(function (x) { return C(x) - H(x); }), dn = L(function (x) { return C(x) + H(x); }), d = poly(up) + " " + poly(dn.slice().reverse()).replace("M", "L") + " Z", g = "";
  s += '<path d="' + d + '" fill="#ffd24a" opacity="' + (0.25 * sig + 0.12 * Math.sin(t * 5) * sig).toFixed(2) + '" stroke="#ffd24a" stroke-width="50"/>' + '<path d="' + d + '" fill="#f7e3ae" stroke="' + INK + '" stroke-width="5"/>';
  for (i = 0; i < 7; i++) {
    var off = (i - 3) / 3.5, W = L(function (x) { return C(x) + H(x) * off * 0.94 + 5 * Math.sin(x / 34 + i * 2) * (1 - pin * gau(x)) + (rnd ? rnd * 5 * Math.sin(t * 30 + x / 14 + i) : 0); }), dd = poly(W), col = i % 2 ? "#e98f4e" : NRVC;
    g += P_(dd, INK, 23) + P_(dd, col, 17) + P_(dd, i % 2 ? "#f7c08f" : "#fff0b4", 4);
    for (k = 0; k < 5; k++) { var p = wrap(t * 0.42 * (i % 2 ? 1 : -1) + k / 5 + hash(i), 0, 1), px = -120 + p * 880, past = i % 2 ? px > 300 : px < 340, a = past ? clamp(sig + (sig < 0.9 && sig > 0.05 ? 0.3 * Math.sin(t * 23 + k * 5) : 0)) : 1 - rnd; g += pulseG(px, C(px) + H(px) * off * 0.94, 8, a); }
  }
  s += clipD(d, g);
  // الشعيرات: فوق وتحت العصب، وبتضيق عند الزنقة
  [-1, 1].forEach(function (z) {
    var V = L(function (x) { return C(x) + z * (H(x) + 27 * (1 - 0.55 * pin * gau(x))); }), wv = function (x) { return 22 * lerp(1, cap, gau(x) > 0.02 ? Math.min(1, gau(x) * 1.6) : 0) + 1.5; }, a = V.map(function (q) { return [q[0], q[1] - wv(q[0]) / 2]; }), b = V.map(function (q) { return [q[0], q[1] + wv(q[0]) / 2]; });
    for (var j = 0; j < 8; j++) { var bx = -90 + j * 118, by = C(bx) + z * H(bx), wb = 2 + 7 * lerp(1, cap, gau(bx)); s += P_("M" + bx + " " + f(by + z * 22) + " q" + 14 + " " + f(-z * 24) + " 2 " + f(-z * 46), INK, wb + 4) + P_("M" + bx + " " + f(by + z * 22) + " q14 " + f(-z * 24) + " 2 " + f(-z * 46), mix("#9a7b86", REDN, lerp(1, cap, gau(bx))), wb); }
    s += '<path d="' + poly(a) + " " + poly(b.reverse()).replace("M", "L") + ' Z" fill="' + mix("#b0606a", REDN, cap) + '" stroke="' + INK + '" stroke-width="3.6"/>';
    for (k = 0; k < 13; k++) { var rp = wrap(t * 0.3 + k / 13, 0, 1), rx = -130 + rp * 900, ok = cap > 0.5 || rx < 230; if (!ok && cap < 0.3) continue; if (cap <= 0.5) rx = Math.min(rx, 200 + (k % 4) * 10); var ry = C(rx) + z * (H(rx) + 27 * (1 - 0.55 * pin * gau(rx))); s += E(rx, ry, 9, Math.min(7, wv(rx) * 0.36), "#ffb8a4", 2); }
  });
  // الأكسجين
  for (i = 0; i < 16; i++) { if (hash(i + 21) > o2) continue; var zz = i % 2 ? 1 : -1, ox = 20 + (i * 97) % 610, pp = wrap(t * 0.4 + hash(i), 0, 1), oy = C(ox) + zz * lerp(H(ox) + 24, H(ox) * 0.25, pp); s += op(Math.sin(pp * Math.PI) * 1.5, circle(ox, oy, 17, "#cfe6f5", false, 2.8) + T("O₂", ox, oy + 6, 17, "#1f4f7a", 900)); }
  if (rnd) for (i = 0; i < 22; i++) { var sv = Math.sin(wrap(t * (1.3 + hash(i)) + hash(i + 4), 0, 1) * Math.PI), sx = 10 + hash(i + 11) * 620; if (sv > 0.25) s += op(rnd, spark4(sx, C(sx) + (hash(i + 31) - 0.5) * 2.5 * H(sx), 36 * sv, hash(i) * 60, i % 3 ? "#ffd94f" : "#ff9d3c")); }
  // الضغط من فوق
  if (o.press !== 0) { var pr = o.press == null ? 1 : o.press, py = lerp(-140, C(320) - H(320) - 44, pr); s += op(clamp(pr * 3), shape("M-300 -400 V120 C40 130 170 " + f(py * 0.5 + 80) + " 218 " + f(py - 46) + " C262 " + f(py + 14) + " 378 " + f(py + 14) + " 422 " + f(py - 46) + " C470 " + f(py * 0.5 + 80) + " 600 130 940 120 V-400 Z", MUSN, true, 5) + P_("M-40 40 C120 60 220 " + f(py * 0.4) + " 270 " + f(py - 60) + " M680 40 C520 60 420 " + f(py * 0.4) + " 370 " + f(py - 60) + " M320 -60 V" + f(py - 50), "#a94f42", 7)); }
  return s;
}
function o2bar(x, y, k, t) { return card(x, y, 76, 290) + R(x + 20, y + 58, 36, 212, "#e5dcc6", 3, 12) + R(x + 20, y + 58 + 212 * (1 - k), 36, 212 * k, k < 0.4 ? REDN : BLUN, 3, 12) + T("O₂", x + 38, y + 42, 28, INK, 900); }
// ── الركبة من قدام: عضمة الشظية والعصب لافف عليها ──
function kneeN(t, pin) {
  var s = bgN("#dfe3dc"), leg = "M170 -200 C176 100 196 300 214 420 C222 480 210 540 212 600 C214 760 246 960 256 1250 H452 C468 1000 486 800 474 640 C470 560 456 500 466 430 C490 300 510 100 512 -200 Z";
  s += shape(leg, "url(#skN)", false, 5) + clipD(leg, '<rect x="100" y="-200" width="460" height="1500" fill="#7b5146" opacity=".55"/>');
  s += bone(336, -180, 336, 400, 96) + E(300, 424, 50, 46, "#f3ead4", 3.4) + E(376, 424, 50, 46, "#f3ead4", 3.4) + E(338, 380, 44, 52, "#fbf4e2", 3.8) + bone(330, 530, 338, 1240, 84) + bone(436, 560, 424, 1240, 40) + E(434, 556, 32, 34, "#fbf4e2", 3.8);
  var N = [[398, -180], [404, 100], [410, 320], [436 - 0, 470], [474 - 16 * pin, 566], [446, 660], [406, 760], [396, 950], [394, 1240]], d = smN(N), i; s += P_(d, "#ffd24a", 44, ' opacity=".35"') + P_(d, INK, 24) + P_(d, NRVC, 17) + P_(d, "#fff0b4", 5);
  for (i = 0; i < 11; i++) { var p = wrap(t * 0.35 + i / 11, 0, 1), q = along(N, p); s += pulseG(q[0], q[1], 9, q[1] > 560 ? 1 - 0.85 * pin * (0.7 + 0.3 * Math.sin(t * 20 + i)) : 1); }
  var X = lerp(760, 452, pin); s += shape("M" + X + " 566 C" + X + " 450 " + f(X + 90) + " 410 " + f(X + 220) + " 400 L1100 380 V800 L" + f(X + 200) + " 740 C" + f(X + 90) + " 724 " + X + " 680 " + X + " 566 Z", "#46587a", true, 5);
  return s + gl(474, 566, 110 + 12 * Math.sin(t * 7), "gRd", pin);
}
// ── جسم كامل من قدام (تيشيرت وشورت) والأعصاب من الضهر للأطراف. o: nv، xr، half نص أحمر، face، armD الدراع واقع ──
function bodyV(t, o) {
  o = o || {}; var sk = "#e6ae8a", s = "", nv = o.nv || 0, ad = o.armD || 0;
  [-1, 1].forEach(function (z) { var X = function (v) { return 320 + z * v; };
    s += limb3([[X(44), 640], [X(50), 800], [X(52), 960]], sk, 54) + shape("M" + X(28) + " 966 C" + X(24) + " 1000 " + X(36) + " 1012 " + X(66) + " 1012 C" + X(96) + " 1012 " + X(94) + " 984 " + X(78) + " 962 Z", sk, false, 3.8);
    var W = [X(152), 640], b = [X(136), 520]; s += limb3([[X(92), 436], b, W], sk, 36) + limb3([[X(92), 436], [X(118), 484]], "#a9c4d8", 56) + G(W[0], W[1], 1, [-15, -5, 5, 15].map(function (q, i) { return limb3([[q, 20], [q * 1.25, 50 - Math.abs(q) * 0.5]], sk, 9); }).join("") + limb3([[-z * 14, 10], [-z * 28, 32]], sk, 10) + E(0, 14, 23, 25, sk, 0) + P_("M-22 8 q-3 14 6 26 M22 8 q3 14 -6 26", INK, 3)); });
  s += shape("M288 330 H352 V400 H288 Z", sk, false, 0) + P_("M290 330 V392 M350 330 V392", INK, 3.8);
  s += shape("M238 620 L226 760 L308 764 L320 690 L332 764 L414 760 L402 620 Z", "#46587a", true, 4) + shape("M284 384 C300 404 340 404 356 384 C400 392 426 398 438 424 L412 520 L404 660 H236 L228 520 L202 424 C214 398 240 392 284 384 Z", "#a9c4d8", true, 4) + P_("M284 384 C300 412 340 412 356 384", "#f8f2e4", 9);
  if (o.half) { s += op(o.half * (0.42 + 0.1 * Math.sin(t * 6)), P_("M412 436 L456 520 L472 640", REDN, 36) + P_("M412 436 L438 484", REDN, 56) + E(472, 658, 24, 28, REDN, 0) + [-15, -5, 5, 15].map(function (q) { return P_("M" + (472 + q) + " 660 L" + (472 + q * 1.25) + " " + (690 - Math.abs(q) * 0.5), REDN, 9); }).join("") + P_("M364 720 L370 800 L372 958", REDN, 54) + '<path d="M348 966 C344 1000 356 1012 386 1012 C416 1012 414 984 398 962 Z" fill="' + REDN + '"/>' + '<path d="M320 398 L356 386 C400 392 426 398 438 424 L412 520 L404 660 L414 760 L332 764 L320 700 Z" fill="' + REDN + '"/>') + op(o.half, line(320, 180, 320, 1030, REDN, 5, ' stroke-dasharray="16 12"')); }
  s += G(320, 262, 0.74, faceN(t, Object.assign({ open: 1, mood: "calm" }, o.face || {})));
  if (nv) {
    var sp = [[320, 372], [320, 480], [320, 640]], g = "", B = [], i, j;
    [-1, 1].forEach(function (z) { var X = function (v) { return 320 + z * v; }; B.push([[320, 410], [X(60), 412], [X(100), 420], [X(136), 520], [X(150), 630], [X(154), 684]]); B.push([[320, 640], [X(34), 660], [X(48), 800], [X(52), 950], [X(66), 1000]]); B.push([[X(150), 630], [X(170), 676]]); B.push([[X(150), 630], [X(138), 674]]); });
    for (i = 0; i < 9; i++) g += R(302, 396 + i * 27, 36, 20, "#f3ead4", 2.6, 6); var A = [sp].concat(B);
    A.forEach(function (b, k) { var d = poly(b); g += P_(d, "#ffd24a", k ? 24 : 34, ' opacity=".32"') + P_(d, INK, k ? 12 : 16) + P_(d, NRVC, k ? 7 : 11); });
    B.forEach(function (b, k) { for (j = 0; j < 4; j++) { var q = along(b, wrap(t * 0.5 + j / 4, 0, 1)); g += pulseG(q[0], q[1], 6, 1); } }); s += op(nv, g);
  }
  return s;
}
// ── إيد مدلدلة من المعصم (شلل ليلة السبت). up 0 مدلدلة، 1 مرفوعة ──
function wristD(x, y, s, t, up, try_) {
  var a = lerp(72, -8, up) + (try_ || 0) * 5 * Math.sin(t * 15), sk = "url(#skN)", H = "M-14 -40 C30 -54 90 -50 128 -36 C134 -10 130 22 120 36 C80 46 20 46 -14 38 Z", g = "";
  [[126, -26, 82, -4], [130, -8, 94, 2], [128, 12, 86, 6], [120, 28, 66, 12]].forEach(function (q, i) { g = G(q[0], q[1], 1, shape("M-16 -13 C20 -17 " + (q[2] - 14) + " -15 " + q[2] + " -6 C" + (q[2] + 6) + " 6 " + (q[2] - 10) + " 13 -16 13 Z", sk, false, 3.6), lerp(16 + i * 4, q[3], up)) + g; });
  g += shape(H, sk, false, 3.8) + G(20, 30, 1, shape("M-14 -16 C20 -14 60 4 76 24 C76 40 58 40 46 32 C20 22 -10 14 -20 6 Z", sk, false, 3.6), 14) + P_("M70 -30 q10 18 4 40", SKND, 3);
  return G(x, y, s, shape("M-620 -78 C-400 -84 -160 -58 10 -42 C24 -20 22 20 8 40 C-160 60 -400 84 -620 86 Z", sk, true, 4.2) + G(0, 0, 1, g, a) + shape("M-620 -96 H-330 C-316 -40 -316 50 -330 104 H-620 Z", "#a9c4d8", true, 4.2) + P_("M-346 -94 q14 98 0 196", "#7fa3bd", 9));
}
function docN(x, y, s, P, o) { return person(x, y, s, P, Object.assign({ who: "fikri", coat: 1 }, o || {})); }
function pill(x, y, s, rot) { return G(x, y, s, R(-46, -20, 92, 40, "#f8f2e4", 3.4, 20) + '<path d="M0 -20 H26 a20 20 0 0 1 0 40 H0 Z" fill="#e0913c" stroke="' + INK + '" stroke-width="3.4"/>' + P_("M-30 -8 h20", "#fff", 5), rot); }
function ambul(x, y, s, t) { var b = Math.sin(t * 9) > 0; return G(x, y, s, gl(-20, -196, 110, b ? "gRd" : "gNv", 0.8) + R(-44, -196, 48, 26, b ? REDN : BLUN, 3.6, 6) + shape("M-190 -20 V-170 H90 L150 -100 C180 -94 190 -80 190 -60 V-20 Z", "#fbf7ec", true, 4.4) + '<rect x="-188" y="-84" width="376" height="20" fill="' + REDN + '"/>' + shape("M66 -154 H88 L132 -102 H66 Z", "#9fc3d8", false, 3.4) + R(-120, -152, 62, 60, "#fbf7ec", 0) + '<path d="M-98 -150 h20 v18 h18 v20 h-18 v18 h-20 v-18 h-18 v-20 h18 Z" fill="' + REDN + '" stroke="' + INK + '" stroke-width="2.6"/>' + [-104, 108].map(function (w) { return circle(w, -14, 34, "#2f2d2b", false, 4) + circle(w, -14, 14, "#c9cdd2", false, 3) + G(w, -14, 1, line(-12, 0, 12, 0, INK, 3) + line(0, -12, 0, 12, INK, 3), t * 400); }).join("")); }
// التنميل: مشهد لكل سطر. العالم 640×1045
// 0: زي أول مشهد في المرجع: إيد من فوق على الملاية بتشكشك، ننزل مع الدراع والعصب ينوّر لحد الراس اللي نايمة عليه، وبعدين نبعد ونشوف الجسم كله
// الدراع متصغّر HK عشان الإيد تبقى قد الوش
var HK = 0.62, HX = 322, HY = 1900;
function HP(x, y) { return [HX + (x - HX) * HK, HY + (y - HY) * HK]; }
shot(0, function (u, d) {
  var a = cue(0, "جوه") - 0.1, b = cue(0, "لما") - 0.1, k1 = ease((u - a) / (b - a + 0.25)), k2 = ease((u - b - 0.3) / 1.1);
  return [lerp(lerp(322, 335, k1), 395, k2), lerp(lerp(1070, 1540, k1), 1470, k2), lerp(lerp(1.4 + 0.06 * clamp(u / a), 1.25, k1), 0.73, k2)];
}, function (u, d, t) {
  var a = cue(0, "جوه") - 0.1, b = cue(0, "لما") - 0.1, x = ease((u - a) / 0.7), e = ease((u - b) / 0.6), P = HP(322, 1330); NPIN = 1330;
  var s = bedN() + '<g transform="translate(' + f(HX * (1 - HK)) + ' ' + f(HY * (1 - HK)) + ') scale(' + HK + ')">' + armN(t, { xr: x, nerve: x, weak: e, tw: 1.2 }) + pricks(t, lerp(0.95, 0.8, x), lerp(1.1, 1.7, e)) + '</g>' + sleepN(t);
  s += gl(P[0], 1500, 105 + 12 * Math.sin(t * 7), "gRd", e) + op(e, P_("M170 1470 l-44 -24 M160 1516 h-54 M500 1470 l44 -24 M510 1516 h54", "#d8392e", 12)) + zzz(560, 1600, t, 0.4 + 0.6 * e, "#f8f2e4");
  return s;
});
function FARM(x, y, s, t, z) { return '<g transform="translate(' + x + " " + f(y) + ") scale(" + s * z + " " + s + ') translate(-322 -1340)">' + clipD("M0 0 H800 V1460 H0 Z", armN(t, {})) + '</g>'; }
function crossScene(t, P, o, room) { return living(t, room) + pj(170, 740, 3.5, P, o); }
function lerpP(A, B, k) { return lerpPose(A, B, ease(k)); }
// 1: الدم وقف؟ واللون طبيعي
shot(1, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var a = cue(1, "طب") - 0.15, k = ease((u - a) / 0.45), st = u > cue(1, "وقف"), c = cue(1, "ليه"), n = ease((u - c) / 0.4), s = bgN("#ead9ba");
  if (k < 1) s += op(1 - k, footN(200, 930, 1.12, t, { xr: 0.9, blood: 1, still: st }) + G(296, 260, 1 + 0.25 * pop((u - cue(1, "وقف")) / 0.3), R(-92, -26, 184, 52, "#b9bcc0", 4, 12) + R(-12, -70, 24, 50, "#9aa0a6", 3.6) + G(0, -72, 1, R(-60, -12, 120, 24, REDN, 4, 12), 90 * ease((u - cue(1, "الدم")) / 0.6))) + tag("الدم وقف؟", 480, 470, nk(u, 1, "وقف"), REDN, 40));
  if (k > 0) s += op(k, '<rect x="-300" y="-300" width="1300" height="830" fill="#b9cad8"/><rect x="-300" y="530" width="1300" height="900" fill="#f0dfbf"/>' + line(-300, 530, 1000, 530, INK, 5) + clipD("M-300 -300 H1000 V528 H-300 Z", footN(210, 470, 0.92, t, { col: "#a9b6cc" })) + clipD("M-300 533 H1000 V1500 H-300 Z", footN(210, 990, 0.92, t, {}) + fpricks(210, 990, 0.92, t, 0.6 * n, 1)) + tag("من غير دم", 480, 140, k, BLUN, 38) + tag("رجلك المنمّلة", 440, 640, nk(u, 1, "لونها"), GRNN, 36) + qMark(540, 810, (u - cue(1, "طبيعي؟") + 0.1) / 0.35, t, 1));
  return s;
});
// 2: السر في العصب
shot(2, camMove([320, 540, 1.0], [325, 560, 1.12]), function (u, d, t) {
  var b = ease((u - cue(2, "السر") - 1.5) / 0.6), n = ease((u - cue(2, "العصب.") + 0.35) / 0.45), s = bgN(n > 0.4 ? "#5b5a78" : "#ead9ba"), x = ease(u / 0.5);
  return s + footN(140, 935, 1.16, t, { xr: x, blood: x * (1 - 0.72 * b), nerve: Math.max(0, n) }) + op(1 - n, tag("الدم", 480, 330, nk(u, 2, "الدم"), REDN, 44)) + tag("العصب", 480, 330, nk(u, 2, "العصب."), "#a8730f", 54);
});
// 3: كابل من الضهر للصباع
shot(3, function (u, d) { var a = cue(3, "ماشي"), k = ease((u - a) / 1.5); return [lerp(320, 450, k), lerp(560, 600, k), lerp(1, 1.62, k)]; }, function (u, d, t) {
  var k = ease((u - 0.1) / 0.7), c = nk(u, 3, "كابل"), out = ease((u - cue(3, "ماشي")) / 0.3), s = bgN("#cfdcd6") + bodyV(t, { nv: k, face: { ly: 4, lx: 4 } });
  s += op(1 - out, inset(520, 230, 112, c, '<rect x="-130" y="-130" width="260" height="260" fill="#f8f2e4"/>' + [[-22, "#c4532c"], [0, "#f2c14e"], [22, "#4f86c0"]].map(function (q) { return P_("M-20 " + q[0] * 0.6 + " C20 " + q[0] + " 40 " + q[0] * 1.5 + " 82 " + q[0] * 1.9, INK, 17) + P_("M-20 " + q[0] * 0.6 + " C20 " + q[0] + " 40 " + q[0] * 1.5 + " 82 " + q[0] * 1.9, q[1], 11) + circle(88, q[0] * 1.95, 7, "#e0913c", false, 2); }).join("") + shape("M-140 -40 H0 V40 H-140 Z", "#3b3f46", true, 4)) + tag("كابل كهربا", 520, 366, c, INK, 28));
  return s + op(out, ring(474, 690, 40, t, ease(nk(u, 3, "صباعك."))) + ring(320, 420, 40, t, ease(nk(u, 3, "ضهرك"))));
});
// 4: أسلاك إحساس وحركة
shot(4, camMove([330, 540, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = bgN("#5b5a78"), i, j, ks = nk(u, 4, "إحساس"), km = nk(u, 4, "حركة."), o = ease(u / 0.9);
  for (i = 0; i < 13; i++) { var y = 400 + i * 22, m = i % 2, ye = lerp(y, 230 + i * 50, o), P = [[420, y + 4], [330, y], [200, lerp(y, ye, 0.75)], [60, ye], [-60, ye]], dd = smN(P), kk = clamp(m ? km : ks), col = m ? "#e98f4e" : "#6fb0e0"; s += P_(dd, col, 30, ' opacity="' + (0.35 * kk).toFixed(2) + '"') + P_(dd, INK, 17) + P_(dd, mix(NRVC, col, kk), 11) + P_(dd, "#fff6d8", 3); for (j = 0; j < 3; j++) { var p = wrap(t * 0.5 + j / 3 + hash(i), 0, 1), q = along(P, m ? 1 - p : p); s += pulseG(q[0], q[1], 6.5, 1); } }
  s += shape("M400 366 H900 V704 H400 C370 640 370 430 400 366 Z", "#f0d48c", true, 5) + P_("M470 366 q-28 168 0 338 M560 366 q-28 168 0 338", "#c9a04c", 5) + E(402, 535, 46, 169, "#fbeec2", 5);
  for (i = 0; i < 26; i++) { var an = i * 2.4, r = Math.sqrt(i / 26); s += circle(402 + Math.cos(an) * r * 34, 535 + Math.sin(an) * r * 146, 9.5, i % 2 ? "#e98f4e" : "#6fb0e0", false, 2.6); }
  return s + tag("آلاف الأسلاك", 415, 250, nk(u, 4, "آلاف"), INK, 38) + tag("إحساس", 440, 830, ks, "#2f6f9f", 42) + tag("حركة", 440, 930, km, ORANGE, 42);
});
// 5: السرعة
shot(5, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var k = ease((u - cue(5, "بسرعة")) / 1.0), s = bgN("#bcd3dc"), i, an = lerp(-200, -28, k) + 2 * Math.sin(t * 20);
  s += R(-300, 846, 1300, 500, "#5b5f66", 4.6); for (i = -3; i < 9; i++) s += R(wrap(i * 150 - t * 420, -300, 1050), 930, 84, 14, "#f8f2e4", 0, 4);
  s += R(-300, 822, 1300, 24, "#8aa678", 4);
  s += circle(320, 330, 208, "#f8f2e4", false, 6) + circle(320, 330, 184, "#2f3440", false, 4);
  for (i = 0; i <= 8; i++) { var b = (-205 + i * 28.75) * Math.PI / 180, c = Math.cos(b), z = Math.sin(b); s += line(320 + c * 150, 330 + z * 150, 320 + c * 176, 330 + z * 176, i > 4 ? "#ff7a5c" : "#fff", 7) + T(ar(i * 20), 320 + c * 122, 330 + z * 122 + 10, 26, i > 4 ? "#ff9d86" : "#fff", 900); }
  s += G(320, 330, 1, shape("M-20 -8 L150 -3 L150 3 L-20 8 Z", ORANGE, false, 3), an) + circle(320, 330, 20, ORANGE, false, 4) + T("كم/ساعة", 320, 442, 26, "#fff", 700);
  var tb = "M-200 680 C0 650 200 710 400 676 S760 690 900 676"; s += P_(tb, "#ffd24a", 90, ' opacity=".35"') + P_(tb, INK, 66) + P_(tb, "#f0d48c", 56) + P_(tb, "#fbeec2", 14);
  for (i = 0; i < 4; i++) { var x = wrap(t * 900 + i * 260, -120, 920); s += P_("M" + f(x - 130) + " 680 H" + f(x), "#fff6c8", 16, ' opacity=".7"') + pulseG(x, 680, 17, 1); }
  var cx = 250 + 16 * Math.sin(t * 2); s += G(cx, 916, 1.15, shape("M-110 0 C-116 -40 -90 -46 -66 -50 C-46 -92 40 -96 66 -50 C100 -46 116 -36 112 0 Z", "#c4532c", true, 4) + shape("M-48 -52 C-34 -80 -10 -80 -4 -80 V-52 Z M8 -80 C36 -80 46 -62 50 -52 H8 Z", "#cfe6f0", false, 3) + [-62, 62].map(function (w) { return circle(w, 0, 24, "#2a2622", false, 3) + circle(w, 0, 10, "#c9cdd2", false, 2.4); }).join(""));
  return s + tag("+١٠٠ كم/س", 460, 592, nk(u, 5, "مية"), ORANGE, 40);
});
// 6: رجل على رجل، والعصب جنب الركبة
shot(6, function (u, d) { var a = cue(6, "العصب") - 0.15; return u < a ? [lerp(330, 370, u / a), lerp(600, 690, ease(u / a)), lerp(1.0, 1.5, ease(u / a))] : [340, lerp(540, 556, clamp((u - a) / 2)), lerp(1.0, 1.14, clamp((u - a) / 2))]; }, function (u, d, t) {
  var a = cue(6, "العصب") - 0.15, k = ease((u - a) / 0.3), s = "";
  if (k < 1) { var c = (u - cue(6, "حاطط") + 0.2) / 0.55; s = crossScene(t, lerpP(SITN, CROSS, c), {}); var J = jw(170, 740, 3.5, CROSS, "K1"); s += ring(J[0] + 6, J[1], 54, t, ease(nk(u, 6, "رجل،"))); }
  if (k > 0) { var pi = ease((u - cue(6, "بيتزنق") + 0.1) / 0.4) * (0.94 + 0.06 * Math.sin(t * 5)); s += op(k, kneeN(t, pi) + tag("العصب", 160, 250, nk(u, 6, "العصب"), "#a8730f", 40) + op(pi, arrow(640, 566, 520, 566, REDN, 13)) + tag("زنقة!", 160, 700, nk(u, 6, "بيتزنق"), REDN, 46)); }
  return s;
});
// 7: نفس الزنقة في الدراع
shot(7, function (u, d) { var a = cue(7, "نفس"); var k = ease((u - a) / 0.8), k2 = ease((u - cue(7, "إيدك.") + 0.25) / 0.5); return [lerp(320, 322, k), lerp(lerp(560, 640, k), 840, k2), lerp(lerp(1.02, 1.9, k), 1.8, k2)]; }, function (u, d, t) {
  var x = ease((u - cue(7, "نفس") + 0.1) / 0.5), P = AP(326, 1330), z = ease(nk(u, 7, "الزنقة"));
  return nightN(t) + sleepBed(t, { xr: x, nerve: x, weak: z, tw: 0.6 }) + zzz(70, 440, t, 1, "#f8f2e4") + gl(P[0], P[1] - 4, 70 + 8 * Math.sin(t * 7), "gRd", z) + ring(P[0], P[1] - 2, 52, t, z) + G(AX, AY, AS, pricks(t, 0.8 * ease(nk(u, 7, "إيدك.")), 1.4), 180);
});
// 8–9: قطاع العصب المشترك
shot(8, function (u, d) { var k = ease((u - cue(8, "الشعيرات") + 0.4) / 0.9); return [320, lerp(540, 520, k), lerp(1.0, 1.3, k)]; }, function (u, d, t) {
  var p = ease((u - 0.1) / 0.9), c = ease((u - cue(8, "بيقفل")) / 1.0), s = nsec(t, { pin: p, press: p, cap: lerp(1, 0.06, c), o2: lerp(1, 0.55, c), sig: lerp(1, 0.6, c) }), z = 1 - ease((u - cue(8, "الشعيرات")) / 0.3);
  s += op(z, tag("ضغط", 320, 230, nk(u, 8, "الضغط"), REDN, 48)) + op(ease(nk(u, 8, "الشعيرات")), P_("M190 270 L128 408", INK, 5) + E(128, 408, 10, 10, "#fff", 3)) + tag("شعيرات دموية", 310, 250, nk(u, 8, "الشعيرات"), REDN, 36) ;
  return s + tag("العصب", 430, 800, nk(u, 8, "العصب"), "#a8730f", 38);
});
shot(9, camMove([320, 530, 1.12], [330, 545, 1.0]), function (u, d, t) {
  var k = ease((u - cue(9, "يقل،") + 0.3) / 0.8), c = ease((u - cue(9, "تتقطع") + 0.3) / 0.5), s = nsec(t, { pin: 1, cap: 0.06, o2: lerp(0.55, 0.12, k), sig: lerp(0.7, 0.06, c) });
  s += o2bar(40, 700, lerp(0.85, 0.16, k) + 0.02 * Math.sin(t * 8), t);
  return s + pbub(470, 560, nk(u, 9, "تتقطع"), P_("M-40 -40 L40 40 M40 -40 L-40 40", INK, 26) + P_("M-40 -40 L40 40 M40 -40 L-40 40", REDN, 17)) + tag("الإشارة بتقطع", 420, 830, nk(u, 9, "تتقطع"), REDN, 36);
});
// 10: رسالة المخ
var MSG = [[300, 350], [306, 470], [380, 560], [470, 620], [430, 730], [330, 790], [205, 860]];
shot(10, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var s = bgN("#d5dfe3"), dd = smN(MSG), a = cue(10, "والرسالة") - 0.1, p = clamp((u - a) / (cue(10, "ضعيفة") - a + 0.4)), pp = p < 1 ? lerp(0, 0.6, ease(p)) : 0.6, fd = ease((u - cue(10, "أو")) / 0.9), w = ease(nk(u, 10, "ضعيفة")), q = along(MSG, pp + 0.08 * fd);
  s += headPro(262, 210, 0.66, t, {}) + gl(250, 160, 130 + 10 * Math.sin(t * 6), "gNv", 0.55);
  s += footN(150, 1010, 0.62, t, { cuff: 1 }) + P_(dd, "#ffd24a", 40, ' opacity=".3"') + P_(dd, INK, 24) + P_(dd, NRVC, 17) + P_(dd, "#fff0b4", 5);
  s += gl(462, 640, 80 + 8 * Math.sin(t * 7), "gRd", 1) + G(462, 636, 1, shape("M-70 -34 L-16 -14 V14 L-70 34 Z M70 -34 L16 -14 V14 L70 34 Z", "#8c867b", true, 4), -10);
  var en = card(-62, -40, 124, 80, "#fbf7ec") + P_("M-60 -38 L0 10 L60 -38", INK, 4) + circle(0, 8, 12, REDN, false, 3);
  s += op(1 - fd, G(q[0], q[1], lerp(pop((u - a) / 0.3), 0.55, w), en, 6 * Math.sin(t * 9)));
  s += op(1 - ease((u - a) / 0.3), bubble("حرّكي صوابعك!", 470, 380, nk(u, 10, "حرّكي"), 34));
  return s + tag("ضعيفة…", 500, 780, nk(u, 10, "ضعيفة"), ORANGE, 38) + qMark(500, 920, nk(u, 10, "توصلش."), t, 0.9);
});
// 11: رجل تقيلة
shot(11, camMove([310, 600, 1.05], [330, 660, 1.3]), function (u, d, t) {
  var h = Math.abs(Math.sin(t * 3)) * ease((u - 0.3) / 0.5), P = Object.assign({}, SITN, { tr: -74 + 4 * h, th1: 0 - 6 * h, sh1: 88 - 4 * h, ua1: 58, fa1: 40, ua2: 50, fa2: 46, hd: 12 }), k = ease(nk(u, 11, "تقيلة،")), g = ease(nk(u, 11, "مش"));
  var s = living(t) + pj(170, 740, 3.5, P, { leg: mix("#46587a", "#9a958c", Math.max(k, g)), mouth: 1 }), A = jw(170, 740, 3.5, P, "A1");
  s += op(k, P_("M" + f(A[0]) + " " + f(A[1] - 6) + " q50 -26 88 20", INK, 9) + circle(A[0] + 120, A[1] + 26, 48, "#4a4d52", true, 4.4) + T("طن", A[0] + 120, A[1] + 38, 34, "#fff", 900));
  s += P_("M" + f(A[0] - 50) + " " + f(A[1] - 70 - 10 * h) + " l-16 -20 M" + f(A[0] + 44) + " " + f(A[1] - 84 - 10 * h) + " l14 -20", ORANGE, 7);
  return s + bubble("دي رجلي أنا؟!", 410, 350, nk(u, 11, "مش"), 34);
});
// 12: الدم بيرجع
shot(12, function (u, d) { var a = cue(12, "الدم") - 0.15; return u < a ? [lerp(330, 340, u / a), 640, 1.2] : [320, 545, lerp(1.2, 1.0, ease((u - a) / 1.6))]; }, function (u, d, t) {
  var a = cue(12, "الدم") - 0.15, k = ease((u - a) / 0.25), s = "";
  if (k < 1) s += crossScene(t, lerpP(CROSS, SITN, (u - 0.25) / 0.7), {}) + P_("M400 560 q70 20 60 100", ORANGE, 9) + G(458, 668, 1, P_("M-18 -14 L2 6 L18 -18", ORANGE, 9));
  if (k > 0) { var r = ease((u - a) / 0.9), z = ease((u - cue(12, "والأكسجين")) / 0.8); s += op(k, nsec(t, { pin: 1 - r, press: 1 - r, cap: lerp(0.06, 1, r), o2: lerp(0.15, 1, z), sig: lerp(0.06, 0.7, z) }) + o2bar(520, 710, lerp(0.16, 0.92, z), t) + tag("الدم رجع", 240, 260, nk(u, 12, "يرجع"), REDN, 46)); }
  return s;
});
// 13: صحي متلخبط
shot(13, function (u, d) { var a = cue(13, "من") - 0.1; return u < a ? [320 + 5 * Math.sin(u * 40) * (u > cue(13, "متلخبط،") ? 1 : 0), 540, lerp(1.0, 1.08, u / a)] : [320, 560, 1.02]; }, function (u, d, t) {
  var a = cue(13, "من") - 0.1, k = ease((u - a) / 0.3), r = ease((u - cue(13, "بيصحى")) / 0.6), s = "";
  if (k < 1) s += nsec(t, { press: 0, o2: 0.3, sig: 1, rand: r }) + G(320, 250, 1 + 0.06 * Math.sin(t * 22), pbub(0, 0, nk(u, 13, "متلخبط،"), P_("M-46 40 C-90 -20 -20 -70 20 -40 C60 -10 20 40 -10 20 C-40 0 0 -40 50 -30 C100 -20 80 50 40 50", INK, 20) + P_("M-46 40 C-90 -20 -20 -70 20 -40 C60 -10 20 40 -10 20 C-40 0 0 -40 50 -30 C100 -20 80 50 40 50", ORANGE, 12))) + tag("إشارات عشوائية", 320, 860, nk(u, 13, "عشوائية"), ORANGE, 40);
  if (k > 0) s += op(k, bgN("#ead9ba") + footN(150, 930, 1.12, t, { xr: 0.5, nerve: 1 }) + fpricks(150, 930, 1.12, t, 1, 1.2) + G(490, 420, 1, circle(0, 0, 92, "#f8f2e4", false, 5) + G(16, 34, 1.0, hand(0, 0, 0.8, -20)) + line(-64, 64, 64, -64, REDN, 15) + circle(0, 0, 92, "none", false, 5)) + tag("محدش لمسك", 480, 570, nk(u, 13, "حاجة"), INK, 34));
  return s;
});
// 14: ألف دبوس
shot(14, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(14, "كأن") - 0.1, k = ease((u - a) / 0.35), s = bgN("#ead9ba"), i;
  if (k < 1) s += op(1 - k, headPro(270, 430, 1.05, t, {}) + gl(260, 350, 220 + 16 * Math.sin(t * 8), "gNv", 0.6) + [0, 1, 2, 3, 4, 5].map(function (i) { var p = wrap(t * 0.8 + i / 6, 0, 1); return spark4(lerp(150, 232, p), lerp(1040, 560, p), 26, i * 20, "#ffd94f"); }).join("") + cloud(500, 190, 1.1, "", nk(u, 14, "اللخبطة")) + op(ease(nk(u, 14, "لشكشكة،")), T("شكشكة!", 502, 204, 38, ORANGE, 900)) + (u < cue(14, "لشكشكة،") ? pbub(500, 190, nk(u, 14, "دي"), T("؟؟", 0, 18, 60, INK, 900)) : ""));
  if (k > 0) { var g = footN(150, 930, 1.12, t, {}); for (i = 0; i < 34; i++) { var q = FPR[i * 2], kk = pop((u - a - 0.2 - i * 0.022) / 0.3), j = Math.abs(Math.sin(t * 9 + i * 1.7)) * 20, rot = hash(i + 3) * 120 - 60; if (kk > 0) { var an = rot * Math.PI / 180; g += pinN(150 + q[0] * 1.12 + Math.sin(an) * (j + 60 * (1 - kk)), 930 + q[1] * 1.12 - Math.cos(an) * (j + 60 * (1 - kk)), rot, 0.8, ["#d8392e", "#4f86c0", "#f2c14e", "#5f8f3f"][i % 4]); } } s += op(k, g + tag("ألف دبوس!", 455, 380, nk(u, 14, "ألف"), REDN, 46)); }
  return s;
});
// 15: علامة كويسة
shot(15, camMove([320, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var k = ease((u - cue(15, "علامة")) / 1.1), s = nsec(t, { press: 0, rand: 1 - k, sig: 1, o2: 0.8 });
  s += tag("شكشكة", 320, 240, u < cue(15, "علامة") ? nk(u, 15, "الشكشكة") : 0, ORANGE, 46);
  return s + check(320, 220, nk(u, 15, "علامة")) + tag("العصب بيرجع يشتغل", 320, 850, nk(u, 15, "بيرجع"), GRNN, 42);
});
// 16: تعمل إيه
shot(16, function (u, d) { var a = cue(16, "وحرّك") - 0.1; return u < a ? [330, 610, lerp(1.0, 1.15, u / a)] : [325, 560, lerp(1.0, 1.06, (u - a) / 3)]; }, function (u, d, t) {
  var a = cue(16, "وحرّك") - 0.1, k = ease((u - a) / 0.3), r = ease((u - cue(16, "الإحساس") + 0.2) / 0.8), s = "";
  if (k < 1) { s += crossScene(t, lerpP(CROSS, SITN, (u - cue(16, "شيل")) / 0.6), {}) + (u < cue(16, "شيل") ? qMark(440, 440, nk(u, 16, "إيه؟"), t, 1.1) : tag("شيل الضغط", 420, 440, nk(u, 16, "شيل"), GRNN, 40)); }
  if (k > 0) s += op(k, bgN("#d3dfc6") + footN(150, 930, 1.12, t, { wig: 1 }) + fpricks(150, 930, 1.12, t, 0.9 * (1 - r), 1) + P_("M556 820 q36 50 0 100 M584 800 q46 70 0 140", ORANGE, 8) + tag("بالراحة", 490, 690, nk(u, 16, "بالراحة"), ORANGE, 40) + G(490, 330, pop((u - cue(16, "الإحساس")) / 0.35) * 0.95, circle(0, 0, 138, "#f8f2e4", false, 5) + faceN(t, { open: 1, mood: "smile", up: 5 })));
  return s;
});
// 17: ما تقومش على طول
var UPN = { tr: -84, th1: 82, sh1: 94, th2: 100, sh2: 100, ua1: 110, fa1: 70, ua2: 70, fa2: 50, hd: 0 }, FALN = { tr: -38, th1: 118, sh1: 170, th2: 70, sh2: 96, ua1: 0, fa1: -20, ua2: -30, fa2: -50, hd: -10 };
shot(17, camMove([330, 600, 1.0], [370, 620, 1.12]), function (u, d, t) {
  var g = ease((u - 0.2) / 0.7), a = cue(17, "لأن"), f1 = ease((u - a - 0.2) / 0.5) * 0.3, f2 = ease((u - cue(17, "وممكن")) / 0.5), k = Math.max(f1 + 0.05 * Math.sin(t * 12) * f1 / 0.3, f2), P = lerpPose(lerpPose(SITN, UPN, g), FALN, k), J = joints(P), lo = Math.max(J.A1[1], J.A2[1]), x = lerp(lerp(170, 320, g), 270, k), y = lerp(740, 884 - lo * 3.5, g), s = living(t, { plant: 0, pic: 0 });
  var A = [x + J.A1[0] * 3.5, y + J.A1[1] * 3.5]; s += pj(x, y, 3.5, P, { mouth: k > 0.2 });
  s += op(g, [0, 1, 2, 3, 4, 5].map(function (i) { return spark4(A[0] - 30 + (i * 37) % 90, A[1] - 50 + (i * 23) % 60, 18 * Math.abs(Math.sin(t * 5 + i)), i * 20, i % 2 ? "#ff9d3c" : "#ffd94f"); }).join(""));
  return s + crossMark(520, 220, 1.3, nk(u, 17, "على")) + tag("مش حاسة بالأرض", 300, 990, nk(u, 17, "بالأرض"), REDN, 38);
});
// 18: دقايق
shot(18, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var k = clamp(u / Math.max(0.6, cue(18, "دقايق.") + 0.3)), s = bgN("#d3dfc6") + footN(210, 990, 0.82, t, { wig: 0.4 }) + fpricks(210, 990, 0.82, t, 0.95 * (1 - k), 1.1), i, a = k * 6.283 * 0.5 - 1.5708;
  s += circle(430, 310, 172, INK, false, 0) + circle(424, 302, 170, "#f8f2e4", false, 6) + '<path d="M424 302 L424 160 A142 142 0 ' + (k > 0.99 ? 1 : 0) + " 1 " + f(424 + Math.cos(a) * 142) + " " + f(302 + Math.sin(a) * 142) + ' Z" fill="#9cc07c" opacity=".8"/>';
  for (i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(424 + Math.cos(b) * 134, 302 + Math.sin(b) * 134, 424 + Math.cos(b) * 154, 302 + Math.sin(b) * 154, INK, 6); }
  s += line(424, 302, 424 + Math.cos(a) * 128, 302 + Math.sin(a) * 128, REDN, 9) + line(424, 302, 484, 270, INK, 11) + circle(424, 302, 12, INK);
  return s + tag("دقايق ويروح", 420, 560, nk(u, 18, "دقايق."), GRNN, 44);
});
// 19: اكشف
shot(19, function (u, d) { var a = cue(19, "ممكن") - 0.1; return u < a ? [320, lerp(560, 600, u / a), lerp(1.0, 1.1, u / a)] : [320, 540, lerp(1.0, 1.04, (u - a) / 4)]; }, function (u, d, t) {
  var a = cue(19, "ممكن") - 0.1, b = cue(19, "اكشف،") - 0.35, k = ease((u - a) / 0.35), h = ease((u - b) / 0.3), s = "", i;
  if (h < 1) { s += living(t, { pic: 0 }) + pj(170, 740, 3.5, Object.assign({}, SITN, { hd: 14, ua1: 70, fa1: 30 }), {}); var A = jw(170, 740, 3.5, SITN, "A1"); s += [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return spark4(A[0] - 40 + (i * 41) % 110, A[1] - 110 + (i * 29) % 110, 22 * Math.abs(Math.sin(t * 5 + i)), i * 20, i % 2 ? "#ff9d3c" : "#ffd94f"); }).join(""); s += G(380, 420, 1, card(-110, -90, 330, 180) + T("تاني؟!", 55, -40, 34, REDN, 900) + ["السبت", "الحد", "الاتنين"].map(function (w, i) { return R(-92 + i * 100, -20, 92, 88, "#fff", 3, 8) + T(w, -46 + i * 100, 10, 22, INK, 700) + G(-46 + i * 100, 42, pop((u - cue(19, "بيتكرر") - i * 0.35) / 0.3), P_("M-14 -14 L14 14 M14 -14 L-14 14", REDN, 7)); }).join("")); }
  if (h > 0 && k < 1) s += op(h, bgN("#cfdedb") + R(-300, 900, 1300, 500, "#a9b8b4", 4) + G(-135, -40, 1, R(360, 200, 190, 150, "#f8f2e4", 4, 8) + '<path d="M438 228 h34 v30 h30 v34 h-30 v30 h-34 v-30 h-30 v-34 h30 Z" fill="' + REDN + '"/>') + R(60, 780, 200, 120, "#e9dcc0", 4, 8) + pj(150, 752, 3.3, Object.assign({}, SITN, { hd: 4 }), {}) + docN(470, 900 - 96 * 3.4, 3.4, Object.assign({}, POSE.STAND, { ua1: 40, fa1: 20 + 6 * Math.sin(t * 4), ua2: 60, fa2: 30 }), { flip: 1 }) + tag("اكشف", 320, 980, nk(u, 19, "اكشف،"), GRNN, 54));
  if (k > 0) {
    var c1 = nk(u, 19, "سكر"), c2 = nk(u, 19, "نقص"), c3 = nk(u, 19, "عصب"), C = function (y, k, col, ic, tx) { return pbub(320, y, k, card(-270, -128, 540, 256, "#fbf7ec") + R(-270, -128, 200, 256, col, 3, 14) + G(-170, 0, 1, ic) + T(tx, 95, 16, 46, INK, 900)); };
    s += op(k, bgN("#cfdedb") + C(215, c1, "#f3c9bd", dropS(-24, 6, 2.1, REDN) + R(18, -10, 54, 54, "#fff", 3.6, 6) + R(34, -50, 44, 44, "#fff", 3.6, 6), "السكر") + C(520, c2, "#f7dfae", pill(0, -24, 1.35, -24 + 5 * Math.sin(t * 3)) + T("ب١٢", 4, 74, 40, "#a8730f", 900), "نقص ب١٢") + C(825, c3, "#cfdcf0", P_("M-90 0 C-40 -20 -30 -4 0 0 S50 20 92 0", INK, 30) + P_("M-90 0 C-40 -20 -30 -4 0 0 S50 20 92 0", NRVC, 21) + shape("M-30 -92 H30 L12 -14 H-12 Z M-30 92 H30 L12 14 H-12 Z", "#8c867b", true, 3.8) + gl(0, 0, 50 + 6 * Math.sin(t * 8), "gRd", 1), "عصب مخنوق"));
  }
  return s;
});
// 20: علامات الجلطة
shot(20, function (u, d) { var b = cue(20, "ضعف") - 0.4, c = cue(20, "اتصل") - 0.15, e = cue(20, "دي") - 0.1; if (u < b) return [330, 580, lerp(1.0, 1.08, u / b)]; if (u < c) return [320, 540, lerp(1.0, 1.05, (u - b) / 2)]; if (u < e) return [320, 540, 1.02]; return [320, 520, lerp(1.0, 1.12, (u - e) / 1.5)]; }, function (u, d, t) {
  var b = cue(20, "ضعف") - 0.4, c = cue(20, "اتصل") - 0.15, e = cue(20, "دي") - 0.1;
  if (u < b) return bgN("#e3d3c0") + bodyV(t, { half: ease(nk(u, 20, "ناحية")), face: { mood: "worry", up: 5 } }) + tag("فجأة!", 146, 200, nk(u, 20, "فجأة"), REDN, 48) + tag("ناحية واحدة", 494, 330, nk(u, 20, "ناحية"), REDN, 32);
  if (u < c) { var m = ease(nk(u, 20, "معووج،")), dr = Math.max(m, 0.25 * ease(nk(u, 20, "بق"))), w = ease(nk(u, 20, "ضعف")), sk = "#e6ae8a", y2 = lerp(470, 850, w) + 5 * Math.sin(t * 8) * w; return bgN("#e3d3c0") + FARM(84, 850, 0.4, t, 1) + FARM(556, 850 + 250 * w + 5 * Math.sin(t * 8) * w, 0.4, t, -1) + limb3([[170, 850], [100, 900], [84, 800]], "#a9c4d8", 84) + limb3([[470, 850], [540, 900 + 250 * w], [556, 800 + 250 * w]], "#a9c4d8", 84) + shape("M276 600 H364 V740 H276 Z", sk, false, 4) + shape("M270 690 C290 730 350 730 370 690 C450 704 520 730 540 800 V1300 H100 V800 C120 730 190 704 270 690 Z", "#a9c4d8", true, 4.6) + G(320, 480, 1.7, faceN(t, { open: 1, droop: dr, mood: "worry" })) + tag("ضعف", 535, 600, nk(u, 20, "ضعف"), REDN, 42) + bubble("كـ..لا..مـ", 440, 200, nk(u, 20, "كلام"), 38) + tag("بق معووج", 300, 960, nk(u, 20, "معووج،"), REDN, 36); }
  if (u < e) { var q = lerp(-60, 300, ease((u - c) / 0.7)); return bgN("#aebfd6") + R(-300, 820, 1300, 500, "#5b5f66", 4.6) + [0, 1, 2, 3, 4].map(function (i) { return R(wrap(i * 200 - t * 500, -200, 800), 910, 90, 14, "#f8f2e4", 0, 4); }).join("") + ambul(q, 850 + 3 * Math.sin(t * 22), 1.35, t) + pbub(320, 330, (u - c) / 0.35, R(-112, -170, 224, 340, "#2a2622", 4, 30) + R(-96, -136, 192, 272, "#e9f2ea", 3, 10) + T("إسعاف", 0, -76, 34, INK, 900) + T("١٢٣", 0, 22, 84, REDN, 900) + G(0, 92, 1 + 0.12 * Math.sin(t * 12), circle(0, 0, 34, "#4f9a4a", false, 3.6) + P_("M-14 -10 q4 22 24 24", "#fff", 9))); }
  var r = ease((u - e) / 0.5); return bgN("#3a3f58") + headPro(290, 470, 1.18, t, {}) + G(332, 330, 1, P_("M-170 90 C-90 40 -60 20 0 0 S70 -50 110 -30", INK, 24) + P_("M-170 90 C-90 40 -60 20 0 0", "#e5564a", 16) + P_("M0 0 S70 -50 110 -30", "#7d6d86", 16)) + gl(332, 330, 130 + 14 * Math.sin(t * 7), "gRd", r) + G(332, 330, pop((u - cue(20, "جلطة") + 0.25) / 0.3), shape("M-34 -8 C-38 -34 0 -40 16 -28 C40 -30 44 4 28 20 C10 36 -30 30 -34 -8 Z", "#7a1713", false, 4)) + tag("جلطة", 480, 170, nk(u, 20, "جلطة"), REDN, 52);
});
// 21: دراعه على ضهر الكرسي
var CHR = { tr: -96, th1: -2, sh1: 84, th2: -5, sh2: 94, ua1: 168, fa1: 96, ua2: 60, fa2: 20, hd: 38 };
function chairN(x, y) { return R(x - 66, y - 250, 26, 430, "#8d5f3e", 4, 8) + R(x - 66, y + 36, 236, 30, "#a8794a", 4, 8) + R(x + 140, y + 60, 24, 120, "#8d5f3e", 4, 6) + P_("M" + (x - 40) + " " + (y + 120) + " H" + (x + 140), "#8d5f3e", 12); }
shot(21, function (u, d) { var a = cue(21, "وصحيت") - 0.15; return u < a ? [lerp(330, 270, ease(u / a)), lerp(560, 590, ease(u / a)), lerp(1.0, 1.45, ease(u / a))] : [330, 540, lerp(1.0, 1.06, (u - a) / 2)]; }, function (u, d, t) {
  var a = cue(21, "وصحيت") - 0.15, k = ease((u - a) / 0.25), s = "", x = 290, y = 720, P = Object.assign({}, CHR, { hd: 38 + 3 * Math.sin(t * 1.7) }), J = jw(x, y, 3.7, P, "E1"), S = jw(x, y, 3.7, P, "S");
  if (k < 1) { s += bgN("#4c5f7d") + R(-300, 900, 1300, 600, "#7d5f4b", 4) + R(420, 170, 150, 190, "#22304f", 5) + circle(500, 236, 27, "#fbeeb8", false, 3) + chairN(x, y) + pj(x, y, 3.7, P, { eyes: 0 }) + zzz(400, 400, t, 1, "#f8f2e4"); var mx = x - 53, my = S[1] + 14; s += gl(mx, my, 62 + 8 * Math.sin(t * 7), "gRd", ease(nk(u, 21, "ضهر"))) + ring(mx, my, 46, t, ease(nk(u, 21, "ضهر"))); }
  if (k > 0) s += op(k, bgN("#f0dfbf") + wristD(330, 470, 1.1, t, 0, ease((u - cue(21, "مش")) / 0.3)) + arrow(520, 560, 520, 330 - 10 * Math.sin(t * 6), REDN, 13, ease(nk(u, 21, "ترفع"))) + crossMark(520, 260, 1.1, nk(u, 21, "كف")) + G(180, 850, 0.95, circle(0, 0, 136, "#f8f2e4", false, 5) + faceN(t, { open: 1, mood: "worry", up: 9, lx: 5, ly: -5 })) + qMark(370, 800, nk(u, 21, "إيدها."), t, 0.8));
  return s;
});
// 22: شلل ليلة السبت
shot(22, camMove([320, 550, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var up = ease((u - cue(22, "وغالبًا")) / 1.6), w = cue(22, "أسابيع!"), n = Math.floor(clamp((u - cue(22, "بس")) / 1.0) * 6), fl = wrap((u - cue(22, "بس")) * 6, 0, 1), s = bgN("#f0dfbf");
  s += G(300, 280, 1, card(-190, -150, 380, 300) + R(-190, -150, 380, 84, REDN, 4, 14) + T(u < cue(22, "بس") ? "ليلة" : "بعد", 0, -92, 44, "#fff", 900) + (u < cue(22, "بس") ? op(ease(nk(u, 22, "السبت،")), T("السبت", 0, 66, 92, INK, 900)) + op(1 - ease(nk(u, 22, "السبت،")), T("؟", 0, 66, 100, "#c9bda3", 900)) : T("أسبوع " + ar(Math.max(1, n)), 0, 60, 66, INK, 900) + (u < w ? '<g transform="translate(0 -66) scale(1 ' + f(1 - fl) + ')">' + R(-188, 0, 376, 212, "#fffaf0", 3) + '</g>' : "")) + [-110, 110].map(function (x) { return R(x - 8, -176, 16, 50, "#8c867b", 3.4, 6); }).join(""));
  s += wristD(290, 730, 1.0, t, up * 0.98, 0.25 * (1 - up)) + op(up, P_("M560 760 q50 -70 6 -150", GRNN, 11) + G(566, 612, 1, P_("M-22 20 L0 -8 L24 16", GRNN, 11)));
  return s + tag("بتخف", 180, 930, nk(u, 22, "بتخف،"), GRNN, 46) + tag("أسابيع!", 460, 930, nk(u, 22, "أسابيع!"), ORANGE, 46);
});
