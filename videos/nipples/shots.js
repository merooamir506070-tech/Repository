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
// ══ فيديو «ليه الراجل عنده حلمات؟» (سكتش) ══
var NIPC = "#c27f6c", NIPD = "#a8624f", JEANS = "#5d7ea6", EMB = "#f3c3b0", EMBD = "#dd9a86", CORDC = "#e7b8c8",
    WOMB = "#e59a9a", WOMBD = "#c97474", SAC = "#dcebf0", TESTO = "#e0892e", BATC = "#7a5638", BATD = "#4a3529", XR = "#1d2c40";

// نقط على منحنى bezier تكعيبي
function bz(P, p) { var a = 1 - p; return [a * a * a * P[0][0] + 3 * a * a * p * P[1][0] + 3 * a * p * p * P[2][0] + p * p * p * P[3][0], a * a * a * P[0][1] + 3 * a * a * p * P[1][1] + 3 * a * p * p * P[2][1] + p * p * p * P[3][1]]; }
function bzPath(P, p, n) { var Q = []; n = n || 24; for (var i = 0; i <= n; i++) Q.push(bz(P, p * i / n)); return poly(Q); }

// ── راجل عادي من قدام: من غير تيشيرت وبنطلون جينز. (x, y) = الأرض تحت رجليه، طوله ٦٠٠ ──
// o.shrug كتافه مرفوعة، o.xray شباك أشعة على الصدر، o.milk خط اللبن، o.extra حلمة زيادة، o.zzz النسيج نايم
function manF(x, y, s, t, o) {
  o = o || {}; var g = "", SK = SKINB, b = Math.sin(t * 2) * 1.5;
  // الرجلين والجزمة
  g += E(-38, -4, 34, 12, "#2b2b2b", 2) + E(38, -4, 34, 12, "#2b2b2b", 2);
  g += shape("M-64 -300 L64 -300 L68 -12 L10 -12 L4 -210 L-4 -210 L-10 -12 L-68 -12 Z", JEANS, true, 2.4);
  g += line(-36, -250, -38, -20, INK, 1.2, ' opacity=".4"') + line(36, -250, 38, -20, INK, 1.2, ' opacity=".4"');
  // الإيدين
  var armL, armR;
  if (o.shrug) { var sh = 0.5 + 0.5 * Math.sin(t * 3); armL = [[-70, -490], [-132, -420 - sh * 6], [-128, -500 - sh * 10]]; armR = [[70, -490], [132, -420 - sh * 6], [128, -500 - sh * 10]]; }
  else { armL = [[-70, -490], [-92, -400], [-96, -300]]; armR = [[70, -490], [92, -400], [96, -300]]; }
  g += tube(armL, 30, SK) + tube(armR, 30, SK) + circle(armL[2][0], armL[2][1] + (o.shrug ? -8 : 10), 15, SK, false, 2) + circle(armR[2][0], armR[2][1] + (o.shrug ? -8 : 10), 15, SK, false, 2);
  // الجسم
  var torso = "M-76 -496 C-84 -460 -74 -390 -64 -330 L-64 -300 L64 -300 L64 -330 C74 -390 84 -460 76 -496 Q40 -514 0 -514 Q-40 -514 -76 -496 Z";
  g += shape(torso, SK, false, 2.6) + '<path d="M-60 -330 C-70 -380 -76 -440 -70 -490" stroke="' + SKINS + '" stroke-width="6" fill="none" opacity=".6"/><path d="M60 -330 C70 -380 76 -440 70 -490" stroke="' + SKINS + '" stroke-width="6" fill="none" opacity=".6"/>';
  g += R(-66, -308, 132, 14, "#3b2f28", 1.6, 3) + R(-8, -309, 16, 16, "#c9a24a", 1.4, 2);
  g += '<path d="M-60 -414 Q-32 -396 -6 -416 M60 -414 Q32 -396 6 -416" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M0 -500 L0 -470 M-30 -505 Q-14 -496 -2 -502 M30 -505 Q14 -496 2 -502" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  g += '<path d="M-4 -342 q4 7 8 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  // أشعة على الصدر: نسيج ثدي صغير ونايم ورا كل حلمة
  if (o.xray) {
    var xr = "", id = "xr" + (++CLIPN);
    xr += R(-64, -480, 128, 112, XR, 0, 0);
    for (var r = 0; r < 4; r++) xr += '<path d="M-64 ' + f(-470 + r * 26) + ' Q-30 ' + f(-456 + r * 26) + ' -8 ' + f(-466 + r * 26) + ' M64 ' + f(-470 + r * 26) + ' Q30 ' + f(-456 + r * 26) + ' 8 ' + f(-466 + r * 26) + '" stroke="#9fb3c8" stroke-width="5" fill="none" opacity=".55"/>';
    xr += R(-8, -480, 16, 112, "#9fb3c8", 0, 4, ' opacity=".5"');
    [-1, 1].forEach(function (sd) {
      var cx = sd * 34, cy = -424, pul = 1 + 0.06 * Math.sin(t * 2.5);
      xr += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(22 * pul) + '" ry="' + f(16 * pul) + '" fill="url(#glowO)" opacity=".7"/>';
      for (var k = 0; k < 7; k++) { var a = k / 7 * 6.283 + 0.3, ex = cx + Math.cos(a) * 17, ey = cy + Math.sin(a) * 12; xr += line(cx, cy, ex, ey, "#f3d2b8", 2) + circle(ex, ey, 3.2 * pul, "#f6dcc6", false, 0.8); }
    });
    g += op(o.xray, '<clipPath id="' + id + '"><rect x="-64" y="-480" width="128" height="112" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + xr + '</g><rect x="-64" y="-480" width="128" height="112" rx="10" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  }
  // خط اللبن القديم: من تحت الباط لحد تحت البطن، ماشي على الحلمة
  if (o.milk) {
    [-1, 1].forEach(function (sd) {
      var P = [[sd * 66, -474], [sd * 40, -440], [sd * 34, -400], [sd * 24, -310]], d = bzPath(P, clamp(o.milk));
      g += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="3 9" stroke-linecap="round" opacity="' + f(0.6 + 0.4 * Math.sin(t * 5)) + '"/>';
    });
  }
  // الحلمات
  g += circle(-34, -426, 8, NIPC, false, 1.6) + circle(-34, -426, 3.4, NIPD, false, 0) + circle(34, -426, 8, NIPC, false, 1.6) + circle(34, -426, 3.4, NIPD, false, 0);
  if (o.extra) g += op(o.extra, circle(-30, -372, 5.5, NIPC, false, 1.4) + circle(-30, -372, 2.4, NIPD, false, 0));
  // الرقبة والراس
  g += R(-15, -548, 30, 40, SK, 2.2) + '<path d="M-15 -520 q15 8 30 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  g += E(-41, -588, 8, 13, SK, 2) + E(41, -588, 8, 13, SK, 2);
  g += '<g transform="translate(0 ' + f(b * 0.3) + ')">';
  g += E(0, -590, 40, 50, SK, 2.6);
  g += '<path d="M-42 -596 C-48 -652 48 -652 42 -596 C40 -612 30 -626 14 -624 C0 -634 -20 -630 -32 -618 C-38 -612 -40 -604 -42 -596 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  var blink = (t % 3.7) < 0.12 ? 0.2 : 1;
  g += E(-15, -590, 4.4, 4.4 * blink, INK, 0) + E(15, -590, 4.4, 4.4 * blink, INK, 0);
  if (o.shrug) g += line(-24, -608, -8, -612, INK, 3) + line(24, -608, 8, -612, INK, 3) + '<path d="M-10 -556 q10 -4 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else g += line(-24, -603, -8, -605, INK, 3) + line(24, -603, 8, -605, INK, 3) + '<path d="M-10 -558 q10 6 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M0 -588 q-6 14 2 16" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += '</g>';
  return G(x, y, s, g);
}

// ── جنين من قدام (راس كبيرة، جسم صغير، إيدين ورجلين قصيرين، الحبل السري). (x, y) = نص البطن ──
// o.lines خطوط اللبن (0→1 بترسم)، o.fade بتختفي، o.buds النقطتين، o.nip الحلمتين، o.testis، o.T تستوستيرون، o.tag
function embryoF(x, y, s, t, o) {
  o = o || {}; var g = "", bob = Math.sin(t * 1.6) * 4;
  g += tube([[0, 74], [50, 140], [130, 120], [200, 200], [260, 190]], 16, CORDC);
  g += tube([[-34, 92], [-70, 140], [-40, 186]], 34, EMB) + tube([[34, 92], [70, 140], [40, 186]], 34, EMB) + E(-30, 192, 20, 12, EMB, 2) + E(30, 192, 20, 12, EMB, 2);
  g += E(0, 22, 70, 96, EMB, 2.6) + '<ellipse cx="18" cy="30" rx="40" ry="70" fill="url(#hatch)" opacity=".35"/>';
  var wv = Math.sin(t * 2.4) * 6;
  g += tube([[-58, -42], [-96, 8], [-74, 62 + wv]], 26, EMB) + tube([[58, -42], [96, 8], [74, 62 - wv]], 26, EMB) + circle(-74, 66 + wv, 13, EMB, false, 2) + circle(74, 66 - wv, 13, EMB, false, 2);
  // القلب بينبض جوه
  var hp = 1 + 0.2 * Math.max(0, Math.sin(t * 9));
  g += op(0.55, circle(12, -12, 11 * hp, "#d9655b", false, 0));
  // خطوط اللبن
  var LP = function (sd) { return [[sd * 58, -46], [sd * 44, 0], [sd * 36, 50], [sd * 26, 104]]; };
  if (o.lines) {
    var fd = 1 - clamp(o.fade || 0);
    [-1, 1].forEach(function (sd) {
      var d = bzPath(LP(sd), clamp(o.lines));
      g += op(fd, '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="12" fill="none" stroke-linecap="round" opacity=".25"/><path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 8"/>');
    });
  }
  if (o.buds) [-1, 1].forEach(function (sd) { var p = 1 + 0.2 * Math.sin(t * 6); g += op(o.buds, '<circle cx="' + f(sd * 40) + '" cy="-10" r="' + f(16 * p) + '" fill="url(#glowO)"/>' + circle(sd * 40, -10, 4.5, EMBD, false, 1.2)); });
  if (o.nip) [-1, 1].forEach(function (sd) { var k = pop(o.nip); g += G(sd * 40, -10, k, circle(0, 0, 9, NIPC, false, 1.6) + circle(0, 0, 4, NIPD, false, 0)); });
  // الخصية (لسه جوه البطن) والتستوستيرون
  if (o.testis) { var gp = 1 + 0.12 * Math.sin(t * 5); g += op(o.testis, '<ellipse cx="0" cy="62" rx="' + f(50 * gp) + '" ry="' + f(28 * gp) + '" fill="url(#glowO)"/>' + E(-20, 62, 10, 14, "#f0d3a8", 1.8) + E(20, 62, 10, 14, "#f0d3a8", 1.8)); }
  if (o.T) for (var i = 0; i < 18; i++) { var p = wrap(t * 0.45 + hash(i), 0, 1), a = hash(i + 9) * 6.283, rr = p * 150; g += op(o.T * Math.sin(p * Math.PI), circle(Math.cos(a) * rr, 62 + Math.sin(a) * rr * 1.1, 5, TESTO, false, 1)); }
  // الراس
  g += '<g transform="translate(0 ' + f(bob * 0.4) + ')">';
  g += E(0, -132, 90, 84, EMB, 2.6) + '<path d="M-60 -190 Q0 -224 60 -190" stroke="' + EMBD + '" stroke-width="3" fill="none" opacity=".6"/>';
  g += E(-34, -128, 9, 8, "#5c3d3a", 1.4) + E(34, -128, 9, 8, "#5c3d3a", 1.4) + '<path d="M-6 -104 q6 6 12 0" stroke="' + EMBD + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + line(-8, -84, 8, -84, EMBD, 2.6);
  g += E(-88, -124, 8, 14, EMB, 2) + E(88, -124, 8, 14, EMB, 2);
  g += '</g>';
  if (o.tag) g += tag(o.tag[0], 0, -250, o.tag[2] == null ? 1 : o.tag[2], o.tag[1], 30);
  return G(x, y + bob, s, g);
}

// ── رحم في قطاع والجنين جواه بيطفو ──
function wombS(x, y, s, t) {
  var g = shape("M-210 -150 C-250 -40 -200 150 -80 210 C-40 228 40 228 80 210 C200 150 250 -40 210 -150 C170 -230 -170 -230 -210 -150 Z", WOMB, true, 3);
  g += shape("M-170 -130 C-200 -40 -160 120 -60 170 C-30 182 30 182 60 170 C160 120 200 -40 170 -130 C140 -190 -140 -190 -170 -130 Z", "#f6d6d0", false, 2);
  g += circle(0, 0, 150 + Math.sin(t * 1.5) * 3, SAC, false, 2.4) + dots(t, -120, -110, 240, 220, 14, "#b9d4de", 10);
  g += shape("M100 -160 C150 -150 170 -110 150 -80 C120 -110 100 -120 70 -130 Z", "#b85a6a", true, 2);
  g += '<path d="M118 -118 C60 -60 80 0 20 20" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M118 -118 C60 -60 80 0 20 20" stroke="' + CORDC + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  g += G(-10, 10, 0.5, embryoF(0, 0, 1, t, {}), Math.sin(t * 1.2) * 6 - 10);
  return G(x, y, s, g);
}

function tagLine(text, x, y, pts, k, col, sz) { var g = ""; if (k <= 0) return ""; pts.forEach(function (q) { g += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(lerp(x, q[0], clamp(k * 1.5))) + ' ' + f(lerp(y, q[1], clamp(k * 1.5))) + '" stroke="' + INK + '" stroke-width="2"/>' + op(clamp(k * 1.5 - 0.5), circle(q[0], q[1], 5, col || INK, false, 1.4)); }); return g + tag(text, x, y, k, col, sz || 28); }
// ── كارت رقم الأسبوع ──
function weekCard(n, x, y, k, hl) { return pbub(x, y, k, card(-80, -62, 160, 124, hl ? "#fbe3cf" : null) + T("الأسبوع", 0, -20, 22, GREY, 800) + T(ar(n), 0, 44, 58, hl ? ORANGE : INK, 900)); }

// ── خريطة / شبكة مهندس ورا الجنينين ──
function blueprint(x, y, w, h) { return R(x, y, w, h, "#dfe8ec", 2.4, 14) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="14" fill="url(#grid)"/>'; }

// ── كروموسوم Y وعليه جين SRY بيلمع ──
function chromoY(x, y, s, t, k) {
  var g = "", col = "#8fb0cf";
  [-1, 1].forEach(function (sd) {
    g += R(sd * 22 - 16, -96, 32, 86, col, 2.6, 16) + R(sd * 22 - 16, -2, 32, 210, col, 2.6, 16);
    for (var i = 0; i < 6; i++) g += R(sd * 22 - 16, 30 + i * 30, 32, 8, "#5d7fa3", 0, 0);
    g += R(sd * 22 - 16, -46, 32, 8, "#5d7fa3", 0, 0);
  });
  g += E(0, -6, 26, 10, "#7a9cbf", 2.4);
  var p = 0.5 + 0.5 * Math.sin(t * 6);
  g += op(k, '<ellipse cx="0" cy="-74" rx="' + f(70 + p * 10) + '" ry="34" fill="url(#glowO)"/>' + R(-38, -80, 32, 14, ORANGE, 1.6, 2) + R(6, -80, 32, 14, ORANGE, 1.6, 2));
  g += T("Y", 0, 270, 60, BLUE, 900);
  return G(x, y, s, g);
}

// ── ميزان / عدّاد بإبرة جنب الصفر ──
function gauge(x, y, s, t, txt, val, k) {
  var a = -180 + 180 * (val + 0.02 * Math.sin(t * 7)), g = card(-120, -110, 240, 180);
  g += '<path d="M-90 30 A90 90 0 0 1 90 30" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M-90 30 A90 90 0 0 1 -45 -48" stroke="' + OLIVE + '" stroke-width="10" fill="none"/><path d="M-45 -48 A90 90 0 0 1 45 -48" stroke="#e0b84a" stroke-width="10" fill="none"/><path d="M45 -48 A90 90 0 0 1 90 30" stroke="' + ORANGE + '" stroke-width="10" fill="none"/>';
  g += G(0, 30, 1, line(0, 0, 76, 0, INK, 5), a) + circle(0, 30, 9, INK, false, 0);
  g += T(txt, 0, 64, 26, INK, 900) + T("٠", -100, 52, 20, OLIVE, 900);
  return pbub(x, y, k, G(0, 0, s, g));
}

// ── زجاجة سم وصندوق زبالة ──
function poison(x, y, s, rot) {
  var g = shape("M-30 -40 L-30 50 Q-30 66 -14 66 L14 66 Q30 66 30 50 L30 -40 Q30 -56 12 -60 L12 -86 L-12 -86 L-12 -60 Q-30 -56 -30 -40 Z", "#7a5aa6", true, 2.6) + R(-16, -100, 32, 18, "#5b3f80", 2, 4);
  g += circle(0, 6, 16, BONE, false, 2) + circle(-6, 4, 4, INK, false, 0) + circle(6, 4, 4, INK, false, 0) + R(-8, 18, 16, 8, BONE, 1.6, 2);
  return G(x, y, s, g, rot || 0);
}
function binS(x, y, s, t) {
  var g = shape("M-70 -60 L70 -60 L56 90 L-56 90 Z", "#9aa3a5", true, 2.6) + R(-82, -78, 164, 20, "#7d8789", 2.4, 6) + R(-20, -92, 40, 14, "#7d8789", 2, 4);
  for (var i = -1; i <= 1; i++) g += line(i * 30, -40, i * 24, 76, INK, 2, ' opacity=".5"');
  return G(x, y, s, g);
}

// ── شريط DNA أفقي ──
function dnaH(x1, x2, y, t, amp, hiX, hiK) {
  var g = "", n = Math.round((x2 - x1) / 8), A = [], B = [];
  for (var i = 0; i <= n; i++) { var xx = x1 + i * 8, ph = xx / 46 - t * 2; A.push([xx, y + Math.sin(ph) * amp]); B.push([xx, y - Math.sin(ph) * amp]); }
  for (var j = 0; j <= n; j += 3) { var hot = hiX != null && Math.abs(A[j][0] - hiX) < 30; g += line(A[j][0], A[j][1], B[j][0], B[j][1], hot && hiK > 0 ? ORANGE : (j % 2 ? "#7fae8a" : "#e0b84a"), hot && hiK > 0 ? 5 : 3.4); }
  g += '<path d="' + poly(A) + '" stroke="' + INK + '" stroke-width="7" fill="none"/><path d="' + poly(A) + '" stroke="' + BLUE + '" stroke-width="4" fill="none"/>';
  g += '<path d="' + poly(B) + '" stroke="' + INK + '" stroke-width="7" fill="none"/><path d="' + poly(B) + '" stroke="#c4532c" stroke-width="4" fill="none"/>';
  return g;
}

// ── ١٠٠ شخص صغيرين، hi = أرقام اللي بيتلوّنوا ──
function grid100(x, y, cell, hi, k, t) {
  var g = "";
  for (var i = 0; i < 100; i++) {
    var cx = x + (i % 10) * cell, cy = y + Math.floor(i / 10) * cell * 1.25, on = hi.indexOf(i) >= 0, kk = on ? pop(k) : 1;
    var col = on && k > 0 ? ORANGE : "#b9b2a2";
    g += G(cx, cy, (on ? 1 + 0.12 * kk + 0.06 * Math.sin(t * 6) : 1) * cell / 40, circle(0, -12, 8, col, false, 1.4) + shape("M-12 14 Q-12 -2 0 -2 Q12 -2 12 14 Z", col, false, 1.4));
  }
  return g;
}

// ── غابة بالليل ──
function jungle(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#1f2b33"/>';
  for (var i = 0; i < 40; i++) s += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i)), circle(hash(i) * 700 - 30, 120 + hash(i + 5) * 420, 1.6 + hash(i + 2) * 1.4, "#f3ecd0", false, 0));
  s += circle(500, 260, 46, "#f3e7b5", false, 2) + '<circle cx="500" cy="260" r="90" fill="url(#glowW)" opacity=".35"/>';
  for (var j = 0; j < 7; j++) { var tx = -40 + j * 110, th = 260 + hash(j) * 120; s += R(tx - 12, 1045 - th, 24, th, "#263129", 0, 0); for (var l = 0; l < 4; l++) s += E(tx + (hash(j + l) - 0.5) * 90, 1045 - th - 20 + l * 18, 70, 34, "#2e4034", 0); }
  s += '<rect x="-600" y="960" width="1840" height="400" fill="#18231c"/>';
  return s;
}
// ── فرع شجرة ──
function branch(x1, x2, y, t) { var w = Math.sin(t * 1.3) * 3; return '<path d="M' + f(x1) + ' ' + f(y) + ' Q' + f((x1 + x2) / 2) + ' ' + f(y + 16 + w) + ' ' + f(x2) + ' ' + f(y - 6) + '" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M' + f(x1) + ' ' + f(y) + ' Q' + f((x1 + x2) / 2) + ' ' + f(y + 16 + w) + ' ' + f(x2) + ' ' + f(y - 6) + '" stroke="#6b4a32" stroke-width="20" fill="none" stroke-linecap="round"/>' + E(x2 - 40, y - 24, 40, 18, "#3f6a44", 2) + E(x1 + 60, y - 20, 36, 16, "#3f6a44", 2); }

