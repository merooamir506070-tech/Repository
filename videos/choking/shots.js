// إنقاذ طفلة من الشرقة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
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
    g += lg2(8, SKINS) + lg2(-6, SKINB);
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
  else bd += line(-36, -276, -24, -276, INK, 2.2);
  if (o.cry) { var p = wrap(t * 1.3, 0, 1); bd += op(1 - p, dropS(-26, -290 + p * 40, 0.22, "#bfe0ef")); }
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


// ════════════════ إضافات فيديو الشرقة ════════════════
var GDRESS = "#e27b9b", GHAIR = "#4a2c1c", GRAPE = "#7d4a8c", GRAPEL = "#a77bb5", BLUEF = "#7fa6d6", FOODC = "#e8a08a", AIRC = "#cfe6f2", TONGUE = "#e07f86", MOUTH = "#8a3d3d", KITW = "#e6e2cf", TILE = "#d6e3e0";

function grape(x, y, r, rot) { return G(x, y, 1, circle(0, 0, r, GRAPE, false, 2.4) + E(-r * 0.35, -r * 0.35, r * 0.28, r * 0.18, GRAPEL, 0, ' transform="rotate(-35 ' + f(-r * 0.35) + ' ' + f(-r * 0.35) + ')"') + line(0, -r, r * 0.2, -r * 1.35, "#5a7a3a", 3), rot || 0); }

// ══ البنت (من الجنب، وشها للشمال؛ flip = وشها لليمين) ══
// o.choke: ماسكة زورها، o.blue: زرقة الوش 0..1، o.cough: بتكح، o.smile، o.closed: مغمضة، o.lean: ميلان لقدام (درجات)، o.hand: مكان الإيد اللي قدام، o.laugh
function girl(x, y, s, t, o) {
  o = o || {}; var g = "", sh = (o.shake || 0) * Math.sin(t * 38) * 2.2, br = Math.sin(t * 2.4) * 1.2;
  var lg = function (a, col) { return '<path d="M0 -110 L' + f(a) + ' -16" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M0 -110 L' + f(a) + ' -16" stroke="' + col + '" stroke-width="15" stroke-linecap="round"/>' + E(a - 8, -8, 20, 9, "#c8433f", 2); };
  g += lg(8, SKINS) + lg(-6, SKINB);
  var bd = "", throat = [-14, -258];
  var bh = o.choke ? [-12, -262] : (o.backHand || [10, -158]);
  bd += '<path d="M4 -232 Q16 -200 ' + f(bh[0]) + ' ' + f(bh[1]) + '" stroke="' + INK + '" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M4 -232 Q16 -200 ' + f(bh[0]) + ' ' + f(bh[1]) + '" stroke="' + SKINS + '" stroke-width="13" stroke-linecap="round" fill="none"/>' + circle(bh[0], bh[1], 9, SKINS, false, 1.8);
  bd += shape("M-26 -236 Q0 -254 26 -236 L46 -104 Q0 -92 -46 -104 Z", GDRESS, true, 2.4) + '<path d="M-14 -244 q14 12 28 0" stroke="#fff" stroke-width="4" fill="none"/>';
  bd += R(-8, -262, 16, 16, SKINB, 2) + circle(0, -300, 46, SKINB, false, 2.4);
  var bl = clamp(o.blue || 0); if (bl > 0) bd += circle(0, -300, 45, BLUEF, false, 0).replace('<circle', '<circle opacity="' + f(0.55 * bl) + '"');
  // الشعر وديل الحصان والفيونكة
  bd += '<path d="M-46 -306 C-50 -362 40 -372 48 -312 C50 -296 44 -282 38 -278 C34 -300 24 -320 2 -326 C-18 -328 -34 -318 -46 -306 Z" fill="' + GHAIR + '" stroke="' + INK + '" stroke-width="1.8"/>';
  var sw = Math.sin(t * 3) * 4;
  bd += '<path d="M40 -326 C70 -330 82 ' + f(-300 + sw) + ' 72 ' + f(-262 + sw) + ' C62 -280 56 -300 40 -306 Z" fill="' + GHAIR + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(44, -324, 9, ORANGE, false, 1.8) + circle(34, -330, 6, ORANGE, false, 1.6) + circle(54, -330, 6, ORANGE, false, 1.6);
  bd += circle(14, -300, 9, SKINB, false, 1.6) + '<path d="M-45 -296 q-10 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  // الوش
  if (o.closed || o.cough || o.laugh) bd += '<path d="M-32 -306 q-7 5 -14 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
  else if (o.choke) bd += circle(-26, -306, 7.5, "#fff", false, 1.8) + circle(-29, -306, 3.4, INK, false, 0);
  else bd += circle(-26, -306, 4, INK, false, 0) + line(-26, -311, -34, -314, INK, 1.6);
  bd += o.choke ? line(-16, -326, -34, -318, INK, 2.6) : line(-18, -322, -34, -322, INK, 2.2);
  bd += circle(-12, -284, 8, bl > 0.3 ? "#b9b9d8" : "#f0a58e", false, 0);
  if (o.smile) bd += '<path d="M-36 -276 q8 8 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else if (o.laugh) bd += E(-30, -274, 8, 7, "#8a3b3b", 1.8);
  else if (o.cough) { var m = 0.6 + 0.4 * Math.abs(Math.sin(t * 7)); bd += E(-34, -274, 7, 9 * m, "#8a3b3b", 1.8); }
  else if (o.choke) bd += E(-31, -272, 5, 7, "#5a2a2a", 1.6);
  else bd += line(-36, -276, -24, -276, INK, 2.2);
  // الدراع اللي قدام
  var hand = o.choke ? throat : (o.hand || [-6, -152]);
  bd += '<path d="M-4 -234 Q' + f(o.choke ? -40 : -10) + ' ' + f(o.choke ? -210 : -196) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + INK + '" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M-4 -234 Q' + f(o.choke ? -40 : -10) + ' ' + f(o.choke ? -210 : -196) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + SKINB + '" stroke-width="13" stroke-linecap="round" fill="none"/>' + circle(hand[0], hand[1], 10, SKINB, false, 2);
  g += '<g transform="rotate(' + f(o.lean || 0) + ' 0 -110) translate(0 ' + f(br) + ')">' + bd + '</g>';
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(o.flip ? -s : s) + ' ' + f(s) + ')">' + g + '</g>';
}
// نقطة من جسم البنت (local) لمكانها في العالم
function gpt(gx, gy, s, flip, lean, lx, ly) {
  var a = (lean || 0) * Math.PI / 180, vx = lx, vy = ly + 110, rx = vx * Math.cos(a) - vy * Math.sin(a), ry = vx * Math.sin(a) + vy * Math.cos(a) - 110;
  return [gx + (flip ? -s : s) * rx, gy + s * ry];
}

// ساعة إيقاف
function watch(x, y, r, t, k) {
  return pbub(x, y, k, circle(0, -r - 10, 10, GREY, false, 2.2) + R(-8, -r - 6, 16, 10, GREY, 2) + circle(0, 0, r, BONE, false, 3) + circle(0, 0, r - 8, "#fff", false, 1.4) +
    (function () { var s = ""; for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; s += line(Math.cos(a) * (r - 14), Math.sin(a) * (r - 14), Math.cos(a) * (r - 8), Math.sin(a) * (r - 8), INK, 2); } return s; })() +
    '<path d="M0 0 L' + f(Math.sin(t * 3) * (r - 16)) + ' ' + f(-Math.cos(t * 3) * (r - 16)) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>' + circle(0, 0, 5, INK, false, 0));
}

