// أدوات متاخدة من فيديو جلد الوزة، وmama من فيديو التشنج (فيها worry) ومعاها preg
function mamaV(x, t, o) {
  o = o || {}; var h1 = HAIRS, h2 = HAIRS2, b1 = BLOUSE, b2 = BLOUSED;
  if (o.old) { HAIRS = "#a39b92"; HAIRS2 = "#837b72"; BLOUSE = "#8f8fb8"; BLOUSED = "#6f6f98"; }
  if (o.coat) { BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; }
  var s = stand(x, t, o);
  HAIRS = h1; HAIRS2 = h2; BLOUSE = b1; BLOUSED = b2;
  return s;
}
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
function balance(x, y, tilt, t, L, Rr) {
  var a = tilt * 0.35 + Math.sin(t * 2) * 0.02, dx = Math.cos(a) * 170, dy = Math.sin(a) * 170, d = "";
  d += shape("M-60 230 L60 230 L16 200 L16 0 L-16 0 L-16 200 Z", "#b98a54", true, 2.4) + circle(0, 0, 14, GOLD, false, 2.4);
  d += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, GOLD, 5);
  [[-dx, -dy, L], [dx, dy, Rr]].forEach(function (p) { d += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + '<path d="M' + f(p[0] - 80) + ' ' + f(p[1] + 110) + ' Q' + f(p[0]) + ' ' + f(p[1] + 150) + ' ' + f(p[0] + 80) + ' ' + f(p[1] + 110) + ' Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.4"/>' + G(p[0], p[1] + 108, 1, p[2]); });
  return G(x, y, 1, d);
}
function womanI(s, col) { return G(0, 0, s, shape("M-34 0 L-14 -80 L14 -80 L34 0 Z", col, true, 2.4) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-24 -104 C-26 -140 26 -140 24 -104 L28 -70 L18 -80 L14 -110 C0 -120 -14 -112 -18 -96 L-22 -70 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function bottle(x, y, s, col, txt, rot) { var d = R(-34, -90, 68, 150, "#fbfaf2", 2.6, 12) + R(-18, -118, 36, 30, col, 2.4, 4) + R(-34, -50, 68, 64, col, 2, 4) + T(txt, 0, -10, 13, "#fff", 900); return G(x, y, s, d, rot); }
function thermoM(x, y, k, lvl, col) { k = pop(k); if (k <= 0) return ""; var h = 200 * lvl, d = R(-16, -230, 32, 240, "#fff", 2.4, 16) + circle(0, 20, 28, col, false, 2.4) + R(-8, 10 - h, 16, h + 10, col, 0, 6); for (var i = 0; i < 5; i++) d += line(16, -190 + i * 45, 28, -190 + i * 45, INK, 2); return G(x, y, k, d); }
function handTap(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function hexM(x, y, r, col, rot) { var P = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + (rot || 0); P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return shape(poly(P) + " Z", col, false, 2.2); }
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    g += shape("M-30 -284 L-38 -12 L-6 -12 L0 -200 Z", TROUSD, true, 2.4) + E(-20, -8, 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L36 -12 L0 -12 Z", TROUS, true, 2.4) + E(22, -8, 24, 9, SKINB, 2) + line(16, -270, 18, -30, INK, 1.4, ' opacity=".4"');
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
  else if (o.worry) body += '<path d="M22 -355 q7 -6 14 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + line(16, -404, 32, -396, HAIRS, 3) + op(0.5 + 0.5 * Math.sin(t * 3), dropS(-20, -390, 0.28, "#bfe0ef"));
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  if (o.preg) body += E(26, -196, 50, 56, BLOUSE, 2.4) + '<path d="M66 -170 q-6 18 -22 26" stroke="'+INK+'" stroke-width="1.6" fill="none"/>';
  // الدراع اللي قدام: من الكتف لـo.hand
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
