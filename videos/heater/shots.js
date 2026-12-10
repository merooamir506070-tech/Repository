// أوعى تستحمى والسخان شعال: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045 والنص (320, 522).
// الدوال المشتركة من فيديوهات السكتش اللي فاتت (زيزو، الأم، كارت الصفحة…)، وبعدها إضافات الفيديو ده في scenes_src.js.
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

// ══════════════ فيديو «أوعى تستحمى والسخان شعال» ══════════════
// العالم 640×1045 والنص (320, 522). رسمتين مشتركتين: الحمام من الجنب (bath) وقطاع السخان من جوه (heaterSec).
var TILE = "#e2ecec", TILEL = "#c7d7d8", FLOORC = "#b9c6c8", WATER = "#bcdcec", WATERD = "#8fc0dc", ELEC = "#f2c14e", STEEL = "#b9bec4", RUST = "#a8582e", GRN = "#3f9a4f";
var MANX = 200, BFY = 900;

// ══ الراجل بالفوطة (نفس رسمة فيديو الدش الساقع)، وشه لليمين. (x, y) = مكان رجليه ══ o.shake: بيترعش، o.xray: جسمه بيتكهرب
var MAN_HEAD = '<g stroke="#2b2118" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="288" y="455" width="40" height="50" fill="#e3b58e"/><path d="M248,400 Q248,330 312,330 Q372,330 376,388 L388,410 L376,416 Q380,450 360,468 Q330,482 296,472 Q250,455 248,400 Z" fill="#e3b58e"/><path d="M244,398 Q236,318 312,318 Q378,318 380,372 Q372,356 350,352 Q318,348 300,360 Q284,372 284,398 Q276,414 262,422 Q248,416 244,398 Z" fill="#3b3a38"/><path d="M262,350 Q280,336 300,334 M320,330 Q345,330 362,342 M252,380 Q256,362 270,352" stroke="#b8b4ac" stroke-width="3" fill="none"/><ellipse cx="292" cy="408" rx="11" ry="15" fill="#d9a47c"/><circle cx="352" cy="393" r="5" fill="#2b2118"/><path d="M338,376 L366,372" stroke-width="7"/><path d="M338,436 Q360,426 384,438 Q364,450 338,442 Z" fill="#3b3a38"/><path d="M348,456 L366,455" fill="none"/><path d="M300,462 Q330,476 360,466" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="2 6" fill="none"/></g>';
var MAN_BODY = '<g stroke="#2b2118" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="258" y="980" width="46" height="130" fill="#d9a47c"/><rect x="304" y="980" width="50" height="130" fill="#e3b58e"/><path d="M245,1105 L312,1105 Q322,1128 306,1135 L245,1135 Z" fill="#d9a47c"/><path d="M298,1105 L376,1105 Q394,1128 376,1136 L298,1136 Z" fill="#e3b58e"/><path d="M232,505 Q300,484 368,505 L378,760 L228,760 Z" fill="#e3b58e"/><path d="M300,560 Q320,575 345,562 M300,600 Q330,610 350,598" stroke="#8a6a50" stroke-width="2" fill="none"/><path d="M215,745 L392,745 L404,1000 L206,1000 Z" fill="#fbfaf6"/><rect x="210" y="775" width="188" height="14" fill="#3f8f8a" stroke="none"/><rect x="208" y="960" width="194" height="14" fill="#3f8f8a" stroke="none"/><path d="M360,748 L372,860 L392,850" fill="none" stroke-width="3"/><path d="M304,515 Q348,508 352,548 L348,700 Q346,735 325,740 Q304,735 305,700 Z" fill="#d9a47c"/></g>';
function manTowel(x, y, s, t, o) {
  o = o || {}; var jx = 0, jy = 0;
  if (o.shake) { jx = Math.sin(t * 61) * 5 * o.shake; jy = Math.cos(t * 47) * 3 * o.shake; }
  var g = '<ellipse cx="310" cy="1140" rx="120" ry="14" fill="#2b2118" opacity=".12"/>' + MAN_BODY + MAN_HEAD;
  if (o.xray) g += op(o.xray * (0.55 + 0.45 * Math.abs(Math.sin(t * 13))), '<path d="M300 330 L300 1130" stroke="' + ELEC + '" stroke-width="26" opacity=".35" stroke-linecap="round"/><path d="M300 330 L318 480 L290 620 L322 760 L292 900 L316 1130" stroke="' + ELEC + '" stroke-width="7" fill="none" stroke-linejoin="round"/>');
  if (o.wet) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.6 + i / 6, 0, 1); g += op(o.wet * (1 - p), dropS(240 + hash(i) * 130, 520 + hash(i + 9) * 260 + p * 120, 0.32, WATERD)); }
  return '<g transform="translate(' + f(x + jx) + ' ' + f(y + jy) + ') scale(' + f(s) + ') translate(-310 -1138)">' + g + '</g>';
}