// ── خفاش فاكهة متعلق بالمقلوب (رجليه فوق عند (x, y)). o.open جناحاته مفتوحة بترفرف، o.milk نقطة لبن ──
function batS(x, y, s, t, o) {
  o = o || {}; var g = "", sw = Math.sin(t * 1.4) * 4;
  g += line(-10, 0, -12, 30, INK, 5) + line(10, 0, 12, 30, INK, 5);
  if (o.open) {
    var fl = Math.sin(t * 7) * 0.25;
    [-1, 1].forEach(function (sd) {
      var tip = [sd * (190 - fl * 40), 40 + fl * 60], m1 = [sd * 150, 150], m2 = [sd * 90, 190];
      g += shape("M" + f(sd * 22) + " 50 L" + f(tip[0]) + " " + f(tip[1]) + " Q" + f(sd * 175) + " 110 " + f(m1[0]) + " " + f(m1[1]) + " Q" + f(sd * 120) + " 160 " + f(m2[0]) + " " + f(m2[1]) + " Q" + f(sd * 60) + " 170 " + f(sd * 26) + " 150 Z", BATD, false, 2.4);
      g += line(sd * 22, 50, tip[0], tip[1], "#2e211a", 3) + line(sd * 60, 70, m1[0], m1[1], "#2e211a", 2.4) + line(sd * 60, 70, m2[0], m2[1], "#2e211a", 2.4);
    });
  } else {
    g += shape("M-30 30 C-64 60 -66 150 -40 190 C-20 206 20 206 40 190 C66 150 64 60 30 30 Z", BATD, true, 2.4);
    g += '<path d="M-44 60 C-30 110 -30 150 -20 190 M44 60 C30 110 30 150 20 190" stroke="#2e211a" stroke-width="2.4" fill="none"/>';
  }
  g += E(0, 100, 34, 62, BATC, 2.4) + '<path d="M-20 70 q20 10 40 0 M-22 100 q22 10 44 0 M-20 130 q20 10 40 0" stroke="#5e4029" stroke-width="2" fill="none"/>';
  // الراس تحت (الخفاش مقلوب): بوز زي الكلب، ودان مدببة لتحت، عيون كبيرة
  var h = '<path d="M-30 -8 L-40 30 L-14 14 Z M30 -8 L40 30 L14 14 Z" fill="' + BATC + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += circle(0, 0, 30, BATC, false, 2.4) + E(0, -32, 14, 18, "#8a6446", 2.2) + E(0, -46, 6, 4, "#2a1d16", 0);
  h += circle(-12, 4, 6.5, "#1a120e", false, 0) + circle(12, 4, 6.5, "#1a120e", false, 0) + circle(-10, 2, 2, "#fff", false, 0) + circle(14, 2, 2, "#fff", false, 0);
  g += G(0, 180, 1, h, 180);
  if (o.milk) { var p = wrap(t * 0.6, 0, 1); g += op(o.milk, '<circle cx="-26" cy="96" r="22" fill="url(#glowW)"/>' + dropS(-26, 110 + p * 60, 0.32, MILK)); }
  return G(x, y, s, g, sw);
}

