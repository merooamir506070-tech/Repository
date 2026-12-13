// مكتبة منسوخة من فيديو «ابنك بيقول لا» (videos/sayno): أدوات عامة وزيزو والأم وكارت الصفحة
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
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", MILK = "#f8f6ee";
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
// ══ إضافات الفيديو ده ══
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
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
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
function heatWaves(x, y, w, t, k, n, col) { var s = ""; if (k <= 0) return s; n = n || 3; for (var i = 0; i < n; i++) { var xx = x - w / 2 + w * (i + 0.5) / n, p = (t * 0.6 + i * 0.33) % 1, d = ""; for (var j = 0; j <= 10; j++) d += (j ? " L" : "M") + f(xx + Math.sin(j * 0.9 - t * 6 + i) * 7) + " " + f(y - p * 40 - j * 7); s += '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="' + f((1 - p * 0.6) * k) + '"/>'; } return s; }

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
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : SHIRT), pa = fik ? FPANTS : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : "#44698c"), paD = fik ? "#5a4b3a" : "#333e4e";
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
  if (!o.coat) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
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
// إزاي شنطتك بتلاقيك في المطار: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–15 و17–18 على رسمة واحدة: قطاع جانبي طويل للمطار كله (world): صالة السفر ← الحيطة ← مدينة السيور ← الأشعة ← التفتيش اليدوي
// ← بوابة الماسحات ← الفرز (دراع + صواني) ← منطقة رحلتك ← الطيارة ← صالة الوصول. الشنطة الحمرا هي شنطتك، والكاميرا ماشية وراها.
// السطر 16 لوكربي (كارت غامق)، 19 شبكة ألف شنطة، 20–22 مطار دنفر، 23 مشهد المتابعة (pageCard).

var FL = 960, HERO = "#d9483e", BELT = "#55504a", BELTL = "#8a837a", STEEL = "#b9bec2", STEELD = "#8d949a", HALL = "#efe6d2", BHS = "#d6dbd5",
    SKY = "#cfe3ec", TARMAC = "#8f8b84", VEST = "#e98a2a", SEPIA = "#e8d6ae", SEPD = "#8a6a3e", RED = "#d9483e", GREEN = "#3f9a5a", XR = "#1f3550";
var BAGC = ["#46698a", "#6b7d3c", "#d6a24a", "#7a5a8a", "#3d3a36", "#5aa0a0", "#b06a3a", "#9aa3a8"];

