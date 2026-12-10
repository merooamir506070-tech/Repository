// ليه مقارنة الطفل بغيره بتضره: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// الأم (mom: شعر كعكة وفستان مستردة بأكمام زرقا) والطفل (شعر كيرلي، تيشيرت أخضر مقلّم، شورت وكوتشي برتقالي) وأخوه (أزرق، BRO). قطاع المخ (brainSec) للسطور 4 و6، وجسم الطفل من قدام (kidFront) للسطر 5. الفصل (classroom) للسطور 10–12.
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
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || MILK) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }

// ── الألوان ──
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", KIDSH0 = "#4f9a6a", KIDSH = KIDSH0, SHORTS = "#c9a26a", SNEAK = "#e07a2e", BRO = "#5a9bd5", KIDPA = "#5c7590",
    WALL = "#e9dcc2", FLOOR = "#cdb48e", SOFA = "#8fa77a", BRAIN = "#f0c3c3", BRAIND = "#d99a9a", AMY = "#e0643a", PFC = "#b9cf8e", PATH = "#7fb0d0",
    CORT = "#e8902e", CALM = "#7aa35a", LION = "#d9a043", MANE = "#a8642a", MRI = "#e8ecef", MRIB = "#5a9bd5";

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

// ══ الطفل من الجنب (وشه للشمال) ══ o.scared، o.ears: إيده على ودنه، o.cry، o.smile، o.shake: بيترعش، o.closed: مغمض
function kid(x, y, s, t, o) {
  o = o || {}; var KIDSH = o.shirt || KIDSH0, g = "", sh = (o.shake || 0) * Math.sin(t * 38) * 2.2, br = Math.sin(t * 2.4) * 1.2;
  var lg = function (a, col) { return '<path d="M0 -130 L' + f(a) + ' -10" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M0 -130 L' + f(a) + ' -10" stroke="' + col + '" stroke-width="19" stroke-linecap="round"/>' + E(a - 10, -6, 22, 9, "#c84a3a", 2); };
  var main = !o.shirt;
  if (main) {   // الطفل الأساسي: شورت وشراب أبيض وكوتشي برتقالي
    var lg2 = function (a, col) { return '<path d="M0 -110 L' + f(a) + ' -16" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M0 -110 L' + f(a) + ' -16" stroke="' + col + '" stroke-width="15" stroke-linecap="round"/>' + '<path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="#fff" stroke-width="14" stroke-linecap="round"/>' + shape("M" + f(a - 30) + " -2 C" + f(a - 30) + " -18 " + f(a + 6) + " -22 " + f(a + 14) + " -8 L" + f(a + 14) + " 0 Z", SNEAK, false, 2) + R(a - 32, -3, 48, 6, "#fff", 1.6, 2); };
    var ws = o.walk != null ? Math.sin(o.walk) * 34 : 0;   // مشي: الرجلين بيتمرجحوا قدام وورا
    g += lg2(8 + ws, SKINS) + lg2(-6 - ws, SKINB);
    g += shape("M-30 -96 L-32 -146 L32 -146 L30 -96 L4 -96 L0 -112 L-4 -96 Z", SHORTS, true, 2.2);
  } else {
    g += lg(8, "#4c6480") + lg(-6, KIDPA);
    g += shape("M-26 -120 L-30 -142 L30 -142 L26 -120 Z", KIDPA, false, 2.2);
  }
  var bd = "";
  // دراع ورا
  bd += '<path d="M4 -236 L10 -160" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M4 -236 L10 -160" stroke="' + (main ? SKINS : "#c88f2c") + '" stroke-width="14" stroke-linecap="round"/>' + (main ? '<path d="M4 -236 L6 -208" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M4 -236 L6 -208" stroke="#3f7f57" stroke-width="15" stroke-linecap="round"/>' : "") + circle(10, -154, 8, SKINB, false, 1.6);
  bd += shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", KIDSH, !main, 2.4);
  if (main) bd += clipD("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", line(-40, -218, 40, -218, "#f4efe0", 7) + line(-40, -192, 40, -192, "#f4efe0", 7) + line(-40, -166, 40, -166, "#f4efe0", 7)) + shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", "none", false, 2.4);
  var hd0 = bd.length, hr = o.no ? Math.sin(t * 9) * 16 * o.no : 0;
  bd += R(-8, -262, 16, 16, SKINB, 2) + circle(0, -300, 46, SKINB, false, 2.4);
  if (main) { var cu = ""; for (var ci = 0; ci < 9; ci++) { var ca = -2.55 + ci * 0.36; cu += circle(Math.cos(ca) * 40, -300 + Math.sin(ca) * 40, 15, "#4a2c1c", false, 1.8); } bd += cu + circle(26, -316, 16, "#4a2c1c", false, 1.8) + circle(36, -290, 13, "#4a2c1c", false, 1.8); }
  else bd += '<path d="M44 -304 C52 -350 0 -366 -34 -340 C-44 -332 -46 -322 -40 -322 C-20 -334 0 -334 12 -320 C20 -312 30 -298 44 -304 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  bd += circle(14, -300, 9, SKINB, false, 1.6) + '<path d="M-45 -296 q-10 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.closed || o.ears) bd += '<path d="M-30 -306 q-7 5 -14 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
  else if (o.scared) bd += circle(-24, -306, 6.5, "#fff", false, 1.8) + circle(-27, -306, 3.2, INK, false, 0);
  else bd += circle(-26, -306, 4, INK, false, 0);
  bd += o.scared || o.ears ? line(-18, -324, -34, -318, INK, 2.6) : line(-18, -322, -34, -322, INK, 2.4);
  bd += circle(-12, -284, 8, "#f0a58e", false, 0);
  if (o.smile) bd += '<path d="M-36 -276 q8 8 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else if (o.scared || o.cry) bd += E(-30, -272, 5, 6.5, "#8a3b3b", 1.6);
  else if (!o.no) bd += line(-36, -276, -24, -276, INK, 2.2);
  if (o.cry) { var p = wrap(t * 1.3, 0, 1); bd += op(1 - p, dropS(-26, -290 + p * 40, 0.22, "#bfe0ef")); }
  if (o.no) bd += E(-30, -273, 6, 5 + 2 * Math.abs(Math.sin(t * 9)), "#8a3b3b", 1.6) + line(-18, -326, -34, -318, INK, 2.8);
  // هزة «لا»: الراس بتلف يمين وشمال (الوش بيروح ويرجع والراس بتضيق شوية وهي بتلف)
  if (hr) { var sw = Math.sin(t * 9) * o.no, kx = 1 - 0.22 * Math.abs(sw); bd = bd.slice(0, hd0) + '<g transform="translate(' + f(sw * 12) + ' -300) scale(' + f(kx) + ' 1) translate(0 300)">' + bd.slice(hd0) + '</g>'; }
  // الدراع اللي قدام
  var hand = o.hand ? o.hand : o.ears ? [10, -300] : (o.hug ? [-50, -200] : [-6, -156]);
  bd += '<path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + (main ? SKINB : KIDSH) + '" stroke-width="14" stroke-linecap="round" fill="none"/>' + (main ? '<path d="M-4 -236 L-6 -206" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M-4 -236 L-6 -206" stroke="' + KIDSH + '" stroke-width="15" stroke-linecap="round"/>' : "") + circle(hand[0], hand[1], 11, SKINB, false, 1.8);
  g += '<g transform="translate(0 ' + f(br) + ')">' + bd + '</g>';
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(o.flip ? -s : s) + ' ' + f(s) + ')">' + g + '</g>';
}

// موجات زعيق خارجة من (x,y) لليمين
function shoutWaves(x, y, t, k, len, col, n) {
  if (k <= 0) return ""; var s = ""; n = n || 4; len = len || 200;
  for (var i = 0; i < n; i++) { var p = wrap(t * 1.4 + i / n, 0, 1), r = 20 + p * len, a = 0.5 + 0.2 * k;
    s += op((1 - p) * k, '<path d="M' + f(x + r * Math.cos(a)) + ' ' + f(y - r * Math.sin(a)) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r * Math.cos(a)) + ' ' + f(y + r * Math.sin(a)) + '" stroke="' + (col || ORANGE) + '" stroke-width="' + f(4 + 3 * k) + '" fill="none" stroke-linecap="round"/>'); }
  return s;
}
function bubble(x, y, w, h, k, inner, tail) {   // فقاعة كلام، الديل لتحت
  k = pop(k); if (k <= 0) return "";
  var tl = tail || [-w * 0.25, h / 2 + 34];
  return G(x, y, k, '<path d="M' + f(tl[0] - 16) + ' ' + f(h / 2 - 4) + ' L' + f(tl[0]) + ' ' + f(tl[1]) + ' L' + f(tl[0] + 18) + ' ' + f(h / 2 - 4) + ' Z" fill="#fbf8ee" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + R(-w / 2, -h / 2, w, h, "#fbf8ee", 2.6, 18) + R(-w / 2 + 4, h / 2 - 8, w - 8, 10, "#fbf8ee", 0, 0) + inner);
}

// ══ الصالة: الأرض y = 900. زيزو عند x = 170 والطفل عند x = 480 ══
function room(t, o) {
  o = o || {}; var s = R(-400, -300, 1440, 1210, WALL, 0, 0) + '<rect x="-400" y="-300" width="1440" height="1210" fill="url(#grid)" opacity=".45"/>';
  // شباك وصورة على الحيطة
  s += R(380, 220, 190, 220, "#cfe2ec", 3, 6) + line(475, 220, 475, 440, INK, 3) + line(380, 330, 570, 330, INK, 3) + R(370, 432, 210, 16, WOODL(), 2.4, 4);
  s += R(-260, 300, 130, 100, "#f8f2e4", 2.6, 4) + '<path d="M-250 390 L-210 340 L-180 370 L-150 330 L-140 390 Z" fill="' + CALM + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.cal != null) s += cal(-200, 220, o.cal, 1, 0.8);
  s += R(-400, 900, 1440, 400, FLOOR, 0, 0) + '<rect x="-400" y="900" width="1440" height="400" fill="url(#hatch)" opacity=".5"/>' + line(-400, 900, 1040, 900, INK, 2.6);
  s += R(640, 700, 300, 200, SOFA, 2.6, 18) + R(620, 640, 60, 260, SOFA, 2.6, 18);
  return s;
}
function WOODL() { return "#c9a77a"; }
function cal(x, y, txt, k, sc) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (sc || 1)) + ')">' + R(-80, -80, 160, 160, BONE, 2.4, 6) + R(-80, -80, 160, 40, ORANGE, 2.4, 6) + '<circle cx="-40" cy="-80" r="6" fill="' + INK + '"/><circle cx="40" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 36, txt.length > 4 ? 30 : 42, INK, 900) + '</g>'; }