// ══ المطبخ: الأرض y = 900. الأم شمال، والبنت ورا الترابيزة يمين ══
function kitchen(t, o) {
  o = o || {}; var s = R(-400, -300, 1440, 1210, KITW, 0, 0) + '<rect x="-400" y="-300" width="1440" height="1210" fill="url(#grid)" opacity=".45"/>';
  s += R(-400, 560, 1440, 340, TILE, 0, 0); for (var i = -8; i < 26; i++) s += line(i * 60, 560, i * 60, 900, "#b9cbc7", 1.4); s += line(-400, 620, 1040, 620, "#b9cbc7", 1.4);
  s += R(330, 200, 200, 200, "#cfe2ec", 3, 6) + line(430, 200, 430, 400, INK, 3) + line(330, 300, 530, 300, INK, 3) + R(320, 392, 220, 14, WOODL(), 2.2, 4);
  s += R(-300, 420, 300, 140, "#b98a54", 2.6, 4) + R(-310, 410, 320, 18, "#ddd3bd", 2.4, 4);
  s += R(-400, 900, 1440, 400, FLOOR, 0, 0) + '<rect x="-400" y="900" width="1440" height="400" fill="url(#hatch)" opacity=".5"/>' + line(-400, 900, 1040, 900, INK, 2.6);
  return s;
}
function table(x, y, w, t, grapes) {   // ترابيزة بسطحها عند y
  var s = R(x - w / 2 + 16, y + 10, 16, 900 - y - 10, "#8a6a3e", 2) + R(x + w / 2 - 32, y + 10, 16, 900 - y - 10, "#8a6a3e", 2) + R(x - w / 2, y - 6, w, 22, "#c9a77a", 2.6, 4);
  if (grapes) { s += E(x - 30, y - 14, 70, 16, "#fbf8ee", 2.2); for (var i = 0; i < 7; i++) s += grape(x - 70 + (i % 4) * 26 + (i > 3 ? 12 : 0), y - 30 - (i > 3 ? 20 : 0), 13); }
  return s;
}
// موجات كحة خارجة من (x,y) لناحية dir
function coughPuffs(x, y, t, k, dir) {
  var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 1.6 + i / 3, 0, 1); s += op((1 - p) * k, G(x + dir * (20 + p * 120), y - p * 20, 0.6 + p * 0.8, shape("M-20 0 C-24 -16 -6 -22 0 -12 C6 -24 26 -16 20 0 C28 10 12 20 0 14 C-12 22 -28 10 -20 0 Z", "#fff", false, 2))); }
  return s;
}

