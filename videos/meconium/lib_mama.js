// الست رقم ٢ ببطن حامل (o.preg)
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.belly) {   // حامل: رجلين مليانين تحت التونيك
    up = 200;
    if (o.walk != null) {   // مشي: رجل قدام ورجل ورا، والركبة بتتني والرجل بتترفع وهي رايحة لقدام
      [[24, o.walk + Math.PI, TROUSD], [-4, o.walk, TROUS]].forEach(function (q) {
        var fw = Math.sin(q[1]), lf = Math.max(0, Math.cos(q[1])), fx = q[0] + fw * 50, fy = -14 - lf * 16, kx = q[0] + fw * 24 + 6 + lf * 16, ky = -128 - lf * 6;
        g += '<g transform="translate(' + f(fx) + ' ' + f(fy) + ') rotate(' + f(lf * 14 - Math.max(0, fw) * 8) + ')">' + shape("M-18 -10 L10 -12 C20 -6 34 -4 36 6 Q36 12 28 12 L-16 12 Q-22 2 -18 -10 Z", "#5b4636", false, 2.4) + '</g>';
        g += shape("M" + f(q[0] - 30) + " -290 L" + f(q[0] + 26) + " -290 Q" + f(kx + 24) + " " + f(ky - 50) + " " + f(kx + 19) + " " + f(ky) + " L" + f(fx + 15) + " " + f(fy - 6) + " L" + f(fx - 19) + " " + f(fy - 6) + " L" + f(kx - 20) + " " + f(ky) + " Q" + f(q[0] - 32) + " " + f(ky - 70) + " " + f(q[0] - 30) + " -290 Z", q[2], true, 2.4);
      });
    } else {
    g += shape("M0 -300 L52 -300 C56 -210 50 -110 46 -12 L8 -12 C10 -110 0 -200 0 -300 Z", TROUSD, true, 2.4) + E(32, -8, 24, 9, SKINB, 2);
    g += shape("M-48 -300 L26 -300 C26 -210 18 -110 14 -12 L-26 -12 C-30 -110 -50 -200 -48 -300 Z", TROUS, true, 2.4) + E(0, -8, 24, 9, SKINB, 2) + '<path d="M2 -284 C4 -200 0 -100 -4 -30" fill="none" stroke="' + INK + '" stroke-width="1.4" opacity=".4"/>';
    }
  } else if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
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
  if (!o.belly) body += leg([[-4, -296], [-10, -220], [40, -180]], BLOUSED, 22) + circle(46, -178, 10, SKINB, false, 1.8);
  // البلوزة
  if (!o.belly) body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + (o.preg ? shape("M30 -272 C" + f(110 + 14 * o.preg) + " -262 " + f(126 + 16 * o.preg) + " -160 40 -142 Z", BLOUSE, true, 2.4) + '<path d="M36 -258 C96 -248 108 -190 64 -160" stroke="' + BLOUSED + '" stroke-width="2" fill="none" opacity=".7"/>' : "") + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  if (o.belly) {   // الجسم والبطن خط واحد: ضهر مقوّس، ورك، بطن، صدر
    body += shape("M-12 -314 C-30 -310 -40 -298 -42 -276 C-44 -248 -30 -228 -30 -204 C-30 -180 -54 -168 -56 -132 C-57 -112 -54 -96 -52 -80 Q4 -66 62 -80 C62 -96 66 -108 80 -115 C112 -128 132 -150 131 -182 C130 -216 100 -240 58 -246 C62 -268 50 -294 24 -306 L16 -314 Z", BLOUSE, true, 2.4);
    body += [["M56 -246 C46 -240 34 -240 26 -246", 2.4], ["M80 -115 C62 -108 40 -108 22 -116", 2.4], ["M-30 -204 C-22 -196 -12 -194 -4 -196", 2], ["M-36 -84 C-38 -104 -34 -124 -26 -138", 2], ["M36 -80 C36 -92 40 -100 46 -106", 2]].map(function (q) { return '<path d="' + q[0] + '" fill="none" stroke="' + BLOUSED + '" stroke-width="' + q[1] + '" stroke-linecap="round"/>'; }).join("");
  }
  if (!o.belly) body += '<path d="M-6 -304 L4 -280 L14 -304" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الرقبة والراس
  body += (o.belly ? shape("M-15 -352 C-13 -334 -14 -322 -18 -313 Q2 -296 22 -309 C16 -322 16 -334 17 -348 Z", SKINB, false, 2.2) : R(-7, -340, 16, 30, SKINB, 2)) + circle(6, -378, 36, SKINB, false, 2.4) + '<path d="M40 -382 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق: فرق على الجنب وخصلة نازلة قدام الودن
  body += '<path d="M-32 -372 C-40 -420 20 -432 44 -394 C30 -404 12 -406 0 -398 C-8 -380 -10 -360 -12 -300 L-24 -300 C-28 -330 -30 -352 -32 -372 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += '<path d="M-4 -396 C-10 -370 -12 -340 -14 -306" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  body += circle(-4, -352, 3.5, "#f4efe0", false, 1.2);   // حلق لولي صغير
  body += circle(24, -384, 4, INK, false, 0) + (o.smile ? '<path d="M19 -389 q6 -5 13 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M15 -399 q9 -7 18 -1" stroke="' + HAIRS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(25.5, -385.5, 1.3, "#fff", false, 0) : o.belly ? '<path d="M19 -389 q6 -4 12 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 -394 Q22 -396 31 -403" stroke="' + HAIRS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(25.5, -385.5, 1.3, "#fff", false, 0) : line(24, -388, 34, -392, INK, 2) + line(14, -398, 32, -400, HAIRS, 2.6));
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<circle cx="14" cy="-366" r="7" fill="#f0a58e" opacity=".6"/>';
  else if (o.belly) body += '<path d="M25 -355 q5 -5 10 -2" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="14" cy="-366" r="6" fill="#f0a58e" opacity=".5"/>';
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  // الدراع اللي قدام: من الكتف لـo.hand
  if (o.belly) {   // دراع نازل والكف ساند على البطن من فوق
    var ay = Math.sin(t * 2.2) * .8, ad = "M-10 -284 C-20 -258 -22 -232 -12 -212 C6 -210 30 -222 50 -236";
    body += stk(ad, INK, 30.8) + stk(ad, BLOUSE, 26) + '<path d="M-12 -212 q8 -2 12 -10" fill="none" stroke="' + BLOUSED + '" stroke-width="2" stroke-linecap="round"/>';
    body += '<g transform="translate(54 ' + f(-239 + ay) + ') rotate(4)">' + shape("M-6 -10 C6 -14 20 -12 32 -3 C38 2 36 8 29 7 C22 9 6 13 -4 11 Z", SKINB, false, 2.2) + '<path d="M18 -2 L31 3 M14 3 L25 7" stroke="' + INK + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>' + shape("M-11 -13 L-3 -13 L1 13 L-8 14 Z", BLOUSED, false, 2.2) + '</g>';
    g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
  }
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
