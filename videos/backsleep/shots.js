// النوم على الضهر بعد العلاقة والحمل: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// الجسم من جوه على رسمة واحدة: قطاع أمامي للحوض (womb): المهبل وعنق الرحم والرحم والأنابيب والمبايض. الأوضة بالست استايل ٢ (mama).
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
function WOODL() { return "#c9a77a"; }
function cal(x, y, txt, k, sc) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (sc || 1)) + ')">' + R(-80, -80, 160, 160, BONE, 2.4, 6) + R(-80, -80, 160, 40, ORANGE, 2.4, 6) + '<circle cx="-40" cy="-80" r="6" fill="' + INK + '"/><circle cx="40" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 36, txt.length > 4 ? 30 : 42, INK, 900) + '</g>'; }
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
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
function hourglass(x, y, s, p, t) { var top = 1 - p, g = R(-46, -84, 92, 12, "#b98a54", 2.4, 4) + R(-46, 72, 92, 12, "#b98a54", 2.4, 4) + shape("M-36 -72 L36 -72 L4 0 L36 72 L-36 72 L-4 0 Z", "#eef6f8", false, 2.4);
  g += shape("M" + f(-30 * top) + " " + f(-6 - 50 * top) + " L" + f(30 * top) + " " + f(-6 - 50 * top) + " L0 -4 Z", "#e8c070", false, 1.4) + shape("M" + f(-32 * p) + " 70 L" + f(32 * p) + " 70 L0 " + f(70 - 50 * p) + " Z", "#e8c070", false, 1.4) + line(0, -4, 0, 70, "#e8c070", 2, ' stroke-dasharray="3 5" stroke-dashoffset="' + f(-t * 30) + '"'); return G(x, y, s, g, Math.sin(t * 2) * 3); }
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 6, y - p * 70, 22 + i * 6, BLUE, 900)); } return s; }
// ══════════════ إضافات فيديو النوم على الضهر ══════════════
var MILK = "#fbfaf2", MUSCLE = "#e2a596", CAV = "#f7e6dc", LINING = "#c0605a", PERI = "#d99a8c", TISSUE = "#f4e2d6", MUCUS = "#d8eef5", GEL = "#f3f1e6", EGGC = "#f6e7c8",
    WALLN = "#e9dcc2", FLOORN = "#cdb48e", BEDW = "#a97c50", SHEETC = "#cfe0e8", PILLOW = "#f8f2e4", GREEN = "#4f9a6a";

