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
// ليه ريحة البُق وحشة الصبح: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–16 على رسمة واحدة: قطاع جانبي للراس والبُق (mouthSec): اللسان، السنان، سقف الحلق، الزور، غدد الريق، البكتيريا.
// السطور 0 و7 في أوضة النوم (bedroom)، والسطر 1 في الحمام (bathroom)، والسطور 17–18 في المطبخ (kitchen). السطر 22 مشهد المتابعة (pageCard).

var NIGHT = "#2d3550", WALLB = "#e9dcc2", FLOORB = "#b98a5a", WOOD = "#9a6a3e", SHEET = "#e8e0cc", BLANK = "#c9a24a", TILE = "#dfe9ec",
    FLESH = "#f3d5c0", CAV = "#9a4650", TONG = "#e07f86", TONGD = "#c4636b", GUM = "#e9a3a3", NASAL = "#ecc0b8", GLAND = "#f0c56a", SALIVA = "#7fb6dc",
    GAS = "#d9c43a", STINK = "#8fae4a", SEPIA = "#e8d6ae", SEPD = "#8a6a3e", RED = "#d9483e";
var BAC = ["#7fb069", "#9b7bb8", "#e3a04a", "#6fa3c8"];

// ══ أدوات صغيرة ═════════════════════════════════════════════════════
function stinkLines(x, y, t, k, n, len, col, dir) {   // خطوط ريحة متموجة طالعة
  var s = ""; if (k <= 0) return s; n = n || 3; len = len || 120;
  for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + i / n, 0, 1), d = ""; for (var j = 0; j <= 12; j++) { var q = j / 12; d += (j ? " L" : "M") + f(x + (dir || 1) * q * len * 0.7 + Math.sin(q * 7 - t * 5 + i * 2) * 9) + " " + f(y - q * len - p * 30 + (i - 1) * 16); } s += '<path d="' + d + '" stroke="' + (col || STINK) + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p * 0.7)) + '"/>'; }
  return s;
}
function brushS(x, y, s, rot, foam) {   // فرشة سنان: الراس عند 0,0 والإيد لليمين
  var g = R(0, -7, 150, 14, "#4fb0c6", 2.2, 7) + R(-46, -12, 50, 16, BONE, 2, 4);
  for (var i = 0; i < 7; i++) g += R(-42 + i * 6.5, -28, 4, 16, i % 2 ? "#fff" : "#9fd3e6", 0.8, 1);
  if (foam) for (var j = 0; j < 5; j++) g += circle(-40 + j * 9, -30 - (j % 2) * 6, 6, "#fff", false, 1.2);
  return G(x, y, s, g, rot || 0);
}
function scraperS(x, y, s, rot) {   // مكشطة لسان على شكل U
  return G(x, y, s, '<path d="M0 -40 C-30 -40 -30 40 0 40" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 -40 C-30 -40 -30 40 0 40" stroke="#3fae9a" stroke-width="8" fill="none" stroke-linecap="round"/>' + R(0, -46, 150, 12, "#3fae9a", 2, 6) + R(0, 34, 150, 12, "#3fae9a", 2, 6), rot || 0);
}
function glassW(x, y, s, lvl) { var h = 110 * clamp(lvl); return G(x, y, s, R(-34, -110 + (110 - h), 68, h, SALIVA, 0, 4) + '<path d="M-38 -116 L-32 0 L32 0 L38 -116" stroke="' + INK + '" stroke-width="2.6" fill="#fff" fill-opacity=".35"/>'); }
function moon(x, y, r, col) { return G(x, y, 1, '<path d="M' + f(r * 0.3) + ' ' + f(-r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(r * 0.9) + ' ' + f(r * 0.5) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 0 1 ' + f(r * 0.3) + ' ' + f(-r) + ' Z" fill="' + (col || "#f3e7b5") + '" stroke="' + INK + '" stroke-width="2.2"/>'); }
function bacterium(x, y, s, col, t, i) {
  var w = Math.sin(t * 5 + i * 1.7) * 12, kind = i % 3, g;
  if (kind === 0) g = '<rect x="-14" y="-6" width="28" height="12" rx="6" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + circle(-4, 0, 1.8, INK, false, 0) + circle(5, 0, 1.8, INK, false, 0);
  else if (kind === 1) g = circle(0, 0, 8, col, false, 1.6) + circle(9, 4, 6, col, false, 1.4);
  else g = '<path d="M-14 0 q7 -9 14 0 q7 9 14 0" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-14 0 q7 -9 14 0 q7 9 14 0" stroke="' + col + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g, w + i * 40);
}
function gasBub(x, y, r, txt, k) { return pbub(x, y, k, circle(0, 0, r, GAS, false, 2.2) + '<circle cx="' + f(-r * 0.35) + '" cy="' + f(-r * 0.35) + '" r="' + f(r * 0.22) + '" fill="#fff" opacity=".7"/>' + (txt ? T(txt, 0, r * 0.32, r * 0.9, INK, 900) : "")); }
function eggBad(x, y, s, t) { var w = Math.sin(t * 3) * 4; return G(x, y, s, shape("M-40 10 C-40 -40 -16 -70 0 -70 C16 -70 40 -40 40 10 C40 40 20 56 0 56 C-20 56 -40 40 -40 10 Z", "#e9dfc8", true, 2.6) + '<path d="M-38 -4 L-22 -16 L-8 0 L6 -18 L20 -2 L38 -12" stroke="' + INK + '" stroke-width="2.6" fill="none"/>' + E(0, 30, 22, 12, "#b9b23a", 2) + stinkLines(-10, -70, t, 1, 3, 90), w); }
function cabbage(x, y, s, t) { var g = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283; g += E(Math.cos(a) * 26, Math.sin(a) * 22, 34, 28, i % 2 ? "#8fae5a" : "#a3c06a", 2.2); } g += circle(0, 0, 30, "#b9cf7e", false, 2.2) + '<path d="M0 -26 C-6 -6 -6 10 0 26 M-24 -6 C-8 0 8 0 24 -6" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + circle(18, 16, 7, "#7a6a3a", false, 1.4) + circle(-20, -18, 5, "#7a6a3a", false, 1.2); return G(x, y, s, g + stinkLines(-10, -60, t, 1, 3, 90)); }
function bookS(x, y, s, open, hi) {   // قاموس قديم بيتفتح
  var g = "", k = ease(open);
  g += shape("M0 10 L-" + f(220 * k + 10) + " 0 L-" + f(220 * k + 10) + " -300 L0 -290 Z", "#f4ecd6", false, 2.6) + shape("M0 10 L230 0 L230 -300 L0 -290 Z", "#f4ecd6", false, 2.6);
  if (k < 0.98) g += shape("M0 10 L" + f(lerp(230, -220, k)) + " 0 L" + f(lerp(230, -220, k)) + " -300 L0 -290 Z", "#7a4a2a", true, 2.6);
  if (k > 0.5) { var o2 = (k - 0.5) * 2; for (var i = 0; i < 8; i++) g += op(o2, line(-200, -260 + i * 30, -30, -258 + i * 30, GREY, 3)); for (var j = 0; j < 8; j++) if (j !== 3) g += op(o2, line(30, -258 + j * 30, 200, -260 + j * 30, GREY, 3)); if (hi) g += op(o2 * hi, R(24, -178, 186, 36, "#f6e27a", 0, 4)) + op(o2, '<text x="117" y="-151" text-anchor="middle" style="font:800 26px Noto Sans;fill:' + INK + '">halitosis</text>'); }
  return G(x, y, s, g);
}
function bottleS(x, y, s, t, label) {   // إزازة غسول
  return G(x, y, s, R(-14, -150, 28, 26, "#f4efe0", 2.4, 4) + R(-20, -128, 40, 16, "#d6c9a8", 2, 3) + shape("M-20 -112 C-50 -100 -52 -80 -52 -60 L-52 70 C-52 84 -42 90 -30 90 L30 90 C42 90 52 84 52 70 L52 -60 C52 -80 50 -100 20 -112 Z", "#c98a3a", true, 2.6) + R(-40, -30, 80, 70, "#f8f2e4", 2, 4) + T(label || "", 0, 12, 18, INK, 900) + '<path d="M-38 -70 L-38 50" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>');
}

// ══ قطاع الراس والبُق من الجنب (الوش لليمين) ══════════════════════════
// o: {bact (0..1 كترة البكتيريا)، teethB (بكتيريا على السنان)، saliva (0..1 الريق نازل من الغدد)، wash (موجة ريق)، dry، night،
//     open (البُق مفتوح)، snore، gas (0..1)، gasTxt، crumbs، eat، brush (مكان الفرشة 0..1)، brushK، scrape (0..1)، glands (توهج)، backGlow}
var TT = [[506, 534], [470, 516], [420, 506], [372, 507], [332, 516], [306, 536], [294, 566], [297, 600]];   // سطح اللسان من الطرف للآخر
var THROAT = [[300, 600], [292, 680], [286, 800], [284, 1000]];
function tTop(p, j) { var q = along(TT, p); return [q[0], q[1] + j]; }
function mouthSec(t, o) {
  o = o || {}; var s = "", j = (o.open || 0) * 34, jt = j * 0.75, dry = o.dry || 0;
  var JT = function (P) { return P.map(function (q) { return [q[0], q[1] + (q[1] > 515 ? jt * clamp((q[1] - 505) / 60) : 0)]; }); };
  var head = "M180 1000 C175 860 120 760 100 600 C80 420 120 240 280 190 C400 160 480 220 495 330 L505 380 C540 400 572 430 562 450 C555 462 535 463 522 462 L524 494 C542 500 548 512 536 522 " +
    "C" + f(550) + " " + f(540 + j) + " " + f(546) + " " + f(560 + j) + " " + f(530) + " " + f(572 + j) + " C540 " + f(600 + j) + " 530 " + f(640 + j) + " 505 " + f(660 + j) + " C470 " + f(690 + j * 0.6) + " 430 " + f(690 + j * 0.3) + " 405 700 L400 1000 Z";
  s += shape(head, FLESH, false, 3);
  s += clipD(head, (function () {
    var g = "";
    // الجلد من بره (حافة غامقة) وودن خفيفة وعين
    g += '<path d="' + head + '" fill="none" stroke="#e2b79c" stroke-width="22" opacity=".7"/>';
    g += '<ellipse cx="200" cy="420" rx="34" ry="52" fill="#e8bea3" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
    // المخ فوق (عضمة الجمجمة)
    g += '<path d="M150 372 C134 270 220 214 320 214 C410 216 462 266 458 336 C430 362 300 376 150 372 Z" fill="#f0c9c9" stroke="' + INK + '" stroke-width="1.8"/><path d="M190 300 q30 -30 60 -4 q30 -34 64 -6 q34 -26 70 4 M180 340 q40 -20 80 2 q40 -24 90 0 q30 -14 70 0" stroke="#d9a0a0" stroke-width="3" fill="none" stroke-linecap="round"/>';
    // التجويف الأنفي والممر للزور
    g += shape("M300 400 C360 380 440 384 512 400 L540 430 C520 444 470 448 330 452 C300 452 280 446 268 440 L262 470 L262 420 C268 408 282 402 300 400 Z", NASAL, false, 2);
    g += '<path d="M330 412 C380 404 440 406 500 414 M340 432 C390 428 440 428 500 434" stroke="#d49a92" stroke-width="5" fill="none" stroke-linecap="round"/>';
    // الزور (ممر الهوا)
    g += shape("M262 430 C258 520 266 600 272 700 L272 1000 L304 1000 L306 700 C306 650 300 620 302 600 C306 560 300 520 300 500 L300 456 Z", CAV, false, 2);
    // سقف الحلق: العضم واللهاة
    var uv = o.snore ? Math.sin(t * 22) * 6 * o.snore : Math.sin(t * 2) * 1;
    g += R(330, 452, 180, 12, BONE, 2, 5);
    g += shape("M332 452 C310 456 298 470 " + f(296 + uv) + " 492 C" + f(298 + uv) + " 504 " + f(310 + uv) + " 506 " + f(314 + uv) + " 494 C318 480 326 470 336 466 Z", "#e7959b", false, 2);
    // تجويف البُق (الهوا)
    g += shape(poly(JT([[512, 466], [336, 466], [316, 500], [304, 530], [330, 520], [372, 512], [420, 510], [470, 520], [520, 528]])) + " Z", CAV, false, 0);
    // الفك التحتاني (عضم)
    g += '<path d="' + smooth(JT([[500, 600], [470, 640], [420, 668], [370, 676]])) + '" stroke="' + BONE + '" stroke-width="9" fill="none" opacity=".8" stroke-linecap="round"/>';
    // اللسان
    var tg = smooth(JT([[506, 534], [470, 514], [420, 504], [372, 505], [330, 514], [304, 536], [292, 570], [296, 610], [318, 660], [362, 652], [430, 628], [480, 600], [508, 572], [514, 548], [506, 534]]));
    g += '<path d="' + tg + ' Z" fill="' + TONG + '" stroke="' + INK + '" stroke-width="2.4"/>';
    if (dry > 0) g += '<path d="' + tg + ' Z" fill="#d9cdb8" opacity="' + f(0.55 * dry) + '"/>';
    g += '<path d="' + smooth(JT([[480, 540], [420, 530], [360, 532], [320, 552]])) + '" stroke="' + TONGD + '" stroke-width="2" fill="none" opacity=".6"/>';
    if (o.backGlow) g += op(o.backGlow * (0.6 + 0.4 * Math.sin(t * 5)), '<ellipse cx="318" cy="' + f(548 + jt) + '" rx="54" ry="40" fill="url(#glowO)"/>');
    // اللثة والسنان
    g += shape("M508 466 L528 464 C534 482 532 500 522 508 C514 510 508 500 508 488 Z", "#fbf8ee", false, 2);
    g += shape("M502 " + f(540 + j) + " L520 " + f(538 + j) + " C522 " + f(522 + j) + " 518 " + f(510 + j) + " 510 " + f(508 + j) + " C502 " + f(512 + j) + " 500 " + f(526 + j) + " 502 " + f(540 + j) + " Z", "#fbf8ee", false, 2);
    // غدد الريق: النكفية (قدام الودن) وتحت الفك
    var gl = o.glands || 0, gc = o.night ? "#c9a85a" : GLAND;
    var gland = function (cx, cy, n, r) { var q = ""; for (var a = 0; a < n; a++) q += circle(cx + Math.cos(a * 2.4) * r * (a % 3) * 0.45, cy + Math.sin(a * 2.4) * r * (a % 3) * 0.45, r * 0.5, gc, false, 1.6); return q; };
    if (gl) g += op(gl * (0.6 + 0.4 * Math.sin(t * 4)), '<circle cx="240" cy="480" r="70" fill="url(#glowO)"/><circle cx="392" cy="690" r="60" fill="url(#glowO)"/>');
    g += gland(240, 480, 8, 36) + gland(392, 690, 7, 30);
    var D1 = [[262, 470], [330, 476], [400, 482], [450, 486]], D2 = [[398, 668], [430, 640], [462, 610], [478, 592]];
    g += '<path d="' + smooth(D1) + '" stroke="' + gc + '" stroke-width="3.5" fill="none" stroke-dasharray="8 5" opacity=".8"/><path d="' + smooth(JT(D2)) + '" stroke="' + gc + '" stroke-width="6" fill="none"/>';
    var sl = o.saliva || 0;
    if (sl > 0) { var n = Math.round(2 + sl * 5); g += flow(D1, t, n, SALIVA, 0.25 + sl * 0.5, 5) + flow(JT(D2), t + 0.3, n, SALIVA, 0.25 + sl * 0.5, 5);
      for (var dd = 0; dd < n; dd++) { var p = wrap(t * 0.8 + dd / n, 0, 1); g += op(sl * (1 - p), dropS(452 + (dd % 2) * 10, 490 + p * 30, 0.32, SALIVA)) + op(sl * (1 - p), dropS(480, 594 + jt - p * 30, 0.3, SALIVA)); } }
    // موجة الريق بتعدي على اللسان وتنزل للزور
    if (o.wash) { var wp = wrap(t * 0.45, 0, 1), q = tTop(wp, jt); g += op(o.wash * Math.sin(wp * Math.PI), '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1] - 4) + '" rx="46" ry="14" fill="' + SALIVA + '" stroke="' + INK + '" stroke-width="1.6" opacity=".85"/>'); g += flow(THROAT, t, 4, SALIVA, 0.4, 5); }
    // بواقي أكل وخلايا ميتة على اللسان
    if (o.crumbs) for (var c = 0; c < 12; c++) { var cp = 0.25 + hash(c + 40) * 0.72, cq = tTop(cp, jt), sz = 1.7 * (1 - (o.eat || 0) * (0.5 + 0.5 * hash(c))) * o.crumbs; if (sz > 0.05) g += c % 2 ? G(cq[0], cq[1] - 6, sz, '<path d="M-8 2 L-4 -7 L6 -6 L9 3 L1 7 Z" fill="#e6d3a2" stroke="' + INK + '" stroke-width="1.4"/>') : G(cq[0], cq[1] - 5, sz, E(0, 0, 9, 5, "#f2e9ea", 1.4) + circle(1, 0, 2, "#b9a0a4", false, 0)); }
    // البكتيريا: أغلبها على ورا اللسان
    var nb_ = Math.round((o.bact || 0) * 30), scr = o.scrape || 0;
    for (var b = 0; b < nb_; b++) {
      var bp = 1 - Math.pow(hash(b + 7), 1.8) * 0.85, bq = tTop(bp, jt), jig = Math.sin(t * 3 + b) * 2;
      if (o.eat) { var tc = tTop(0.25 + hash((b % 12) + 40) * 0.72, jt); bq = [lerp(bq[0], tc[0] + 10, o.eat * 0.6), lerp(bq[1], tc[1], o.eat * 0.6)]; }
      var gone = scr > 0 ? clamp((bp - (1 - scr * 1.05)) * 8) : 0;
      if (gone < 1) g += op(1 - gone, bacterium(bq[0] + jig, bq[1] - 8 - hash(b + 3) * 10, 1.0 + hash(b) * 0.35, BAC[b % 4], t, b));
    }
    var nt = Math.round((o.teethB || 0) * 6), br = o.brushK || 0;
    for (var e = 0; e < nt; e++) g += op(1 - br, bacterium(e > 2 ? 506 : 516, e > 2 ? 520 + j + (e - 3) * 8 : 478 + e * 9, 0.85, BAC[e % 4], t, e + 50));
    // غازات الكبريت طالعة من ورا اللسان لبره البُق
    if (o.gas) { var GP = [[320, 528 + jt], [390, 492], [470, 494], [540, 500 + j * 0.5], [640, 470]]; for (var h = 0; h < 7; h++) { var hp = wrap(t * 0.28 + h / 7, 0, 1), hq = along(GP, hp); g += gasBub(hq[0] + Math.sin(t * 3 + h) * 6, hq[1], 9 + 5 * hash(h), o.gasTxt ? "S" : "", o.gas * Math.min(1, (1 - hp) * 5)); } }
    // ليل
    if (o.night) g += '<rect x="0" y="0" width="700" height="1100" fill="#1f2a55" opacity="' + f(0.28 * o.night) + '"/>';
    return g;
  })());
  s += '<path d="' + head + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // عين مقفولة أو مفتوحة وحاجب على الوش
  s += o.night ? '<path d="M446 330 q14 8 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : circle(462, 330, 5, INK, false, 0);
  s += '<path d="M440 308 q20 -10 40 -2" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  s += '<path d="M150 260 C190 180 300 150 400 180 C440 194 470 220 482 250 C430 230 360 226 300 236 C230 246 180 270 150 300 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  // هوا داخل وطالع من البُق المفتوح
  if (o.open) s += op(o.open, arrows(t, 640, 520 + j * 0.5, 540, 515 + j * 0.5, 3, "#9fc3dc", 14));
  if (o.snore) s += op(o.snore, T("خخخ", 600, 440 + Math.sin(t * 9) * 4, 34, BLUE, 900));
  // الفرشة على السنان
  if (o.brushK) { var bx = 520 + Math.sin(t * 10) * 8; s += op(o.brushK, brushS(bx, 498 + j * 0.5, 0.9, 0, true)); }
  // المكشطة على اللسان من ورا لقدام
  if (o.scrapeK) { var sq = tTop(clamp(1 - (o.scrape || 0)), jt); s += op(o.scrapeK, scraperS(sq[0] + 10, sq[1] - 18, 0.55, -8)); }
  if (o.night) s += moon(560, 250, 34);
  return s;
}

// ══ أوضة النوم (السرير من الجنب: المخدة شمال، الأرض y = 790) ══════════════
function sleeper(t, o) {
  o = o || {}; var b = Math.sin(t * 1.6) * 2.5, g = "";
  g += shape("M170 640 C170 602 230 " + f(592 - b) + " 300 " + f(596 - b) + " C380 " + f(590 - b) + " 470 600 560 612 L585 625 L585 650 L170 650 Z", BLANK, true, 2.4);
  g += shape("M150 618 C160 600 190 596 214 606 L216 628 C196 634 168 634 150 628 Z", SHIRT, true, 2.2);
  g += circle(132, 596, 30, SKINB, false, 2.2) + '<path d="M104 586 C104 558 150 552 162 576 C150 570 132 572 122 586 C116 594 108 598 104 586 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M112 598 q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + circle(140, 600, 5, SKINB, false, 1.6);
  if (o.open) g += E(118, 612, 6, 5 + 3 * Math.abs(Math.sin(t * 3)) * o.open, "#5a2a22", 1.6);
  var zz = wrap(t * 0.5, 0, 1); g += op(1 - zz, T(o.snore ? "خخخ" : "z", 90 - zz * 30, 556 - zz * 70, 22 + zz * 16, o.day ? BLUE : BONE, 900));
  return g;
}
function bedroom(t, o) {
  o = o || {}; var day = o.day, s = "";
  s += '<rect x="-400" y="-300" width="1500" height="1090" fill="' + (day ? WALLB : NIGHT) + '"/>' + (day ? '<rect x="-400" y="-300" width="1500" height="1090" fill="url(#grid)" opacity=".4"/>' : '<rect x="-400" y="-300" width="1500" height="1090" fill="url(#hatchW)" opacity=".5"/>');
  s += R(380, 250, 180, 200, day ? "#cfe6f2" : "#1b2238", 3, 6) + (day ? sunS(470, 330, 30, t) : moon(500, 300, 22));
  if (!day) for (var i = 0; i < 6; i++) s += circle(400 + hash(i) * 140, 270 + hash(i + 9) * 160, 1.6 + Math.sin(t * 3 + i) * 0.8, "#fff", false, 0);
  s += line(470, 250, 470, 450, INK, 3) + line(380, 350, 560, 350, INK, 3) + R(372, 446, 196, 12, WOODL(), 2, 3);
  s += '<rect x="-400" y="790" width="1500" height="500" fill="' + FLOORB + '"/><rect x="-400" y="790" width="1500" height="500" fill="url(#hatch)"/>' + line(-400, 790, 1100, 790, INK, 3);
  s += R(20, 520, 34, 270, WOOD, 2.6, 6) + R(586, 600, 24, 190, WOOD, 2.6, 6) + R(40, 700, 560, 22, WOOD, 2.4, 4) + R(60, 722, 14, 68, WOOD, 2, 2) + R(570, 722, 14, 68, WOOD, 2, 2);
  s += R(50, 640, 540, 62, SHEET, 2.4, 10) + shape("M50 690 L590 690 L590 744 C520 752 450 740 380 750 C300 758 220 742 150 752 C110 756 70 748 50 744 Z", SHEET, true, 2);
  s += E(130, 628, 88, 22, "#f8f4ea", 2.4);
  if (o.sleep) s += sleeper(t, o);
  return s;
}
// ══ الحمام: حوض ومراية (الأرض y = 900) ══════════════════════════════
function bathroom(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="' + TILE + '"/>';
  for (var y = 0; y < 13; y++) s += line(-400, -300 + y * 90, 1100, -300 + y * 90, "#b9c9ce", 1.6);
  for (var x = 0; x < 18; x++) s += line(-400 + x * 90, -300, -400 + x * 90, 1000, "#b9c9ce", 1.6);
  s += '<rect x="-400" y="900" width="1500" height="400" fill="#9fb3b8"/><rect x="-400" y="900" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 900, 1100, 900, INK, 3);
  s += R(330, 250, 250, 300, "#cfe6f2", 3, 10) + '<path d="M360 290 L410 260 M370 340 L450 280" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>';
  s += R(320, 600, 280, 60, "#f8f8f4", 2.6, 14) + R(440, 660, 40, 240, "#f0f0ea", 2.4, 6) + R(450, 560, 14, 40, STEEL(), 2, 3) + R(450, 560, 50, 12, STEEL(), 2, 3);
  s += glassW(560, 598, 0.5, 0.2) + brushS(560, 548, 0.5, -80);
  if (o.night) s += '<rect x="-400" y="-300" width="1500" height="1300" fill="#1f2a55" opacity=".18"/>';
  return s;
}
function STEEL() { return "#c9c4b8"; }
// ══ المطبخ الصبح ══════════════════════════════════════════════════
function kitchen(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="#efe2c4"/><rect x="-400" y="-300" width="1500" height="1300" fill="url(#grid)" opacity=".4"/>';
  s += R(360, 230, 200, 200, "#cfe6f2", 3, 6) + sunS(500, 300, 28, t) + line(460, 230, 460, 430, INK, 3) + line(360, 330, 560, 330, INK, 3);
  s += '<rect x="-400" y="900" width="1500" height="400" fill="' + FLOORB + '"/><rect x="-400" y="900" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 900, 1100, 900, INK, 3);
  s += R(330, 640, 330, 22, "#c9a77a", 2.6, 4) + R(350, 662, 290, 238, "#e3d3b0", 2.4, 4) + line(495, 670, 495, 890, INK, 2) + circle(480, 760, 5, INK, false, 0) + circle(510, 760, 5, INK, false, 0);
  s += G(600, 640, 1, E(0, -10, 44, 12, BONE, 2.2) + shape("M-30 -16 C-30 -40 30 -40 30 -16 Z", "#e4b36a", true, 2));   // طبق عيش
  return s;
}

// ══ المشاهد ═════════════════════════════════════════════════════════
var ZX = 250, ZY = 900, ZS = 0.95;   // مكان زيزو الواقف
function mouthAt(x, y, s) { return [x + 30 * s, y - 484 * s]; }
function noseAt(x, y, s) { return [x + 44 * s, y - 503 * s]; }

// 0: الصبح: زيزو صحي بيتاوب وريحة طالعة من بُقه
shot(0, camMove([320, 600, 1.0], [300, 520, 1.15]), function (u, d, t) {
  var yawn = u > 0.6 && u < 2.6, m = mouthAt(ZX, ZY - 40, ZS);
  var s = bedroom(t, { day: 1 }) + zizo(ZX, ZY - 40, ZS, t, { shout: yawn, hand: yawn ? [60, -400] : [70, -300] });
  s += stinkLines(m[0] + 20, m[1], t, ease((u - 0.9) / 0.6), 3, 130);
  s += tag("الصبح", 470, 230, (u - 0.2) / 0.5, ORANGE, 30);
  s += pbub(470, 620, (u - 2.0) / 0.5, card(-110, -70, 220, 140) + brushS(-30, -10, 0.7, -20) + moon(60, -10, 22) + T("غسلتها بالليل!", 0, 52, 20, OLIVE, 900));
  return s;
});
// 1: فلاش باك: بيغسل سنانه بالليل… والريحة جاية منين؟
shot(1, camMove([360, 560, 1.05], [380, 540, 1.15]), function (u, d, t) {
  var bx = Math.sin(t * 12) * 10, m = mouthAt(250, 900, 1);
  var s = bathroom(t, { night: 1 }) + zizo(250, 900, 1, t, { hand: [60 + bx, -470] }) + brushS(m[0] + 18 + bx, m[1] + 2, 0.55, 180, true);
  for (var i = 0; i < 5; i++) { var p = wrap(t * 0.7 + i / 5, 0, 1); s += op(1 - p, circle(m[0] + 30 + p * 40, m[1] - p * 50, 5 + p * 6, "#fff", false, 1.2)); }
  s += check(450, 330, (u - 0.4) / 0.4) + qMark(450, 700, (u - 1.2) / 0.4, t);
  return s;
});
// 2: قطاع البُق: أكتر من ٧٠٠ نوع بكتيريا
shot(2, camMove([330, 560, 0.95], [360, 540, 1.05]), function (u, d, t) {
  var n = counter(u, 0.6, 2.4, 0, 700);
  return paper() + mouthSec(t, { bact: ease((u - 0.3) / 1.8), teethB: ease((u - 0.8) / 1) }) + label(320, 540, 250, 290, "بكتيريا", OLIVE, ease((u - 0.9) / 0.6)) + nb(ar(n) + " نوع", 520, 860, (u - 0.6) / 0.4, 22);
});
// 3: الريق بيغسلهم ويطردهم
shot(3, camMove([380, 540, 1.1], [360, 560, 1.15]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.35, teethB: 0.5, saliva: 1, wash: ease((u - 0.3) / 0.5) }) + label(420, 508, 560, 300, "الريق", BLUE, ease((u - 0.5) / 0.6)) + op(ease((u - 1.2) / 0.6), arrow(330, 700, 300, 880, SALIVA, 6, ease((u - 1.2) / 0.6)));
});
// 4: الغدد بتعمل لتر ونص في اليوم
shot(4, camMove([330, 600, 1.0], [330, 600, 1.04]), function (u, d, t) {
  var lv = ease((u - 0.4) / 1.6);
  return paper() + mouthSec(t, { bact: 0.35, saliva: 1, glands: 1 }) + label(240, 480, 120, 300, "غدد الريق", ORANGE, ease((u - 0.2) / 0.5)) + label(392, 690, 250, 900, "", ORANGE, ease((u - 0.4) / 0.5)) +
    G(540, 960, 1, R(-40, -170, 80, 170 * lv, SALIVA, 0, 6).replace('y="-170"', 'y="' + f(-170 * lv) + '"') + R(-44, -176, 88, 180, "none", 2.6, 10).replace('fill="none"', 'fill="#fff" fill-opacity=".25"') + R(-14, -196, 28, 22, BONE, 2.2, 4)) + nb("١٫٥ لتر", 540, 740, (u - 1.2) / 0.4, 18);
});
// 5: بالليل: الغدد بتهدى
shot(5, camMove([330, 580, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var nk = ease((u - 0.2) / 1.0);
  return paper() + mouthSec(t, { bact: 0.35, saliva: lerp(1, 0.25, ease((u - 1.0) / 1.4)), night: nk, glands: lerp(1, 0.2, nk) }) + tag("بتهدى…", 150, 880, (u - 1.4) / 0.5, BLUE, 28);
});
// 6: الريق بيكاد يوقف: مؤشر بينزل لتحت
shot(6, camMove([330, 580, 1.0], [330, 580, 1.04]), function (u, d, t) {
  var v = lerp(0.9, 0.06, ease((u - 0.3) / 1.8));
  return paper() + mouthSec(t, { bact: 0.4, saliva: v * 0.3, night: 1 }) + G(560, 980, 1, R(-30, -260, 60, 260, "#fff", 2.6, 10) + R(-30, -260 * v, 60, 260 * v, SALIVA, 2.6, 10) + T("الريق", 0, 36, 24, BLUE, 900)) + nb("≈ صفر", 560, 660, (u - 2.0) / 0.4, 18);
});
// 7: نايم وبُقه مفتوح وبيشخر → البُق بينشف
shot(7, camMove([240, 580, 1.35], [230, 570, 1.5]), function (u, d, t) {
  var s = bedroom(t, { sleep: 1, open: ease((u - 0.2) / 0.4), snore: 1 });
  s += stinkLines(118, 600, t, 0, 1);
  s += pbub(300, 420, (u - 1.4) / 0.5, card(-140, -120, 280, 240) + T("بُق ناشف", 0, -70, 26, ORANGE, 900) + E(0, 10, 70, 40, "#d9cdb8", 2.4) + '<path d="M-40 4 l14 10 l10 -12 l12 12 l14 -8" stroke="#a8946e" stroke-width="3" fill="none"/>' + heatWaves(0, -26, 100, t, 1, 3, "#c9a15a"));
  return s;
});
// 8: البكتيريا بتكتر: ناشف ومن غير هوا
shot(8, camMove([360, 560, 1.05], [330, 560, 1.2]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: lerp(0.4, 1, ease((u - 0.2) / 2.2)), dry: 0.8, night: 0.6 }) + tag("ناشف", 470, 300, (u - 1.6) / 0.4, ORANGE, 28) +
    pbub(170, 860, (u - 2.4) / 0.4, card(-80, -50, 160, 100) + T("O₂", 0, 12, 40, BLUE, 900) + line(-50, 30, 50, -30, RED, 7));
});
// 9: بتاكل الخلايا الميتة وبواقي الأكل اللي على اللسان
shot(9, camMove([380, 560, 1.5], [360, 556, 1.7]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.6, crumbs: 1, eat: ease((u - 0.8) / 2.0) }) + label(440, 500, 430, 745, "بواقي أكل", OLIVE, ease((u - 0.5) / 0.6), 20) + label(372, 497, 360, 820, "خلايا ميتة", GREY, ease((u - 0.2) / 0.6), 20);
});
// 10: بتطلّع غازات فيها كبريت
shot(10, camMove([400, 540, 1.1], [420, 520, 1.15]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: ease((u - 0.3) / 0.6), gasTxt: 1 }) + nb("كبريت S", 470, 330, (u - 1.4) / 0.4, 22);
});
// 11: كبريتيد الهيدروجين = البيض البايظ
shot(11, camMove([400, 540, 1.1], [400, 540, 1.13]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: 1 }) + gasBub(510, 330, 62, "", (u - 0.2) / 0.4) + op(pop((u - 0.2) / 0.4), '<text x="510" y="344" text-anchor="middle" style="font:900 38px Noto Sans;fill:' + INK + '">H₂S</text>') +
    pbub(170, 860, (u - 2.0) / 0.5, card(-110, -100, 220, 200) + eggBad(0, 0, 0.9, t));
});
// 12: ميثيل ميركابتان = الكرنب المعفن
shot(12, camMove([400, 540, 1.1], [400, 540, 1.13]), function (u, d, t) {
  return paper() + mouthSec(t, { bact: 0.8, dry: 0.5, gas: 1 }) + gasBub(500, 330, 72, "", (u - 0.2) / 0.4) + op(pop((u - 0.2) / 0.4), '<text x="500" y="344" text-anchor="middle" style="font:900 32px Noto Sans;fill:' + INK + '">CH₃SH</text>') +
    pbub(170, 860, (u - 2.2) / 0.5, card(-110, -100, 220, 200) + cabbage(0, 10, 1, t));
});
// 13: مش على السنان… على ورا اللسان
shot(13, camMove([480, 520, 1.6], [330, 560, 1.5]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2);
  return paper() + mouthSec(t, { bact: 0.9, backGlow: ease((u - 2.6) / 0.5) }) + check(600, 560, (u - 0.5) / 0.4, 0.6) + op(ease((u - 0.6) / 0.3), T("سنانك", 600, 630, 24, OLIVE, 900)) + op(ease((u - 2.6) / 0.5), ring(318, 548, 66, t, 1)) + label(318, 560, 200, 760, "ورا لسانك", ORANGE, ease((u - 3.0) / 0.6));
});
// 14: نتوءات زي السجادة والبكتيريا مستخبية بينها
shot(14, camMove([340, 600, 1.0], [340, 620, 1.05]), function (u, d, t) {
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="' + CAV + '"/>' + shape("M-200 40 L200 40 L200 200 L-200 200 Z", TONG, false, 2), bumps = "";
  for (var i = 0; i < 9; i++) { var x = -170 + i * 42, h = 60 + 20 * hash(i), w = Math.sin(t * 2 + i) * 4; bumps += shape("M" + f(x - 14) + " 42 C" + f(x - 16) + " " + f(40 - h * 0.6) + " " + f(x - 8 + w) + " " + f(40 - h) + " " + f(x + w) + " " + f(40 - h) + " C" + f(x + 8 + w) + " " + f(40 - h) + " " + f(x + 16) + " " + f(40 - h * 0.6) + " " + f(x + 14) + " 42 Z", TONG, false, 2); }
  for (var b = 0; b < 10; b++) bumps += bacterium(-150 + b * 37 + 4, 28 - hash(b) * 22, 0.8, BAC[b % 4], t, b);
  return paper() + mouthSec(t, { bact: 0.9 }) + line(318, 548, 330, 760, INK, 1.6, ' stroke-dasharray="6 5"') + inset(330, 820, 190, G(0, 0, 0.9, inner + bumps), (u - 0.3) / 0.5) + tag("زي السجادة", 470, 300, (u - 1.6) / 0.5, OLIVE, 26);
});
// 15: الفرشة بتعدي على السنان وتسيب اللسان
shot(15, camMove([440, 540, 1.3], [420, 540, 1.35]), function (u, d, t) {
  var bk = ease((u - 0.2) / 0.4);
  return paper() + mouthSec(t, { bact: 0.9, teethB: 1, brushK: Math.min(bk, 1 - ease((u - 2.6) / 0.4)) }) + op(ease((u - 1.5) / 0.4), ring(330, 548, 60, t, 1)) + tag("زي ما هو!", 300, 380, (u - 1.8) / 0.4, ORANGE, 26);
});
// 16: نضف لسانك بالفرشة أو بالمكشطة
shot(16, camMove([380, 540, 1.25], [380, 540, 1.3]), function (u, d, t) {
  var sc = ease((u - 0.5) / 2.0);
  return paper() + mouthSec(t, { bact: 0.9, scrape: sc, scrapeK: Math.min(ease((u - 0.2) / 0.3), 1 - ease((u - 2.7) / 0.3)) }) + label(300, 540, 330, 380, "مكشطة", OLIVE, ease((u - 0.5) / 0.6)) + check(520, 380, (u - 2.8) / 0.4, 0.7);
});
// 17: اشرب مية أول ما تصحى وافطر: المضغ بيرجّع الريق
shot(17, camMove([330, 600, 1.2], [310, 560, 1.3]), function (u, d, t) {
  var eat = u > d * 0.5, m = mouthAt(ZX, ZY, ZS), s = kitchen(t);
  if (!eat) { s += zizo(ZX, ZY, ZS, t, { hand: [56, -470] }) + G(m[0] + 22, m[1] + 30, 0.7, glassW(0, 0, 1, lerp(0.9, 0.3, ease(u / (d * 0.5)))), -30); }
  else { var ch = Math.abs(Math.sin(t * 7)); s += zizo(ZX, ZY, ZS, t, { hand: [54, -460], smile: 1 }) + G(m[0] + 20, m[1] + 10, 0.8, shape("M-20 -12 C-20 -30 22 -30 22 -12 L22 10 L-20 10 Z", "#e4b36a", true, 2)) + E(m[0] + 2, m[1] + 6 + ch * 3, 6, 3 + ch * 3, "#5a2a22", 1.4);
    for (var i = 0; i < 4; i++) { var p = wrap(t * 0.7 + i / 4, 0, 1); s += op(1 - p, dropS(m[0] - 60 - i * 10, m[1] - 20 - p * 70, 0.45, SALIVA)); } s += tag("الريق رجع", 470, 300, (u - d * 0.5 - 0.4) / 0.4, BLUE, 26); }
  s += tag("مية", 470, 470, (u - 0.3) / 0.4, BLUE, 26);
  return s;
});
// 18: مش بتشم ريحة بُقك… مناخيرك اتعودت
shot(18, camMove([330, 560, 1.2], [310, 470, 1.6]), function (u, d, t) {
  var m = mouthAt(ZX, ZY, ZS), nz = noseAt(ZX, ZY, ZS), s = kitchen(t) + zizo(ZX, ZY, ZS, t, { hand: [62, -480] });
  s += G(m[0] + 30, m[1] + 4, 1, shape("M0 -20 C14 -26 26 -10 22 6 C18 20 4 22 -4 14 Z", SKINB, false, 2));   // كف الإيد قدام البُق
  var k = ease((u - 0.3) / 0.6);
  s += op(k, '<path d="M' + f(m[0] + 40) + ' ' + f(m[1]) +  ' C' + f(m[0] + 150) + ' ' + f(m[1] + 10) + ' ' + f(nz[0] + 140) + ' ' + f(nz[1] - 110) + ' ' + f(nz[0] + 8) + ' ' + f(nz[1]) + '" stroke="' + STINK + '" stroke-width="5" fill="none" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 40) + '"/>');
  s += pbub(nz[0] + 110, nz[1] - 100, (u - 1.6) / 0.4, card(-90, -36, 180, 72) + T("اتعودت", 0, 10, 26, OLIVE, 900));
  return s;
});
// 19: القاموس: كلمة halitosis محدش يعرفها
shot(19, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bookS(320, 720, 1.1, (u - 0.2) / 1.2, ease((u - 1.6) / 0.6));
  s += tag("ريحة الفم الوحشة", 320, 300, (u - 2.2) / 0.5, BLUE, 28);
  for (var i = 0; i < 3; i++) s += qMark(140 + i * 180, 900, (u - 3.0 - i * 0.2) / 0.4, t + i);
  return s;
});
// 20: إعلانات العشرينات اللي بتخوّف الناس
shot(20, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var pk = pop((u - 0.2) / 0.5), sk = Math.sin(t * 20) * 3 * ease((u - 2.4) / 0.4);
  var paperAd = R(-220, -300, 440, 560, SEPIA, 3, 4) + '<rect x="-220" y="-300" width="440" height="560" fill="url(#hatch)" opacity=".35"/>' + line(-200, -250, 200, -250, SEPD, 3) +
    '<text x="0" y="-190" text-anchor="middle" style="font:900 52px Noto Sans;fill:' + SEPD + ';letter-spacing:2px">HALITOSIS</text>' + line(-200, -170, 200, -170, SEPD, 3) +
    G(-100, 30, 0.85, figure(0, 120, 1.2, t, SEPD)) + G(-20, -80, 0.8, T("!", 0, 0, 80, RED, 900)) + G(110, 60, 0.9, bottleS(0, 0, 1, t, "")) + line(-200, 210, 200, 210, SEPD, 3) + line(-200, 232, 120, 232, SEPD, 3);
  return paper() + tag("العشرينات", 320, 230, (u - 0.1) / 0.4, SEPD, 30) + G(320 + sk, 600, pk, paperAd) + tag("ليسترين", 470, 920, (u - 1.2) / 0.4, ORANGE, 28) + op(ease((u - 2.4) / 0.4), T("😱", 150, 940, 60, INK, 900));
});
// 21: كان مطهّر للعمليات… واتباع لتنضيف الأرضيات
shot(21, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var hop = clamp((u - 2.4) / 0.8), bx = lerp(180, 460, ease(hop)), by = lerp(560, 860, ease(hop)) - Math.sin(Math.PI * hop) * 160;
  var or = card(40, 300, 280, 360, "#e6f1ee") + G(180, 330, 1, line(0, 0, 0, 40, INK, 3) + shape("M-70 40 L70 40 L50 90 L-50 90 Z", "#cfe0dc", false, 2.4) + op(0.6 + 0.4 * Math.sin(t * 3), '<ellipse cx="0" cy="110" rx="60" ry="20" fill="url(#glowW)"/>')) + R(70, 600, 220, 20, "#b9cfcc", 2.4, 4) + G(110, 590, 1, line(0, 0, 50, 0, STEEL(), 6) + shape("M50 -6 L80 0 L50 6 Z", STEEL(), false, 1.6)) + T("عمليات", 180, 560, 26, BLUE, 900);
  var fl = card(330, 620, 280, 340, "#efe6d2") + G(560, 900, 1, shape("M-50 -60 L50 -60 L40 40 L-40 40 Z", "#6fa3c8", true, 2.6) + E(0, -60, 50, 10, "#9fc3dc", 2)) + G(420, 920, 1, line(0, 0, 80, -240, WOOD, 8) + shape("M-30 0 L30 0 L36 30 L-36 30 Z", "#e8dcc0", true, 2), Math.sin(t * 3) * 6) + T("أرضيات", 470, 670, 26, OLIVE, 900);
  var bub = ""; if (u > 3.2) for (var i = 0; i < 6; i++) { var p = wrap(t * 0.6 + i / 6, 0, 1); bub += op(1 - p, circle(380 + hash(i) * 200, 950 - p * 80, 6 + 6 * p, "#fff", false, 1.2)); }
  return paper() + pbub(180, 480, (u - 0.1) / 0.4, G(-180, -480, 1, or)) + pbub(470, 790, (u - 2.0) / 0.4, G(-470, -790, 1, fl)) + bottleS(bx, by, 0.75, t, "ليسترين") + bub + tag("!", 560, 300, (u - 3.4) / 0.3, ORANGE, 40);
});
// 22: مشهد المتابعة: لايك ومتابعة
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