// ══ أدوات الشخص (منسوخة من فيديو ريحة البُق) ═══════════════════════
function poseHand(ua, fa, hd, base) { var P = lerpPose(base || POSE.STAND, base || POSE.STAND, 0); P.ua1 = ua; P.fa1 = fa; P.hd = hd || 0; return P; }
function ik(x, y, s, P, tg, fl) {
  var S = jw(x, y, s, P, "S"), a = LEN.ua * s, b = LEN.fa * s, dx = tg[0] - S[0], dy = tg[1] - S[1], d = Math.min(a + b - 0.5, Math.max(1, Math.hypot(dx, dy)));
  var base = Math.atan2(dy, dx), cA = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d)))), u1 = base + cA, u2 = base - cA;
  var e1 = [S[0] + Math.cos(u1) * a, S[1] + Math.sin(u1) * a], e2 = [S[0] + Math.cos(u2) * a, S[1] + Math.sin(u2) * a], E = e1[1] > e2[1] ? e1 : e2, ua = e1[1] > e2[1] ? u1 : u2;
  var W = [S[0] + Math.cos(base) * d, S[1] + Math.sin(base) * d], fa = Math.atan2(W[1] - E[1], W[0] - E[0]);
  var Q = lerpPose(P, P, 0); Q.ua1 = ua * 180 / Math.PI; Q.fa1 = fa * 180 / Math.PI; return Q;
}
function hipY(s) { return FL - 93 * s; }
// شخص واقف على الأرض. o.flip وشه للشمال. o.vest عامل بصديري برتقاني وخوذة
function guy(x, s, P, o) {
  o = o || {}; var y = hipY(s), keep = SHIRT, g;
  if (o.vest) SHIRT = VEST;
  g = person(x, y, s, P, o); SHIRT = keep;
  if (o.vest) { var c = jw(0, 0, 1, P, "C"); g += '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + '<path d="M' + f(c[0] - 13) + ' ' + f(c[1] - 4) + ' C' + f(c[0] - 13) + ' ' + f(c[1] - 22) + ' ' + f(c[0] + 13) + ' ' + f(c[1] - 22) + ' ' + f(c[0] + 14) + ' ' + f(c[1] - 4) + ' Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="1.4"/>' + line(c[0] - 15, c[1] - 4, c[0] + 18, c[1] - 4, INK, 1.6) + '</g>'; }
  return g;
}
function gw(x, s, P, name, fl) { return jw(x, hipY(s), s, P, name, fl); }

// ══ الشنطة: (x, y) نص القاعدة. o: rot، tag (0..1)، xr (أشعة)، open، glow ══
function bagS(x, y, s, col, o) {
  o = o || {}; var g = "";
  if (o.glow) g += '<rect x="-46" y="-104" width="92" height="112" rx="16" fill="#ffd36a" opacity="' + f(0.55 * o.glow) + '" filter="url(#soft2)"/>';
  if (o.xr) {
    g += R(-34, -86, 68, 80, "#5d86b5", 2, 9) + R(-28, -78, 56, 30, "#8fb3d9", 0, 6) + E(-12, -30, 12, 8, "#2d4f7a", 0) + R(6, -42, 12, 30, "#f0a44a", 0, 3) + '<path d="M-26 -54 L22 -54" stroke="#cfe3f5" stroke-width="3"/>' + circle(18, -66, 6, "#2d4f7a", false, 0);
    return G(x, y, s, g, o.rot || 0);
  }
  g += '<path d="M-14 -86 L-14 -100 Q-14 -104 -10 -104 L10 -104 Q14 -104 14 -100 L14 -86" stroke="' + INK + '" stroke-width="5.5" fill="none"/><path d="M-14 -86 L-14 -100 Q-14 -104 -10 -104 L10 -104 Q14 -104 14 -100 L14 -86" stroke="#4a4642" stroke-width="3" fill="none"/>';
  g += circle(-22, -2, 6.5, "#3a3632", false, 2) + circle(22, -2, 6.5, "#3a3632", false, 2);
  if (o.open) {
    g += R(-34, -50, 68, 44, col, 2.4, 8) + G(-34, -50, 1, R(0, -40, 68, 40, col, 2.4, 8), -70 * o.open) + R(-28, -56, 26, 10, "#f2efe6", 1.6, 3) + R(0, -58, 24, 12, "#7fb6dc", 1.6, 3);
  } else {
    g += R(-34, -86, 68, 80, col, 2.6, 9) + R(-34, -86, 68, 80, "url(#hatch)", 0, 9);
    g += '<path d="M-17 -82 V-10 M0 -82 V-10 M17 -82 V-10" stroke="' + INK + '" stroke-width="1.2" opacity=".35"/>' + R(-30, -82, 10, 70, "#fff", 0, 4, ' opacity=".18"');
  }
  if (o.tag) { var k = pop(o.tag); if (k > 0) g += G(10, -96, k, line(0, 0, 14, 22, INK, 1.6) + R(8, 20, 16, 50, "#fff", 1.8, 3) + R(8, 20, 16, 12, ORANGE, 1.8, 3) + '<path d="M11 38 V64 M14 38 V64 M15.5 38 V64 M18 38 V64 M21 38 V64" stroke="' + INK + '" stroke-width="1.3"/>', 0); }
  return G(x, y, s, g, o.rot || 0);
}
// ══ السيور ═══════════════════════════════════════════════════════════
function belt(P, t, w, sp) { w = w || 12; var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" stroke="' + BELT + '" stroke-width="' + w + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" stroke="' + BELTL + '" stroke-width="3" fill="none" stroke-dasharray="7 13" stroke-dashoffset="' + f(-t * (sp || 60)) + '"/>' + circle(P[0][0], P[0][1], w * 0.5, STEEL, false, 1.6) + circle(P[P.length - 1][0], P[P.length - 1][1], w * 0.5, STEEL, false, 1.6); }
function legs(x1, x2, y, step, yb) { var s = ""; for (var x = x1 + 20; x < x2; x += step || 150) s += line(x, y + 7, x, yb || FL, STEELD, 4) + line(x - 10, yb || FL, x + 10, yb || FL, INK, 3); return s; }
function onPath(P, p) { var a = along(P, p), b = along(P, Math.min(1, p + 0.004)), c = along(P, Math.max(0, p - 0.004)); return [a[0], a[1] - 7, Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI]; }
function flowBags(P, t, n, sp, s, seed, skip) {
  var g = ""; for (var i = 0; i < n; i++) { var p = wrap(t * sp + i / n + (seed || 0) * 0.13, 0, 1); if (skip && skip(p)) continue; var q = onPath(P, p); g += bagS(q[0], q[1], s || 0.7, BAGC[(i + (seed || 0) * 3) % BAGC.length], { rot: q[2] }); }
  return g;
}

// ══ مسارات العالم ════════════════════════════════════════════════════
var P_CHK = [[190, 852], [600, 852]], P_MAIN = [[600, 852], [1960, 852]];
var P_REJ = [[1330, 858], [1390, 925], [1560, 925]], P_DXB = [[1990, 862], [2040, 950]], P_CAI = [[2175, 862], [2225, 950]];
var CITY = [
  { P: [[640, 470], [1000, 470], [1060, 400], [1560, 400]], n: 8, sp: 0.04 },
  { P: [[680, 330], [880, 250], [1560, 250]], n: 8, sp: 0.035 },
  { P: [[1500, 330], [900, 330], [700, 400]], n: 7, sp: 0.04 }
];

// ══ صالة السفر ══════════════════════════════════════════════════════
function hall(x1, x2) { return R(x1, 100, x2 - x1, FL - 100, HALL, 0) + R(x1, FL, x2 - x1, 500, "#cbbd9f", 0) + line(x1, FL, x2, FL, INK, 3) + R(x1, FL, x2 - x1, 500, "url(#hatch)", 0); }
function depBoard(x, y, t) {
  var g = R(x - 150, y - 70, 300, 150, "#232a33", 3, 8), rows = [["CAI", "٧٢١", "القاهرة"], ["DXB", "٤٠٨", "دبي"], ["LHR", "١٥٢", "لندن"]];
  rows.forEach(function (r, i) { var bl = i === 0 && Math.sin(t * 5) > 0; g += T(r[0], x - 125, y - 30 + i * 40, 24, bl ? "#fff" : "#f2c14e", 800, "start") + T(r[1], x - 10, y - 30 + i * 40, 22, "#f2c14e", 700) + T(r[2], x + 130, y - 30 + i * 40, 22, "#f2c14e", 700, "end"); });
  return g + line(x - 60, y - 70, x - 60, y - 110, INK, 2) + line(x + 60, y - 70, x + 60, y - 110, INK, 2);
}
function scaleDisp(x, y, kg) { return R(x - 4, y, 8, FL - y, STEELD, 1.6) + R(x - 50, y - 44, 100, 46, "#232a33", 2.4, 6) + T(LTR(kg), x, y - 12, 24, "#7ef28a", 800); }
// o: hero [x,y,rot]، kg، tag، zp (وضع زيزو)، agentReach (0..1)، screen
function checkin(t, o) {
  var g = hall(-400, 640) + depBoard(300, 250, t);
  g += T("صالة السفر", 120, 160, 26, GREY, 800);
  // الموظف ورا الكاونتر
  var as = 1.75, ax = 530, AP = POSE.STAND;
  if (o.agentReach) AP = ik(ax, hipY(as), as, POSE.STAND, [2 * ax - lerp(ax - 40, 330, o.agentReach), lerp(hipY(as) + 20, 760, o.agentReach)]);
  g += o.agentReach ? flip(ax, guy(ax, as, AP, { who: "fikri" })) : guy(ax, as, POSE.STAND, { who: "fikri", flip: 1 });
  // السير والميزان
  g += belt(P_CHK, t) + R(180, 858, 160, 26, STEEL, 2.2, 4) + legs(380, 600, 852, 110);
  g += scaleDisp(250, 740, o.kg || "0.0 kg");
  // شنط تانية قدامها؟ لا: الشنطة بتاعتنا بس
  if (o.hero) g += bagS(o.hero[0], o.hero[1], 0.95, HERO, { rot: o.hero[2] || 0, tag: o.tag, glow: o.glow });
  // الكاونتر
  g += R(340, 720, 130, FL - 720, "#c9a77a", 2.6, 4) + R(340, 720, 130, FL - 720, "url(#hatch)", 0, 4) + R(330, 708, 150, 16, "#8a6a4a", 2.4, 3) + R(372, 650, 66, 50, "#2a2f36", 2.2, 4) + R(400, 700, 10, 10, STEELD, 1.4);
  g += T("٧٢١", 405, 690, 18, "#f2c14e", 800);
  // زيزو
  var zs = 1.9, zP = o.zp || POSE.STAND;
  g += guy(o.zx || 90, zs, zP, { mouth: o.zm ? 1 : 0 });
  return g;
}
function wallFront(x, k) { return k <= 0 ? "" : op(k, R(x, 100, 900, FL - 100, "#e2d6bd", 0) + R(x, 100, 900, FL - 100, "url(#grid)", 0) + R(x + 110, 300, 260, 70, "#c4532c", 2.4, 8) + T("ممنوع الدخول", x + 240, 345, 28, "#fff", 900)); }
function wallAt(x, t) {
  var g = R(x, 100, 34, 700 - 100 + 0, "#bfae8c", 2.4) + R(x, 870, 34, FL - 870, "#bfae8c", 2.4) + R(x, 100, 34, FL - 100, "url(#hatch)", 0);
  for (var i = 0; i < 6; i++) { var sw = Math.sin(t * 4 + i) * 3; g += '<path d="M' + f(x + 4 + i * 5) + ' 700 L' + f(x + 4 + i * 5 + sw) + ' 840" stroke="#3a3632" stroke-width="5" stroke-linecap="round" opacity=".85"/>'; }
  return g;
}
// ══ ورا الحيطة ══════════════════════════════════════════════════════
function bhsBg(x1, x2) { return R(x1, 100, x2 - x1, FL - 100, BHS, 0) + R(x1, 100, x2 - x1, FL - 100, "url(#grid)", 0, 0, ' opacity=".6"') + R(x1, FL, x2 - x1, 500, "#9fa49e", 0) + line(x1, FL, x2, FL, INK, 3) + '<path d="M' + x1 + ' 150 H' + x2 + '" stroke="' + STEELD + '" stroke-width="10"/>'; }
function city(t, k) { var g = ""; CITY.forEach(function (c, i) { g += belt(c.P, t, 10, 40) + flowBags(c.P, t, c.n, c.sp, 0.55, i + 2); }); return op(k == null ? 1 : k, g); }
// جهاز الأشعة
function xray(t, o) { return G(0, 290, 1, xray0(t, o)) + line(1095, 870, 1095, FL, STEELD, 6) + line(1285, 870, 1285, FL, STEELD, 6); }
function xray0(t, o) {
  var g = R(1080, 430, 220, 150, "#7f97a8", 2.6, 10) + R(1080, 430, 220, 150, "url(#hatch)", 0, 10) + R(1098, 500, 184, 64, "#2d3a44", 2, 4);
  for (var i = 0; i < 5; i++) g += R(1094 + i * 4, 500, 3, 60, "#1e2428", 0) + R(1282 - i * 4, 500, 3, 60, "#1e2428", 0);
  g += circle(1190, 465, 18, "#f2c14e", false, 2) + '<path d="M1190 465 L1180 449 A18 18 0 0 1 1200 449 Z M1190 465 L1208 465 A18 18 0 0 1 1199 481 Z M1190 465 L1181 481 A18 18 0 0 1 1172 465 Z" fill="' + INK + '"/>' + circle(1190, 465, 4, "#f2c14e", false, 1);
  if (o.beam) for (var j = 0; j < 4; j++) { var yy = 505 + j * 14 + Math.sin(t * 8 + j) * 3; g += op(0.5 + 0.4 * Math.sin(t * 9 + j), line(1110, yy, 1270, yy, "#9fe1ff", 2)); }
  // الشاشة
  g += line(1190, 430, 1190, 400, INK, 3) + R(1110, 300, 160, 100, "#11161c", 2.6, 6);
  if (o.scr) g += clipD("M1116 306 H1264 V394 H1116 Z", R(1116, 306, 148, 88, XR, 0) + bagS(1190, 386, 0.8, "", { xr: 1 }) + (o.red ? R(1116, 306, 148, 88, "none", 0, 0, ' stroke="' + RED + '" stroke-width="' + f(4 + 2 * Math.sin(t * 10)) + '"') + T("؟", 1240, 340, 34, RED, 900) : "") + line(1116, 306 + ((t * 60) % 88), 1264, 306 + ((t * 60) % 88), "#9fe1ff", 2));
  return g;
}
// الحرف اللي بيحوّل الشنطة للسير الجانبي + ترابيزة التفتيش
function rejectArea(t, o) {
  var g = belt(P_REJ, t, 12) + legs(1390, 1560, 925, 80) + R(1570, 896, 130, 16, "#8a6a4a", 2.2, 3) + line(1585, 912, 1585, FL, INK, 3) + line(1685, 912, 1685, FL, INK, 3);
  var a = o.flipper || 0; g += G(1320, 850, 1, R(-6, -46, 12, 50, ORANGE, 2, 4), -60 * a);
  return g;
}
// بوابة الماسحات
function scanArch(t, o) { var oo = {}; for (var k in o) oo[k] = o[k]; oo.by = (o.by || 800) - 290; return G(0, 290, 1, scanArch0(t, oo)) + R(1690, 900, 22, FL - 900, "#5d6a74", 2.2) + R(1828, 900, 22, FL - 900, "#5d6a74", 2.2); }
function scanArch0(t, o) {
  var g = shape("M1690 610 L1690 420 Q1690 400 1710 400 L1830 400 Q1850 400 1850 420 L1850 610 L1828 610 L1828 424 L1712 424 L1712 610 Z", "#5d6a74", true, 2.6);
  var heads = [[1770, 430, 90], [1712, 480, 0], [1828, 480, 180], [1712, 540, 0], [1828, 540, 180], [1770, 598, -90]];
  heads.forEach(function (h) { g += G(h[0], h[1], 1, R(-8, -8, 16, 16, "#232a33", 1.6, 3) + circle(0, 0, 4, RED, false, 0), h[2]); });
  if (o.laser) {
    var bx = o.bx || 1770, by = o.by || 510;
    heads.forEach(function (h, i) { for (var j = -1; j <= 1; j++) { var w = Math.sin(t * 7 + i + j) * 14; g += op(0.55 + 0.35 * Math.sin(t * 11 + i * 2 + j), line(h[0], h[1], bx + w + j * 10, by + j * 12 - w * 0.4, "#ff3b30", 1.6)); } });
  }
  return g + T("SCAN", 1770, 395, 18, INK, 900);
}
// الفرز: سير لحد الدراع، وبعدين صواني ماشية
function trayX(i, t) { return 2040 + wrap(t * 40 + i * 58, 0, 290); }
function sorter(t, o) { return chutes(t) + G(0, 290, 1, sorter0(t, o)); }
function chutes(t) { var g = ""; [P_DXB, P_CAI].forEach(function (c) { var A = c[0], B = c[1]; g += '<path d="M' + f(A[0] - 30) + ' ' + f(A[1]) + ' L' + f(B[0] - 30) + ' ' + f(B[1]) + ' L' + f(B[0] + 40) + ' ' + f(B[1]) + ' L' + f(A[0] + 40) + ' ' + f(A[1]) + ' Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2.4"/>'; }); return g + R(2000, 950, 90, 10, STEELD, 2) + R(2185, 950, 90, 10, STEELD, 2); }
function sorter0(t, o) {
  var g = belt([[1830, 562], [1990, 562]], t) + legs(1840, 1990, 562, 120, FL - 290);
  // اللافتات
  g += R(1950, 470, 90, 40, "#232a33", 2, 6) + T("DXB", 1995, 498, 22, "#f2c14e", 900) + R(2140, 470, 90, 40, o.caiHi ? ORANGE : "#232a33", 2, 6) + T("CAI", 2185, 498, 22, o.caiHi ? "#fff" : "#f2c14e", 900);
  // الدراع
  var a = o.arm || 0; g += circle(1950, 535, 8, STEELD, false, 2) + G(1950, 535, 1, R(0, -6, 80, 12, "#e0b23a", 2.2, 5) + R(70, -22, 12, 44, "#e0b23a", 2.2, 4), 60 * a - 0);
  // الصواني
  g += R(2030, 572, 310, 14, "#4a4642", 2.4, 7) + legs(2040, 2330, 586, 140, FL - 290);
  for (var i = 0; i < 5; i++) { var x = trayX(i, t); g += G(x, 562, 1, '<path d="M-26 0 L26 0 L22 8 L-22 8 Z" fill="#7a8a96" stroke="' + INK + '" stroke-width="2"/>' + line(0, 8, 0, 12, INK, 3), 0); }
  return g;
}
function tray(x, y, tilt) { return G(x, y, 1, '<path d="M-26 0 L26 0 L22 8 L-22 8 Z" fill="#c4532c" stroke="' + INK + '" stroke-width="2"/>', tilt || 0); }
// منطقة التجميع: صندوق معدن (ULD) على عربية
function uld(x, y, n, t, hi) {
  var g = R(x - 80, y + 4, 180, 14, "#4a4642", 2, 4) + circle(x - 50, y + 28, 11, "#2a2622", false, 2) + circle(x + 70, y + 28, 11, "#2a2622", false, 2);
  g += shape("M" + (x - 80) + " " + y + " L" + (x - 80) + " " + (y - 150) + " L" + (x + 60) + " " + (y - 150) + " L" + (x + 100) + " " + (y - 90) + " L" + (x + 100) + " " + y + " Z", "#c9ced2", false, 2.6);
  g += R(x - 72, y - 142, 160, 136, "#2e343a", 0, 0, ' opacity=".25"');
  for (var i = 0; i < n; i++) { var c = i % 3, r = Math.floor(i / 3); g += bagS(x - 52 + c * 52, y - 6 - r * 62, 0.55, BAGC[i % BAGC.length], { rot: 90 }); }
  g += '<path d="M' + (x - 80) + ' ' + (y - 150) + ' L' + (x + 60) + ' ' + (y - 150) + ' L' + (x + 100) + ' ' + (y - 90) + ' L' + (x + 100) + ' ' + y + ' L' + (x - 80) + ' ' + y + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + T("AKE", x + 10, y - 160, 18, GREY, 800);
  return g;
}
function monitor(x, y, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, R(-6, 90, 12, 120, STEELD, 1.6) + R(-110, -90, 220, 180, "#11161c", 3, 10) + clipD("M-100 -80 H100 V80 H-100 Z", R(-100, -80, 200, 160, "#1d2a38", 0) + inner)); }
// كرسي في خريطة الطيارة
function seatMap(t, o) {
  var g = T("رحلة ٧٢١ ✈ CAI", 0, -56, 18, "#f2c14e", 800);
  for (var r = 0; r < 6; r++) for (var c = 0; c < 4; c++) { var x = -75 + r * 30, y = -34 + c * 22 + (c > 1 ? 10 : 0), me = r === 3 && c === 1, fill = "#3f9a5a"; if (me) fill = o.empty ? (Math.sin(t * 8) > 0 ? RED : "#5a2a2a") : (o.ok ? GREEN : (Math.sin(t * 6) > 0 ? "#f2c14e" : "#6a5a2a")); g += R(x, y, 22, 16, fill, 1.2, 4); }
  return g;
}
// ══ الطيارة (قطاع) ═══════════════════════════════════════════════════
function plane(t, o) {
  var x0 = 2900, x1 = 3700, cy = 560, g = "";
  if (!o.fly) g += line(3000, 700, 3000, 905, INK, 6) + circle(3000, 925, 26, "#2a2622", false, 3) + line(3450, 700, 3450, 905, INK, 6) + circle(3450, 925, 26, "#2a2622", false, 3) + circle(3490, 925, 26, "#2a2622", false, 3);
  // الديل والجسم
  g += shape("M" + (x1 - 40) + " " + (cy - 130) + " L" + (x1 + 60) + " " + (cy - 330) + " L" + (x1 + 120) + " " + (cy - 330) + " L" + (x1 + 90) + " " + (cy - 110) + " Z", "#e9ecef", true, 2.6);
  g += '<path d="M' + x0 + ' ' + (cy - 150) + ' L' + (x1 + 40) + ' ' + (cy - 150) + ' Q' + (x1 + 160) + ' ' + (cy - 140) + ' ' + (x1 + 200) + ' ' + (cy - 110) + ' L' + (x1 + 40) + ' ' + (cy + 150) + ' L' + x0 + ' ' + (cy + 150) + ' Q' + (x0 - 190) + ' ' + (cy + 150) + ' ' + (x0 - 200) + ' ' + cy + ' Q' + (x0 - 190) + ' ' + (cy - 150) + ' ' + x0 + ' ' + (cy - 150) + ' Z" fill="#f4f5f6" stroke="' + INK + '" stroke-width="3"/>';
  g += R(x0 - 120, cy - 120, x1 - x0 + 180, 150, "#e8dcc4", 1.6) + R(x0 - 120, cy + 40, x1 - x0 + 180, 100, o.hold ? "#f3d9b8" : "#cfd3d6", 1.6);
  g += line(x0 - 140, cy + 36, x1 + 70, cy + 36, INK, 4);
  // ركاب
  for (var i = 0; i < 11; i++) { var x = x0 - 80 + i * 78; g += R(x, cy - 60, 34, 84, "#46698a", 1.8, 6) + circle(x + 24, cy - 78, 13, SKINB, false, 1.6) + '<path d="M' + f(x + 11) + ' ' + f(cy - 80) + ' a13 13 0 0 1 26 0" fill="' + HAIRC + '"/>'; }
  for (var w = 0; w < 12; w++) g += R(x0 - 100 + w * 78, cy - 112, 16, 22, "#9fc9e0", 1.4, 7);
  // العنبر
  for (var j = 0; j < 7; j++) { var ux = x0 - 80 + j * 120; g += shape("M" + ux + " " + (cy + 136) + " L" + ux + " " + (cy + 56) + " L" + (ux + 80) + " " + (cy + 56) + " L" + (ux + 100) + " " + (cy + 86) + " L" + (ux + 100) + " " + (cy + 136) + " Z", "#c9ced2", false, 2) + bagS(ux + 30, cy + 132, 0.42, BAGC[j % 8], { rot: 90 }) + (j === 3 ? bagS(ux + 74, cy + 132, 0.42, HERO, { rot: 90, glow: o.hold ? 1 : 0 }) : bagS(ux + 74, cy + 132, 0.42, BAGC[(j + 3) % 8], { rot: 90 })); }
  // الجناح
  g += shape("M3230 " + (cy + 30) + " L3480 " + (cy + 30) + " L3300 " + (cy + 120) + " L3130 " + (cy + 120) + " Z", "#d9dde0", true, 2.4);
  return g;
}
function cloud(x, y, s) { return G(x, y, s, '<path d="M-60 20 C-80 20 -80 -10 -55 -10 C-55 -40 -10 -45 0 -20 C10 -45 60 -40 55 -5 C80 -5 80 20 60 20 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'); }
function apron(x1, x2, t) { return R(x1, 100, x2 - x1, 800, SKY, 0) + cloud(3000 + ((t * 10) % 300), 230, 1) + cloud(3500, 180, 0.8) + R(x1, 840, x2 - x1, 400, TARMAC, 0) + line(x1, 840, x2, 840, INK, 3) + '<path d="M' + x1 + ' 900 H' + x2 + '" stroke="#f2c14e" stroke-width="5" stroke-dasharray="40 30"/>'; }
function tug(x, y, t, n, heroAt) {
  var g = R(x, y - 60, 90, 50, "#f2c14e", 2.4, 8) + R(x + 50, y - 90, 30, 34, "#9fc9e0", 2, 4) + circle(x + 20, y - 6, 14, "#2a2622", false, 2) + circle(x + 70, y - 6, 14, "#2a2622", false, 2);
  for (var i = 0; i < n; i++) { var cx = x - 140 - i * 150; g += line(cx + 120, y - 30, cx + 140, y - 30, INK, 3) + R(cx, y - 40, 120, 14, "#4a4642", 2, 4) + circle(cx + 20, y - 8, 11, "#2a2622", false, 2) + circle(cx + 100, y - 8, 11, "#2a2622", false, 2); for (var b = 0; b < 2; b++) g += bagS(cx + 32 + b * 56, y - 40, 0.55, (heroAt === i && b === 1) ? HERO : BAGC[(i * 2 + b) % 8], { glow: heroAt === i && b === 1 ? 1 : 0 }); }
  return g;
}
// ══ صالة الوصول ═════════════════════════════════════════════════════
var P_ARR = [[4120, 852], [4720, 852]];
function arrival(t, o) {
  var g = hall(4080, 4900) + R(4080, 100, 34, 600, "#bfae8c", 2.4) + R(4080, 860, 34, FL - 860, "#bfae8c", 2.4);
  g += R(4250, 200, 220, 60, "#232a33", 2.4, 8) + T("الوصول  CAI", 4360, 240, 26, "#f2c14e", 900);
  g += belt(P_ARR, t, 16, 45) + R(4130, 860, 590, 60, STEEL, 2.4, 10) + R(4130, 860, 590, 60, "url(#hatch)", 0, 10);
  g += flowBags(P_ARR, t, 6, 0.06, 0.8, 5, function (p) { return o.heroP != null && Math.abs(p - o.heroP) < 0.08; });
  if (o.heroP != null) { var q = onPath(P_ARR, o.heroP); g += bagS(q[0], q[1], 0.8, HERO, { rot: q[2], tag: 1, glow: o.glow || 0 }); }
  var zs = 1.9; g += guy(4770, zs, o.zp || POSE.STAND, { flip: 1, mouth: o.smile ? 1 : 0 });
  return g;
}

