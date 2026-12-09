// بكرة أول يوم في رجب: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الأدوات والشخصيات (زيزو والأم وكارت الصفحة) منسوخة من فيديو الزعل (upset)، والمصحف من فيديو الرضاعة (twoyears).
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


// ══ إضافات الفيديو ده ══
var MILK = "#fbf8ee", WATER = "#86bcd9", WATERD = "#5e9cc0", GREEN = "#d9efc6";
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
// الست زعلانة: حواجب مكشّرة وبوق مقلوب فوق وش mom
function momUpset(x, y, s, t, o) { return mom(x, y, s, t, o) + G(x, y, s, R(17, -494, 22, 14, SKINB, 0) + R(14, -532, 22, 12, SKINB, 0) + line(14, -534, 32, -524, INK, 3.4) + '<path d="M21 -482 q8 -8 16 0" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
// زيزو مستغرب: حواجب مرفوعة
function zizoQ(x, y, s, t, o) { return zizo(x, y, s, t, o) + G(x, y, s, R(14, -532, 20, 10, SKINB, 0) + '<path d="M14 -530 q8 -8 18 -2" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
// موبايل كبير: inner مرسوم جوه الشاشة (الشاشة من -114,-210 لـ 114,200)
function phoneBig(x, y, s, inner, rot) { return G(x, y, s, R(-130, -246, 260, 492, "#2b2d33", 3, 34) + R(-114, -214, 228, 418, "#f1ece0", 2, 10) + R(-30, -234, 60, 8, "#55585f", 0, 4) + inner, rot || 0); }
// رسالة شات: mine = على اليمين (أخضر)
function msg(text, y, mine, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 24; var w = text.length * sz * 0.55 + 34, x = mine ? 100 - w / 2 : -100 + w / 2; return G(x, y, k, R(-w / 2, -24, w, 48, mine ? GREEN : "#fff", 2, 16) + T(text, 0, 9, sz, INK, 800)); }
function typing(y, t, k) { if (k <= 0) return ""; var s = R(-100, y - 20, 80, 40, "#fff", 2, 16); for (var i = 0; i < 3; i++) s += circle(-80 + i * 20, y, 5 + 2 * Math.max(0, Math.sin(t * 7 - i)), GREY, false, 0); return op(k, s); }
// موبايل صغير في الإيد
function phoneS(x, y, s, glow) { return G(x, y, s, R(-14, -24, 28, 48, "#2b2d33", 2, 5) + R(-11, -19, 22, 36, glow ? "#cfe7f3" : "#8a8f96", 0, 2)); }
// سحابة نكد فوق الراس
function storm(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var fl = Math.sin(t * 13) > 0.85 ? 1 : 0; return G(x, y, k * s, cloudR(0, 0, 1, t) + op(fl, '<path d="M-6 24 L-22 64 L-4 60 L-16 100" stroke="#f2c14e" stroke-width="6" fill="none" stroke-linejoin="round"/>')); }
// الكوباية: الأرضية y، العلو 360، level من 0 لـ1، spill لو فاضت
var CUP = "M-130 -360 L130 -360 L104 0 L-104 0 Z";
function cupS(x, y, level, t, o) {
  o = o || {}; var s = "", lv = clamp(level), top = -18 - lv * 330, wv = Math.sin(t * 3) * 5 * (o.calm ? 0.3 : 1);
  var water = "M-150 " + f(top) + " Q-70 " + f(top - wv) + " 0 " + f(top) + " T150 " + f(top) + " L150 20 L-150 20 Z";
  s += shape(CUP, "#eef5f7", false, 0) + '<path d="' + CUP + '" fill="url(#glass)"/>' + clipD(CUP, '<path d="' + water + '" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="3"/><rect x="-150" y="' + f(top + 10) + '" width="300" height="400" fill="url(#hatch)" opacity=".5"/>');
  if (o.spill) { var sp = clamp(o.spill); s += '<path d="M-130 -360 C-150 -300 -170 -150 -160 0" stroke="' + WATER + '" stroke-width="' + f(14 * sp) + '" fill="none" stroke-linecap="round"/><path d="M130 -360 C150 -300 170 -150 160 0" stroke="' + WATER + '" stroke-width="' + f(14 * sp) + '" fill="none" stroke-linecap="round"/>' + E(0, 10, 150 + 100 * sp, 18 * sp, WATER, 2) + flow([[-130, -360], [-162, -200], [-160, 0]], t, 4, "#d9eef8", 0.8, 5, 1, WATERD) + flow([[130, -360], [162, -200], [160, 0]], t + 0.3, 4, "#d9eef8", 0.8, 5, 1, WATERD); }
  // الإزاز والمقاييس
  s += '<path d="' + CUP + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' + line(-96, -330, -84, -40, "#fff", 5, ' opacity=".7"');
  for (var i = 1; i < 5; i++) s += line(84 + i * 0, -18 - i * 66, 104 - i * 4, -18 - i * 66, INK, 2, ' opacity=".5"');
  s += line(-120, 0, 120, 0, INK, 3);
  return G(x, y, o.s || 1, s);
}
// نقطة بتقع من فوق: p من 0 لـ1
function fallDrop(x, y0, y1, p, s, col, txt) { if (p <= 0 || p >= 1) return ""; var y = lerp(y0, y1, p * p); return dropS(x, y, s || 0.8, col || WATER) + (txt ? T(txt, x, y + 8, 14, INK, 800) : ""); }
function splash(x, y, t0, u) { var p = (u - t0) / 0.4; if (p <= 0 || p >= 1) return ""; var s = ""; for (var i = 0; i < 5; i++) { var a = -2.6 + i * 0.5; s += circle(x + Math.cos(a) * 40 * p, y + Math.sin(a) * 40 * p - 20 * p, 5 * (1 - p) + 1, WATER, false, 1.2); } return s; }
// منطقة الوجع في الدماغ (القشرة الحزامية الأمامية)
var ACCX = 360, ACCY = 255;
function acc(t, k) { if (k <= 0) return ""; var p = 1 + 0.12 * Math.sin(t * 6); return '<circle cx="' + ACCX + '" cy="' + ACCY + '" r="' + f(85 * p) + '" fill="url(#glowO)" opacity="' + f(k) + '"/>' + G(ACCX, ACCY, p, shape("M-50 10 C-50 -16 -10 -26 20 -20 C50 -14 58 10 40 18 C10 28 -50 30 -50 10 Z", "#e0643a", false, 2.4), -8) + op(k, ""); }
// شاشة كمبيوتر ولعبة الكورة: اتنين بيتباصوا والتالت متساب
function cyberball(x, y, s, t, k) {
  k = pop(k); if (k <= 0) return ""; var g = R(-170, -130, 340, 230, "#2b2d33", 3, 12) + R(-156, -116, 312, 202, "#e4eef2", 2, 4) + R(-20, 100, 40, 40, "#55585f", 2) + R(-80, 136, 160, 14, "#55585f", 2, 4);
  var A = [-100, -30], B = [100, -30], C = [0, 60], p = wrap(t * 0.8, 0, 1), q = p < 0.5 ? p * 2 : 2 - p * 2;
  g += G(A[0], A[1] + 20, 0.32, figure(0, 0, 1, t, BLUE)) + G(B[0], B[1] + 20, 0.32, figure(0, 0, 1, t, BLUE)) + G(C[0], C[1] + 26, 0.32, figure(0, 0, 1, t, ORANGE));
  g += circle(lerp(A[0] + 16, B[0] - 16, q), A[1] - 34 - Math.sin(q * Math.PI) * 40, 9, "#fff", false, 2);
  return G(x, y, k * s, g);
}
// علبة باراسيتامول
function pillBox(x, y, s, t) { return G(x, y, s, R(-110, -70, 220, 140, "#fbf8ee", 3, 8) + R(-110, -70, 220, 34, BLUE, 3, 8) + T("باراسيتامول", 0, 22, 30, INK, 900) + T("٥٠٠", 0, 56, 20, GREY, 800) + E(150, 40, 26, 14, "#fff", 2.2) + line(130, 40, 170, 40, INK, 1.6), Math.sin(t * 1.5) * 3); }
// مؤشر نص دايرة: v من 0 (أخضر) لـ1 (أحمر)
function meter(x, y, s, v, name) {
  var g = card(-200, -190, 400, 270), cols = ["#7aa35a", "#d6c03a", "#e8902e", "#d9483e"];
  for (var i = 0; i < 4; i++) { var a0 = Math.PI + i * Math.PI / 4, a1 = a0 + Math.PI / 4; g += '<path d="M' + f(150 * Math.cos(a0)) + ' ' + f(150 * Math.sin(a0)) + ' A150 150 0 0 1 ' + f(150 * Math.cos(a1)) + ' ' + f(150 * Math.sin(a1)) + ' L' + f(100 * Math.cos(a1)) + ' ' + f(100 * Math.sin(a1)) + ' A100 100 0 0 0 ' + f(100 * Math.cos(a0)) + ' ' + f(100 * Math.sin(a0)) + ' Z" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  var a = Math.PI + clamp(v) * Math.PI; g += line(0, 0, 130 * Math.cos(a), 130 * Math.sin(a), INK, 6) + circle(0, 0, 14, INK, false, 0) + T(name, 0, 56, 30, INK, 900);
  return G(x, y, s, g);
}
// لافتة في الإيد
function sign(x, y, txt, k, rot) { return pbub(x, y, k, G(0, 0, 1, R(-6, 0, 12, 160, WOODL(), 2.2) + card(-110, -70, 220, 90, "#fbf8ee") + T(txt, 0, -10, 40, INK, 900), rot || 0)); }

// كارت الصفحة (شكل صفحة المستخدم): followed = بعد الدوسة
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
// مصحف مفتوح على رحلة خشب: غلاف أخضر، إطار دهبي، وخانة اسم السورة
var MGREEN = "#2f6b4f", MGOLD = "#c9a24a";
function QT(text, x, y, sz, col, op_) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" opacity="' + (op_ == null ? 1 : f(op_)) + '" style="font:' + sz + 'px \'Amiri Quran\', serif;fill:' + (col || INK) + ';direction:rtl">' + text + '</text>'; }
function mushaf(x, y, s, t, k, sura) { sura = sura || "سُورَةُ التَّوۡبَةِ";
  var g = '<circle cx="0" cy="-20" r="' + f(280 + Math.sin(t * 2) * 10) + '" fill="url(#glowW)" opacity="' + f(0.9 * k) + '"/>';
  // الرحلة (حامل المصحف) على شكل X
  g += '<path d="M-210 250 L190 70 L210 96 L-180 280 Z" fill="#9a6a3e" stroke="' + INK + '" stroke-width="2.6"/><path d="M210 250 L-190 70 L-210 96 L180 280 Z" fill="#b07f4e" stroke="' + INK + '" stroke-width="2.6"/>';
  // الغلاف الأخضر من ورا
  g += '<path d="M0 -70 C-70 -112 -160 -112 -226 -82 L-226 150 C-160 120 -70 120 0 160 C70 120 160 120 226 150 L226 -82 C160 -112 70 -112 0 -70 Z" fill="' + MGREEN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // الصفحتين
  g += '<path d="M0 -58 C-60 -98 -150 -98 -212 -70 L-212 136 C-150 106 -60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -58 C60 -98 150 -98 212 -70 L212 136 C150 106 60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/>';
  [-1, 1].forEach(function (d) {
    g += '<g transform="scale(' + d + ' 1)">';
    g += '<path d="M16 -46 C60 -78 140 -80 196 -58 L196 118 C140 96 60 96 16 124 Z" fill="none" stroke="' + MGOLD + '" stroke-width="4"/>';
    g += '<path d="M26 -36 C64 -64 136 -66 186 -48 L186 108 C136 88 64 88 26 112 Z" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
    g += '<path d="M46 -30 C80 -48 130 -50 168 -40 L168 -14 C130 -24 80 -22 46 -4 Z" fill="' + MGREEN + '" stroke="' + MGOLD + '" stroke-width="2"/>';   // خانة اسم السورة
    for (var i = 0; i < 5; i++) g += '<path d="M40 ' + f(10 + i * 20) + ' C80 ' + f(-4 + i * 18) + ' 130 ' + f(-6 + i * 18) + ' 174 ' + f(2 + i * 18) + '" stroke="' + GREY + '" stroke-width="2.4" fill="none" opacity=".55"/>';
    g += '</g>';
  });
  g += QT(sura, 107, -13, 20, "#fff3cf") + QT(sura, -107, -13, 20, "#fff3cf");
  g += line(0, -58, 0, 146, INK, 2.4);
  return G(x, y, s, g);
}

function cal(x, y, txt, k, sc) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (sc || 1)) + ')">' + R(-80, -80, 160, 160, BONE, 2.4, 6) + R(-80, -80, 160, 40, TERRA, 2.4, 6) + '<circle cx="-40" cy="-80" r="6" fill="' + INK + '"/><circle cx="40" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 36, txt.length > 3 ? 36 : 44, INK, 900) + '</g>'; }
// ══ المشاهد ═════════════════════════════════════════════════════════

// ══════════ إضافات فيديو رجب ══════════
var NAVY = "#26324a", NAVYD = "#1b2335", MOONC = "#f3dc9a", SAND = "#e3c58f", SANDD = "#c9a56a", SILVER = "#b9bec6", GREENS = "#3f8a5a";
function sky(t, n) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + NAVY + '"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".08"/>';
  for (var i = 0; i < (n || 60); i++) { var tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.7 + hash(i) * 1.6) + i)); s += '<circle cx="' + f(-60 + hash(i) * 760) + '" cy="' + f(-60 + hash(i + 9) * 760) + '" r="' + f(1.3 + hash(i + 4) * 2) + '" fill="#efe6cf" opacity="' + tw.toFixed(2) + '"/>'; }
  return s;
}
// هلال: فتحته لليمين. glow نور حواليه
function crescent(x, y, r, t, glow, rot) {
  var d = "M0 " + f(-r) + " A" + f(r) + " " + f(r) + " 0 0 0 0 " + f(r) + " A" + f(r * 0.52) + " " + f(r) + " 0 0 1 0 " + f(-r) + " Z";
  var g = glow ? '<circle cx="-' + f(r * 0.4) + '" r="' + f(r * 2.4 + Math.sin(t * 2) * 6) + '" fill="url(#glowW)" opacity="' + f(glow) + '"/>' : "";
  return G(x, y, 1, g + '<path d="' + d + '" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>', rot == null ? -20 : rot);
}
// جامع: (x قاعدة النص، y الأرض)
function mosque(x, y, s, t, o) {
  o = o || {}; var dome = o.dome || "#d9c08a", wall = o.wall || "#efe3c4", g = "";
  g += R(-150, -120, 300, 120, wall, 2.4) + '<rect x="-150" y="-120" width="300" height="120" fill="url(#hatch)" opacity=".5"/>';
  g += '<path d="M-90 -120 C-90 -230 90 -230 90 -120 Z" fill="' + dome + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 -150 C-50 -190 -20 -205 0 -208" stroke="#fff" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/>';
  g += line(0, -208, 0, -236, INK, 3) + crescent(0, -248, 12, t, 0, 90);
  [-1, 1].forEach(function (k) { if (o.minarets === 1 && k < 0) return; g += R(k * 190 - 14, -300, 28, 300, wall, 2.4) + R(k * 190 - 20, -220, 40, 12, dome, 2) + '<path d="M' + f(k * 190 - 14) + ' -300 L' + f(k * 190) + ' -340 L' + f(k * 190 + 14) + ' -300 Z" fill="' + dome + '" stroke="' + INK + '" stroke-width="2.2"/>'; });
  for (var i = 0; i < 4; i++) { var wx = -116 + i * 70; g += '<path d="M' + f(wx) + ' -20 V-70 C' + f(wx) + ' -90 ' + f(wx + 30) + ' -90 ' + f(wx + 30) + ' -70 V-20 Z" fill="' + (o.lit ? "#f3d27a" : "#c9b48d") + '" stroke="' + INK + '" stroke-width="2"/>'; }
  return G(x, y, s, g);
}
function skyline(y, t) {
  var s = "", xs = [-40, 60, 150, 470, 560, 650];
  xs.forEach(function (x, i) { var h = 120 + hash(i) * 120, w = 80 + hash(i + 2) * 30; s += R(x - w / 2, y - h, w, h + 400, NAVYD, 2); for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) if (hash(i * 9 + r * 3 + c) > 0.45) s += R(x - w / 2 + 14 + c * (w / 2 - 6), y - h + 20 + r * 34, 16, 18, "#f0d58a", 0, 1); });
  return s + mosque(320, y, 0.85, t, { dome: "#c9a24a", wall: "#3a4766", lit: 1 }) + R(-600, y, 1840, 600, NAVYD, 0);
}
// نتيجة حيطة كبيرة: day الرقم، mon اسم الشهر، yr السنة. flip من 0 لـ1 (بتقلب لفوق)
function calBig(x, y, s, day, mon, yr, flip) {
  var sy = flip == null ? 1 : Math.abs(Math.cos(clamp(flip) * Math.PI / 2));
  var g = R(-130, -150, 260, 300, INK, 0, 14) + R(-136, -156, 260, 300, BONE, 2.8, 14) + R(-136, -156, 260, 70, "#2f6b4f", 2.8, 14) + R(-136, -110, 260, 24, "#2f6b4f", 0) + circle(-80, -156, 9, INK) + circle(68, -156, 9, INK);
  g += T(mon, -6, -104, 36, "#fff3cf", 900);
  g += '<g transform="translate(0 -70) scale(1 ' + f(sy) + ') translate(0 70)">' + T(day, -6, 60, 120, INK, 900) + (yr ? T(yr, -6, 118, 30, GREY, 800) : "") + '</g>';
  return G(x, y, s, g);
}
// ── عجلة الشهور الهجري ──
var MONTHS = [["محرم"], ["صفر"], ["ربيع", "الأول"], ["ربيع", "الآخر"], ["جمادى", "الأولى"], ["جمادى", "الآخرة"], ["رجب"], ["شعبان"], ["رمضان"], ["شوال"], ["ذو", "القعدة"], ["ذو", "الحجة"]];
var WX = 320, WY = 560, WR1 = 112, WR2 = 280;
function wedge(i, r1, r2, ox, oy) {
  var a0 = (-90 + i * 30 - 15 + 1) * Math.PI / 180, a1 = (-90 + i * 30 + 15 - 1) * Math.PI / 180, cx = WX + (ox || 0), cy = WY + (oy || 0);
  return "M" + f(cx + Math.cos(a0) * r1) + " " + f(cy + Math.sin(a0) * r1) + " L" + f(cx + Math.cos(a0) * r2) + " " + f(cy + Math.sin(a0) * r2) + " A" + r2 + " " + r2 + " 0 0 1 " + f(cx + Math.cos(a1) * r2) + " " + f(cy + Math.sin(a1) * r2) + " L" + f(cx + Math.cos(a1) * r1) + " " + f(cy + Math.sin(a1) * r1) + " A" + r1 + " " + r1 + " 0 0 0 " + f(cx + Math.cos(a0) * r1) + " " + f(cy + Math.sin(a0) * r1) + " Z";
}
function wAng(i) { return (-90 + i * 30) * Math.PI / 180; }
// o.n: عدد الشهور الظاهرة، o.sac: [قوة النور لكل شهر حرام]، o.pull: شهر بيطلع لبره، o.dim: تغميق الباقي، o.center: رسمة النص
function wheel(t, o) {
  o = o || {}; var s = "", n = o.n == null ? 12 : o.n;
  s += '<circle cx="' + WX + '" cy="' + WY + '" r="' + f(WR2 + 18) + '" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 12; i++) {
    var k = pop(clamp(n - i)); if (k <= 0) continue;
    var sac = (o.sac && o.sac[i]) || 0, pull = (o.pull === i ? (o.pk || 1) * 60 : 0), dim = o.dim && !sac && o.pull !== i ? o.dim : 0;
    var ox = Math.cos(wAng(i)) * pull, oy = Math.sin(wAng(i)) * pull, col = sac > 0 ? GREENS : (i % 2 ? "#e9dcc2" : "#efe5cf");
    var w = '<path d="' + wedge(i, WR1, WR2, ox, oy) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2" opacity="' + f(1 - dim * 0.6) + '"/>';
    if (sac > 0) w += '<path d="' + wedge(i, WR1, WR2, ox, oy) + '" fill="#fff" opacity="' + f(0.18 + 0.12 * Math.sin(t * 5 + i)) + '"/>';
    var lx = WX + ox + Math.cos(wAng(i)) * 200, ly = WY + oy + Math.sin(wAng(i)) * 200, nm = MONTHS[i], tc = sac > 0 ? "#fff8e0" : INK;
    if (nm.length === 1) w += T(nm[0], lx, ly + 9, 27, tc, 900);
    else w += T(nm[0], lx, ly - 6, 22, tc, 800) + T(nm[1], lx, ly + 22, 22, tc, 800);
    s += op(1 - dim * 0.5, G(WX, WY, k, G(-WX, -WY, 1, w)));
  }
  s += '<circle cx="' + WX + '" cy="' + WY + '" r="' + f(WR1 - 4) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  return s + (o.center || "");
}
// قوس حوالين مجموعة شهور (من i0 لـi1 مع عقارب الساعة)
function arcBracket(i0, i1, r, col, k, t) {
  if (k <= 0) return ""; var a0 = wAng(i0) - 0.24, a1 = a0 + (wAng(i1) + 0.24 - a0) * clamp(k), rr = r + Math.sin(t * 5) * 4;
  return '<path d="M' + f(WX + Math.cos(a0) * rr) + ' ' + f(WY + Math.sin(a0) * rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + f(WX + Math.cos(a1) * rr) + ' ' + f(WY + Math.sin(a1) * rr) + '" stroke="' + col + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
}
// كارت الآية: سطور بالرسم العثماني، n كام سطر ظهر (كسور = fade)
function verseCard(y, lines, sz, n, cols) {
  var h = 70 + lines.length * sz * 1.55, s = card(30, y, 580, h, "#fbf4df") + '<rect x="46" y="' + f(y + 16) + '" width="548" height="' + f(h - 32) + '" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/><rect x="58" y="' + f(y + 28) + '" width="524" height="' + f(h - 56) + '" rx="8" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
  lines.forEach(function (ln, i) { s += QT(ln, 320, y + 50 + sz * 1.05 + i * sz * 1.55, sz, (cols && cols[i]) || INK, clamp(n - i)); });
  return s;
}
// حبة تمر وكوباية مية
function dateFruit(x, y, s, rot) { return G(x, y, s, E(0, 0, 26, 15, "#7a3b1f", 2.2) + '<path d="M-14 -6 q12 -6 26 0" stroke="#b5683e" stroke-width="3" fill="none" stroke-linecap="round"/>', rot || 0); }
function waterGlass(x, y, s, t) { var w = Math.sin(t * 3) * 2; return G(x, y, s, clipD("M-40 -90 L-32 40 L32 40 L40 -90 Z", R(-50, -40 + w, 100, 100, "#a9d3e8", 0)) + '<path d="M-40 -90 L-32 40 L32 40 L40 -90" fill="none" stroke="' + INK + '" stroke-width="2.6"/><path d="M-28 -70 L-22 26" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>'); }
// سبحة بتلف
function tasbih(x, y, s, t) {
  var g = "", n = 22; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.8, px = Math.cos(a) * 70, py = Math.sin(a) * 90; g += circle(px, py, 11, i === 0 ? "#c9a24a" : "#6b8f5a", false, 1.8); }
  return G(x, y, s, g + R(-8, 90, 16, 40, "#c9a24a", 1.8, 4) + '<path d="M0 130 l-12 30 M0 130 l12 30 M0 130 v34" stroke="#c9a24a" stroke-width="3"/>');
}
// صندوق صدقة وعملة بتقع (p من 0 لـ1)
function charityBox(x, y, s, p) {
  var g = R(-90, -60, 180, 130, "#4f7aa0", 2.6, 10) + '<rect x="-90" y="-60" width="180" height="130" fill="url(#hatch)"/>' + R(-40, -66, 80, 12, INK, 0, 4) + T("صدقة", 0, 30, 36, "#fff", 900);
  var c = wrap(p, 0, 1), cy = lerp(-220, -60, c * c);
  if (c < 0.98) g += G(0, cy, 1, E(0, 0, 24, 24, "#e2b84a", 2.4) + T("١", 0, 10, 26, "#8a6a1f", 900));
  return G(x, y, s, g);
}
// إيدين مرفوعين بالدعاء (من الجنب، الكفوف لفوق)
function duaHands(x, y, s, t) {
  var b = Math.sin(t * 1.6) * 3, g = "";
  [-1, 1].forEach(function (k) {
    // الدراع جاي من تحت من الجنب، والكف مفتوح لفوق
    g += '<path d="M' + f(k * 230) + ' 330 L' + f(k * 90) + ' 60" stroke="' + INK + '" stroke-width="64" stroke-linecap="round"/><path d="M' + f(k * 230) + ' 330 L' + f(k * 90) + ' 60" stroke="' + SHIRT + '" stroke-width="56" stroke-linecap="round"/>';
    var hand = shape("M-40 30 C-60 0 -70 -40 -60 -60 C-50 -74 -36 -60 -34 -40 L-30 -96 C-28 -112 -10 -112 -10 -96 L-8 -104 C-6 -120 12 -120 12 -104 L14 -96 C16 -110 34 -108 32 -92 L32 -70 C34 -84 50 -82 48 -66 L44 10 C40 34 20 44 0 44 C-20 44 -32 40 -40 30 Z", SKINB, false, 2.6);
    hand += '<path d="M-24 -10 q20 10 50 -2" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
    g += G(k * 80, 10 + b, 1.15, '<g transform="scale(' + (-k) + ' 1)">' + hand + '</g>', k * -12);
  });
  return G(x, y, s, g);
}
// ختم أحمر بيتدق: p من 0 لـ1
function stamp(x, y, text, p, rot) {
  if (p <= 0) return ""; var sc = p < 0.4 ? lerp(2.2, 1, ease(p / 0.4)) : 1, o = clamp(p / 0.3);
  return op(o, G(x, y, sc, R(-150, -46, 300, 92, "none", 0, 12) + '<rect x="-150" y="-46" width="300" height="92" rx="12" fill="none" stroke="#b8353a" stroke-width="7"/>' + T(text, 0, 16, 48, "#b8353a", 900), rot == null ? -8 : rot));
}
// فانوس رمضان
function fanous(x, y, s, t, k) {
  if (k <= 0) return ""; var sw = Math.sin(t * 1.8) * 5, g = "";
  g += '<circle cx="0" cy="40" r="' + f(150 + Math.sin(t * 4) * 8) + '" fill="url(#glowO)" opacity="' + f(0.7 * k) + '"/>';
  g += line(0, -170, 0, -110, INK, 3) + circle(0, -112, 12, "none", false, 3);
  g += '<path d="M-40 -60 L0 -100 L40 -60 Z" fill="#c9a24a" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-60 -60 L60 -60 L46 110 L-46 110 Z" fill="#f3c25a" stroke="' + INK + '" stroke-width="2.8"/>';
  g += '<path d="M-60 -60 L60 -60 L46 110 L-46 110 Z" fill="#fff6c8" opacity="' + f(0.35 + 0.2 * Math.sin(t * 7)) + '"/>';
  g += '<path d="M-20 -60 L-16 110 M20 -60 L16 110 M-58 0 H58 M-52 60 H52" stroke="#a5731f" stroke-width="3" fill="none"/>';
  g += '<path d="M-46 110 L-30 150 L30 150 L46 110 Z" fill="#c9a24a" stroke="' + INK + '" stroke-width="2.6"/>' + E(0, 30, 10, 18, "#ff9b3a", 0);
  return G(x, y, s * pop(k), g, sw);
}
// نبتة على مراحل: g من 0 (بذرة) لـ1 (سنبلة)
function plant(x, y, s, g, t) {
  var out = R(-110, 0, 220, 50, "#8a6a3e", 2.4, 6) + '<rect x="-110" y="0" width="220" height="50" fill="url(#soilDots)"/>';
  if (g < 0.2) out += E(0, 2, 12, 8, "#c9a26a", 2);
  else {
    var h = lerp(20, 190, clamp((g - 0.2) / 0.8)), sw = Math.sin(t * 2) * 4;
    out += '<path d="M0 0 Q' + f(sw) + ' ' + f(-h / 2) + ' ' + f(sw * 1.5) + ' ' + f(-h) + '" stroke="#5f8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>';
    out += shape("M0 " + f(-h * 0.35) + " C-30 " + f(-h * 0.45) + " -46 " + f(-h * 0.3) + " -50 " + f(-h * 0.2) + " C-30 " + f(-h * 0.2) + " -10 " + f(-h * 0.25) + " 0 " + f(-h * 0.35) + " Z", "#7aa35a", false, 2);
    out += shape("M0 " + f(-h * 0.55) + " C30 " + f(-h * 0.65) + " 46 " + f(-h * 0.5) + " 50 " + f(-h * 0.4) + " C30 " + f(-h * 0.4) + " 10 " + f(-h * 0.45) + " 0 " + f(-h * 0.55) + " Z", "#7aa35a", false, 2);
    if (g > 0.75) { var k = clamp((g - 0.75) / 0.25); for (var i = 0; i < 6; i++) out += E(sw * 1.5 + (i % 2 ? 9 : -9) * k, -h + 10 + i * 13 * k, 9 * k, 13 * k, "#e2b84a", 1.6); }
  }
  return G(x, y, s, out);
}
function wateringCan(x, y, s, t, k) { if (k <= 0) return ""; var g = R(-60, -40, 110, 80, "#7aa6c8", 2.6, 10) + '<path d="M50 -20 L120 -70 L128 -60 L58 0 Z" fill="#7aa6c8" stroke="' + INK + '" stroke-width="2.4"/><path d="M-60 -20 C-100 -20 -100 30 -60 30" stroke="' + INK + '" stroke-width="8" fill="none"/>'; for (var i = 0; i < 6; i++) { var p = wrap(t * 1.5 + i / 6, 0, 1); g += op(1 - p, dropS(130 + p * 10 + (i % 3) * 6, -60 + p * 140, 0.25, "#8cc4e4")); } return G(x, y, s * pop(k), g, -16); }
function sickle(x, y, s, t) { return G(x, y, s, R(-10, 0, 20, 90, "#9a6a3e", 2.2, 5) + '<path d="M0 0 C-10 -80 60 -120 110 -90 C70 -90 30 -60 20 0 Z" fill="' + SILVER + '" stroke="' + INK + '" stroke-width="2.4"/>', Math.sin(t * 3) * 10); }
// خيمة صحرا
function tent(x, y, s, col) { return G(x, y, s, '<path d="M-110 0 L0 -120 L110 0 Z" fill="' + (col || "#b07f4e") + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-110 0 L0 -120 L110 0 Z" fill="url(#hatch)"/><path d="M0 -120 L-30 0 L30 0 Z" fill="#3a2a1e" stroke="' + INK + '" stroke-width="2"/>'); }
function fire(x, y, s, t) { var g = R(-40, -6, 80, 12, "#6b4a2e", 2, 4); for (var i = 0; i < 3; i++) { var h = 50 + 20 * Math.sin(t * 9 + i * 2); g += '<path d="M' + f(-20 + i * 20) + ' 0 C' + f(-34 + i * 20) + ' ' + f(-h * 0.5) + ' ' + f(-14 + i * 20) + ' ' + f(-h * 0.8) + ' ' + f(-20 + i * 20 + Math.sin(t * 7 + i) * 6) + ' ' + f(-h) + ' C' + f(-4 + i * 20) + ' ' + f(-h * 0.7) + ' ' + f(-4 + i * 20) + ' ' + f(-h * 0.3) + ' ' + f(-20 + i * 20) + ' 0 Z" fill="' + (i === 1 ? "#f3c25a" : "#e07b39") + '" stroke="' + INK + '" stroke-width="1.8"/>'; } return G(x, y, s, '<circle cy="-30" r="' + f(110 + Math.sin(t * 8) * 8) + '" fill="url(#glowO)" opacity=".7"/>' + g); }
function dunes(y) { return '<path d="M-600 ' + y + ' C-200 ' + f(y - 60) + ' 100 ' + f(y + 20) + ' 320 ' + f(y - 30) + ' C520 ' + f(y - 70) + ' 800 ' + f(y + 10) + ' 1240 ' + f(y - 20) + ' L1240 2000 L-600 2000 Z" fill="' + SAND + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-600 ' + f(y + 90) + ' C-100 ' + f(y + 40) + ' 300 ' + f(y + 120) + ' 1240 ' + f(y + 70) + ' L1240 2000 L-600 2000 Z" fill="' + SANDD + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
// كتاب حديث مقفول
function hadithBook(x, y, s) { return G(x, y, s, R(-90, -120, 180, 240, "#7a3b2e", 2.6, 8) + R(-70, -100, 140, 200, "none", 0) + '<rect x="-70" y="-100" width="140" height="200" rx="6" fill="none" stroke="#c9a24a" stroke-width="3"/>' + T("الحديث", 0, -10, 32, "#f3dc9a", 900) + T("الشريف", 0, 34, 28, "#f3dc9a", 800) + R(-96, -120, 14, 240, "#5a2a20", 2.2, 4)); }
// شبكة شهر رجب (أول يوم خميس). hl(d) بيرجع لون التمييز أو null
var WD = ["سبت", "أحد", "اتنين", "تلات", "أربع", "خميس", "جمعة"];
function monthGrid(x, y, t, o) {
  o = o || {}; var cw = 80, ch = 74, s = card(x - 290, y - 140, 580, 600, "#fbf8ee") + R(x - 290, y - 140, 580, 70, "#2f6b4f", 2.6, 14) + T("رجب ١٤٤٨", x, y - 92, 36, "#fff3cf", 900);
  for (var c = 0; c < 7; c++) { var cx = x + 240 - c * cw, act = (c === 2 && o.mon) || (c === 5 && o.thu); if (act) s += R(cx - 36, y - 64, 72, 440, OLIVE, 0, 12, ' opacity="' + f(0.25 * (c === 2 ? o.mon : o.thu)) + '"'); s += T(WD[c], cx, y - 34, 20, act ? OLIVE : GREY, 800); }
  for (var d = 1; d <= 30; d++) {
    var idx = d - 1 + 5, col = idx % 7, row = Math.floor(idx / 7), cx = x + 240 - col * cw, cy = y + row * ch + 14, white = d >= 13 && d <= 15;
    var wk = white ? clamp(o.white - (d - 13) * 0.35) : 0;
    if (wk > 0) s += G(cx, cy, pop(wk), '<circle r="' + f(32 + Math.sin(t * 4 + d) * 2) + '" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="2.4"/>');
    s += T(ar(d), cx, cy + 12, 30, wk > 0 ? INK : INK, 800);
  }
  return s;
}

// ════════════════ المشاهد ════════════════
// 0: سما بالليل فوق المدينة، الهلال بيطلع، والنتيجة بتقلب من «٣٠ جمادى الآخرة» لـ«١ رجب»
shot(0, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = sky(t) + crescent(450, 230, 62, t, ease((u - 0.3) / 0.8), -20) + skyline(760, t);
  var fl = clamp((u - 1.6) / 0.5), nw = fl > 0.5;
  s += calBig(190, 640, 0.95, nw ? "١" : "٣٠", nw ? "رجب" : "جمادى الآخرة", nw ? "١٤٤٨ هـ" : "", nw ? 1 - (fl - 0.5) * 2 : fl * 2);
  if (nw) s += sparkle(190, 620, t, ease((u - 2.1) / 0.4), 6, 150);
  return s;
});
// 1: طب ليه رجب من الأشهر الحُرُم؟ وإيه اللي نعمله؟
shot(1, camMove([320, 540, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = sky(t) + crescent(330, 380, 110, t, 0.9, -20);
  s += qMark(470, 270, (u - 0.2) / 0.4, t);
  s += tag("الأشهر الحُرُم", 300, 640, (u - 0.6) / 0.4, "#2f6b4f", 36);
  s += tag("نعمل إيه؟", 320, 790, (u - 1.9) / 0.4, ORANGE, 34);
  return s;
});
// 2: السنة الهجري ١٢ شهر (العجلة بتتملي)
shot(2, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var n = clamp(u / 1.5) * 12;
  return paper() + wheel(t, { n: n, center: T(ar(Math.floor(n)), WX, WY + 26, 78, ORANGE, 900) }) + tag("السنة الهجري", 320, 200, (u - 0.1) / 0.4, INK, 30);
});
// 3: سورة التوبة: منها أربعة حرم
shot(3, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + mushaf(320, 790, 1.15, t, ease((u - 0.1) / 0.8));
  s += verseCard(100, ["إِنَّ عِدَّةَ ٱلشُّهُورِ عِندَ ٱللَّهِ ٱثۡنَا عَشَرَ شَهۡرًا", "فِي كِتَٰبِ ٱللَّهِ يَوۡمَ خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ", "مِنۡهَآ أَرۡبَعَةٌ حُرُمٌ"], 37, (u - 0.3) / 0.5, [INK, INK, MGREEN]);
  s += tag("سورة التوبة ٣٦", 320, 560, (u - 1.4) / 0.4, MGREEN, 26);
  return s;
});
// 4: الأربعة: ذو القعدة، ذو الحجة، المحرم… ورجب
var SAC = [10, 11, 0, 6];
function sacAt(u, times) { var a = []; SAC.forEach(function (i, k) { a[i] = ease((u - times[k]) / 0.3); }); return a; }
shot(4, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var a = sacAt(u, [0.6, 1.4, 2.1, 3.0]);
  return paper() + wheel(t, { sac: a, center: T(ar(SAC.filter(function (i) { return a[i] > 0.5; }).length), WX, WY + 26, 78, GREENS, 900) }) + tag("الأشهر الحُرُم", 320, 200, (u - 0.1) / 0.4, "#2f6b4f", 30);
});
// 5: تلاتة ورا بعض… ورجب لوحده في النص
shot(5, camMove([320, 560, 1.0], [320, 590, 1.0]), function (u, d, t) {
  var a = sacAt(9, [0, 0, 0, 0]), s = paper() + wheel(t, { sac: a, dim: ease((u - 1.4) / 0.4) * 0.6 });
  s += arcBracket(10, 12, WR2 + 34, ORANGE, ease((u - 0.1) / 0.8), t);
  s += tag("٣ ورا بعض", 320, 175, (u - 0.6) / 0.4, ORANGE, 28);
  s += ring(WX + Math.cos(wAng(6)) * 196, WY + Math.sin(wAng(6)) * 196, 78, t, ease((u - 1.5) / 0.6));
  s += tag("لوحده", 320, 950, (u - 1.9) / 0.4, "#2f6b4f", 32);
  return s;
});
// 6: رجب الفرد (الشهر بيطلع لوحده برا العجلة)
shot(6, camMove([320, 590, 1.0], [320, 620, 0.96]), function (u, d, t) {
  var a = sacAt(9, [0, 0, 0, 0]), s = paper() + wheel(t, { sac: a, dim: 0.6, pull: 6, pk: ease((u - 0.1) / 0.6) });
  s += tag("رجب الفرد", 320, 960, (u - 0.7) / 0.4, ORANGE, 40) + sparkle(320, 820, t, ease((u - 0.8) / 0.4), 5, 150);
  return s;
});
// 7: الترجيب = التعظيم
shot(7, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), w = clamp((u - 0.2) / 0.9), id = "rv" + (++CLIPN);
  s += '<clipPath id="' + id + '"><rect x="' + f(620 - 600 * w) + '" y="140" width="' + f(600 * w) + '" height="260"/></clipPath><g clip-path="url(#' + id + ')">' + T("الترجيب", 320, 330, 130, BLUE, 900) + '</g>';
  s += arrow(320, 400, 320, 560, INK, 6, ease((u - 1.1) / 0.4));
  var k = pop((u - 1.4) / 0.4);
  if (k > 0) s += G(320, 720, k, '<circle r="' + f(190 + Math.sin(t * 3) * 6) + '" fill="url(#glowO)" opacity=".55"/>' + T("التعظيم", 0, 40, 120, ORANGE, 900)) + sparkle(320, 700, t, k, 6, 230);
  return s;
});
// 8: العرب كانوا بيعظّموه قبل الإسلام: صحرا بالليل وخيام ونار
shot(8, camMove([320, 560, 1.06], [300, 560, 1.0]), function (u, d, t) {
  var s = sky(t) + crescent(470, 200, 56, t, 0.8, -20) + dunes(700);
  s += tent(150, 760, 1.2, "#b07f4e") + tent(470, 740, 0.95, "#9a6a3e") + fire(320, 860, 1.1, t);
  s += figure(230, 900, 0.75, t, "#c9b48d") + figure(410, 900, 0.75, t + 1, "#b9a27a");
  s += tag("قبل الإسلام", 320, 1000, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 9: فلا تظلموا فيهن أنفسكم
shot(9, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + mushaf(320, 790, 1.15, t, 1);
  s += verseCard(200, ["فَلَا تَظۡلِمُواْ فِيهِنَّ أَنفُسَكُمۡ"], 56, (u - 1.1) / 0.6, [MGREEN]);
  s += tag("عن الأشهر الحُرُم", 320, 130, (u - 0.2) / 0.4, INK, 26);
  return s;
});
// 10: الذنب أتقل… والطاعة أجرها أعظم
shot(10, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), dropP = ease((u - 0.3) / 0.5), hit = u > 0.8 && u < 1.0 ? 6 : 0;
  s += card(40, 200, 270, 640, "#f8f2e4") + card(330, 200, 270, 640, "#f8f2e4");
  s += T("الذنب", 175, 270, 40, ORANGE, 900) + T("الطاعة", 465, 270, 40, GREENS, 900);
  // الذنب: وزن تقيل بيقع
  s += R(70, 760, 210, 30, "#8a8070", 2.4, 4) + G(175, lerp(330, 640 + hit, dropP), 1, shape("M-60 0 L-80 120 L80 120 L60 0 Z", "#4a4440", true, 2.6) + R(-24, -24, 48, 30, "none", 0) + '<path d="M-24 0 C-24 -34 24 -34 24 0" stroke="' + INK + '" stroke-width="7" fill="none"/>' + T("×٢", 0, 84, 44, "#fff", 900));
  s += tag("أتقل", 175, 330, (u - 1.0) / 0.4, ORANGE, 30);
  // الطاعة: نجوم بتتجمع
  var nS = Math.floor(clamp((u - 1.6) / 1.4) * 9);
  for (var i = 0; i < nS; i++) s += star(400 + (i % 3) * 65, 720 - Math.floor(i / 3) * 70, 28 + Math.sin(t * 4 + i) * 3, "#f2c14e");
  s += tag("أعظم", 465, 330, (u - 2.0) / 0.4, GREENS, 30);
  return s;
});
// 11: طب نعمل إيه في رجب؟
shot(11, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + crescent(460, 260, 60, t, 0.6, -20) + qMark(320, 500 + Math.abs(Math.sin(t * 5)) * -20, (u - 0.1) / 0.4, t);
  s += tag("نعمل إيه؟", 320, 720, (u - 0.5) / 0.4, ORANGE, 40);
  return s;
});
// 12: مفيش عبادة مخصوصة لرجب جت في حديث صحيح
shot(12, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + hadithBook(320, 330, 1.0);
  s += tag("عبادة مخصوصة لرجب بس؟", 320, 620, (u - 0.2) / 0.4, INK, 28);
  s += crossMark(320, 515, 1.0, (u - 1.0) / 0.4);
  s += tag("مفيش حديث صحيح", 320, 820, (u - 1.8) / 0.4, ORANGE, 32);
  return s;
});
// 13: الصيام في الأشهر الحرم عموماً حاجة حلوة (فطار وقت المغرب)
shot(13, camMove([320, 560, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var sun = lerp(260, 420, clamp(u / 3)), s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#f3d9b0"/>' + '<circle cx="320" cy="' + f(sun) + '" r="80" fill="#e8843a" stroke="' + INK + '" stroke-width="2.4"/>' + dunes(430).replace(new RegExp(SAND, "g"), "#d9b27a");
  s += R(60, 700, 520, 34, "#9a6a3e", 2.6, 6) + R(90, 734, 24, 200, "#7a5230", 2.2) + R(526, 734, 24, 200, "#7a5230", 2.2);
  s += E(220, 690, 110, 20, "#e9dcc2", 2.4);
  for (var i = 0; i < 6; i++) s += dateFruit(160 + (i % 3) * 56, 672 - Math.floor(i / 3) * 18, 0.9, (i * 30) % 60 - 30);
  s += waterGlass(440, 660, 1.0, t);
  s += tag("صيام", 320, 160, (u - 0.6) / 0.4, GREENS, 40);
  return s;
});
// 14: الاتنين والخميس… والأيام البيض ١٣ و١٤ و١٥
shot(14, camMove([320, 560, 0.98], [320, 590, 1.0]), function (u, d, t) {
  var s = paper() + monthGrid(320, 420, t, { mon: ease((u - 0.2) / 0.4), thu: ease((u - 0.9) / 0.4), white: (u - 2.0) / 0.5 });
  s += tag("الأيام البيض", 320, 980, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 15: الاستغفار والصدقة وقراية القرآن
shot(15, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k1 = pop((u - 0.3) / 0.4), k2 = pop((u - 1.3) / 0.4), k3 = pop((u - 2.3) / 0.4);
  if (k1 > 0) s += G(160, 330, k1, tasbih(0, 0, 1.15, t) + T("استغفار", 0, 200, 32, GREENS, 900));
  if (k2 > 0) s += G(480, 330, k2, charityBox(0, 40, 1.15, t * 0.8) + T("صدقة", 0, 170, 32, BLUE, 900));
  if (k3 > 0) s += G(320, 760, k3, mushaf(0, 0, 0.75, t, 1, "سُورَةُ الفَاتِحَةِ") + T("قرآن", 0, 220, 32, ORANGE, 900));
  return s;
});
// 16: اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان
shot(16, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = sky(t, 40) + '<path d="M240 -200 L400 -200 L520 800 L120 800 Z" fill="#fff3c8" opacity="' + f(0.12 + 0.05 * Math.sin(t * 3)) + '"/>';
  s += duaHands(320, 720, 1.25, t);
  s += op((u - 0.6) / 0.5, card(50, 120, 540, 260, "#fbf4df") + T("اللهم بارك لنا", 320, 200, 40, INK, 900) + T("في رجب وشعبان", 320, 262, 40, INK, 900) + T("وبلّغنا رمضان", 320, 330, 40, GREENS, 900));
  return s;
});
// 17: سنده ضعيف… بس الدعاء بمعناه مفيهوش مشكلة
shot(17, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + card(50, 160, 540, 300, "#fbf4df") + T("اللهم بارك لنا", 320, 250, 40, INK, 900) + T("في رجب وشعبان", 320, 315, 40, INK, 900) + T("وبلّغنا رمضان", 320, 385, 40, GREENS, 900);
  s += tag("الحديث", 320, 140, 1, GREY, 24);
  s += stamp(330, 330, "سنده ضعيف", (u - 0.5) / 0.6);
  s += check(220, 700, (u - 2.0) / 0.4) + tag("الدعاء بمعناه", 400, 700, (u - 2.2) / 0.4, GREENS, 30);
  return s;
});
// 18: الإسراء والمعراج ٢٧ رجب؟ والعلما اختلفوا في تاريخه
shot(18, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = sky(t), bk = ease((u - 0.4) / 1.0);
  s += '<path d="M290 680 L350 680 L' + f(420 + Math.sin(t * 2) * 10) + ' ' + f(680 - 760 * bk) + ' L' + f(220 + Math.sin(t * 2) * 10) + ' ' + f(680 - 760 * bk) + ' Z" fill="#fff3c8" opacity="' + f(0.35 * bk) + '"/>';
  s += mosque(320, 820, 1.0, t, { dome: SILVER, wall: "#e6d8bd", lit: 1 }) + R(-600, 820, 1840, 600, NAVYD, 2.4);
  s += tag("المسجد الأقصى", 320, 900, (u - 0.6) / 0.4, INK, 26);
  var k = (u - 1.8) / 0.4;
  if (k > 0) s += calBig(170, 260, 0.62 * pop(k), "٢٧", "رجب", "", 0);
  s += qMark(470, 260, (u - 3.6) / 0.4, t) + tag("العلماء اختلفوا", 320, 470, (u - 4.0) / 0.4, ORANGE, 28);
  return s;
});
// 19: من بكرة… رمضان فاضل عليه حوالي شهرين
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), pts = [[490, 300], [320, 300], [150, 300]], nm = ["رجب", "شعبان", "رمضان"];
  for (var i = 0; i < 3; i++) { var k = pop((u - 0.2 - i * 0.5) / 0.4); if (k > 0) s += G(pts[i][0], pts[i][1], k, circle(0, 0, 62, i === 2 ? "#f3dc9a" : BONE, false, 2.6) + crescent(-4, 0, 30, t, 0, -20) + T(nm[i], 0, 108, 30, i === 2 ? ORANGE : INK, 900)); }
  s += arrow(420, 300, 392, 300, INK, 4, ease((u - 0.6) / 0.3)) + arrow(250, 300, 222, 300, INK, 4, ease((u - 1.1) / 0.3));
  s += fanous(320, 640, 1.1, t, (u - 1.0) / 0.5);
  s += nb("≈ " + ar(counter(u, 1.2, 2.8, 0, 59)) + " يوم", 320, 900, (u - 1.2) / 0.4, 26);
  return s;
});
// 20: رجب الزرع… شعبان السقي… رمضان الحصاد
shot(20, camMove([320, 540, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), ts = [0.9, 2.3, 3.6], nm = ["رجب: الزرع", "شعبان: السقي", "رمضان: الحصاد"], cl = [OLIVE, BLUE, ORANGE];
  for (var i = 0; i < 3; i++) {
    var y = 100 + i * 300, k = pop((u - ts[i] + 0.5) / 0.4); if (k <= 0) continue;
    var act = u > ts[i] - 0.5 && (i === 2 || u < ts[i + 1] - 0.5);
    s += G(320, y + 130, k, G(-320, -y - 130, 1, card(40, y, 560, 270, act ? "#fff6dc" : "#f8f2e4") + T(nm[i], 430, y + 70, 34, cl[i], 900) +
      plant(190, y + 225, 0.85, i === 0 ? clamp((u - ts[0] + 0.3) / 1) * 0.15 : i === 1 ? 0.25 + clamp((u - ts[1] + 0.4) / 1.2) * 0.45 : 1, t) +
      (i === 0 ? G(330, y + 140, 1, E(0, 0, 14, 9, "#c9a26a", 2) , 0) : i === 1 ? wateringCan(330, y + 150, 0.7, t, 1) : sickle(440, y + 210, 0.7, t))));
  }
  return s;
});
// 21: وتابعنا عشان نكمّل مع بعض لحد رمضان: كارت الصفحة والإيد بتدوس «متابعة»
shot(21, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var pr = u > 1.2, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - 0.4) / 0.8) - ease((u - 1.5) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > 1.1 && u < 1.3 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - 1.2) / 0.4), 6, 170);
  s += tag("مع بعض لحد رمضان", 320, 1000, (u - 1.8) / 0.4, ORANGE, 26);
  return s;
});