// ══ قطاع المخ (راس من الجنب وشها لليمين) ══
// o.alarm: جرس اللوزة 0..1، o.amy: حجم اللوزة، o.pfc: نور مقدمة المخ 0..1، o.cort: عدد نقط الكورتيزول، o.paths: ممرات اللغة والمشاعر (0 باهتة، 1 منورة)، o.waves: موجات صوت داخلة
var HEAD = "M170 330 C160 180 290 100 400 120 C500 140 550 230 540 320 L575 400 C580 410 570 418 548 420 C552 440 550 462 540 470 C548 482 546 500 528 506 C534 540 520 566 470 570 C450 572 440 580 436 600 L430 760 L232 760 L240 620 C190 580 176 460 170 330 Z";
var BR = "M200 330 C196 220 290 160 380 166 C470 172 520 250 512 330 C506 392 462 420 420 424 C400 452 350 462 300 446 C240 444 204 404 200 330 Z";
var AMYX = 392, AMYY = 410, PFCX = 470, PFCY = 290;
function brainSec(t, o) {
  o = o || {}; var s = paper();
  s += shape(HEAD, SKINB, false, 3) + '<path d="M232 760 L240 620" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // جذع المخ والمخيخ
  s += tube([[330, 430], [338, 520], [344, 640]], 30, "#e7b1ad");
  s += E(262, 452, 62, 38, "#eab0b0", 2.4) + '<path d="M214 444 q48 -14 96 0 M220 462 q44 -12 88 2" stroke="' + BRAIND + '" stroke-width="2" fill="none"/>';
  s += shape(BR, BRAIN, false, 3);
  var gyri = ["M240 260 q30 -30 60 0 q24 26 52 -4", "M300 200 q36 -16 64 6 q30 22 70 -6", "M222 330 q40 -20 70 10 q30 26 70 -8", "M330 290 q30 -22 64 -2", "M260 390 q40 16 80 -6 q26 -12 60 6", "M420 220 q30 10 52 44", "M440 350 q30 -6 50 -30"];
  for (var i = 0; i < gyri.length; i++) s += '<path d="' + gyri[i] + '" stroke="' + BRAIND + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  // مقدمة المخ
  var pf = clamp(o.pfc == null ? 1 : o.pfc), fl = o.flicker ? (Math.sin(t * 31) > 0.2 ? 1 : 0.35) : 1;
  s += clipD(BR, '<circle cx="' + PFCX + '" cy="' + PFCY + '" r="' + f(80) + '" fill="' + (pf > 0.05 ? PFC : "#b9b3a6") + '" opacity="' + f(0.35 + 0.55 * pf * fl) + '"/>' + (pf > 0.05 ? '<circle cx="' + PFCX + '" cy="' + PFCY + '" r="' + f(70 + Math.sin(t * 3) * 6) + '" fill="url(#glowW)" opacity="' + f(pf * fl) + '"/>' : ""));
  // الممرات
  if (o.paths != null) {
    var pv = clamp(o.paths), P1 = [[440, 340], [420, 250], [330, 216], [250, 270], [268, 360]], P2 = [[452, 300], [400, 360], [340, 380], [300, 410]];
    var col = pv > 0.5 ? PATH : "#b4aea3";
    s += op(1, tube(P1, 6 + 8 * pv, col) + tube(P2, 5 + 7 * pv, col));
    if (pv > 0.2) s += flow(P1, t, 6, "#fff", 0.4, 4 * pv, 1, PATH) + flow(P2, t, 5, "#fff", 0.5, 4 * pv, 1, PATH);
    else s += op(0.6, '<path d="' + smooth(P1) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 10" fill="none"/>');
  }
  // اللوزة
  var al = clamp(o.alarm || 0), sz = 1 + (o.amy || 0) * 0.7 + al * 0.12 * Math.abs(Math.sin(t * 8));
  if (al > 0) s += '<circle cx="' + AMYX + '" cy="' + AMYY + '" r="' + f(60 * sz) + '" fill="url(#glowO)" opacity="' + f(al) + '"/>';
  s += G(AMYX, AMYY, sz, shape("M-22 4 C-22 -12 -4 -16 10 -12 C24 -6 24 10 12 14 C0 18 -22 16 -22 4 Z", al > 0.1 ? AMY : "#e9a07c", false, 2.4), -20);
  // الكورتيزول نازل في الرقبة
  if (o.cort) s += flow([[392, 440], [380, 520], [370, 620], [366, 780]], t, o.cort, CORT, 0.5, 6, 1);
  // موجات صوت داخلة للودن
  if (o.waves) for (var j = 0; j < 4; j++) { var p = wrap(t * 1.3 + j / 4, 0, 1), xx = lerp(-60, 220, p); s += op(Math.sin(p * Math.PI) * o.waves, '<path d="M' + f(xx) + ' 370 q14 40 0 80" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); }
  return s;
}
// جرس إنذار بيرن
function bell(x, y, s, t, k) {
  k = pop(k); if (k <= 0) return ""; var a = Math.sin(t * 22) * 18, g = "";
  g += '<g transform="rotate(' + f(a) + ' 0 -40)">' + shape("M-36 20 C-36 -20 -26 -44 0 -44 C26 -44 36 -20 36 20 L46 30 L-46 30 Z", "#e6b23a", true, 2.6) + circle(0, 36, 9, INK, false, 0) + circle(0, -48, 7, "#e6b23a", false, 2.2) + '</g>';
  for (var i = 0; i < 2; i++) { var p = wrap(t * 2 + i / 2, 0, 1); g += op(1 - p, '<path d="M' + f(-58 - p * 20) + ' -20 q-12 20 0 40 M' + f(58 + p * 20) + ' -20 q12 20 0 40" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s * k, g);
}
// عداد (ترمومتر) جنب الرسمة
function gauge(x, y, v, col, name) { return card(x - 56, y - 170, 112, 250) + R(x - 20, y - 140, 40, 180, "#fff", 2.2, 8) + R(x - 20, y + 40 - 180 * clamp(v), 40, 180 * clamp(v), col, 2.2, 8) + T(name, x, y + 70, 20, INK, 800); }

// ══ الطفل من قدام بالحجم الكبير (أشعة) ══ o.rate: سرعة القلب، o.cort: كورتيزول 0..1، o.tense: شد العضلات، o.calm
function kidFront(t, o) {
  o = o || {}; var s = paper(), te = clamp(o.tense || 0), sh = te * Math.sin(t * 30) * 1.5;
  var g = "";
  // الرجلين
  g += R(262, 700, 40, 190, SKINB, 2.6, 14) + R(338, 700, 40, 190, SKINB, 2.6, 14) + R(260, 830, 44, 50, "#fff", 2.4, 8) + R(336, 830, 44, 50, "#fff", 2.4, 8) + E(278, 894, 42, 16, SNEAK, 2.4) + E(362, 894, 42, 16, SNEAK, 2.4);
  g += shape("M236 650 L230 740 L314 740 L320 690 L326 740 L410 740 L404 650 Z", SHORTS, true, 2.6);
  // الدراعات (لما يتشد: قبضة)
  var arm = function (x0, dir) { var hx = x0 + dir * (40 + te * 6), hy = 610 - te * 10; return '<path d="M' + f(x0) + ' 380 Q' + f(x0 + dir * 46) + ' 500 ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M' + f(x0) + ' 380 Q' + f(x0 + dir * 46) + ' 500 ' + f(hx) + ' ' + f(hy) + '" stroke="' + SKINB + '" stroke-width="34" stroke-linecap="round" fill="none"/>' + circle(x0 + dir * 8, 398, 26, KIDSH, false, 2.6) + circle(hx, hy + 14, te > 0.3 ? 22 : 20, SKINB, false, 2.4) + (te > 0.3 ? '<path d="M' + f(hx - 12) + ' ' + f(hy + 8) + ' h24 M' + f(hx - 12) + ' ' + f(hy + 18) + ' h24" stroke="' + SKINS + '" stroke-width="2"/>' : ""); };
  g += arm(222, -1) + arm(418, 1);
  g += shape("M222 370 Q320 336 418 370 L404 660 L236 660 Z", KIDSH, false, 2.8) + clipD("M222 370 Q320 336 418 370 L404 660 L236 660 Z", line(200, 420, 440, 420, "#f4efe0", 14) + line(200, 600, 440, 600, "#f4efe0", 14) + line(200, 640, 440, 640, "#f4efe0", 14)) + shape("M222 370 Q320 336 418 370 L404 660 L236 660 Z", "none", false, 2.8);
  // شباك أشعة على الصدر
  var hb = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * (o.rate || 6))), 6);
  g += E(320, 500, 74, 96, "#f6ece0", 2.2, ' opacity=".92"');
  g += G(338, 478, hb, heart(0, 0, 1.25, "#d9483e"));
  // الغدد الكظرية فوق الكلى
  g += E(284, 586, 16, 22, "#c98b70", 1.8) + E(356, 586, 16, 22, "#c98b70", 1.8) + E(284, 562, 12, 7, CORT, 1.6) + E(356, 562, 12, 7, CORT, 1.6);
  // الراس
  g += R(300, 316, 40, 34, SKINB, 2.4) + circle(320, 250, 86, SKINB, false, 2.8) + E(234, 256, 14, 22, SKINB, 2.2) + E(406, 256, 14, 22, SKINB, 2.2);
  for (var hc = 0; hc < 11; hc++) { var ha = -3.0 + hc * 0.3; g += circle(320 + Math.cos(ha) * 80, 236 + Math.sin(ha) * 72, 24, "#4a2c1c", false, 2); }
  if (o.calm) g += '<path d="M276 252 q12 -8 24 0 M340 252 q12 -8 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M300 296 q20 14 40 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else g += circle(288, 254, 11, "#fff", false, 2) + circle(352, 254, 11, "#fff", false, 2) + circle(288, 256, 5, INK, false, 0) + circle(352, 256, 5, INK, false, 0) + line(270, 230, 302, 236, INK, 3) + line(370, 230, 338, 236, INK, 3) + E(320, 300, 10, 12, "#8a3b3b", 2);
  g += circle(266, 282, 12, "#f0a58e", false, 0) + circle(374, 282, 12, "#f0a58e", false, 0);
  if (te > 0.1) for (var i = 0; i < 3; i++) g += op(te, '<path d="M' + (190 - i * 14) + ' ' + (420 + i * 30) + ' l-12 8 l12 8 l-12 8" stroke="' + ORANGE + '" stroke-width="3" fill="none"/><path d="M' + (450 + i * 14) + ' ' + (420 + i * 30) + ' l12 8 l-12 8 l12 8" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>');
  s += G(sh, 0, 1, g);
  // الكورتيزول من الغدد للجسم كله
  var c = clamp(o.cort || 0);
  if (c > 0) {
    var PS = [[[284, 562], [250, 470], [210, 560]], [[356, 562], [400, 470], [432, 560]], [[284, 562], [280, 700], [276, 860]], [[356, 562], [360, 700], [364, 860]], [[320, 560], [320, 420], [320, 330]]];
    for (var k = 0; k < PS.length; k++) s += op(c, flow(PS[k], t, 4, CORT, 0.45, 6, 1));
  }
  return s;
}
// شريط رسم القلب
function ecg(x, y, w, t, rate, k) {
  if (k <= 0) return ""; var s = card(x - w / 2, y - 60, w, 120, "#1f2a33"), d = "", per = 6.283 / rate;
  for (var i = 0; i <= 120; i++) { var xx = x - w / 2 + 14 + (w - 28) * i / 120, tt = t - (120 - i) * 0.02, ph = (tt % per + per) % per / per, v = ph < 0.06 ? -36 * Math.sin(ph / 0.06 * Math.PI) : (ph < 0.1 ? 14 * Math.sin((ph - 0.06) / 0.04 * Math.PI) : 0); d += (i ? "L" : "M") + f(xx) + " " + f(y + v); }
  return op(k, s + '<path d="' + d + '" stroke="#7ee08a" stroke-width="3" fill="none"/>');
}

// ══ أسد ══
function lionHead(x, y, s, t, roar) {
  var g = "", m = roar ? 0.6 + 0.4 * Math.abs(Math.sin(t * 8)) : 0.2;
  for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283; g += '<path d="M' + f(Math.cos(a - 0.2) * 70) + ' ' + f(Math.sin(a - 0.2) * 70) + ' L' + f(Math.cos(a) * 112) + ' ' + f(Math.sin(a) * 112) + ' L' + f(Math.cos(a + 0.2) * 70) + ' ' + f(Math.sin(a + 0.2) * 70) + ' Z" fill="' + MANE + '" stroke="' + INK + '" stroke-width="2"/>'; }
  g += circle(0, 0, 86, MANE, true, 2.4) + circle(-50, -56, 18, LION, false, 2.2) + circle(50, -56, 18, LION, false, 2.2) + circle(0, 6, 66, LION, false, 2.6);
  g += line(-38, -26, -14, -16, INK, 3.4) + line(38, -26, 14, -16, INK, 3.4) + circle(-26, -8, 6, INK, false, 0) + circle(26, -8, 6, INK, false, 0);
  g += shape("M-14 12 L14 12 L0 26 Z", "#5a2a22", false, 2) + E(0, 44 + m * 6, 26, 6 + m * 16, "#7a2a2a", 2.4) + '<path d="M-18 ' + f(36) + ' l6 10 l6 -10 M6 36 l6 10 l6 -10" fill="#fff" stroke="' + INK + '" stroke-width="1.4"/>';
  return G(x, y, s, g);
}
function teen(x, y, s, t, o) {   // مراهق من قدام (أبسط)
  o = o || {}; var g = R(-34, -10, 30, 150, KIDPA, 2.4, 12) + R(4, -10, 30, 150, KIDPA, 2.4, 12) + shape("M-56 -150 Q0 -176 56 -150 L48 0 L-48 0 Z", "#7d6fa6", true, 2.6);
  g += circle(0, -210, 52, SKINB, false, 2.6) + '<path d="M-52 -220 C-50 -280 50 -280 52 -220 C30 -246 -30 -246 -52 -220 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  g += o.sad ? '<path d="M-26 -212 q8 -4 14 0 M12 -212 q8 -4 14 0" stroke="' + INK + '" stroke-width="3" fill="none"/><path d="M-14 -178 q14 -10 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : circle(-18, -212, 5, INK, false, 0) + circle(18, -212, 5, INK, false, 0) + line(-10, -184, 10, -184, INK, 3);
  return G(x, y, s, g);
}
function house(x, y, s, lit) { return G(x, y, s, shape("M-20 0 L-20 -26 L0 -42 L20 -26 L20 0 Z", lit ? "#f3dc9a" : "#d9d1bf", false, 1.8) + R(-6, -14, 12, 14, lit ? ORANGE : GREY, 1.2)); }
function cloudR(x, y, s, t) { var g = shape("M-70 20 C-100 20 -100 -26 -64 -26 C-60 -60 -10 -66 4 -40 C20 -64 72 -56 70 -20 C100 -16 96 20 70 20 Z", "#8c8a96", true, 2.4); for (var i = 0; i < 5; i++) { var p = wrap(t * 1.4 + i / 5, 0, 1); g += op(1 - p, line(-50 + i * 25, 30 + p * 60, -54 + i * 25, 44 + p * 60, "#6fa6d6", 3)); } return G(x, y, s, g); }
function slapHand(x, y, s, t) { return G(x, y, s, shape("M-30 40 L-34 -20 C-40 -50 -20 -54 -16 -26 L-14 -60 C-12 -80 8 -80 8 -60 L10 -66 C12 -86 32 -84 30 -62 L32 -52 C36 -70 54 -66 50 -44 L46 14 C44 34 30 44 10 44 Z", SKINB, false, 2.4) + '<path d="M-60 -40 l-20 -10 M-64 -10 l-24 0 M-60 20 l-20 10" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>', Math.sin(t * 6) * 6); }
function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 6, y - p * 70, 22 + i * 6, BLUE, 900)); } return s; }
function babyLying(x, y, s, t) {   // بيبي نايم على ضهره، راسه للشمال
  var br = Math.sin(t * 2) * 2;
  return G(x, y, s, shape("M-20 -30 C40 -40 120 -36 150 -16 C160 0 150 20 120 24 L-20 24 Z", "#a9c3cf", true, 2.4) + circle(-56, -6 + br * 0.2, 44, SKINB, false, 2.4) + '<path d="M-74 -14 q8 6 16 0 M-46 -14 q8 6 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + '<path d="M-62 14 q8 4 14 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + '<path d="M-90 -36 q10 -16 24 -6" stroke="' + HAIRC + '" stroke-width="4" fill="none" stroke-linecap="round"/>');
}
function mriMachine(x, y, s, t, bx, k) {   // جهاز الرنين من الجنب والبيبي داخل على السرير
  var g = R(-260, 140, 520, 40, "#b9bcc0", 2.4, 6) + R(-220, 180, 40, 90, "#8a8f96", 2.2) + R(180, 180, 40, 90, "#8a8f96", 2.2);
  g += R(-60, 70, 420, 30, "#dfe3e6", 2.4, 10);   // السرير
  g += babyLying(bx, 44, 0.9, t);
  g += R(-20, -180, 200, 320, MRI, 3, 30) + '<rect x="-20" y="-180" width="200" height="320" rx="30" fill="url(#hatch)" opacity=".4"/>';
  g += E(80, 40, 70, 90, "#2f3a44", 2.6);
  for (var i = 0; i < 3; i++) { var a = t * 3 + i * 2.09; g += circle(80 + Math.cos(a) * 60, 40 + Math.sin(a) * 78, 7, MRIB, false, 1.6); }
  g += '<circle cx="80" cy="40" r="80" fill="none" stroke="' + MRIB + '" stroke-width="4" opacity="' + f(0.4 + 0.3 * Math.sin(t * 5)) + '"/>';
  return pbub(x, y, k, G(0, 0, s, g));
}
function monitor(x, y, s, t, hot) {   // شاشة عليها مخ البيبي
  var g = card(-200, -150, 400, 280, "#1f2a33") + R(-30, 130, 60, 40, "#8a8f96", 2.2) + R(-90, 168, 180, 16, "#8a8f96", 2.2, 6);
  g += G(0, -6, 0.62, shape(BR.replace(/(\d+) (\d+)/g, function (m, a, b) { return (a - 356) + " " + (b - 310); }), "#4a5866", false, 2.4) + '<path d="M-120 -40 q40 -30 80 0 M-40 40 q40 -20 90 0" stroke="#6c7c8c" stroke-width="3" fill="none"/>');
  g += '<circle cx="' + f(28) + '' + '" cy="' + f(54) + '" r="' + f(34 + 30 * hot) + '" fill="url(#glowO)" opacity="' + f(hot) + '"/>' + circle(28, 54, 10 + 6 * hot, hot > 0.2 ? "#ff6a3a" : "#5f6f7f", false, 1.6);
  return G(x, y, s, g);
}
function speaker(x, y, s, t, k) { return G(x, y, s, R(-30, -40, 50, 80, "#3b3f46", 2.4, 8) + circle(-5, 0, 18, "#8a8f96", false, 2) + shoutWaves(24, 0, t, k, 120, "#d9483e", 3)); }
function scale2(x, y, t, tilt, L, Rr) {   // ميزان: L و Rr رسمة في كل كفة
  var a = tilt, g = R(-10, 0, 20, 300, WOODL(), 2.4) + R(-90, 290, 180, 30, WOODL(), 2.4, 8);
  var lx = -200 * Math.cos(a), ly = -200 * Math.sin(a), rx = 200 * Math.cos(a), ry = 200 * Math.sin(a);
  g += line(lx, ly, rx, ry, INK, 12) + line(lx, ly, rx, ry, WOODL(), 7) + circle(0, 0, 14, ORANGE, false, 2.4);
  var pan = function (px, py, inner) { return line(px, py, px - 70, py + 120, INK, 2) + line(px, py, px + 70, py + 120, INK, 2) + shape("M" + f(px - 90) + " " + f(py + 120) + " Q" + f(px) + " " + f(py + 170) + " " + f(px + 90) + " " + f(py + 120) + " Z", BONE, true, 2.4) + G(px, py + 110, 1, inner); };
  g += pan(lx, ly, L) + pan(rx, ry, Rr);
  return G(x, y, 1, g);
}
function wordChip(txt, x, y, k, col) { return pbub(x, y, k, card(-txt.length * 9 - 18, -24, txt.length * 18 + 36, 48, col || "#f8f2e4") + T(txt, 0, 10, 24, INK, 800)); }


// ══ إضافات الفيديو ده ══
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
function paperSheet(x, y, s, mark, col, rot) { return G(x, y, s, R(-50, -64, 100, 128, BONE, 2.4, 4) + line(-32, -30, 32, -30, GREY, 3) + line(-32, -10, 24, -10, GREY, 3) + line(-32, 10, 30, 10, GREY, 3) + T(mark, 0, 52, 30, col || ORANGE, 900), rot || 0); }
function trophy(x, y, s) { return G(x, y, s, shape("M-30 -60 L30 -60 C30 -10 14 4 0 6 C-14 4 -30 -10 -30 -60 Z", "#f2c14e", true, 2.4) + '<path d="M-30 -50 q-24 4 -14 26 q6 10 16 8 M30 -50 q24 4 14 26 q-6 10 -16 8" stroke="' + INK + '" stroke-width="3" fill="none"/>' + R(-6, 6, 12, 20, "#d9a43a", 2) + R(-24, 26, 48, 14, "#8a6a3e", 2.2, 3)); }
function mirror(x, y, t, k) {   // مراية بيضاوي فيها وش الأم والأب بيرمشوا
  var bl = (t % 3.2) < 0.15 ? 0.15 : 1, face = function (fx, fy, hair, ear) { return circle(fx, fy, 56, SKINB, false, 2.4) + '<path d="M' + (fx - 58) + ' ' + (fy - 6) + ' C' + (fx - 60) + ' ' + (fy - 80) + ' ' + (fx + 60) + ' ' + (fy - 80) + ' ' + (fx + 58) + ' ' + (fy - 6) + ' C' + (fx + 36) + ' ' + (fy - 40) + ' ' + (fx - 36) + ' ' + (fy - 40) + ' ' + (fx - 58) + ' ' + (fy - 6) + ' Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="1.8"/>' + E(fx - 20, fy + 2, 8, 9 * bl, "#fff", 1.8) + E(fx + 20, fy + 2, 8, 9 * bl, "#fff", 1.8) + circle(fx - 20, fy + 3, 4 * bl, INK, false, 0) + circle(fx + 20, fy + 3, 4 * bl, INK, false, 0) + '<path d="M' + (fx - 14) + ' ' + (fy + 30) + ' q14 10 28 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; };
  var inner = '<rect x="-200" y="-260" width="400" height="520" fill="#d7e6ee"/>' + '<path d="M-120 -200 L-40 -260 M-150 -120 L20 -260" stroke="#fff" stroke-width="10" opacity=".6"/>' + face(-60, -30, HAIRM) + face(70, -20, HAIRC) + E(-60, 90, 70, 40, DRESSM, 2.2) + E(70, 100, 70, 40, SHIRT, 2.2);
  var id = "mr" + (++CLIPN);
  return pbub(x, y, k, E(0, 0, 150, 210, "#b98a54", 3) + '<clipPath id="' + id + '"><ellipse rx="132" ry="190"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>' + E(0, 0, 132, 190, "none", 2.4) + R(-14, 206, 28, 60, "#8a6a3e", 2.2) + R(-80, 262, 160, 18, "#8a6a3e", 2.2, 6));
}
function track(t, o) {   // ممر سباق
  o = o || {}; var s = paper() + R(-400, 640, 1440, 300, "#d98c5f", 0, 0) + '<rect x="-400" y="640" width="1440" height="300" fill="url(#hatch)" opacity=".4"/>' + line(-400, 640, 1040, 640, INK, 2.6) + line(-400, 940, 1040, 940, INK, 2.6);
  for (var i = 0; i < 3; i++) s += line(-400, 740 + i * 100, 1040, 740 + i * 100, "#fff", 4, ' stroke-dasharray="40 30"');
  return s;
}
function flagF(x, y, s, t) { var w = Math.sin(t * 5) * 6, g = R(-4, -220, 8, 220, GREY, 2); for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) g += R(4 + j * 22, -220 + i * 22 + (j % 2 ? w * 0.3 : 0), 22, 22, (i + j) % 2 ? "#fff" : INK, 1.2); return G(x, y, s, g); }
function desk(x, y, s) { return G(x, y, s, R(-120, -16, 240, 22, "#b98a54", 2.4, 4) + R(-110, 6, 14, 110, "#8a6a3e", 2) + R(96, 6, 14, 110, "#8a6a3e", 2)); }
function book(x, y, s, t) { var fl = Math.sin(t * 3) * 6; return G(x, y, s, shape("M0 0 L-60 -12 L-60 -60 L0 -48 Z", "#fbf8ee", false, 2.2) + shape("M0 0 L60 -12 L60 -60 L0 -48 Z", "#fbf8ee", false, 2.2) + line(-48, -40 + fl * 0.1, -10, -32, GREY, 2) + line(10, -32, 48, -40, GREY, 2) + line(-48, -26, -10, -18, GREY, 2)); }
function seat(x, y, s, t, shirt, face) {   // طفل صغير قاعد من قدام على ديسك
  var g = R(-26, -6, 52, 50, shirt, 2.2, 10) + circle(0, -34, 24, SKINB, false, 2.2) + '<path d="M-24 -38 C-24 -66 24 -66 24 -38 C14 -48 -14 -48 -24 -38 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>' + circle(-8, -32, 2.6, INK, false, 0) + circle(8, -32, 2.6, INK, false, 0);
  g += face === "smile" ? '<path d="M-7 -22 q7 6 14 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' : face === "sad" ? '<path d="M-7 -19 q7 -6 14 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' : line(-6, -21, 6, -21, INK, 2);
  g += R(-46, 30, 92, 12, "#b98a54", 2, 3);
  return G(x, y + Math.sin(t * 2 + x) * 1.5, s, g);
}
function banner(x, y, txt, col, k) { return pbub(x, y, k, card(-110, -36, 220, 72, col) + T(txt, 0, 12, 34, "#fff", 900)); }
function easel(x, y, s, prog, t) {   // لوحة رسم وعليها الطفل بيترسم
  var g = line(-120, 260, -60, -220, "#8a6a3e", 10) + line(120, 260, 60, -220, "#8a6a3e", 10) + line(0, -240, 0, 260, "#8a6a3e", 8);
  g += R(-150, -200, 300, 360, "#fbf8ee", 3, 4) + R(-160, 160, 320, 20, "#8a6a3e", 2.4, 4);
  var id = "ea" + (++CLIPN);
  g += '<clipPath id="' + id + '"><rect x="-150" y="' + f(160 - 360 * clamp(prog)) + '" width="300" height="360"/></clipPath><g clip-path="url(#' + id + ')">' + kid(0, 150, 0.85, t, { smile: 1 }) + '</g>';
  return G(x, y, s, g);
}
function brush(x, y, s, t) { return G(x, y, s, R(-6, -10, 12, 110, "#c9a77a", 2, 4) + R(-8, -30, 16, 24, GREY, 2, 2) + shape("M-8 -30 C-10 -50 -2 -66 0 -70 C2 -66 10 -50 8 -30 Z", ORANGE, false, 2) + circle(0, 104, 11, SKINB, false, 2), 30 + Math.sin(t * 6) * 10); }
function lantern(x, y, s, t) { var a = Math.sin(t * 2) * 8; return G(x, y, s, line(0, -120, 0, -50, INK, 2) + '<g transform="rotate(' + f(a) + ' 0 -120)">' + R(-18, -56, 36, 10, "#d9a43a", 2) + E(0, 0, 50, 46, "#d23b2e", 2.6) + '<path d="M-24 -40 q-10 40 0 80 M24 -40 q10 40 0 80 M0 -46 v92" stroke="#9e2a22" stroke-width="2" fill="none"/>' + R(-18, 44, 36, 10, "#d9a43a", 2) + line(-8, 54, -8, 90, "#d9a43a", 3) + line(0, 54, 0, 96, "#d9a43a", 3) + line(8, 54, 8, 90, "#d9a43a", 3) + '</g>'); }
function cjk(text, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:700 ' + sz + 'px \'WenQuanYi Zen Hei\', sans-serif;fill:' + col + '">' + text + '</text>'; }
function pie(x, y, r, frac, col) { var a = -Math.PI / 2 + frac * 6.283, big = frac > 0.5 ? 1 : 0; return circle(x, y, r, BONE, false, 2.6) + (frac > 0.001 ? '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + big + ' 1 ' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/>' : ""); }
function thought(x, y, w, h, k, inner, tail) {   // فقاعة تفكير بدواير صغيرة
  k = pop(k); if (k <= 0) return ""; var tl = tail || [-w * 0.3, h / 2 + 50];
  return G(x, y, k, circle(tl[0], tl[1], 9, "#fbf8ee", false, 2.2) + circle(tl[0] * 0.7, h / 2 + 22, 14, "#fbf8ee", false, 2.4) + R(-w / 2, -h / 2, w, h, "#fbf8ee", 2.6, h / 2.4) + inner);
}
function scoreCard(x, y, s, val, k) { return pbub(x, y, k, G(0, 0, s, R(-90, -110, 180, 220, BONE, 2.6, 6) + T("الدرجة", 0, -60, 26, GREY, 800) + T(ar(val), 0, 40, 76, ORANGE, 900) + line(-50, 76, 50, 76, GREY, 3))); }

// ════════════════ المشاهد ════════════════
// الصالة (room): الأرض y = 900. الأم شمال، والطفل في النص (أصفر)، وأخوه/ابن الجيران يمين (أزرق).
// ══ الأم الجديدة (مشاهد ٠–٢): قاعدة على ركبها من الجنب، وشها لليمين، شعر طويل مفرود، بلوزة وردي بكم طويل وبنطلون بيج واسع ══
var HAIRS = "#2b1d16", HAIRS2 = "#4a3226", BLOUSE = "#cf7f86", BLOUSED = "#ad6068", TROUS = "#cbb38c", TROUSD = "#ab9370";
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    var w = o.walk != null ? Math.sin(o.walk) * 44 : 0, lf = function (q) { return o.walk != null ? Math.max(0, Math.sin(o.walk * q)) * 10 : 0; };   // مشي: رجل قدام ورجل ورا، والرجل اللي بتتنقل بتترفع
    g += shape("M-30 -284 L" + f(-38 - w) + " " + f(-12 - lf(-1)) + " L" + f(-6 - w) + " " + f(-12 - lf(-1)) + " L0 -200 Z", TROUSD, true, 2.4) + E(-20 - w, -8 - lf(-1), 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L" + f(36 + w) + " " + f(-12 - lf(1)) + " L" + f(w) + " " + f(-12 - lf(1)) + " Z", TROUS, true, 2.4) + E(22 + w, -8 - lf(1), 24, 9, SKINB, 2) + line(16, -270, 18 + w * 0.8, -30, INK, 1.4, ' opacity=".4"');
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

function door(x, y, s, open, t, mark) {
  var o = clamp(open), g = R(-70, -200, 140, 200, "#fbf3dc", 2.6, 4);
  if (o > 0) g += '<rect x="-70" y="-200" width="140" height="200" fill="url(#glowW)" opacity="' + f(o) + '"/>' + op(o, '<path d="M-70 0 L-160 60 L160 60 L70 0 Z" fill="#f6e6a8" opacity=".55"/>');
  var w = 140 * (1 - 0.82 * o);
  g += R(-76, -206, 152, 6, "#8a6a3e", 2, 2) + '<g transform="translate(-70 0)">' + R(0, -200, w, 200, "#b98a54", 2.6, 4) + R(w * 0.12, -180, w * 0.76, 70, "none", 1.8, 3, ' stroke="#8a6a3e"') + R(w * 0.12, -96, w * 0.76, 70, "none", 1.8, 3, ' stroke="#8a6a3e"') + circle(w * 0.84, -100, 6, "#d9a43a", false, 1.6) + '</g>';
  if (mark && o < 0.1) g += T(mark, 0, -230, 40, ORANGE, 900);
  return G(x, y, s, g);
// كارت الصفحة (شكل صفحة المستخدم): followed = بعد الدوسة
}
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

function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }

// ══════════════ إضافات فيديو «ابنك بيقول لا» ══════════════
// الأم (استايل ٢: mama) واقفة شمال وشها لليمين عند x = 170، والطفل (kid) يمين وشه للشمال عند x = 470. الأرض y = 900.
var MX = 160, KX = 480, FY = 900, MS = 1.08, KS = 1.05;
var RED = "#d9483e", BLU = "#4f7aa0";
function laBubble(x, y, k, t, sz, tail) { return bubble(x, y, (sz || 1) * 150, (sz || 1) * 100, k, T("لا!", 0, (sz || 1) * 22, (sz || 1) * 64 * (1 + 0.06 * Math.sin(t * 8)), ORANGE, 900), tail || [40, (sz || 1) * 50 + 34]); }
function shoeS(x, y, s, col, rot) { return G(x, y, s, shape("M-40 10 C-42 -14 -30 -30 -12 -30 L0 -30 C4 -16 16 -10 36 -8 C52 -6 56 4 54 10 Z", col, false, 2.4) + R(-44, 8, 100, 8, "#f4efe0", 2, 3) + line(-6, -22, 6, -14, "#fff", 2.4), rot || 0); }
function plateE(x, y, s) { return G(x, y, s, E(0, 0, 60, 22, BONE, 2.4) + E(0, -2, 38, 12, "#ece2cc", 1.6) + '<path d="M74 -40 L74 20 M66 -40 L66 -14 Q74 -6 82 -14 L82 -40" stroke="' + INK + '" stroke-width="3" fill="none"/>'); }
function battery(x, y, s, lvl, t) { return G(x, y, s, R(-50, -26, 100, 52, "#fbf8ee", 3, 8) + R(50, -10, 10, 20, INK, 0, 2) + R(-44, -20, 88 * lvl, 40, lvl < 0.3 ? RED : OLIVE, 0, 4) + op(0.5 + 0.5 * Math.sin(t * 6), T("!", 30, 12, 30, RED, 900))); }
function moonS(x, y, s) { return G(x, y, s, shape("M10 -40 A42 42 0 1 0 10 40 A32 32 0 1 1 10 -40 Z", "#f2d77e", false, 2.4)); }
function tv(x, y, s, t, on) { var g = R(-120, -90, 240, 170, "#2b2d33", 3, 12) + R(-106, -78, 212, 146, on ? "#9fd0e8" : "#3b3f46", 2, 6); if (on) for (var i = 0; i < 3; i++) g += circle(-60 + i * 60, -6 + Math.sin(t * 4 + i) * 16, 14, ["#f2c14e", ORANGE, OLIVE][i], false, 1.6); g += line(-50, 80, -70, 120, INK, 4) + line(50, 80, 70, 120, INK, 4); return G(x, y, s, g); }
function hourglass(x, y, s, p, t) { var top = 1 - p, g = R(-46, -84, 92, 12, "#b98a54", 2.4, 4) + R(-46, 72, 92, 12, "#b98a54", 2.4, 4) + shape("M-36 -72 L36 -72 L4 0 L36 72 L-36 72 L-4 0 Z", "#eef6f8", false, 2.4);
  g += shape("M" + f(-30 * top) + " " + f(-6 - 50 * top) + " L" + f(30 * top) + " " + f(-6 - 50 * top) + " L0 -4 Z", "#e8c070", false, 1.4) + shape("M" + f(-32 * p) + " 70 L" + f(32 * p) + " 70 L0 " + f(70 - 50 * p) + " Z", "#e8c070", false, 1.4) + line(0, -4, 0, 70, "#e8c070", 2, ' stroke-dasharray="3 5" stroke-dashoffset="' + f(-t * 30) + '"'); return G(x, y, s, g, Math.sin(t * 2) * 3); }
function basket(x, y, s, fill) { var g = shape("M-80 -60 L80 -60 L64 20 L-64 20 Z", "#c9a77a", true, 2.6); for (var i = 0; i < 4; i++) g += line(-70 + i * 46, -56, -58 + i * 40, 16, "#8a6a3e", 2); return G(x, y, s, g); }
function block(x, y, s, col, ch, rot) { return G(x, y, s, R(-24, -24, 48, 48, col, 2.4, 6) + T(ch, 0, 12, 30, "#fff", 900), rot || 0); }
function ballS(x, y, s, col, rot) { return G(x, y, s, circle(0, 0, 26, col, false, 2.4) + '<path d="M-26 0 Q0 -14 26 0 M0 -26 Q10 0 0 26" stroke="' + INK + '" stroke-width="2" fill="none"/>', rot || 0); }
function portrait(x, y, s, k, name, o, t) {   // كارت بورتريه مرسوم (مش صورة حقيقية)
  k = pop(k); if (k <= 0) return ""; o = o || {};
  var g = card(-120, -150, 240, 300, "#efe4cc") + R(-100, -130, 200, 210, "#d9cbb0", 2, 6);
  g += shape("M-70 80 C-70 30 -40 14 0 14 C40 14 70 30 70 80 Z", o.coat || "#5b5e66", true, 2.4) + shape("M-14 14 L0 40 L14 14 Z", "#f4efe0", false, 1.6);
  g += R(-12, -10, 24, 26, SKINB, 2) + E(0, -48, 38, 46, SKINB, 2.4);
  g += '<path d="M-38 -60 C-40 -100 40 -104 38 -60 C30 -82 -30 -82 -38 -60 Z" fill="' + (o.hair || "#d8d4cc") + '" stroke="' + INK + '" stroke-width="1.8"/>';
  if (o.glasses) g += circle(-15, -48, 11, "none", false, 2) + circle(15, -48, 11, "none", false, 2) + line(-4, -48, 4, -48, INK, 2);
  else g += circle(-15, -48, 3, INK, false, 0) + circle(15, -48, 3, INK, false, 0);
  g += line(-6, -24, 6, -24, INK, 2) + (o.beard ? '<path d="M-30 -30 C-24 0 24 0 30 -30 C20 -14 -20 -14 -30 -30 Z" fill="#cfcac0" stroke="' + INK + '" stroke-width="1.6"/>' : "");
  g += T(name, 0, 128, 26, INK, 900);
  return G(x, y, k * (s || 1), g, Math.sin((t || 0) * 1.5) * 1.5);
}
// المخ وجواه «طوب» بيتبني في المقدمة. p = نسبة البنا
function bricks(p, t) { var s = "", n = 14; for (var i = 0; i < n; i++) { var r = Math.floor(i / 4), c = i % 4, k = clamp((p * n - i) * 1.2); if (k <= 0) continue; var x = 430 + c * 26 - (r % 2) * 13, y = 330 - r * 18 - (1 - k) * 40; s += op(k, R(x, y, 24, 16, "#d98a5a", 1.6, 2)); } return s; }
function pfcClip(inner) { return clipD(BR, inner); }
function brakePedal(x, y, s, k, t) { return G(x, y, s, R(-10, -70, 20, 80, GREY, 2.4, 4) + R(-40, -100, 80, 34, "#3b3f46", 2.4, 6) + T("فرامل", 0, 50, 26, INK, 900)) + crossMark(x, y - 40 * s, 0.7, k); }
function walkKid(x, y, s, t, o) { o = o || {}; var b = Math.abs(Math.sin(t * 6)) * 6; return kid(x, y - b, s, t, o); }

// ══════════════ المشاهد ══════════════
// الجزمة في إيد الأم (الإيد عند (96, -250) في رسمتها) وخطوط هزة الراس حوالين راس الطفل
function shoeInHand(t) { var hx = MX + 96 * MS, hy = FY + (-250 + 2 * Math.sin(t * 2.2) * 1.5) * MS; return shoeS(hx + 6, hy + 24, 0.8, BLU, -6) + circle(hx, hy, 11 * MS, SKINB, false, 2) + line(hx - 6, hy + 6, hx + 8, hy + 6, INK, 1.6); }
function shakeLines(t, k) { var s = ""; for (var i = -1; i <= 1; i += 2) s += op(k * (0.5 + 0.5 * Math.abs(Math.sin(t * 9))), '<path d="M' + f(KX + i * 70) + ' ' + f(FY - 340 * KS) + ' q' + f(i * 16) + ' 26 0 52" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M' + f(KX + i * 88) + ' ' + f(FY - 334 * KS) + ' q' + f(i * 12) + ' 20 0 40" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); return s; }
// 0: الأم ماسكة الجزمة وبتطلب، والطفل بيهز راسه «لا»
shot(0, camMove([320, 600, 1.0], [340, 590, 1.1]), function (u, d, t) {
  var s = room(t);
  // الإيد عند (96, -250) في رسمة الأم: الجزمة متعلقة من رقبتها في الإيد، والصوابع فوقها
  var hx = MX + 96 * MS, hy = FY + (-250 + 2 * Math.sin(t * 2.2) * 1.5) * MS;
  s += mama(MX, FY, MS, t, { stand: 1, smile: 1, hand: [96, -250] }) + shoeS(hx + 6, hy + 24, 0.8, BLU, -6) + circle(hx, hy, 11 * MS, SKINB, false, 2) + line(hx - 6, hy + 6, hx + 8, hy + 6, INK, 1.6);
  var no = ease((u - 0.6) / 0.3);
  s += kid(KX, FY, KS, t, { no: no });
  for (var i = -1; i <= 1; i += 2) s += op(no * (0.5 + 0.5 * Math.abs(Math.sin(t * 9))), '<path d="M' + f(KX + i * 70) + ' ' + f(FY - 340 * KS) + ' q' + f(i * 16) + ' 26 0 52" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M' + f(KX + i * 88) + ' ' + f(FY - 334 * KS) + ' q' + f(i * 12) + ' 20 0 40" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  s += laBubble(KX + 20, 420, (u - 1.4) / 0.35, t, 1, [-30, 84]);
  return s;
});
// 1: بيعاندك؟ ولا فيه حاجة جوه دماغه؟
shot(1, camMove([360, 600, 1.05], [400, 560, 1.25]), function (u, d, t) {
  var s = room(t);
  s += mama(MX, FY, MS, t, { stand: 1, hand: [96, -250] }) + shoeInHand(t) + kid(KX, FY, KS, t, { no: 0.8 }) + shakeLines(t, 0.8);
  s += tag("بيعاند؟", 330, 360, (u - 0.3) / 0.4, ORANGE, 28) + crossMark(330, 360, 0.6, (u - 1.6) / 0.3);
  s += pbub(KX - 30, 440, (u - 1.9) / 0.4, circle(0, 0, 44, "#fbf8ee", false, 2.4) + gearS(-10, 0, 22, t, 1.2, OLIVE, 8) + gearS(18, 14, 14, t, -1.8, ORANGE, 6));
  s += qMark(KX + 70, 360, (u - 2.4) / 0.4, t);
  return s;
});
// 2: من سنة ونص لتلات سنين: خط زمن والطفل ماشي عليه
shot(2, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper(), p = ease((u - 0.4) / 2.6), x0 = 90, x1 = 550;
  s += R(x0, 760, x1 - x0, 16, "#ece2cc", 2.4, 8) + R(x0, 760, (x1 - x0) * p, 16, ORANGE, 2.4, 8);
  [[x0, "سنة ونص"], [x1, "٣ سنين"]].forEach(function (q, i) { s += circle(q[0], 768, 16, i ? ORANGE : "#fbf8ee", false, 2.6) + T(q[1], q[0], 830, 30, INK, 900); });
  var kx = lerp(x0 + 20, x1 - 40, p); s += flip(kx, walkKid(kx, 750, lerp(0.5, 1.0, p), t, { smile: 1 }));   // بيكبر وهو ماشي من سنة ونص لتلات سنين
  s += lamp(320, 300, t, u > 2.4, 2.2) + sparkle(320, 300, t, ease((u - 2.4) / 0.4), 6, 130);
  return s;
});
// 3: شخص لوحده… مش حتة منك
shot(3, camMove([320, 620, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), s = room(t), kx = lerp(MX + 110, KX, k);
  s += mama(MX, FY, MS, t, { stand: 1, smile: 1, hand: [lerp(150, 90, k), -190] }) + kid(kx, FY, KS, t, { smile: k > 0.9 });
  var r = 170 + 8 * Math.sin(t * 4);
  s += op(ease((u - 1.2) / 0.4), '<ellipse cx="' + f(kx) + '" cy="' + f(FY - 150) + '" rx="' + f(r * 0.75) + '" ry="' + f(r * 1.05) + '" fill="none" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="14 10" stroke-dashoffset="' + f(-t * 40) + '"/>');
  s += tag("شخص لوحده", KX, 330, (u - 1.0) / 0.4, OLIVE, 28);
  return s;
});
// 4: كلمة واحدة بس: الطفل بيقول «لا» وهو بيهز راسه، والكلمة طالعة من بقه وبتكبر
shot(4, camMove([340, 600, 1.05], [360, 580, 1.15]), function (u, d, t) {
  var no = ease((u - 1.9) / 0.3), s = room(t) + mama(MX, FY, MS, t, { stand: 1, hand: [96, -250] }) + shoeInHand(t) + kid(KX, FY, KS, t, { no: no }) + shakeLines(t, no);
  var mx = KX - 32 * KS, my = FY - 273 * KS, k = ease((u - 2.0) / 0.45), bx = lerp(mx - 10, 380, k), by = lerp(my, 420, k);
  if (k > 0) {   // ديل الفقاعة راجع لبق الطفل
    s += '<path d="M' + f(bx + 40 * k) + ' ' + f(by + 60 * k) + ' L' + f(mx - 6) + ' ' + f(my) + ' L' + f(bx + 80 * k) + ' ' + f(by + 50 * k) + ' Z" fill="#fbf8ee" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    s += G(bx, by, 0.85 * k * (1 + 0.05 * Math.sin(t * 8)), R(-120, -80, 240, 160, "#fbf8ee", 2.6, 24) + T("لا!", 0, 42, 120, ORANGE, 900), -6 * k);
  }
  s += tag("كلمة واحدة", 320, 230, (u - 0.6) / 0.4, INK, 26);
  return s;
});
// 5: إريك إريكسون ولافتة «الاستقلالية»
shot(5, camMove([320, 580, 1.0], [320, 570, 1.06]), function (u, d, t) {
  var s = paper();
  s += portrait(320, 450, 1.45, (u - 0.2) / 0.4, "إريك إريكسون", { hair: "#e8e4dc", beard: 0, glasses: 0, coat: "#6b5f52" }, t);
  var sw = Math.sin(t * 2.2) * 4, k = ease((u - 1.8) / 0.5);
  if (k > 0) s += G(320, 820 - 60 * (1 - k), 1.2, line(-120, -60, -110, 0, INK, 2) + line(120, -60, 110, 0, INK, 2) + card(-190, 0, 380, 90, OLIVE) + T("الاستقلالية", 0, 60, 44, "#fff", 900), sw);
  return s;
});
// 6: عايز يقرر: ياكل إيه، يلبس إيه، يمشي إمتى
shot(6, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = room(t) + kid(320, FY, 1.25, t, { smile: 1, hand: [-60 + 30 * Math.sin(t * 2), -330] });
  var items = [function (x, y) { return plateE(x, y, 0.9); }, function (x, y) { return shoeS(x, y, 1, RED); }, function (x, y) { return door(x, y + 80, 0.45, 0.3 + 0.3 * Math.sin(t * 2), t); }];
  var ts = [0.9, 1.7, 2.6];
  items.forEach(function (fn, i) { var a = -2.4 + i * 0.8 + Math.sin(t * 0.8) * 0.1, k = pop((u - ts[i]) / 0.4); if (k > 0) s += G(320 + Math.cos(a) * 220, 470 + Math.sin(a) * 140, k * 1.4, fn(0, 0)); });
  return s;
});
// 7: (رسمة المخ المشتركة ٧–٩) مقدمة المخ لسه بتتبني
shot(7, camMove([380, 420, 1.0], [430, 330, 1.35]), function (u, d, t) {
  var p = 0.35 + 0.15 * ease((u - 0.8) / 2.5), s = brainSec(t, { pfc: 0.2 });
  s += pfcClip(bricks(p, t));
  s += label(470, 290, 330, 120, "مقدمة المخ", OLIVE, ease((u - 0.5) / 0.6), 26) + tag("التحكم في النفس", 400, 640, (u - 1.6) / 0.4, BLUE, 24);
  s += tag("لسه بيتبني", 470, 470, (u - 2.6) / 0.4, ORANGE, 22);
  return s;
});
// 8: مش بيكمل غير على ٢٥ سنة
shot(8, camMove([430, 330, 1.35], [380, 420, 1.0]), function (u, d, t) {
  var age = counter(u, 0.4, 2.4, 2, 25), p = 0.5 + 0.5 * ease((u - 0.4) / 2.0), s = brainSec(t, { pfc: p * 0.9 });
  s += pfcClip(bricks(p, t));
  s += nb(ar(age) + " سنة", 330, 160, 1, 30);
  s += op(ease((u - 2.4) / 0.3), sparkle(470, 300, t, 1, 5, 80));
  return s;
});
// 9: الرغبة شغالة… والفرامل مش موجودة
shot(9, camMove([380, 430, 1.0], [380, 450, 1.08]), function (u, d, t) {
  var s = brainSec(t, { pfc: 0.15, alarm: ease((u - 0.4) / 0.5), amy: 0.4 });
  s += pfcClip(bricks(0.4, t));
  s += label(AMYX, AMYY, 270, 660, "الرغبة", ORANGE, ease((u - 0.6) / 0.5), 28);
  s += brakePedal(530, 700, 1, (u - 2.0) / 0.3, t);
  return s;
});
// 10: بيسمع «لا» عشرات المرات
shot(10, camMove([320, 600, 1.0], [330, 590, 1.06]), function (u, d, t) {
  var s = room(t) + mama(MX, FY, MS, t, { stand: 1, hand: [80 + 10 * Math.sin(t * 6), -290] }) + kid(KX, FY, KS, t, { scared: 1 });
  var n = Math.min(14, Math.floor(u * 4));
  for (var i = 0; i < n; i++) { var p = wrap(t * 0.7 + i / 7, 0, 1), y = 380 + (hash(i) * 260) % 260, x = lerp(MX + 80, KX - 20, p); s += op(Math.sin(p * Math.PI), T("لا", x, y, 44 + (i % 3) * 10, ORANGE, 900)); }
  s += tag("عشرات المرات", 320, 300, (u - 1.6) / 0.4, ORANGE, 26);
  return s;
});
// 11: بيرجّعهالك: كورة «لا» رايحة جاية
shot(11, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = room(t) + mama(MX, FY, MS, t, { stand: 1, hand: [96, -270] }) + kid(KX, FY, KS, t, { no: 0.4, hand: [-40, -230] });
  var p = wrap(t * 0.8, 0, 1), dir = Math.floor(t * 0.8) % 2, q = dir ? 1 - p : p, x = lerp(MX + 100, KX - 60, q), y = 520 - Math.sin(q * Math.PI) * 180;
  s += G(x, y, 1, circle(0, 0, 40, ORANGE, false, 2.6) + T("لا", 0, 13, 34, "#fff", 900), t * 200);
  return s;
});
// 12: جعان، تعبان، عايز ينام
shot(12, camMove([360, 560, 1.05], [360, 560, 1.12]), function (u, d, t) {
  var s = room(t) + kid(KX, FY, KS, t, { no: 0.3 }) + laBubble(KX - 30, 420, 1, t, 0.7, [20, 70]);
  s += pbub(160, 400, (u - 1.6) / 0.4, card(-90, -50, 180, 100) + plateE(0, 10, 0.8)) + op(u > 1.8, T("جعان", 160, 490, 26, INK, 900));
  s += pbub(160, 600, (u - 2.4) / 0.4, card(-90, -50, 180, 100) + battery(0, 0, 0.9, 0.18, t)) + op(u > 2.6, T("تعبان", 160, 690, 26, INK, 900));
  s += pbub(160, 800, (u - 3.4) / 0.4, card(-90, -50, 180, 100) + moonS(0, 0, 0.8) + zzz(30, -10, t, 1)) + op(u > 3.6, T("عايز ينام", 160, 890, 26, INK, 900));
  return s;
});
// 13: الحل الأول: الحمرا ولا الزرقا؟
shot(13, camMove([320, 620, 1.05], [330, 600, 1.12]), function (u, d, t) {
  var s = room(t) + mama(MX, FY, MS, t, { stand: 1, smile: 1, hand: [100, -230] }) + kid(KX, FY, KS, t, {});
  s += shoeS(MX + 70, 640 + Math.sin(t * 3) * 6, 0.8, RED, -8) + shoeS(MX + 150, 640 + Math.sin(t * 3 + 1.5) * 6, 0.8, BLU, 8);
  s += callout("١", 90, 300, (u - 0.2) / 0.3) + crossMark(320, 360, 0.5, (u - 1.0) / 0.3).replace(/<g/, '<g opacity="' + f(1 - ease((u - 1.8) / 0.3)) + '"');
  s += bubble(300, 400, 320, 90, (u - 1.8) / 0.4, T("الحمرا ولا الزرقا؟", 0, 12, 32, INK, 900), [-100, 80]);
  return s;
});
// 14: هو بيختار الزرقا… والقرار كان قرارك
shot(14, camMove([330, 600, 1.12], [330, 620, 1.04]), function (u, d, t) {
  var k = ease((u - 0.8) / 0.8), s = room(t) + mama(MX, FY, MS, t, { stand: 1, smile: 1, hand: [60, -230] }) + kid(KX, FY, KS, t, { smile: 1, hand: [-80, -250] });
  s += shoeS(MX + 70, 640, 0.8, RED, -8) + shoeS(lerp(MX + 150, KX - 20, k), lerp(640, FY - 14, k), lerp(0.8, 0.55, k), BLU, 8 * (1 - k));
  s += sparkle(KX - 20, FY - 60, t, ease((u - 1.4) / 0.3), 5, 60);
  s += tag("إنت قررت", MX + 10, 300, (u - 0.2) / 0.4, BLUE, 24) + tag("هو اختار", KX, 300, (u - 1.4) / 0.4, OLIVE, 24);
  return s;
});
// الطفل قاعد على الأرض من الجنب (وشه للشمال): نفس رسمة kid من الوسط لفوق، ورجليه متنية قدامه
function kidSit(x, fy, s, t, o) {
  var ky = fy + 100 * s, top = kid(x, ky, s, t, o), cut = fy + 4 * s;
  var g = clipD("M-2000 -2000 H3000 V" + f(cut) + " H-2000 Z", top);
  var leg = function (dx, col) { return tube([[dx - 14, -112], [dx - 62, -156], [dx - 96, -108]], 15, col) + shape("M" + f(dx - 128) + " -98 C" + f(dx - 128) + " -114 " + f(dx - 92) + " -118 " + f(dx - 84) + " -104 L" + f(dx - 84) + " -98 Z", SNEAK, false, 2); };
  return G(x, ky, s, leg(10, SKINS)) + g + G(x, ky, s, leg(0, SKINB) + R(-30, -116, 46, 20, SHORTS, 2.2, 6));
}
// 15: الحل التاني: قاعدين في الصالة والطفل بيتفرج على التلفزيون، والأم بتنبّهه قبلها
shot(15, camMove([320, 620, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = room(t) + E(330, 930, 300, 40, "#d7bf98", 2.4);
  s += R(20, 760, 200, 140, "#b98a54", 2.6, 6) + R(36, 780, 168, 40, "#a3784a", 2, 4) + tv(120, 680, 0.85, t, true);   // ترابيزة التلفزيون
  var fl = 0.5 + 0.2 * Math.sin(t * 7);
  s += '<path d="M200 640 L360 600 L360 900 L200 760 Z" fill="url(#cone)" opacity="' + f(fl) + '"/>';
  s += kidSit(330, FY, 1.0, t, { smile: 1 });
  s += flip(500, mama(500, FY, 1.0, t, { smile: 1, hand: [112 + 3 * Math.sin(t * 3), -150] }));
  s += callout("٢", 90, 300, (u - 0.2) / 0.3);
  s += pbub(470, 420, (u - 1.0) / 0.4, hourglass(0, 0, 0.9, wrap(t * 0.15, 0, 1), t)) + nb("٥ دقايق", 470, 290, (u - 1.6) / 0.4, 26);
  return s;
});
// 16: الحل التالت: «امشي جنبي» بدل «متجريش»
shot(16, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper() + R(-400, 900, 1440, 300, "#cfc8bb", 0) + line(-400, 900, 1040, 900, INK, 3);
  for (var i = 0; i < 6; i++) s += R(wrap(-t * 120 + i * 200, -200, 1000) - 200, 960, 90, 10, "#fbf8ee", 0, 2);
  var b = Math.abs(Math.sin(t * 5)) * 4;
  s += G(0, -b, 1, mama(220, FY, MS, t, { stand: 1, smile: 1, hand: [110, -170], walk: t * 5 })) + G(0, -b, 1, flip(380, kid(380, FY, 0.75, t, { smile: 1, hand: [-60, -170], walk: t * 5 + 3.14 })));
  s += callout("٣", 90, 300, (u - 0.2) / 0.3);
  var w = ease((u - 2.6) / 0.4);
  s += op(1 - w, tag("متجريش", 320, 400, (u - 1.2) / 0.4, ORANGE, 30)) + crossMark(320, 400, 0.6, (u - 2.2) / 0.3).replace(/<g/, '<g opacity="' + f(1 - w) + '"');
  s += tag("امشي جنبي", 320, 400, w, OLIVE, 30);
  return s;
});
// 17: الحل الرابع: خليها لعبة، مين يلم اللعب الأول؟
shot(17, camMove([320, 620, 1.0], [320, 610, 1.05]), function (u, d, t) {
  var s = room(t) + basket(320, 880, 1.1);
  var toys = [[100, 860, "#e0643a", "أ"], [180, 880, OLIVE, "ب"], [460, 870, BLUE, "ت"], [540, 860, "#f2c14e", "ث"]];
  toys.forEach(function (q, i) { var p = ease((u - 1.0 - i * 0.35) / 0.6), x = lerp(q[0], 300 + i * 14, p), y = lerp(q[1], 820, p) - Math.sin(p * Math.PI) * 140; s += block(x, y, 0.9, q[2], q[3], p * 360); });
  s += ballS(lerp(600, 340, ease((u - 2.4) / 0.6)), 840 - Math.sin(ease((u - 2.4) / 0.6) * Math.PI) * 160, 1, RED, t * 200);
  s += mama(90, FY, 0.9, t, { stand: 1, smile: 1, hand: [140, -140] }) + kid(560, FY, 0.85, t, { smile: 1, hand: [-90, -140] });
  s += callout("٤", 90, 300, (u - 0.2) / 0.3) + tag("مين الأول؟", 330, 400, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 18: دراسة ١٩٩٠: الأطفال اللي بيفاوضوا
shot(18, camMove([320, 580, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper();
  s += pbub(170, 640, (u - 0.2) / 0.4, G(0, 0, 1.2, R(-110, -140, 220, 280, BONE, 2.6, 6) + T("دراسة", 0, -90, 30, INK, 900) + line(-80, -50, 80, -50, GREY, 4) + line(-80, -20, 60, -20, GREY, 4) + line(-80, 10, 70, 10, GREY, 4) + nb("١٩٩٠", 0, 90, 1, 26), Math.sin(t * 1.5) * 3));
  s += kid(480, FY, 1.05, t, { hand: [-60, -300 + 14 * Math.sin(t * 4)] });
  s += bubble(380, 470, 330, 90, (u - 2.0) / 0.4, T("لا… بس ممكن بعدين؟", 0, 12, 28, INK, 900), [90, 80]);
  s += tag("بيفاوض", 470, 300, (u - 3.0) / 0.4, OLIVE, 28);
  return s;
});
// 19: أقل في مشاكل السلوك عند ٥ سنين
shot(19, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + line(100, 820, 560, 820, INK, 3) + line(100, 820, 100, 380, INK, 3);
  var a = ease((u - 0.4) / 1.0), b = ease((u - 0.8) / 1.0), w = 1 + 0.02 * Math.sin(t * 4);
  s += R(170, 820 - 120 * a * w, 130, 120 * a * w, OLIVE, 2.6, 4) + R(360, 820 - 360 * b * w, 130, 360 * b * w, ORANGE, 2.6, 4);
  s += '<rect x="170" y="' + f(820 - 120 * a) + '" width="130" height="' + f(120 * a) + '" fill="url(#hatch)"/>' + '<rect x="360" y="' + f(820 - 360 * b) + '" width="130" height="' + f(360 * b) + '" fill="url(#hatch)"/>';
  s += T("بيفاوضوا", 235, 870, 28, INK, 900) + T("بيعاندوا", 425, 870, 28, INK, 900);
  s += T("مشاكل السلوك", 330, 340, 26, GREY, 800) + nb("عند ٥ سنين", 330, 960, (u - 1.6) / 0.4, 24) + check(235, 640, (u - 1.8) / 0.4);
  return s;
});
// 20: رينيه شبيتز: هزة الراس بـ«لا» أول فكرة مجردة
shot(20, camMove([320, 600, 1.0], [330, 580, 1.08]), function (u, d, t) {
  var s = paper() + portrait(180, 470, 1.2, (u - 0.2) / 0.4, "رينيه شبيتز", { hair: "#cfc9bf", glasses: 1, coat: "#4f5a66" }, t);
  s += kid(480, FY, 1.05, t, { no: ease((u - 1.8) / 0.3) });
  s += lamp(480, 330, t, u > 3.0, 1.8) + sparkle(480, 330, t, ease((u - 3.0) / 0.3), 6, 110);
  s += tag("أول فكرة مجردة", 300, 790, (u - 3.4) / 0.4, ORANGE, 26);
  return s;
});
// 21: مش قلة أدب… أول خطوة إنه يفكر لوحده
shot(21, camMove([320, 620, 1.1], [320, 580, 1.0]), function (u, d, t) {
  var s = room(t) + '<circle cx="420" cy="560" r="' + f(300 + 10 * Math.sin(t * 2)) + '" fill="url(#glowW)" opacity=".8"/>';
  s += mama(MX, FY, MS, t, { stand: 1, smile: 1, hand: [60, -200] }) + flip(420, walkKid(420 + Math.sin(t * 1.2) * 10, FY, KS, t, { smile: 1 }));
  s += crossMark(320, 330, 0.5, (u - 0.6) / 0.3).replace(/<g/, '<g opacity="' + f(1 - ease((u - 1.6) / 0.3)) + '"') + op(1 - ease((u - 1.6) / 0.3), tag("قلة أدب", 320, 330, (u - 0.2) / 0.4, GREY, 26));
  s += tag("أول خطوة", 320, 330, (u - 1.8) / 0.4, OLIVE, 30) + sparkle(420, 600, t, ease((u - 2.0) / 0.4), 6, 140);
  return s;
});
// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.5, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.9) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 2.0) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
