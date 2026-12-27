// 0: طين على إيدك، تمسحه بورق ناشف؟
shot(0, camPush(270, 510, 1, 1.1), function (u, d, t) {
  var m = t - .3, w = W(0, 10, t), k = ease(w / .9), z = Math.max(0, w), sx = 95 * Math.sin(z * 9) * on(w, .3), q = W(0, 14, t);
  var mud = m <= 0 ? '' : G(-4, 6, 1, blob(0, 0, .56 * pop(m) * (1 - .25 * k), 0, 1, MUD).replace(/<path d="M-78[^>]*>/, '') + (k > 0 ? Po('M-66 -10Q-10 -36 64 -16Q70 16 54 34Q-10 52 -62 32Q-76 12 -66 -10Z', '#a5835a', '#86623a', 3, ' opacity="' + f(k * .9) + '"') + Po('M-60 2Q0 -14 62 0M-58 20Q0 6 58 18M-40 -60Q-36 -100 -44 -140M10 -64Q14 -110 16 -150', '', MUD, 7, ' opacity="' + f(k * .8) + '"') : '') + [[-70, -96], [22, -140], [66, -70], [-30, 88]].map(function (p) { return Eo(p[0], p[1], 9 * pop(m - .1), 8 * pop(m - .1), MUD); }).join(''));
  var s = bgc('#efe3c6') + Eo(250, 480, 330, 330, 'url(#sun)', .6) + palm(230, 560 + 4 * Math.sin(t * 2), 1.55, -6, { over: mud });
  if (m > 0 && m < .45) s += [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i * .9; return Eo(230 + Math.cos(a) * 420 * m, 550 + Math.sin(a) * 420 * m, 9, 9, MUD, 1 - m * 2); }).join('');
  s += label(150, 610, 100, 830, 'mud', '#7a5426', (W(0, 3, t) + .1) / .4);
  if (w > -.3) s += G(lerp(420, 0, on(w + .3, .35)), 0, 1, wiper(250 + sx, 560 + 14 * Math.cos(z * 9), 1.25, -52, t, k * .8) );
  return s + (w > 0 ? label(270 + sx, 500, 390, 250, 'dry paper', BL, (W(0, 13, t) + .1) / .3) : '') + qm(455, 160, 1.3, t, q, 1);
});
// 1: طب ليه بنعمل كده بعد الحمام؟
shot(1, camPush(270, 520, 1.05, 1.13), function (u, d, t) {
  var len = lerp(70, 205, ease(u / 2)), s = wallT() + toiletS(176, 880, 1.16), yy = -176 + 3 * Math.sin(t * 3);
  s += roll(120, 270, .95, t, len, 160);
  s += guy(400, 600, 1.12, t, { lx: -3, ly: 2, tilt: -4, l: [[-68, -186], [-112, -120], [-78, yy]], r: [[68, -186], [98, -110], [74, -30]], held: G(-78, yy - 6, .5, Po('M-60 -30Q-30 -60 0 -44Q40 -64 60 -26Q70 20 30 40Q-20 50 -56 26Z', '#fdfbf3', INK, 4) + Po('M-30 -26Q-10 0 -20 26M20 -34Q14 0 30 20', '', '#b9b3a2', 4), 8 * Math.sin(t * 4)) });
  return s + qm(270, 170, 1.25, t, W(1, 1, t), 1) + qm(480, 160, .8, t, W(1, 5, t), 3);
});
// 2: الورق بيشيل اللي باين ويسيب طبقة رفيعة
function germs(t, n, k, lift) { var s = ''; for (var i = 0; i < n; i++) { var x = 14 + i * 520 / n + 6 * Math.sin(t * 2 + i), g = 0; GX.forEach(function (q) { if (Math.abs(q - x) < 26) g = 1; }); s += bact(x, (g ? gy(x) - 6 : SY - 16) - (lift || 0), .5 * k, i % 3, t, i, { face: 1, r: 14 * Math.sin(t * 2 + i) }); } return s; }
function thinTh() { return 9; } function full() { return 1; }
shot(2, function (u, d) { var k = ease((u - 2) / .9); return [270, lerp(520, 590, k), lerp(1, 1.22, k)]; }, function (u, d, t) {
  var p = ease((u - .5) / 1.35), px = lerp(-190, 760, p), th = W(2, 10, t), s = bgc('#efe3c6') + skinS(0), b = clamp((px + 120) / 780) * 780 - 120;
  s += layer(thinTh, full, -120, b) + layer(function (x) { return 58; }, full, b, 660);
  s += clipR('gm', -120, 0, b + 120, 1100, germs(t, 12, 1));
  s += pad(px, SY - 8, t, { dirty: p, r: 2 * Math.sin(t * 8) });
  s += label(440, SY - 40, 420, 400, 'mess', '#7a5426', u < .95 ? (u - .05) / .3 : 0);
  if (th > 0) s += Po('M80 530Q80 505 100 505H240Q270 505 270 478Q270 505 300 505H440Q460 505 460 530', '', RD, 6, ' opacity="' + f(on(th, .2)) + '"') + tag(270, 430, 'THIN SMEAR', RD, th, 38);
  return s + label(100, 720, 110, 800, 'skin', BL, (u - .2) / .4);
});
// 3: كل ما تدعك أكتر الجلد يتهيّج
shot(3, camPush(270, 560, 1.02, 1.16), function (u, d, t) {
  var a = Math.max(0, W(3, 2, t)), ir = W(3, 8, t), v = a * (7 + 2.2 * a), red = .5 * ease(a / 1.8), s = bgc('#efe3c6') + skinS(red) + layer(thinTh, full) + germs(t, 12, 1);
  var x = 270 + 175 * Math.sin(v), dirx = Math.cos(v) > 0 ? -1 : 1; s += pad(x, SY - 8, t, { dirty: 1, r: -4 * dirx });
  if (a > 0) for (var i = 0; i < 3; i++) s += Po('M' + f(x + dirx * (130 + i * 6)) + ' ' + (SY - 20 - i * 20) + 'h' + dirx * 44, '', INK, 4, ' opacity=".6"');
  if (ir > 0) { s += Po('M96 650l12 22l-14 14l10 22M256 640l-10 24l14 14l-8 20M404 642l12 20l-14 18l10 20', '', '#8c1f10', 6, ' opacity="' + f(on(ir, .3)) + '"'); [[110, 700], [250, 690], [410, 696]].forEach(function (q, j) { s += Eo(q[0], q[1], 40 + 12 * Math.sin(t * 9 + j), 40 + 12 * Math.sin(t * 9 + j), 'url(#glowO)', .8, ' stroke="none"'); }); s += tag(270, 850, 'IRRITATED SKIN', RD, ir, 36); }
  return s;
});
// 4: المياه بتفك وبتشيل
shot(4, camPush(270, 540, 1.1, 1), function (u, d, t) {
  var lo = u - .1, fr = lerp(-120, 700, ease(lo / 1.5)), cl = W(4, 7, t), s = bgc('#dfe8e2') + skinS(.3 * (1 - ease(u / 1.8))), i;
  s += layer(thinTh, full, fr, 660) + clipR('g4', fr, 0, 800, 1100, germs(t, 12, 1));
  var h = 66 * (1 - .55 * on(cl, .4)), top = function (x) { return SY - h * clamp((fr + 40 - x) / 90) - 9 * Math.sin(x / 34 - t * 9) * clamp((fr - x) / 60); };
  if (fr > -110) s += Po(line_(top, -120, Math.min(660, fr + 40)) + line_(gy, -120, Math.min(660, fr + 40), 1) + 'Z', WT, INK, 3, ' fill-opacity=".72"');
  for (i = 0; i < 9; i++) { var q = (t * 1.5 + i * .23) % 1; if (-120 + 780 * q < fr) s += Po('M' + f(-120 + 780 * q) + ' ' + f(SY - 22 - 16 * (i % 2)) + 'q26 -8 58 0', '', '#fff', 4, ' opacity=".8"'); }
  for (i = 0; i < 16; i++) { var x0 = 10 + i * 34, dt = lo - .1 - 1.5 * (.12 + .7 * x0 / 540); if (dt < 0) continue; var X = x0 + 420 * dt * dt + 60 * dt, Y = gy(x0) - 14 - 40 * Math.min(1, dt * 3) + 8 * Math.sin(t * 8 + i); if (X < 700) s += i % 2 ? bact(X, Y, .52, i % 3, t, i, { face: 1, r: 260 * dt }) : Eo(X, Y, 13, 9, MUD); }
  s += spray(215, 385, 1.15, -62, t, 160, 34, 8) + sprayer(215, 385, 1.15, -62);
  s += label(300, SY - 30, 440, 470, 'water', BL, (W(4, 0, t) + .05) / .4);
  return s + star(150, 560, 1.1, cl) + star(400, 545, 1.4, cl - .1) + star(280, 520, .9, cl - .2) + tag(270, 850, 'CARRIED AWAY', BL, W(4, 5, t), 36);
});
// 5: الدراسة اليابانية: 90% أقل
shot(5, camPush(270, 510, 1, 1.05), function (u, d, t) {
  var k = ease((W(5, 5, t) + .2) / .5), s = bgc('#efe3c6'), i, w = W(5, 9, t), b = W(5, 15, t), n = W(5, 11, t);
  if (k < 1) { var c = Ro(-190 + 8, -300 + 8, 380, 600, INK, 14) + Ro(-190, -300, 380, 600, '#b98a5a', 14) + Ro(-166, -262, 332, 536, '#fdfbf3', 6) + Ro(-70, -322, 140, 50, '#9aa4a6', 10) + Ro(-75, -232, 150, 100, '#fff', 4) + Eo(0, -182, 30, 30, RD) + tx(0, -84, 34, 'SMALL STUDY', BL);
    for (i = 0; i < 32; i++) { var kk = pop(u * 1.6 - i * .025), X = -126 + (i % 8) * 36, Y = -20 + (i / 8 | 0) * 62; c += G(X, Y, kk, Eo(0, -12, 8, 8, '#d9a43a') + Po('M-11 18Q-11 -2 0 -2T11 18Z', '#d9a43a')); }
    s += G(270 - 640 * k, 520, 1, c + tx(0, 246, 30, '32 people', RD), -2 + 1.5 * Math.sin(t * 2)); }
  if (k > 0) { var dx = 640 * (1 - k), sw = function (cx, N, T0, col) { var g = ''; for (var j = 0; j < N; j++) { var kk = pop(w * 1.6 - j * .03 - T0); if (kk > 0) { var a = hash(j * 3 + 1), r = (j * .37 + .1) % 1, F = j % 6 < 4 ? FNG[j % 4] : null, z = F ? [lerp(F[0][0], F[2][0], r), lerp(F[0][1], F[2][1], r)] : [-52 + 104 * a, -36 + 170 * r]; if (N < 5) z = [[-20, 20], [24, -110], [30, 90]][j]; g += bact(z[0] + 4 * Math.sin(t * 3 + j), z[1] + 4 * Math.cos(t * 2.6 + j), .42 * kk, j % 3, t, j, { face: 1, r: 40 * (a - .5) }); } } return g; };
    s += G(dx, 0, 1, Po('M270 245V800', '', INK, 3, ' stroke-dasharray="10 10"') + palm(152, 480, .86, -3, { glove: 1, c: '#a9d0d2', flip: 1, over: sw(0, 30, 0) }) + palm(388, 480, .86, 3, { glove: 1, c: '#a9d0d2', over: b > -2 ? sw(1, 3, 0) : '' }) + tag(140, 750, 'PAPER ONLY', RD, k, 25) + tag(398, 750, 'WITH BIDET', BL, k - .1, 25));
    if (n > 0) s += G(270, 175, pop(n), tx(4, 4, 104, '−90%', INK) + tx(0, 0, 104, '−90%', RD)) + tag(270, 860, 'FEWER BACTERIA', GR, W(5, 13, t), 36); }
  return s;
});
// 6: المسلمين: مش حاجة جديدة
function minar(x, h, s) { return G(x, 800, s, Ro(-22, -h, 44, h, '#e2c08c', 2) + Ro(4, -h, 18, h, 'url(#hatchD)', 0, ' stroke="none"') + Ro(-32, -h - 12, 64, 16, '#c79a5e', 3) + Ro(-32, -h * .55, 64, 14, '#c79a5e', 3) + Ro(-15, -h - 74, 30, 62, '#e2c08c', 2) + Po('M-20 -' + (h + 74) + 'Q-22 -' + (h + 112) + ' 0 -' + (h + 136) + 'Q22 -' + (h + 112) + ' 20 -' + (h + 74) + 'Z', '#5f9a94') + Po('M0 -' + (h + 136) + 'v-18', '', INK, 4) + cres(0, -h - 168, .5) + Po('M0 -' + (h - 34) + 'v26M0 -' + f(h * .35) + 'v26', '', INK, 9)); }
function cres(x, y, s) { return G(x, y, s, Po('M10 -26A27 27 0 1 0 10 26A21 21 0 1 1 10 -26Z', '#f3cf7a', INK, 3.4), -90); }
function dome(x, w, y) { return Po('M' + (x - w) + ' ' + y + 'C' + (x - w * 1.25) + ' ' + (y - w * .8) + ' ' + (x - w * .3) + ' ' + (y - w * 1.1) + ' ' + x + ' ' + (y - w * 1.6) + 'C' + (x + w * .3) + ' ' + (y - w * 1.1) + ' ' + (x + w * 1.25) + ' ' + (y - w * .8) + ' ' + (x + w) + ' ' + y + 'Z', '#5f9a94', INK, 3.2) + Po('M' + x + ' ' + (y - w * 1.6) + 'C' + (x + w * .3) + ' ' + (y - w * 1.1) + ' ' + (x + w * 1.25) + ' ' + (y - w * .8) + ' ' + (x + w) + ' ' + y + 'H' + (x + w * .3) + 'Q' + (x + w * .7) + ' ' + (y - w * .8) + ' ' + x + ' ' + (y - w * 1.6) + 'Z', 'url(#hatchD)') + Po('M' + x + ' ' + (y - w * 1.6) + 'v-20', '', INK, 4) + cres(x, y - w * 1.6 - 36, .55); }
shot(6, function (u, d) { return [lerp(255, 290, u / d), 520, 1.05]; }, function (u, d, t) {
  var s = bgc('#f3c98e', 0) + Eo(400, 360, 330, 330, 'url(#sun)') + Eo(400, 360, 62, 62, '#f6e0a0') + Ro(-120, -120, 780, 1200, 'url(#grid)', 0, ' opacity=".5"'), i;
  s += Po('M-120 720Q0 660 120 700T400 680T660 700V900H-120Z', '#d3a46c', INK, 2.4);
  s += minar(52, 400, 1) + minar(488, 400, 1) + dome(270, 118, 560) + Ro(130, 556, 280, 250, '#e2c08c', 2) + dome(120, 44, 660) + dome(420, 44, 660) + Ro(66, 656, 408, 150, '#e8cc9c', 2);
  for (i = 0; i < 5; i++) s += Po('M' + (92 + i * 74) + ' 806V730Q' + (92 + i * 74) + ' 700 ' + (120 + i * 74) + ' 682Q' + (148 + i * 74) + ' 700 ' + (148 + i * 74) + ' 730V806Z', '#8a5f34', INK, 2.6);
  for (i = 0; i < 4; i++) s += Po('M' + (170 + i * 60) + ' 640V600q10 -22 20 0v40Z', '#8a5f34', INK, 2.2);
  s += Ro(-120, 804, 780, 400, '#e0c493') + Po('M-120 804H660', '', INK, 3.4);
  s += Eo(270, 906, 150, 34, '#c79a5e') + Eo(270, 898, 128, 24, WT) + Ro(258, 840, 24, 56, '#c79a5e', 3) + Eo(270, 840, 50, 11, '#c79a5e');
  [-1, 1].forEach(function (q) { [40, 74].forEach(function (w) { var e = 'M270 830Q' + (270 + q * w * .5) + ' ' + (800 - w * .3) + ' ' + (270 + q * w) + ' 892'; s += Po(e, '', '#4a86ad', 7) + Po(e, '', '#eaf6fa', 3, ' stroke-dasharray="14 14" stroke-dashoffset="' + f(-t * 110) + '"'); }); });
  for (i = 0; i < 7; i++) { var x = -40 + (i * 90 + t * 70) % 640, y = 170 + 90 * hash(i) + 12 * Math.sin(t * 2 + i), w = 10 * Math.sin(t * 11 + i); s += Po('M' + f(x - 22) + ' ' + f(y - w) + 'Q' + f(x - 8) + ' ' + f(y - 8) + ' ' + f(x) + ' ' + f(y) + 'Q' + f(x + 8) + ' ' + f(y - 8) + ' ' + f(x + 22) + ' ' + f(y - w), '', INK, 4.5); }
  return s;
});
// 7: الاستنجاء، أكتر من 1400 سنة
shot(7, camPush(270, 520, 1, 1.09), function (u, d, t) {
  var a = W(7, 2, t), r = lerp(0, 38, ease((a + .3) / .6)), y = 420 + 4 * Math.sin(t * 2), n = W(7, 9, t), s = arcade(t), T_ = tipOf(172, y, 1.0, r);
  s += Ro(-120, 850, 780, 300, '#c79a5e') + Ro(-120, 850, 780, 300, 'url(#hatchD)') + Po('M-120 850H660', '', INK, 3.4);
  s += Po('M226 700Q232 822 310 832H430Q508 822 514 700Z', BRS, INK, 3.4) + Po('M456 700Q446 810 380 832H430Q508 822 514 700Z', 'url(#hatchD)');
  s += Eo(370, 700, 144, 27, '#b98432') + Eo(370, 704, 126, 19, WT);
  if (a > .15) { s += pour(T_[0], T_[1], 700, t, 18); for (var i = 0; i < 3; i++) { var p = (t * .9 + i / 3) % 1; s += Eo(T_[0] + 28, 704, 92 * p, 14 * p, 'none', 1 - p, ' stroke="#fff" stroke-width="4"'); } }
  s += jug(172, y, 1.0, r) + tag(270, 170, 'ISTINJA', RD, W(7, 8, t), 54);
  if (n > 0) { var v = Math.round(1400 * ease(n / 1.5)); s += G(270, 878, pop(n), Ro(-186 + 5, -40 + 5, 372, 80, INK, 12) + Ro(-186, -40, 372, 80, CR, 12) + tx(0, 17, 46, (v > 999 ? '1,' + ('00' + v % 1000).slice(-3) : v) + (v >= 1400 ? '+' : '') + ' YEARS', BL)); }
  return s;
});
// 8: كتاب رحلات عربي من القرن التاسع: الصين بتستخدم ورق
shot(8, function (u, d) { return [270, lerp(480, 520, ease(u / 3)), lerp(1.08, 1.0, ease(u / 3))]; }, function (u, d, t) {
  var o = ease((u + .1) / .7), s = bgc('#d9bd8c') + Eo(270, 420, 380, 330, 'url(#sun)', .8), i, c = W(8, 10, t), pp = W(8, 12, t), wa = W(8, 15, t);
  function page(d_) { return Po('M0 -190Q' + (d_ * 120) + ' -226 ' + (d_ * 244) + ' -190V170Q' + (d_ * 120) + ' 134 0 170Z', '#f6e8c6', INK, 3) ; }
  var b = Ro(-256, -198, 512, 392, '#8a4a30', 10) + page(1) + '<g transform="scale(' + f(lerp(-1, 1, o)) + ' 1)">' + page(-1) + (o > .6 ? tx(-122, -146, 25, 'أخبار الصين', RD, null, ' direction="rtl"') + tx(-122, -112, 25, 'والهند', RD, null, ' direction="rtl"') : '') + '</g>';
  if (o > .6) for (i = 0; i < 7; i++) { var L_ = 190 * clamp((u - .6) * 2.4 - i * .28); if (L_ > 6) b += Po('M-26 ' + (-74 + i * 32) + 'q-12 -12 -24 0t-24 0t-24 -3t-24 3t-24 0t-24 -2t-24 2t-24 0', '', '#5d4630', 5, ' stroke-dasharray="' + f(L_ * 1.25) + ' 400"') + (i % 2 ? Eo(-70 - i * 9, -88 + i * 32, 3, 3, '#5d4630') : ''); }
  // الخريطة: من بلاد العرب للصين
  var rt_ = [[40, 40], [70, 92], [120, 84], [150, 110], [190, 70], [204, 22]];
  b += Po('M14 -178Q60 -196 110 -194Q180 -196 232 -178V-60Q220 -20 200 -26Q186 0 170 -10Q160 40 146 20Q136 -10 126 0Q112 60 98 20Q88 -20 70 -10Q66 20 44 30Q20 10 14 -20Z', '#d8b983', INK, 2.4) + Po('M20 156Q60 140 110 142Q180 142 232 158V-60Q220 -20 200 -26Q186 0 170 -10Q160 40 146 20Q136 -10 126 0Q112 60 98 20Q88 -20 70 -10Q66 20 44 30Q28 50 20 90Z', '#a9cfd4', 'none', 0, ' stroke="none"');
  var D_ = 'M' + rt_.map(function (q) { return q[0] + ' ' + q[1]; }).join('L'); b += Po(D_, '', RD, 4, ' stroke-dasharray="3 10"');
  var pr = clamp((u - .9) / 1.6) * 5, j = Math.min(4, pr | 0), z = pr - j, X = lerp(rt_[j][0], rt_[j + 1][0], z), Y = lerp(rt_[j][1], rt_[j + 1][1], z);
  b += G(X, Y - 8 + 3 * Math.sin(t * 5), .62, Po('M-34 4H38L24 26H-22Z', '#8a5f34', INK, 3.4) + Po('M4 4V-54', '', INK, 5) + Po('M4 -54Q46 -30 34 -4H4Z', CR, INK, 3.4), 5 * Math.sin(t * 4));
  b += tx(64, -60, 21, 'Arabia', '#5d4630') + (c > 0 ? Eo(190, -70, 34 + 5 * Math.sin(t * 7), 34 + 5 * Math.sin(t * 7), 'none', 1, ' stroke="#c4532c" stroke-width="5"') : '') + tx(190, -62, 23, 'China', c > 0 ? RD : '#5d4630');
  var by = lerp(540, 425, ease((pp + .5) / .5)); s += G(270, by, 1, b);
  s += tag(270, by - 262, '9TH CENTURY', BL, W(8, 1, t), 36);
  if (pp > -.1) s += G(150, 775, pop(pp + .1), Ro(-110 + 5, -112 + 5, 220, 224, INK, 16) + Ro(-110, -112, 220, 224, CR, 16)) + (pp > 0 ? roll(150, 730, .8, t, 80, 40) + check(226, 850, .95, pp - .15) + tag(150, 915, 'PAPER', BL, pp, 28) : '');
  if (wa > -.35) s += G(394, 775, pop(wa + .35), Ro(-110 + 5, -112 + 5, 220, 224, INK, 16) + Ro(-110, -112, 220, 224, CR, 16) + drop(0, -4 + 4 * Math.sin(t * 4), 2.6, WT)) + cross(394, 775, 1.7, wa + .2) + tag(394, 915, 'WATER', RD, wa + .25, 28);
  return s;
});
// 9: زمان إبريق، دلوقتي شطاف
shot(9, camPush(270, 520, 1, 1.07), function (u, d, t) {
  var k = ease((W(9, 7, t) + .1) / .45), X = lerp(-120, 660, k), s = arcade(t, 1) + Ro(-120, 800, 780, 300, '#c79a5e') + Ro(-120, 800, 780, 300, 'url(#hatchD)') + Po('M-120 800H660', '', INK, 3.4);
  s += Ro(130, 730, 280, 74, '#e2c08c', 4) + jug(265, 566, 1.35, 5 * Math.sin(t * 3)) + tag(270, 880, 'BACK THEN', RD, u, 38) + label(330, 530, 420, 330, 'water jug', '#7a5426', (W(9, 5, t) + .15) / .3);
  if (k > 0) { var sp1 = W(9, 10, t), on1 = sp1 > .1, HX = lerp(385, 322, on(sp1, .4)), HY = lerp(440, 590, on(sp1, .4)), RR = lerp(0, -38, on(sp1, .4));
    var a = RR * Math.PI / 180, ex = HX + 1.05 * (111 * Math.cos(a) - 168 * Math.sin(a)), ey = HY + 1.05 * (111 * Math.sin(a) + 168 * Math.cos(a)), hose = 'M' + f(ex) + ' ' + f(ey) + 'C' + f(ex + 20) + ' ' + f(ey + 150) + ' 500 860 508 720', m = wallT();
    m += toiletS(182, 880, 1.2) + Ro(490, 676, 38, 48, '#b9bcc0', 6) + Eo(509, 700, 11, 11, '#8d959a') + Ro(462, 420, 26, 50, '#b9bcc0', 5);
    m += Po(hose, '', INK, 17) + Po(hose, '', '#c3c8c8', 11) + Po(hose, '', '#7d8588', 11, ' stroke-dasharray="2 7"');
    if (on1) m += '<clipPath id="sw9"><path d="M-120 -120H660V732H-120Z"/></clipPath><g clip-path="url(#sw9)">' + spray(HX, HY, 1.05, -38, t, 150, 34, 6) + '</g>' + [0, 1, 2, 3, 4, 5].map(function (i) { var p = (t * 2 + i / 6) % 1; return Eo(200 + (i - 2.5) * 20 * (.5 + p), 728 - 60 * p * (1 - p) * 2, 5, 6, WT, 1 - p); }).join('');
    m += sprayer(HX, HY, 1.05, RR) + tag(270, 200, 'TODAY', BL, W(9, 7, t), 46) + label(HX + 60, HY + 10, 410, 330, 'sprayer', BL, (sp1 - .1) / .4);
    s += clipR('w9', X === 660 ? -120 : -120, -120, X + 120, 1300, m) + (k < 1 ? Po('M' + f(X) + ' -120V1100', '', INK, 7) : ''); }
  return s;
});
// 10: ضغط هادي، من قدام لورا، ونشّف بالراحة
shot(10, camPush(270, 510, 1, 1.02), function (u, d, t) {
  var s = bgc('#e6dcc2'), a = u + .05, b = W(10, 3, t) + .1, c = W(10, 7, t) + .1, i;
  function card(y, k, col, no, name, inner, nx) { return k <= 0 ? '' : G(270, y, pop(k), Ro(-236 + 6, -132 + 6, 472, 264, INK, 18) + Ro(-236, -132, 472, 264, CR, 18) + '<clipPath id="cd' + no + '"><rect x="-235" y="-131" width="470" height="262" rx="17"/></clipPath><g clip-path="url(#cd' + no + ')">' + inner + '</g>' + Eo(-204, -100, 25, 25, col) + tx(-204, -89, 31, no, CR) + tx(nx || 24, -84, 32, name, col)); }
  s += card(226, a, BL, 1, 'GENTLE PRESSURE', spray(-10, 40, .8, 0, t * .55, 190, 20, 3) + sprayer(-10, 40, .62, 0) + G(150, 74, 1, Po('M-66 0A66 66 0 0 1 -33 -57', '', GR, 20) + Po('M-22 -62A66 66 0 0 1 22 -62', '', '#e0b040', 20) + Po('M33 -57A66 66 0 0 1 66 0', '', RD, 20) + G(0, 0, 1, Po('M0 7L-52 0L0 -7Z', INK) + Eo(0, 0, 10, 10, INK), 24 + 5 * Math.sin(t * 7)) + tx(0, 40, 24, 'LOW', GR)));
  var p = ease(((b * .85) % 1.25) / .9), Y = -20;
  s += card(510, b, RD, 2, 'FRONT TO BACK', Po('M-140 28Q-140 -42 -40 -46H96Q132 -46 132 28T96 102H-40Q-140 98 -140 28Z', '#fff', INK, 3.4) + Po('M-104 28Q-104 -14 -34 -16H66Q90 -14 90 28T66 72H-34Q-104 70 -104 28Z', WT, INK, 2.6) + Ro(140, -52, 56, 160, '#fbfaf4', 8) + Po('M-84 28H' + f(lerp(-80, 56, p)), '', INK, 20) + Po('M-84 28H' + f(lerp(-80, 56, p)), '', RD, 12) + G(lerp(-80, 56, p), 28, 1, Po('M-6 -26L30 0L-6 26Z', RD, INK, 3)) + tx(-186, 36, 22, 'FRONT', INK) + tx(168, 36, 20, 'BACK', INK));
  var h = Math.abs(Math.sin(c * 7)), sk = 'M-240 88Q-100 66 0 84T240 82V140H-240Z';
  s += card(794, c, GR, 3, 'PAT DRY', Po(sk, '#e6b391', INK, 3) + Po(sk, 'url(#hatchD)') + [60, 96, 176, 206].map(function (x, i) { return Eo(x, 74, 11, 7, WT, 1 - on(c - .3, .5)); }).join('') + pad(120, 78 - 40 * h, t, { s: .5 }) + (h < .3 && c > .2 ? Po('M50 52l-24 -14M190 52l24 -14', '', INK, 5) : ''), -70);
  return s;
});
// 11: وأخيرًا صابون
shot(11, camPush(270, 520, 1, 1.1), function (u, d, t) {
  var so = W(11, 4, t), fm = ease((u - .15) / .9), m = 26 * Math.sin(t * 8), s = wallT(), i;
  s += Ro(-120, 800, 780, 300, '#fbfaf4') + Ro(-120, 800, 780, 300, 'url(#hatchD)') + Po('M-120 800H660', '', INK, 3.4) + Po('M30 800Q60 940 270 946T510 800Z', '#d6dcd9', INK, 3);
  s += Po('M270 60V210Q270 236 270 250', '', INK, 58) + Po('M270 60V252', '', '#c3c8c8', 50) + Ro(236, 244, 68, 22, '#aab2b4', 5) + Po('M258 90V230', '', '#fff', 7, ' opacity=".8"');
  s += Po('M270 268V880', '', INK, 40) + Po('M270 268V880', '', WT, 34) + Po('M262 268V880M280 268V880', '', '#eaf6fa', 5, ' stroke-dasharray="40 34" stroke-dashoffset="' + f(-t * 320) + '"');
  s += palm(176, 640 + m * .4, 1.12, 38, { flip: 1 }) + palm(364, 640 - m * .4, 1.12, -38 + m * .12);
  for (i = 0; i < 26; i++) { var a = hash(i) * 6.28, r = 105 * Math.sqrt(hash(i + 30)), q = (17 + 20 * hash(i + 9)) * fm; if (q > 2) s += Eo(270 + Math.cos(a) * r * 1.25 + m * .4 * (i % 2 ? 1 : -1), 530 + Math.sin(a) * r * .85 + 3 * Math.sin(t * 5 + i), q, q, '#fdfeff', .95, ' stroke="#7fa3b8" stroke-width="2.4"') + Po('M' + f(270 + Math.cos(a) * r * 1.25 + m * .4 * (i % 2 ? 1 : -1) - q * .5) + ' ' + f(528 + Math.sin(a) * r * .85) + 'q2 ' + f(-q * .5) + ' ' + f(q * .5) + ' ' + f(-q * .5), '', '#a9cfe0', 3); }
  for (i = 0; i < 12; i++) { var p = (t * .45 + hash(i)) % 1, z = 9 + 14 * hash(i + 3); s += Eo(90 + 380 * hash(i + 17) + 18 * Math.sin(t * 2 + i), 520 - 380 * p, z, z, '#eaf6fa', fm * (p > .85 ? (1 - p) / .15 : .85), ' stroke="#4a86ad" stroke-width="2.6"'); }
  s += G(460, 720, 1.0, Ro(-44, -90, 88, 168, '#c98a6a', 16) + Ro(-34, -40, 68, 74, CR, 6) + tx(0, 6, 22, 'SOAP', RD) + Ro(-12, -122, 24, 34, '#e6e9e8', 3) + Po('M-46 -132H16V-118H-46Z', '#e6e9e8'));
  return s + tag(270, 890, 'ALWAYS SOAP', BL, so, 40) + star(100, 330, 1.3, so) + star(450, 420, 1.1, so - .1);
});
