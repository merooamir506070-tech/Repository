var CX = 270, CY = 520;
var bot = function (y, s, c, k) { return tag(CX, y, s, c, k, 32); };
// 0: قصات كتير على نفس الوش: أنهي؟
var CUTS = [{ h: .15, side: 1, fr: 1 }, { h: 1, side: 0 }, { h: 0, side: 0 }, { h: .55, side: .7, fr: .55 }, { h: .8, side: .5 }];
shot(0, camPush(CX, 500, 1.06, 1), function (u, d, t) {
  var st = .44, n = Math.floor(u / st), p = u - n * st, c = CUTS[n % 5], j = p < .16 ? 1 + .07 * Math.sin(p / .16 * 3.14) : 1, q = W(0, 5, t), s = shop(t), i;
  s += G(CX, 560, 1, head(0, 0, 1.08 * j, t, 'a', { h: c.h, side: c.side, fr: c.fr || 0, cape: 1, mood: 'worry', look: [9 * Math.sin(t * 5), -3] }));
  s += scissors(78, 790, .95, 9 + 9 * Math.sin(t * 13), 28) + comb(446, 800, .8, -58 + 5 * Math.sin(t * 4));
  [[70, 214, -14], [472, 200, 12], [462, 372, 18]].forEach(function (a, i) { var k = u - .15 - i * .35; if (k > 0) s += G(a[0], a[1] + 6 * Math.sin(t * 3 + i), pop(k), tx(4, 34, 96, '?', INK) + tx(0, 30, 96, '?', i % 2 ? BLU : RED), a[2]); });
  return s;
});
// 1: موبايل فيه صورة ✗ ، وبعدين الملامح
shot(1, function (u, d) { return [CX, 500, 1 + .04 * u / d]; }, function (u, d, t) {
  var k = W(1, 5, t) + .12, s;
  if (k < 0) {
    s = bgc('#ecdcc2') + E(270, 460, 360, 380, 'url(#sun)', .5); var en = ease(u / .3);
    var ph = limb('M250 620Q190 420 118 300', 120, SK) + R(-163, -262, 336, 610, INK, 40) + R(-170, -270, 336, 610, '#3d4a5c', 40) + '<clipPath id="ph"><rect x="-150" y="-238" width="296" height="546" rx="20"/></clipPath><g clip-path="url(#ph)">' + R(-150, -238, 296, 546, '#c9dbe0') + E(-2, 0, 200, 240, 'url(#sun)', .8) + head(-2, 56, .82, t, 'dummy', { h: .95, side: 0, blank: 1 }) + R(-150, 250, 296, 60, '#f8f2e4') + G(-112, 279, .55, P('M0 22C-46 -8 -26 -38 0 -16C26 -38 46 -8 0 22Z', RED)) + P('M-70 272H60M-70 288H10', '', '#a89c84', 6) + '</g>' + E(-2, -252, 5, 5, '#111');
    [0, 1, 2, 3].forEach(function (i) { ph += limb('M-214 ' + (60 + i * 62) + 'Q-190 ' + (44 + i * 62) + ' -146 ' + (56 + i * 62), 42, SK); }); ph += limb('M196 330Q200 190 150 130', 56, SK) + E(148, 124, 15, 22, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-20 148 124)"');
    s += G(CX, 470 + 500 * (1 - en), 1, ph, 2 * Math.sin(t * 2)); var x = W(1, 2, t); s += star(430, 190, 1.1, (u - .3) / .6);
    return s + cross(CX, 480, 3.1, x) + bot(872, "DON'T COPY", RED, x - .1);
  }
  s = shop(t) + head(CX, 550, 1.12, t, 'a', { h: .2, side: .2, cape: 1, look: [0, 0] });
  var a = W(1, 5, t) - .1;
  s += ring(CX, 585, 66, 68, t, a) + ring(CX - 185, 545, 48, 74, t, a - .3, BLU) + ring(CX + 185, 545, 48, 74, t, a - .3, BLU) + ring(CX, 480, 140, 32, t, a - .6, GRN);
  s += label(CX + 60, 610, 410, 742, 'NOSE', RED, a * 3) + label(CX - 190, 612, 100, 730, 'EARS', BLU, (a - .3) * 3.4) + label(CX + 100, 462, 404, 330, 'BROWS', '#5f7a30', (a - .6) * 3.4);
  return s;
});
// ميزان: شعر / أنف
function scale(x, y, s, a, C) {
  var g = P('M0 -84V60M-46 64H46', '', INK, 14) + P('M0 -84V60M-46 64H46', '', '#e0b040', 8), r = a * 3.1416 / 180, z;
  g += '<g transform="translate(0 -84) rotate(' + f(a) + ')">' + P('M-112 0H112', '', INK, 14) + P('M-112 0H112', '', '#e0b040', 8) + '</g>' + E(0, -84, 11, 11, RED);
  for (z = -1; z < 2; z += 2) { var X = z * 112 * Math.cos(r), Y = -84 + z * 112 * Math.sin(r); g += P('M' + f(X) + ' ' + f(Y) + 'l-42 66M' + f(X) + ' ' + f(Y) + 'l42 66', '', INK, 3) + P('M' + f(X - 54) + ' ' + f(Y + 66) + 'H' + f(X + 54) + 'Q' + f(X + 40) + ' ' + f(Y + 96) + ' ' + f(X) + ' ' + f(Y + 96) + 'T' + f(X - 54) + ' ' + f(Y + 66) + 'Z', '#f3cf7a', INK, 3);
    g += z < 0 ? G(X, Y + 62, 1, P('M-42 0Q-52 -34 -26 -44Q-14 -66 8 -54Q40 -58 40 -30Q50 -8 40 0Z', C.hr, INK, 3) + P('M-26 -8Q-24 -30 -4 -40M0 -8Q0 -28 20 -38', '', C.hl, 4)) : G(X, Y + 62, 1, P('M-12 -62Q-14 -34 -32 -22Q-44 -2 -20 0H20Q44 -2 32 -22Q14 -34 12 -62Q0 -68 -12 -62Z', C.sk, INK, 3) + E(-12, -8, 7, 4, '#5b2a22') + E(12, -8, 7, 4, '#5b2a22')); }
  return G(x, y, s, g);
}
// 2: أنف كبير ← حجم وارتفاع
shot(2, camPush(CX, CY - 10, 1.02, 1), function (u, d, t) {
  var k = ease((W(2, 4, t) + .1) / .75), a = W(2, 4, t), b = W(2, 9, t), ov = k * (1 - k) * .5, s = shop(t, '#f0dfc0');
  s += head(CX, 590, 1.14, t, 'bn', { nose: lerp(0.4, 1, ease(u / .4)), h: lerp(0, .95, k) + ov, side: .15, cape: 1, mood: b > 0 ? 'smile' : k > .4 ? 'calm' : 'worry', look: k < .3 ? [0, 6] : [0, -5] });
  s += ring(CX, 640, 96, 82, t, a > 0 ? 0 : u - .1) ;
  if (a > 0 && b < .2) s += arr(70, 330 - 8 * Math.sin(t * 7), 0, 110, GRN, 1.05) + arr(470, 330 - 8 * Math.sin(t * 7), 0, 110, GRN, 1.05);
  if (b < 0) s += tag(CX, 890, 'BIG NOSE', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'VOLUME + HEIGHT', GRN, a);
  else { var w = Math.max(0, b); s += G(CX, 896, pop(b) * .76, scale(0, 0, 1, lerp(17, 0, ease((b - .1) / .6)) + 5 * Math.sin(w * 8) * Math.exp(-w * 2.4), WHO.bn)) + check(462, 250, 1.1, W(2, 12, t)); }
  return s;
});
// 3: أنف صغير ← أوطى
shot(3, camPush(CX, CY - 10, 1, 1.04), function (u, d, t) {
  var k = ease((W(3, 2, t)) / .7), a = W(3, 2, t), s = shop(t, '#dfe6da'), top = lerp(590 - 1.14 * 365, 590 - 1.14 * 215, k);
  s += head(CX, 590, 1.14, t, 'sn', { nose: lerp(1, 0, ease(u / .4)), h: lerp(1, .06, k), side: .35, cape: 1, mood: k > .7 ? 'smile' : 'worry', look: k < .3 ? [0, 5] : [0, 0] });
  s += ring(CX, 598, 50, 48, t, a > 0 ? 0 : u - .05);
  if (a > 0) s += P('M90 ' + f(590 - 1.14 * 365) + 'H450', '', RED, 4, ' stroke-dasharray="10 9"') + G(0, 0, 1, arr(150, top - 96, 180, 74, GRN, 1) + arr(390, top - 96, 180, 74, GRN, 1));
  return s + tag(CX, 890, 'SMALL NOSE', RED, a > 0 ? 0 : u - .05, 32) + bot(890, 'LOWER TOP', GRN, W(3, 4, t));
});
// 4: ودان كبيرة ← الجوانب تغطي أول الودن
shot(4, camPush(CX, CY + 10, 1.02, 1.06), function (u, d, t) {
  var k = ease((W(4, 4, t) + .1) / .8), a = W(4, 2, t), s = shop(t, '#e6e3cb'), up = W(4, 5, t) - .1;
  s += head(CX, 590, 1.06, t, 'be', { ear: lerp(0.4, 1, ease(u / .4)), h: .28, side: lerp(0, 1, k), cape: 1, wig: 1 - k, mood: k > .8 ? 'smile' : 'worry', look: [k > .3 ? 0 : 10 * Math.sin(t * 7), 0] });
  if (a < 0) s += ring(74, 582, 66, 112, t, u - .1) + ring(466, 582, 66, 112, t, u - .1);
  if (a > .1 && k < 1) s += arr(58, 360 + 60 * k, 180, 70, GRN, .95) + arr(482, 360 + 60 * k, 180, 70, GRN, .95);
  return s + label(462, 548, 420, 404, 'covered', '#5f7a30', up * 2.4) + label(466, 612, 418, 752, 'visible', '#46698a', (up - .25) * 2.4) + tag(CX, 890, 'BIG EARS', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'LONGER SIDES', GRN, W(4, 4, t));
});
// 5: ودان صغيرة ← قصّر الجوانب
shot(5, camPush(CX, CY, 1.02, 1.07), function (u, d, t) {
  var a = W(5, 2, t), k = ease(a / .85), s = shop(t, '#f0dcc6'), y = lerp(640, 420, k), out = ease((W(5, 7, t) - .05) / .3);
  s += head(CX, 590, 1.14, t, 'se', { ear: lerp(1, 0, ease(u / .4)), h: .42, side: lerp(1, 0, k), cape: 1, mood: k > .8 ? 'smile' : 'calm' });
  if (a > -.3 && out < 1) s += bits(90, y, t, 1 - out, WHO.se.hr) + bits(450, y, t + .4, 1 - out, WHO.se.hr) + clipper(lerp(600, 462, ease((a + .3) / .3)) + 180 * out, y, .95, -8, t);
  if (a < 0) s += ring(CX - 178, 588, 44, 66, t, u - .1) + ring(CX + 178, 588, 44, 66, t, u - .1);
  var z = W(5, 5, t); return s + star(88, 500, 1.2, (z - .1) / .6) + star(454, 480, 1.2, (z - .25) / .6) + tag(CX, 890, 'SMALL EARS', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'SHORT SIDES', GRN, W(5, 3, t));
});
// 6: حواجب تقيلة ← الجبهة مكشوفة
shot(6, camPush(CX, CY - 5, 1.02, 1.06), function (u, d, t) {
  var a = W(6, 2, t), k = ease((a - .15) / .8), z = W(6, 9, t), s = shop(t, '#ead9d0'), bp = z > 0 ? Math.abs(Math.sin(z * 7)) * Math.exp(-z * 1.6) : 0, i;
  s += head(CX, 590, 1.14, t, 'tb', { brow: lerp(0.35, 1, ease(u / .4)), h: lerp(.25, .6, k), side: .15, fr: 1 - k, cape: 1, bpop: bp, mood: z > 0 ? 'smile' : k > .5 ? 'calm' : 'worry' });
  if (a > -.1 && k < 1) s += comb(lerp(330, 300, k) + 20 * Math.sin(k * 3), lerp(500, 300, k), 1, 184) + pinch(lerp(420, 392, k), lerp(505, 300, k), .8, 0);
  if (a < 0) s += ring(CX, 512, 160, 46, t, u - .1);
  var fc = W(6, 4, t); if (fc > .55) s += label(CX - 20, 456, 98, 350, 'clear', '#5f7a30', (fc - .55) * 3);
  if (z > 0) s += star(150, 462, 1.2, z / .7) + star(392, 458, 1.2, (z - .15) / .7) + star(CX, 440, 1, (z - .3) / .6);
  return s + tag(CX, 890, 'THICK BROWS', RED, a > 0 ? 0 : u - .1, 32) + (z > 0 ? bot(890, 'STAND OUT', GRN, z) : bot(890, 'CLEAR FOREHEAD', GRN, fc));
});
// 7: كلهم نفس القصة ✗ ← كل واحد بقصته ✓
shot(7, camPush(CX, 500, 1, 1.03), function (u, d, t) {
  var q = W(7, 5, t), W4 = ['bn', 'sn', 'be', 'se'], T_ = { h: .5, side: .55, fr: .9 }, F_ = [{ h: .95, side: .15, fr: 0 }, { h: .06, side: .35, fr: 0 }, { h: .28, side: 1, fr: 0 }, { h: .42, side: 0, fr: 0 }], s = bgc('#ead9bb'), BG = ['#dfe6da', '#f0dcc6', '#dbe5ea', '#ecdfae'];
  W4.forEach(function (w, i) {
    var X = 134 + (i % 2) * 266, Y = 262 + (i >> 1) * 428, k = ease((q - .06 * i) / .4), j = q > 0 ? 1 + .06 * Math.sin(clamp((q - .06 * i) / .4) * 3.14) : 1, m = function (n) { return lerp(T_[n], F_[i][n], k); };
    s += R(X - 119, Y - 189, 248, 408, INK, 22) + R(X - 124, Y - 195, 248, 408, BG[i], 22, ' stroke="#2a2622" stroke-width="3.4"') + '<clipPath id="cd' + i + '"><rect x="' + (X - 122) + '" y="' + (Y - 193) + '" width="244" height="404" rx="20"/></clipPath><g clip-path="url(#cd' + i + ')">' + E(X, Y, 170, 190, 'url(#sun)', .6 * k) + head(X, Y + 62, .56 * j, t, w, { h: m('h'), side: m('side'), fr: m('fr'), mood: k > .6 ? 'happy' : 'worry' }) + '</g>' + (q < 0 ? cross(X + (i % 2 ? 86 : -86), Y - 152, .62, W(7, 4, t) + .1 - .07 * i) : check(X + (i % 2 ? 86 : -86), Y - 152, .62, q - .25 - .06 * i));
  });
  var x = W(7, 1, t); if (q < 0) s += tag(CX, 482, 'TREND', '#8a5f86', u - .05, 40);
  else s += tag(CX, 482, 'YOUR FACE', GRN, q - .1, 38);
  return s;
});