// شرارة متعرجة من نقطة لنقطة
function bolt(x1, y1, x2, y2, t, k, col, w) {
  if (k <= 0) return ""; var n = 6, d = "M" + f(x1) + " " + f(y1), dx = x2 - x1, dy = y2 - y1, L0 = Math.hypot(dx, dy) || 1, nx = -dy / L0, ny = dx / L0, seed = Math.floor(t * 14);
  for (var i = 1; i < n; i++) { var a = (hash(i + seed * 7) - 0.5) * L0 * 0.28; d += " L" + f(x1 + dx * i / n + nx * a) + " " + f(y1 + dy * i / n + ny * a); }
  d += " L" + f(x2) + " " + f(y2);
  return op(k, '<path d="' + d + '" stroke="' + (col || ELEC) + '" stroke-width="' + ((w || 4) + 5) + '" opacity=".35" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || ELEC) + '" stroke-width="' + (w || 4) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/>');
}
// تيار ماشي على مسار لحد p
function current(P, t, p, n, col) {
  if (p <= 0) return ""; var s = "", m = n || 10;
  for (var i = 0; i < m; i++) { var q = ((t * 0.5 + i / m) % 1) * p, a = along(P, q); s += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="9" fill="' + (col || ELEC) + '" opacity=".35"/><circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="4.5" fill="' + (col || ELEC) + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  var hd = along(P, p); s += bolt(hd[0] - 14, hd[1] - 14, hd[0] + 14, hd[1] + 14, t, 1, col, 3) + bolt(hd[0] + 14, hd[1] - 14, hd[0] - 14, hd[1] + 14, t + 0.3, 1, col, 3);
  return s;
}
function steam(x, y, t, k, n, w) { var s = ""; n = n || 4; for (var i = 0; i < n; i++) { var p = wrap(t * 0.35 + i / n, 0, 1); s += op(k * Math.sin(p * Math.PI) * 0.7, '<path d="M' + f(x + (i - n / 2) * (w || 30)) + ' ' + f(y - p * 120) + ' q12 -20 0 -40 q-12 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>'); } return s; }

// ══ الحمام من الجنب ══ السخان فوق يمين، الدش فوق راس الراجل، والأرض y = 900
var PIPE_P = [[400, 300], [400, 330], [218, 330], [218, 356]];          // من السخان للدش
var BODY_P = [[400, 300], [400, 330], [218, 330], [218, 356], [210, 410], [205, 540], [200, 720], [200, 895], [200, 960]];   // من السخان للأرض عن طريق الجسم
var GND_P = [[560, 258], [600, 258], [600, 960], [600, 1010]];          // سلك الأرضي من السخان لحد الأرض
function bath(t, o) {
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>';
  for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6);
  for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  for (var k = -8; k < 16; k++) s += line(k * 80, BFY, k * 80 - 40, BFY + 200, "#a3b1b4", 1.6);
  // سلك الكهربا والمفتاح
  s += '<path d="M575 250 C610 250 612 290 612 380 L612 420" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(588, 420, 48, 66, "#fbf8ee", 2.4, 6) + R(600, 432 + (o.off ? 22 : 0), 24, 20, o.off ? GREY : RED, 2, 4);
  // سلك الأرضي
  if (o.gnd) s += op(o.gnd, '<path d="' + poly(GND_P) + '" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="' + poly(GND_P) + '" stroke="' + GRN + '" stroke-width="5" fill="none"/>' + G(600, 1010, 1, line(-30, 0, 30, 0, INK, 4) + line(-20, 10, 20, 10, INK, 4) + line(-10, 20, 10, 20, INK, 4)));
  // المواسير
  s += tube([[480, 300], [480, BFY]], 12, "#7fb0d0") + tube(PIPE_P, 12, "#d98a5a");
  // الدش
  s += G(218, 362, 1, shape("M-34 0 L34 0 L22 -16 L-22 -16 Z", STEEL, false, 2.4) + line(-30, 4, 30, 4, INK, 2), 8);
  // السخان: علبة اسطوانية على الحيطة
  s += R(320, 288, 12, 30, GREY, 2) + R(540, 288, 12, 30, GREY, 2);
  s += R(300, 150, 280, 150, "#f6f3ec", 3, 70) + '<rect x="300" y="150" width="280" height="150" rx="70" fill="url(#hatch)"/>' + R(300, 214, 280, 14, "#d8d2c4", 2);
  var on = o.off ? 0 : 1, bl = 0.5 + 0.5 * Math.sin(t * 6);
  s += circle(350, 182, 12, on ? RED : "#7a6e66", false, 2) + (on ? '<circle cx="350" cy="182" r="' + f(22 + 6 * bl) + '" fill="' + RED + '" opacity="' + f(0.15 + 0.2 * bl) + '"/>' : "") + circle(530, 182, 16, "#fbf8ee", false, 2.2) + line(530, 182, 530 + 10 * Math.cos(t), 182 - 10 * Math.abs(Math.sin(t)), INK, 2.4);
  // المية النازلة
  if (o.water !== 0) for (var w = 0; w < 14; w++) { var p = wrap(t * 1.1 + hash(w) , 0, 1), xx = 194 + hash(w + 3) * 48 + p * (hash(w + 5) - 0.5) * 50, yy = 372 + p * (BFY - 372); s += line(xx, yy, xx, yy + 18, WATERD, 3.2); }
  if (o.water !== 0) s += steam(218, 366, t, 0.8, 3, 26);
  // البركة على الأرض
  s += '<ellipse cx="220" cy="' + (BFY + 14) + '" rx="' + f(150 + 6 * Math.sin(t * 2)) + '" ry="20" fill="' + WATERD + '" opacity=".55" stroke="' + INK + '" stroke-width="1.5"/>';
  return s;
}
function bathMan(t, o) { o = o || {}; return manTowel(o.mx == null ? MANX : o.mx, BFY, 0.6, t, o); }

