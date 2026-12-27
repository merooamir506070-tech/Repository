// نفس P وE وR بس بخط تحديد غامق لأي لون سادة
function ik(c, ex, w) { return !c || /^url|none/.test(c) || /stroke/.test(ex || '') ? '' : ' stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round"'; }
function Po(d, c, st, sw, ex) { return P(d, c, st, sw, st ? ex : ik(c, ex) + (ex || '')); }
function Eo(x, y, a, b, c, o, ex) { return E(x, y, a, b, c, o, (o != null || a < 7 ? '' : ik(c, ex)) + (ex || '')); }
function Ro(x, y, w, h, c, rx, ex) { return R(x, y, w, h, c, rx, (w > 700 || c === INK ? '' : ik(c, ex)) + (ex || '')); }
// ══ رسومات فيديو «المياه ولا الورق» ══ كله محتشم: إيدين وقطاع جلد وأدوات، من غير جسم مكشوف
var MUD = '#86623a', SK = '#dba27c', SKD = '#a86a4e', BL = '#46698a', RD = '#c4532c', CR = '#f8f2e4', GR = '#6b8f3c', BRS = '#cf9a3f', WT = '#8fc3dc';
var FNG = [[[-54, -40], [-62, -120], [-74, -178]], [[-18, -50], [-22, -150], [-26, -216]], [[20, -50], [24, -148], [28, -210]], [[54, -34], [66, -110], [78, -164]], [[40, 60], [104, 10], [132, -46]]];
// كف مفتوح. o.c لون، o.arm لون الكم، o.glove جوانتي
function palm(x, y, s, r, o) {
  o = o || {}; var c = o.c || SK, W_ = [40, 43, 43, 40, 44], g = '', B = 'M-74 -50Q-84 40 -52 96L-50 200L-49 640H49L50 200L52 100Q84 60 74 -40Q0 -84 -74 -50Z', L_ = function (q) { return 'M' + q[0] + 'Q' + q[1] + ' ' + q[2]; };
  if (o.glove) B = B.replace('L-49 640H49', '');
  FNG.forEach(function (q, i) { g += Po(L_(q), '', INK, W_[i] + 6); }); g += Po(B, INK, INK, 6);
  FNG.forEach(function (q, i) { g += Po(L_(q), '', c, W_[i]); }); g += Po(B, c, c, .5);
  g += Po('M-56 -4Q-10 -36 60 -30M-60 26Q-6 4 40 14M34 -14Q-14 30 -14 104', '', o.glove ? '#5d8d96' : SKD, 3) + Po('M-83 -110q18 6 34 0M-43 -136q20 6 40 0M5 -134q20 6 40 -2M47 -98q20 2 36 -8', '', o.glove ? '#5d8d96' : SKD, 2.4);
  g += Po('M74 -40Q84 60 52 100L50 200H24Q40 60 44 -40Z', 'url(#hatchD)');
  if (o.glove) g += Po('M-58 176H58V214H-58Z', c) + Po('M-58 188H58', '', INK, 1.6);
  return G(x, y, s, (o.flip ? '<g transform="scale(-1 1)">' + g + '</g>' : g) + (o.over || ''), r || 0);
}
// إيد ماسكة منديل: جاية من بره الكادر من جهة الزاوية r (0 = من تحت)
function wiper(x, y, s, r, t, dirty) {
  var tis = 'M-86 -30Q-70 -74 -26 -62Q6 -88 40 -62Q84 -66 90 -22Q104 16 70 40Q36 66 0 50Q-44 70 -72 40Q-104 14 -86 -30Z';
  var g = Po('M-46 60L-52 640H60L52 60Z', '#7a9a8a') + Po('M-46 60L-52 640H60L52 60Z', 'url(#hatchD)') + Po('M-50 20Q-54 110 -44 150H48Q60 90 52 20Z', SK) + Po('M-54 146h110v26h-110Z', '#5f7f70');
  g += Po(tis, '#fdfbf3', INK, 3) + Po('M-60 -34Q-30 -12 -40 20M-14 -56Q0 -20 -8 8M40 -48Q30 -14 52 8M-66 30Q-20 18 6 34', '', '#b9b3a2', 2.6);
  if (dirty) g += Po('M-70 -34Q-40 -60 0 -56Q40 -66 74 -34Q40 -36 0 -34Q-40 -34 -70 -34Z', MUD, 'none', 0, ' stroke="none" opacity="' + f(dirty) + '"');
  [[-32, -4], [0, -12], [32, -4]].forEach(function (q) { g += Po('M' + q[0] + ' 60V' + q[1], '', INK, 34) + Po('M' + q[0] + ' 62V' + q[1], '', SK, 28) + Po('M' + (q[0] - 7) + ' ' + (q[1] - 4) + 'q7 -8 14 0', '', SKD, 2.4); });
  return G(x, y, s, g, r || 0);
}
// ── قطاع الجلد بثنيات ──
var GX = [52, 186, 330, 466], SY = 610;
function gy(x) { var y = SY; GX.forEach(function (g) { var d = (x - g) / 17; y += 52 * Math.exp(-d * d); }); return y; }
function line_(fn, a, b, rev) { var d = ''; for (var i = 0; i <= 130; i++) { var x = lerp(a, b, rev ? 1 - i / 130 : i / 130); d += (d || rev ? 'L' : 'M') + f(x) + ' ' + f(fn(x)); } return d; }
function skinS(red) {
  var top = line_(gy, -120, 660), s = Po(top + 'V1100H-120Z', '#e6b391', INK, 3.4), dn = function (o) { return function (x) { return SY + o + (gy(x) - SY) * .75; }; };
  if (red > 0) s += Po(top + 'V760H-120Z', RD, 'none', 0, ' stroke="none" opacity="' + f(red) + '"') + Po(top, '', '#a33a1c', 5, ' opacity="' + f(red * 1.6) + '"');
  s += Po(line_(dn(74), -120, 660) + 'V1100H-120Z', '#dd9388', INK, 2.4) + Po(line_(dn(74), -120, 660) + 'V1100H-120Z', 'url(#hatchD)');
  s += Po('M-120 850Q80 820 270 850T660 845', '', INK, 17) + Po('M-120 850Q80 820 270 850T660 845', '', RD, 12) + Po('M120 838Q130 780 160 750M280 850Q270 790 250 752M420 860Q420 790 396 752', '', INK, 9) + Po('M120 838Q130 780 160 750M280 850Q270 790 250 752M420 860Q420 790 396 752', '', RD, 5);
  return s;
}
// طبقة وساخة: th(x) السمك، gf(x) ملو الثنية
function layer(th, gf, a, b) { a = a == null ? -120 : a; b = b == null ? 660 : b; if (b - a < 4) return ''; var top = function (x) { var h = th(x); return lerp(gy(x), SY, gf(x)) - h * (1 + .22 * Math.sin(x / 19) + .16 * Math.sin(x / 8)); }; return Po(line_(top, a, b) + line_(gy, a, b, 1) + 'Z', MUD, INK, 2) ; }
function pad(x, y, t, o) {  // منديل متني وصوابع ضاغطة من فوق
  o = o || {}; var g = '';
  g += Po('M-112 -2Q-122 -60 -70 -62Q0 -74 74 -62Q120 -58 112 -2Q60 6 0 2T-112 -2Z', '#fdfbf3', INK, 3.2) + Po('M-104 -20Q0 -30 106 -20M-100 -38Q0 -48 102 -38', '', '#b9b3a2', 2.6);
  if (o.dirty) g += Po('M-108 -4Q0 -16 110 -4Q60 6 0 2T-108 -4Z', MUD, 'none', 0, ' stroke="none" opacity="' + f(o.dirty) + '"');
  var hb = 'M-70 -150Q-92 -230 -50 -290Q0 -330 70 -318Q120 -270 104 -160Q20 -120 -70 -150Z';
  g += Po('M4 -270L150 -700H290L116 -236Z', SK, INK, 3) + Po('M-6 -330L120 -760H330L150 -262Z', '#7a9a8a', INK, 3) + Po('M-6 -330L120 -760H330L150 -262Z', 'url(#hatchD)') + Po('M-22 -346L162 -274L150 -240L-34 -312Z', '#5f7f70', INK, 3);
  g += Po('M-52 -190Q-112 -150 -96 -66', '', INK, 50) + Po('M-52 -190Q-112 -150 -96 -66', '', SK, 43) + Po(hb, SK, INK, 3);
  [[-34, -64], [18, -58], [70, -64]].forEach(function (q) { var d = 'M' + (q[0] * .8 + 8) + ' -190Q' + (q[0] - 4) + ' -120 ' + q[0] + ' ' + q[1]; g += Po(d, '', INK, 50) + Po(d, '', SK, 43) + Po('M' + (q[0] - 12) + ' ' + (q[1] - 2) + 'q12 -16 24 0v10q-12 8 -24 0Z', '#f3cdb2', SKD, 2) + Po('M' + (q[0] - 15) + ' ' + (q[1] - 46) + 'q14 7 28 0', '', SKD, 2.4); });
  g += Po('M-62 -200Q-60 -270 -20 -296Q40 -300 84 -290Q100 -240 92 -196Q20 -170 -62 -200Z', SK, SK, 1) + Po('M-20 -232q14 -12 28 0M34 -238q14 -10 28 2', '', SKD, 2.6);
  return G(x, y, o.s || 1, g, o.r || 0);
}
function star(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), Po('M0 -34Q5 -5 34 0Q5 5 0 34Q-5 5 -34 0Q-5 -5 0 -34Z', '#f3cf7a', INK, 2.6)); }
function check(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), Po('M-32 2L-8 28L36 -28', '', INK, 24) + Po('M-32 2L-8 28L36 -28', '', GR, 15)); }
function clipR(id, x, y, w, h, inner) { return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(Math.max(0, w)) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// ── الإبريق ── بوز المياه عند (138,-92) محلي
function jug(x, y, s, r) {
  var g = Po('M-52 -70C-130 -110 -150 10 -70 50', '', INK, 20) + Po('M-52 -70C-130 -110 -150 10 -70 50', '', BRS, 13);
  g += Po('M48 44C110 40 92 -50 138 -92', '', INK, 27) + Po('M48 44C110 40 92 -50 138 -92', '', BRS, 20) + Po('M126 -98L150 -90', '', INK, 6);
  g += Po('M-26 -132C-22 -84 -86 -50 -86 22C-86 84 -46 104 -34 112H34C46 104 86 84 86 22C86 -50 22 -84 26 -132Z', BRS, INK, 3.4) + Po('M26 -132C22 -84 86 -50 86 22C86 84 46 104 34 112H8C50 60 40 -40 6 -132Z', 'url(#hatchD)');
  g += Po('M-46 112H46L56 132H-56Z', '#b98432') + Po('M-34 -134H34L22 -160Q0 -178 -22 -160Z', '#b98432') + Eo(0, -178, 9, 10, BRS) + Po('M-78 -4Q0 22 78 -4M-84 34Q0 62 84 34', '', '#8d6220', 4);
  for (var i = -2; i < 3; i++) g += Po('M' + (i * 28) + ' 14l10 12l-10 12l-10 -12Z', '#f3cf7a', INK, 1.6);
  return G(x, y, s, g + Po('M-58 -10Q-50 -44 -34 -60', '', '#fbe9b8', 7), r || 0);
}
function tipOf(x, y, s, r) { var a = r * Math.PI / 180, px = 140, py = -96; return [x + s * (px * Math.cos(a) - py * Math.sin(a)), y + s * (px * Math.sin(a) + py * Math.cos(a))]; }
function pour(x, y, y2, t, w) { w = w || 18; var d = 'M' + f(x) + ' ' + f(y) + 'Q' + f(x + 26) + ' ' + f(y + 20) + ' ' + f(x + 28) + ' ' + f(y2), s = Po(d, '', INK, w + 6) + Po(d, '', WT, w) + Po(d, '', '#eaf6fa', w * .3, ' stroke-dasharray="26 34" stroke-dashoffset="' + f(-t * 260) + '"'); for (var i = 0; i < 9; i++) { var p = (t * 1.8 + hash(i)) % 1, a = (i - 4) * 14; s += Eo(x + 28 + a * (.4 + p), y2 - 70 * p * (1 - p) * 2, 5, 6, WT, 1 - p); } return s; }
// ── الشطاف ── الراس عند (0,0) بيرش ناحية الشمال
function sprayer(x, y, s, r) { return G(x, y, s, Po('M30 -8Q74 -12 84 26L108 150', '', INK, 38) + Po('M30 -8Q74 -12 84 26L108 150', '', '#c3c8c8', 31) + Po('M78 24L98 140', '', '#fff', 6, ' opacity=".8"') + Po('M4 -34L40 -26V14L4 30Z', '#aab2b4', INK, 3) + Ro(-10, -42, 18, 80, '#e6e9e8', 8) + Po('M62 36Q40 60 62 104', '', INK, 13) + Po('M62 36Q40 60 62 104', '', '#8d959a', 7) + Ro(96, 144, 30, 24, '#8d959a', 4), r || 0); }
function spray(x, y, s, r, t, len, n, sp_) { var g = ''; for (var i = 0; i < (n || 26); i++) { var p = (t * 2.4 + hash(i)) % 1, a = (i % 7 - 3) * (sp_ || 9), x0 = -14 - len * p; g += Po('M' + f(x0) + ' ' + f(a * (1 + 1.1 * p)) + 'l-30 ' + f(a * .1), '', i % 3 ? '#4a86ad' : '#a9d3e6', 5); } return G(x, y, s, g, r || 0); }
// ── القاعدة من الجنب، وشها يمين، الأرض y ──
function toiletS(x, y, s) {
  var b = 'M-60 0H40C42 -44 92 -62 98 -108H-74C-72 -70 -54 -40 -60 0Z';
  return G(x, y, s, Ro(-132, -300, 76, 170, '#fbfaf4', 8) + Ro(-132, -300, 76, 170, 'url(#hatchD)', 8, ' stroke="none" opacity=".5"') + Ro(-140, -314, 92, 19, '#fbfaf4', 6) + Ro(-110, -325, 30, 12, '#b9bcc0', 4) + Po(b, '#fbfaf4', INK, 3) + Po('M40 0C42 -44 92 -62 98 -108H60C56 -60 14 -50 14 0Z', 'url(#hatchD)') + Ro(-80, -124, 188, 16, '#fff', 8) + G(-68, -124, 1, Ro(-9, -132, 14, 134, '#fff', 6), -7));
}
function wallT(n) { var s = bgc('#e9e1cc', 0); for (var y = 430; y < 830; y += 57) for (var x = -120; x < 660; x += 60) s += Ro(x, y, 60, 57, (x / 60 + (y - 430) / 57) % 5 ? '#dfe8e6' : '#c9dbd8', 0, ' stroke="#2a2622" stroke-width=".8"'); return s + Ro(-120, 414, 780, 18, '#7fa39c') + Ro(-120, 829, 780, 400, '#d9cdb3') + Po('M-120 829H660', '', INK, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return Po('M' + (i * 110 - 100) + ' 829l-70 200', '', INK, 1, ' opacity=".3"'); }).join(''); }
function roll(x, y, s, t, len, sp_) { var g = Po('M-44 0V' + f(len) + 'q22 10 44 0t44 0V0Z', '#fdfbf3', INK, 2.8); for (var i = 0; i < 12; i++) { var q = ((i * 46 + t * (sp_ || 0)) % 552); if (q < len - 4) g += Po('M-42 ' + f(q) + 'H42', '', '#b9b3a2', 2.2, ' stroke-dasharray="6 6"'); } return G(x, y, s, Po('M-84 -60V0H84V-60', '', INK, 12) + Po('M-84 -60V0H84V-60', '', '#b9bcc0', 7) + g + Ro(-58, -44, 116, 88, '#fdfbf3', 14) + Po('M-58 -10H58M-58 16H58', '', '#d8d2c0', 2.4) + Po('M34 -44q26 0 24 40v24q0 24 -24 24Z', 'url(#hatchD)')); }
// ── راجل من قدام: شعر قصير، دقن خفيفة، قميص خردلي. الأصل عند الوسط ──
function guy(x, y, s, t, o) {
  o = o || {}; var sk = '#d29a72', hr = '#33261f', sh = '#d9a43a', br = Math.sin(t * 2) * 1.5, g = '';
  var leg = 'M-54 -8L-56 160L-52 312H-14L-6 150L0 60L6 150L14 312H52L56 160L54 -8Z'; g += Po(leg, '#4d6283', INK, 2.6) + Po(leg, 'url(#hatchD)') + Po('M-54 312h40v16q0 8 -8 8h-40q-6 -10 8 -24ZM54 312h-40v16q0 8 8 8h40q6 -10 -8 -24Z', CR, INK, 2.4);
  g += Po('M-17 -250V-212Q0 -196 17 -212V-250Z', '#b67d58', INK, 2.2);
  var bd = 'M-30 -218Q-70 -212 -76 -186L-60 -110L-58 8H58L60 -110L76 -186Q70 -212 30 -218Q0 -192 -30 -218Z'; g += Po(bd, sh, INK, 2.6) + Po(bd, 'url(#hatchD)') + Po('M-28 -217Q0 -190 28 -217', '', CR, 7);
  var la = o.l || [[-68, -186], [-88, -104], [-76, -18]], ra = o.r || [[68, -186], [88, -104], [76, -18]];
  function hd(p) { return Eo(p[0], p[1], 13, 13, sk) + Po('M' + (p[0] - 5) + ' ' + (p[1] - 6) + 'v-6m5 5v-7m5 8v-6', '', INK, 1.6); }
  var arms = limb(la[0], la[1], la[2], 27, sh) + (o.held || '') + hd(la[2]) + limb(ra[0], ra[1], ra[2], 27, sh) + hd(ra[2]);
  var h = Eo(-43, -286, 8, 11, sk) + Eo(43, -286, 8, 11, sk) + Po('M-41 -302C-42 -346 42 -346 41 -302C43 -262 28 -234 0 -232C-28 -234 -43 -262 -41 -302Z', sk, INK, 2.4);
  h += Po('M-41 -290C-42 -258 -28 -234 0 -232C28 -234 42 -258 41 -290Q34 -262 14 -266Q0 -270 -14 -266Q-34 -262 -41 -290Z', '#6b5040', INK, 1.4, ' opacity=".75"');
  [-1, 1].forEach(function (d) { var bl = (t * .33) % 1 < .035 ? .12 : 1; h += Eo(d * 17, -294, 8, 8 * bl, '#fff', 1, ' stroke="#2a2622" stroke-width="1.5"') + Eo(d * 17 + (o.lx || 0), -293 + (o.ly || 0), 4.2, 4.8 * bl, '#3a241a') + Po('M' + d * 27 + ' ' + (d > 0 ? -314 : -307) + 'Q' + d * 17 + ' -318 ' + d * 8 + ' -310', '', hr, 4.4); });
  h += Po('M-1 -290Q-7 -276 -4 -272Q1 -269 6 -273', '', INK, 1.9) + Po('M-9 -252Q2 -257 11 -250', '', '#7a2f2c', 3.2);
  h += Po('M-45 -296C-54 -340 -34 -366 2 -364C44 -364 54 -334 45 -296Q40 -318 28 -326Q0 -318 -26 -330Q-38 -320 -45 -296Z', hr) + Po('M-28 -344Q-8 -356 16 -350M-14 -338Q8 -346 30 -336', '', '#6b5548', 2.6);
  return G(x, y, s, g + G(0, br, 1, G(0, -236, 1, G(0, 236, 1, h), o.tilt || 0) + arms));
}
// قوس وحوش قديم
function arcade(t, dusk) { var s = bgc(dusk ? '#f0c892' : '#efdfbf') + Eo(270, 330, 330, 330, 'url(#sun)'), d = 'M-120 -120H660V1100H-120ZM60 1100V420Q60 230 270 130Q480 230 480 420V1100Z'; return s + '<path d="' + d + '" fill="#d2ab74" fill-rule="evenodd" stroke="' + INK + '" stroke-width="3.4"/><path d="' + d + '" fill="url(#hatchD)" fill-rule="evenodd"/>' + Po('M84 1100V424Q84 252 270 160Q456 252 456 424V1100', '', '#8a5f34', 5); }
