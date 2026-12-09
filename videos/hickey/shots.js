// ليه الست ممكن تزعل من حاجة إنت شايفها تافهة: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// الست (mom: شعر كعكة وفستان مستردة بأكمام زرقا) وزيزو (قميص أزرق). الكوباية (cupS) للسطور 8–11، وقطاع الدماغ (brainSec + acc) للسطور 13–17.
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

// ════════════════ المشاهد ════════════════
// الصالة (room): الأرض y = 900. الست شمال (وشها لليمين) وزيزو يمين (وشه للشمال).
// قلب بيتكسر نصين: c من 0 لـ1
function brokenHeart(x, y, s, c, t) {
  if (c < 0.02) return heart(x, y, s * (1 + 0.06 * Math.sin(t * 7)), "#e05a6a");
  var o = c * 14, r = c * 18, L = "M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 L-4 -6 L3 2 L-3 10 Z", Rr = "M0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 L-3 10 L3 2 L-4 -6 Z";
  var g = G(-o, o * 0.4, 1, shape(L, "#e05a6a", false, 2.4), -r) + G(o, o * 0.4, 1, shape(Rr, "#e05a6a", false, 2.4), r);
  return G(x, y + c * 20, s * (1 + 0.06 * Math.sin(t * 7) * (1 - c)), g);
}

// ══ إضافات فيديو خرطوم المكنسة ══
var VAC = "#c4532c", VACD = "#9e3f20", HOSE = "#6f7f8c", WAND = "#b9c0c6", MARK = "#c2394a";
// من إحداثيات جسم زيزو (local) للعالم، مع الميل حوالين الوسط (0,-250)
function zw(x, y, s, lean, lx, ly) { var a = lean * Math.PI / 180, dx = lx, dy = ly + 250; return [x + s * (dx * Math.cos(a) - dy * Math.sin(a)), y + s * (dx * Math.sin(a) + dy * Math.cos(a) - 250)]; }
function wz(x, y, s, lean, wx, wy) { var a = -lean * Math.PI / 180, dx = (wx - x) / s, dy = (wy - y) / s + 250; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a) - 250]; }
// خرطوم مرن بحلقات
function hoseS(P, w) { var d = smooth(P); return tube(P, w, HOSE) + '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w - 3) + '" fill="none" stroke-dasharray="2.2 8" opacity=".45"/>' + '<path d="' + d + '" stroke="#fff" stroke-width="2" fill="none" opacity=".25" transform="translate(-2 -4)"/>'; }
// المكنسة (العلبة على الأرض) من الجنب، المدخل على الشمال
function vacuum(x, y, s, t, on) {
  var v = on ? Math.sin(t * 40) * 1.6 : 0, g = "";
  g += E(-56, -14, 22, 22, "#2b2d33", 2.4) + circle(-56, -14, 8, GREY, false, 1.6) + E(70, -14, 22, 22, "#2b2d33", 2.4) + circle(70, -14, 8, GREY, false, 1.6);
  g += shape("M-90 -30 C-96 -100 -60 -130 0 -130 C70 -130 110 -110 110 -60 L110 -30 Z", VAC, true, 2.6);
  g += shape("M-40 -128 C-30 -170 50 -170 60 -128", "none", false, 8) + '<path d="M-40 -128 C-30 -170 50 -170 60 -128" stroke="#3b3f46" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += R(-20, -100, 70, 34, "#f4efe0", 2, 8) + circle(-2, -83, 7, on ? "#7ccf6a" : GREY, false, 1.6) + R(14, -90, 26, 12, "#2b2d33", 0, 3);
  g += R(-104, -82, 22, 34, VACD, 2.4, 6);
  // سلك الكهربا
  g += '<path d="M110 -40 C150 -40 160 -10 200 -6" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  if (on) for (var i = 0; i < 3; i++) { var p = wrap(t * 2 + i / 3, 0, 1); g += op(1 - p, '<path d="M' + f(118 + p * 40) + ' ' + f(-100 - i * 14) + ' q8 -6 16 0" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  return G(x + v, y, s, g);
}
// سرير ورا زيزو
function bed(x, y, s) {
  var g = R(-300, -150, 26, 150, "#8a6a3e", 2.4, 6) + R(-290, -70, 560, 46, "#b98a54", 2.4, 6) + R(-286, -24, 16, 24, "#8a6a3e", 2) + R(244, -24, 16, 24, "#8a6a3e", 2);
  g += shape("M-276 -70 L262 -70 L262 -102 C200 -110 -200 -110 -276 -102 Z", "#f8f2e4", false, 2.4) + E(-220, -114, 56, 22, "#fbf8ee", 2.4);
  g += shape("M-80 -104 C0 -120 160 -118 262 -104 L270 -40 L-60 -40 Z", "#8fb3cf", true, 2.4);
  return G(x, y, s, g);
}
// شمس الصبح من الشباك
function sunWin(t) { return '<circle cx="475" cy="330" r="' + f(170 + 8 * Math.sin(t * 1.5)) + '" fill="url(#glowW)" opacity=".8"/>' + circle(520, 280, 30, "#f2c14e", false, 2) ; }
// علامة الشفط على الرقبة: k ظهور، t نبض
function hickey(x, y, s, t, k, rot) { if (k <= 0) return ""; var p = 1 + 0.08 * Math.sin(t * 7); return G(x, y, s * pop(k) * p, E(0, 0, 13, 17, MARK, 1.6, ' opacity=".9"') + E(-3, -3, 5, 7, "#e0647a", 0, ' opacity=".7"') + circle(5, 7, 2.2, "#8e2234", false, 0) + circle(-6, 6, 1.8, "#8e2234", false, 0), rot || 0); }
// خطوط حركة قصيرة حوالين نقطة
function shakeLines(x, y, t, k, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.3, j = 0.6 + 0.4 * Math.sin(t * 18 + i * 2); s += op(k * j, line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 22 * j), y + Math.sin(a) * (r + 22 * j), INK, 3)); } return s; }
// انفجار «بلوب»
function burst(x, y, p) { if (p <= 0 || p >= 1) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - p, line(x + Math.cos(a) * (20 + 50 * p), y + Math.sin(a) * (20 + 50 * p), x + Math.cos(a) * (40 + 80 * p), y + Math.sin(a) * (40 + 80 * p), ORANGE, 5)); } return s; }