// ══ قطاع السخان من جوه ══ o.glow: المقاومة سخنة، o.scale: جير 0..1، o.crack، o.leak: تسريب الكهربا في المية، o.anode: طول الأنود 0..1، o.rust: صدا التانك
var ROD_P = [[540, 545], [180, 545], [160, 552], [150, 575], [160, 598], [180, 605], [540, 605]];
function heaterSec(t, o) {
  o = o || {}; var s = paper();
  s += R(36, 316, 568, 408, "#f6f3ec", 3, 150) + R(52, 332, 536, 376, "#f3d98a", 2, 136) + '<rect x="52" y="332" width="536" height="376" rx="136" fill="url(#hatch)"/>';
  s += R(72, 352, 496, 336, STEEL, 2.6, 118) + R(80, 360, 480, 320, WATER, 2, 112);
  // تيارات الحمل في المية
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.18 + i / 6, 0, 1), a = p * 6.283; s += op(0.45, circle(320 + Math.cos(a + i) * 180, 520 + Math.sin(a + i) * 110, 5, "#fff", false, 1)); }
  if (o.rust) for (var r = 0; r < 9; r++) s += op(o.rust * clamp(o.rust * 9 - r), E(110 + hash(r) * 420, r % 2 ? 366 + hash(r + 1) * 6 : 674 - hash(r + 1) * 6, 18 + hash(r + 2) * 22, 7, RUST, 1));
  // مواسير الدخول والخروج
  s += tube([[200, 708], [200, 820]], 18, "#7fb0d0") + tube([[440, 708], [440, 820]], 18, "#d98a5a");
  s += T("مية ساقعة", 200, 860, 22, BLUE, 800) + T("مية سخنة", 440, 860, 22, ORANGE, 800);
  // الأنود (عمود الماغنسيوم) نازل من فوق
  var an = o.anode == null ? 1 : o.anode;
  s += R(300, 340, 20, 18, GREY, 2, 3) + (an > 0.02 ? R(302, 356, 16, 170 * an, "#c9ccd0", 2, 6) : "") + (o.anodeHi ? op(o.anodeHi * (0.5 + 0.5 * Math.sin(t * 5)), R(296, 350, 28, 170 * an + 12, "none", 4, 10, ' stroke="' + ORANGE + '"')) : "");
  if (o.flakes) for (var q = 0; q < 6; q++) { var pp = wrap(t * 0.3 + q / 6, 0, 1); s += op(o.flakes * (1 - pp), R(296 + hash(q) * 28, 380 + pp * 280, 8, 5, RUST, 1, 1)); }
  // المقاومة (U) والفلانشة
  var g = clamp(o.glow || 0), col = g > 0 ? "rgb(" + Math.round(lerp(150, 226, g)) + "," + Math.round(lerp(150, 80, g)) + "," + Math.round(lerp(155, 50, g)) + ")" : "#96969b";
  if (g > 0) s += '<path d="' + smooth(ROD_P) + '" stroke="' + ORANGE + '" stroke-width="' + f(34 + 6 * Math.sin(t * 5)) + '" opacity="' + f(0.22 * g) + '" fill="none" stroke-linecap="round"/>';
  s += tube(ROD_P, 18, col);
  if (o.scale) for (var c = 0; c < 26; c++) { var pa = along(ROD_P, c / 25), sz = (3 + hash(c) * 5) * o.scale; s += circle(pa[0] + (hash(c + 2) - 0.5) * 8, pa[1] + (hash(c + 4) - 0.5) * 14, sz, "#f1ece0", false, 1); }
  s += R(540, 520, 30, 110, GREY, 2.6, 4) + R(570, 540, 34, 70, "#3b3f46", 2.4, 6) + line(604, 556, 630, 556, RED, 4) + line(604, 594, 630, 594, INK, 4);
  // الشرخ والتسريب
  var CX = 300, CY = 545;
  if (o.crack) s += op(o.crack, '<path d="M' + (CX - 14) + ' ' + (CY - 9) + ' l8 7 l-4 5 l10 6 l-3 4 l9 5" stroke="' + INK + '" stroke-width="3.2" fill="none" stroke-linejoin="round"/>') + op(o.crack * 0.8, E(CX + 20, CY - 2, 12, 6, RUST, 1));
  if (o.leak) {
    for (var b = 0; b < 7; b++) { var ang = b / 7 * 6.283 + Math.sin(t * 3 + b) * 0.3, len = 60 + 180 * o.leak * (0.6 + 0.4 * hash(b)); s += bolt(CX, CY, CX + Math.cos(ang) * len * 1.3, CY + Math.sin(ang) * len * 0.7, t + b, clamp(o.leak * 1.5), ELEC, 3); }
    for (var e = 0; e < 26; e++) { var ex = 100 + hash(e) * 440, ey = 380 + hash(e + 50) * 290, dd = Math.hypot(ex - CX, (ey - CY) * 1.6) / 400; s += op(clamp((o.leak - dd) * 3) * (0.5 + 0.5 * Math.sin(t * 9 + e)), circle(ex, ey, 6, ELEC, false, 1.2)); }
  }
  return s;
}
// قطاع المقاومة من جوه (مرسوم حوالين 0,0)
function rodSection(t, o) {
  o = o || {}; var s = '<rect x="-200" y="-200" width="400" height="400" fill="' + WATER + '"/>';
  s += circle(0, 0, 96, STEEL, true, 3) + circle(0, 0, 80, "#fbf8ee", false, 2);
  for (var i = 0; i < 40; i++) { var a = hash(i) * 6.283, r = 30 + hash(i + 40) * 44; s += circle(Math.cos(a) * r, Math.sin(a) * r, 2.2, "#cfc6b0", false, 0); }
  var g = 0.6 + 0.4 * Math.sin(t * 5); s += '<circle r="40" fill="' + ORANGE + '" opacity="' + f(0.25 * g) + '"/>';
  for (var j = 0; j < 8; j++) { var aa = j / 8 * 6.283 + t * 0.3; s += circle(Math.cos(aa) * 18, Math.sin(aa) * 18, 7, "#d9683a", false, 1.6); }
  if (o.crack) s += op(o.crack, '<path d="M60 -70 L76 -54 L68 -44 L86 -30 L80 -18 L96 -8" stroke="' + INK + '" stroke-width="5" fill="none"/>');
  if (o.water) for (var w = 0; w < 6; w++) { var p = wrap(t * 0.5 + w / 6, 0, 1); s += op(o.water, circle(lerp(110, 50, p), lerp(-60, -20, p) + w * 4, 6, WATERD, false, 1.2)); }
  return s;
}

