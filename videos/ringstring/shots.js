function ink(fl, ex, w) { return /^#/.test(fl) && fl !== '#fff' && !/stroke|opacity|filter/.test(ex || '') ? ' stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round"' : ''; }
// ── أدوات ──
function W(i, k, t) { return t - LN[i].w[k]; }                       // ثواني من نطق الكلمة k
function on(x, d) { return ease(x / (d || .35)); }
function tx(x, y, s, str, col, o, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + s + 'px Noto Sans Arabic;fill:' + (col || INK) + '"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + (ex || '') + '>' + str + '</text>'; }
function tag(x, y, str, col, k, s) { if (k <= 0) return ''; s = s || 30; var w = str.length * s * .64 + 34, h = s * 1.65; return G(x, y, pop(k), R(-w / 2 + 5, -h / 2 + 5, w, h, INK, 10) + R(-w / 2, -h / 2, w, h, col, 10) + tx(0, s * .36, s, str, '#f8f2e4')); }
function bgc(c, g) { return R(-120, -120, 780, 1200, c) + (g === 0 ? '' : R(-120, -120, 780, 1200, 'url(#grid)')); }
function cross(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-34 -34L34 34M34 -34L-34 34', '', INK, 24) + P('M-34 -34L34 34M34 -34L-34 34', '', '#c4532c', 16)); }
function drop(x, y, s, c) { return G(x, y, s, P('M0 -30C16 -6 22 4 22 14A22 22 0 1 1 -22 14C-22 4 -16 -6 0 -30Z', c || '#8fb9d3') + E(-8, 14, 4, 8, '#fff', .8)); }
function vapor(x, y, t, k, n) { var s = ''; for (var i = 0; i < (n || 5); i++) { var p = (t * .55 + i * .37) % 1; s += P('M' + f(x + (i - (n || 5) / 2 + .5) * 38) + ' ' + f(y - 130 * p) + 'q13 -14 0 -30t0 -30', '', '#7fa3b8', 5, ' opacity="' + f(k * Math.sin(p * 3.14)) + '"'); } return s; }
// ── الصباع والخاتم والخيط ── الصباع محوره x=0، الضفر فوق (y=230)، العقلة y=462، الخاتم y=610
var SK = '#e6b391', SK2 = '#d99f7e', GOLD = '#e0b040', STR = '#3f6fa8', GRN = '#7f9a4a', RED = '#c4532c', KN = 462, RY = 610, GLV = '#9fc3cf';
DEFS = DEFS.replace('</defs>', rg('redK', [[0, '#c93f2c', .75], [.6, '#c93f2c', .35], [1, '#c93f2c', 0]]) + rg('bluK', [[0, '#5f78b0', .9], [.7, '#5f78b0', .6], [1, '#5f78b0', 0]]) + '</defs>');
// نص عرض الصباع عند y. o: sw ورم 0..1, yW أعلى اللف, yR مكان الخاتم
function hw(y, o) {
  var b = y < 300 ? 50 * Math.sqrt(Math.max(0, 1 - Math.pow((300 - y) / 70, 2))) : 50 + 7 * (y - 300) / 310, q = (y - KN) / (y > KN ? 74 : 88), c = o.yW == null ? 0 : ease((y - o.yW + 8) / 34) * ease((o.yR + 64 - y) / 48);
  var bump = (8 + 34 * (o.sw || 0)) * Math.exp(-q * q); return b + bump * (1 - .92 * c) - 3 * c;
}
function prof(a, b, o, ins) { var l = '', r = '', y; ins = ins || 0; for (y = a; y <= b + .1; y += (y < 250 ? 1 : y < 300 ? 5 : 8)) { var w = Math.max(0, hw(y, o) - ins); l = 'L' + f(-w) + ' ' + f(y) + l; r += 'L' + f(w) + ' ' + f(y); } return 'M' + l.slice(1) + r; }
function limb(d, w, c) { return P(d, '', INK, w + 5.5) + P(d, '', c || SK, w); }
// الإيد نفسها: كف مقفول والسبابة واقفة
function fist(c) {
  c = c || SK; var s = limb('M-60 960Q-150 860 -188 748', 66, c) + E(-190, 726, 17, 22, '#f3cdb8', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-18 -190 726)"');
  [[232, 770], [168, 742], [102, 722]].forEach(function (p) { s += R(p[0] - 36, p[1], 72, 260, c, 34) + P('M' + (p[0] - 16) + ' ' + (p[1] + 26) + 'q16 -9 32 0M' + (p[0] - 13) + ' ' + (p[1] + 36) + 'q13 -7 26 0', '', '#8a5a44', 2); });
  return s + P('M-60 748C-72 800 -112 850 -108 940L-120 1120H270L268 880Q240 846 200 862Q170 838 132 850Q100 826 61 838L60 748Z', c) + P('M200 862Q250 850 268 880L270 1120H150Q210 980 200 862Z', 'url(#hatchD)');
}
function finger(o) {
  var c = o.c || SK, d = prof(230, 756, o), s = P(d, c) + '<clipPath id="fg' + (o.id || '') + '"><path d="' + d + '"/></clipPath><g clip-path="url(#fg' + (o.id || '') + ')">';
  if (o.blue) s += E(0, 400, 130, 250, 'url(#bluK)', o.blue);
  s += E(0, KN + 6, 125, 120, 'url(#redK)', (o.red == null ? (o.sw || 0) : o.red)) + P('M18 220H120V780H30Q52 500 18 220Z', 'url(#hatchD)') + '</g>';
  s += P('M-27 262Q-27 236 0 236Q27 236 27 262V296Q27 318 0 318Q-27 318 -27 296Z', o.blue ? '#b9bfd6' : '#f6d6c6', INK, 2.4) + P('M-19 262V292', '', '#fff', 5, ' opacity=".8"') + P('M-34 300Q-34 330 0 330Q34 330 34 300', '', '#8a5a44', 2);
  for (var i = -2; i <= 2; i++) { var y = KN + i * 14, w = 34 - 5 * Math.abs(i); s += P('M' + -w + ' ' + y + 'Q0 ' + (y + (i < 0 ? -9 : i > 0 ? 9 : 0)) + ' ' + w + ' ' + y, '', '#8a5a44', 2.2); }
  return s + P('M-20 372q20 -6 40 0M-16 381q16 -5 32 0', '', '#8a5a44', 2);
}
function ringBack(y, w) { return P('M' + -w + ' ' + f(y) + 'A' + f(w) + ' 13 0 0 1 ' + f(w) + ' ' + f(y), '', INK, 13) + P('M' + -w + ' ' + f(y) + 'A' + f(w) + ' 13 0 0 1 ' + f(w) + ' ' + f(y), '', '#a87c22', 8); }
function ringF(y, w, c) { var a = f(w); return P('M-' + a + ' ' + f(y - 14) + 'Q0 ' + f(y + 8) + ' ' + a + ' ' + f(y - 14) + 'V' + f(y + 12) + 'Q0 ' + f(y + 36) + ' -' + a + ' ' + f(y + 12) + 'Z', c || GOLD, INK, 2.8) + P('M' + f(-w + 13) + ' ' + f(y - 2) + 'Q-26 ' + f(y + 8) + ' -14 ' + f(y + 9), '', '#fff4cc', 7) + P('M' + f(w * .45) + ' ' + f(y + 20) + 'Q' + f(w * .8) + ' ' + f(y + 15) + ' ' + f(w - 4) + ' ' + f(y + 8), '', '#a87c22', 6); }
function strP(d, w, ex) { return P(d, '', INK, (w || 6) + 4, ex) + P(d, '', STR, w || 6, ex) + P(d, '', '#9dbfe0', 1.6, ' stroke-dasharray="3 7"' + (ex || '')); }
// لفّات من yR لحد yW
function loops(o) { var s = '', y, n = 0; for (y = o.yR - 16; y >= o.yW; y -= 10.5) { var w = hw(y, o) + 2; s = P('M' + f(-w) + ' ' + f(y - 3) + 'Q0 ' + f(y + 15) + ' ' + f(w) + ' ' + f(y - 3), '', INK, 12.5) + P('M' + f(-w) + ' ' + f(y - 3) + 'Q0 ' + f(y + 15) + ' ' + f(w) + ' ' + f(y - 3), '', n % 2 ? '#4a7ab3' : STR, 9.4) + P('M' + f(-w + 6) + ' ' + f(y - 2) + 'Q-20 ' + f(y + 6) + ' 0 ' + f(y + 6), '', '#9dbfe0', 1.8, ' stroke-dasharray="4 6"') + s; n++; } return s; }
// إيد بتمسك طرف الخيط: نقطة المسك (0,0) والإيد ناحية اليمين وفوق
function pinchB(c) { c = c || SK; return limb('M300 -190L190 -130', 120, c) + limb('M170 -70Q110 -30 84 6', 36, c) + limb('M190 -60Q150 0 118 26', 34, c); }
function pinchF(c) { c = c || SK; return limb('M190 -120Q120 -150 62 -96Q30 -62 8 -14', 42, c) + limb('M196 -90Q110 -74 70 -36Q46 -10 14 6', 40, c) + P('M170 -160Q210 -120 196 -66L300 -130L280 -250Z', c, 'none', 0) + (c === GLV ? '' : E(16, -26, 10, 15, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(28 16 -26)"') + E(28, 2, 14, 9, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-28 28 2)"')) + P('M98 -118q8 10 6 20M108 -58q-6 -8 -14 -8', '', '#8a5a44', 2); }
function pinch(x, y, s, r, c, mir) { var g = pinchB(c) + pinchF(c); return G(x, y, s, mir ? '<g transform="scale(-1 1)">' + g + '</g>' : g, r); }
// إيد بتشد الخاتم: السبابة من ورا والإبهام من قدام
function gripB(y, w, dx) { return R(200, y - 190, 260, 330, SK, 90) + limb('M330 ' + (y + 40) + 'Q300 ' + (y - 170) + ' 120 ' + (y - 150) + 'Q-60 ' + (y - 160) + ' -' + (w + 46) + ' ' + (y - 70) + 'Q-' + (w + 44) + ' ' + (y - 30) + ' -' + (w + 18) + ' ' + (y - 4), 52) + E(-w - 32, y - 14, 11, 17, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-24 ' + (-w - 32) + ' ' + (y - 14) + ')"'); }
function gripF(y, w) { return limb('M330 ' + (y + 74) + 'Q200 ' + (y + 60) + ' ' + (w + 26) + ' ' + (y + 6), 60) + E(w + 30, y - 2, 25, 17, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2.2" transform="rotate(14 ' + (w + 30) + ' ' + (y - 2) + ')"') + P('M' + (w + 96) + ' ' + (y + 14) + 'q8 12 4 26M' + (w + 108) + ' ' + (y + 17) + 'q8 12 4 24', '', '#8a5a44', 2.2); }
function arr(x, y, r, len, c, s) { return G(x, y, s || 1, P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', INK, 17) + P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', c, 10.5), r); }
// سهم لف حوالين الصباع
function spin(y, w, c, t, rev) { var d = 'M' + -w + ' ' + y + 'A' + w + ' 24 0 0 0 ' + w + ' ' + y, hd = 'M' + (w - 19) + ' ' + (y + 9) + 'L' + (w + 1) + ' ' + (y - 9) + 'L' + (w + 17) + ' ' + (y + 12), g = P(d + hd, '', INK, 14) + P(d + hd, '', c, 8.5); return G(4 * Math.sin(t * 5), 0, 1, rev ? '<g transform="scale(-1 1)">' + g + '</g>' : g); }
function check(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-32 2L-8 28L36 -28', '', INK, 24) + P('M-32 2L-8 28L36 -28', '', GRN, 16)); }
function star(x, y, s, k) { return k <= 0 || k > 1 ? '' : G(x, y, s * Math.sin(k * 3.14), P('M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z', '#f3cf7a', INK, 2.4), k * 60); }
function sweat(x, y, t) { var p = (t * .9) % 1; return G(0, 0, 1, drop(x, y + 40 * p, .5), 0, 1 - p); }
function bgF(c) { return bgc(c || '#efe3c6') + E(270, 480, 330, 330, 'url(#sun)', .55); }
// المشهد الأساسي: X=250. o: sw,yW,yR,back (ورا الصباع),mid (قبل الخاتم),front
function scene(o) { var w = hw(o.yR, o) + 7, g = fist(o.c) + (o.back || '') + (o.noring ? '' : ringBack(o.yR - 14, w - 3)) + finger(o) + (o.yW == null ? '' : loops(o)) + (o.mid || '') + (o.noring ? '' : ringF(o.yR, w, o.gold)) + (o.front || ''); return G(250, 0, 1, g); }
// ── قطاع جوه الصباع ──
function bone(d, c) { return P(d, c || '#f6ecd2', INK, 2.6); }
function sec(t, o) {
  var a = 318, b = 700, s = fist() + finger(o), i, y, w = hw(a, o), wb = hw(b, o), cut = prof(a, b, o, 1);
  s += P(cut + 'Q0 ' + (b + 26) + ' ' + f(-wb) + ' ' + b + 'M' + f(-w) + ' ' + a + 'Q0 ' + (a + 20) + ' ' + f(w) + ' ' + a, '#dd9388', INK, 2.8) + P(prof(a + 12, b - 4, o, 10) + 'Q0 ' + (b + 14) + ' ' + f(-wb + 10) + ' ' + (b - 4) + 'Z', '#f5deaa', INK, 1.6);
  for (i = 0; i < 60; i++) { y = 335 + 355 * hash(i + 3); var m = hw(y, o) - 14, sd = i % 2 ? 1 : -1; if (m < 42) continue; s += E(sd * lerp(38, m, hash(i + 70)), y, 6, 7, '#ecc777', 1, ' stroke="#b98f4a" stroke-width="1"'); }
  for (i = 0; i < 190; i++) { // المية المتجمعة (الورم)
    y = KN + (hash(i) + hash(i + 200) - 1) * 175; var c = o.yW == null ? 0 : ease((y - o.yW + 8) / 40), yy = y - 60 * c, op = 1 - c; if (op < .05) continue; m = hw(yy, o) - 15; if (m < 40) continue; s += E((i % 2 ? 1 : -1) * lerp(38, m, hash(i + 90)) + 1.6 * Math.sin(t * 2 + i), yy + 2 * Math.cos(t * 2.3 + i), 5, 5, '#7fb5d6', op, ' stroke="#46698a" stroke-width="1.2"'); }
  s += bone('M-25 334Q0 344 25 334L24 390Q26 420 38 436Q40 452 28 454Q0 446 -28 454Q-40 452 -38 436Q-26 420 -24 390Z') + bone('M-30 474Q0 466 30 474Q42 480 38 498Q27 520 27 560L30 694Q0 712 -30 694L-27 560Q-27 520 -38 498Q-42 480 -30 474Z') + P('M-32 458Q0 450 32 458M-32 469Q0 461 32 469', '', '#8fb9d3', 6);
  for (i = 0; i < 46; i++) { y = 346 + 340 * hash(i + 11); if (y > 430 && y < 496) continue; s += E(18 * (hash(i + 33) * 2 - 1), y, 2.6, 3.4, '#cdb58a', 1, ' stroke="none"'); }
  s += P('M4 340Q16 380 14 420L30 440L36 446Q38 430 24 420L22 336ZM10 480L34 480Q38 500 25 530V696H10Z', 'url(#hatchD)');
  var rw = hw(o.yR, o); if (o.yW != null) for (y = o.yR - 18; y >= o.yW; y -= 11) { w = hw(y, o) + 4; s += E(-w, y, 5.8, 5.8, STR, 1, ' stroke="#2a2622" stroke-width="2"') + E(w, y, 5.8, 5.8, STR, 1, ' stroke="#2a2622" stroke-width="2"'); }
  [-1, 1].forEach(function (d) { s += G(d * (rw + 6), o.yR, 1, P('M' + -d * 8 + ' -17Q' + d * 16 + ' -18 ' + d * 16 + ' 0T' + -d * 8 + ' 17Q' + -d * 12 + ' 0 ' + -d * 8 + ' -17Z', GOLD, INK, 2.8) + P('M' + d * 4 + ' -8V6', '', '#fff4cc', 4)); });
  return s + (o.front || '');
}
// 0: الخاتم محشور، والخيط بينزل
shot(0, camPush(270, 510, 1, 1.12), function (u, d, t) {
  var b = Math.max(0, Math.sin(t * 5)), y = RY - 12 * b, o = { sw: .55 + .1 * b, yR: y, back: gripB(y, 66), front: gripF(y, 66) }, k = W(0, 6, t), s = bgF() + scene(o), q = W(0, 11, t) + .5;
  s += arr(430, 330 - 10 * b, 0, 84, RED) + qm0(96, 300, u, t);
  if (q > 0) { var yy = lerp(-60, 0, ease(q / .5)); s += G(0, yy, 1, spool(84, 330, .92 * pop(q), t)) + star(60, 230, .8, (q - .3) / .7) + star(150, 250, .6, (q - .5) / .7); }
  return s;
});
function qm0(x, y, u, t) { var k = W(0, 0, t), z = W(0, 11, t) + .5; return k <= 0 || z > 0 ? '' : tag(x + 34, y, 'STUCK!', RED, W(0, 1, t), 30); }
function spool(x, y, s, t, nt) { var g = (nt ? '' : P('M34 30Q70 60 60 110T86 ' + f(176 + 6 * Math.sin(t * 3)), '', INK, 9) + P('M34 30Q70 60 60 110T86 ' + f(176 + 6 * Math.sin(t * 3)), '', STR, 5)) + R(-40, -44, 80, 88, STR, 8); for (var i = 0; i < 7; i++) g += P('M-39 ' + (-34 + i * 12) + 'Q0 ' + (-26 + i * 12) + ' 39 ' + (-36 + i * 12), '', '#9dbfe0', 2); return G(x, y, s, g + R(-52, -62, 104, 20, '#c9975e', 7) + R(-52, 42, 104, 20, '#c9975e', 7) + R(8, -40, 30, 80, 'url(#hatchD)')); }
// 1: ماتشدّش: بيورم أكتر
shot(1, camPush(260, 505, 1.12, 1.24), function (u, d, t) {
  var k = ease(W(1, 3, t) / 1.6), b = Math.max(0, Math.sin(t * 7)), y = RY - 10 * b, o = { sw: .5 + .55 * k + .05 * b, yR: y, back: gripB(y, 68), front: gripF(y, 68) }, s = bgF('#f0dcc6') + scene(o), i;
  if (W(1, 8, t) > -.1) for (i = 0; i < 6; i++) { var q = (t * 1.3 + i / 6) % 1, sd = i % 2 ? 1 : -1; s += P('M' + f(250 + sd * (112 + 30 * q)) + ' ' + (412 + 32 * (i % 3)) + 'q' + sd * 12 + ' 14 0 28', '', RED, 6, ' opacity="' + f(1 - q) + '"'); }
  return s + cross(108, 270, 1.25, W(1, 0, t)) + arr(396, 340 - 8 * b, 0, 74, RED);
});
// 2: القطاع: العقلة أعرض حتة
shot(2, function (u, d) { var k = ease(u / 1.4); return [lerp(270, 262, k), lerp(505, 505, k), lerp(1.1, 1.3, k)]; }, function (u, d, t) {
  var b = Math.max(0, Math.sin(t * 4)), o = { sw: .95, yR: RY - 30 * b }, w = hw(KN, o), z = W(2, 8, t), k = on(z, .5);
  var fr = arr(-118, 660 - 14 * b, 0, 46, RED, .75) + arr(118, 660 - 14 * b, 0, 46, RED, .75);
  var s = bgF('#f2e2ca') + G(250, 0, 1, sec(t, o) + fr);
  if (z > 0) s += P('M' + f(250 - w * k) + ' ' + (KN + 8) + 'H' + f(250 + w * k), '', INK, 10) + P('M' + f(250 - w * k) + ' ' + (KN + 8) + 'H' + f(250 + w * k), '', RED, 5) + P('M' + f(250 - w * k) + ' ' + (KN - 14) + 'v44M' + f(250 + w * k) + ' ' + (KN - 14) + 'v44', '', RED, 6) + G(250, 198, .8, tag(0, 0, 'WIDEST PART', RED, z, 28));
  return s + G(0, 0, 1, z > .1 ? '' : label(250 + w - 8, KN - 10, 366, 330, 'knuckle', RED, (W(2, 6, t) + .1) / .5));
});
// 3: خيط الأسنان
shot(3, camPush(270, 510, 1.02, 1.12), function (u, d, t) {
  var k = ease((u - .15) / 1.3), hx = lerp(262, 380, k) + 5 * Math.sin(t * 3), hy = lerp(500, 330, k), q = W(3, 7, t), s = bgF('#e6e3cb') + R(-120, 800, 780, 400, '#c9ab80') + R(-120, 800, 780, 400, 'url(#hatchD)') + P('M-120 800H660', '', INK, 3);
  s += E(210, 806, 170, 16, '#2a2622', .2, ' stroke="none"') + G(200, 640, 1.25, R(-92, -92, 184, 220, '#f8f2e4', 34) + R(40, -88, 48, 212, 'url(#hatchD)', 24) + P('M-92 -20V-58Q-92 -92 -58 -92H58Q92 -92 92 -58V-20Z', '#7fb0a8') + G(0, 0, 1, P('M-92 -58Q-92 -92 -58 -92H58Q92 -92 92 -58L80 -150Q76 -166 56 -166H-56Q-76 -166 -80 -150Z', '#a9cdc6')) + R(20, -104, 38, 14, '#8d959a', 3) + P('M-34 20C-52 6 -52 48 -40 62C-34 74 -34 100 -24 100S-18 74 -8 74S-2 100 8 100S16 74 22 62C34 48 34 6 16 20Q-8 32 -34 20Z', '#fff', INK, 2.6));
  s += strP('M250 512Q' + f(lerp(252, 250, k)) + ' ' + f(lerp(505, 420, k)) + ' ' + f(hx) + ' ' + f(hy) + 'Q' + f(hx - 60) + ' ' + f(hy - 20) + ' ' + f(hx - 100) + ' ' + f(hy + 20 + 8 * Math.sin(t * 4)), 5);
  s += pinch(hx, hy, .85, 0) + tag(118, 250, 'THIN', STR, q > -.2 ? 0 : W(3, 3, t), 30) + tag(150, 330, 'SMOOTH', '#4f8a80', q > -.2 ? 0 : W(3, 4, t), 30) + tag(190, 270, 'DENTAL FLOSS', STR, q, 32);
  return s + star(330, 640, .8, (u - .8) / .8) + star(90, 560, .7, (u - 1.4) / .8);
});
// 4: الطرف تحت الخاتم
shot(4, camPush(262, 560, 1.12, 1.3), function (u, d, t) {
  var k = ease((W(4, 1, t)) / .9), o = { sw: .8, yR: RY }, ty = lerp(604, 740, k), sw = 10 * Math.sin(t * 2.5) * k;
  o.mid = strP('M118 470Q70 530 18 574V610', 6);
  o.front = (k > .12 ? strP('M18 628Q14 ' + f((628 + ty) / 2) + ' ' + f(34 + sw) + ' ' + f(ty + 60 * k), 6) : '') + pinch(118, 470, .72, 8) + arr(-34, 520 + 10 * Math.sin(t * 5), 180, 52, GRN, .9);
  return bgF() + scene(o) + (k > .3 ? arr(178, 660 + 8 * Math.sin(t * 5), 180, 50, GRN, .8) : '') + check(110, 330, 1, W(4, 5, t)) + label(286, 796, 376, 690, 'short end', STR, (W(4, 7, t) + .3) / .5);
});
var TAIL = strP('M18 628Q14 690 40 760T96 900', 6);
// إيد بتلف الخيط
function wrapHand(o, a, r) { var c = Math.cos(a), z = Math.sin(a), hx = 130 * c, hy = 205 + 26 * z, w = hw(o.yW, o) + 2, sx = c > 0 ? w : -w, g = strP('M' + f(sx) + ' ' + f(o.yW - 4) + 'L' + f(hx) + ' ' + f(hy), 5.5) + pinch(hx, hy, .72, 0); if (z > 0) { o.front = (o.front || '') + g; } else o.back = (o.back || '') + g; }
// 5: أول اللف
shot(5, camPush(262, 480, 1.0, 1.1), function (u, d, t) {
  var k = clamp((W(5, 1, t)) / (d - .4)), o = { sw: .8, yR: RY, yW: RY - 14 - 52 * k, front: TAIL }; wrapHand(o, -u * 6.2 + .8);
  if (k > .05) o.front += spin(RY - 84 - 40 * k, 108, GRN, t);
  return bgF() + scene(o) + (W(5, 9, t) > 0 ? label(192, RY - 40, 106, 660, 'start here', RED, (W(5, 9, t)) / .5) : '');
});
// 6: كمّل لبعد العقلة
shot(6, camPush(262, 480, 1.1, 1.16), function (u, d, t) {
  var k = ease((u - .05) / (d - .75)), o = { sw: .8, yR: RY, yW: lerp(RY - 66, 366, k), front: TAIL }; wrapHand(o, -u * 9 + 1);
  var z = W(6, 10, t), s = bgF() + scene(o);
  s += tag(118, 330, 'SNUG', STR, z > -.1 ? 0 : W(6, 3, t), 28) + (z > -.1 ? P('M150 ' + KN + 'H100', '', INK, 9) + P('M150 ' + KN + 'H100', '', RED, 5) + tag(108, KN + 40, 'knuckle', RED, z + .1, 22) + arr(124, 430, 0, 56, GRN, .8) : '');
  return s + check(400, 420, 1, W(6, 12, t));
});
function edge(o, sd) { var d = ''; for (var y = 376; y <= 560; y += 8) d += (d ? 'L' : 'M') + f(sd * hw(y, o)) + ' ' + y; return d; }
// 7: الخيط بيزق الورم
shot(7, camPush(256, 492, 1.42, 1.55), function (u, d, t) {
  var k = ease((W(7, 2, t)) / 1.9), o = { sw: .95, yR: RY, yW: lerp(RY - 14, 350, k) }, s = bgF('#f2e2ca') + G(250, 0, 1, sec(t, o)), i, z = W(7, 11, t), old = { sw: .95, yR: RY };
  if (k > .25) s += G(250, 0, 1, P(edge(old, 1) + edge(old, -1), '', RED, 3, ' stroke-dasharray="9 8" opacity="' + f(.9 * on(k - .25, .2)) + '"'));
  for (i = 0; i < 3; i++) { var y = 420 + i * 46, b = 6 * Math.sin(t * 6 + i); if (o.yW < y) s += arr(400 + b, y, -90, 34, GRN, .72) + arr(100 - b, y, 90, 34, GRN, .72); }
  return s + tag(250, 742, 'SLIMMER', GRN, z, 28) + (z > 0 ? '' : label(250 + 60, 400, 350, 292, 'swelling', '#46698a', W(7, 5, t) > 1.2 ? 0 : (W(7, 5, t) + .2) / .5));
});
// فك الخيط: الطرف القصير طالع من تحت الخاتم لفوق وبيلف
function unHand(o, a) { var c = Math.cos(a), z = Math.sin(a), w = hw(o.yR, o) + 9, hx = 145 * c, hy = 215 + 24 * z, sx = w * Math.max(-1, Math.min(1, c * 1.6)), g = strP('M' + f(sx) + ' ' + f(o.yR + 22) + 'L' + f(hx) + ' ' + f(hy) + 'q' + f(50 * (c > 0 ? -1 : 1)) + ' -10 ' + f(56 * (c > 0 ? -1 : 1)) + ' 70', 5.5) + pinch(hx, hy, .72, 0); if (z > 0) o.front = (o.front || '') + g; else o.back = (o.back || '') + g; }
// 8: امسك الطرف القصير وفكّه
shot(8, camPush(262, 500, 1.02, 1.12), function (u, d, t) {
  var g = ease((W(8, 3, t) + .1) / .9), z = Math.max(0, W(8, 7, t)), o = { sw: .8, yR: RY - 16 * clamp(z / 1.4), yW: 366 }, s;
  if (z <= 0) { var hx = lerp(96, 144, g), hy = lerp(800, 226, g); o.front = strP('M18 628Q' + f(lerp(14, 40, g)) + ' ' + f(lerp(700, 640, g)) + ' ' + f(hx) + ' ' + f(hy) + 'q40 30 20 80', 6) + pinch(hx, hy, .72, 0); }
  else { unHand(o, -z * 5.5 + .3); o.front = (o.front || '') + spin(o.yR + 62, 112, GRN, t); }
  s = bgF() + scene(o); return s + (z > 0 ? '' : tag(396, 680, 'SHORT END', STR, W(8, 3, t), 26)) + (W(8, 9, t) > 0 ? arr(110, 420 - 10 * Math.sin(t * 5), 0, 80, GRN) : '');
});
// 9: كل لفة بتزق الخاتم
shot(9, camPush(262, 500, 1.18, 1.24), function (u, d, t) {
  var n = 3.2 * clamp(u / (d - .3)), st = Math.floor(n) + ease((n % 1) / .6), o = { sw: .8, yR: RY - 16 - 27 * st, yW: 366 }, i, s; unHand(o, -n * 6.283 + .8);
  s = bgF() + scene(o); for (i = 0; i < 3; i++) { var k = n - i - .15; if (k > 0) s += G(106, 700 - i * 74, pop(k), E(3, 4, 27, 27, INK) + E(0, 0, 27, 27, GRN) + tx(0, 12, 32, i + 1, '#f8f2e4')); }
  return s + arr(400, o.yR + 10, 0, 74, GRN, .95) + P('M330 ' + (RY + 10) + 'H372', '', INK, 3, ' stroke-dasharray="6 6"');
});
// 10: مقارنة: على الخيط / على الجلد
function skinRow(y) { return R(-120, y, 780, 60, '#e6b391') + R(-120, y + 60, 780, 700, '#f0cda0') + R(-120, y, 780, 760, 'url(#hatchD)') + P('M-120 ' + (y + 60) + 'q65 12 130 0t130 0t130 0t130 0t130 0t130 0', '', '#8a5a44', 2.4); }
function block(x, y, r) { return G(x, y, 1, P('M-62 0Q-66 -70 0 -76Q66 -70 62 0Q0 12 -62 0Z', GOLD, INK, 3.2) + P('M-40 -30Q-34 -58 -6 -60', '', '#fff4cc', 9) + P('M20 -4Q56 -10 52 -40', '', '#a87c22', 6), r); }
shot(10, camPush(270, 510, 1, 1.03), function (u, d, t) {
  var q = W(10, 7, t), k = ease((q + .15) / .4), s = '<clipPath id="tp"><rect x="-120" y="-120" width="780" height="' + f(lerp(1200, 630, k)) + '"/></clipPath><g clip-path="url(#tp)">' + bgF('#e6e3cb'), y0 = lerp(560, 330, k), i, x = 60 + u * 118;
  s += G(0, y0 - 330, 1, skinRow(342)); for (i = 0; i < 40; i++) s += E(-90 + i * 19, y0 + 1, 10.5, 10.5, i % 2 ? '#4a7ab3' : STR, 1, ' stroke="#2a2622" stroke-width="2.4"') + P('M' + (-94 + i * 19) + ' ' + f(y0 - 3) + 'q4 -4 8 0', '', '#9dbfe0', 2);
  for (i = 0; i < 3; i++) s += P('M' + f(x - 90 - 18 * i) + ' ' + f(y0 - 24 - i * 16) + 'h-44', '', INK, 4, ' opacity=".5"');
  s += block(x, y0 - 13, 0) + arr(x + 82, y0 - 50, 90, 50, GRN, .8) + check(96, y0 - 170, 1, W(10, 2, t)) + tag(330, y0 - 170, 'ON STRING', STR, W(10, 4, t), 30) + '</g>';
  if (k > 0) { var j = Math.max(0, Math.sin(t * 9)), bx = 215 + 9 * j, y = 790 + 340 * (1 - k); s += G(0, y - 790, 1, '<clipPath id="bt"><rect x="-120" y="510" width="780" height="700"/></clipPath><g clip-path="url(#bt)">' + bgF('#f0dcc6') + skinRow(790) + P('M150 796Q250 792 276 780Q292 716 330 728Q372 744 392 790Q420 800 470 796Z', '#e09a7c', INK, 3) + E(318, 770, 60, 48, 'url(#redK)', .9) + P('M300 748q14 8 12 26M330 742q12 10 10 30', '', '#8a5a44', 3) + block(bx, 793, -3 * j) + arr(bx + 10, 690, 90, 50, RED, .8) + [0, 1, 2].map(function (i) { return P('M' + (292 + i * 20) + ' ' + (706 - i * 8) + 'l' + (8 + 6 * i) + ' -26', '', RED, 6, ' opacity="' + f(j) + '"'); }).join('') + '</g>') + P('M-120 ' + f(y - 280) + 'H660', '', INK, 6) + cross(96, y - 200, .95, q) + tag(330, y - 200, 'ON SKIN', RED, W(10, 9, t), 30); }
  return s;
});
// 11: عدّى العقلة وخرج
shot(11, camPush(262, 480, 1.12, 1), function (u, d, t) {
  var k = ease(u / 1.05), z = W(11, 4, t), o = { sw: .55, yR: lerp(RY - 104, 372, k), yW: 366, red: .35 }, s, i;
  if (z < .05) { unHand(o, -u * 11); s = bgF() + scene(o); }
  else { var q = ease(z / .55), ry = lerp(372, 168, q), oo = { sw: .4, yR: RY, noring: 1, red: .3 }, dx = 26 * Math.sin(t * 2) * q; s = bgF() + E(250, 190, 250, 200, 'url(#sun)', q);
    s += scene(oo) + G(250 + dx * .3, ry - 14, lerp(1, 1.25, q), ringBack(0, 57) + ringF(14, 60), 6 * Math.sin(t * 2.5) * q);
    var fl = Math.min(1, z / .9); s += G(250, 0, 1, strP('M-60 ' + f(lerp(380, 700, fl * fl)) + 'q30 40 70 10t60 30t60 -20t50 50', 6)); 
    for (i = 0; i < 8; i++) s += star(250 + Math.cos(i * .8) * (110 + 40 * (i % 3)), 200 + Math.sin(i * .8) * 100, .9, (z - .1 - .06 * i) / .8); s += tag(402, 330, "IT'S OFF!", GRN, W(11, 5, t), 27); }
  return s;
});
// 12: إمتى ماتجربش
shot(12, camPush(266, 500, 1.04, 1.12), function (u, d, t) {
  var a = W(12, 5, t), n = W(12, 6, t), b = W(12, 8, t), z = W(12, 10, t), bl = ease((b + .1) / .7), o = { sw: .85, yR: RY, blue: bl, red: 1 - bl }, i, s = bgF('#eed9c4'), fr = '';
  if (a > 0) fr += G(-14, 400, pop(a), P('M-26 -8Q0 -22 30 -4Q4 12 -26 -8Z', '#9c2f26', INK, 2.4) + P('M4 4Q8 24 2 34', '', '#9c2f26', 6)); if (n > 0) for (i = 0; i < 5; i++) fr += P('M' + (i % 2 ? 92 : -92) + ' ' + (290 + i * 26) + 'l' + (i % 2 ? 10 : -10) + ' 8l' + (i % 2 ? -8 : 8) + ' 8l' + (i % 2 ? 10 : -10) + ' 8', '', '#8a78a8', 5, ' opacity="' + f(.5 + .5 * Math.sin(t * 12 + i * 2)) + '"');
  o.front = fr; s += scene(o) + G(0, 0, 1, tag(120, 250, 'INJURED', '#9c2f26', a, 24) + tag(412, 270, 'NUMB', '#8a78a8', n, 26) + tag(410, 520, 'BLUE', '#4d6aa8', b, 28));
  if (z > 0) s += G(112, 560, pop(z), E(5, 6, 82, 82, INK) + E(0, 0, 82, 82, '#f8f2e4') + spool(0, 0, .72, t, 1) + E(0, 0, 78, 78, 'none', 1, ' stroke="#c4532c" stroke-width="11"') + P('M-54 -54L54 54', '', RED, 12));
  return s;
});
// 13: الدكتور بيقص الخاتم
shot(13, camPush(266, 520, 1.04, 1.14), function (u, d, t) {
  var c = W(13, 7, t), off = ease(W(13, 10, t) / .5), k = ease((u - .5) / .7), i, s = bgc('#dfe6da') + R(-120, 760, 780, 500, '#c3d3d0') + P('M-120 760H660', '', INK, 3);
  s += G(112, 236, pop(u - .1) * (1 + .05 * Math.sin(t * 6)), E(5, 6, 62, 62, INK) + E(0, 0, 62, 62, '#f8f2e4') + P('M-14 -40H14V-14H40V14H14V40H-14V14H-40V-14H-14Z', RED)) ;
  var o = { sw: .75, yR: RY, noring: 1 }, w = hw(RY, o) + 7;
  var half = function (sd) { return '<g transform="translate(' + f(sd * 74 * off) + ' ' + f(-10 * off) + ') rotate(' + f(sd * 14 * off) + ' 0 ' + RY + ')"><clipPath id="h' + (sd > 0 ? 'r' : 'l') + '"><rect x="' + (sd > 0 ? 1.5 : -90) + '" y="560" width="88.5" height="120"/></clipPath><g clip-path="url(#h' + (sd > 0 ? 'r' : 'l') + ')">' + ringF(RY, w) + '</g></g>'; };
  o.front = off > 0 || c > .5 ? half(-1) + half(1) : ringF(RY, w); s += scene(o);
  // قاطع الخواتم: منشار دائري صغير في إيد بجوانتي
  var tx0 = lerp(560, 252, k) + 190 * off, ty0 = 618 - 40 * off, a = t * 900 % 360, bl = ''; for (i = 0; i < 12; i++) bl += P('M0 -31l6 9h-12Z', '#c3c8c8', INK, 1.6, ' transform="rotate(' + i * 30 + ')"');
  s += G(tx0, ty0, 1, limb('M330 250L170 130', 130, GLV) + P('M30 -34L190 60Q214 82 200 108Q182 128 156 112L8 6Z', '#a9b3b5', INK, 3) + P('M44 -14L180 72', '', '#e9eeee', 6) + limb('M210 150Q150 150 128 92', 40, GLV) + limb('M236 120Q180 120 166 70', 40, GLV) + limb('M240 90Q230 30 176 26', 42, GLV) + G(0, -22, 1, bl + E(0, 0, 25, 25, '#d5dada') + E(0, 0, 7, 7, INK), k > .95 && !off ? a : 20) + P('M-20 -46Q2 -66 30 -46L40 -24', '', INK, 7));
  if (c > -.5 && off <= 0) for (i = 0; i < 7; i++) { var p = (t * 3 + i / 7) % 1, an = -2.6 + i * .3; s += E(250 + Math.cos(an) * 90 * p, 596 + Math.sin(an) * 80 * p, 4.5, 4.5, '#f3cf7a', 1 - p); }
  return s + label(tx0 + 120, ty0 + 18, 396, 470, 'ring cutter', '#46698a', off > .2 ? 0 : (W(13, 5, t)) / .5) + check(400, 380, 1.1, W(13, 11, t));
});
