// تأثير الصراخ المستمر على الطفل: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// الشخصية الكبيرة في المشاهد هي «الأم» (mom)، بنت جديدة بدل زيزو. الصالة (room) للسطور 0، 5، 9–11، 18–19. قطاع المخ (brainSec) للسطور 1–2، 6–8، 16–17. جسم الطفل من قدام (kidFront) للسطور 3–4.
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
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", KIDSH = "#e0a43a", KIDPA = "#5c7590",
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
var DRESSM = "#3f8f8a", DRESSD = "#2f6f6b", HAIRM = "#3a2418", LIPS = "#c4535a";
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
  body += '<path d="M-30 -530 C-70 -520 -78 -470 -64 -420 C-56 -390 -66 -360 -80 -340 C-60 -344 -40 -370 -40 -410 C-40 -440 -30 -470 -14 -490 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8" transform="rotate(' + f(sway) + ' -30 -500)"/>';
  // الدراع اللي ورا
  body += '<path d="M-6 -420 L-14 -268" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-6 -420 L-14 -268" stroke="' + DRESSD + '" stroke-width="16" stroke-linecap="round"/>' + circle(-14, -262, 9, SKINB, false, 1.8);
  // الفستان
  body += shape("M-30 -428 Q2 -456 32 -430 L40 -300 L62 -110 Q4 -96 -58 -110 L-36 -300 Z", DRESSM, true, 2.4) + '<path d="M-36 -300 Q2 -290 40 -300" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(8, -290, 14, -114, INK, 1.4, ' opacity=".45"');
  // الرقبة والراس
  body += R(-8, -470, 16, 26, SKINB, 2) + circle(4, -506, 38, SKINB, false, 2.4) + '<path d="M40 -510 q11 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق وقدام
  body += '<path d="M-34 -496 C-44 -556 20 -568 44 -526 C34 -532 18 -536 6 -530 C0 -518 -8 -510 -16 -504 C-20 -490 -26 -478 -34 -496 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(-36, -528, 14, HAIRM, false, 1.8);
  body += circle(-10, -500, 7, SKINB, false, 1.6) + circle(-10, -488, 4, ORANGE, false, 1.2);   // الودن والحلق
  body += circle(24, -512, 4, INK, false, 0) + line(24, -516, 34, -520, INK, 2) + line(26, -518, 32, -524, INK, 1.6);   // العين والرموش
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -530, 32, -522, INK, 3.2) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8, ' style="stroke:' + LIPS + '"') + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(14, -494, 7, "#f0a58e", false, 0);
  else body += line(16, -526, 30, -524, INK, 2.6) + line(24, -486, 34, -487, LIPS, 3);
  // الدراع اللي قدام
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + DRESSM + '" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circle(hx, hy, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ الطفل من الجنب (وشه للشمال) ══ o.scared، o.ears: إيده على ودنه، o.cry، o.smile، o.shake: بيترعش، o.closed: مغمض
function kid(x, y, s, t, o) {
  o = o || {}; var g = "", sh = (o.shake || 0) * Math.sin(t * 38) * 2.2, br = Math.sin(t * 2.4) * 1.2;
  var lg = function (a, col) { return '<path d="M0 -130 L' + f(a) + ' -10" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M0 -130 L' + f(a) + ' -10" stroke="' + col + '" stroke-width="19" stroke-linecap="round"/>' + E(a - 10, -6, 22, 9, "#c84a3a", 2); };
  g += lg(8, "#4c6480") + lg(-6, KIDPA);
  g += shape("M-26 -120 L-30 -142 L30 -142 L26 -120 Z", KIDPA, false, 2.2);
  var bd = "";
  // دراع ورا
  bd += '<path d="M4 -236 L10 -160" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M4 -236 L10 -160" stroke="#c88f2c" stroke-width="14" stroke-linecap="round"/>' + circle(10, -154, 8, SKINB, false, 1.6);
  bd += shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", KIDSH, true, 2.4);
  bd += R(-8, -262, 16, 16, SKINB, 2) + circle(0, -300, 46, SKINB, false, 2.4);
  bd += '<path d="M44 -304 C52 -350 0 -366 -34 -340 C-44 -332 -46 -322 -40 -322 C-20 -334 0 -334 12 -320 C20 -312 30 -298 44 -304 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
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
  var hand = o.ears ? [10, -300] : (o.hug ? [-50, -200] : [-6, -156]);
  bd += '<path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + KIDSH + '" stroke-width="14" stroke-linecap="round" fill="none"/>' + circle(hand[0], hand[1], 11, SKINB, false, 1.8);
  g += '<g transform="translate(0 ' + f(br) + ')">' + bd + '</g>';
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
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
  g += R(256, 640, 52, 250, KIDPA, 2.6, 16) + R(332, 640, 52, 250, KIDPA, 2.6, 16) + E(274, 894, 40, 16, "#c84a3a", 2.4) + E(366, 894, 40, 16, "#c84a3a", 2.4);
  // الدراعات (لما يتشد: قبضة)
  var arm = function (x0, dir) { var hx = x0 + dir * (40 + te * 6), hy = 610 - te * 10; return '<path d="M' + f(x0) + ' 380 Q' + f(x0 + dir * 46) + ' 500 ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M' + f(x0) + ' 380 Q' + f(x0 + dir * 46) + ' 500 ' + f(hx) + ' ' + f(hy) + '" stroke="' + KIDSH + '" stroke-width="34" stroke-linecap="round" fill="none"/>' + circle(hx, hy + 14, te > 0.3 ? 22 : 20, SKINB, false, 2.4) + (te > 0.3 ? '<path d="M' + f(hx - 12) + ' ' + f(hy + 8) + ' h24 M' + f(hx - 12) + ' ' + f(hy + 18) + ' h24" stroke="' + SKINS + '" stroke-width="2"/>' : ""); };
  g += arm(222, -1) + arm(418, 1);
  g += shape("M222 370 Q320 336 418 370 L404 660 L236 660 Z", KIDSH, true, 2.8);
  // شباك أشعة على الصدر
  var hb = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * (o.rate || 6))), 6);
  g += E(320, 500, 74, 96, "#f6ece0", 2.2, ' opacity=".92"');
  g += G(338, 478, hb, heart(0, 0, 1.25, "#d9483e"));
  // الغدد الكظرية فوق الكلى
  g += E(284, 586, 16, 22, "#c98b70", 1.8) + E(356, 586, 16, 22, "#c98b70", 1.8) + E(284, 562, 12, 7, CORT, 1.6) + E(356, 562, 12, 7, CORT, 1.6);
  // الراس
  g += R(300, 316, 40, 34, SKINB, 2.4) + circle(320, 250, 86, SKINB, false, 2.8) + E(234, 256, 14, 22, SKINB, 2.2) + E(406, 256, 14, 22, SKINB, 2.2);
  g += '<path d="M236 232 C236 150 404 150 404 232 C380 196 350 186 320 196 C290 186 260 196 236 232 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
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