// 0: لقطة قريبة جدًا (زي المرجع): جنب الرقبة مالي الكادر، بوز خرطوم المكنسة لازق وبيشفط، وإيده بتشده… يتخلع ويسيب علامة
var POP0 = 0.6, PX = 330, PY = 560;
function neckBg() {
  var s = R(-200, -200, 1040, 1445, "url(#hkBg)", 0, 0) + '<rect x="-200" y="-200" width="1040" height="1445" fill="url(#hkGrid)"/>';
  // الجلد: الوش من فوق والرقبة لحد الياقة
  var SK = "M-200 -200 L470 -200 C520 60 600 200 590 268 C580 300 548 312 520 318 C548 460 572 660 612 870 L-200 870 Z";
  s += '<path d="' + SK + '" fill="url(#hkSkin)" stroke="' + INK + '" stroke-width="2.6"/>';
  // ضل تحت الفك وخط الفك
  s += clipD(SK, '<path d="M60 250 C220 280 400 300 520 318 L540 420 C400 390 200 360 40 330 Z" fill="url(#hkJaw)" filter="url(#soft)"/>' +
    '<path d="M150 260 C260 400 400 620 520 870" stroke="#b47456" stroke-width="40" fill="none" opacity=".25" filter="url(#soft)"/>' +
    '<path d="M190 250 C300 400 430 620 560 870" stroke="#f3c6aa" stroke-width="14" fill="none" opacity=".35" filter="url(#soft2)"/>');
  s += '<path d="M60 250 C220 280 400 300 520 318" stroke="#8a5038" stroke-width="3" fill="none" opacity=".6"/>';
  // تفاحة آدم وخط الزور
  s += '<path d="M548 470 C566 500 568 540 556 566" stroke="#8a5038" stroke-width="3" fill="none" opacity=".55"/>';
  // الودن والشعر
  s += E(110, 160, 46, 70, "#d58f6e", 2.4) + '<path d="M98 112 C138 120 146 190 112 214 C96 196 106 160 92 140" stroke="#8a5038" stroke-width="4" fill="none"/>';
  s += shape("M-200 -200 L180 -200 C170 -60 120 60 40 90 C0 104 -60 110 -200 120 Z", "#2f2a26", false, 2.4) + '<path d="M120 -150 C110 -60 70 30 10 70" stroke="#4a423c" stroke-width="3" fill="none"/>';
  // مسام وشعر دقن خفيف
  for (var i = 0; i < 70; i++) { var x = 40 + hash(i) * 520, y = 300 + hash(i + 50) * 540; if (x > 520 + (y - 318) * 0.32) continue; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1 + hash(i + 9) * 1.4) + '" fill="#9a5c44" opacity=".35"/>'; }
  for (var j = 0; j < 40; j++) { var x2 = 260 + hash(j + 200) * 300, y2 = 40 + hash(j + 300) * 250; if (x2 > 470 + y2 * 0.4) continue; s += line(x2, y2, x2 + 3, y2 + 5, "#5a4030", 1.6, ' opacity=".45"'); }
  // ياقة التيشيرت
  s += shape("M-200 880 C100 830 420 836 640 870 L840 1245 L-200 1245 Z", "url(#hkShirt)", false, 2.6) + '<path d="M-200 880 C100 830 420 836 640 870 L644 910 C420 878 100 872 -200 920 Z" fill="#2f78bf" stroke="' + INK + '" stroke-width="2.2"/><path d="M-200 880 C100 830 420 836 640 870 L644 910 C420 878 100 872 -200 920 Z" fill="url(#hkRib)"/>';
  return s;
}
// البوز والعصاية والإيد: A = بُق البوز، ang اتجاه العصاية (لليمين)
function wandHand(A, ang, t, grip) {
  var dx = Math.cos(ang), dy = Math.sin(ang), deg = ang * 180 / Math.PI, s = "";
  // الدراع جاي من تحت يمين
  var Hd = [A[0] + dx * 230, A[1] + dy * 230];
  s += '<path d="M' + f(Hd[0] + 10) + ' ' + f(Hd[1] + 30) + ' C' + f(Hd[0] + 40) + ' ' + f(Hd[1] + 160) + ' ' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 300) + ' ' + f(Hd[0] + 140) + ' ' + f(Hd[1] + 600) + '" stroke="' + INK + '" stroke-width="96" fill="none" stroke-linecap="round"/><path d="M' + f(Hd[0] + 10) + ' ' + f(Hd[1] + 30) + ' C' + f(Hd[0] + 40) + ' ' + f(Hd[1] + 160) + ' ' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 300) + ' ' + f(Hd[0] + 140) + ' ' + f(Hd[1] + 600) + '" stroke="#d99a78" stroke-width="90" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(Hd[0] + 50) + ' ' + f(Hd[1] + 240) + ' C' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 380) + ' ' + f(Hd[0] + 110) + ' ' + f(Hd[1] + 500) + ' ' + f(Hd[0] + 150) + ' ' + f(Hd[1] + 700) + '" stroke="' + INK + '" stroke-width="128" fill="none"/><path d="M' + f(Hd[0] + 50) + ' ' + f(Hd[1] + 240) + ' C' + f(Hd[0] + 80) + ' ' + f(Hd[1] + 380) + ' ' + f(Hd[0] + 110) + ' ' + f(Hd[1] + 500) + ' ' + f(Hd[0] + 150) + ' ' + f(Hd[1] + 700) + '" stroke="url(#hkShirt)" stroke-width="122" fill="none"/>';
  // العصاية المعدن
  var g = R(90, -22, 700, 44, "url(#hkMetal)", 2.6, 22) + line(110, -12, 780, -12, "#fff", 3, ' opacity=".7"');
  // البوز الكاوتش
  g += shape("M-6 -46 C-10 -20 -10 20 -6 46 L60 34 C80 30 96 26 110 24 L110 -24 C96 -26 80 -30 60 -34 Z", "url(#hkRubber)", false, 2.6) + '<path d="M8 -36 L60 -26" stroke="#7a7f86" stroke-width="3" opacity=".7"/>' + E(-4, 0, 9, 46, "#151619", 2.4);
  s += G(A[0], A[1], 1, g, deg);
  // القبضة ملفوفة على العصاية
  var fist = shape("M-40 -46 C-10 -64 40 -62 62 -40 L66 40 C40 64 -10 62 -40 48 Z", "#e2a584", false, 2.6);
  for (var i = 0; i < 4; i++) fist += '<path d="M' + (-28 + i * 24) + ' -50 C' + (-34 + i * 24) + ' -10 ' + (-34 + i * 24) + ' 20 ' + (-26 + i * 24) + ' 50" stroke="#9a5c44" stroke-width="2.6" fill="none"/>';
  fist += shape("M-44 -20 C-70 -30 -78 -2 -60 10 C-50 16 -40 14 -34 8 Z", "#e2a584", false, 2.4) + '<path d="M-56 -12 q6 2 8 8" stroke="#9a5c44" stroke-width="2" fill="none"/>';
  s += G(Hd[0], Hd[1], 1, fist, deg + (grip ? Math.sin(t * 16) * 2 : 0));
  return s;
}
shot(0, function (u, d) {
  var k = ease((u - d * POP0 - 0.2) / 0.9);
  return [lerp(330, PX + 20, k), lerp(522, PY - 30, k), lerp(1.0, 1.45, k) + 0.03 * (u / d)];
}, function (u, d, t) {
  var popU = d * POP0, after = u > popU, pa = clamp((u - popU) / 0.6);
  var s = neckBg();
  var ang = (8 + 2 * Math.sin(t * 9)) * Math.PI / 180, tug = after ? 0 : 6 * Math.sin(t * 15) + 4;
  // الجلد المسحوب جوه البوز + تجاعيد حواليه
  if (!after) {
    var pz = 1 + 0.06 * Math.sin(t * 15);
    s += '<ellipse cx="' + f(PX + 6) + '" cy="' + f(PY) + '" rx="' + f(70 * pz) + '" ry="' + f(86 * pz) + '" fill="url(#hkBruise)" opacity="' + f(0.25 + 0.25 * clamp(u / 2)) + '"/>';
    for (var i = 0; i < 9; i++) { var a = -1.4 + i * 0.35, r0 = 60, r1 = 92 + 8 * Math.sin(t * 15 + i); s += '<path d="M' + f(PX + Math.cos(a + 3.14) * r1) + ' ' + f(PY + Math.sin(a + 3.14) * r1) + ' Q' + f(PX + Math.cos(a + 3.2) * (r0 + 12)) + ' ' + f(PY + Math.sin(a + 3.2) * (r0 + 12)) + ' ' + f(PX + Math.cos(a + 3.14) * r0) + ' ' + f(PY + Math.sin(a + 3.14) * r0) + '" stroke="#9a5c44" stroke-width="2.2" fill="none" opacity=".55"/>'; }
    // حلقات الشفط
    for (var q = 0; q < 3; q++) { var p = wrap(t * 1.6 + q / 3, 0, 1); s += '<ellipse cx="' + f(PX) + '" cy="' + f(PY) + '" rx="' + f(120 - 60 * p) + '" ry="' + f(150 - 75 * p) + '" fill="none" stroke="#fff" stroke-width="3" opacity="' + f(0.5 * p) + '"/>'; }
    s += '<ellipse cx="' + f(PX + 10 + tug * 0.6) + '" cy="' + f(PY) + '" rx="' + f(22 + tug * 0.8) + '" ry="46" fill="url(#hkPull)" stroke="' + INK + '" stroke-width="2"/>';
  }
  // العلامة بعد الخلع
  if (after) {
    var bk = pop((u - popU - 0.05) / 0.5), pb = 1 + 0.04 * Math.sin(t * 6);
    if (bk > 0) {
      s += G(PX + 8, PY, bk * pb, '<ellipse cx="0" cy="0" rx="62" ry="80" fill="url(#hkBruise)"/>');
      for (var m = 0; m < 26; m++) { var aa = hash(m + 400) * 6.283, rr = 12 + hash(m + 500) * 40; s += circle(PX + 8 + Math.cos(aa) * rr * 0.8 * bk, PY + Math.sin(aa) * rr * bk, 0.9 + hash(m) * 1.1, "#7a1428", false, 0).replace("/>", ' opacity=".7"/>'); }
    }
  }
  // البوز والإيد: قبل الخلع بيترعشوا مع الشد، بعده بيطيروا لليمين
  var off = after ? ease(pa) * 260 : tug, A = [PX + 6 + Math.cos(ang) * off, PY + Math.sin(ang) * off - (after ? 40 * Math.sin(Math.PI * pa) : 0)];
  s += wandHand(A, ang + (after ? 0.25 * ease(pa) : 0), t, !after);
  if (!after) {
    s += shakeLines(PX + 140, PY - 10, t, ease(u / 0.5), 90);
    s += tag("شفففط", 470, 400, (u - 0.4) / 0.4, ORANGE, 28);
  }
  s += burst(PX + 6, PY, (u - popU) / 0.5) + (u < popU + 1.1 ? tag("بلوب!", PX + 170, PY - 150, (u - popU) / 0.3, ORANGE, 32) : "");
  s += op(u > popU && u < popU + 0.12 ? 0.5 : 0, R(-400, -300, 1440, 1600, "#fffbe8", 0, 0));
  if (u > d - 1.4) s += ring(PX + 8, PY, 100, t, ease((u - (d - 1.6)) / 0.6)) + qMark(PX + 160, PY - 140, (u - (d - 1.4)) / 0.4, t);
  return s;
});
shot(1, camPush(320, 500, 1, 1.05), function (u, d, t) { return paper(); });