// ── كارت مجلة علمية ──
function journal(x, y, k, t) {
  return pbub(x, y, k, card(-130, -160, 260, 320, "#fbf8f0") + R(-130, -160, 260, 60, "#c4532c", 2.6, 14) + T("Nature", 0, -116, 34, "#fff", 900) + T("١٩٩٤", 0, -40, 54, INK, 900) + G(0, 20, 0.42, batS(0, -40, 1, t, { open: 1 })) + R(-96, 110, 192, 10, PUTTY, 0, 5) + R(-96, 130, 140, 10, PUTTY, 0, 5));
}

// ── شريط زمني بالأسابيع ──
function timeline(x, y, w, u, t, items) {
  var g = line(x, y, x + w, y, INK, 5);
  items.forEach(function (it) {
    var px = x + w * it.p, k = clamp((u - it.at) / 0.4);
    g += circle(px, y, 12, k > 0 ? it.col : PAPER, false, 2.4) + op(k, T(it.top, px, y - 30, 26, INK, 900) + T(it.bot, px, y + 50, 26, it.col, 900) + G(px, y - 100, pop(k) * 1.3, it.icon || ""));
  });
  return g;
}
function nipIcon() { return circle(0, 0, 22, SKINB, false, 2) + circle(0, 0, 10, NIPC, false, 1.6) + circle(0, 0, 4, NIPD, false, 0); }
function maleIcon(col) { return '<circle cx="-6" cy="6" r="18" fill="none" stroke="' + (col || BLUE) + '" stroke-width="5"/>' + '<path d="M8 -8 L22 -22 M10 -22 L22 -22 L22 -10" stroke="' + (col || BLUE) + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
function femaleIcon(col) { return '<circle cx="0" cy="-8" r="16" fill="none" stroke="' + (col || "#c25a7c") + '" stroke-width="5"/><path d="M0 8 L0 30 M-10 20 L10 20" stroke="' + (col || "#c25a7c") + '" stroke-width="5" stroke-linecap="round"/>'; }

function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40, y - p * 70, 22 + p * 18, BLUE, 900)); } return s; }
// ════════════════ المشاهد ════════════════
// 0: ليه الراجل عنده حلمات… مع إنه عمره ما هيرضّع؟
shot(0, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var s = paper() + ground(900, t) + manF(320, 900, 1.05, t, {});
  s += ring(284, 452, 26, t, ease((u - 0.6) / 0.6)) + ring(356, 452, 26, t, ease((u - 0.8) / 0.6));
  s += pbub(520, 300, (u - 1.6) / 0.4, card(-80, -90, 160, 180) + G(0, 0, 1, shape("M-22 -40 L22 -40 L26 70 Q26 80 16 80 L-16 80 Q-26 80 -26 70 Z", "#f6f3ea", false, 2.4) + R(-26, -56, 52, 18, "#9fc3dd", 2, 4) + shape("M-10 -56 Q0 -96 10 -56 Z", "#e9c27a", false, 2) + R(-22, 10, 44, 66, MILK, 0, 0)) + crossMark(0, 0, 1.2, (u - 2.2) / 0.4));
  s += qMark(120, 320, (u - 2.6) / 0.4, t);
  return s;
});
// 1: طب لو ملهاش لازمة… الجسم سايبها ليه؟
shot(1, camMove([320, 540, 1.05], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + ground(900, t) + manF(320, 900, 1.05, t, { shrug: 1 });
  s += tag("ملهاش لازمة؟", 320, 140, (u - 0.4) / 0.4, ORANGE, 32);
  for (var i = 0; i < 3; i++) s += op(clamp((u - 1.2 - i * 0.3) / 0.3), T("؟", 90 + i * 230, 330 + Math.sin(t * 3 + i) * 14, 64, i == 1 ? BLUE : ORANGE, 900));
  return s;
});
// 2: الإجابة بتبدأ وإنت لسه جنين صغير في بطن مامتك.
shot(2, camMove([320, 520, 0.9], [320, 540, 1.15]), function (u, d, t) {
  var s = paper() + wombS(320, 560, 1.15, t);
  s += label(300, 560, 470, 860, "جنين", OLIVE, ease((u - 1.2) / 0.8));
  return s;
});
// 3: نفس الخريطة للولد والبنت
shot(3, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + blueprint(30, 260, 580, 620);
  s += embryoF(170, 600, 0.95, t, { tag: ["ولد", BLUE, (u - 0.6) / 0.4] }) + embryoF(470, 600, 0.95, t + 0.5, { tag: ["بنت", "#c25a7c", (u - 1.4) / 0.4] });
  s += pbub(320, 560, (u - 2.6) / 0.4, circle(0, 0, 40, BONE, false, 2.6) + T("=", 0, 22, 70, OLIVE, 900));
  s += tag("نفس الخريطة", 320, 940, (u - 3.6) / 0.4, OLIVE, 30);
  return s;
});
// 4: الأسبوع الرابع: خطوط اللبن من تحت الباط لتحت البطن
shot(4, camMove([320, 560, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var s = paper() + embryoF(320, 600, 1.45, t, { lines: ease((u - 1.8) / 1.6) }) + weekCard(4, 180, 290, (u - 0.2) / 0.4, 1);
  s += tagLine("خطوط اللبن", 460, 300, [[384, 600], [404, 540]], (u - 2.6) / 0.5, ORANGE);
  s += tagLine("الباط", 150, 470, [[236, 533]], (u - 3.8) / 0.4, OLIVE, 24) + tagLine("تحت البطن", 200, 900, [[282, 751], [358, 751]], (u - 4.4) / 0.4, OLIVE, 24);
  return s;
});
// 5: الخطين بيختفوا ويفضل حتة صغيرة على كل ناحية
shot(5, camMove([320, 600, 1.12], [320, 560, 1.25]), function (u, d, t) {
  var s = paper() + embryoF(320, 600, 1.45, t, { lines: 1, fade: ease((u - 0.3) / 1.4), buds: clamp((u - 1.4) / 0.5) });
  s += tagLine("حتة صغيرة", 320, 330, [[262, 586], [378, 586]], (u - 2.0) / 0.5, ORANGE);
  return s;
});
// 6: الأسبوع السادس: الحلمتين
shot(6, camMove([320, 560, 1.25], [320, 580, 1.35]), function (u, d, t) {
  var s = paper() + embryoF(320, 600, 1.45, t, { nip: (u - 1.4) / 0.5 }) + weekCard(6, 190, 300, (u - 0.2) / 0.4, 1);
  s += sparkle(262, 586, t, clamp((u - 1.6) / 0.4), 3, 30) + sparkle(378, 586, t + 1, clamp((u - 1.6) / 0.4), 3, 30);
  s += tagLine("الحلمتين", 320, 830, [[262, 586], [378, 586]], (u - 2.0) / 0.5, OLIVE);
  return s;
});
// 7: محدش يقدر يفرق ولد ولا بنت
shot(7, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + blueprint(30, 260, 580, 620);
  s += embryoF(170, 600, 0.95, t, { nip: 1 }) + embryoF(470, 600, 0.95, t + 0.5, { nip: 1 });
  s += pbub(170, 300, (u - 0.8) / 0.4, card(-90, -44, 180, 88) + T("ولد؟", 0, 14, 34, BLUE, 900));
  s += pbub(470, 300, (u - 1.2) / 0.4, card(-90, -44, 180, 88) + T("بنت؟", 0, 14, 34, "#c25a7c", 900));
  s += qMark(320, 560, (u - 1.8) / 0.4, t);
  return s;
});
// 8: جين SRY على كروموسوم Y بيدّي الإشارة
shot(8, camMove([320, 560, 1.0], [360, 520, 1.08]), function (u, d, t) {
  var s = paper() + embryoF(170, 640, 0.85, t, { nip: 1 });
  s += pbub(470, 520, (u - 0.6) / 0.5, card(-120, -230, 240, 470) + chromoY(0, -10, 0.9, t, clamp((u - 2.2) / 0.5)));
  s += label(460, 440, 300, 300, "SRY", ORANGE, ease((u - 2.4) / 0.7), 26);
  s += op(clamp((u - 3.2) / 0.4), waveRay(420, 440, 220, 600, t, ORANGE, 8, 26, clamp((u - 3.2) / 0.8), 4));
  return s;
});
// 9: الخصية بتتكوّن وتفرز التستوستيرون، الأسبوع التامن
shot(9, camMove([320, 600, 1.1], [320, 620, 1.2]), function (u, d, t) {
  var s = paper() + embryoF(320, 600, 1.45, t, { nip: 1, testis: clamp((u - 0.6) / 0.6), T: clamp((u - 2.6) / 0.6) }) + weekCard(8, 190, 300, (u - 3.0) / 0.4, 1);
  s += tagLine("الخصية", 200, 930, [[291, 690], [349, 690]], (u - 1.0) / 0.5, OLIVE);
  s += tagLine("تستوستيرون", 440, 300, [[400, 560]], (u - 2.8) / 0.5, ORANGE);
  return s;
});
// 10: التستوستيرون بيغيّر حاجات… بس الحلمات اتعملت قبله
var TL = function () { return [
  { p: 0.88, at: 0.0, top: "أسبوع ٤", bot: "خطوط اللبن", col: ORANGE, icon: "" },
  { p: 0.5, at: 0.0, top: "أسبوع ٦", bot: "الحلمات", col: OLIVE, icon: nipIcon() },
  { p: 0.12, at: 0.0, top: "أسبوع ٨", bot: "تستوستيرون", col: TESTO, icon: maleIcon() }]; };