// ════════════════ المشاهد ════════════════
// 0: زيزو بيزعق للطفل… والكاميرا بتقرب على راس الطفل
shot(0, camMove([320, 560, 1.0], [440, 330, 1.7]), function (u, d, t) {
  var s = room(t) + mom(200, 900, 1, t, { shout: 1, hand: [96, -380] }) + shoutWaves(244, 414, t, 1, 240) + kid(460, 900, 1, t, { scared: 1, shake: 1 });
  var k = ease((u - 1.4) / 1.2);
  s += op(k * 0.85, G(454, 595, 0.22, shape(BR.replace(/(\d+) (\d+)/g, function (m, a, b) { return (a - 356) + " " + (b - 310); }), BRAIN, false, 6)));
  s += qMark(560, 470, (u - 2.2) / 0.4, t, 0.6);
  return s;
});
// 1: اللوزة بتضرب جرس الخطر
shot(1, camMove([340, 470, 1.0], [370, 430, 1.25]), function (u, d, t) {
  var a = ease((u - 1.6) / 0.5), s = brainSec(t, { alarm: a, waves: 1 - ease((u - 3.5) / 1) });
  s += label(AMYX, AMYY, 520, 600, "اللوزة", ORANGE, ease((u - 1.0) / 0.8));
  s += bell(AMYX + 10, 190, 0.9, t, (u - 2.2) / 0.4) + (u > 2.4 ? line(AMYX + 10, 230, AMYX, AMYY - 30, ORANGE, 3, ' stroke-dasharray="6 8"') : "");
  return s;
});
// 2: اللوزة مش بتفرق بين أب متعصب وأسد
shot(2, camMove([360, 430, 1.2], [320, 400, 0.98]), function (u, d, t) {
  var s = brainSec(t, { alarm: 1 });
  s += inset(190, 150, 105, '<rect x="-130" y="-130" width="260" height="260" fill="' + WALL + '"/>' + mom(-40, 200, 0.5, t, { shout: 1 }) + shoutWaves(-23, -43, t, 1, 120), (u - 0.4) / 0.4);
  s += pbub(320, 150, (u - 1.4) / 0.4, T("=", 0, 22, 90, ORANGE, 900));
  s += inset(450, 150, 105, '<rect x="-130" y="-130" width="260" height="260" fill="#f3dc9a"/>' + lionHead(0, 10, 0.95, t, 1), (u - 2.0) / 0.4);
  s += line(AMYX, AMYY - 20, 320, 220, ORANGE, 3, ' stroke-dasharray="6 8"');
  return s;
});
// 3: الكورتيزول، والقلب بيدق أسرع، والعضلات بتشد
shot(3, camMove([320, 560, 1.0], [320, 520, 0.92]), function (u, d, t) {
  var c = ease((u - 0.4) / 1.2), s = kidFront(t, { rate: lerp(6, 14, ease((u - 1.8) / 1)), cort: c, tense: ease((u - 3.2) / 0.8) });
  s += label(356, 562, 540, 700, "الكورتيزول", CORT, ease((u - 0.6) / 0.8));
  s += label(338, 478, 540, 420, "القلب", "#d9483e", ease((u - 1.8) / 0.8));
  s += label(200, 470, 90, 330, "العضلات", OLIVE, ease((u - 3.2) / 0.8));
  s += ecg(320, 990, 400, t, lerp(6, 14, ease((u - 1.8) / 1)), ease((u - 1.6) / 0.5));
  return s;
});
// 4: مرة كل فين وفين… الجسم بيهدى
shot(4, camMove([320, 520, 0.92], [320, 540, 1.0]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.6), s = kidFront(t, { rate: lerp(14, 5, k), cort: 1 - k, tense: 1 - k, calm: k > 0.6 });
  s += ecg(320, 990, 400, t, lerp(14, 5, k), 1);
  s += cal(510, 150, "مرة", (u - 0.1) / 0.4, 0.8) + check(130, 160, (u - 2.4) / 0.4);
  return s;
});
// 5: طب لو الزعيق بقى كل يوم؟
var DAYS = ["السبت", "الحد", "التلات", "الأربع", "الخميس", "الجمعة"];
shot(5, camMove([280, 520, 1.0], [300, 520, 1.08]), function (u, d, t) {
  var di = Math.min(DAYS.length - 1, Math.floor(u / 0.3)), s = room(t, { cal: DAYS[di] });
  s += mom(200, 900, 1, t, { shout: 1, hand: [96, -380] }) + shoutWaves(244, 414, t, 1, 240) + kid(460, 900, 1, t, { scared: 1, shake: 1 });
  return s + qMark(520, 160, (u - 0.6) / 0.4, t, 0.9);
});
// 6: الجرس بيفضل شغال، والكورتيزول عالي
shot(6, camMove([330, 460, 1.0], [350, 470, 1.08]), function (u, d, t) {
  var s = brainSec(t, { alarm: 1, cort: 8 }) + bell(AMYX + 10, 190, 0.9, t, 1) + line(AMYX + 10, 230, AMYX, AMYY - 30, ORANGE, 3, ' stroke-dasharray="6 8"');
  s += gauge(150, 860, lerp(0.3, 0.92, ease((u - 1.4) / 1.4)), CORT, "الكورتيزول");
  s += op(ease((u - 0.2) / 0.5), T("٢٤ ساعة", 570, 120, 30, ORANGE, 900));
  return s;
});
// 7: اللوزة بتبقى حساسة زيادة… وأي صوت عالي يخض الطفل
shot(7, camMove([350, 470, 1.08], [380, 440, 1.3]), function (u, d, t) {
  var g = ease((u - 0.3) / 1.6), s = brainSec(t, { alarm: 0.6 + 0.4 * Math.abs(Math.sin(t * 2)), amy: g });
  s += label(AMYX, AMYY, 540, 620, "حساسة زيادة", ORANGE, ease((u - 0.8) / 0.8));
  var jump = u > 2.4 ? Math.max(0, Math.sin((u - 2.4) * 10)) * 26 * Math.exp(-(u - 2.4)) : 0;
  s += inset(470, 160, 125, '<rect x="-140" y="-140" width="280" height="280" fill="' + WALL + '"/>' + R(-140, 90, 280, 60, FLOOR, 0, 0) + G(-60, 20, 1, '<path d="M-30 -60 L-30 70 L30 70 L30 -60 Z" fill="#9a6a3e" stroke="' + INK + '" stroke-width="2.4"/>') + (u > 2.4 ? T("طاخ!", -50, -80, 30, ORANGE, 900) : "") + kid(60, 130 - jump, 0.55, t, { scared: u > 2.4, shake: u > 2.4 ? 1 : 0 }), (u - 1.6) / 0.4);
  return s;
});
// 8: مقدمة المخ اللي بتهدّي وبتفكر… بتقف
shot(8, camMove([380, 440, 1.3], [440, 320, 1.45]), function (u, d, t) {
  var off = ease((u - 2.4) / 1.4), s = brainSec(t, { alarm: 1, pfc: 1 - off, flicker: u > 2.0 && u < 3.8 });
  s += label(PFCX + 10, PFCY - 20, 470, 150, "مقدمة المخ", OLIVE, ease((u - 0.4) / 0.8));
  s += pbub(540, 210, (u - 1.4) / 0.4, card(-60, -60, 120, 120) + lamp(0, 10, t, u < 3.0, 0.9));
  s += crossMark(PFCX, PFCY, 1, (u - 3.6) / 0.4);
  return s;
});
// 9: الطفل مش بيفهم ولا بيتعلم… هو بس خايف
var WORDS = ["ذاكر!", "اسكت!", "كفاية!"];
shot(9, camMove([320, 600, 1.05], [400, 560, 1.12]), function (u, d, t) {
  var s = room(t) + mom(200, 900, 1, t, { shout: 1, hand: [96, -380] }) + shoutWaves(244, 414, t, 1, 200) + kid(460, 900, 1, t, { scared: 1, shake: 1, cry: u > 2.6 });
  for (var i = 0; i < 3; i++) { var p = wrap(u * 0.55 + i / 3, 0, 1), x = lerp(270, 410, Math.min(1, p * 1.6)), y = p < 0.62 ? 420 + i * 20 : lerp(420 + i * 20, 880, (p - 0.62) / 0.38); s += op(1 - Math.max(0, (p - 0.9) / 0.1), T(WORDS[i], x, y, 30, INK, 900)); }
  s += tag("خايف", 460, 470, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 10: أطفال بيقفلوا ودانهم ويبطلوا يسمعوا
shot(10, camMove([400, 560, 1.12], [430, 600, 1.2]), function (u, d, t) {
  var s = room(t) + mom(200, 900, 1, t, { shout: 1, hand: [96, -380] }) + kid(460, 900, 1, t, { ears: 1 });
  for (var i = 0; i < 4; i++) { var p = wrap(t * 1.2 + i / 4, 0, 1), xx = p < 0.6 ? lerp(250, 410, p / 0.6) : lerp(410, 330, (p - 0.6) / 0.4); s += op(1 - p * 0.6, '<path d="M' + f(xx) + ' 380 q' + (p < 0.6 ? 16 : -16) + ' 40 0 80" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); }
  s += pbub(460, 520, (u - 1.6) / 0.4, '<circle r="34" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>');
  return s;
});
// 11: تعلّي صوتك أكتر… دايرة ما بتخلصش
shot(11, camMove([330, 600, 1.2], [320, 560, 0.95]), function (u, d, t) {
  var lv = 0.5 + 0.5 * ease(u / 2.4), s = room(t) + mom(200, 900, 1, t, { shout: 1, hand: [96, -380] }) + shoutWaves(244, 414, t, lv, 140 + 140 * lv, ORANGE, 5) + kid(460, 900, 1, t, { ears: 1 });
  var a0 = t * 1.6, P = [];
  for (var i = 0; i <= 40; i++) { var a = a0 + i / 40 * 5.2; P.push([330 + Math.cos(a) * 270, 600 + Math.sin(a) * 340]); }
  var e = P[P.length - 1], e0 = P[P.length - 3];
  s += op(ease((u - 0.6) / 0.6), '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="7" fill="none" stroke-dasharray="18 12"/>' + arrow(e0[0], e0[1], e[0], e[1], ORANGE, 7, 1));
  s += gauge(520, 230, lv, ORANGE, "الصوت");
  return s;
});
// 12: دراسة ٢٠١٣ تابعت حوالي ألف عيلة
shot(12, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var s = paper() + cal(150, 180, "٢٠١٣", (u - 1.0) / 0.4, 0.9) + pbub(440, 180, (u - 0.2) / 0.4, card(-120, -70, 240, 140) + T("دراسة", 0, -8, 34, INK, 900) + T("أمريكية", 0, 40, 26, BLUE, 800));
  var n = counter(u, 2.0, 4.4, 0, 48);
  for (var i = 0; i < 48; i++) s += house(90 + (i % 8) * 66, 400 + Math.floor(i / 8) * 76, 1.1, i < n);
  s += nb("≈ " + ar(counter(u, 2.0, 4.4, 0, 1000)) + " عيلة", 320, 900, (u - 2.0) / 0.4, 26);
  return s;
});
// 13: الزعيق والشتيمة والإهانة بيأثروا زي الضرب
shot(13, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var tilt = lerp(-0.25, 0, ease((u - 2.6) / 1.2)) + Math.sin(t * 2) * 0.02;
  var Lw = wordChip("زعيق", 0, -30, (u - 0.6) / 0.4) + wordChip("شتيمة", 0, -84, (u - 1.2) / 0.4) + wordChip("إهانة", 0, -138, (u - 1.8) / 0.4, "#f6d9c9");
  var s = paper() + teen(320, 300, 0.7, t, { sad: 1 }) + scale2(320, 560, t, tilt, Lw, slapHand(0, -40, 1, t));
  s += pbub(320, 940, (u - 3.4) / 0.4, card(-90, -40, 180, 80) + T("≈ زي الضرب", 0, 12, 28, ORANGE, 900));
  return s;
});
// 14: اكتئاب، وعند، ومشاكل في المدرسة
shot(14, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + teen(320, 940, 1.0, t, { sad: 1 });
  s += pbub(160, 200, (u - 0.1) / 0.4, card(-110, -110, 220, 220) + cloudR(0, -20, 0.9, t) + T("اكتئاب", 0, 84, 28, INK, 900));
  s += pbub(480, 200, (u - 1.0) / 0.4, card(-110, -110, 220, 220) + G(0, -20, 1, circle(0, 0, 46, SKINB, false, 2.6) + '<path d="M-28 -10 h56 M-28 6 h56 M-28 22 h56" stroke="' + SKINS + '" stroke-width="3"/>', Math.sin(t * 6) * 6) + T("عند", 0, 84, 28, INK, 900));
  s += pbub(320, 440, (u - 2.0) / 0.4, card(-120, -110, 240, 220) + R(-60, -80, 120, 120, BONE, 2.4, 6) + line(-40, -50, 40, -50, GREY, 3) + line(-40, -20, 30, -20, GREY, 3) + '<path d="M-30 -60 L30 20 M30 -60 L-30 20" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' + T("المدرسة", 0, 84, 28, INK, 900));
  return s;
});
// 15: حنية الأهل بعد الزعيق ما كانتش بتمسح الأثر
shot(15, camMove([320, 560, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + teen(320, 900, 1.15, t, { sad: 1 });
  s += op(0.55, '<circle cx="320" cy="560" r="' + f(150 + Math.sin(t * 2) * 6) + '" fill="#7a7480" filter="url(#soft)"/>');
  var hp = ease((u - 0.4) / 1.4); s += heart(lerp(80, 300, hp), lerp(200, 520, hp), 1.6 + Math.sin(t * 6) * 0.1, "#e86a8a");
  var ex = u > 1.8 ? Math.sin(t * 9) * 50 : 0; s += pbub(330 + ex, 560, (u - 1.8) / 0.4, R(-50, -24, 100, 48, "#f3b6c2", 2.4, 8) + R(-50, -24, 40, 48, BLUE, 2.4, 8));
  s += crossMark(500, 380, 1.2, (u - 3.4) / 0.4);
  return s;
});
// 16: دراسة هارفارد: ممرات اللغة والمشاعر أضعف
shot(16, camMove([340, 460, 1.0], [340, 330, 1.25]), function (u, d, t) {
  var s = brainSec(t, { paths: lerp(1, 0.1, ease((u - 2.0) / 1.6)), pfc: 0.4 });
  s += pbub(230, 110, (u - 0.2) / 0.4, card(-100, -46, 200, 92, "#a51c30") + T("هارفارد", 0, 14, 32, "#fff", 900));
  s += label(420, 250, 530, 120, "اللغة", BLUE, ease((u - 3.0) / 0.8)) + label(340, 380, 520, 560, "المشاعر", OLIVE, ease((u - 3.6) / 0.8));
  return s;
});
// 17: مخ الطفل مرن وبيتصلح
shot(17, camMove([340, 330, 1.25], [340, 470, 1.0]), function (u, d, t) {
  var k = ease((u - 0.6) / 2.0), s = brainSec(t, { paths: lerp(0.1, 1, k), pfc: lerp(0.4, 1, k) });
  return s + check(540, 150, (u - 2.2) / 0.4);
});
// 18: انزل لمستوى عينه ووطّي صوتك
shot(18, camMove([320, 600, 1.0], [360, 640, 1.15]), function (u, d, t) {
  var kn = u > 0.6, s = room(t) + mom(kn ? 250 : 170, 900, 1, t, { kneel: kn, smile: 1, hand: [80, -330] }) + kid(470, 900, 1, t, { smile: u > 2.6 });
  if (kn) s += op(ease((u - 0.8) / 0.5), line(300, 582, 430, 600, BLUE, 3, ' stroke-dasharray="8 8"'));
  s += shoutWaves(290, 620, t, ease((u - 1.6) / 0.4) * 0.4, 70, CALM, 3);
  s += bubble(360, 380, 260, 90, (u - 2.6) / 0.4, T("يلا نلم اللعب سوا", 0, 10, 26, INK, 800), [-60, 80]);
  return s;
});
// 19: لو زعقت… اعتذرله
shot(19, camMove([360, 640, 1.15], [400, 600, 1.3]), function (u, d, t) {
  var s = room(t) + mom(340, 900, 1, t, { kneel: 1, smile: 1, hand: [200, -300] }) + kid(500, 900, 1, t, { smile: u > 2.0 });
  s += bubble(330, 330, 200, 84, (u - 0.6) / 0.4, T("أنا آسفة", 0, 12, 32, INK, 900), [10, 78]);
  s += heart(470, 520, 1.3 + Math.sin(t * 5) * 0.12, "#e86a8a") + op(ease((u - 1.6) / 0.6), heart(470, 520, 1.3 + Math.sin(t * 5) * 0.12, "#e86a8a"));
  s += check(560, 230, (u - 3.4) / 0.4);
  return s;
});
// 20: ٢٠١٣: أطفال أقل من سنة في جهاز رنين وهما نايمين
shot(20, camMove([320, 560, 1.0], [360, 540, 1.15]), function (u, d, t) {
  var bx = lerp(-230, -60, ease((u - 1.4) / 3)), s = paper() + mriMachine(330, 600, 1, t, bx, (u - 0.2) / 0.5);
  s += cal(130, 200, "٢٠١٣", (u - 0.1) / 0.4, 0.9) + zzz(330 + bx - 40, 560, t, 1);
  s += label(330 + bx - 50, 640, 140, 860, "أقل من سنة", ORANGE, ease((u - 2.4) / 0.8));
  return s;
});
// 21: مخهم اتفاعل مع الصوت الغاضب… وهما نايمين!
shot(21, camMove([320, 520, 1.0], [320, 460, 1.12]), function (u, d, t) {
  var on = u > 1.6, hot = on ? 0.6 + 0.4 * Math.abs(Math.sin(t * 5)) : 0, s = paper();
  s += monitor(320, 350, 1.15, t, hot) + speaker(90, 700, 1.2, t, on ? 1 : 0);
  s += babyLying(380, 760, 1.4, t) + zzz(330, 690, t, 1);
  s += label(352, 412, 540, 620, "الصوت الغاضب", "#d9483e", ease((u - 2.2) / 0.8));
  s += pbub(320, 960, (u - 4.0) / 0.4, card(-140, -40, 280, 80) + T("وهو نايم!", 0, 12, 32, ORANGE, 900));
  return s;
});