// كوباية مية وجهاز اختبار: لمبة بتنور لو المية بتوصّل
function tester(x, y, t, ions, k, name) {
  var s = shape("M-80 -110 L80 -110 L66 110 L-66 110 Z", "#eef6f8", false, 3) + shape("M-76 -60 L76 -60 L66 106 L-66 106 Z", WATER, false, 1.6);
  if (ions) for (var i = 0; i < 10; i++) { var a = t * 0.8 + i, px = Math.sin(a * 1.3 + i) * 52, py = 20 + Math.cos(a + i * 2) * 60, pl = i % 2; s += circle(px, py, 13, pl ? "#f2c3a0" : "#a9d3a0", false, 1.6) + T(pl ? "+" : "−", px, py + 7, 20, INK, 900); }
  s += R(-40, -170, 10, 230, GREY, 2) + R(30, -170, 10, 230, GREY, 2);
  s += '<path d="M-35 -170 L-35 -230 L-20 -230 M35 -170 L35 -230 L20 -230" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += lamp(0, -236, t, ions && k > 0.5, 1.2);
  s += T(name, 0, 170, 28, INK, 900);
  return G(x, y, 1, s);
}
// إيد مفتوحة (الكف) وشه لفوق
function palm(x, y, s, t, wet) {
  var g = shape("M-70 120 L-80 -10 C-84 -40 -56 -44 -52 -14 L-48 -80 C-46 -110 -16 -110 -16 -80 L-14 -110 C-12 -140 18 -140 18 -110 L20 -84 C22 -110 52 -108 50 -80 L48 -10 C64 -40 96 -30 84 0 L52 70 C40 104 20 120 -10 124 Z", "#e3b58e", false, 3);
  g += '<path d="M-40 40 q30 20 70 -6 M-30 70 q24 14 56 -4" stroke="#b98a68" stroke-width="2.4" fill="none"/>';
  if (wet) for (var i = 0; i < 7; i++) { var p = wrap(t * 0.4 + i / 7, 0, 1); g += op(wet * (1 - p * 0.6), dropS(-50 + hash(i) * 110, -60 + hash(i + 7) * 140 + p * 40, 0.35, WATERD)); }
  return G(x, y, s, g);
}
// جهاز قياس (أوميتر) بشاشة
function meter(x, y, txt, col, t) {
  return G(x, y, 1, R(-110, -150, 220, 300, "#f2c14e", 3, 22) + R(-90, -128, 180, 90, "#cfe0c8", 2.4, 8) + T(txt, 0, -68, 34, col || INK, 900) + T("Ω", 70, -48, 18, INK, 800) + circle(0, 50, 54, "#3b3f46", false, 2.6) + line(0, 50, 30 * Math.cos(-1.2 + Math.sin(t) * 0.1), 50 + 30 * Math.sin(-1.2), "#fff", 5) + circle(-50, 124, 10, RED, false, 2) + circle(50, 124, 10, INK, false, 2));
}
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
// حنفية من الجنب
function tap(x, y, s) { return G(x, y, s, R(-140, -30, 120, 60, STEEL, 2.6, 10) + '<path d="M-20 -24 L60 -24 C90 -24 100 0 100 30 L100 60 L70 60 L70 34 C70 16 62 14 50 14 L-20 14 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2.6"/>' + R(-100, -80, 30, 50, GREY, 2.4, 4) + R(-130, -96, 90, 20, "#d9483e", 2.4, 8)); }
// إيد ماسكة (قبضة) من الجنب
function fist(x, y, s, rot) { return G(x, y, s, shape("M-50 -40 C-20 -56 30 -54 46 -36 C60 -20 58 20 44 34 C20 52 -30 50 -50 36 Z", "#e3b58e", false, 3) + '<path d="M-10 -40 q8 30 0 74 M14 -42 q8 30 0 76 M34 -34 q6 24 0 60" stroke="#b98a68" stroke-width="2.4" fill="none"/>' + R(-130, -32, 84, 64, "#e3b58e", 3, 20), rot || 0); }
// قلب تشريحي بسيط
function heartA(x, y, s, t, mode) {
  var beat = mode === 2 ? 1 : (mode === 1 ? 1 + 0.04 * Math.sin(t * 40) : 1 + 0.08 * Math.max(0, Math.sin(t * 7))), g = "";
  g += shape("M0 120 C-90 60 -130 -10 -100 -70 C-74 -116 -20 -110 0 -66 C20 -110 74 -116 100 -70 C130 -10 90 60 0 120 Z", mode === 2 ? "#a98a86" : "#d9605a", true, 3);
  g += '<path d="M-30 -86 C-34 -130 -10 -150 10 -150 M24 -92 C28 -126 50 -138 70 -130" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-30 -86 C-34 -130 -10 -150 10 -150 M24 -92 C28 -126 50 -138 70 -130" stroke="#6f8fc4" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-20 -40 Q0 20 30 60" stroke="#a8403a" stroke-width="3" fill="none"/>';
  return G(x, y, s * beat, g);
}
// شريط رسم القلب: mode 0 طبيعي، 1 رعشة، 2 خط مستقيم
function ecgBox(x, y, w, t, mode) {
  var s = card(x - w / 2, y - 70, w, 140, "#1f2a33"), d = "";
  for (var i = 0; i <= 140; i++) { var xx = x - w / 2 + 14 + (w - 28) * i / 140, tt = t - (140 - i) * 0.02, v = 0;
    if (mode === 0) { var ph = ((tt % 0.9) + 0.9) % 0.9 / 0.9; v = ph < 0.06 ? -44 * Math.sin(ph / 0.06 * Math.PI) : (ph < 0.1 ? 16 * Math.sin((ph - 0.06) / 0.04 * Math.PI) : 0); }
    else if (mode === 1) v = Math.sin(tt * 37) * 16 + Math.sin(tt * 23 + 1) * 12;
    d += (i ? "L" : "M") + f(xx) + " " + f(y + v); }
  return s + '<path d="' + d + '" stroke="' + (mode === 2 ? "#e06a5a" : "#7ee08a") + '" stroke-width="3" fill="none"/>';
}
// لوحة الكهربا وفيها قاطع التسريب. trip = 0..1 الدراع نازل
function panelBox(x, y, t, trip) {
  var s = R(-220, -260, 440, 520, "#e8e4da", 3, 14) + '<rect x="-220" y="-260" width="440" height="520" rx="14" fill="url(#hatch)"/>' + R(-190, -120, 380, 200, "#d6d0c2", 2.4, 6);
  for (var i = 0; i < 3; i++) s += R(-170 + i * 70, -100, 56, 160, "#fbf8ee", 2.4, 6) + R(-154 + i * 70, -60, 24, 40, "#3b3f46", 2, 4);
  s += R(50, -110, 130, 180, "#fbf8ee", 3, 8) + R(70, -96, 90, 26, "#dbe7fb", 1.6, 4) + T("RCD", 115, -77, 18, BLUE, 900);
  var ly = lerp(-50, 10, ease(trip)); s += R(98, -60, 34, 90, "#cfc9bc", 2, 6) + R(94, ly - 16, 42, 34, trip > 0.5 ? GREY : OLIVE, 2.4, 6);
  s += circle(150, 50, 10, "#f2c14e", false, 2) + T("T", 150, 56, 14, INK, 900);
  s += '<path d="M115 260 L115 400" stroke="' + INK + '" stroke-width="6"/>';
  return G(x, y, 1, s);
}
// السكينة (المفتاح العمومي)
function knife(x, y, s, off) { var a = lerp(-20, 160, ease(off)); return G(x, y, s, R(-90, -130, 180, 260, "#e8e4da", 3, 10) + R(-30, -90, 60, 18, GREY, 2) + R(-30, 70, 60, 18, GREY, 2) + '<g transform="rotate(' + f(a) + ' 0 80)">' + R(-12, -100, 24, 180, "#c9ccd0", 2.4, 6) + R(-40, -128, 80, 30, RED, 2.6, 10) + '</g>'); }
// موبايل بيرن
function phoneR(x, y, s, t, k, txt) { return pbub(x, y, k, G(0, 0, s, R(-70, -130, 140, 260, "#2b2d33", 3, 18) + R(-58, -108, 116, 200, "#f8f2e4", 2, 8) + circle(0, -50, 30, OLIVE, false, 2.4) + T("📞", 0, -40, 26, "#fff", 900).replace("📞", "☎") + T(txt, 0, 30, 24, INK, 900), Math.sin(t * 20) * 4)); }
// سخان غاز من قدام (لهب أزرق)
function gasHeater(x, y, s, t) {
  var g = R(-80, -150, 160, 260, "#f6f3ec", 3, 12) + '<rect x="-80" y="-150" width="160" height="260" rx="12" fill="url(#hatch)"/>' + R(-50, 0, 100, 60, "#2b2d33", 2.4, 6);
  for (var i = 0; i < 5; i++) { var h = 30 + 8 * Math.sin(t * 9 + i * 1.7); g += shape("M" + f(-36 + i * 18) + " 54 q-8 -" + f(h * 0.6) + " 0 -" + f(h) + " q8 " + f(h * 0.4) + " 0 " + f(h), "#5aa0e8", false, 1.2); }
  g += R(-30, -220, 60, 74, GREY, 2.4, 4) + circle(50, -110, 12, "#fbf8ee", false, 2) + line(-40, 110, -40, 170, INK, 6) + line(40, 110, 40, 170, INK, 6);
  return G(x, y, s, g);
}
// جزيء CO أو O2
function mol(x, y, s, kind, rot) { return G(x, y, s, kind === "CO" ? circle(-14, 0, 18, "#3b3f46", false, 2.2) + circle(16, 0, 16, "#d9483e", false, 2.2) + T("C", -14, 7, 18, "#fff", 900) + T("O", 16, 6, 16, "#fff", 900) : circle(-15, 0, 16, "#d9483e", false, 2.2) + circle(15, 0, 16, "#d9483e", false, 2.2) + T("O", -15, 6, 16, "#fff", 900) + T("O", 15, 6, 16, "#fff", 900), rot || 0); }
// كرة دم حمرا
function rbc(x, y, s, t) { return G(x, y, s, E(0, 0, 200, 130, "#d9483e", 3) + E(0, 0, 110, 66, "#b8352d", 2) + '<ellipse cx="-60" cy="-60" rx="60" ry="18" fill="#fff" opacity=".2"/>', Math.sin(t * 0.8) * 4); }