shot(10, camMove([320, 560, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + embryoF(320, 430, 0.95, t, { nip: 1, testis: 1, T: 1 });
  var it = TL(); it[0].at = 0.2; it[1].at = 1.4; it[2].at = 0.8;
  s += timeline(70, 860, 500, u, t, it);
  s += check(440, 330, (u - 2.4) / 0.4) + tag("قبله", 320, 980, (u - 3.2) / 0.4, ORANGE, 30);
  return s;
});
// 11: اتبنت قبل ما الجسم يعرف إنه راجل
shot(11, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var s = paper();
  var it = TL(); it[0].at = 0; it[1].at = 0; it[2].at = 0;
  s += timeline(70, 420, 500, 5, t, it);
  s += arrow(290, 505, 160, 505, ORANGE, 5, ease((u - 0.6) / 0.6));
  s += ground(1010, t) + manF(320, 1010, 0.62, t, {}) + ring(299, 746, 14, t, ease((u - 1.4) / 0.5)) + ring(341, 746, 14, t, ease((u - 1.5) / 0.5));
  s += tag("الأول", 320, 580, (u - 2.0) / 0.4, OLIVE, 28) + tag("بعدين «راجل»", 150, 580, (u - 2.8) / 0.4, BLUE, 24);
  return s;
});
// 12: طب ليه التطور ما شالهاش؟ (أستيكة جاية تمسح وبتقف)
shot(12, camMove([320, 520, 1.0], [320, 500, 1.15]), function (u, d, t) {
  var s = paper() + ground(900, t) + manF(320, 900, 1.05, t, {});
  var k = ease(u / 1.0), ex = lerp(560, 400, k), ey = lerp(240, 400, k) + Math.sin(t * 10) * 4 * k;
  s += G(ex, ey, 1, R(-40, -70, 80, 140, "#e88a8a", 2.6, 10) + R(-40, 10, 80, 60, "#6f8fb3", 2.6, 0) + T("التطور", 0, -10, 22, INK, 900), -30);
  s += qMark(140, 320, (u - 0.8) / 0.4, t);
  return s;
});
// 13: مش بتضر ومش بتكلّف حاجة
shot(13, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + manF(320, 1010, 0.7, t, {});
  s += gauge(170, 340, 1, t, "ضرر", 0.03, (u - 0.2) / 0.4) + gauge(470, 340, 1, t + 1, "تكلفة", 0.06, (u - 1.4) / 0.4);
  s += numBox("≈ ٠", 320, 520, (u - 2.0) / 0.4, 26);
  return s;
});
// 14: الطبيعة بتشيل اللي بيضر، مش اللي ملهاش لازمة
shot(14, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + ground(900, t), fall = ease((u - 0.8) / 0.9);
  s += binS(170, 810, 1.1, t) + T("برّه", 170, 960, 28, ORANGE, 900);
  s += poison(lerp(170, 170, fall), lerp(400, 790, fall), 1.1 * (1 - fall * 0.4), fall * 160);
  s += op(1 - clamp((u - 1.6) / 0.3), tag("بتضرك", 170, 260, u / 0.4, ORANGE, 30));
  s += pbub(470, 520, (u - 1.8) / 0.4, card(-110, -110, 220, 220) + G(0, -10, 2.4, nipIcon()) + T("ملهاش لازمة", 0, 90, 24, GREY, 900));
  s += check(560, 420, (u - 2.6) / 0.4) + T("تفضل", 470, 700, 30, OLIVE, 900);
  return s;
});
// 15: نفس الجين عند الولاد والبنات: لو اتغيّر عند الولد، البنت تتأثر
shot(15, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + embryoF(120, 620, 0.62, t, { nip: 1 }) + embryoF(520, 620, 0.62, t + 0.5, { nip: 1 });
  s += G(120, 380, 1.2, maleIcon()) + G(520, 380, 1.2, femaleIcon());
  var hit = clamp((u - 2.6) / 0.5);
  s += dnaH(190, 450, 560, t, 26, 320, hit);
  s += label(320, 540, 320, 380, "نفس الجين", OLIVE, ease((u - 1.0) / 0.8));
  if (hit > 0) for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(hit * (1 - p), '<circle cx="320" cy="560" r="' + f(30 + p * 220) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'); }
  s += pbub(520, 830, (u - 4.6) / 0.4, card(-110, -40, 220, 80, "#fbe3cf") + T("⚠ تتأثر", 0, 12, 30, ORANGE, 900));
  return s;
});
// 16: نسيج ثدي حقيقي تحت حلمة الراجل، صغير ونايم
shot(16, camMove([320, 560, 1.0], [320, 480, 1.4]), function (u, d, t) {
  var s = paper() + ground(900, t) + manF(320, 900, 1.05, t, { xray: clamp((u - 0.4) / 0.6) });
  s += tagLine("نسيج ثدي", 320, 610, [[284, 452], [356, 452]], (u - 1.0) / 0.5, OLIVE, 24);
  s += zzz(390, 400, t, clamp((u - 2.0) / 0.4));
  return s;
});
// 17: سرطان الثدي عند الرجالة ≈ ١٪ من الحالات
shot(17, camMove([320, 500, 1.15], [320, 580, 1.0]), function (u, d, t) {
  var s = paper() + manF(160, 960, 0.75, t, { xray: 1 });
  s += pbub(440, 640, (u - 0.6) / 0.4, card(-135, -200, 270, 400) + grid100(-108, -150, 24, [44], clamp((u - 2.2) / 0.4), t));
  s += numBox("١٪", 440, 380, (u - 2.6) / 0.4, 28);
  s += tag("سرطان الثدي", 400, 280, (u - 1.2) / 0.4, ORANGE, 26);
  return s;
});
// 18: حلمة زيادة على خط اللبن القديم
shot(18, camMove([320, 540, 1.0], [300, 480, 1.4]), function (u, d, t) {
  var s = paper() + ground(900, t) + manF(320, 900, 1.05, t, { milk: ease((u - 1.4) / 1.4), extra: clamp((u - 0.6) / 0.4) });
  s += ring(288, 509, 16, t, ease((u - 0.8) / 0.5));
  s += label(288, 509, 130, 640, "حلمة زيادة", ORANGE, ease((u - 1.0) / 0.7), 18);
  s += label(258, 420, 110, 360, "خط اللبن", OLIVE, ease((u - 2.4) / 0.7), 18);
  return s;
});
// 19: ٢٪ من الناس، وأغلبهم فاكرينها شامة
shot(19, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + pbub(320, 470, u / 0.4, card(-200, -250, 400, 500) + grid100(-162, -196, 36, [23, 77], clamp((u - 0.8) / 0.4), t));
  s += numBox("٢٪", 320, 170, (u - 1.0) / 0.4, 28);
  s += inset(470, 860, 110, R(-200, -200, 400, 400, SKINB, 0) + '<path d="M-200 -60 Q0 -30 200 -70" stroke="' + SKINS + '" stroke-width="3" fill="none"/>' + circle(0, 10, 14, NIPC, false, 1.6) + circle(0, 10, 6, NIPD, false, 0), (u - 2.0) / 0.4);
  s += tag("شامة؟", 210, 860, (u - 2.6) / 0.4, ORANGE, 30) + crossMark(560, 760, 0.6, (u - 3.2) / 0.4);
  return s;
});
// 20: خفاش في ماليزيا، الذكر بيطلّع لبن
shot(20, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var s = jungle(t) + branch(120, 560, 330, t) + batS(330, 340, 1.25, t, { open: u < 2.2 ? 1 : 0, milk: clamp((u - 2.6) / 0.5) });
  s += pbub(160, 200, (u - 0.8) / 0.4, card(-100, -40, 200, 80) + T("ماليزيا", 0, 12, 28, INK, 900));
  s += pbub(500, 820, (u - 2.0) / 0.4, card(-80, -44, 160, 88) + G(0, 0, 1.3, maleIcon()));
  s += label(296, 460, 120, 760, "لبن", "#f3ecd0", ease((u - 3.0) / 0.7), 22);
  return s;
});
// 21: خفاش الفاكهة الدياكي، ١٩٩٤
shot(21, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = jungle(t) + branch(80, 360, 300, t) + batS(210, 310, 0.95, t, { milk: 1 });
  s += tag("الدياكي", 210, 840, (u - 0.6) / 0.4, ORANGE, 30);
  s += journal(470, 560, (u - 2.0) / 0.4, t) + sparkle(470, 560, t, clamp((u - 2.6) / 0.4), 6, 170);
  return s;
});