// ══ الحيوان المنوي: راس بيضاوي وديل متموج، ang = اتجاه الحركة (راديان) ══
function sperm(x, y, ang, t, seed, s) {
  s = s || 1; var P = [[0, 0]], w = t * 14 + seed * 2.1;
  for (var i = 1; i <= 8; i++) P.push([-i * 5, Math.sin(w - i * 0.9) * (1 + i * 0.45)]);
  var d = smooth(P);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang * 57.2958) + ') scale(' + f(s) + ')"><path d="' + d + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + E(6, 0, 8, 5.4, MILK, 1.8) + '</g>';
}
// ══ قطاع الحوض من قدام (رسم ناعم من غير زوايا) ══
var UT = "M320 252 C392 250 450 282 452 338 C455 410 420 500 380 568 C366 592 362 612 364 640 C366 690 372 730 362 762 C354 782 338 790 320 790 C302 790 286 782 278 762 C268 730 274 690 276 640 C278 612 274 592 260 568 C220 500 185 410 188 338 C190 282 248 254 320 252 Z";
var ENDO = "M244 332 C268 318 300 328 320 334 C340 328 372 318 396 332 C406 340 402 356 394 374 C376 420 354 484 338 558 C334 578 332 600 332 620 C332 690 332 740 330 790 L310 790 C308 740 308 690 308 620 C308 600 306 578 302 558 C286 484 264 420 246 374 C238 356 234 340 244 332 Z";
var CAVD = "M256 342 C276 332 302 338 320 343 C338 338 364 332 384 342 C390 350 386 362 380 376 C364 420 346 480 333 552 C330 572 328 596 328 620 C328 690 328 740 327 790 L313 790 C312 740 312 690 312 620 C312 596 310 572 307 552 C294 480 276 420 260 376 C254 362 250 350 256 342 Z";
var VAG = "M266 730 C248 764 254 840 264 910 C268 950 270 975 272 992 Q320 1004 368 992 C370 975 372 950 376 910 C386 840 392 764 374 730 C358 708 282 708 266 730 Z";
var VAGL = "M286 762 C276 804 280 872 290 932 C292 962 294 980 294 992 Q320 1000 346 992 C346 980 348 962 350 932 C360 872 364 804 354 762 C344 744 296 744 286 762 Z";
var PELV = "M40 250 C40 170 90 120 170 120 L470 120 C550 120 600 170 600 250 L600 690 C600 830 520 930 420 945 L220 945 C120 930 40 830 40 690 Z";
function X(m, x) { return m > 0 ? 640 - x : x; }
// خط نص الأنبوبة (من الرحم للطرف) وعرضها
var TC = [[204, 306], [174, 288], [144, 276], [116, 274], [92, 284]], TW = [7, 8, 10, 15, 20];
function tubeP(m) { return [[X(m, 300), 410], [X(m, 262), 352], [X(m, 230), 322]].concat(TC.map(function (q) { return [X(m, q[0]), q[1]]; })); }
function tubeSide(m, t) {
  var C = TC.map(function (q) { return [X(m, q[0]), q[1]]; }), A = [], B = [], s = "";
  for (var i = 0; i < C.length; i++) { var p0 = C[Math.max(0, i - 1)], p1 = C[Math.min(C.length - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; A.push([C[i][0] + nx * TW[i], C[i][1] + ny * TW[i]]); B.unshift([C[i][0] - nx * TW[i], C[i][1] - ny * TW[i]]); }
  var e = C[C.length - 1];
  // الأهداب: أصابع ناعمة حوالين فتحة الأنبوبة
  for (var j = 0; j < 7; j++) { var a = (40 + j * 26 + Math.sin(t * 1.6 + j) * 5) * Math.PI / 180, ax = Math.cos(a) * (m > 0 ? 1 : -1), ay = Math.sin(a), cx = e[0] + ax * 22, cy = e[1] + ay * 22; s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="15" ry="6.5" transform="rotate(' + f(Math.atan2(ay, ax) * 57.3) + ' ' + f(cx) + ' ' + f(cy) + ')" fill="' + MUSCLE + '" stroke="' + INK + '" stroke-width="1.8"/>'; }
  s += circle(e[0], e[1], 20, MUSCLE, false, 2.4) + '<path d="' + smooth(A) + ' ' + smooth(B).replace("M", "L") + ' Z" fill="' + MUSCLE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="17.6" fill="' + MUSCLE + '"/>';
  s += '<path d="' + smooth(C) + '" stroke="' + CAV + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + E(e[0], e[1] + 2, 6, 8, "#e6918a", 1.2);
  // المبيض والرباط بتاعه
  var ox = X(m, 112), oy = 372;
  s += '<path d="M' + X(m, 150) + ' 378 C' + X(m, 176) + ' 392 ' + X(m, 200) + ' 390 ' + X(m, 216) + ' 372" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M' + X(m, 150) + ' 378 C' + X(m, 176) + ' 392 ' + X(m, 200) + ' 390 ' + X(m, 216) + ' 372" stroke="#ecc7b4" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  s += E(ox, oy, 40, 26, "#ecc7b4", 2.4) + '<ellipse cx="' + ox + '" cy="' + oy + '" rx="40" ry="26" fill="url(#hatch)" opacity=".5"/>' + circle(X(m, 100), 364, 7, BONE, false, 1.4) + circle(X(m, 124), 378, 5, BONE, false, 1.2) + circle(X(m, 128), 360, 3.5, BONE, false, 1);
  return s;
}
// ألياف العضلة: خطوط ناعمة جوه جدار الرحم
function fibers() { var d = ["M214 330 C220 420 262 500 292 560", "M426 330 C420 420 378 500 348 560", "M262 274 C300 262 340 262 378 274", "M232 300 C226 380 270 470 300 540", "M408 300 C414 380 370 470 340 540", "M286 600 C288 680 290 730 296 770", "M354 600 C352 680 350 730 344 770"]; return d.map(function (q) { return '<path d="' + q + '" stroke="#c98478" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55"/>'; }).join(""); }
// مسار السباحة: من تحت المهبل → عنق الرحم → جوه الرحم → الأنبوبة (m = -1 شمال، 1 يمين)
function pathP(m) { return [[320, 960], [322, 880], [320, 800], [320, 700], [320, 610], [318, 520]].concat(tubeP(m)); }
function widthAt(y) { return y > 790 ? 24 : y > 590 ? 3 : y > 345 ? 26 : 3; }
// سرب: prog(i) = مكان الحيوان المنوي من 0 لـ1 على المسار
function swarm(t, n, prog, o) {
  o = o || {}; var s = "";
  for (var i = 0; i < n; i++) {
    var m = i % 2 ? 1 : -1, P = pathP(m), p = clamp(prog(i));
    var a = along(P, p), b = along(P, Math.min(1, p + 0.01)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (p >= 1) ang = Math.atan2(a[1] - 290, a[0] - 320) + 3.14;
    var w = widthAt(a[1]) * (o.spread == null ? 1 : o.spread), j = (hash(i * 3.7) - 0.5) * 2 * w + Math.sin(t * 3 + i) * 2;
    var nx = -Math.sin(ang), ny = Math.cos(ang);
    if (p <= 0.001) { ang = -1.57 + (hash(i) - 0.5) * 1.6 + Math.sin(t * 2 + i) * 0.3; j = (hash(i * 3.7) - 0.5) * 60; a = [320, 940 - hash(i * 5.1) * 70]; nx = 1; ny = 0; }
    s += sperm(a[0] + nx * j, a[1] + ny * j, ang, t, i, o.s || 0.8);
  }
  return s;
}
// o: mucus, channels, contract, gel, liq, egg, bg (0 = من غير النسيج اللي حوالين)
function womb(t, o) {
  o = o || {}; var s = "";
  s += op(o.bg == null ? 1 : o.bg, '<path d="' + PELV + '" fill="' + TISSUE + '" stroke="' + PERI + '" stroke-width="10"/><path d="' + PELV + '" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="' + PELV + '" fill="url(#hatch)" opacity=".3"/>');
  var c = (o.contract || 0) * (0.5 + 0.5 * Math.sin(t * 5)), sc = 1 - 0.045 * c;
  s += shape(VAG, "#efcdbf", true, 2.4) + '<path d="' + VAGL + '" fill="#f7e3d8" stroke="#d9a796" stroke-width="2"/>';
  for (var r = 0; r < 6; r++) { var ry = 820 + r * 28; s += '<path d="M' + f(292 + r * 0.6) + ' ' + ry + ' q10 -6 20 0 M' + f(328 - r * 0.6) + ' ' + ry + ' q10 -6 20 0" stroke="#d9a796" stroke-width="2" fill="none" stroke-linecap="round"/>'; }
  var g = tubeSide(-1, t) + tubeSide(1, t) + shape(UT, MUSCLE, false, 3) + '<path d="' + UT + '" fill="url(#hatch)" opacity=".35"/>' + fibers() + '<path d="' + ENDO + '" fill="#e6918a" stroke="' + INK + '" stroke-width="1.6" opacity=".95"/><path d="' + CAVD + '" fill="' + CAV + '" stroke="' + LINING + '" stroke-width="2"/>';
  if (o.contract) for (var k = 0; k < 2; k++) { var q = wrap(t * 0.9 + k / 2, 0, 1); g += op(o.contract * Math.sin(q * Math.PI), arrow(k ? 380 : 260, 560 - q * 120, k ? 350 : 290, 500 - q * 140, ORANGE, 5, 1)); }
  s += '<g transform="translate(320 500) scale(' + f(sc) + ' ' + f(1 - 0.02 * c) + ') translate(-320 -500)">' + g + '</g>';
  if (o.mucus) {   // إفرازات رفيعة بتمط: خطوط متموجة جوه القناة
    var mk = clamp(o.mucus), ms = "";
    for (var i = 0; i < 4; i++) { var xx = 313 + i * 5, d = "M" + f(xx) + " 600"; for (var y = 615; y <= 800; y += 15) d += " L" + f(xx + Math.sin(y * 0.06 + t * 2 + i) * 2.5) + " " + y; ms += '<path d="' + d + '" stroke="' + (o.channels ? BLUE : "#9cc7d8") + '" stroke-width="' + (o.channels ? 2.4 : 1.8) + '" fill="none" opacity=".85"/>'; }
    s += op(mk, '<rect x="309" y="592" width="22" height="206" rx="11" fill="' + MUCUS + '" opacity=".8"/>' + ms);
  }
  if (o.gel) {   // السائل المنوي: كتلة بتحمي، وبعدين بتسيح وتنزل
    var lq = clamp(o.liq || 0), gr = 1 - 0.55 * lq;
    s += op(o.gel, '<ellipse cx="320" cy="' + f(830 + lq * 40) + '" rx="' + f(22 * gr + 4) + '" ry="' + f(40 * gr + 4) + '" fill="' + GEL + '" stroke="' + INK + '" stroke-width="2" opacity=".92"/><ellipse cx="310" cy="' + f(815 + lq * 40) + '" rx="8" ry="14" fill="#fff" opacity=".7"/>');
    if (lq > 0) for (var j = 0; j < 4; j++) { var p = wrap(t * 0.6 + j / 4, 0, 1); s += op(lq * Math.sin(p * Math.PI), dropS(312 + (j % 2) * 16, 870 + p * 110, 0.32, GEL)); }
  }
  if (o.egg) { var ex = 140, ey = 276, eg = clamp(o.egg); s += op(eg, '<circle cx="' + ex + '" cy="' + ey + '" r="' + f(34 + Math.sin(t * 3) * 3) + '" fill="url(#glowW)"/>' + circle(ex, ey, 19, "#f3d39a", false, 2) + circle(ex, ey, 13, EGGC, false, 1.6) + circle(ex + 2, ey - 1, 4.5, "#d9a85a", false, 1)); }
  return s;
}
// تدوير الرسمة كلها حوالين (320, 522)
function rot(a, inner) { return '<g transform="rotate(' + f(a) + ' 320 522)">' + inner + '</g>'; }

// ══ الأوضة بالليل: السرير يمين ولازق في الحيطة ══ المرتبة فوق y = 720
var MT = 720;
function bedroom(t, o) {
  o = o || {}; var s = R(-400, -300, 1440, 1210, WALLN, 0, 0) + '<rect x="-400" y="-300" width="1440" height="1210" fill="url(#grid)" opacity=".45"/>';
  s += R(60, 230, 200, 230, "#33405a", 3, 6) + circle(200, 290, 26, "#f2e3a8", false, 2) + circle(212, 282, 22, "#33405a", false, 0) + line(160, 230, 160, 460, INK, 3) + line(60, 345, 260, 345, INK, 3) + R(50, 452, 220, 16, "#c9a77a", 2.4, 4);
  for (var i = 0; i < 6; i++) s += op(0.4 + 0.6 * Math.abs(Math.sin(t * (1 + hash(i)) + i)), circle(80 + hash(i + 2) * 70, 250 + hash(i + 5) * 80, 2, "#fff", false, 0));
  s += R(-400, 900, 1440, 400, FLOORN, 0, 0) + '<rect x="-400" y="900" width="1440" height="400" fill="url(#hatch)" opacity=".5"/>' + line(-400, 900, 1040, 900, INK, 2.6);
  // الأباجورة
  s += R(-10, 700, 60, 200, BEDW, 2.4, 4) + '<circle cx="20" cy="610" r="' + f(70 + Math.sin(t * 3) * 6) + '" fill="url(#glowW)"/>' + shape("M-14 640 L54 640 L40 590 L0 590 Z", "#f2d77e", false, 2.2) + line(20, 640, 20, 700, INK, 3);
  // السرير
  s += R(40, MT + 50, 600, 40, BEDW, 2.6, 6) + R(60, MT + 90, 18, 90, BEDW, 2.2) + R(600, MT + 90, 18, 90, BEDW, 2.2) + R(40, MT, 600, 54, SHEETC, 2.6, 12) + '<rect x="40" y="' + MT + '" width="600" height="54" rx="12" fill="url(#hatch)" opacity=".35"/>';
  if (!o.noPillow) s += E(150, MT - 14, 62, 22, PILLOW, 2.4);
  return s;
}
// الست نايمة على ضهرها: (xh, MT) = مكان الوسط عند الحوض، up = رفع الرجلين (0 ممدودة، 1 لفوق)
function lady(xh, s, t, o) {
  o = o || {}; var up = clamp(o.up || 0), yc = MT - 44 * s, g = "";
  var top = '<g transform="translate(' + f(xh + 284 * s) + ' ' + f(yc) + ') rotate(-90)">' + mama(0, 0, s, t, { stand: 1, smile: o.smile, hand: o.hand || [70, -260] }) + '</g>';
  g += clipD("M-600 -600 L" + f(xh + 6) + " -600 L" + f(xh + 6) + " 1600 L-600 1600 Z", top);
  // الرجلين: بنطلون واسع من الحوض، بيتلفوا لفوق حوالين الحوض
  var a = -up * 90, L = 272 * s, leg = function (col, dy) { return '<g transform="translate(' + f(xh) + ' ' + f(yc + dy) + ') rotate(' + f(a) + ')">' + shape("M-10 " + f(-34 * s) + " L" + f(L) + " " + f(-22 * s) + " L" + f(L) + " " + f(18 * s) + " L-10 " + f(34 * s) + " Z", col, true, 2.4) + E(L + 12 * s, -2 * s, 12 * s, 20 * s, SKINB, 2) + '</g>'; };
  g += leg(TROUSD, -6 * s) + leg(TROUS, 4 * s);
  return g;
}
function clockS(x, y, s, t) { var a = t * 120, b = t * 10; return G(x, y, s, circle(0, 0, 50, BONE, false, 3) + circle(0, 0, 4, INK, false, 0) + line(0, 0, Math.sin(a * Math.PI / 180) * 38, -Math.cos(a * Math.PI / 180) * 38, ORANGE, 3) + line(0, 0, Math.sin(b * Math.PI / 180) * 26, -Math.cos(b * Math.PI / 180) * 26, INK, 5) + [0, 1, 2, 3].map(function (i) { return circle(Math.sin(i * 1.57) * 42, -Math.cos(i * 1.57) * 42, 3, INK, false, 0); }).join("")); }
function flagF(x, y, s, t) { var w = Math.sin(t * 5) * 5, g = line(0, 0, 0, -110, INK, 4); for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) g += R(2 + j * 16, -110 + i * 16 + (j % 2 ? w * 0.3 : 0), 16, 16, (i + j) % 2 ? "#fff" : INK, 1.2); return G(x, y, s, g); }
// كارت دراسة: عمودين
function study(x, y, k, u, year, place, v1, v2, l1, l2, t, np) {
  k = pop(k); if (k <= 0) return ""; var g = card(-240, -260, 480, 520) + T(year, 0, -196, 44, INK, 900) + (place ? T(place, 0, -150, 26, GREY, 800) : "");
  var g1 = ease((u - 0.4) / 1.2), base = 170, H = 780;
  g += line(-200, base, 200, base, INK, 3);
  g += R(-160, base - H * v1 * g1, 120, H * v1 * g1, OLIVE, 2.4, 4) + R(40, base - H * v2 * g1, 120, H * v2 * g1, GREY, 2.4, 4);
  if (np) g += op(g1, T("=", 0, base - H * v1 - 20, 60, ORANGE, 900));
  else if (g1 > 0.6) g += T(ar(Math.round(v1 * 100 * g1)) + "٪", -100, base - H * v1 * g1 - 14, 34, INK, 900) + T(ar(Math.round(v2 * 100 * g1)) + "٪", 100, base - H * v2 * g1 - 14, 34, INK, 900);
  g += T(l1, -100, base + 46, 26, INK, 800) + T(l2, 100, base + 46, 26, INK, 800);
  return G(x, y, k, g);
}
function syringe(x, y, s, t) { return G(x, y, s, R(-12, -70, 24, 110, "#eef6f8", 2.4, 4) + R(-8, -40 + Math.sin(t * 2) * 6, 16, 70, MILK, 1.6, 3) + R(-20, -78, 40, 10, GREY, 2, 2) + line(0, 40, 0, 80, INK, 3) + R(-6, -100, 12, 22, GREY, 2, 2), 30); }
// ثنايا عنق الرحم من قريب (سطر 21)
function crypts(t, hid) {
  var s = paper() + R(-400, 160, 1440, 900, TISSUE, 0, 0) + '<rect x="-400" y="160" width="1440" height="900" fill="url(#hatch)" opacity=".3"/>';
  s += R(270, 120, 100, 960, MUCUS, 2.6, 0);
  var C = [[270, 280, -1], [270, 520, -1], [270, 760, -1], [370, 400, 1], [370, 640, 1], [370, 880, 1]];
  C.forEach(function (c, i) {
    var dx = c[2], d = "M" + c[0] + " " + (c[1] - 30) + " C" + (c[0] + dx * 80) + " " + (c[1] - 70) + " " + (c[0] + dx * 200) + " " + (c[1] - 40) + " " + (c[0] + dx * 210) + " " + c[1] + " C" + (c[0] + dx * 200) + " " + (c[1] + 40) + " " + (c[0] + dx * 80) + " " + (c[1] + 70) + " " + c[0] + " " + (c[1] + 30) + " Z";
    s += '<path d="' + d + '" fill="' + MUCUS + '" stroke="' + INK + '" stroke-width="2.4"/>';
    for (var j = 0; j < 3; j++) { var hk = clamp(hid - (i * 3 + j) * 0.04), px = c[0] + dx * (lerp(-30, 60 + j * 45, hk)), py = c[1] + (j - 1) * 18 + Math.sin(t * 2 + j + i) * 4; s += sperm(px, py, dx > 0 ? 0 : 3.14, t, i * 3 + j, 0.9); }
  });
  return s;
}
// النتيجة: ٦ أيام بتنور، والأخير يوم التبويض
function sixDays(u, t, x0, y) {
  var s = "";
  for (var i = 0; i < 7; i++) { var x = x0 + (6 - i) * 82, on = i < 6 ? ease((u - 0.6 - i * 0.28) / 0.25) : 0, last = i === 5;
    s += R(x - 36, y - 36, 72, 72, on > 0.5 ? (last ? ORANGE : "#f2d77e") : BONE, 2.4, 8) + T(ar(i + 1), x, y + 12, 30, INK, 900);
    if (last && on > 0.5) s += pbub(x, y - 90, (u - 2.4) / 0.4, circle(0, 0, 26, EGGC, false, 2) + circle(0, 0, 8, "#d9a85a", false, 1)); }
  return s;
}

// ════════════════ المشاهد ════════════════
var HAND = [44, -330];
// 0: الست نايمة على ضهرها في السرير بالليل، وعلامة استفهام
shot(0, camMove([320, 640, 1.1], [330, 660, 1.22]), function (u, d, t) {
  var s = bedroom(t) + lady(330, 0.85, t, { hand: HAND });
  s += clockS(500, 330, 1, t) + qMark(450, 520, (u - 1.6) / 0.4, t);
  return s;
});
// 1: بترفع رجليها على الحيطة… بيفرق؟
shot(1, camMove([360, 600, 1.05], [400, 580, 1.15]), function (u, d, t) {
  var s = bedroom(t, { noPillow: 1 }) + E(240, MT - 14, 62, 22, PILLOW, 2.4) + lady(540, 0.85, t, { up: ease((u - 0.4) / 1.0), hand: HAND });
  s += clockS(470, 300, 0.9, t) + tag("بيفرق؟", 330, 470, (u - 2.8) / 0.4, ORANGE, 34);
  return s;
});
// 2: من ٤٠ لـ٣٠٠ مليون: سرب عند المدخل
shot(2, camMove([320, 740, 1.1], [320, 600, 0.95]), function (u, d, t) {
  var s = paper() + womb(t) + swarm(t, 40, function () { return 0; });
  var c = counter(u, 1.4, 3.6, 40, 300);
  s += nb(ar(c) + " مليون", 320, 560, (u - 1.2) / 0.4, 30);
  return s;
});
// 3: بيعوموا ناحية عنق الرحم
shot(3, camMove([320, 700, 1.0], [320, 700, 1.1]), function (u, d, t) {
  var s = paper() + womb(t) + swarm(t, 36, function (i) { return (u * 0.06) * (0.6 + hash(i + 7) * 0.8); });
  s += label(345, 690, 520, 610, "عنق الرحم", OLIVE, ease((u - 0.8) / 0.6), 26);
  return s;
});
// 4: في دقايق أسرعهم يوصل قناة فالوب
shot(4, camMove([320, 600, 0.95], [280, 480, 1.05]), function (u, d, t) {
  var g = ease(u / (d * 0.9)), s = paper() + womb(t) + swarm(t, 36, function (i) { return 0.15 + g * (i < 2 ? 0.85 : 0.25 + hash(i + 7) * 0.45); });
  s += label(150, 276, 150, 190, "قناة فالوب", OLIVE, ease((u - 1.8) / 0.6), 26);
  s += pbub(470, 210, (u - 1.0) / 0.4, card(-90, -46, 180, 92) + T("دقايق", 0, 14, 36, ORANGE, 900)) + G(470, 290, 0.7, clockS(0, 0, 1, t * 6));
  return s;
});
// 5: السباق بيخلص قبل ما تقومي
shot(5, camMove([280, 480, 1.05], [320, 540, 0.95]), function (u, d, t) {
  var s = paper() + womb(t) + swarm(t, 30, function (i) { return i < 2 ? 1 : 0.4 + hash(i + 7) * 0.45; }) + flagF(86, 276, 0.9, t);
  var inner = G(-320, -650, 1, bedroom(t) + lady(330, 0.85, t, { hand: HAND }));
  s += inset(470, 820, 130, G(0, 0, 0.42, inner), (u - 1.0) / 0.4) + tag("لسه نايمة!", 470, 690, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 6: مش بالجاذبية: الرسمة بتلف، وهم بيكملوا عوم
shot(6, camMove([320, 522, 0.9], [320, 522, 0.95]), function (u, d, t) {
  var a = -90 * ease((u - 0.3) / 1.2), s = paper() + rot(a, womb(t) + swarm(t, 30, function (i) { return 0.15 + (t * 0.05 + hash(i + 3)) % 0.6; }));
  s += op(ease((u - 1.4) / 0.4), arrow(560, 200, 560, 360, GREY, 6, 1) + T("جاذبية", 560, 180, 26, GREY, 800)) + crossMark(560, 280, 0.8, (u - 1.9) / 0.3);
  s += inset(150, 860, 100, sperm(0, 0, 0, t * 1.4, 1, 4.6), (u - 2.6) / 0.4) + tag("بيعوم", 150, 740, (u - 3.0) / 0.4, BLUE, 26);
  return s;
});
// 7: عضلات الرحم بتنقبض وتسحب لفوق
shot(7, camMove([320, 560, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = paper() + womb(t, { contract: ease((u - 0.3) / 0.6) }) + swarm(t, 30, function (i) { return 0.3 + ((t * 0.07 + hash(i + 3)) % 0.55); });
  s += label(230, 470, 140, 700, "عضلات الرحم", OLIVE, ease((u - 0.6) / 0.6), 26);
  return s;
});
// 8: إفرازات عنق الرحم في التبويض: بتمط زي بياض البيض
shot(8, camMove([320, 680, 1.05], [320, 690, 1.12]), function (u, d, t) {
  var s = paper() + womb(t, { mucus: ease((u - 0.4) / 0.8) }) + label(300, 700, 160, 640, "إفرازات", BLUE, ease((u - 1.0) / 0.6), 24);
  var st = 0.5 + 0.5 * Math.sin(t * 1.6), egg = G(0, 0, 1, circle(-60, -10 - st * 30, 22, SKINB, false, 2.4) + circle(60, 10 + st * 30, 22, SKINB, false, 2.4) + '<path d="M-48 ' + f(-2 - st * 30) + ' Q0 ' + f(10) + ' 48 ' + f(2 + st * 30) + '" stroke="#bfe0ef" stroke-width="' + f(9 - st * 5) + '" fill="none" stroke-linecap="round"/><path d="M-48 ' + f(-2 - st * 30) + ' Q0 ' + f(10) + ' 48 ' + f(2 + st * 30) + '" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".5"/>');
  s += inset(460, 880, 100, egg, (u - 2.6) / 0.4) + tag("زي بياض البيض", 460, 755, (u - 3.2) / 0.4, ORANGE, 22);
  return s;
});
// 9: الإفرازات بتعمل قنوات بتوجّههم لجوه
shot(9, camMove([320, 700, 1.2], [320, 680, 1.35]), function (u, d, t) {
  var s = paper() + womb(t, { mucus: 1, channels: 1 }) + swarm(t, 30, function (i) { return 0.12 + ((t * 0.05 + hash(i + 3)) % 0.3); }, { spread: 0.9 });
  s += tag("قنوات", 440, 600, (u - 1.0) / 0.4, BLUE, 28) + op(ease((u - 1.4) / 0.4), arrow(430, 660, 350, 690, BLUE, 4, 1));
  return s;
});
// 10: طب والسائل اللي بينزل؟ (الست قعدت)
shot(10, camMove([330, 640, 1.15], [330, 620, 1.22]), function (u, d, t) {
  var s = bedroom(t) + mama(300, MT + 50, 0.85, t, { hand: [70, -200] });
  s += qMark(470, 430, (u - 0.4) / 0.4, t);
  return s;
});
// 11: ده السائل المنوي: بيحمي لحد ما يدخلوا
shot(11, camMove([320, 760, 1.15], [320, 740, 1.2]), function (u, d, t) {
  var s = paper() + womb(t, { gel: 1 });
  s += swarm(t, 26, function (i) { return clamp((u - 1.6) * 0.05 * (0.6 + hash(i + 7))) * 0.45; }, { spread: 0.6 });
  s += label(345, 830, 470, 940, "سائل بيحمي", OLIVE, ease((u - 0.6) / 0.6), 24) + pbub(150, 840, (u - 1.0) / 0.4, G(0, 0, 1.2, shape("M0 -40 L34 -26 L30 12 C26 30 12 40 0 46 C-12 40 -26 30 -30 12 L-34 -26 Z", OLIVE, true, 2.6)));
  return s;
});
// 12: بعد ربع لنص ساعة بيسيح وينزل… والشاطرين دخلوا
shot(12, camMove([320, 700, 1.0], [320, 640, 0.95]), function (u, d, t) {
  var lq = ease((u - 0.8) / 2.2), s = paper() + womb(t, { gel: 1, liq: lq });
  s += swarm(t, 26, function (i) { return 0.4 + hash(i + 7) * 0.5; });
  s += G(520, 860, 0.9, hourglass(0, 0, 1, clamp(u / d), t)) + nb("١٥–٣٠ دقيقة", 520, 740, (u - 0.5) / 0.4, 20);
  return s;
});
// 13: نزوله طبيعي
shot(13, camMove([320, 560, 0.95], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + womb(t, { gel: 0.6, liq: 1 }) + swarm(t, 26, function (i) { return 0.45 + hash(i + 7) * 0.5; });
  s += check(320, 300, (u - 0.4) / 0.4) + tag("طبيعي جدًا", 320, 410, (u - 0.9) / 0.4, GREEN, 32);
  return s;
});
// 14: طب العلم قال إيه؟
shot(14, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper() + G(320, 560, 1, card(-170, -210, 340, 400) + T("العلم", 0, -140, 44, INK, 900) + line(-120, -90, 120, -90, GREY, 4) + line(-120, -50, 90, -50, GREY, 4) + line(-120, -10, 110, -10, GREY, 4));
  s += G(380, 620, 1.2, circle(0, 0, 60, "#eef6f8", false, 6) + line(42, 42, 100, 100, INK, 14), Math.sin(t * 3) * 6) + qMark(220, 380, (u - 0.2) / 0.3, t);
  return s;
});
// 15: هولندا ٢٠٠٩، تلقيح صناعي: نايمة ربع ساعة أعلى
shot(15, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + study(320, 560, (u - 0.2) / 0.4, u - 1.6, "٢٠٠٩", "هولندا · تلقيح صناعي", 0.27, 0.18, "نايمة ربع ساعة", "قامت على طول", t);
  s += syringe(540, 260, 0.9, t);
  return s;
});
// 16: ٢٠١٧ دراسة أكبر: مفيش فرق
shot(16, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + study(320, 560, (u - 0.2) / 0.4, u - 1.4, "٢٠١٧", "دراسة أكبر", 0.2, 0.2, "نايمة ربع ساعة", "قامت على طول", t, 1);
  s += tag("مفيش فرق", 320, 920, (u - 3.2) / 0.4, ORANGE, 32);
  return s;
});
// 17: مفيش دليل إن رفع الرجلين بيزوّد الحمل الطبيعي
shot(17, camMove([380, 600, 1.1], [380, 600, 1.15]), function (u, d, t) {
  var s = bedroom(t, { noPillow: 1 }) + E(240, MT - 14, 62, 22, PILLOW, 2.4) + lady(540, 0.85, t, { up: 1, hand: HAND });
  s += crossMark(500, 560, 1.6, (u - 1.6) / 0.3) + tag("مفيش دليل", 340, 420, (u - 2.2) / 0.4, ORANGE, 32);
  return s;
});
// 18: لو حابة تريّحي ربع ساعة، مفيش ضرر
shot(18, camMove([330, 640, 1.12], [330, 650, 1.2]), function (u, d, t) {
  var s = bedroom(t) + lady(330, 0.85, t, { smile: 1, hand: HAND }) + zzz(160, 560, t, 0.6);
  s += G(480, 360, 0.8, hourglass(0, 0, 1, clamp(u / d), t)) + nb("١٥ دقيقة", 480, 240, (u - 0.3) / 0.4, 20) + check(350, 450, (u - 1.4) / 0.4);
  return s;
});
// 19: التوقيت: ٦ أيام بتنتهي بيوم التبويض
shot(19, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + G(320, 560, 1, card(-300, -200, 600, 400)) + T("التوقيت", 320, 440, 44, INK, 900);
  s += sixDays(u, t, 74, 600) + pbub(156, 690, (u - 3.0) / 0.4, T("يوم التبويض", 0, 0, 26, ORANGE, 900));
  s += label(400, 640, 400, 740, "٦ أيام", OLIVE, ease((u - 2.6) / 0.4), 26);
  return s;
});
// 20: البويضة بتعيش ١٢–٢٤ ساعة بس
shot(20, camMove([320, 420, 1.0], [170, 330, 1.6]), function (u, d, t) {
  var s = paper() + womb(t, { egg: ease((u - 0.2) / 0.4) });
  var h = 24 - Math.floor(clamp((u - 0.8) / 2) * 24);
  s += nb(ar(h) + " ساعة", 220, 200, (u - 0.6) / 0.4, 16) + label(140, 276, 80, 440, "البويضة", ORANGE, ease((u - 0.4) / 0.5), 18);
  return s;
});
// 21: الحيوان المنوي بيستخبى في الثنايا ويستنى لحد ٥ أيام
shot(21, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = crypts(t, ease((u - 0.4) / 2.0));
  var dd = 1 + Math.floor(clamp((u - 2.2) / 2.4) * 4.99);
  s += pbub(320, 240, (u - 2.0) / 0.4, card(-110, -50, 220, 100) + T(ar(dd) + " أيام", 0, 16, 44, ORANGE, 900));
  s += label(500, 640, 520, 960, "ثنايا عنق الرحم", OLIVE, ease((u - 0.8) / 0.6), 24);
  return s;
});
// 22: مشهد المتابعة
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.3, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.6) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.7) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