// ══ قطاع الراس والرقبة (وشها لليمين) ══ o.flap: 0 مفتوح..1 مقفول، o.food / o.wrong: تقدّم اللقمة، o.air، o.finger
var HEADP = "M150 430 C130 300 200 150 330 140 C430 135 480 190 490 260 L548 370 C552 380 544 388 520 388 C524 404 520 420 512 426 C522 440 518 458 506 462 C512 492 500 520 460 530 C440 540 430 560 432 600 L440 1100 L250 1100 L240 640 C200 600 160 520 150 430 Z";
var FOODP = [[505, 432], [440, 438], [372, 448], [338, 478], [322, 540], [318, 600], [310, 700], [305, 850], [302, 1060]];
var WRONGP = [[505, 432], [440, 438], [372, 448], [338, 478], [332, 540], [362, 596], [380, 640], [382, 668]];
var AIRP = [[548, 378], [470, 352], [370, 352], [330, 400], [324, 480], [334, 556], [376, 612], [382, 700], [388, 880], [390, 1060]];
function neckSec(t, o) {
  o = o || {}; var s = paper(), inner = "";
  inner += R(0, 0, 640, 1100, SKINB, 0, 0) + '<rect width="640" height="1100" fill="url(#hatch)" opacity=".18"/>';
  for (var v = 0; v < 12; v++) inner += R(228, 420 + v * 54, 44, 44, BONE, 2, 8);   // العمود الفقري
  inner += shape("M480 342 C430 318 360 318 322 338 L322 382 L494 388 Z", "#f3d8d0", false, 2);   // تجويف الأنف
  inner += shape("M346 336 C348 400 344 470 352 556 L376 600 L300 612 C292 520 296 420 318 336 Z", "#f6e8e2", false, 2);   // البلعوم
  inner += shape("M512 426 C470 398 380 396 340 410 L342 470 C400 468 470 452 506 440 Z", MOUTH, false, 2);   // البق
  inner += line(500, 392, 330, 388, BONE, 9) + line(500, 392, 330, 388, INK, 1.2, ' opacity=".4"');   // سقف الحلق
  inner += shape("M504 438 C470 430 400 420 350 440 C330 470 336 540 362 566 C400 566 432 546 452 522 C474 500 494 470 504 438 Z", TONGUE, false, 2.4);   // اللسان
  inner += tube([[312, 604], [308, 760], [303, 1100]], 30, FOODC);   // المريء
  inner += tube([[380, 606], [384, 800], [390, 1100]], 46, AIRC);    // القصبة
  for (var r = 0; r < 20; r++) { var yy = 630 + r * 24; inner += '<path d="M' + f(358 + r * 0.3) + ' ' + f(yy) + ' q' + f(23) + ' 8 46 0" stroke="#8fb5c9" stroke-width="3" fill="none"/>'; }
  inner += shape("M356 598 L404 598 L408 640 L352 640 Z", "#d9c7e6", false, 2);   // الحنجرة
  // لسان المزمار
  var fl = clamp(o.flap || 0), ang = lerp(-100, 157, fl) * Math.PI / 180, hx = 404, hy = 576, tx = hx + Math.cos(ang) * 52, ty = hy + Math.sin(ang) * 52;
  inner += '<path d="M' + hx + ' ' + hy + ' Q' + f((hx + tx) / 2 + 6) + ' ' + f((hy + ty) / 2 + 4) + ' ' + f(tx) + ' ' + f(ty) + '" stroke="' + INK + '" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M' + hx + ' ' + hy + ' Q' + f((hx + tx) / 2 + 6) + ' ' + f((hy + ty) / 2 + 4) + ' ' + f(tx) + ' ' + f(ty) + '" stroke="' + OLIVE + '" stroke-width="8" stroke-linecap="round" fill="none"/>';
  if (o.air) inner += op(o.air, flow(AIRP, t, 9, "#fff", 0.32, 5, 1, BLUE));
  if (o.food != null && o.food >= 0) { var q = along(FOODP, o.food); inner += grape(q[0], q[1], 17); }
  if (o.wrong != null && o.wrong >= 0) { var q2 = along(WRONGP, o.wrong); inner += grape(q2[0], q2[1], 19); }
  if (o.extra) inner += o.extra;
  s += clipD(HEADP, inner) + shape(HEADP, "none", false, 3);
  s += '<path d="M150 430 C130 300 200 150 330 140 C400 136 452 160 476 200 C430 170 360 168 300 196 C240 226 200 300 196 400 Z" fill="' + GHAIR + '" stroke="' + INK + '" stroke-width="2.4"/>' + circle(470, 300, 6, INK, false, 0) + line(460, 286, 486, 282, INK, 2.4);
  return s;
}
function finger(x, y, s) { return G(x, y, s, '<path d="M0 0 L160 -10 L170 30 L10 34 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + E(0, 17, 20, 17, SKINB, 2.4) + E(-6, 17, 9, 11, "#fbe7dc", 1.4) + line(60, 0, 62, 32, SKINS, 2) + line(110, -4, 112, 30, SKINS, 2)); }

// ══ دراع الأم والرضيعة نايمة على وشها ══ ang: ميل الدراع (الراس أوطى)
function babyProne(t, ang, o) {
  o = o || {}; var s = "";
  var arm = R(-330, 58, 420, 96, DRESSM, 2.6, 44) + '<rect x="-330" y="58" width="420" height="96" fill="url(#hatch)" opacity=".4"/>' + '<path d="M-260 30 L150 30" stroke="' + INK + '" stroke-width="64" stroke-linecap="round"/><path d="M-260 30 L150 30" stroke="' + SKINB + '" stroke-width="57" stroke-linecap="round"/>' + R(-330, -8, 130, 76, SLEEVE, 2.6, 18);
  var baby = "";
  baby += '<path d="M-110 -10 L-140 70 M-80 -10 L-96 74" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-110 -10 L-140 70 M-80 -10 L-96 74" stroke="#a9c3cf" stroke-width="16" stroke-linecap="round"/>';
  baby += E(-40, -24, 110, 40, "#a9c3cf", 2.6) + '<rect x="-150" y="-64" width="220" height="80" fill="url(#hatch)" opacity=".35" clip-path="none"/>';
  baby += '<path d="M60 -14 L84 64" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M60 -14 L84 64" stroke="' + SKINB + '" stroke-width="14" stroke-linecap="round"/>' + circle(86, 68, 10, SKINB, false, 2);
  baby += circle(124, -4, 46, SKINB, false, 2.6) + '<path d="M90 -36 C110 -60 150 -56 166 -30" stroke="' + GHAIR + '" stroke-width="6" fill="none" stroke-linecap="round"/>' + '<path d="M116 24 q8 6 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + circle(96, -8, 9, SKINB, false, 1.6);
  var fing = '<path d="M150 30 C176 30 186 44 178 60" stroke="' + INK + '" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M150 30 C176 30 186 44 178 60" stroke="' + SKINB + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
  s += G(270, 540, 1.2, arm + baby + fing + (o.extra || ""), ang);
  return s;
}

// ══ الرضيعة على ضهرها وصباعين على صدرها ══
function twoFingers(x, y, s, push) { return G(x, y + push, s, '<path d="M-14 -200 L-14 -40 M14 -200 L14 -40" stroke="' + INK + '" stroke-width="24" stroke-linecap="round"/><path d="M-14 -200 L-14 -40 M14 -200 L14 -40" stroke="' + SKINB + '" stroke-width="18" stroke-linecap="round"/>' + R(-40, -330, 80, 150, SKINB, 2.4, 30) + R(-46, -380, 92, 70, SLEEVE, 2.4, 14) + E(-14, -46, 7, 5, "#fbe7dc", 1.2) + E(14, -46, 7, 5, "#fbe7dc", 1.2)); }

// ══ قبضة إيد ══
function fist(x, y, s) { return G(x, y, s, circle(0, 0, 24, SKINB, false, 2.4) + '<path d="M-14 -10 h28 M-14 2 h28 M-14 14 h24" stroke="' + SKINS + '" stroke-width="2.4"/>'); }

// ══ جسم البنت من قدام بالأشعة: رئتين وقصبة ══ sq: عصر الرئتين 0..1
function torsoX(t, sq, o) {
  o = o || {}; var s = paper();
  s += R(232, 820, 60, 200, SKINB, 2.6, 18) + R(348, 820, 60, 200, SKINB, 2.6, 18);
  s += shape("M200 420 Q320 380 440 420 L470 840 Q320 870 170 840 Z", GDRESS, true, 2.8);
  s += '<path d="M200 430 Q150 560 170 700" stroke="' + INK + '" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M200 430 Q150 560 170 700" stroke="' + SKINB + '" stroke-width="34" stroke-linecap="round" fill="none"/>';
  s += '<path d="M440 430 Q490 560 470 700" stroke="' + INK + '" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M440 430 Q490 560 470 700" stroke="' + SKINB + '" stroke-width="34" stroke-linecap="round" fill="none"/>';
  s += E(320, 600, 120, 170, "#f6ece0", 2.2, ' opacity=".94"');
  for (var i = 0; i < 5; i++) s += '<path d="M' + (212 + i * 4) + ' ' + (480 + i * 34) + ' Q320 ' + (450 + i * 34) + ' ' + (428 - i * 4) + ' ' + (480 + i * 34) + '" stroke="' + BONE + '" stroke-width="6" fill="none" opacity=".9"/>';
  var k = 1 - 0.18 * sq;
  s += G(270, 560, 1, shape("M10 -100 C-40 -96 -56 0 -50 70 C-44 110 20 110 30 80 L30 -80 Z", "#f0b3b3", true, 2.4), 0).replace('scale(1)', 'scale(' + f(k) + ')');
  s += G(370, 560, 1, shape("M-10 -100 C40 -96 56 0 50 70 C44 110 -20 110 -30 80 L-30 -80 Z", "#f0b3b3", true, 2.4), 0).replace('scale(1)', 'scale(' + f(k) + ')');
  s += tube([[320, 330], [320, 470]], 22, AIRC) + tube([[320, 470], [288, 500]], 14, AIRC) + tube([[320, 470], [352, 500]], 14, AIRC);
  s += '<path d="M200 ' + f(700 - sq * 26) + ' Q320 ' + f(650 - sq * 50) + ' 440 ' + f(700 - sq * 26) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="10 8"/>';   // الحجاب الحاجز
  s += R(300, 300, 40, 50, SKINB, 2.4) + circle(320, 230, 80, SKINB, false, 2.8) + '<path d="M240 226 C230 140 410 140 400 226 C380 180 260 180 240 226 Z" fill="' + GHAIR + '" stroke="' + INK + '" stroke-width="2"/>';
  s += circle(290, 236, 6, INK, false, 0) + circle(350, 236, 6, INK, false, 0) + E(320, 278, 12, 14 * (o.open || 0.4), "#8a3b3b", 2);
  return s;
}
function bottle(x, y, s, t, popK) {
  var p = clamp(popK), cy = -150 - p * 160, rot = p * 160;
  return G(x, y, s, shape("M-34 0 L-34 -90 Q-34 -110 -14 -120 L-14 -150 L14 -150 L14 -120 Q34 -110 34 -90 L34 0 Z", "#9cc7a2", true, 2.6) + R(-24, -70, 48, 40, BONE, 2, 4) +
    G(0, cy, 1, R(-12, -24, 24, 28, "#c9a26a", 2.2, 4), rot) + op(p > 0.05 && p < 0.9 ? 1 : 0, '<path d="M-24 -160 l-14 -14 M24 -160 l14 -14 M0 -170 l0 -20" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>'));
}

// ══ فكري الدكتور (من الجنب، وشه للشمال): بالطو أبيض وسماعة ══
function fikriDoc(x, y, s, t, hand) {
  var b = Math.sin(t * 2.2) * 1.5, g = "";
  g += '<path d="M-6 -250 L-8 -10 M12 -250 L16 -10" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-6 -250 L-8 -10 M12 -250 L16 -10" stroke="#2f6f6a" stroke-width="24" stroke-linecap="round"/>' + E(-16, -6, 26, 11, "#f4f4f0", 2) + E(8, -6, 26, 11, "#f4f4f0", 2);
  g += shape("M-38 -430 Q2 -462 40 -432 L48 -180 L-44 -180 Z", "#f7f7f2", false, 2.4) + line(-2, -440, -6, -182, INK, 1.6) + R(14, -380, 24, 30, "#f7f7f2", 1.6, 2);
  g += R(-9, -474, 18, 26, SKINB, 2) + circle(-4, -508, 40, SKINB, false, 2.4);
  g += '<path d="M36 -520 C40 -560 -30 -572 -44 -530 L-50 -540 L-40 -520 L-52 -520 L-40 -508 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>' + '<path d="M-10 -556 l-6 -16 l10 8 l4 -18 l6 16 l10 -12 l-2 18 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += circle(10, -506, 8, SKINB, false, 1.6) + circle(-24, -512, 12, "none", false, 2.4) + line(-12, -514, 4, -512, INK, 2) + circle(-26, -512, 3.4, INK, false, 0) + line(-30, -488, -18, -486, INK, 2.2);
  g += line(20, -540, 28, -560, ORANGE, 4);   // القلم ورا الودن
  var H = hand || [-110, -300], hx = H[0], hy = H[1] + b;
  g += '<path d="M-14 -452 C-40 -420 -50 -380 ' + f(hx + 10) + ' ' + f(hy) + '" stroke="#3b3f46" stroke-width="5" fill="none"/>' + circle(hx + 6, hy, 11, "#8a8f96", false, 2);   // السماعة
  g += '<path d="M-6 -425 Q-40 -360 ' + f(hx + 22) + ' ' + f(hy + 4) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" fill="none"/><path d="M-6 -425 Q-40 -360 ' + f(hx + 22) + ' ' + f(hy + 4) + '" stroke="#f7f7f2" stroke-width="19" stroke-linecap="round" fill="none"/>' + circle(hx + 22, hy + 4, 11, SKINB, false, 2);
  return G(x, y, s, g);
}

// ══ لوح تقطيع ══
function board(x, y) { return R(x - 250, y - 20, 500, 70, "#d7b383", 2.6, 16) + '<rect x="' + (x - 250) + '" y="' + (y - 20) + '" width="500" height="70" fill="url(#hatch)" opacity=".3"/>' + circle(x + 226, y + 14, 9, KITW, false, 2); }
function knife(x, y, rot) { return G(x, y, 1, shape("M0 0 L140 -6 L150 10 L0 18 Z", "#d8dde2", false, 2.2) + R(-80, -2, 82, 22, "#3b3f46", 2.2, 6), rot); }

// ════════════════ المشاهد ════════════════
var MX = 130;   // مكان الأم في المطبخ
// 0: البنت ماسكة زورها ووشها بيزرق، والأم بتجري عليها، وساعة بتعد
shot(0, camMove([340, 620, 1.12], [390, 600, 1.24]), function (u, d, t) {
  var bl = ease((u - 1.2) / 2.5), s = kitchen(t);
  s += mom(MX + ease(u / 2) * 40, 900, 0.95, t, { hand: [150, -360] });
  s += girl(470, 900, 1.05, t, { choke: u > 0.6, blue: bl, shake: u > 0.6 ? 0.5 : 0 });
  s += table(470, 760, 300, t, true);
  s += op(ease((u - 0.8) / 0.5), ring(450, 625, 46, t, ease((u - 0.8) / 0.8)));
  s += watch(500, 260, 60, t, (u - 2.8) / 0.4);
  return s;
});
// 1: إزاي تطلّعها من غير ما تأذيها؟ (دايرة أشعة على الزور فيها العنبة)
shot(1, camMove([400, 560, 1.15], [430, 520, 1.3]), function (u, d, t) {
  var s = kitchen(t) + girl(470, 900, 1.05, t, { choke: 1, blue: 0.8, shake: 0.4 }) + table(470, 760, 300, t, true);
  s += inset(300, 420, 110, '<rect x="-120" y="-120" width="240" height="240" fill="' + SKINB + '"/>' + tube([[0, -120], [0, 120]], 46, AIRC) + grape(0, Math.sin(t * 6) * 2, 22) + label(0, 0, -60, -70, "عالقة", ORANGE, 1, 22), (u - 0.2) / 0.5);
  s += line(360, 500, 436, 600, INK, 2, ' stroke-dasharray="6 6"');
  s += qMark(560, 300, (u - 1.0) / 0.4, t);
  return s;
});
// 2: طريقين: الأكل والنفس
shot(2, camMove([340, 620, 1.05], [345, 660, 1.15]), function (u, d, t) {
  var s = neckSec(t, { air: ease((u - 0.3) / 0.6), food: wrap(u * 0.25, 0, 1) });
  s += label(305, 800, 150, 860, "طريق الأكل", ORANGE, ease((u - 1.4) / 0.8), 26);
  s += label(388, 820, 520, 900, "طريق النفس", BLUE, ease((u - 2.4) / 0.8), 26);
  return s;
});
// 3: لسان المزمار بيقفل مع البلع
shot(3, camMove([380, 600, 1.2], [370, 560, 1.6]), function (u, d, t) {
  var p = wrap(u / 2.4, 0, 1), fl = p > 0.25 && p < 0.7 ? 1 : (p <= 0.25 ? ease(p / 0.25) : 1 - ease((p - 0.7) / 0.2));
  var s = neckSec(t, { flap: fl, food: p * 0.75, air: 1 - fl });
  s += label(392, 560, 520, 700, "لسان المزمار", OLIVE, ease((u - 0.4) / 0.8), 26);
  return s;
});
// 4: ضحكت وهي بتاكل… الغطا اتأخر والعنبة دخلت القصبة
shot(4, camMove([360, 560, 1.15], [375, 620, 1.45]), function (u, d, t) {
  var s = neckSec(t, { flap: 0, wrong: clamp((u - 1.2) / 2.2), air: 1 - ease((u - 3.0) / 0.6) });
  s += bubble(500, 230, 160, 80, (u - 0.2) / 0.4, T("هههه", 0, 12, 34, INK, 900), [-50, 70]);
  s += op(ease((u - 3.4) / 0.4), ring(382, 660, 44, t, ease((u - 3.4) / 0.6)));
  s += crossMark(470, 700, 0.8, (u - 3.8) / 0.3);
  return s;
});
// 5: القصبة قد الشفاطة… وعنبة واحدة تقفلها
shot(5, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper();
  s += G(200, 560, 1, circle(0, 0, 90, "#e6eef2", false, 3) + circle(0, 0, 64, "#2a3a44", false, 2.4) + '<path d="M-64 30 A70 70 0 0 0 64 30" stroke="' + BONE + '" stroke-width="10" fill="none"/>');
  s += label(200, 470, 190, 330, "القصبة الهوائية", BLUE, ease((u - 0.3) / 0.8), 24);
  s += G(440, 560, 1, R(-64, -10, 128, 340, "#fbf8ee", 2.6, 6) + (function () { var q = ""; for (var i = 0; i < 6; i++) q += line(-64, 20 + i * 54, 64, -10 + i * 54, ORANGE, 10); return q; })() + E(0, -10, 64, 18, "#2a3a44", 2.6));
  s += label(440, 560, 470, 420, "شفاطة", ORANGE, ease((u - 1.4) / 0.8), 24);
  var gp = ease((u - 3.0) / 1.2); s += grape(lerp(320, 200, gp), lerp(860, 560, gp), lerp(40, 64, gp));
  s += crossMark(200, 560, 1.2, (u - 4.6) / 0.3);
  return s;
});
// 6: بتكح بصوت عالي… سيبها تكح
shot(6, camMove([320, 620, 1.1], [340, 600, 1.18]), function (u, d, t) {
  var s = kitchen(t) + mom(MX, 900, 0.95, t, { hand: [-30, -300] }) + girl(470, 900, 1.05, t, { cough: 1 }) + table(470, 760, 300, t, true);
  s += coughPuffs(430, 610, t, 1, -1);
  s += tag("الهوا لسه داخل", 330, 200, (u - 1.4) / 0.4, BLUE, 28);
  s += check(320, 330, (u - 2.6) / 0.4);
  return s;
});
// 7: مش قادرة تتكلم ولا تعيط ولا تكح
shot(7, camMove([380, 600, 1.12], [410, 580, 1.22]), function (u, d, t) {
  var s = kitchen(t) + girl(470, 900, 1.05, t, { choke: 1, blue: 0.5 + 0.4 * ease(u / d), shake: 0.6 }) + table(470, 760, 300, t, false);
  var W = ["كلام", "عياط", "كحة"];
  for (var i = 0; i < 3; i++) { var k = (u - 0.4 - i * 0.8) / 0.4; s += wordChip(W[i], 230, 330 + i * 110, k) + crossMark(320, 330 + i * 110, 0.5, k - 0.6); }
  s += watch(520, 240, 56, t * 2, (u - 3.0) / 0.4);
  return s;
});
// 8: المخ بعد ٤ دقايق من غير أكسجين
shot(8, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var v = 1 - ease(u / d), s = paper();
  s += G(-120, 60, 1.25, shape(BR, v > 0.4 ? BRAIN : "#c9bfc9", true, 3) + '<path d="M260 230 q40 30 10 70 M330 200 q-10 50 40 70 M420 260 q-40 30 -10 80 M300 380 q40 -20 80 10" stroke="' + BRAIND + '" stroke-width="4" fill="none"/>');
  s += gauge(540, 640, v, v > 0.4 ? BLUE : ORANGE, "O₂");
  s += numBox((function (n) { return n == 1 ? "دقيقة" : n == 2 ? "دقيقتين" : ar(n) + " دقايق"; })(Math.min(4, counter(u, 0.4, d - 0.4, 0, 4))), 260, 720, (u - 0.2) / 0.4, 30);
  if (v < 0.5) s += op(1 - v * 2, '<path d="M180 260 l20 30 l-14 10 l22 34" stroke="' + ORANGE + '" stroke-width="5" fill="none"/><path d="M420 240 l-16 30 l14 10 l-20 36" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>');
  return s;
});
// 9: أقل من سنة: على دراعك، وشها لتحت، راسها أوطى
shot(9, camMove([320, 560, 1.0], [340, 540, 1.08]), function (u, d, t) {
  var s = paper() + babyProne(t, 12 * ease(u / 1.2));
  s += tag("أقل من سنة", 320, 220, (u - 0.2) / 0.4, BLUE, 28);
  s += label(440, 580, 470, 760, "الراس أوطى", ORANGE, ease((u - 2.4) / 0.8), 24);
  s += label(410, 520, 250, 330, "وشها لتحت", OLIVE, ease((u - 1.6) / 0.8), 24);
  return s;
});
// 10: خمس ضربات بكعب الإيد بين لوحين الكتف
shot(10, camMove([330, 520, 1.05], [340, 500, 1.15]), function (u, d, t) {
  var per = (d - 0.6) / 5, n = Math.min(5, Math.floor(Math.max(0, u - 0.3) / per) + 1), ph = wrap(u - 0.3, 0, per) / per, hit = ph < 0.25 ? 1 - ph / 0.25 : 0;
  var hy = ph < 0.25 ? 0 : -80 * Math.sin((ph - 0.25) / 0.75 * Math.PI) - 10 * (ph > 0.6 ? 0 : 1);
  var s = paper() + babyProne(t, 12, { extra: G(10, -110 + hy, 0.75, slapHand(0, 0, 1, t)) + op(hit, '<path d="M-30 -80 l-16 -14 M50 -80 l16 -14 M10 -90 l0 -22" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>') });
  s += numBox(ar(n) + " / ٥", 320, 230, 1, 30);
  s += label(360, 470, 470, 300, "بين لوحين الكتف", OLIVE, ease((u - 0.6) / 0.8), 22);
  return s;
});
// 11: على ضهرها، خمس ضغطات في نص الصدر بصباعين
shot(11, camMove([320, 600, 1.2], [330, 600, 1.3]), function (u, d, t) {
  var per = (d - 1.4) / 5, uu = u - 1.2, n = uu < 0 ? 0 : Math.min(5, Math.floor(uu / per) + 1), ph = uu < 0 ? 0.5 : wrap(uu, 0, per) / per, push = uu < 0 ? 0 : 18 * Math.sin(ph * Math.PI);
  var s = paper() + R(60, 700, 520, 40, DRESSM, 2.6, 18) + '<rect x="60" y="700" width="520" height="40" fill="url(#hatch)" opacity=".4"/>';
  s += G(0, 0, 1, babyLying(250, 660, 1.6, t)).replace("", "");
  s += twoFingers(300, 610, 0.8, push);
  s += op(uu > 0 ? 1 : 0, numBox(ar(Math.max(1, n)) + " / ٥", 480, 300, 1, 30));
  s += label(300, 640, 130, 800, "نص الصدر", OLIVE, ease((u - 0.8) / 0.8), 24);
  return s;
});
// 12: بدّل بين ٥ ضربات و٥ ضغطات لحد ما تطلع
shot(12, camMove([320, 540, 1.15], [320, 520, 1.22]), function (u, d, t) {
  var s = paper(), a = t * 1.6;
  s += pbub(190, 420, u / 0.4, card(-110, -90, 220, 180) + G(0, -10, 0.45, slapHand(0, 0, 1, t)) + T("٥ ضربات", 0, 70, 28, ORANGE, 900));
  s += pbub(450, 420, (u - 0.5) / 0.4, card(-110, -90, 220, 180) + G(0, 40, 0.3, twoFingers(0, 0, 1, 8 * Math.abs(Math.sin(t * 5))).replace('translate(0 ', 'translate(0 ')) + T("٥ ضغطات", 0, 70, 28, BLUE, 900));
  s += '<path d="M240 300 Q320 230 400 300" stroke="' + INK + '" stroke-width="5" fill="none"/>' + arrow(380, 290, 402, 302, INK, 5) + '<path d="M400 540 Q320 610 240 540" stroke="' + INK + '" stroke-width="5" fill="none"/>' + arrow(260, 552, 238, 540, INK, 5);
  var gp = ease((u - 2.2) / 0.8); s += op(gp, grape(320, 760 - gp * 120, 30, gp * 300)) + sparkle(320, 640, t, ease((u - 2.6) / 0.4), 5, 70);
  return s;
});
// 13: أكبر من سنة: ميّلها لقدام وخمس ضربات بين كتافها
shot(13, camMove([340, 620, 1.12], [350, 600, 1.2]), function (u, d, t) {
  var lean = -32 * ease(u / 1.2), per = (d - 1.6) / 5, uu = u - 1.4, n = uu < 0 ? 0 : Math.min(5, Math.floor(uu / per) + 1), ph = uu < 0 ? 0.6 : wrap(uu, 0, per) / per;
  var gx = 400, gs = 1.05, bk = gpt(gx, 900, gs, true, lean, 22, -195), off = ph < 0.25 ? 0 : 50 * Math.sin((ph - 0.25) / 0.75 * Math.PI);
  var s = kitchen(t);
  s += mom(250, 900, 0.95, t, { hand: [(bk[0] - 250 - off * 0.3) / 0.95, (bk[1] - 900 - off) / 0.95] });
  s += girl(gx, 900, gs, t, { flip: 1, lean: lean, choke: 1, blue: 0.4 });
  s += op(uu > 0 && ph < 0.25 ? 1 : 0, '<path d="M' + f(bk[0] - 20) + ' ' + f(bk[1] - 30) + ' l-14 -14 M' + f(bk[0] + 20) + ' ' + f(bk[1] - 30) + ' l14 -14" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>');
  s += tag("أكبر من سنة", 320, 220, (u - 0.2) / 0.4, BLUE, 28) + op(uu > 0 ? 1 : 0, numBox(ar(Math.max(1, n)) + " / ٥", 520, 340, 1, 28));
  return s;
});
// 14: وراها، والقبضة فوق السُرة وتحت الضلوع
function behind(t, push) {
  var gx = 360, gs = 1.05, lean = -8, bel = gpt(gx, 900, gs, true, lean, -40, -178), s = kitchen(t);
  s += mom(250, 900, 0.95, t, { hand: [(bel[0] - 250 - 30) / 0.95, (bel[1] - 900) / 0.95] });
  s += girl(gx, 900, gs, t, { flip: 1, lean: lean, choke: 1, blue: 0.4 });
  s += line(bel[0] - 70, bel[1] + 6, bel[0] - push * 6, bel[1] - push * 8, INK, 26) + line(bel[0] - 70, bel[1] + 6, bel[0] - push * 6, bel[1] - push * 8, SLEEVE, 20);
  s += fist(bel[0] - push * 6, bel[1] - push * 8, 1);
  return { s: s, p: bel };
}
// ══ المسكة من قدام: البنت من قدام والأم وراها ودراعاتها لافّة حوالين وسطها ══
// o.k: دخول الدراعات 0..1، o.grab: الإيد التانية على القبضة 0..1، o.push: الضغطة 0..1، o.xray: الضلوع والسُرة 0..1
var FISTX = 320, FISTY = 616;
function fistFront(x, y, grab, s) {
  var g = "";
  // القبضة (الإبهام ناحية البطن، فاحنا شايفين ضهر الصوابع)
  g += R(-40, -30, 80, 60, SKINB, 2.6, 22);
  for (var i = 0; i < 3; i++) g += line(-40 + (i + 1) * 20, -24, -40 + (i + 1) * 20, 24, SKINS, 2.2);
  g += circle(-30, -10, 4, SKINS, false, 0) + circle(-10, -14, 4, SKINS, false, 0) + circle(10, -14, 4, SKINS, false, 0) + circle(30, -10, 4, SKINS, false, 0);
  // الإيد التانية بتلف على القبضة من اليمين
  if (grab > 0) {
    var dx = (1 - ease(grab)) * 120;
    var hand = R(14, -38, 52, 76, "#f6d2b6", 2.6, 16);   // ضهر الإيد التانية
    var Y = [-27, -9, 9, 27];
    for (var j = 0; j < 4; j++) hand += R(-46 + j * 3, Y[j] - 8, 70 - j * 3, 16, "#f6d2b6", 2.2, 8) + line(-42 + j * 3, Y[j] + 4, 16, Y[j] + 4, SKINS, 1.4);   // الصوابع لافّة على القبضة
    hand += shape("M20 34 C6 48 -20 48 -30 38 C-20 30 0 28 14 24 Z", "#f6d2b6", false, 2.2) + R(60, -24, 30, 48, "#f6d2b6", 2.2, 8) + R(84, -32, 60, 64, SLEEVE, 2.4, 10);
    g += op(clamp(grab * 3), G(dx, 0, 1, hand));
  }
  return G(x, y, s || 1, g);
}
function frontHug(t, o) {
  o = o || {}; var k = ease(o.k == null ? 1 : o.k), pu = o.push || 0, jy = -pu * 16, s = "";
  // الأم ورا (راسها وكتافها)
  // الأم ورا البنت في النص: جسم بكتاف ورقبة متصلة، وراسها فوق راس البنت
  s += shape("M176 318 Q320 278 464 318 Q498 330 494 380 L468 720 Q320 740 172 720 L146 380 Q142 330 176 318 Z", DRESSM, true, 2.6);
  s += G(0, 34, 1, R(320, 214, 34, 60, SKINB, 2.2) + circle(337, 168, 56, SKINB, false, 2.6) + circle(337, 98, 28, HAIRM, false, 2) + '<path d="M281 172 C270 104 404 104 393 172 C378 132 296 132 281 172 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="2"/>' +
    circle(281, 172, 9, SKINB, false, 1.6) + circle(393, 172, 9, SKINB, false, 1.6) + circle(281, 186, 4, ORANGE, false, 1.2) + circle(393, 186, 4, ORANGE, false, 1.2) +
    circle(318, 178, 5, INK, false, 0) + circle(356, 178, 5, INK, false, 0) + line(308, 164, 326, 162, INK, 2.6) + line(366, 164, 348, 162, INK, 2.6) + line(328, 200, 346, 200, LIPS, 3));
  s += '<path d="M290 300 Q337 330 384 300" stroke="' + INK + '" stroke-width="2.2" fill="' + DRESSM + '"/>';
  // الدراعات اللي فوق (من الكتف للكوع) ورا البنت
  var eL = [lerp(150, 176, k), lerp(520, 600, k)], eR = [lerp(490, 464, k), lerp(520, 600, k)];
  s += circle(170, 350, 30, SLEEVE, false, 2.4) + circle(470, 350, 30, SLEEVE, false, 2.4) + line(170, 370, eL[0], eL[1], INK, 46) + line(170, 370, eL[0], eL[1], SLEEVE, 40) + line(470, 370, eR[0], eR[1], INK, 46) + line(470, 370, eR[0], eR[1], SLEEVE, 40);
  // البنت من قدام
  var gs = '<g transform="translate(0 ' + f(jy * 0.4) + ')">';
  gs += R(274, 760, 36, 140, SKINB, 2.4, 14) + R(330, 760, 36, 140, SKINB, 2.4, 14) + E(288, 904, 30, 12, "#c8433f", 2.2) + E(352, 904, 30, 12, "#c8433f", 2.2);
  gs += shape("M244 430 Q320 404 396 430 L440 770 Q320 792 200 770 Z", GDRESS, true, 2.8);
  var xr = clamp(o.xray || 0);
  if (xr > 0) {   // شباك أشعة: الضلوع وطرف عضمة القص والسُرة
    var X = E(320, 600, 112, 170, "#f6ece0", 2, ' opacity=".9"');
    for (var r = 0; r < 4; r++) X += '<path d="M' + (226 + r * 4) + ' ' + (470 + r * 22) + ' Q320 ' + (446 + r * 26) + ' ' + (414 - r * 4) + ' ' + (470 + r * 22) + '" stroke="' + BONE + '" stroke-width="7" fill="none"/><path d="M' + (226 + r * 4) + ' ' + (470 + r * 22) + ' Q320 ' + (446 + r * 26) + ' ' + (414 - r * 4) + ' ' + (470 + r * 22) + '" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".4"/>';
    X += '<path d="M222 548 Q270 500 320 540 Q370 500 418 548" stroke="' + BONE + '" stroke-width="10" fill="none"/><path d="M222 548 Q270 500 320 540 Q370 500 418 548" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
    X += R(312, 440, 16, 96, BONE, 1.6, 6) + circle(320, 700, 7, "#b06a5a", false, 1.8);
    gs += op(xr, X);
  }
  // دراعات البنت: إيديها على زورها
  gs += '<path d="M250 444 Q196 470 296 398" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M250 444 Q196 470 296 398" stroke="' + SKINB + '" stroke-width="18" stroke-linecap="round" fill="none"/>';
  gs += '<path d="M390 444 Q444 470 344 398" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M390 444 Q444 470 344 398" stroke="' + SKINB + '" stroke-width="18" stroke-linecap="round" fill="none"/>';
  gs += R(304, 372, 32, 34, SKINB, 2.2) + circle(320, 320, 70, SKINB, false, 2.8) + circle(320, 320, 69, BLUEF, false, 0).replace('<circle', '<circle opacity=".3"');
  gs += '<path d="M250 314 C246 236 394 236 390 314 C370 270 270 270 250 314 Z" fill="' + GHAIR + '" stroke="' + INK + '" stroke-width="2"/>' + circle(240, 300, 22, GHAIR, false, 2) + circle(400, 300, 22, GHAIR, false, 2) + circle(250, 280, 9, ORANGE, false, 1.6) + circle(390, 280, 9, ORANGE, false, 1.6);
  gs += circle(294, 318, 10, "#fff", false, 2) + circle(346, 318, 10, "#fff", false, 2) + circle(294, 320, 4.5, INK, false, 0) + circle(346, 320, 4.5, INK, false, 0) + line(278, 296, 304, 304, INK, 3) + line(362, 296, 336, 304, INK, 3) + E(320, 362, 8, 10, "#5a2a2a", 2);
  gs += circle(296, 398, 12, SKINB, false, 2) + circle(344, 398, 12, SKINB, false, 2);
  gs += '</g>';
  s += gs;
  // الساعدين قدام البنت لحد القبضة
  var fx = FISTX, fy = FISTY + jy, hL = [lerp(200, fx - 40, k), fy], hR = [lerp(440, fx + 40, k), fy];
  s += line(eL[0], eL[1], hL[0], hL[1], INK, 40) + line(eL[0], eL[1], hL[0], hL[1], SLEEVE, 34);
  if (!(o.grab > 0)) s += line(eR[0], eR[1], hR[0], hR[1], INK, 40) + line(eR[0], eR[1], hR[0], hR[1], SLEEVE, 34);
  else s += line(eR[0], eR[1], lerp(hR[0] + 100, hR[0] + 44, ease(o.grab)), fy, INK, 40) + line(eR[0], eR[1], lerp(hR[0] + 100, hR[0] + 44, ease(o.grab)), fy, SLEEVE, 34);
  if (k > 0.95) s += fistFront(fx, fy, o.grab || 0, 1); else s += circle(hL[0], hL[1], 22, SKINB, false, 2.4) + circle(hR[0], hR[1], 22, SKINB, false, 2.4);
  return s;
}
// ══ قطاع جنب للبطن والصدر: القبضة بتدخل لجوه ولفوق ══ p: الضغطة 0..1
var JP = [[200, 70], [120, 62], [80, 30], [70, -20]];
function sideSec(t, p, n) {
  var s = "";
  s += shape("M-150 -220 C-170 -100 -170 60 -140 180 L130 180 C170 120 176 40 150 -40 C140 -120 120 -180 90 -220 Z", SKINB, false, 2.8);
  for (var v = 0; v < 8; v++) s += R(-150, -200 + v * 48, 34, 40, BONE, 1.8, 6);   // العمود الفقري
  var dz = -p * 36;
  s += shape("M-100 -190 C-60 -210 40 -200 90 -170 C110 -100 110 -40 " + f(100) + " " + f(-10 + dz) + " C40 " + f(-40 + dz) + " -60 " + f(-40 + dz) + " -110 " + f(-10 + dz) + " Z", "#f0b3b3", true, 2.2);   // الرئة
  s += '<path d="M-120 ' + f(10 + dz) + ' C-60 ' + f(-50 + dz) + ' 60 ' + f(-50 + dz) + ' 136 ' + f(10 + dz) + '" stroke="' + ORANGE + '" stroke-width="7" fill="none"/>';   // الحجاب الحاجز
  s += E(20, 90 + dz * 0.3, 90, 60, "#f3d2a8", 2, "") + '<path d="M-40 90 q20 -20 40 0 t40 0 M-30 120 q20 -20 40 0 t40 0" stroke="#d9a877" stroke-width="3" fill="none"/>';
  s += tube([[-20, -190], [-20, -260]], 22, AIRC);
  if (p > 0.2) s += op(p, flow([[-20, -120], [-20, -200], [-20, -280]], t, 4, "#fff", 1.4, 5, 1, BLUE));
  // سهم J: لجوه وبعدين لفوق
  s += '<path d="M' + JP.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="10 7" stroke-linejoin="round"/>' + arrow(74, 0, 70, -24, ORANGE, 5);
  var q = along(JP, p * 0.75);
  s += line(q[0] + 30, q[1], 260, q[1] + 6, INK, 30) + line(q[0] + 30, q[1], 260, q[1] + 6, SLEEVE, 24) + fist(q[0] + 10, q[1], 1.1);
  return s;
}
shot(14, camMove([320, 620, 1.0], [320, 615, 1.04]), function (u, d, t) {
  var s = "";
  s += frontHug(t, { k: u / 1.2, xray: ease((u - 1.0) / 0.6) });
  s += tag("المسكة من قدام", 320, 1010, (u - 0.1) / 0.4, INK, 26);
  var k1 = ease((u - 1.5) / 0.7), k2 = ease((u - 2.3) / 0.7);
  s += op(k1, line(320, 542, 150, 470, BLUE, 2.4) + circle(320, 542, 6, BLUE, false, 0)) + tag("تحت الضلوع", 130, 460, (u - 1.6) / 0.4, BLUE, 24);
  s += op(k2, line(320, 700, 150, 800, OLIVE, 2.4) + circle(320, 700, 6, OLIVE, false, 0)) + tag("فوق السُرة", 130, 810, (u - 2.4) / 0.4, OLIVE, 24);
  var zk = ease((u - 3.0) / 0.5);
  s += op(zk, '<path d="M470 548 L490 548 L490 700 L470 700" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>' + T("هنا", 530, 634, 30, ORANGE, 900)) + op(zk, ring(FISTX, FISTY, 58, t, zk));
  return paper() + G(28, 150, 0.91, s);
});
// 15: امسك قبضتك بإيدك التانية… واسحب لجوه ولفوق ٥ مرات
shot(15, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var t0 = 1.7, per = (d - t0 - 0.2) / 5, uu = u - t0, n = uu < 0 ? 0 : Math.min(5, Math.floor(uu / per) + 1), ph = uu < 0 ? 1 : wrap(uu, 0, per) / per;
  var p = uu < 0 ? 0 : (ph < 0.45 ? ease(ph / 0.45) : 1 - ease((ph - 0.45) / 0.55));
  var s = paper();
  // فوق: زوم على المسكة من قدام
  s += inset(320, 360, 210, G(-FISTX * 1.7, -FISTY * 1.7 + 40, 1.7, frontHug(t, { k: 1, grab: u / 1.1, push: p, xray: 0 })), 1);
  s += tag("الإيد التانية تمسك القبضة", 290, 600, (u - 0.6) / 0.4, BLUE, 22);
  // تحت: قطاع من الجنب بيبين الحركة
  s += pbub(320, 830, (u - 1.2) / 0.4, card(-280, -200, 560, 400) + G(-60, 30, 0.86, sideSec(t, p, n)) + T("لجوه", 200, -60, 30, ORANGE, 900) + T("ولفوق", 200, -22, 30, ORANGE, 900) +
    line(10, -5 - p * 31, 120, -140, ORANGE, 2) + T("الحجاب الحاجز", 180, -146, 20, ORANGE, 800) + T("ضهر", -230, 170, 20, GREY, 800) + T("بطن", 120, 170, 20, GREY, 800) + T("من الجنب", -230, -168, 20, INK, 800));
  s += op(uu > 0 ? 1 : 0, numBox(ar(Math.max(1, n)) + " / ٥", 90, 170, 1, 26));
  return s;
});
// 16: الضغطة بتزق الهوا لفوق… والعنبة تطير زي السدادة
shot(16, camMove([320, 560, 1.0], [300, 520, 1.05]), function (u, d, t) {
  var sq = clamp((u - 0.4) / 0.6) * (1 - clamp((u - 1.4) / 0.6)), s = torsoX(t, sq, { open: u > 1.2 ? 0.9 : 0.4 });
  s += op(ease((u - 0.3) / 0.3), arrow(320, 840, 320, 700, ORANGE, 8));
  s += op(clamp((u - 0.6) / 0.3), flow([[320, 660], [320, 470], [320, 300]], t, 6, "#fff", 0.9, 6, 1, BLUE));
  var gp = clamp((u - 1.0) / 1.2); s += grape(320 - gp * 40, lerp(330, 130, gp) - Math.sin(gp * 3.14) * 40, 18, gp * 400);
  s += pbub(520, 650, (u - 2.4) / 0.4, card(-90, -220, 180, 260) + bottle(0, 20, 0.9, t, clamp((u - 3.0) / 0.8)));
  s += label(270, 540, 110, 440, "الرئة", BLUE, ease((u - 0.2) / 0.8), 24);
  return s;
});
// 17: اوعى تدخل صباعك… ممكن تزقها لجوه
shot(17, camMove([380, 520, 1.15], [360, 560, 1.25]), function (u, d, t) {
  var fp = ease((u - 0.4) / 1.4), gp = clamp((u - 1.4) / 1.4);
  var s = neckSec(t, { flap: 0, extra: grape(lerp(352, 372, gp), lerp(520, 640, gp), 19) + finger(lerp(620, 420, fp), 430, 1) });
  s += crossMark(500, 300, 1.3, (u - 2.0) / 0.3);
  s += op(ease((u - 2.6) / 0.4), arrow(400, 560, 384, 650, ORANGE, 5));
  return s;
});
// 18: أغمى عليها: على الأرض، الإسعاف ١٢٣، وإنعاش القلب
shot(18, camMove([320, 640, 1.08], [330, 620, 1.14]), function (u, d, t) {
  var cpr = u > 3.0 ? 10 * Math.abs(Math.sin((u - 3) * 5.5)) : 0, s = kitchen(t);
  s += mom(250, 900, 0.95, t, { kneel: 1, hand: [(370 - 250) / 0.95, (836 + cpr - 900) / 0.95] });
  s += G(160, 856, 1, girl(0, 0, 1, t, { closed: 1 }), 90);
  s += pbub(470, 330, (u - 1.0) / 0.4, card(-90, -150, 180, 300, "#2f3640") + R(-70, -120, 140, 200, "#cfe6f2", 2, 8) + T("١٢٣", 0, 0, 52, ORANGE, 900) + T("إسعاف", 0, 50, 24, INK, 800) + circle(0, 118, 14, "#7ad08a", false, 2) + shoutWaves(70, -40, t, 1, 70, ORANGE, 3));
  s += op(u > 3.0 ? 1 : 0, heart(370, 760, 1.1 + 0.15 * Math.abs(Math.sin((u - 3) * 5.5)), "#d9483e"));
  return s;
});
// 19: حتى لو طلعت… لازم دكتور يكشف
shot(19, camMove([340, 620, 1.1], [350, 600, 1.16]), function (u, d, t) {
  var s = kitchen(t), gs = 1.05, ch = gpt(260, 900, gs, true, 0, -26, -210);
  s += girl(260, 900, gs, t, { flip: 1, smile: 1 });
  s += fikriDoc(470, 900, 1.0, t, [(ch[0] - 470) / 1.0 - 6, (ch[1] - 900)]);
  s += tag("لازم كشف", 320, 220, (u - 1.4) / 0.4, BLUE, 28);
  s += pbub(140, 380, (u - 3.0) / 0.4, card(-80, -80, 160, 160) + heart(0, -10, 1.4, "#d9483e") + check(40, 40, 1).replace("scale(1)", "scale(.5)"));
  return s;
});
// 20: العنب والسوسيس بالطول… والمكسرات بلاش قبل ٤ سنين
shot(20, camMove([320, 600, 1.18], [320, 590, 1.26]), function (u, d, t) {
  var s = paper() + board(320, 520), c = ease((u - 0.8) / 0.6), sp = ease((u - 1.4) / 0.5) * 22;
  s += knife(lerp(520, 400, c), 380 + c * 80, 20);
  // العنبة: نص ونص
  s += G(200 - sp, 480, 1, clipD("M-60 -60 L0 -60 L0 60 L-60 60 Z", grape(0, 0, 40)) + line(0, -40, 0, 40, GRAPEL, 3)) + G(200 + sp, 480, 1, clipD("M0 -60 L60 -60 L60 60 L0 60 Z", grape(0, 0, 40)) + line(0, -40, 0, 40, GRAPEL, 3));
  // السوسيس
  var ss = ease((u - 2.0) / 0.5) * 16;
  s += G(420, 480 - ss, 1, R(-80, -14, 160, 28, "#c0533e", 2.4, 14)) + G(420, 480 + ss, 1, R(-80, -14, 160, 28, "#c0533e", 2.4, 14));
  s += tag("بالطول", 320, 330, (u - 2.4) / 0.4, OLIVE, 28);
  // المكسرات
  var nk = (u - 3.4) / 0.4;
  s += pbub(320, 740, nk, E(0, 20, 110, 30, "#fbf8ee", 2.4) + (function () { var q = ""; for (var i = 0; i < 9; i++) q += E(-70 + (i % 5) * 34 + (i > 4 ? 16 : 0), 6 - (i > 4 ? 20 : 0), 16, 11, "#b9844a", 2); return q; })());
  s += crossMark(320, 740, 1.4, nk - 0.6) + numBox("قبل ٤ سنين", 320, 860, nk - 0.9, 24);
  return s;
});
// 21: هنري هايمليك ١٩٧٤
shot(21, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = dark("#1d1f26");
  s += pbub(320, 470, u / 0.5, R(-150, -190, 300, 380, "#c9a77a", 3, 6) + R(-130, -170, 260, 340, "#efe6d2", 2.4, 4) + circle(0, -50, 62, "#b7ab95", false, 2.4) + shape("M-110 170 C-100 60 100 60 110 170 Z", "#8f8676", false, 2.4) + circle(-22, -54, 12, "none", false, 2.4) + circle(22, -54, 12, "none", false, 2.4) + line(-10, -54, 10, -54, INK, 2));
  s += T("هنري هايمليك", 320, 760, 40, "#fff", 900) + numBox("١٩٧٤", 320, 850, (u - 1.6) / 0.4, 34);
  s += sparkle(320, 470, t, ease((u - 2.0) / 0.4), 6, 200);
  return s;
});
// 22: وهو عنده ٩٦ سنة أنقذ ست جنبه على العشا
shot(22, camMove([340, 620, 1.1], [340, 600, 1.18]), function (u, d, t) {
  var s = kitchen(t), oh = HAIRC, om = HAIRM; HAIRC = "#e9e9e9"; HAIRM = "#cfcfcf";
  var pu = u > 2.6 ? Math.max(0, Math.sin((u - 2.6) * 6)) : 0;
  s += zizo(220, 900, 0.95, t, { hand: [(380 - 220) / 0.95 - pu * 8, (700 - 900) / 0.95 - pu * 8], lean: 8 });
  s += mom(330, 900, 0.95, t, {});
  s += line(330, 700, 382 - pu * 8, 700 - pu * 8, INK, 24) + line(330, 700, 382 - pu * 8, 700 - pu * 8, SHIRT, 18) + fist(382 - pu * 8, 700 - pu * 8, 0.9);
  HAIRC = oh; HAIRM = om;
  s += table(500, 760, 240, t, false) + E(500, 746, 60, 12, "#fbf8ee", 2.2);
  var fp = clamp((u - 3.4) / 1.0); s += op(fp > 0 ? 1 : 0, circle(lerp(380, 520, fp), 560 - Math.sin(fp * 3.14) * 120, 12, "#c9a26a", false, 2));
  s += numBox("٩٦ سنة", 160, 280, (u - 0.8) / 0.4, 34) + sparkle(330, 520, t, ease((u - 4.4) / 0.4), 6, 160);
  return s;
});
