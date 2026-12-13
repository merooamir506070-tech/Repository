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
// ══ فيديو «السجاير بتعمل إيه في صدرك؟» (سكتش) ══
var POLO = "#8e3b46", POLOD = "#6f2c36", TROU = "#5b5f68", LUNGP = "#eaa6a0", LUNGG = "#77706a", HEARTC = "#c8423f", SMK = "#8d877e",
    MUCUS = "#ddd37f", CELLC = "#f1c7bb", NUCC = "#8e6aa6", ALV = "#f4c6be", TARC = "#2b2522", RBC = "#c8423f", O2C = "#5f8fc4", COC = "#6f6a64", MACC = "#c9b8df";

function hexRGB(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
function mixC(a, b, k) { k = clamp(k); var A = hexRGB(a), B = hexRGB(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
// تكامل السرعة: السرعة ١ لحد u0، بتقل لصفر بين u0 وu1 (عشان الحركة تبطّأ من غير قفزة)
function slowPh(u, u0, u1, w) { if (u <= u0) return u * w; var k = clamp((u - u0) / (u1 - u0)); var dd = Math.min(u, u1) - u0; return (u0 + dd - dd * dd / (2 * (u1 - u0))) * w; }
function fadeIn(u, a, b) { return clamp((u - a) / ((b || 0.4))); }

// ── دخان طالع: خيوط متموجة بتطلع وتبهت ──
function smokeCurl(x, y, t, k, h, n) {
  if (k <= 0) return ""; var s = ""; n = n || 3; h = h || 160;
  for (var j = 0; j < n; j++) {
    var d = "", ph = t * 2.2 + j * 2.1;
    for (var i = 0; i <= 24; i++) { var p = i / 24; d += (i ? " L" : "M") + f(x + Math.sin(p * 7 - ph) * (4 + p * 22) + (j - 1) * p * 18) + " " + f(y - p * h); }
    s += '<path d="' + d + '" stroke="#9d978d" stroke-width="' + (7 - j * 1.5) + '" fill="none" stroke-linecap="round" opacity="' + f(0.55 * k) + '"/>';
  }
  return s;
}
function puff(x, y, t, k, dir) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 6; i++) { var p = wrap(t * 0.5 + i / 6, 0, 1); s += '<circle cx="' + f(x + dir * p * 120 + Math.sin(t * 2 + i) * 6) + '" cy="' + f(y - p * 70) + '" r="' + f(10 + p * 26) + '" fill="#b7b1a6" opacity="' + f(k * 0.55 * (1 - p)) + '"/>'; } return s; }

// ── السيجارة: من (0,0) ناحية +x ── glow: الطرف بيولّع
function cig(x, y, rot, t, glow) {
  var g = R(0, -5, 16, 10, "#d9a35c", 1.6, 1) + R(16, -5, 34, 10, "#f6f3ec", 1.6, 1) + R(50, -5, 6, 10, "#6b5f55", 1.4, 1);
  g += '<circle cx="56" cy="0" r="' + f(9 + 4 * (glow || 0)) + '" fill="url(#glowO)"/>' + R(50, -4, 6, 8, mixC("#c4532c", "#ffb347", 0.5 + 0.5 * Math.sin(t * 9)), 0, 1);
  return G(x, y, 1, g, rot);
}

// ══ الرئة (قطاع من قدام): (0,0) نص الصدر. القصبة من -330 لـ-60، الرئة من -200 لـ290 ══
// o.tar تلوّن رمادي ونقط سودا، o.smoke دخان نازل، o.mucus مكان البلغم (0 تحت → 1 برا)، o.hr سرعة القلب، o.glow حلقة على آخر الرئة
var LUNGL = "M-34 -120 C-50 -190 -120 -205 -170 -135 C-232 -45 -252 120 -242 230 C-238 272 -200 288 -158 278 C-110 266 -62 262 -40 250 C-30 150 -28 0 -34 -120 Z";
var LUNGR = "M34 -120 C50 -190 120 -205 170 -135 C232 -45 252 120 242 230 C238 272 200 288 158 278 C128 270 110 264 98 252 C86 206 62 176 38 160 C30 60 28 0 34 -120 Z";
var TREE = null;
function buildTree() {
  var segs = [];
  function br(x, y, a, len, d, w) {
    var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; segs.push([x, y, x2, y2, w]);
    if (d <= 0) return;
    br(x2, y2, a - 0.42 - hash(segs.length) * 0.15, len * 0.74, d - 1, w * 0.7); br(x2, y2, a + 0.42 + hash(segs.length + 5) * 0.15, len * 0.74, d - 1, w * 0.7);
  }
  br(-100, 10, 2.15, 80, 4, 16); br(-100, 10, 2.9, 60, 3, 12); br(-120, -10, -2.6, 60, 2, 10);
  br(100, 10, 0.99, 80, 4, 16); br(100, 10, 0.24, 60, 3, 12); br(120, -10, -0.55, 60, 2, 10);
  return segs;
}
function lungs(t, o) {
  o = o || {}; if (!TREE) TREE = buildTree(); var g = "", tar = clamp(o.tar || 0), br = 1 + 0.025 * Math.sin(t * 1.8);
  var col = mixC(LUNGP, LUNGG, tar);
  // الحجاب الحاجز
  g += '<path d="M-270 300 C-170 250 -90 296 0 296 C90 296 170 250 270 300" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-270 300 C-170 250 -90 296 0 296 C90 296 170 250 270 300" stroke="#d79a7e" stroke-width="15" fill="none" stroke-linecap="round"/>';
  var lung = function (d) { return shape(d, col, true, 3); };
  var tr = "";
  TREE.forEach(function (sg) { tr += line(sg[0], sg[1], sg[2], sg[3], mixC("#c9706c", "#4a423d", tar), sg[4] * 0.5 + 1.5); });
  var spots = "";
  if (tar > 0) for (var i = 0; i < 160; i++) { var sx = -240 + hash(i) * 480, sy = -180 + hash(i + 40) * 460; if (Math.abs(sx) < 40) continue; if (hash(i + 99) > tar) continue; spots += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(2 + hash(i + 7) * 4.5) + '" fill="' + TARC + '" opacity=".8"/>'; }
  var inner = tr + spots + '<path d="M-200 40 Q-130 60 -60 20 M200 70 Q140 90 80 60" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>';
  g += '<g transform="scale(' + f(br) + ')">' + lung(LUNGL) + lung(LUNGR) + clipD(LUNGL + " " + LUNGR, inner) + '</g>';
  // القصبة والشعب
  g += tube([[0, -330], [0, -60], [-60, -14], [-100, 10]], 28, "#e9c2b4") + tube([[0, -60], [60, -14], [100, 10]], 28, "#e9c2b4");
  g += R(-22, -336, 44, 270, "#f0d2c4", 2.6, 10);
  for (var r = 0; r < 11; r++) g += '<path d="M-20 ' + f(-318 + r * 24) + ' q20 8 40 0" stroke="#c99f8e" stroke-width="5" fill="none"/>';
  // القلب
  var hb = 1 + 0.07 * Math.pow(Math.max(0, Math.sin(t * (o.hr || 7))), 4);
  g += G(36, 204, hb, shape("M-36 -70 C10 -92 86 -64 86 -4 C86 54 40 84 4 96 C-30 84 -72 46 -64 -6 C-60 -40 -56 -60 -36 -70 Z", HEARTC, true, 2.6) + '<path d="M-10 -66 C10 -30 6 40 20 80" stroke="#9b2f2c" stroke-width="3" fill="none"/>' + R(-26, -100, 24, 40, "#d36c62", 2.2, 8) + R(4, -110, 22, 44, "#6f8fc0", 2.2, 8));
  // الدخان
  if (o.smoke) {
    var P1 = [[0, -380], [0, -60], [-100, 10], [-150, 90], [-190, 180]], P2 = [[0, -380], [0, -60], [100, 10], [150, 90], [180, 170]], P3 = [[0, -380], [0, -60], [-100, 10], [-190, 20], [-210, 100]], P4 = [[0, -380], [0, -60], [100, 10], [190, 20], [200, 110]];
    g += op(o.smoke, flow(P1, t, 7, SMK, 0.32, 7, 1, "#5d5850") + flow(P2, t + 0.4, 7, SMK, 0.32, 7, 1, "#5d5850") + flow(P3, t + 0.9, 5, SMK, 0.3, 6, 1, "#5d5850") + flow(P4, t + 1.3, 5, SMK, 0.3, 6, 1, "#5d5850"));
  }
  if (o.mucus != null && o.mucus >= 0) {
    var MP = [[-150, 90], [-100, 10], [0, -60], [0, -330], [0, -440]], q = along(MP, o.mucus), sq = 1 + 0.15 * Math.sin(t * 16);
    g += E(q[0], q[1], 24 * sq, 20 / sq, MUCUS, 2.4) + circle(q[0] - 6, q[1] - 4, 4, "#8a7f45", false, 0) + circle(q[0] + 8, q[1] + 5, 3, "#8a7f45", false, 0);
  }
  if (o.glow) g += ring(-180, 190, 62, t, o.glow);
  return g;
}

// ══ جدار القصبة من جوه (مكبّر): الخلايا والأهداب وطبقة المخاط ══ (0,0) = قاعدة الأهداب في النص، العرض ±320
// o.ph طور الحركة، o.dead (0→1 بتقع وتموت)، o.grow طولها، o.smoke، o.pile تراكم المخاط، o.night
function wallSec(t, o) {
  o = o || {}; var g = "", ph = o.ph == null ? t * 7 : o.ph, dead = clamp(o.dead || 0), grow = o.grow == null ? 1 : o.grow, pile = clamp(o.pile || 0);
  g += R(-340, 0, 680, 300, "#f7dcd2", 0);
  for (var c = 0; c < 15; c++) { var cx = -330 + c * 46; g += R(cx, 4, 44, 190, CELLC, 2, 8) + E(cx + 22, 120 + hash(c) * 30, 11, 16, NUCC, 1.6); }
  g += R(-340, 194, 680, 120, "#e6b3a6", 2) + '<rect x="-340" y="194" width="680" height="120" fill="url(#hatch)"/>';
  // المخاط
  var mt = -70 - pile * 150, md = "M-340 -6 L-340 " + f(mt);
  for (var i = 0; i <= 34; i++) { var xx = -340 + i * 20; md += " L" + f(xx) + " " + f(mt + Math.sin(xx * 0.05 + ph * 0.25) * 8 * (1 - pile * 0.5) - (pile ? Math.sin(i * 0.6) * pile * 30 : 0)); }
  md += " L340 -6 Z";
  g += '<path d="' + md + '" fill="' + MUCUS + '" opacity=".75" stroke="' + INK + '" stroke-width="2"/>';
  // تراب وقذارة جوه المخاط (بيمشي يمين = لبرا)
  for (var j = 0; j < 22 + pile * 30; j++) { var dx = wrap(-340 + hash(j) * 680 + ph * 9, -340, 340), dy = mt + 14 + hash(j + 4) * (-mt - 24); g += circle(dx, dy, 3 + hash(j + 8) * 4, j % 3 ? "#7d6a4e" : "#4c4540", false, 0); }
  // الأهداب
  var cil = "", colC = mixC("#5d7a3a", "#8e8a82", dead);
  for (var k = 0; k < 60; k++) {
    var bx = -330 + k * 11.2 + 4, L1 = 74 * grow * (1 - dead * 0.35), a = (1 - dead) * 0.55 * Math.sin(ph - bx * 0.035) + dead * (1.25 + hash(k) * 0.3);
    var tx = bx + Math.sin(a) * L1, ty = -Math.cos(a) * L1, mx = bx + Math.sin(a * 0.5) * L1 * 0.55, my = -Math.cos(a * 0.5) * L1 * 0.55;
    if (L1 > 2) cil += '<path d="M' + f(bx) + ' 2 Q' + f(mx) + ' ' + f(my) + ' ' + f(tx) + ' ' + f(ty) + '" stroke="' + colC + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  }
  g += cil;
  if (o.smoke) for (var m = 0; m < 26; m++) { var p = wrap(t * 0.25 + hash(m), 0, 1); g += op(o.smoke * (1 - p * 0.4), circle(-320 + hash(m + 3) * 640 + Math.sin(t + m) * 10, -330 + p * 300, 5 + hash(m + 2) * 4, SMK, false, 1)); }
  if (o.night) g += op(o.night * 0.35, R(-400, -500, 800, 900, "#1d2433", 0));
  return g;
}

// ══ عنقود الحويصلات (مكبّر): الشعبة الصغيرة من فوق وتلات عناقيد ══ (0,0) نص المشهد
// o.tar، o.mac خلايا المناعة، o.emph انتفاخ (الحيطان بتتقطع)، o.co أول أكسيد الكربون، o.cap شعيرة دموية تحت
var BUNCH = [[-160, 30], [0, 70], [160, 30]];
function sacsOf(b) { var c = BUNCH[b], P = [[c[0], c[1]]]; for (var i = 0; i < 7; i++) { var a = i / 7 * 6.283 + b; P.push([c[0] + Math.cos(a) * 66, c[1] + Math.sin(a) * 62]); } return P; }
function alvSec(t, o) {
  o = o || {}; var g = "", tar = clamp(o.tar || 0), em = clamp(o.emph || 0), br = 1 + 0.03 * Math.sin(t * 1.8);
  // شعيرات دموية حوالين العناقيد
  for (var b = 0; b < 3; b++) { var c = BUNCH[b]; for (var r = 0; r < 3; r++) g += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" rx="' + f(96 + r * 6) + '" ry="' + f(92 - r * 8) + '" fill="none" stroke="' + (r == 1 ? "#6f8fc0" : "#c9534f") + '" stroke-width="3" opacity=".6" transform="rotate(' + f(r * 50 + b * 20) + ' ' + f(c[0]) + ' ' + f(c[1]) + ')"/>'; }
  g += tube([[0, -380], [0, -170]], 46, "#e7a7a2") + tube([[0, -170], [-100, -90], [-160, 30]], 32, "#e7a7a2") + tube([[0, -170], [0, 70]], 32, "#e7a7a2") + tube([[0, -170], [100, -90], [160, 30]], 32, "#e7a7a2");
  var sacC = mixC(ALV, "#9d928b", tar);
  for (var b2 = 0; b2 < 3; b2++) {
    var S = sacsOf(b2), c2 = BUNCH[b2], small = "";
    S.forEach(function (q, i) { small += circle(q[0], q[1], 40 * br, sacC, false, 2.4) + '<circle cx="' + f(q[0] - 10) + '" cy="' + f(q[1] - 12) + '" r="12" fill="#fff" opacity=".35"/>'; });
    g += op(1 - em, small);
    if (em > 0) {
      var bigR = 108 * br, bg = '<ellipse cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" rx="' + f(bigR) + '" ry="' + f(bigR * 0.95) + '" fill="' + mixC("#f6dcd5", "#b8aca5", tar) + '" stroke="' + INK + '" stroke-width="2.6"/>';
      for (var w = 0; w < 5; w++) { var a = w / 5 * 6.283 + b2, r0 = 30 + hash(w + b2 * 9) * 40; bg += '<path d="M' + f(c2[0] + Math.cos(a) * r0) + ' ' + f(c2[1] + Math.sin(a) * r0) + ' l' + f(Math.cos(a + 1) * 16) + ' ' + f(Math.sin(a + 1) * 16) + '" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>'; }
      g += op(em, bg);
    }
    if (tar > 0) for (var sp = 0; sp < 26; sp++) { if (hash(sp + b2 * 31) > tar) continue; var q2 = S[sp % 8]; g += circle(q2[0] + (hash(sp + 3) - 0.5) * 56, q2[1] + (hash(sp + 6) - 0.5) * 56, 2.5 + hash(sp + 1) * 4, TARC, false, 0); }
  }
  // خلايا المناعة: بتبلع الدخان وبترش مواد بتاكل الحيطان
  if (o.mac) {
    for (var m = 0; m < 3; m++) {
      var c3 = BUNCH[m], a3 = t * 0.9 + m * 2, mx = c3[0] + Math.cos(a3) * 46, my = c3[1] + Math.sin(a3) * 40, wob = Math.sin(t * 5 + m);
      for (var dd = 0; dd < 4; dd++) { var pa = a3 + 0.8 + dd * 0.5, pr = 50 - 10 * ((t * 1.2 + dd * 0.3) % 1); g += op(o.mac, circle(c3[0] + Math.cos(pa) * pr, c3[1] + Math.sin(pa) * pr * 0.9, 5, SMK, false, 1)); }
      g += op(o.mac, '<path d="M' + f(mx - 24) + ' ' + f(my) + ' C' + f(mx - 26) + ' ' + f(my - 26 - wob * 4) + ' ' + f(mx + 22) + ' ' + f(my - 30) + ' ' + f(mx + 26) + ' ' + f(my - 4) + ' C' + f(mx + 34 + wob * 4) + ' ' + f(my + 20) + ' ' + f(mx - 10) + ' ' + f(my + 30) + ' ' + f(mx - 24) + ' ' + f(my) + ' Z" fill="' + MACC + '" stroke="' + INK + '" stroke-width="2.2"/>' + E(mx + 2, my, 9, 7, "#7a5aa6", 1.4) + circle(mx - 10, my + 10, 4, SMK, false, 1));
      if (o.enz) for (var e = 0; e < 6; e++) { var pe = wrap(t * 0.7 + e / 6, 0, 1), ae = e * 1.05 + m; g += op(o.enz * Math.sin(pe * Math.PI), circle(mx + Math.cos(ae) * pe * 70, my + Math.sin(ae) * pe * 64, 4, ORANGE, false, 1)); }
    }
  }
  // CO من جوه الكيس للدم
  if (o.co) for (var n = 0; n < 12; n++) { var pc = wrap(t * 0.45 + hash(n), 0, 1), bb = BUNCH[n % 3], sx = bb[0] + (hash(n + 2) - 0.5) * 80, sy = bb[1] - 20, ex = bb[0] + (hash(n + 5) - 0.5) * 140, ey = 230; var x = lerp(sx, ex, pc), y = lerp(sy, ey, pc); g += op(o.co * Math.min(1, (1 - pc) * 4), circle(x - 5, y, 6, COC, false, 1.4) + circle(x + 6, y, 6, "#a9a39a", false, 1.4)); }
  if (o.cap) {
    var CP = [[-360, 250], [-200, 230], [0, 250], [200, 230], [360, 250]];
    g += op(o.cap, tube(CP, 34, "#e79a93") + flow(CP, t, 7, RBC, 0.18, 12, 1, INK));
  }
  return G(0, 0, 1, g);
}

// ══ الراجل (جديد، من قدام): بولو نبيتي، بنطلون رمادي، دقن خفيفة. (x,y) = الأرض تحت رجليه، طوله ~٦٤٠ ══
// o.cig سيجارة في الإيد، o.hand (0 تحت → 1 على بقه)، o.cough، o.pant بينهج، o.xray شباك أشعة على الصدر (o.tar، o.smokeIn)، o.coat بالطو دكتور
function man(x, y, s, t, o) {
  o = o || {}; var g = "", SK = SKINB, cg = o.cough ? Math.pow(Math.max(0, Math.sin(t * 11)), 3) * o.cough : 0;
  g += E(-36, -6, 32, 12, "#2b2b2b", 2) + E(36, -6, 32, 12, "#2b2b2b", 2);
  g += shape("M-62 -300 L62 -300 L66 -14 L10 -14 L4 -200 L-4 -200 L-10 -14 L-66 -14 Z", TROU, true, 2.4) + line(-36, -250, -38, -22, INK, 1.2, ' opacity=".4"') + line(36, -250, 38, -22, INK, 1.2, ' opacity=".4"');
  var torso = "M-78 -500 C-86 -450 -76 -380 -66 -300 L66 -300 C76 -380 86 -450 78 -500 Q40 -520 0 -520 Q-40 -520 -78 -500 Z";
  // الدراع الشمال (على الشاشة): تحت، أو على البق لو بيكح
  var aL = o.cough ? [[-72, -490], [-116, -420], [-30, -548 + cg * 6]] : (o.pant ? [[-72, -490], [-100, -400], [-80, -310]] : [[-72, -490], [-94, -400], [-98, -306]]);
  var hp = clamp(o.hand || 0), hx = lerp(96, 28, hp), hy = lerp(-440, -552, hp), aR = o.cig ? [[72, -490], [lerp(120, 112, hp), lerp(-400, -410, hp)], [hx, hy]] : [[72, -490], [94, -400], [98, -306]];
  if (o.coat) g += shape("M-84 -500 C-92 -440 -88 -300 -84 -190 L84 -190 C88 -300 92 -440 84 -500 Q40 -522 0 -522 Q-40 -522 -84 -500 Z", "#f6f4ee", false, 2.6);
  g += shape(torso, o.coat ? "#9fb3c8" : POLO, true, 2.6);
  if (o.coat) g += shape("M-84 -500 L-30 -380 L-40 -190 L-84 -190 C-88 -300 -92 -440 -84 -500 Z", "#f6f4ee", false, 2.2) + shape("M84 -500 L30 -380 L40 -190 L84 -190 C88 -300 92 -440 84 -500 Z", "#f6f4ee", false, 2.2) + R(46, -440, 26, 30, "#f6f4ee", 1.8, 3) + line(52, -446, 52, -424, BLUE, 3);
  else g += '<path d="M-26 -516 L0 -484 L26 -516 L14 -520 L0 -500 L-14 -520 Z" fill="' + POLOD + '" stroke="' + INK + '" stroke-width="2"/>' + R(-5, -490, 10, 46, POLOD, 1.6, 3) + circle(0, -474, 3, BONE, false, 1) + circle(0, -458, 3, BONE, false, 1) + R(-66, -308, 132, 12, "#3b2f28", 1.6, 3);
  // شباك الأشعة
  if (o.xray) {
    var id = "mx" + (++CLIPN);
    g += op(o.xray, '<clipPath id="' + id + '"><rect x="-62" y="-500" width="124" height="190" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + R(-70, -510, 140, 210, "#1d2c40", 0) + G(0, -408, 0.27, lungs(t, { tar: o.tar, smoke: o.smokeIn, mucus: o.mucus })) + '</g><rect x="-62" y="-500" width="124" height="190" rx="10" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  }
  var arm = function (P, c) { return tube(P, 28, SK) + tube([P[0], [lerp(P[0][0], P[1][0], 0.55), lerp(P[0][1], P[1][1], 0.55)]], 36, c) + circle(P[2][0], P[2][1], 14, SK, false, 2); };
  var sl = o.coat ? "#f6f4ee" : POLO;
  g += arm(aL, sl);
  // الرقبة والراس
  var hy0 = cg * 8, g2 = "";
  g2 += R(-15, -552, 30, 42, SK, 2.2) + E(-41, -592, 8, 13, SK, 2) + E(41, -592, 8, 13, SK, 2) + E(0, -594, 40, 50, SK, 2.6);
  g2 += '<path d="M-36 -562 Q0 -528 36 -562" stroke="#7a6a5e" stroke-width="7" fill="none" opacity=".25"/>';   // دقن خفيفة
  g2 += '<path d="M-42 -600 C-50 -656 50 -660 42 -600 C40 -618 26 -630 10 -628 C-4 -640 -24 -634 -34 -622 C-40 -614 -41 -606 -42 -600 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  var blink = (t % 3.3) < 0.12 || cg > 0.4 ? 0.15 : 1;
  g2 += E(-15, -594, 4.4, 4.4 * blink, INK, 0) + E(15, -594, 4.4, 4.4 * blink, INK, 0);
  if (o.cough || o.pant) g2 += line(-24, -610, -8, -606, INK, 3) + line(24, -610, 8, -606, INK, 3); else g2 += line(-24, -607, -8, -609, INK, 3) + line(24, -607, 8, -609, INK, 3);
  g2 += '<path d="M0 -592 q-6 14 2 16" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if (o.cough) g2 += E(0, -562, 8 + cg * 4, 5 + cg * 8, "#5a2a22", 1.8);
  else if (o.pant) { var pm = 0.7 + 0.3 * Math.abs(Math.sin(t * 8)); g2 += E(0, -562, 9, 9 * pm, "#5a2a22", 1.8) + dropS(44, -610 + ((t * 40) % 30), 0.28, "#9fc3dd") + dropS(-46, -596 + ((t * 40 + 15) % 30), 0.24, "#9fc3dd"); }
  else if (hp > 0.6) g2 += E(4, -562, 5, 4, "#5a2a22", 1.6);
  else g2 += '<path d="M-10 -562 q10 4 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if (o.coat) g2 += circle(0, -650, 16, "#dfe6ea", false, 2) + circle(0, -650, 6, "#fff", false, 1) + '<path d="M-40 -640 Q0 -676 40 -640" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  g += '<g transform="translate(' + f(cg * 3) + ' ' + f(hy0) + ')">' + g2 + '</g>';
  g += arm(aR, sl);
  if (o.cig) g += cig(hx - 6 * hp, hy - 4, lerp(-75, 8, hp), t, hp > 0.7 ? 1 : 0) + smokeCurl(hx - 6 * hp + Math.cos(lerp(-75, 8, hp) * Math.PI / 180) * 56, hy - 4 + Math.sin(lerp(-75, 8, hp) * Math.PI / 180) * 56, t, 1, 150);
  if (o.exhale) g += puff(-10, -566, t, o.exhale, -1);
  if (o.cough) g += op(cg, '<path d="M-60 -580 l-30 -10 M-62 -560 l-36 0 M-60 -540 l-30 10" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>');
  return G(x, y, s, g);
}

// ── أوضة النوم: شباك (ليل → صبح)، سرير، كومودينو عليه منبه ──
function bedroom(t, day) {
  var g = paper() + R(-600, -600, 1840, 1560, "#eadcc2", 0) + '<rect x="-600" y="-600" width="1840" height="1560" fill="url(#grid)" opacity=".5"/>';
  var sky = mixC("#2e3440", "#f3cf95", day);
  g += R(380, 150, 220, 250, sky, 3, 4);
  g += op(1 - day, circle(450, 220, 24, "#efe6cf", false, 2));
  g += op(day, '<circle cx="530" cy="' + f(lerp(420, 300, day)) + '" r="60" fill="url(#glowO)"/>' + circle(530, lerp(420, 300, day), 28, "#f2c26a", false, 2));
  g += line(490, 150, 490, 400, INK, 4) + line(380, 275, 600, 275, INK, 4) + R(368, 400, 244, 14, "#c9a77a", 2);
  g += R(-60, 560, 360, 150, "#c9a77a", 2.6, 8) + R(-60, 690, 420, 110, "#f0ebe0", 2.4, 10) + R(-60, 740, 420, 120, "#7f9bb5", 2.4, 6) + '<rect x="-60" y="740" width="420" height="120" fill="url(#hatch)"/>' + R(-40, 640, 130, 56, "#fbf8f1", 2, 18);
  g += R(470, 760, 120, 200, "#b88d5e", 2.6, 4) + R(490, 690, 80, 70, "#f6f0e2", 2.4, 10) + T("٧:٠٠", 530, 738, 28, day > 0.5 ? ORANGE : INK, 900);
  g += '<rect x="-600" y="960" width="1840" height="200" fill="#c9a77a"/><path d="M-600 960 H1240" stroke="' + INK + '" stroke-width="3"/>';
  return g;
}

// ── جزيء صغير (كور ملونة) ──
function molec(x, y, s, col, rot) { return G(x, y, s, line(-14, 0, 14, 0, INK, 3) + line(0, 0, 4, -16, INK, 3) + circle(-14, 0, 10, col, false, 2) + circle(14, 0, 8, "#f4efe0", false, 2) + circle(4, -16, 7, "#f4efe0", false, 2), rot); }
// ── ملعب تنس من فوق، نصه متلوّن ──
function court(x, y, s, k) {
  var g = R(-150, -260, 300, 520, "#6f9a55", 3) + R(-110, -230, 220, 460, "#7fae62", 2) + line(-110, 0, 110, 0, "#fff", 5) + '<path d="M-110 -230 H110 V230 H-110 Z M-80 -230 V230 M80 -230 V230 M-80 -120 H80 M-80 120 H80 M0 -120 V120" stroke="#fff" stroke-width="3" fill="none"/>' + line(-130, 0, 130, 0, INK, 4);
  g += op(k, R(-110, 0, 220, 230 * clamp(k * 1.2), ALV, 2.4, 0, ' opacity=".85"'));
  return G(x, y, s, g);
}
// ── علبة سجاير ──
function pack(x, y, s) { var g = R(-60, -90, 120, 180, "#f4efe0", 2.6, 6) + R(-60, -90, 120, 60, "#b8433f", 2.4, 6) + R(-60, -30, 120, 6, "#b8433f", 0); for (var i = 0; i < 5; i++) g += R(-52 + i * 21, -122, 18, 40, "#f6f3ec", 1.6, 2) + R(-52 + i * 21, -122, 18, 14, "#d9a35c", 1.4, 2); g += R(-60, -90, 120, 180, "none", 2.6, 6); return G(x, y, s, g); }
// ── كوباية بتتملي قطران ──
function cupTar(x, y, s, k, t) {
  var id = "cp" + (++CLIPN), lv = 150 - 190 * clamp(k), g = "";
  g += '<clipPath id="' + id + '"><path d="M-80 -110 L-64 150 L64 150 L80 -110 Z"/></clipPath>';
  g += '<g clip-path="url(#' + id + ')">' + R(-90, -120, 180, 280, "#eef3f4", 0) + '<path d="M-90 ' + f(lv) + ' Q-45 ' + f(lv - 6 * Math.sin(t * 3)) + ' 0 ' + f(lv) + ' T90 ' + f(lv) + ' L90 170 L-90 170 Z" fill="' + TARC + '"/></g>';
  g += '<path d="M-80 -110 L-64 150 L64 150 L80 -110" fill="none" stroke="' + INK + '" stroke-width="3.4"/><path d="M-58 -90 L-48 120" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>';
  if (k > 0 && k < 1) g += '<path d="M0 -240 Q4 -160 0 ' + f(lv) + '" stroke="' + TARC + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}
// ── كورة دم حمرا (مكبّرة) فيها ٤ أماكن للأكسجين ──
var SEATS = [[-70, -50], [70, -50], [-70, 50], [70, 50]];
function rbcBig(x, y, s, t) { var g = E(0, 0, 190, 170, RBC, 3) + E(0, 0, 110, 96, "#d9655b", 0) + '<ellipse cx="0" cy="0" rx="110" ry="96" fill="url(#hatch)"/>'; SEATS.forEach(function (q) { g += E(q[0], q[1], 30, 22, "#a8322f", 2); }); return G(x, y, s, g, Math.sin(t * 0.8) * 3); }
function o2(x, y, s, col, lab) { return G(x, y, s || 1, circle(-13, 0, 15, col || O2C, false, 2) + circle(13, 0, 15, col || O2C, false, 2) + (lab ? T(lab, 0, 46, 22, INK, 800) : "")); }
function coM(x, y, s) { return G(x, y, s || 1, circle(-13, 0, 15, COC, false, 2) + circle(13, 0, 15, "#a9a39a", false, 2)); }
// ── قلب كبير بينبض ──
function heartBig(x, y, s, t, rate) { var hb = 1 + 0.09 * Math.pow(Math.max(0, Math.sin(t * rate)), 6); return G(x, y, s * hb, shape("M0 120 C-150 40 -170 -90 -90 -120 C-40 -138 -8 -100 0 -70 C8 -100 40 -138 90 -120 C170 -90 150 40 0 120 Z", HEARTC, true, 3) + R(-40, -170, 34, 70, "#d36c62", 2.4, 12) + R(10, -180, 34, 80, "#6f8fc0", 2.4, 12) + '<path d="M-60 -60 q-20 40 0 80" stroke="#fff" stroke-width="8" fill="none" opacity=".35" stroke-linecap="round"/>'); }
function ecg(x, y, w, t, rate) { var d = "", per = 6.283 / rate * 60; for (var i = 0; i <= 120; i++) { var xx = i / 120 * w, ph = wrap(xx / 90 * rate / 7 - t * rate / 6.283, 0, 1), v = ph < 0.08 ? 0 : ph < 0.12 ? -50 : ph < 0.16 ? 30 : ph < 0.2 ? 0 : Math.sin((ph - 0.3) * 12) * (ph > 0.3 && ph < 0.56 ? 8 : 0); d += (i ? " L" : "M") + f(x + xx) + " " + f(y + v); } return R(x - 16, y - 80, w + 32, 140, "#16241b", 2.6, 10) + '<path d="' + d + '" stroke="#7fe08a" stroke-width="4" fill="none"/>'; }
// ── خلية ونواة وجواها DNA ──
function helix(x, y, s, t, brk) {
  var g = "", A = "", B = "";
  for (var i = 0; i <= 40; i++) { var yy = -200 + i * 10, a = i * 0.45 + t * 1.5, x1 = Math.sin(a) * 50, x2 = -Math.sin(a) * 50; if (brk > 0 && Math.abs(yy) < 22 * brk) continue; if (i % 2 == 0) g += line(x1, yy, x2, yy, i % 4 ? "#e0b84a" : "#7fb0d8", 5); A += (A ? " L" : "M") + f(x1 - (yy > 0 ? 0 : 0)) + " " + f(yy + (brk > 0 ? Math.sign(yy) * 14 * brk : 0)); B += (B ? " L" : "M") + f(x2) + " " + f(yy + (brk > 0 ? Math.sign(yy) * 14 * brk : 0)); }
  g += '<path d="' + A + '" stroke="' + BLUE + '" stroke-width="7" fill="none"/><path d="' + B + '" stroke="' + ORANGE + '" stroke-width="7" fill="none"/>';
  return G(x, y, s, g);
}
// ── إعلان قديم في جرنال ──
function oldAd(t, k, u) {
  var g = R(66, 130, 520, 800, INK, 0, 6) + R(60, 122, 520, 800, "#efe0b4", 3, 6) + '<rect x="60" y="122" width="520" height="800" fill="url(#hatch)" opacity=".5"/>' + R(78, 140, 484, 764, "none", 2, 4);
  g += T("إعلان · ١٩٤٦", 320, 200, 30, "#6b5a3a", 900) + line(110, 222, 530, 222, INK, 2);
  g += clipD("M80 230 H560 V760 H80 Z", man(320, 1000, 1.08, t, { coat: 1, cig: 1, hand: 0.3 + 0.2 * Math.sin(t * 1.2) }));
  g += R(78, 700, 484, 204, "#efe0b4", 0) + line(110, 704, 530, 704, INK, 2);
  g += T("«الدكاترة بيدخنوا", 320, 770, 40, INK, 900) + T("النوع ده أكتر من أي نوع تاني»", 320, 830, 34, INK, 900) + T("ولا كحة… ولا تعب في الزور", 320, 880, 24, "#6b5a3a", 700);
  return pbub(320, 520, k, G(-320, -520, 1, g));
}
function calCard(text, x, y, k, sub) { return pbub(x, y, k, card(-90, -76, 180, 152) + R(-90, -76, 180, 42, ORANGE, 2.4, 14) + T(sub || "", 0, -46, 20, "#fff", 800) + T(text, 0, 44, 46, INK, 900)); }

// ════════════════ المشاهد ════════════════
// 0: إيه اللي بيحصل جوه صدرك وإنت بتشد نفس؟
shot(0, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var hp = u < 0.3 ? 0 : u < 1.0 ? ease((u - 0.3) / 0.7) : u < 2.2 ? 1 : 1 - ease((u - 2.2) / 0.6);
  var s = paper() + ground(990, t) + man(320, 990, 1.1, t, { cig: 1, hand: hp, xray: ease((u - 1.0) / 0.5), smokeIn: hp, exhale: u > 2.4 ? 1 : 0 });
  s += qMark(530, 300, (u - 2.0) / 0.4, t);
  return s;
});
// 1: وليه اللي بيدخن بيصحى الصبح يكح ويطلع بلغم؟
shot(1, camMove([320, 540, 1.0], [300, 500, 1.08]), function (u, d, t) {
  var s = bedroom(t, ease(u / 1.4)) + man(250, 990, 1.0, t, { cough: ease((u - 0.8) / 0.4) });
  s += tag("كُح! كُح!", 110, 300, (u - 1.0) / 0.4, ORANGE, 30);
  s += pbub(110, 420, (u - 1.9) / 0.4, card(-70, -50, 140, 100) + E(0, 0, 34, 24, MUCUS, 2.4) + circle(-8, -4, 4, "#8a7f45", false, 0));
  return s;
});
// 2: أكتر من سبع تلاف مادة كيماوية
shot(2, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + man(320, 1660, 2.1, t, { cig: 1, hand: 1, smokeIn: 0 });
  var cloud = R(-260, -260, 520, 520, "#e6e2da", 0) + '<rect x="-260" y="-260" width="520" height="520" fill="url(#grid)"/>';
  var n = Math.round(lerp(4, 46, ease((u - 0.6) / 2.6)));
  for (var i = 0; i < n; i++) { var a = hash(i) * 6.283, r = 40 + hash(i + 3) * 170; cloud += molec(Math.cos(a + t * 0.2) * r, Math.sin(a + t * 0.2) * r * 0.9, 0.9, ["#7fb0d8", "#e0b84a", "#9cbf6f", "#c9a0d8"][i % 4], t * 30 + i * 40); }
  s += inset(320, 760, 230, cloud, (u - 0.4) / 0.5);
  s += nb("+" + ar(counter(u, 0.6, 3.6, 0, 7000)) + " مادة", 320, 1000, (u - 0.6) / 0.4, 28);
  return s;
});
// 3: منهم حوالي سبعين معروف إنها بتعمل سرطان
shot(3, camMove([320, 560, 1.05], [320, 700, 1.2]), function (u, d, t) {
  var s = paper() + man(320, 1660, 2.1, t, { cig: 1, hand: 1 });
  var cloud = R(-260, -260, 520, 520, "#e6e2da", 0) + '<rect x="-260" y="-260" width="520" height="520" fill="url(#grid)"/>', bad = ease((u - 0.3) / 0.8);
  for (var i = 0; i < 46; i++) { var a = hash(i) * 6.283, r = 40 + hash(i + 3) * 170, mx = Math.cos(a + t * 0.2) * r, my = Math.sin(a + t * 0.2) * r * 0.9, isB = i % 5 == 0; if (isB) cloud += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="' + f(26 * bad * (1 + 0.2 * Math.sin(t * 6 + i))) + '" fill="url(#glowO)"/>'; cloud += op(isB ? 1 : 1 - bad * 0.6, molec(mx, my, 0.9, isB ? mixC("#7fb0d8", ORANGE, bad) : ["#7fb0d8", "#e0b84a", "#9cbf6f", "#c9a0d8"][i % 4], t * 30 + i * 40)); }
  s += inset(320, 760, 230, cloud, 1);
  s += nb("~٧٠ مادة بتعمل سرطان", 320, 1000, (u - 0.7) / 0.4, 26);
  return s;
});
// 4: القصبة الهوائية ومفروشة بالأهداب
shot(4, camMove([320, 560, 1.0], [360, 420, 1.12]), function (u, d, t) {
  var s = paper() + G(320, 640, 1.0, lungs(t, { smoke: ease(u / 0.6) }));
  s += label(320, 400, 120, 300, "القصبة الهوائية", OLIVE, ease((u - 0.5) / 0.8));
  s += inset(470, 300, 150, G(0, 30, 0.46, wallSec(t, {})), (u - 2.4) / 0.5);
  s += label(470, 280, 430, 110, "الأهداب", ORANGE, ease((u - 3.0) / 0.8));
  s += op(fadeIn(u, 2.4), line(330, 360, 330, 360, INK, 1) + '<path d="M325 370 L360 330" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/>');
  return s;
});
// 5: الأهداب بتتحرك زي المقشة وبتكنس لبرا
shot(5, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + G(320, 600, 1.0, wallSec(t, { ph: t * 9 }));
  s += label(160, 540, 120, 330, "المخاط", OLIVE, ease((u - 2.4) / 0.8)) + label(260, 570, 220, 860, "الأهداب", OLIVE, ease((u - 0.3) / 0.8));
  s += nb("+١٠ مرات في الثانية", 320, 200, (u - 1.0) / 0.4, 26);
  s += op(fadeIn(u, 3.4), arrow(380, 380, 600, 380, ORANGE, 6, ease((u - 3.4) / 0.6)) + T("لبرا", 560, 350, 28, ORANGE, 900));
  return s;
});
// 6: الدخان بيشل حركتها، ومع الوقت بيموّتها
shot(6, camMove([320, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var ph = slowPh(u, 0.3, 1.6, 9) + 100, dead = ease((u - 1.9) / 1.0);
  var s = paper() + G(320, 600, 1.0, wallSec(t, { ph: ph, smoke: 1, dead: dead }));
  s += tag(u < 1.9 ? "اتشلّت" : "ماتت", 320, 200, (u - 0.6) / 0.4, ORANGE, 32);
  s += crossMark(540, 200, 0.9, (u - 2.4) / 0.4);
  return s;
});
// 7: المخاط بيتجمع، والطريقة الوحيدة: الكحة
shot(7, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var a = 1 - fadeIn(u, 2.5, 0.4);
  var s = paper() + op(a, G(320, 600, 1.0, wallSec(t, { ph: 100, dead: 1, pile: ease(u / 2.2) })));
  s += op(a, tag("بيتجمع", 320, 200, (u - 0.3) / 0.4, ORANGE, 30));
  var b = fadeIn(u, 2.5, 0.4), mp = ease((u - 3.0) / 1.6);
  s += op(b, paper() + G(320, 600, 0.95, lungs(t, { mucus: mp, tar: 0.2 })) + arrows(t, 320, 900, 320, 560, 5, ORANGE, 300) + tag("كحة!", 500, 200, (u - 3.0) / 0.4, ORANGE, 34));
  return s;
});
// 8: الأهداب بتفوق بالليل، فتصحى تكح
shot(8, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var a = 1 - fadeIn(u, 2.6, 0.4);
  var s = paper() + op(a, G(320, 600, 1.0, wallSec(t, { ph: t * 3, grow: 0.7, pile: 0.6 - ease(u / 2.6) * 0.3, night: 1 })) + pbub(320, 200, u / 0.4, card(-120, -60, 240, 120, "#2e3440") + circle(-60, 0, 26, "#efe6cf", false, 2) + circle(-48, -8, 22, "#2e3440", false, 0) + T("بالليل", 40, 12, 32, "#efe6cf", 900)));
  var b = fadeIn(u, 2.6, 0.4);
  s += op(b, bedroom(t, 1) + man(250, 990, 1.0, t, { cough: 1, xray: 1, mucus: ease((u - 2.8) / 2) * 0.9, tar: 0.3 }) + tag("الصبح", 110, 300, (u - 2.8) / 0.4, ORANGE, 30));
  return s;
});
// 9: الدخان بيوصل لآخر الرئة: الحويصلات
shot(9, camMove([320, 600, 0.9], [250, 690, 1.25]), function (u, d, t) {
  var s = paper() + G(320, 600, 1.0, lungs(t, { smoke: 1, glow: ease((u - 0.8) / 0.8) }));
  s += inset(260, 560, 150, G(0, -10, 0.36, alvSec(t, {})), (u - 2.0) / 0.5);
  s += op(fadeIn(u, 2.0), '<path d="M150 780 L210 690" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/>');
  s += tag("الحويصلات", 260, 440, (u - 2.6) / 0.4, OLIVE, 28);
  return s;
});
// 10: ٤٨٠ مليون… نص ملعب تنس
shot(10, camMove([320, 520, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var a = 1 - ease((u - 2.6) / 0.8);
  var s = paper() + G(320, lerp(560, 360, 1 - a), lerp(0.95, 0.55, 1 - a), alvSec(t, {}));
  s += nb("~" + ar(counter(u, 0.3, 2.2, 0, 480)) + " مليون", 320, lerp(990, 120, 1 - a), (u - 0.2) / 0.4, 28);
  s += op(1 - a, court(320, 760, 0.62, ease((u - 3.2) / 1.2)) + tag("نص ملعب تنس", 320, 980, (u - 3.6) / 0.4, OLIVE, 28));
  return s;
});
// 11: القطران بيلزق، والرئة بتبقى رمادي ومنقطة
shot(11, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var a = 1 - fadeIn(u, 2.5, 0.4);
  var s = paper() + op(a, G(320, 560, 0.95, alvSec(t, { tar: ease(u / 2.2) })) + tag("قطران", 320, 140, (u - 0.4) / 0.4, ORANGE, 30));
  var b = fadeIn(u, 2.5, 0.4);
  s += op(b, paper() + G(320, 620, 1.0, lungs(t, { tar: ease((u - 2.8) / 1.8) })) + tag(u < 3.6 ? "وردي" : "رمادي ومنقطة", 320, 140, (u - 2.8) / 0.4, u < 3.6 ? "#c96b6b" : INK, 30));
  return s;
});
// 12: علبة في اليوم = كوباية قطران في السنة
shot(12, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + pack(160, 440, 1.2) + T("علبة في اليوم", 160, 620, 28, INK, 900);
  s += calCard("٣٦٥", 160, 800, (u - 0.8) / 0.4, "يوم");
  s += op(fadeIn(u, 1.4), arrow(260, 560, 380, 560, ORANGE, 6, ease((u - 1.4) / 0.5)));
  s += cupTar(480, 600, 1.0, ease((u - 1.8) / 2.4), t);
  s += tag("كوباية قطران", 480, 860, (u - 3.0) / 0.4, ORANGE, 28);
  return s;
});
// 13: خلايا المناعة بتبلع الدخان وتطلع مواد بتاكل الجدران
shot(13, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + G(320, 580, 1.0, alvSec(t, { tar: 0.4, mac: fadeIn(u, 0.2), enz: fadeIn(u, 2.4) }));
  s += tag("خلايا المناعة", 320, 140, (u - 0.6) / 0.4, BLUE, 28) + tag("بتاكل الجدران", 320, 980, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 14: الحويصلات بتتقطع وتبقى أكياس كبيرة: انتفاخ الرئة
shot(14, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + G(320, 580, 1.0, alvSec(t, { tar: 0.4, emph: ease((u - 0.4) / 2.2) }));
  s += tag("انتفاخ الرئة", 320, 980, (u - 3.0) / 0.4, ORANGE, 32);
  return s;
});
// 15: الأكسجين بيقل فتنهج على السلم
shot(15, camMove([320, 540, 1.0], [300, 520, 1.06]), function (u, d, t) {
  var s = paper(), st = "";
  for (var i = 0; i < 8; i++) st += R(-200 + i * 110, 1000 - (i + 1) * 70, 900, 70, i % 2 ? "#d6c7a8" : "#cdbd9c", 2.4, 0);
  s += st + line(-100, 700, 700, 140, INK, 6) + line(-100, 700, 700, 140, "#b88d5e", 3);
  s += man(200, 930, 0.95, t, { pant: 1 });
  var lv = 1 - ease((u - 0.3) / 2.6) * 0.45;
  s += pbub(520, 320, (u - 0.3) / 0.4, card(-70, -170, 140, 300) + R(-30, -130, 60, 220, "#e7e1d3", 2.2, 8) + R(-30, -130 + 220 * (1 - lv), 60, 220 * lv, mixC(OLIVE, ORANGE, 1 - lv), 2.2, 8) + T("O₂", 0, 120, 30, INK, 900));
  return s;
});
// 16: أول أكسيد الكربون بيعدّي للدم
shot(16, camMove([320, 520, 1.0], [320, 640, 1.15]), function (u, d, t) {
  var s = paper() + G(320, 500, 1.0, alvSec(t, { tar: 0.3, co: fadeIn(u, 0.6), cap: 1 }));
  s += tag("أول أكسيد الكربون CO", 320, 120, (u - 0.6) / 0.4, ORANGE, 26) + label(560, 740, 540, 900, "الدم", OLIVE, ease((u - 2.2) / 0.8));
  return s;
});
// 17: بيمسك في كرات الدم أقوى من الأكسجين ٢٠٠ مرة
shot(17, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + rbcBig(320, 520, 1.2, t);
  SEATS.forEach(function (q, i) {
    var k = ease((u - 0.4 - i * 0.3) / 0.6), sx = 320 + q[0] * 1.2, sy = 520 + q[1] * 1.2, fx = 320 + (q[0] > 0 ? 260 : -260), fy = 520 + q[1] * 4;
    s += coM(lerp(fx, sx, k), lerp(fy - 200, sy, k), 1);
    var ko = ease((u - 0.6 - i * 0.3) / 0.8); s += op(1 - ko * 0.6, o2(lerp(sx + (q[0] > 0 ? 60 : -60), fx + (q[0] > 0 ? 40 : -40), ko), lerp(sy + 200 + q[1], 880, ko), 1));
  });
  s += o2(120, 960, 1, O2C, "أكسجين") + coM(520, 960, 1) + T("CO", 520, 1006, 22, INK, 800);
  s += nb("×٢٠٠ أقوى", 320, 170, (u - 1.8) / 0.4, 30);
  return s;
});
// 18: القلب بيشتغل أكتر
shot(18, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var rate = lerp(7, 12, ease(u / 2.2)), s = paper() + heartBig(320, 440, 1.25, t, rate);
  s += ecg(80, 860, 480, t, rate) + nb(ar(Math.round(lerp(72, 100, ease(u / 2.2)))) + " نبضة/دقيقة", 320, 150, (u - 0.3) / 0.4, 26);
  return s;
});
// 19: الـDNA بيبوظ… ٨٠–٩٠٪ من سرطان الرئة
shot(19, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var a = 1 - fadeIn(u, 3.4, 0.5);
  var s = paper();
  var cell = circle(0, 0, 250, "#f3d6cc", true, 3) + circle(0, 0, 150, "#e9d2ec", false, 2.6) + helix(0, 0, 0.62, t, ease((u - 1.4) / 0.6)) + op(fadeIn(u, 1.4), sparkle(0, 0, t, 1, 6, 40));
  s += op(a, G(320, 520, 1.0, cell) + label(400, 420, 520, 180, "DNA", BLUE, ease((u - 0.4) / 0.8)) + crossMark(320, 520, 0.8, (u - 1.6) / 0.4));
  var b = fadeIn(u, 3.4, 0.5), n = Math.round(lerp(1, 26, ease((u - 3.6) / 2.4))), cl = "";
  for (var i = 0; i < n; i++) { var aa = i * 2.4, r = 30 * Math.sqrt(i); cl += circle(Math.cos(aa) * r, Math.sin(aa) * r, 28 + Math.sin(t * 3 + i) * 2, "#d9928a", false, 2) + circle(Math.cos(aa) * r, Math.sin(aa) * r, 9, "#8e3b46", false, 0); }
  s += op(b, G(320, 520, 1.0, cl) + nb("٨٠–٩٠٪ من سرطان الرئة", 320, 900, (u - 4.6) / 0.4, 26));
  return s;
});
// 20: لما تبطل الأهداب بترجع تنمو والكحة تقل
shot(20, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = 1 - fadeIn(u, 2.2, 0.4), sn = ease((u - 0.6) / 0.6);
  var tray = E(0, 40, 200, 56, "#b9c2c6", 3) + E(0, 30, 160, 38, "#8f999e", 2) + G(-30 - sn * 30, 10 - sn * 10, 1, cig(0, 0, 180 + sn * 30, t, 0)) + G(30 + sn * 30, 10 - sn * 10, 1, R(0, -5, 34, 10, "#f6f3ec", 1.6, 1), -sn * 30);
  var s = paper() + op(a, G(320, 560, 1.4, tray) + tag("بطّلت!", 320, 300, (u - 0.8) / 0.4, OLIVE, 34));
  var b = fadeIn(u, 2.2, 0.4);
  s += op(b, paper() + G(320, 640, 1.0, wallSec(t, { ph: t * 9, grow: lerp(0.15, 1, ease((u - 2.4) / 2.4)) })) + calCard("شهور", 320, 190, (u - 2.6) / 0.4, "بعد"));
  return s;
});
// 21: بعد عشر سنين الخطر بيقل للنص
shot(21, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.8), h2 = lerp(520, 260, k), s = paper();
  s += line(80, 900, 580, 900, INK, 4);
  s += R(130, 900 - 520, 140, 520, ORANGE, 2.6, 6) + '<rect x="130" y="380" width="140" height="520" fill="url(#hatch)"/>' + T("بيدخن", 200, 960, 28, INK, 900);
  s += R(370, 900 - h2, 140, h2, OLIVE, 2.6, 6) + T("بطّل", 440, 960, 28, INK, 900);
  s += calCard(ar(counter(u, 0.2, 2.2, 0, 10)), 440, 200, (u - 0.1) / 0.4, "سنين") + op(fadeIn(u, 2.4), T("½", 440, 900 - h2 - 20, 56, OLIVE, 900));
  return s;
});
// 22: إعلان ١٩٤٦: «الدكاترة بيدخنوا النوع ده أكتر»
shot(22, camMove([320, 540, 0.95], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + oldAd(t, (u - 0.2) / 0.5, u);
  s += pbub(500, 210, (u - 1.0) / 0.4, G(0, 0, 1, circle(0, 0, 66, "none", false, 5) + T("١٩٤٦", 0, 14, 40, ORANGE, 900), -14));
  s += qMark(120, 950, (u - 5.4) / 0.4, t);
  return s;
});