// ══ العالم كله ═════════════════════════════════════════════════════
// o: hero [x,y,rot]، heroOn ("chk"/"world"/null) ...
function world(t, o) {
  o = o || {}; var g = "";
  g += checkin(t, o.chk || {});
  g += bhsBg(634, 2560) + wallAt(600, t);
  g += belt(P_MAIN, t) + legs(620, 1960, 852, 160);
  // شنط تانية على السير الأساسي
  g += flowBags(P_MAIN, t, 9, 0.045, 0.72, 1, function (p) { var x = lerp(600, 1960, p); if (x < 640) return true; return (x > 1060 && x < 1320) || (o.clear && Math.abs(x - o.clear) < 110); });
  g += rejectArea(t, o) + xray(t, o) + scanArch(t, o) + sorter(t, o);
  if (o.rejBag != null) { var q = onPath(P_REJ, o.rejBag); g += bagS(q[0], q[1], 0.72, "#46698a", { rot: q[2], open: o.rejOpen || 0 }); }
  if (o.otherDxb != null) { var q2 = o.otherDxb; g += bagS(q2[0], q2[1], 0.72, "#6b7d3c", { rot: q2[2] || 0 }); }
  // منطقة رحلتك
  g += uld(2420, 900, o.uldN == null ? 5 : o.uldN, t);
  if (o.worker) g += o.worker;
  g += '<path d="M2560 100 V' + FL + '" stroke="' + INK + '" stroke-width="3"/>' + apron(2563, 4080, t) + plane(t, o) + (o.tug || "");
  g += arrival(t, o.arr || {});
  if (o.hero) g += bagS(o.hero[0], o.hero[1], o.hs || 0.72, HERO, { rot: o.hero[2] || 0, tag: 1, glow: o.glow || 0 });
  g += o.wallFront ? wallFront(634, o.wallFront) : "";
  return g;
}
function LTR(s) { return "\u2066" + s + "\u2069"; }
function H(P, p) { var q = onPath(P, p); return [q[0], q[1], q[2]]; }
function zoomAt(cx, cy, z, inner) { return '<g transform="translate(320 522) scale(' + f(z) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + inner + '</g>'; }
function window2(y0, h, cx, cy, z, inner) { return clipD("M20 " + y0 + " H620 V" + (y0 + h) + " H20 Z", '<g transform="translate(320 ' + f(y0 + h / 2) + ') scale(' + f(z) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + inner + '</g>') + R(20, y0, 600, h, "none", 3, 14); }
function smallPlane(x, y, s, rot) { return G(x, y, s, shape("M-40 0 C-40 -8 30 -10 44 -4 C50 -2 50 2 44 4 C30 10 -40 8 -40 0 Z", "#f4f5f6", false, 2.2) + shape("M0 -2 L-18 -34 L-6 -34 L18 -2 Z", "#d9dde0", false, 2) + shape("M0 2 L-18 30 L-6 30 L18 2 Z", "#d9dde0", false, 2) + shape("M-36 -2 L-46 -18 L-38 -18 L-26 -3 Z", "#d9dde0", false, 1.8), rot || 0); }

