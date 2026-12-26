// 0: waking up, yawn, green breath
shot(0, camPush(270, 510, 1, 1.13), function (u, d, t) {
  var b = bed(false, t), o = ease((u - .3) / .7);
  return R(-120, -120, 780, 1200, 'url(#room)') + R(-120, -120, 780, 1200, 'url(#grid)') + E(470, 150, 330, 330, 'url(#sun)') + b.back + face(270, 520, 1.02, t, { open: o, eyes: .35 + .5 * ease((u - 1.8) / .5) }) + b.front + clock(455, 790, .95, t, 7, u < 1.6)
    + [0, 1, 2, 3, 4].map(function (i) { var p = clamp((u - .6) / 1.6 - i * .13), q = p * (1 - i * .17), sd = Math.sin(t * 1.5 + i) * 8; return p <= 0 ? '' : gas(lerp(270, 80, q) + sd, lerp(625, 330, q * q) + 25 * Math.sin(q * 3.14), .25 + .75 * q, t + i, .95, 7); }).join('');
});
// 1: saliva = tiny shower
shot(1, camPush(270, 510, 1.02, 1.1), function (u, d, t) {
  var h = 46 * ease((u - .4) / 1);
  return mouth(t, 0) + colony(t, 16, 5, 0, 150 * Math.max(0, u - .8)) + water(t, h) + shower(270, t, ease((u - .2) / .4), 640 - h) + label(120, 625, 125, 500, 'saliva', '#46698a', (u - 1.2) / .7) + label(420, 720, 420, 800, 'tongue', '#c4532c', (u - .5) / .7);
});
// 2: the shower shuts off at night
shot(2, camPush(270, 510, 1.1, 1.02), function (u, d, t) {
  var k = ease((u - 1) / 1.2), n = ease(u / 1), h = 46 * (1 - k) + 2, p = (t * .9) % 1;
  return mouth(t, n, .75 * ease((u - 1.7) / 1)) + water(t, h > 4 ? h : 0) + shower(270, t, (1 - k) * .9, 640 - h) + valve(430, 262, 300 * k) + R(280, 254, 68, 16, 'url(#chv)', 4)
    + (k > .85 ? P('M270 ' + f(360 + 260 * p * p) + 'q-9 15 0 20q9 -5 0 -20Z', '#6fa3c4', INK, 2) : '') + G(92, 330, ease(u / .6), moon(0, 0, 1)) + label(330, 665, 390, 790, 'dry tongue', '#c4532c', (u - 1.7) / .5);
});
// 3: all-night party
shot(3, camPush(270, 500, 1, 1.12), function (u, d, t) {
  var s = mouth(t, 1, .5), c = ['#c4532c', '#46698a', '#e0b040', '#6b7d3c'];
  for (var i = 0; i < 8; i++) { var a = i / 8 * 3.14 + Math.sin(t * 1.3 + i) * .28; s += P('M270 318L' + f(270 + Math.cos(a) * 640 - 45) + ' ' + f(318 + Math.sin(a) * 640) + 'l90 40Z', c[i % 4], 0, 0, ' opacity=".24"'); }
  var g = E(0, 0, 58, 58, 'url(#ball)'); for (i = -4; i < 5; i++) for (var j = 0; j < 9; j++) { var la = i * .34, lo = (j / 9 * 3.14 + t * .9) % 3.14, x = -Math.cos(lo) * Math.cos(la) * 56, y = Math.sin(la) * 56; g += R(x - 5 * Math.sin(lo), y - 6, 10 * Math.sin(lo), 12, hash(i * 9 + j + Math.floor(t * 5)) > .6 ? '#fff' : c[(i + j + 8) % 4], 1, ' opacity=".55"'); }
  s += P('M270 170V262', '', INK, 3) + G(270, 316, 1, g) + colony(t, Math.round(lerp(22, 60, ease(u / d))), 2, 26);
  [[120, 0], [270, 1], [415, 2]].forEach(function (q, i) { s += bact(q[0], 556 - Math.abs(Math.sin(t * 6 + i * 1.3)) * 46, 1.75 * pop(u - .2 - i * .2), q[1], t, i, { face: 1, r: Math.sin(t * 6 + i) * 14 }); });
  return s;
});
// 4: eating crumbs and dead cells
shot(4, camPush(285, 540, 1.12, 1.24), function (u, d, t) {
  var s = mouth(t, 1, .5) + colony(t, 48, 2, 0), e = Math.abs(Math.sin(t * 8)), k = ease(u / d);
  function crumb(x, y, z) { return z <= .05 ? '' : G(x, y, z, P('M-34 8L-24 -22L4 -30L30 -14L36 12L12 26L-18 24Z', '#d99a45', INK, 2.6) + E(-8, -8, 6, 4, '#8f5a1e', .6) + E(12, 4, 7, 5, '#8f5a1e', .6) + E(-12, 10, 4, 3, '#fbd68f', .8), t * 12); }
  function cell(x, y, z) { return z <= .05 ? '' : G(x, y, z, E(0, 0, 36, 21, '#f3cdd6', .95, ' stroke="#2a2622" stroke-width="2.4"') + E(3, 0, 10, 8, '#a8627c'), Math.sin(t * 2) * 15); }
  s += crumb(lerp(110, 190, k), 520, 1.25 * (1 - .75 * k)) + cell(lerp(470, 392, k), 500, 1.3 * (1 - .75 * k)) + cell(300, 290 + 14 * Math.sin(t * 2), .8) + crumb(200, 380 + 12 * Math.cos(t * 2), .6);
  s += bact(290, 540, 3.1, 0, t, 1, { face: 1, eat: e }) + bact(108, 610, 1.7, 1, t, 4, { face: 1, eat: 1 - e }) + bact(462, 600, 1.7, 2, t, 7, { face: 1, eat: 1 - e });
  for (var i = 0; i < 9; i++) { var p = (t * 1.6 + hash(i)) % 1; s += E(290 + (hash(i + 3) - .5) * 190 * p, 560 - 60 * p + 90 * p * p, 4, 4, i % 2 ? '#e7b060' : '#f3cdd6', 1 - p); }
  return s + label(165, 520, 150, 440, 'crumbs', '#c4532c', (u - .5) / .5) + label(400, 495, 385, 350, 'dead cells', '#c4532c', (u - 1.3) / .5);
});
// 5: sulfur gas = rotten egg
shot(5, camPush(270, 510, 1, 1.09), function (u, d, t) {
  var s = mouth(t, 1, .5) + colony(t, 60, 2, 0), k = ease((u - 1.3) / .5);
  for (var i = 0; i < 26; i++) { var p = (t * .55 + hash(i)) % 1; s += E(20 + 500 * hash(i + 3) + Math.sin(t * 2 + i) * 9, 600 - 330 * p, 4 + 9 * hash(i + 6), 4 + 9 * hash(i + 6), '#a9b83e', .9 * (1 - p), ' stroke="#2a2622" stroke-width="1.6"'); }
  s += gas(140, 400, 1.15 * ease(u / 1.4), t, .8) + gas(410, 380, 1.15 * ease((u - .2) / 1.4), t + 4, .8);
  if (k > 0) { var op = ease((u - 1.8) / .5), zig = 'L-62 -8L-40 14L-16 -10L8 14L32 -10L56 12L88 0';
    s += gas(270, 385 - 20 * op, 1.25 * op, t + 2, 1) + G(270, 500, 1.15 * k, G(18 * op, -46 * op, 1, P('M-88 0C-84 -90 -40 -138 0 -138C40 -138 84 -90 88 0L56 12L32 -10L8 14L-16 -10L-40 14L-62 -8Z', 'url(#egg)', INK, 2.8) + E(-30, -78, 14, 30, '#fff', .6), 26 * op)
      + (op > 0 ? E(0, 4, 84 * op, 20 * op, '#5c6a22') + E(6, 0, 34 * op, 12 * op, '#a3a53a') : '') + P('M-88 0' + zig + 'C88 66 50 102 0 102C-50 102 -88 66 -88 0Z', 'url(#egg)', INK, 2.8) + E(-46, 40, 9, 22, '#fff', .45), Math.sin(t * 9) * 2 * (1 - op)); }
  return s + label(420, 380, 400, 270, 'sulfur gas', '#5d6e2c', (u - .5) / .5);
});
// 6: mouth open while sleeping
shot(6, camPush(270, 510, 1, 1.14), function (u, d, t) {
  var b = bed(true, t), o = ease((u - .3) / .7), s = R(-120, -120, 780, 1200, 'url(#roomN)');
  for (var i = 0; i < 30; i++) s += E(hash(i) * 540, hash(i + 5) * 300, 2, 2, '#fff', .3 + .5 * Math.abs(Math.sin(t + i)));
  s += moon(445, 250, .9) + b.back + face(270, 520, 1.02, t, { night: 1, open: o, eyes: 0 }) + b.front;
  for (i = 0; i < 7; i++) { var p = (t * .5 + i / 7) % 1, x = 270 + (i - 3) * 13; s += P('M' + x + ' ' + f(600 - 210 * p) + 'q14 -18 0 -36t0 -36', '', '#f8f2e4', 5, ' opacity="' + f(.9 * o * Math.sin(p * 3.14)) + '"'); }
  s += gas(lerp(270, 420, ease((u - 1.5) / 1.3)), lerp(610, 470, ease((u - 1.5) / 1.3)), .95 * ease((u - 1.5) / 1.2), t, .9) + gas(320, 590, .5 * ease((u - 1.5) / .8), t + 3, .9);
  ['z', 'z', 'Z'].forEach(function (z, i) { var p = (t * .4 + i / 3) % 1; s += '<text x="' + f(110 - 40 * p) + '" y="' + f(420 - 130 * p) + '" style="font:800 ' + f(34 + 30 * p) + 'px Noto Sans Arabic;fill:#f8f2e4" opacity="' + f(Math.sin(p * 3.14)) + '">' + z + '</text>'; });
  return s;
});
// 7: brush, floss, clean the tongue
shot(7, camPush(270, 520, 1, 1.05), function (u, d, t) {
  var a = ease((u - .9) / .3), fl = ease((u - 1.5) / .3), c = ease((u - 2.1) / .3), s = R(-120, -120, 780, 1200, 'url(#mD)'), i, clean = ease((u - 1) / 1);
  s += P('M-120 180H660V330Q270 390 -120 330Z', 'url(#gum)');
  for (i = 0; i < 7; i++) { var x = -6 + i * 80, y = 318 + 14 * Math.cos((i - 3) * .5); s += P('M' + x + ' ' + f(y) + 'q36 -30 72 0v88q-4 32 -36 32t-36 -32Z', 'url(#tooth)', '#a8987c', 2) + E(x + 36, y + 40, 30, 40, '#d6c24a', .5 * (1 - clean)) + E(x + 20, y + 34, 5, 24, '#fff', .8); if (clean > .8) { var q = Math.max(0, Math.sin(t * 4 + i * 2)); s += G(x + 48, y + 28, q * .7, P('M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z', '#ffe9a8', INK, 1.8)); } }
  // tongue
  var tg = 'M60 1080Q30 610 270 600Q510 610 480 1080Z'; s += P(tg, 'url(#tD)') + '<path d="' + tg + '" fill="url(#hatchD)"/>' + P('M270 640V1000', '', '#7a2436', 7, ' opacity=".6"');
  var sy = lerp(630, 860, c > 0 ? clamp((u - 2.1) / Math.max(.6, d - 2.5)) : 0);
  for (i = 0; i < 34; i++) { var bx = 130 + 280 * hash(i + 2), by = 640 + 230 * hash(i + 31); if (c > 0 && by < sy) by = sy - 4 + 8 * hash(i); s += bact(bx, by, .6, i % 3, t, i, { r: 60 * hash(i) }); }
  if (c > 0) s += G(270, sy + lerp(-160, 0, c), 1, P('M-120 -12Q0 34 120 -12L150 230M-120 -12L-150 230', '', INK, 14) + P('M-120 -12Q0 34 120 -12L150 230M-120 -12L-150 230', '', '#d5dadb', 9), 0, c);
  if (fl > 0) { var w = Math.sin(t * 12) * 9; s += P('M' + (110) + ' 545Q200 ' + f(400 + w) + ' 234 ' + f(330 + w) + 'Q268 ' + f(400 + w) + ' 360 545', '', '#46698a', 5, ' opacity="' + f(fl) + '"') + E(110, 548, 13, 13, '#46698a', fl, ' stroke="#2a2622" stroke-width="2.2"') + E(360, 548, 13, 13, '#46698a', fl, ' stroke="#2a2622" stroke-width="2.2"'); }
  if (a > 0) { var bx2 = 330 + 70 * Math.sin(t * 9) + 500 * (1 - a), br = ''; for (i = 0; i < 9; i++) br += R(-84 + i * 19, -40, 15, 44, i % 2 ? '#8fb6cf' : '#f8f2e4', 4, ' stroke="#2a2622" stroke-width="1.6"'); s += G(bx2, 440, 1, br + R(-94, 0, 188, 32, '#46698a', 15, ' stroke="#2a2622" stroke-width="2.6"') + R(80, 4, 330, 24, '#46698a', 12, ' stroke="#2a2622" stroke-width="2.6"') + R(-80, 5, 150, 6, '#fff', 3, ' opacity=".5"'), 5); for (i = 0; i < 12; i++) s += E(bx2 - 90 + 180 * hash(i), 390 + 26 * Math.sin(t * 6 + i), 7 + 7 * hash(i + 4), 7 + 7 * hash(i + 4), '#fff', .9 * a, ' stroke="#2a2622" stroke-width="1.3"'); }
  return s;
});
// 8: water turns the shower back on
shot(8, camPush(270, 510, 1.1, 1), function (u, d, t) {
  var k = ease((u - 1.5) / .8), n = 1 - ease(u / 1.3), h = 52 * ease((u - .9) / 1.4), s = mouth(t, n, .7 * (1 - ease((u - .9) / .8)));
  s += colony(t, 30, 2, 0, 230 * Math.max(0, u - 1.2)) + water(t, h) + gas(270, 440, 1.5, t, .8 * (1 - ease((u - .8) / 1)));
  s += valve(430, 262, -300 * k) + R(280, 254, 68, 16, 'url(#chv)', 4) + shower(270, t, k, 640 - h);
  // glass pouring from the left
  var g = ease((u - .3) / .5) * (1 - ease((u - 2.7) / .5));
  if (g > 0) { s += (u > .8 ? P('M118 ' + 446 + 'Q168 470 164 ' + f(640 - h) + 'h-36Q136 480 100 462Z', 'url(#wat)', INK, 2.4, ' opacity="' + f(g) + '"') : '') + G(lerp(-140, 50, g), 420, 1, P('M-46 -76L-36 76H36L46 -76Z', '#d8f4ff', INK, 4, ' fill-opacity=".35"') + P('M-43 -20L46 -70L36 76H-36Z', 'url(#wat)') + R(-30, -40, 9, 90, '#fff', 4, ' opacity=".6"'), lerp(0, 68, g)); }
  s += E(500, 230, 260, 260, 'url(#sun)', .75 * (1 - n));
  if (k > .6) for (var i = 0; i < 7; i++) s += G(60 + i * 72, 470 + 60 * Math.sin(i * 2), .9 * Math.max(0, Math.sin(t * 3 + i * 1.7)), P('M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z', '#ffe9a8', INK, 1.8));
  return s;
});
