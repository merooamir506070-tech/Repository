// قعدة البيبي قبل ميعاده: مشهد لكل سطر (0 لـ18)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// البيبي مرسوم بهيكل مفاصل (pose) واحد، وبيتنقل بين الأوضاع (قعدة، تكوّر، على بطنه، زحف) على نفس الرسمة.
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
// 0: بيبي قاعد مسنود بالمخدات وبيتمايل، والأم جنبه
shot(0, camMove([320, 560, 1.0], [300, 600, 1.12]), function (u, d, t) {
  var w = 0.35 + 0.25 * Math.sin(t * 2.4), s = room(t) + pillowsAround(1, SB / BS);
  s += baby(BX, BY, SB, lerpPose(SIT, SLUMP, w), t, { worry: 1 });
  s += flip(MX, mama(MX, FL + 20, MS, t, { hand: [150, -200] }));
  s += tag("قبل ميعاده؟", 320, 270, (u - 0.8) / 0.4, ORANGE, 34);
  return s;
});
// 1: المخدات بتتحط من كل ناحية، والكل بيقول ما شاء الله
shot(1, camMove([300, 600, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var s = room(t) + pillowsAround(ease((u - 0.2) / 1.6), SB / BS);
  s += baby(BX, BY, SB, lerpPose(SIT, SLUMP, 0.12 + 0.08 * Math.sin(t * 2)), t, { smile: 1 });
  s += flip(MX, mama(MX, FL + 20, MS, t, { smile: 1, hand: [150 + 14 * Math.sin(t * 5), -200] }));
  s += bubble("ما شاء الله!", 330, 300, (u - 3.4) / 0.4, 32, -40) + bubble("بيقعد!", 170, 450, (u - 4.2) / 0.4, 30, 40);
  for (var i = 0; i < 3; i++) { var q = (t * 0.6 + i / 3) % 1; s += op(ease((u - 3.6) / 0.4) * (1 - q), heart(260 + i * 50, 560 - q * 120, 0.6, "#e0424b")); }
  return s;
});
// 2: بيميل ويتكوّر لقدام، وعلامة استفهام
shot(2, camMove([330, 600, 1.0], [325, 610, 1.07]), function (u, d, t) {
  var k = 0.2 + 0.8 * ease((u - 0.6) / 1.6) * (0.75 + 0.25 * Math.sin(t * 2)), s = room(t) + pillowsAround(1, SB / BS);
  s += baby(BX, BY, SB, lerpPose(SIT, SLUMP, k), t, { worry: 1 }) + flip(MX + 25, mama(MX + 25, FL + 20, MS, t, { hand: [70, -180] }));
  s += arrow(220, 580, 320, 620, ORANGE, 5, ease((u - 0.8) / 0.6));
  s += qMark(330, 520, (u - 2.4) / 0.4, t, 0.8) + tag("بيضره؟", 200, 470, (u - 3.2) / 0.4, ORANGE, 30);
  return s;
});
// 3: (رسمة الأشعة المشتركة) البيبي المولود متكوّر، والضهر كله حرف C
shot(3, camMove([300, 560, 1.0], [300, 540, 1.1]), function (u, d, t) {
  var x = ease((u - 0.4) / 0.8), s = paper() + xcard(60, 250, 520, 560);
  s += baby(330, 690, 1.7, NEWB, t, { sleep: 1, xray: x, hl: [{ from: 0, to: 1, k: ease((u - 1.6) / 0.6), col: ORANGE }] });
  s += op(ease((u - 2.2) / 0.5), T("C", 160, 560, 220, ORANGE, 900).replace("<text", '<text opacity=".85"'));
  s += label(250, 500, 470, 300, "العمود الفقري", OLIVE, ease((u - 1.0) / 0.7), 26);
  s += tag("مولود", 320, 900, (u - 0.2) / 0.4, BLUE, 28);
  return s;
});
// 4: نايم على بطنه ورافع راسه: انحناءة الرقبة
shot(4, camMove([320, 580, 1.0], [330, 560, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.4) * (0.85 + 0.15 * Math.sin(t * 2.5)), P = lerpPose(PRONE, LIFT, k), s = paper() + xcard(40, 300, 560, 460) + line(60, 700, 580, 700, INK, 3);
  s += baby(360, 700, 1.6, P, t, { xray: 1, hl: [{ from: 0.62, to: 1, k: ease((u - 1.6) / 0.5), col: ORANGE }] });
  s += callout("١", 470, 370, (u - 2.0) / 0.4) + label(400, 590, 520, 440, "أول انحناءة", ORANGE, ease((u - 2.2) / 0.6), 26);
  s += tag("على بطنه", 300, 860, (u - 0.4) / 0.4, BLUE, 28);
  return s;
});
// 5: بيتقلب ويزحف: انحناءة أسفل الضهر
shot(5, camMove([320, 580, 1.02], [310, 580, 1.12]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), c = Math.sin(t * 5) * 0.5 + 0.5, P = lerpPose(LIFT, CRAWL, k);
  if (k >= 1) { P = lerpPose(CRAWL, CRAWL, 0); P.haF = [P.haF[0] + 10 * c, P.haF[1]]; P.elF = [P.elF[0] + 6 * c, P.elF[1]]; P.knB = [P.knB[0] + 8 * (1 - c), P.knB[1]]; }
  var s = paper() + xcard(40, 300, 560, 460) + line(60, 740, 580, 740, INK, 3);
  s += baby(330, 740, 1.5, P, t, { xray: 1, hl: [{ from: 0.62, to: 1, k: 1, col: GREY }, { from: 0, to: 0.38, k: ease((u - 1.8) / 0.5), col: ORANGE }] });
  s += callout("٢", 140, 380, (u - 2.2) / 0.4) + label(250, 560, 160, 440, "الانحناءة التانية", ORANGE, ease((u - 2.4) / 0.6), 26);
  s += tag("بيزحف", 330, 860, (u - 0.6) / 0.4, BLUE, 28);
  return s;
});
// 6: سلم المراحل: مولود ← على بطنه ← بيزحف ← بيقعد، ومينفعش نقفز
shot(6, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), st = [[490, 820, NEWB, "مولود"], [360, 700, LIFT, "راسه"], [230, 580, CRAWL, "بيزحف"], [100, 460, TRIPOD, "بيقعد"]];
  st.forEach(function (q, i) {
    var on = ease((u - 0.3 - i * 0.55) / 0.4);
    s += R(q[0] - 70, q[1], 140, 1045 - q[1], i % 2 ? "#e3d3b0" : "#ece0c4", 2.4) + '<rect x="' + f(q[0] - 70) + '" y="' + q[1] + '" width="140" height="' + f(1045 - q[1]) + '" fill="url(#hatch)" opacity=".5"/>';
    s += op(0.35 + 0.65 * on, baby(q[0] + (i == 1 || i == 2 ? 20 : 0), q[1] - (i == 0 ? -40 : 0), i == 0 ? 0.5 : 0.48, q[2], t, { sleep: i == 0 }));
    s += op(on, T(q[3], q[0], q[1] + 50, 24, INK, 900));
  });
  var j = ease((u - 2.2) / 0.8);
  if (j > 0) s += '<path d="M490 700 Q290 ' + f(420 - 40 * j) + ' 120 380" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 10" opacity="' + f(j) + '"/>';
  s += crossMark(300, 430, 1, (u - 2.8) / 0.4);
  return s;
});
// 7: الراس ربع طول البيبي، وتُمن طول الأم
shot(7, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + line(40, 900, 600, 900, INK, 3), bs = 546 / 326;
  s += baby(200, 900, bs, STAND, t, { smile: 1 }) + flip(440, mama(440, 900, 546 / 554, t, { stand: 1, hand: [26, -280] }));
  var kb = ease((u - 0.6) / 0.6), km = ease((u - 2.8) / 0.6);
  for (var i = 0; i < 4; i++) s += op(kb, R(82, 354 + i * 136.5, 20, 136.5, i == 0 ? ORANGE : "#f8f2e4", 2));
  for (var j = 0; j < 8; j++) s += op(km, R(560, 354 + j * 68.25, 20, 68.25, j == 0 ? BLUE : "#f8f2e4", 2));
  s += nb("¼", 200, 310, (u - 1.2) / 0.4, 26) + nb("⅛", 450, 310, (u - 3.4) / 0.4, 26);
  s += tag("البيبي", 200, 980, (u - 0.4) / 0.4, ORANGE, 26) + tag("إنتي", 450, 980, (u - 2.8) / 0.4, BLUE, 26);
  return s;
});
// 8: عضلات الرقبة والضهر ضعيفة، والراس تقيلة
shot(8, camMove([280, 620, 1.2], [270, 600, 1.35]), function (u, d, t) {
  var w = 0.15 + 0.2 * (0.5 + 0.5 * Math.sin(t * 2.6)), s = room(t);
  s += baby(BX, BY, BS, lerpPose(SIT, SLUMP, w), t, { xray: ease((u - 0.3) / 0.6), mus: 0.1, worry: 1 });
  s += label(200, 560, 120, 420, "عضلات ضعيفة", MUSC, ease((u - 1.4) / 0.6), 24);
  var hk = ease((u - 2.6) / 0.5); s += op(hk, arrow(270 + 20 * w, 380, 270 + 20 * w, 470 + 6 * Math.sin(t * 6), ORANGE, 7, 1)) + tag("تقيلة", 400, 380, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 9: بيتكوّر ويفضل كده: الضهر شايل وضع مش جاهز له
shot(9, camMove([270, 600, 1.35], [290, 610, 1.3]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = room(t) + pillowsAround(1);
  s += baby(BX, BY, BS, lerpPose(SIT, SLUMP, k), t, { xray: 1, hl: [{ from: 0, to: 1, k: ease((u - 1.6) / 0.5), col: ORANGE }], worry: 1 });
  for (var i = 0; i < 3; i++) { var q = along(spinePath(SLUMP), 0.25 + i * 0.25), x = BX + q[0] * BS, y = BY + q[1] * BS, p = Math.sin(t * 6 + i) * 5; s += op(ease((u - 2.0) / 0.4), arrow(x - 10, y - 70 - p, x - 2, y - 26 - p, ORANGE, 4, 1)); }
  s += tag("مش جاهز", 330, 320, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 10: دقنه بتقع على صدره
shot(10, camMove([300, 560, 1.4], [300, 520, 1.9]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.2), s = room(t) + pillowsAround(1);
  s += baby(BX, BY, BS, lerpPose(SIT, CHIN, k), t, { sleep: k > 0.6 });
  s += ring(BX + 40 * BS, BY - 132 * BS, 46, t, ease((u - 2.4) / 0.6)) + tag("دقنه على صدره", 340, 320, (u - 2.6) / 0.4, ORANGE, 24);
  return s;
});
// 11: مجرى الهوا بيتضغط، ونفسه بيقل في صمت
shot(11, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.6), s = paper();
  s += baby(170, 760, 1.5, lerpPose(SIT, CHIN, k), t, { sleep: 1 });
  s += line(250, 560, 360, 540, INK, 2, ' stroke-dasharray="6 6"');
  s += inset(470, 540, 140, airway(k, t), (u - 0.2) / 0.5);
  s += label(470, 430, 520, 300, "مجرى الهوا", BLUE, ease((u - 0.6) / 0.6), 24);
  s += tag("من غير عياط", 320, 920, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 12: كرسي العربية والكرسي الهزاز: مش للنوم
shot(12, camMove([320, 600, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var s = paper() + line(40, 860, 600, 860, INK, 3), k = 0.6 + 0.4 * Math.sin(t * 1.5) * 0.3;
  var a = pop((u - 1.6) / 0.5), b = pop((u - 3.6) / 0.5);
  if (a > 0) s += G(180, 860, a, carSeat(0, 0, 1, t) + baby(-20, -40, 0.62, lerpPose(SIT, CHIN, k), t, { sleep: 1 }) + zzz(20, -170, t, 1));
  if (b > 0) s += G(470, 860, b, bouncer(0, 0, 1, t) + baby(-30, -50, 0.56, lerpPose(SIT, CHIN, k), t, { sleep: 1, rot: -20 }) + zzz(20, -170, t, 1));
  s += warnSign(320, 420, 1.3, t).replace("<g", '<g opacity="' + f(ease((u - 0.3) / 0.4)) + '"');
  s += tag("الدكاترة بيحذروا", 320, 290, (u - 0.4) / 0.4, ORANGE, 26);
  s += T("كرسي العربية", 180, 920, 22, INK, 800) + op(b, T("الكرسي الهزاز", 470, 920, 22, INK, 800));
  return s;
});
// 13: لسه معندوش رد الفعل: إيده مش بتطلع قدامه
shot(13, camMove([290, 600, 1.25], [300, 600, 1.35]), function (u, d, t) {
  var lean = 10 + 8 * Math.sin(t * 2.2), s = room(t), P = lerpPose(SIT, SIT, 0);
  s += baby(BX, BY, BS, P, t, { rot: lean, worry: 1 });
  var g = ease((u - 1.2) / 0.6);
  if (g > 0) s += op(0.55 * g, '<path d="M' + f(BX + 30) + ' ' + f(BY - 170) + ' Q' + f(BX + 140) + ' ' + f(BY - 150) + ' ' + f(BX + 170) + ' ' + f(BY - 10) + '" stroke="' + BLUE + '" stroke-width="20" fill="none" stroke-linecap="round" stroke-dasharray="14 10"/>');
  s += crossMark(BX + 160, BY - 100, 0.8, (u - 2.2) / 0.4) + tag("رد الفعل", 330, 330, (u - 1.4) / 0.4, BLUE, 28);
  return s;
});
// 14: بيقع على راسه على طول
shot(14, camMove([300, 620, 1.2], [330, 640, 1.3]), function (u, d, t) {
  var r = ease((u - 0.2) / 0.6), s = room(t);
  s += baby(BX, BY, BS, lerpPose(SIT, FALL, r), t, { cry: u > 1.0 });
  if (u > 0.8) { s += sparkle(BX + 230, BY - 60, t, ease((u - 0.8) / 0.3), 5, 70); }
  s += tag("بوم!", 420, 420, (u - 0.8) / 0.3, ORANGE, 34);
  return s;
});
// 15: وقت القعدة بيزيد، ووقت البطن بيقل
shot(15, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.4), s = paper();
  s += hourBar(80, 430, 480, 0.3 + 0.6 * k, ORANGE, "قاعد مسنود", baby(90, 410, 0.36, TRIPOD, t, {}));
  s += hourBar(80, 640, 480, 0.7 - 0.55 * k, OLIVE, "على بطنه", baby(140, 620, 0.36, LIFT, t, {}));
  s += clockC(320, 860, 70, (t * 0.4) % 1, t, ORANGE);
  s += arrow(560, 520, 560, 600, ORANGE, 5, ease((u - 2.0) / 0.5)) + tag("بيتخصم", 450, 560, (u - 2.2) / 0.4, ORANGE, 24);
  return s;
});
// 16: وقت البطن بيقوّي الرقبة والكتاف والضهر
shot(16, camMove([320, 560, 1.02], [320, 560, 1.1]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 2.2), P = lerpPose(LIFT, PUSH, c), m = ease((u - 0.4) / 2.0), s = paper() + xcard(40, 300, 560, 480) + line(60, 740, 580, 740, INK, 3);
  s += baby(380, 740, 1.6, P, t, { xray: 0.6, mus: m, musCol: OLIVE, smile: 1 });
  s += label(390, 560, 440, 400, "رقبته", OLIVE, ease((u - 0.9) / 0.5), 24) + label(370, 640, 150, 400, "كتافه", OLIVE, ease((u - 1.4) / 0.5), 24) + label(250, 680, 130, 860, "ضهره", OLIVE, ease((u - 1.9) / 0.5), 24);
  return s;
});
// 17: إمتى جاهز: راسه ثابتة، بيرفع صدره، بيتقلب
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper(), ts = [1.6, 2.6, 3.8], rows = [[TRIPOD, "بيسند راسه"], [PUSH, "بيرفع صدره"], [PRONE, "بيتقلب"]];
  s += tag("جاهز؟", 320, 280, (u - 0.2) / 0.4, ORANGE, 34);
  rows.forEach(function (q, i) {
    var k = pop((u - ts[i] + 0.3) / 0.4), y = 420 + i * 190; if (k <= 0) return;
    var P = q[0]; if (i == 2) P = lerpPose(PRONE, PRONE, 0);
    s += G(320, y, k, card(-260, -80, 520, 160) + baby(i == 0 ? 120 : 170, 60, 0.55, P, t, { smile: 1, rot: i == 2 ? 20 * Math.sin(t * 3) : 0 }) + T(q[1], -40, 12, 30, INK, 900) + (i == 2 ? arrow(60, -50, 120, -60, BLUE, 4, 1) : ""));
    s += check(110, y, (u - ts[i]) / 0.4).replace(/scale\(([\d.]+)\)/, function (m, z) { return "scale(" + f(z * 0.6) + ")"; });
  });
  return s;
});
// 18: بيقعد لوحده، والأم بتصقف: حوالي ست شهور
shot(18, camMove([320, 600, 1.15], [320, 580, 1.0]), function (u, d, t) {
  var s = room(t);
  s += baby(BX, BY, SB, TRIPOD, t, { smile: 1 });
  var cl = Math.abs(Math.sin(t * 6));
  s += flip(MX, mama(MX, FL + 20, MS, t, { smile: 1, hand: [60 + 26 * cl, -250] }));
  s += sparkle(BX + 40, BY - 130, t, ease((u - 0.6) / 0.4), 6, 120);
  s += tag("لوحده", 200, 330, (u - 0.6) / 0.4, OLIVE, 30) + nb("≈ ٦ شهور", 400, 300, (u - 2.4) / 0.4, 30);
  return s;
});
function clockC(x, y, r, frac, t, col) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } s += '<path d="M' + x + ' ' + y + ' L' + f(x) + ' ' + f(y - r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.9) + ' ' + f(y + Math.sin(a) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".35"/>'; return s + line(x, y, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, INK, 5) + circle(x, y, 8, INK, false, 0); }