// ════════════════ المشاهد ════════════════
// 0: الراجل داخل الحمام والسخان شعال
shot(0, camMove([320, 560, 1.0], [360, 470, 1.15]), function (u, d, t) {
  var s = bath(t, { water: 0 }), k = ease(u / 1.6);
  s += bathMan(t, { mx: lerp(-160, MANX, k) });
  s += tag("شعال", 350, 96, (u - 0.6) / 0.4, RED, 26) + line(350, 122, 350, 164, RED, 3);
  s += tag("أوعى!", 470, 470, (u - 1.6) / 0.4, ORANGE, 40);
  return s;
});
// 1: السخان بعيد… الكهربا هتوصلك إزاي؟
shot(1, camMove([360, 500, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var s = bath(t) + bathMan(t, { wet: 1 }), k = ease((u - 0.3) / 0.8);
  s += op(k, '<path d="M330 300 Q290 360 250 430" stroke="' + INK + '" stroke-width="4" stroke-dasharray="12 10" stroke-dashoffset="' + f(-t * 30) + '" fill="none"/>');
  s += tag("بعيد؟", 390, 420, (u - 0.6) / 0.4, BLUE, 26) + qMark(470, 640, (u - 1.6) / 0.4, t);
  return s;
});
// 2: جوه السخان: المقاومة بتسخن المية ٢٢٠ فولت
shot(2, camMove([320, 520, 1.25], [320, 540, 1.0]), function (u, d, t) {
  var g = ease((u - 0.8) / 1.0), s = heaterSec(t, { glow: g });
  s += label(360, 545, 440, 230, "المقاومة", OLIVE, ease((u - 0.7) / 0.6), 26);
  s += arrows(t, 200, 520, 200, 400, 4, ORANGE, 260) ;
  s += numBox("220 V", 320, 960, (u - 2.4) / 0.4, 28) + bolt(250, 930, 200, 980, t, ease((u - 2.6) / 0.2)) ;
  return s;
});
// 3: غلاف معدن وجواه بودرة عازلة: دايرة تكبير على قطاع المقاومة
shot(3, camMove([320, 540, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = heaterSec(t, { glow: 0.8 }) + ring(380, 545, 34, t, ease((u - 0.2) / 0.5));
  s += inset(320, 300, 170, rodSection(t), (u - 0.6) / 0.4);
  var k1 = ease((u - 1.3) / 0.5), k2 = ease((u - 2.6) / 0.5);
  s += label(390, 230, 540, 120, "غلاف معدن", BLUE, k1, 24) + label(300, 320, 120, 120, "بودرة عازلة", OLIVE, k2, 24) + label(320, 300, 360, 520, "سلك التسخين", ORANGE, ease((u - 3.4) / 0.5), 22);
  return s;
});
// 4: مع السنين: جير بيتراكم، والغلاف بيصدّي ويشرخ
shot(4, camMove([320, 560, 1.0], [300, 560, 1.25]), function (u, d, t) {
  var sc = ease((u - 0.4) / 1.6), cr = ease((u - 2.6) / 0.5), s = heaterSec(t, { glow: 0.5, scale: sc, crack: cr });
  s += cal(150, 220, ar(2020 + Math.floor(sc * 6)), (u - 0.1) / 0.4, 0.8);
  s += label(240, 540, 160, 420, "جير", GREY, ease((u - 1.2) / 0.5), 26) + label(312, 552, 420, 430, "شرخ", RED, ease((u - 2.8) / 0.5), 26);
  return s;
});
// 5: المية بتدخل جوه، والكهربا بتتسرب في السخان كله
shot(5, camMove([300, 540, 1.3], [320, 530, 1.0]), function (u, d, t) {
  var s = heaterSec(t, { glow: 0.5, scale: 1, crack: 1, leak: ease((u - 1.6) / 2.2) });
  s += inset(150, 240, 110, G(0, 0, 0.9, rodSection(t, { crack: 1, water: ease((u - 0.2) / 0.6) })), (u - 0.1) / 0.4);
  s += tag("تسريب!", 470, 230, (u - 2.2) / 0.4, RED, 30);
  return s;
});
// 6: المية مش نقية، فيها أملاح بتوصّل
shot(6, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 0.4);
  s += tester(170, 600, t, false, 1, "مية نقية") + crossMark(170, 380, 0.4, (u - 0.8) / 0.3);
  s += op(ease((u - 1.0) / 0.4), tester(470, 600, t, true, k, "مية البيت"));
  s += label(470, 640, 470, 860, "أملاح", OLIVE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 7: الكهربا ماشية مع المية في المواسير لحد الدش… لحد راسك
shot(7, camMove([380, 380, 1.4], [240, 500, 1.15]), function (u, d, t) {
  var p = ease((u - 0.3) / 3.2), s = bath(t) + bathMan(t, { wet: 1, shake: clamp((p - 0.62) * 4) * 0.4 });
  s += current(BODY_P.slice(0, 6), t, p, 12);
  s += tag("لحد راسك", 400, 450, (u - 3.0) / 0.4, RED, 26);
  return s;
});
// 8: حافي على أرضية مبلولة: جسمك بقى الطريق للأرض
shot(8, camMove([240, 560, 1.15], [220, 760, 1.5]), function (u, d, t) {
  var p = ease((u - 0.2) / 2.4), s = bath(t) + bathMan(t, { wet: 1, xray: clamp(p * 2), shake: 0.6 });
  s += current(BODY_P, t, 0.55 + 0.45 * p, 14);
  for (var i = 0; i < 5; i++) s += bolt(200, 900, 200 + (i - 2) * 60, 940 + hash(i) * 20, t + i, ease((u - 2.2) / 0.4), ELEC, 3);
  s += label(230, 905, 380, 990, "أرضية مبلولة", BLUE, ease((u - 0.8) / 0.5), 22) + tag("طريق للأرض", 380, 640, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 9: الجلد وهو ناشف: مية ألف أوم
shot(9, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var v = counter(u, 0.6, 2.6, 0, 100000), s = paper() + palm(190, 640, 1.3, t, 0) + meter(470, 470, fmt(v), INK, t);
  s += '<path d="M420 590 C380 700 260 720 230 640" stroke="' + RED + '" stroke-width="4" fill="none"/><path d="M520 590 C500 760 200 800 160 690" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += tag("ناشف", 190, 360, (u - 0.2) / 0.4, OLIVE, 30) + check(190, 880, (u - 2.8) / 0.4);
  return s;
});
// 10: وهو مبلول: حوالي ألف أوم بس
shot(10, camMove([320, 520, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var v = counter(u, 0.5, 2.2, 100000, 1000), s = paper() + palm(190, 640, 1.3, t, 1) + meter(470, 470, fmt(v), u > 2.2 ? RED : INK, t);
  s += '<path d="M420 590 C380 700 260 720 230 640" stroke="' + RED + '" stroke-width="4" fill="none"/><path d="M520 590 C500 760 200 800 160 690" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  s += tag("مبلول", 190, 360, (u - 0.1) / 0.4, BLUE, 30) + arrow(470, 700, 470, 820, RED, 6, ease((u - 0.6) / 1.4));
  return s;
});
// 11: التيار ممكن يبقى أكبر بمية مرة: ماسورة ضيقة وماسورة واسعة
shot(11, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += R(60, 360, 520, 40, "#fbf8ee", 2.6, 20) + flow([[70, 380], [570, 380]], t, 3, ELEC, 0.3, 6) + T("ناشف", 320, 330, 26, OLIVE, 900);
  var k = ease((u - 0.8) / 0.6), H = 200 * k;
  s += op(k, R(60, 600 - H / 2, 520, H, "#fbf8ee", 2.6, 24));
  if (k > 0.2) for (var i = 0; i < 40; i++) { var px = 70 + wrap(t * 160 + hash(i) * 500, 0, 500), py = 600 + (hash(i + 3) - 0.5) * (H - 30); s += circle(px, py, 6, ELEC, false, 1.2); }
  s += T("مبلول", 320, 470, 26, BLUE, 900) + numBox("×100", 320, 860, (u - 2.0) / 0.4, 34);
  return s;
});
// 12: عشرة ميلي أمبير: العضلات تتشنج ومتعرفش تسيب
shot(12, camMove([320, 560, 1.0], [340, 540, 1.15]), function (u, d, t) {
  var k = ease((u - 0.8) / 0.4), s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + TILE + '"/>' + tap(380, 520, 1.6) + fist(250 + Math.sin(t * 50) * 4 * k, 530 + Math.cos(t * 43) * 3 * k, 1.4);
  for (var i = 0; i < 4; i++) s += bolt(310, 470 + i * 20, 200 + i * 10, 380 + i * 50, t + i, k, ELEC, 3);
  s += numBox("10 mA", 320, 820, (u - 0.3) / 0.4, 30) + tag("مش قادر يسيب", 320, 300, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 13: خمسين لمية ميلي أمبير في القلب: يرتعش ويقف
shot(13, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var mode = u < 1.4 ? 0 : (u < d - 1.0 ? 1 : 2), s = paper() + heartA(320, 430, 1.4, t, mode);
  if (mode === 1) for (var i = 0; i < 3; i++) s += bolt(140 + i * 160, 260, 260 + i * 40, 400, t + i, 1, ELEC, 3);
  s += ecgBox(320, 760, 480, t, mode) + numBox("50–100 mA", 320, 920, (u - 0.6) / 0.4, 28);
  return s;
});
// 14: سلك الأرضي بيسحب الكهربا المتسربة للأرض بعيد عنك
shot(14, camMove([400, 520, 1.0], [440, 600, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8), s = bath(t, { gnd: k }) + bathMan(t, { wet: 1 });
  s += current(GND_P, t, ease((u - 1.2) / 1.6), 10);
  s += label(600, 650, 470, 760, "الأرضي", GRN, ease((u - 0.6) / 0.5), 28) + check(90, 560, (u - 3.0) / 0.4);
  return s;
});
// 15: بيوت كتير الأرضي فيها مش متركب أو متركب غلط
shot(15, camMove([440, 600, 1.1], [400, 560, 1.0]), function (u, d, t) {
  var s = bath(t) + bathMan(t, { wet: 1 });
  s += op(1, '<path d="M560 258 L600 258 L600 560" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M560 258 L600 258 L600 560" stroke="' + GRN + '" stroke-width="5" fill="none"/>') + G(600, 560, 1, line(0, 0, 20 + 6 * Math.sin(t * 3), 30, GRN, 5));
  s += crossMark(600, 760, 0.7, (u - 0.6) / 0.3) + tag("مش متركب", 450, 680, (u - 1.2) / 0.4, RED, 24) + tag("أو غلط", 470, 860, (u - 2.0) / 0.4, ORANGE, 24);
  return s;
});
// 16: اقفل السخان قبل ما تدخل، والمية هتفضل سخنة ساعات
shot(16, camMove([560, 400, 1.6], [400, 500, 1.0]), function (u, d, t) {
  var off = u > 1.0, s = bath(t, { off: off, water: 0 });
  var hp = ease((u - 0.2) / 0.6) - ease((u - 1.3) / 0.5); if (hp > 0.01) s += G(lerp(700, 640, hp), 456, 0.8, shape("M0 0 L-60 -8 C-76 -10 -76 8 -60 8 L-14 12 Z", "#e3b58e", false, 2.4) + R(0, -20, 80, 44, "#e3b58e", 2.4, 14));
  s += op(ease((u - 1.6) / 0.4), gauge(130, 420, 0.82 + 0.02 * Math.sin(t * 2), RED, "حرارة المية")) + steam(440, 150, t, 0.8, 3, 40);
  s += tag("ساعات", 440, 80, (u - 2.6) / 0.4, ORANGE, 30);
  return s;
});
// 17: قاطع التسريب بيفصل على ٣٠ ميلي أمبير في جزء من الثانية
shot(17, camMove([320, 520, 1.0], [360, 480, 1.12]), function (u, d, t) {
  var trip = ease((u - 2.6) / 0.15), s = paper() + panelBox(320, 470, t, trip);
  if (trip < 0.5) s += current([[435, 1100], [435, 730], [435, 560]], t, ease((u - 0.8) / 1.6), 8);
  s += label(435, 420, 560, 240, "قاطع التسريب", OLIVE, ease((u - 0.4) / 0.5), 24) + numBox("30 mA", 200, 860, (u - 1.6) / 0.4, 28);
  if (u > 2.6) s += tag("جزء من الثانية", 400, 960, (u - 2.75) / 0.4, ORANGE, 26) + sparkle(435, 460, t, ease((u - 2.7) / 0.3), 5, 70);
  return s;
});
// 18: تنميل أو لسعة: اقفل السكينة واطلب كهربائي
shot(18, camMove([320, 540, 1.0], [320, 520, 1.03]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + TILE + '"/>', k1 = ease(u / 0.3), back = ease((u - 1.0) / 0.3);
  s += tap(260, 320, 1.1) + G(lerp(200, 140, back), lerp(400, 430, back), 0.9, shape("M0 0 L-60 -8 C-76 -10 -76 8 -60 8 L-14 12 Z", "#e3b58e", false, 2.4) + R(0, -20, 100, 44, "#e3b58e", 2.4, 14), 180);
  for (var i = 0; i < 3; i++) s += bolt(190, 380 + i * 14, 140, 340 + i * 30, t + i, k1 * (1 - back * 0.7), ELEC, 3);
  s += tag("تنميل!", 470, 250, (u - 0.4) / 0.4, RED, 26);
  s += op(ease((u - 1.6) / 0.4), knife(180, 750, 0.9, ease((u - 2.2) / 0.4)));
  s += phoneR(460, 740, 0.9, t, (u - 3.2) / 0.4, "كهربائي");
  return s;
});
// 19: سخان الغاز: أوعى يكون جوه الحمام
shot(19, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>'; for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6); for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  s += gasHeater(420, 420, 1.2, t) + G(160, 330, 1, R(-70, -90, 140, 180, "#cfe3f0", 3, 6) + line(0, -90, 0, 90, INK, 3) + line(-70, 0, 70, 0, INK, 3));
  s += label(420, 400, 470, 150, "سخان غاز", BLUE, ease((u - 0.3) / 0.5), 24) + crossMark(420, 420, 0.9, (u - 1.6) / 0.3) + tag("جوه الحمام", 320, 840, (u - 1.9) / 0.4, RED, 28);
  return s;
});
// 20: التهوية وحشة: أول أكسيد الكربون من غير لون ولا ريحة
shot(20, camMove([320, 540, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1500" fill="' + TILE + '"/>'; for (var i = -10; i < 20; i++) s += line(i * 64, -600, i * 64, BFY, TILEL, 1.6); for (var j = -10; j < 15; j++) s += line(-600, j * 64, 1240, j * 64, TILEL, 1.6);
  s += '<rect x="-600" y="' + BFY + '" width="1840" height="800" fill="' + FLOORC + '"/>' + line(-600, BFY, 1240, BFY, INK, 3);
  s += gasHeater(470, 420, 1.0, t) + G(140, 330, 1, R(-70, -90, 140, 180, "#cfe3f0", 3, 6) + line(0, -90, 0, 90, INK, 3) + line(-70, 0, 70, 0, INK, 3)) + crossMark(140, 330, 0.5, (u - 0.4) / 0.3);
  var fill = ease((u - 0.8) / 3.0);
  for (var m = 0; m < 22; m++) { var r = hash(m) * fill, a = hash(m + 5) * 6.283 + t * 0.2; s += op(clamp(fill * 3 - hash(m)), mol(470 + Math.cos(a) * 320 * r, 240 + Math.sin(a) * 300 * r + Math.sin(t + m) * 10, 0.7, "CO", t * 20 + m * 30)); }
  s += bathMan(t, { mx: 190, water: 0 }) ;
  s += tag("من غير لون ولا ريحة", 320, 980, (u - 2.4) / 0.4, ORANGE, 24);
  return s;
});
// 21: CO بيمسك في الدم أقوى من الأكسجين بمتين مرة
shot(21, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f3e2dc"/>' + rbc(320, 520, 1.3, t);
  var spots = [[200, 450], [440, 450], [200, 600], [440, 600]];
  spots.forEach(function (q, i) {
    var co = ease((u - 0.8 - i * 0.35) / 0.5); s += circle(q[0], q[1], 14, "#f2c14e", false, 2);
    var bx = lerp(q[0] < 320 ? -40 : 680, q[0], co), by = lerp(q[1] + (i < 2 ? -260 : 260), q[1], co);
    s += mol(bx, by, 0.9, "CO", 0);
    var op2 = wrap(t * 0.4 + i / 4, 0, 1), ox = q[0] + (q[0] < 320 ? -1 : 1) * (40 + 120 * Math.abs(Math.sin(op2 * Math.PI))), oy = q[1] + (i < 2 ? -1 : 1) * 80;
    s += op(clamp((u - 1.2) / 0.4), mol(ox, oy, 0.8, "O2", op2 * 90));
  });
  s += label(220, 340, 130, 220, "CO", INK, ease((u - 0.6) / 0.5), 26) + numBox("×200", 320, 880, (u - 2.4) / 0.4, 34);
  return s;
});
// 22: الأنود الضحية: عمود ماغنسيوم جوه السخان
shot(22, camMove([320, 540, 1.0], [310, 470, 1.25]), function (u, d, t) {
  var s = heaterSec(t, { anodeHi: ease((u - 1.4) / 0.4) });
  s += label(318, 440, 470, 230, "ماغنسيوم", BLUE, ease((u - 1.0) / 0.5), 24) + tag("الأنود الضحية", 230, 230, (u - 2.4) / 0.4, ORANGE, 26) + sparkle(310, 440, t, ease((u - 2.4) / 0.4), 5, 90);
  return s;
});
// 23: بيصدّي هو بدل السخان… ولو خلص، الدور على السخان
shot(23, camMove([310, 470, 1.25], [320, 540, 1.0]), function (u, d, t) {
  var an = 1 - ease((u - 0.2) / 2.4), s = heaterSec(t, { anode: an, flakes: 1 - ease((u - 2.6) / 0.4), rust: ease((u - 3.0) / 1.4) });
  s += tag("بيضحّي بنفسه", 460, 230, (u - 0.6) / 0.4, OLIVE, 24) + tag("الدور على السخان", 320, 960, (u - 3.4) / 0.4, RED, 26) + tag("غيّره", 160, 230, (u - 4.0) / 0.4, ORANGE, 28);
  return s;
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap0 = 2.3, pr = u > tap0, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap0 - 0.8)) / 0.7) - ease((u - (tap0 + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap0 - 0.1 && u < tap0 + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap0) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.5) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.6) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