// ══ المشاهد ═════════════════════════════════════════════════════════
var REACH = poseHand(-10, 30, 0);
// 0: الهوك: فوق بتسلّم الشنطة، تحت لاقيتها على السير في بلد تانية
shot(0, camMove([320, 522, 1.0], [320, 522, 1.03]), function (u, d, t) {
  var p = ease((u - 0.4) / 2.0), hx = lerp(150, 250, p);
  var top = checkin(t, { hero: [hx, 852 - 26, 0], kg: p > 0.9 ? "23.4 kg" : "0.0 kg", tag: p > 0.95 ? 1 : 0, zp: p < 1 ? ik(90, hipY(1.9), 1.9, POSE.STAND, [hx - 20, 852 - 26 - 92]) : POSE.STAND, zx: 90 });
  var hp = clamp((u - 2.6) / 2.4) * 0.62 + 0.05;
  var bot = arrival(t, { heroP: hp, glow: u > 4.4 ? 1 : 0, smile: u > 4.4, zp: u > 4.6 ? poseHand(-20, -60, 0) : POSE.STAND });
  var s = paper() + window2(130, 380, 300, 760, 0.82, top) + window2(560, 400, 4480, 760, 0.8, bot);
  // طيارة رايحة من فوق لتحت
  var k = clamp((u - 1.8) / 1.6), px = lerp(80, 560, k), py = 535 + Math.sin(k * 3.14) * -30;
  s += '<path d="M80 535 Q320 475 560 535" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 8" fill="none" opacity=".5"/>' + (k > 0 && k < 1 ? smallPlane(px, py, 0.7, lerp(-8, 8, k)) : "");
  s += nb("بعد ساعات…", 470, 150, (u - 2.0) / 0.4, 18);
  s += qMark(540, 620, (u - 4.9) / 0.4, t);
  return s;
});
// 1: آلاف الشنط، والحمرا بتعرف طريقها إزاي؟
// منظر من فوق لشبكة السيور (كلها على الأرض)
var MAPP = [
  [[40, 120], [540, 120]], [[540, 120], [540, 300], [100, 300], [100, 480], [540, 480]], [[40, 200], [300, 200], [300, 420], [460, 420], [460, 560]],
  [[160, 40], [160, 260], [420, 260], [420, 380], [560, 380]], [[40, 540], [380, 540], [380, 340], [240, 340], [240, 160]], [[500, 40], [500, 200], [380, 200]]
];
function topMap(t, k, hi) {
  k = pop(k); if (k <= 0) return ""; var g = card(-300, -300, 600, 600, "#cfd3cd") + R(-290, -290, 580, 580, "url(#grid)", 0, 10);
  var Ps = MAPP.map(function (P) { return P.map(function (q) { return [q[0] - 300, q[1] - 300]; }); });
  Ps.forEach(function (P) { var d = poly(P); g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BELT + '" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BELTL + '" stroke-width="2.5" fill="none" stroke-dasharray="5 9" stroke-dashoffset="' + f(-t * 40) + '"/>'; });
  Ps.forEach(function (P, j) { for (var i = 0; i < 9; i++) { var q = along(P, wrap(t * 0.05 + i / 9 + j * 0.07, 0, 1)); g += R(q[0] - 7, q[1] - 6, 14, 12, BAGC[(i + j) % 8], 1.4, 3); } });
  var hq = along(Ps[1], wrap(t * 0.05, 0, 1)); g += R(hq[0] - 9, hq[1] - 8, 18, 16, HERO, 2, 3);
  if (hi) g += ring(hq[0], hq[1], 26, t, hi) + qMark(hq[0] + 50, hq[1] - 70, hi * 2 - 1, t);
  return G(320, 600, k, g);
}
// 1: آلاف الشنط، والحمرا بتعرف طريقها إزاي؟
shot(1, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + topMap(t, (u - 0.05) / 0.4, ease((u - 0.8) / 0.8));
  s += nb("آلاف الشنط", 320, 220, (u - 0.4) / 0.4, 30);
  return s;
});
// 2: الميزان والتاج
shot(2, camMove([300, 770, 1.45], [320, 760, 1.6]), function (u, d, t) {
  var kg = (Math.min(23.4, u * 14)).toFixed(1) + " kg", rk = ease((u - 1.6) / 0.9) - ease((u - 3.2) / 0.6);
  var s = world(t, { chk: { hero: [255, 826, 0], kg: kg, tag: (u - 2.4) / 0.4, agentReach: rk, glow: 0 } });
  s += label(255, 700, 200, 590, "bag tag", ORANGE, ease((u - 2.8) / 0.6), 26);
  s += label(250, 710, 330, 600, "", OLIVE, 0);
  return s;
});
// 3: التاج نفسه مكبّر
function bigTag(u, t) {
  var g = R(-260, -150, 520, 300, "#fff", 3, 18) + R(-260, -150, 520, 70, ORANGE, 3, 18) + R(-260, -100, 520, 20, ORANGE, 0);
  g += T("CAI", 150, -98, 52, "#fff", 900) + T("القاهرة", -150, -102, 34, "#fff", 900);
  var k1 = ease((u - 0.5) / 0.8); g += op(k1, T(LTR("0077 482916"), 0, -20, 52, INK, 900));
  var k2 = clamp((u - 2.6) / 1.0); for (var i = 0; i < 46; i++) { if (i / 46 > k2) break; var w = 2 + (hash(i * 7) * 5 | 0); g += R(-210 + i * 9.2, 10, w, 100, INK, 0); }
  g += T("رحلة ٧٢١", -200, 136, 20, GREY, 800, "start");
  return g;
}
shot(3, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + G(320, 520, 1, bigTag(u, t), Math.sin(t * 1.2) * 1.5);
  s += callout("1", 120, 470, (u - 1.0) / 0.4) + nb("١٠ أرقام", 190, 720, (u - 1.2) / 0.4, 22);
  s += callout("2", 80, 600, (u - 2.9) / 0.4) + nb("باركود", 450, 720, (u - 3.0) / 0.4, 22);
  s += ring(470, 410, 70, t, ease((u - 4.4) / 0.8)) + nb("المطار اللي رايحله", 420, 300, (u - 4.6) / 0.4, 20);
  s += bagS(150, 940, 1.3, HERO, { tag: 1 });
  return s;
});
// 4: الرقم بيتربط بيك في الكمبيوتر
shot(4, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper() + G(170, 760, 0.45, bigTag(9, t), -8);
  var scr = T("الراكب: زيزو", 0, -34, 26, "#fff", 800) + T("رحلة ٧٢١ ✈ CAI", 0, 8, 24, "#f2c14e", 800) + T(LTR("0077 482916"), 0, 54, 26, "#7ef28a", 800);
  s += G(400, 380, 1.3, R(-6, 90, 12, 60, STEELD, 1.6) + R(-120, -90, 240, 180, "#11161c", 3, 10) + R(-110, -80, 220, 160, "#1d2a38", 0) + op(ease((u - 0.4) / 0.5), scr));
  var P = [[220, 700], [300, 600], [400, 540]];
  s += '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 50) + '"/>' + flow(P, t, 4, ORANGE, 0.8, 7);
  s += check(520, 640, (u - 1.6) / 0.4);
  return s;
});
// 5: الشنطة على السير وبتختفي ورا الحيطة
shot(5, camMove([420, 760, 1.2], [470, 760, 1.25]), function (u, d, t) {
  var p = ease(u / 2.4), hx = lerp(255, 700, p);
  var s = world(t, { chk: { hero: hx < 640 ? [hx, 845, 0] : null, tag: 1, kg: "23.4 kg" }, wallFront: 1 });
  return s;
});
// 6: ورا الحيطة: سيور طويلة على الأرض، وبعدين منظر من فوق للشبكة
shot(6, function (u, d) { return u < 3.3 ? [lerp(700, 1250, ease(u / 3.3)), lerp(760, 720, ease(u / 3.3)), lerp(1.15, 0.55, ease(u / 3.3))] : [320, 540, 1 + (u - 3.3) * 0.02]; }, function (u, d, t) {
  if (u < 3.3) return world(t, { chk: { kg: "0.0 kg" }, wallFront: 1 - ease((u - 0.3) / 1.0), hero: H(P_MAIN, 0.06 + ease(u / 3.3) * 0.1), glow: 1 });
  return paper() + topMap(t, (u - 3.3) / 0.4, 0) + numBox("عشرات الكيلومترات", 320, 200, (u - 3.6) / 0.4, 30);
});
// 7: جهاز الأشعة
shot(7, camMove([1170, 790, 1.25], [1190, 780, 1.4]), function (u, d, t) {
  var p = ease(u / 1.6), hx = lerp(980, 1190, p), inside = hx > 1085;
  var s = world(t, { hero: inside ? null : [hx, 845, 0], beam: inside, scr: inside, glow: 0 });
  if (inside) s += op(0.75, bagS(hx, 845, 0.72, "", { xr: 1 }));
  s += label(1250, 740, 1360, 600, "أشعة", BLUE, ease((u - 0.5) / 0.6), 26);
  s += nb("من غير ما حد يفتحها", 1190, 1000, (u - 2.8) / 0.4, 18);
  return s;
});
// 8: شنطة مش مفهومة ← سير جانبي ← موظف يشوفها
shot(8, camMove([1260, 780, 1.1], [1500, 790, 1.1]), function (u, d, t) {
  var rp = ease((u - 1.2) / 1.6), op_ = ease((u - 3.0) / 0.6);
  var OP = ik(1700, hipY(1.6), 1.6, POSE.STAND, [2 * 1700 - lerp(1680, 1600, op_), lerp(hipY(1.6) - 10, 880, op_)]);
  var s = world(t, { beam: 1, scr: 1, red: 1, flipper: rp > 0 && rp < 0.4 ? 1 : 0, rejBag: lerp(0, 0.95, rp), rejOpen: op_ * 0.8, worker: flip(1700, guy(1700, 1.6, OP, { who: "fikri" })), clear: 1190 });
  s += label(1460, 930, 1420, 1060, "سير جانبي", ORANGE, ease((u - 1.6) / 0.6), 24);
  return s;
});
// 9: بوابة الماسحات
shot(9, camMove([1730, 800, 1.25], [1770, 790, 1.4]), function (u, d, t) {
  var hx = lerp(1560, 1770, ease(u / 2.0));
  var s = world(t, { hero: [hx, 845, 0], laser: u > 1.2, bx: hx + 20, by: 800, clear: 1770 });
  s += label(1830, 720, 1900, 590, "ماسحات", BLUE, ease((u - 1.0) / 0.6), 26);
  return s;
});
// 10: بتقرا الباركود حتى لو الشنطة مقلوبة
shot(10, camMove([1770, 800, 1.5], [1770, 800, 1.6]), function (u, d, t) {
  var rot = lerp(0, 90, ease((u - 0.3) / 0.8)) + lerp(0, 90, ease((u - 2.0) / 0.8));
  var s = world(t, { hero: [1770, rot > 135 ? 765 : (rot > 45 ? 812 : 845), rot], laser: 1, bx: 1770, by: 805, clear: 1770 });
  s += check(1900, 720, (u - 3.2) / 0.4) + nb(rot > 135 ? "مقلوبة" : (rot > 45 ? "على جنبها" : ""), 1770, 1000, rot > 45 ? 1 : 0, 18);
  return s;
});
// 11: الكمبيوتر عرف: القاهرة، رحلة ٧٢١
shot(11, camMove([1770, 760, 1.3], [1770, 760, 1.36]), function (u, d, t) {
  var s = world(t, { hero: [1770, 845, 0], laser: 1, bx: 1790, by: 800, clear: 1770 });
  var inner = T("CAI", 0, -22, 56, "#f2c14e", 900) + T("القاهرة", 0, 22, 30, "#fff", 900) + T("رحلة ٧٢١", 0, 62, 24, "#7ef28a", 800);
  s += monitor(1770, 520, inner, (u - 0.3) / 0.4);
  return s;
});
// 12: دراع بيزق، وصينية بتميل
shot(12, camMove([1990, 820, 1.2], [2150, 830, 1.2]), function (u, d, t) {
  var a1 = ease((u - 0.6) / 0.5) - ease((u - 1.6) / 0.5), gp = clamp((u - 0.9) / 1.0);
  var o = { arm: a1, otherDxb: u < 0.9 ? [lerp(1900, 1985, ease(u / 0.9)), 845, 0] : H(P_DXB, gp) };
  var tilt = ease((u - 3.6) / 0.5), sl = clamp((u - 4.1) / 1.0), hero;
  if (u < 2.0) hero = [lerp(1830, 1990, ease(u / 2.0)), 845, 0];
  else if (sl <= 0) { var tx = lerp(2050, 2175, ease((u - 2.0) / 1.6)); hero = [tx, 843, 28 * tilt]; o.myTray = [tx, tilt]; }
  else hero = H(P_CAI, sl);
  o.hero = hero; o.caiHi = u > 3.0;
  var s = world(t, o);
  if (o.myTray) s += tray(o.myTray[0], 852, 28 * o.myTray[1]); else if (sl > 0) s += tray(2175, 852, 28 * (1 - clamp(sl * 2)));
  s += label(2000, 815, 1960, 640, "دراع", ORANGE, ease((u - 0.7) / 0.5), 24) + label(2175, 865, 2260, 640, "صينية بتميل", ORANGE, ease((u - 3.6) / 0.5), 22);
  return s;
});
// 13: منطقة رحلتك: العامل بيرصّها في صندوق معدن
shot(13, camMove([2330, 780, 1.2], [2370, 770, 1.25]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.6), ws = 1.6, wx = 2290;
  var tg = [lerp(2235, 2420, k), lerp(900, 700, Math.sin(k * 3.14) * 0.6 + k * 0.4)];
  var WP = ik(wx, hipY(ws), ws, lerpPose(POSE.STAND, POSE.LIFT, Math.sin(k * 3.14) * 0.3), tg);
  var hb = k < 1 ? [tg[0], tg[1] + 50, k * 90] : null;
  var s = world(t, { hero: u < 1.4 ? H(P_CAI, 1) : hb, uldN: k >= 1 ? 6 : 5, worker: guy(wx, ws, WP, { vest: 1 }), caiHi: 1 });
  if (k >= 1) s += op(1, bagS(2472, 900 - 6 - 62 * 1 - 62, 0.55, HERO, { rot: 90, glow: 1 }));
  s += label(2440, 830, 2420, 1020, "صندوق معدن", OLIVE, ease((u - 3.2) / 0.6), 24);
  return s;
});
// 14: صاحب الشنطة ركب ولا لأ؟
shot(14, camMove([2400, 560, 1.1], [2420, 560, 1.18]), function (u, d, t) {
  var s = world(t, { uldN: 6, worker: guy(2290, 1.6, POSE.STAND, { vest: 1 }), caiHi: 1 });
  s += bagS(2472, 776, 0.55, HERO, { rot: 90, glow: 1 });
  s += monitor(2400, 360, seatMap(t, {}), (u - 0.3) / 0.4);
  s += '<path d="M2472 760 Q2520 560 2420 420" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="8 8" stroke-dashoffset="' + f(-t * 40) + '"/>';
  s += nb("ركب ولا لأ؟", 2400, 160, (u - 2.6) / 0.4, 26);
  return s;
});
// 15: مركبش ← الشنطة تنزل
shot(15, camMove([2420, 600, 1.1], [2420, 640, 1.1]), function (u, d, t) {
  var k = ease((u - 1.2) / 1.4), ws = 1.6;
  var hb = [lerp(2472, 2260, k), lerp(776, 840, k), lerp(90, 0, k)];
  var WP = ik(2290, hipY(ws), ws, POSE.STAND, [hb[0] + 10, hb[1] - 70]);
  var s = world(t, { uldN: 6, worker: guy(2290, ws, k > 0 ? WP : POSE.STAND, { vest: 1 }), caiHi: 1 });
  s += bagS(hb[0], hb[1], 0.55, HERO, { rot: hb[2], glow: 1 }) + (k > 0.2 ? R(hb[0] - 40, hb[1] - 70, 80, 74, "none", 0, 10, ' stroke="' + RED + '" stroke-width="4"') : "");
  s += monitor(2400, 360, seatMap(t, { empty: 1 }), 1) + crossMark(2470, 330, 0.8, (u - 0.4) / 0.4);
  s += nb("مفيش شنطة تطير من غير صاحبها", 2420, 240, (u - 3.0) / 0.4, 18);
  return s;
});
// 16: لوكربي ١٩٨٨ (كارت سيبيا)
shot(16, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/>' + R(-600, -600, 1840, 2200, "url(#hatch)", 0);
  var k = clamp(u / d); s += smallPlane(lerp(60, 600, k), 330 - k * 40, 2.2, -4);
  s += numBox("١٩٨٨", 320, 200, (u - 1.6) / 0.4, 40) + T("لوكربي", 320, 470, 46, SEPD, 900);
  s += bagS(220, 830, 1.6, "#8a6a3e", { glow: 0.6 * (0.5 + 0.5 * Math.sin(t * 4)) });
  s += op(ease((u - 4.0) / 0.5), R(380, 620, 160, 220, "none", 0, 12, ' stroke="' + SEPD + '" stroke-width="4" stroke-dasharray="10 8"') + T("؟", 460, 770, 110, SEPD, 900)) + T("من غير صاحبها", 320, 920, 30, SEPD, 900);
  return s;
});
// 17: جوه الطيارة: عنبر فيه ضغط وتدفية
shot(17, camMove([3300, 560, 0.9], [3300, 600, 1.05]), function (u, d, t) {
  var s = R(2000, -200, 2200, 1600, SKY, 0); for (var i = 0; i < 5; i++) s += cloud(4000 - wrap(t * 160 + i * 300, 0, 1500), 300 + (i % 3) * 260, 0.9);
  s += G(0, 8 * Math.sin(t * 1.4), 1, plane(t, { fly: 1, hold: 1 }) + heatWaves(3260, 690, 500, t, ease((u - 2.6) / 0.5), 5, ORANGE));
  s += label(3400, 650, 3300, 900, "عنبر", OLIVE, ease((u - 0.8) / 0.5), 28) + op(ease((u - 2.0) / 0.4), arrows(t, 3120, 780, 3120, 700, 3, BLUE, 30)) + nb("ضغط", 3120, 820, (u - 2.0) / 0.4, 22) + nb("تدفية", 3520, 820, (u - 2.6) / 0.4, 22);
  return s;
});
// 18: الوصول: الجرار بيوصّل الشنط لسير الوصول
shot(18, camMove([3300, 720, 0.85], [4420, 720, 0.95]), function (u, d, t) {
  var k = ease(u / (d - 0.6)), tx = lerp(3400, 4120, k);
  var heroP = u > d - 1.8 ? clamp((u - (d - 1.8)) / 1.6) * 0.75 + 0.05 : null;
  var s = world(t, { tug: k < 0.97 ? tug(tx, 900, t, 2, heroP == null ? 0 : -1) : "", arr: { heroP: heroP, glow: 1, smile: heroP > 0.5 } });
  s += label(4560, 790, 4520, 480, "صالة الوصول", OLIVE, ease((u - 3.4) / 0.6), 24);
  return s;
});
// 19: أقل من ٧ من كل ألف
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.2, 1.6, 0, 1000), bad = [57, 213, 388, 501, 640, 777, 919];
  for (var i = 0; i < 1000; i++) { if (i >= n) break; var c = i % 25, r = Math.floor(i / 25), x = 70 + c * 20.5, y = 260 + r * 15, b = bad.indexOf(i) >= 0 && u > 1.8; s += R(x, y, 15, 11, b ? ORANGE : BLUE, b ? 1.4 : 0, 3, b ? "" : ' opacity=".55"'); if (b) s += ring(x + 7, y + 5, 16, t, ease((u - 1.9) / 0.5)); }
  s += numBox("أقل من ٧ من كل ١٠٠٠", 320, 920, (u - 1.9) / 0.4, 28);
  return s;
});
// ══ دنفر ═══════════════════════════════════════════════════════════
function tents(x, y, w, t) { var d = "M" + (x - w / 2) + " " + y, n = 6; for (var i = 0; i < n; i++) { var a = x - w / 2 + i * w / n; d += " L" + f(a + w / n / 2) + " " + f(y - 120 - (i % 2) * 30) + " L" + f(a + w / n) + " " + y; } return shape(d + " Z", "#f7f5ef", true, 2.6) + R(x - w / 2, y, w, 90, "#c9c2b3", 2.4); }
var DV = [[60, 820], [200, 700], [380, 760], [580, 620]];
function dcv(x, y, rot, col, open, t) { return G(x, y, 1, R(-40, -10, 80, 22, "#3d4a5c", 2, 5) + circle(-26, 14, 7, "#2a2622", false, 1.6) + circle(26, 14, 7, "#2a2622", false, 1.6) + bagS(0, -10, 0.6, col, { open: open }), rot); }
function tracks(t, grey) { var c = grey ? "#9a958c" : "#5d6a74"; return '<path d="M-40 860 C150 860 150 700 320 700 S520 560 700 560" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M-40 860 C150 860 150 700 320 700 S520 560 700 560" stroke="' + c + '" stroke-width="9" fill="none"/>' + '<path d="M-40 520 C120 520 220 640 320 640 S520 760 700 760" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M-40 520 C120 520 220 640 320 640 S520 760 700 760" stroke="' + c + '" stroke-width="9" fill="none"/>'; }
function cloth(x, y, s, rot, col, kind) { var d = kind === 0 ? "M-20 -14 L-8 -18 Q0 -12 8 -18 L20 -14 L26 -2 L16 0 L14 20 L-14 20 L-16 0 L-26 -2 Z" : "M-6 -18 L6 -18 L6 6 L18 12 L14 20 L-6 14 Z"; return G(x, y, s, shape(d, col, false, 2), rot); }
function reporter(x, t, i) { var fl = Math.sin(t * 6 + i * 2) > 0.85; return guy(x, 1.3, poseHand(-30, -60, 0), { who: i % 2 ? "fikri" : "" }) + G(x + 50, hipY(1.3) - 112, 1, R(-14, -10, 28, 20, "#2a2622", 1.6, 3) + circle(4, 0, 6, "#5d6a74", false, 1.4)) + (fl ? circle(x + 58, hipY(1.3) - 112, 26, "#fff8c0", false, 0) : ""); }
shot(20, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = R(-600, -600, 1840, 1400, SKY, 0) + R(-600, 800, 1840, 600, "#d8cfb8", 0) + line(-600, 800, 1240, 800, INK, 3);
  s += op(1 - ease((u - 2.4) / 0.6), tents(320, 600, 560, t) + T("DEN", 320, 660, 40, INK, 900));
  s += numBox("١٩٩٤", 320, 210, (u - 0.3) / 0.4, 40) + nb("دنفر 🇺🇸", 320, 330, (u - 1.0) / 0.4, 26);
  var k = ease((u - 2.4) / 0.6);
  if (k > 0) { s += op(k, '<rect x="-600" y="380" width="1840" height="700" fill="' + BHS + '"/>' + tracks(t)); for (var i = 0; i < 4; i++) { var p = wrap(t * 0.25 + i / 4, 0, 1), q = along([[-40, 860], [150, 790], [320, 700], [520, 610], [700, 560]], p); s += op(k, dcv(q[0], q[1] - 18, -20, BAGC[i], 0, t)); } }
  s += nb("أذكى نظام شنط", 320, 980, (u - 3.0) / 0.4, 24);
  return s;
});
shot(21, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var sh = u > 1.4 ? Math.sin(t * 40) * 6 : 0, s = R(-600, -600, 1840, 2200, BHS, 0) + R(-600, -600, 1840, 2200, "url(#grid)", 0);
  s += G(sh, 0, 1, tracks(t));
  var crash = ease((u - 1.2) / 0.5);
  s += dcv(lerp(100, 300, crash), lerp(780, 700, crash), -20 + crash * 30, "#46698a", crash, t) + dcv(lerp(560, 340, crash), lerp(740, 690, crash), 15 - crash * 50, "#6b7d3c", crash, t);
  for (var i = 0; i < 10; i++) { var p = clamp((u - 1.4 - i * 0.12) / 2.4), a = i * 0.7 + 0.3; if (p <= 0) continue; s += cloth(320 + Math.cos(a) * 260 * p, 680 - Math.sin(a * 0.8 + 1) * 380 * p + 300 * p * p, 1.2, t * 200 + i * 40, BAGC[i % 8], i % 2); }
  for (var j = 0; j < 3; j++) s += reporter(90 + j * 140, t, j);
  s += crossMark(320, 520, 1, (u - 1.5) / 0.4);
  return s;
});
shot(22, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var off = ease((u - 3.2) / 0.6), s = R(-600, -600, 1840, 2200, off > 0.5 ? "#a9aaa4" : BHS, 0) + G(0, 260, 1, tracks(t, off > 0.5));
  s += G(320, 330, 1, R(-230, -70, 460, 140, "#232a33", 3, 12) + T("OPENING DELAYED", 0, 0, 36, "#f2c14e", 900) + T("الافتتاح اتأجّل", 0, 44, 26, "#fff", 800));
  var m = counter(u, 0.4, 2.6, 0, 16); s += calPage(320, 600, ar(m) + " شهر", (u - 0.3) / 0.4);
  s += op(off, crossMark(320, 820, 1.4, 1) + numBox("٢٠٠٥: اتلغى", 320, 960, 1, 26));
  return s;
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
