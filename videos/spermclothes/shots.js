// ── أدوات ──
function W(i, k, t) { return t - LN[i].w[k]; }                       // ثواني من نطق الكلمة k
function on(x, d) { return ease(x / (d || .35)); }
function tx(x, y, s, str, col, o, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + s + 'px Noto Sans Arabic;fill:' + (col || INK) + '"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + (ex || '') + '>' + str + '</text>'; }
function tag(x, y, str, col, k, s) { if (k <= 0) return ''; s = s || 30; var w = str.length * s * .64 + 34, h = s * 1.65; return G(x, y, pop(k), R(-w / 2 + 5, -h / 2 + 5, w, h, INK, 10) + R(-w / 2, -h / 2, w, h, col, 10) + tx(0, s * .36, s, str, '#f8f2e4')); }
function bgc(c, g) { return R(-120, -120, 780, 1200, c) + (g === 0 ? '' : R(-120, -120, 780, 1200, 'url(#grid)')); }
function cross(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-34 -34L34 34M34 -34L-34 34', '', INK, 24) + P('M-34 -34L34 34M34 -34L-34 34', '', '#c4532c', 16)); }
function drop(x, y, s, c) { return G(x, y, s, P('M0 -30C16 -6 22 4 22 14A22 22 0 1 1 -22 14C-22 4 -16 -6 0 -30Z', c || '#8fb9d3') + E(-8, 14, 4, 8, '#fff', .8)); }
function vapor(x, y, t, k, n) { var s = ''; for (var i = 0; i < (n || 5); i++) { var p = (t * .55 + i * .37) % 1; s += P('M' + f(x + (i - (n || 5) / 2 + .5) * 38) + ' ' + f(y - 130 * p) + 'q13 -14 0 -30t0 -30', '', '#7fa3b8', 5, ' opacity="' + f(k * Math.sin(p * 3.14)) + '"'); } return s; }
// ── الحيوان المنوي: الرأس ناحية +x. o: face, k موت 0..1, sad
function sp(x, y, s, r, t, sd, o) {
  o = o || {}; var k = o.k || 0, d = 'M-19 0', am = 11 * (1 - k); for (var i = 1; i <= 12; i++) d += 'L' + f(-19 - i * 7.5) + ' ' + f(Math.sin(i * .75 - t * 13 + sd) * am * (.3 + i / 14) + k * 6 * Math.sin(i * .5));
  var c = k > .5 ? '#c3b9a8' : '#fbf6e6', g = P(d, '', INK, 6.5) + P(d, '', c, 3) + P('M24 0C24 13 6 17 -8 13C-19 10 -22 5 -22 0C-22 -5 -19 -10 -8 -13C6 -17 24 -13 24 0Z', c, INK, 2.4) + (o.face ? '' : P('M4 -13C16 -10 22 -5 22 0S16 10 4 13Z', k > .5 ? '#a99e8c' : '#b9cfdc', INK, 1.6));
  if (o.face) { var fl = Math.cos((r || 0) * Math.PI / 180) < 0 ? -1 : 1, m = '';
    if (k > .5) m = P('M1 -8l6 6m0 -6l-6 6M11 -8l6 6m0 -6l-6 6', '', INK, 1.8) + P('M4 8q5 -5 10 0', '', INK, 1.8);
    else m = E(4, -4, 4, 5, '#fff', 1, ' stroke="#2a2622" stroke-width="1.3"') + E(14, -4, 4, 5, '#fff', 1, ' stroke="#2a2622" stroke-width="1.3"') + E(5.4, -3.6, 1.8, 2.4, INK) + E(15.4, -3.6, 1.8, 2.4, INK) + (o.sad ? E(10, 7, 3, 3.4, INK) : P('M5 5q5 5 10 0', '', INK, 1.8));
    g += G(0, 0, 1, '<g transform="scale(1 ' + fl + ')">' + m + '</g>'); }
  return G(x, y, s, g, r || 0);
}
// ── الرحم: قطاع أمامي ──
var TB = 'M340 352C392 292 470 282 488 346C496 384 474 410 452 424', EG = [484, 344];
function side(o) {
  var s = P(TB, '', INK, 45) + P(TB, '', '#e2a69a', 39);
  s += E(EG[0], EG[1], 37, 39, '#e2a69a') + P('M438 402q-20 12 -14 30m24 -20q-8 18 2 30m14 -30q2 18 16 24', '', INK, 13) + P('M438 402q-20 12 -14 30m24 -20q-8 18 2 30m14 -30q2 18 16 24', '', '#e2a69a', 8) + P(TB, '', '#e2a69a', 39);
  s += P(TB, '', '#8f3f48', 16) + E(EG[0], EG[1], 26, 28, '#8f3f48', 1, ' stroke="none"');
  return s + P('M336 440Q372 462 392 470', '', INK, 11) + P('M336 440Q372 462 392 470', '', '#d9b48e', 6) + E(418, 484, 40, 27, '#e6cba0', 1, ' stroke="#2a2622" stroke-width="2.6" transform="rotate(-14 418 484)"') + E(404, 482, 8, 8, '#f6e8c6') + E(424, 492, 6, 6, '#f6e8c6') + E(434, 474, 9, 9, '#f6e8c6');
}
function uter(t, o) {
  o = o || {}; var sd = side(o), s = sd + '<g transform="translate(540 0) scale(-1 1)">' + sd + '</g>';
  var out = 'M270 276C338 274 372 312 362 372C352 440 330 500 322 556Q318 604 338 640L346 880Q348 900 330 902H210Q192 900 194 880L202 640Q222 604 218 556C210 500 188 440 178 372C168 312 202 274 270 276Z';
  s += P(out, '#dd9388', INK, 3) + P(out, 'url(#hatchD)');
  s += P('M184 352Q206 330 270 366Q334 330 356 352Q336 380 316 424Q292 480 284 540L282 598Q284 622 306 636V902H234V636Q256 622 258 598L256 540Q248 480 224 424Q204 380 184 352Z', '#8f3f48', INK, 2.6);
  s += P('M200 356Q222 346 270 378Q318 346 340 356M222 408Q250 468 262 530M318 408Q290 468 278 530', '', '#c4737a', 6);
  for (var i = 0; i < 6; i++) s += P('M234 ' + (668 + i * 38) + 'q12 9 0 18M306 ' + (668 + i * 38) + 'q-12 9 0 18', '', '#dd9388', 5);
  if (!o.noegg) { var b = 1 + .05 * Math.sin(t * 3); s += E(EG[0], EG[1], 44 * b, 44 * b, 'url(#sun)', .9) + E(EG[0], EG[1], 19 * b, 19 * b, '#f3cf7a') + E(EG[0] + 3, EG[1] + 2, 8, 8, '#d08a4e'); }
  return s;
}
var RT = [[270, 890], [270, 800], [270, 700], [270, 610], [270, 520], [290, 440], [330, 366], [372, 322], [420, 303], [456, 312], [470, 330]];
function rt(p) { p = clamp(p) * (RT.length - 1); var i = Math.min(RT.length - 2, Math.floor(p)), k = p - i, a = RT[Math.max(0, i - 1)], b = RT[i], c = RT[i + 1], d = RT[Math.min(RT.length - 1, i + 2)], q = [0, 1].map(function (j) { return .5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k); }); return q; }
function onRt(p, s, t, sd, o, off) { var a = rt(p), b = rt(p + .012), z = rt(p - .012), an = Math.atan2(b[1] - z[1], b[0] - z[0]); off = off || 0; return sp(a[0] - Math.sin(an) * off, a[1] + Math.cos(an) * off, s, an * 57.3, t, sd, o); }
// ── الست: من قدام، شعر أسود ويفي، كارديجان زيتوني، جينز. الأصل عند الوسط ──
function limb(a, b, c, w, col) { var d = 'M' + a + 'L' + b + 'L' + c; return P(d, '', INK, w + 5) + P(d, '', col, w); }
function wom(x, y, s, t, o) {
  o = o || {}; var sk = '#c98f68', hr = '#2c2422', cd = '#7f9168', br = Math.sin(t * 2) * 1.5, g = '', e = o.wide ? 1.3 : 1;
  if (!o.half) g += P('M-58 -8L-54 160L-48 316H-14L-6 150L0 60L6 150L14 316H48L54 160L58 -8Z', '#58789a', INK, 2.6) + P('M-58 -8L-54 160L-48 316H-14L-6 150L0 60L6 150L14 316H48L54 160L58 -8Z', 'url(#hatchD)') + P('M-50 316h38v14q0 8 -8 8h-38q-6 -8 8 -22ZM50 316h-38v14q0 8 8 8h38q6 -8 -8 -22Z', '#f8f2e4', INK, 2.4);
  g += P('M-46 -292C-72 -262 -74 -226 -58 -204C-40 -198 40 -198 58 -204C74 -226 72 -262 46 -292Z', hr);
  g += P('M-15 -252V-214Q0 -198 15 -214V-252Z', '#b67d58', INK, 2.2);
  g += P('M-32 -216L-36 4H36L32 -216Q0 -190 -32 -216Z', '#f4ead6', INK, 2.2) + P('M-17 -220Q0 -196 17 -220L15 -224H-15Z', sk);
  [-1, 1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + P('M24 -219Q66 -212 72 -188L62 -90L64 12H28Q34 -110 24 -219Z', cd, INK, 2.6) + P('M24 -219Q66 -212 72 -188L62 -90L64 12H28Q34 -110 24 -219Z', 'url(#hatchD)') + P('M31 -60h26', '', INK, 2) + '</g>'; });
  var la = o.l || [[-68, -188], [-86, -104], [-74, -18]], ra = o.r || [[68, -188], [86, -104], [74, -18]];
  function hand(p, e) { var up = p[1] < e[1] - 20; return up ? G(p[0], p[1] - 9, 1, P('M-10 8Q-13 -8 -8 -20Q-5 -24 -3 -19L-2 -23Q1 -27 3 -22L4 -19Q8 -23 9 -17L10 -6L16 -10Q20 -8 16 -3L9 8Z', sk, INK, 2) + P('M-3 -18v10M4 -18v10', '', INK, 1.4), 0) : E(p[0], p[1], 11, 12, sk) + P('M' + (p[0] - 5) + ' ' + (p[1] + 5) + 'v6m5 -5v7m5 -8v6', '', INK, 1.5); }
  var arms = limb(la[0], la[1], la[2], 25, cd) + hand(la[2], la[1]) + (o.held || '') + limb(ra[0], ra[1], ra[2], 25, cd) + hand(ra[2], ra[1]);
  if (!o.armsTop) g += arms;
  var h = E(-42, -284, 7, 10, sk) + E(42, -284, 7, 10, sk) + P('M-41 -300C-42 -345 42 -345 41 -300C43 -262 26 -236 0 -234C-26 -236 -43 -262 -41 -300Z', sk, INK, 2.4) + P('M20 -330Q36 -280 8 -236Q42 -246 41 -300Q40 -318 20 -330Z', 'url(#hatchD)');
  [-1, 1].forEach(function (d) { var bl = (t * .33) % 1 < .035 ? .12 : 1; h += E(d * 17, -288, 8.2, 8 * e * bl, '#fff', 1, ' stroke="#2a2622" stroke-width="1.5"') + E(d * 17 + (o.lx || 0), -287 + (o.ly || 0), 4.2, Math.min(4.8, 6 * e * bl), '#3a241a') + E(d * 17 + 1.4 + (o.lx || 0), -289 + (o.ly || 0), 1.3, 1.3 * bl, '#fff', 1, ' stroke="none"') + P('M' + d * 26 + ' ' + (o.happy ? -304 : -301) + 'Q' + d * 17 + ' ' + (o.wide ? -314 : -308) + ' ' + d * 8 + ' ' + (o.happy ? -305 : -308), '', hr, 3.4) + E(d * 25, -270, 7, 4.5, '#c4532c', .28, ' stroke="none"'); });
  h += P('M-1 -286Q-6 -272 -4 -269Q1 -266 5 -270', '', INK, 1.8);
  h += o.wide ? E(0, -254, 6, 7.5, '#6b2c2c') : o.happy ? P('M-11 -257Q0 -245 11 -257', '', '#7a2f2c', 3) : P('M-9 -251Q0 -258 9 -251', '', '#7a2f2c', 3);
  h += P('M-46 -262C-58 -292 -52 -352 0 -352C52 -352 58 -292 46 -262C44 -286 40 -304 30 -318C14 -308 -14 -312 -22 -326C-30 -312 -42 -300 -46 -262Z', hr) + P('M-34 -330Q-16 -346 8 -343M20 -340Q38 -328 43 -306', '', '#6b5a50', 2.6) + E(-43, -270, 3, 3, '#e0b040') + E(43, -270, 3, 3, '#e0b040');
  g += G(0, br, 1, G(0, -240, 1, G(0, 240, 1, h), o.tilt || 0)); if (o.armsTop) g += arms;
  return G(x, y, s, g);
}
function room(t) { return bgc('#efdfbf') + E(430, 230, 230, 230, 'url(#sun)') + R(370, 130, 230, 270, '#bcd3dc', 4) + P('M485 130V400M370 265H600', '', INK, 5) + P('M340 110Q392 260 344 430H300Q322 250 306 110Z', '#c98a6a', INK, 2.6) + P('M300 108H620', '', INK, 7) + R(-120, 850, 780, 240, '#b99a72') + P('M-120 850H660', '', INK, 3); }
function qm(x, y, s, t, k, sd) { return k <= 0 ? '' : G(x, y + 7 * Math.sin(t * 2.4 + sd), s * pop(k), tx(3, 25, 74, '?', INK) + tx(0, 22, 74, '?', '#c4532c'), 10 * Math.sin(t * 1.7 + sd)); }
function testk(x, y, r) { return G(x, y, 1, R(-9, -58, 18, 78, '#fbf8ef', 7) + R(-5, -46, 10, 24, '#cfe0e6', 3) + tx(0, -28, 17, '?', '#c4532c') + R(-9, -72, 18, 16, '#6d9ab5', 5), r || 0); }
// ── القماش ──
var WV = (function () { var s = ''; for (var j = -3; j < 26; j++) for (var i = -3; i < 16; i++) { var x = i * 44, y = j * 44; s += (i + j) % 2 ? R(x - 4, y + 4, 52, 36, '#5f82a6', 12, ' stroke="#2a2622" stroke-width="1.6"') + P('M' + (x + 4) + ' ' + (y + 16) + 'h34m-34 11h34', '', '#86a5c2', 2) : R(x + 4, y - 4, 36, 52, '#4b6b8d', 12, ' stroke="#2a2622" stroke-width="1.6"') + P('M' + (x + 16) + ' ' + (y + 4) + 'v34m11 -34v34', '', '#6e90b0', 2); } return s; })();
function weave(a) { return R(-120, -120, 780, 1200, '#33485f') + G(270, 510, 1, G(-300, -520, 1, WV), a || 0); }
function blob(x, y, s, t, k, c) { var d = '', n = 14, q = []; for (var i = 0; i < n; i++) { var a = i / n * 6.283, r = 120 * (1 + .1 * Math.sin(i * 2.3) + .02 * Math.sin(t * 3 + i)); q.push([Math.cos(a) * r, Math.sin(a) * r * .82]); } for (i = 0; i < n; i++) { var A = q[i], B = q[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; d += (i ? '' : 'M' + f((q[n - 1][0] + A[0]) / 2) + ' ' + f((q[n - 1][1] + A[1]) / 2)) + 'Q' + f(A[0]) + ' ' + f(A[1]) + ' ' + f(m[0]) + ' ' + f(m[1]); } return G(x, y, s, P(d + 'Z', c || '#e9ecdf', INK, 3, ' fill-opacity="' + (k == null ? .86 : k) + '"') + P('M-78 -46Q-50 -76 -12 -80', '', '#fff', 8, ' opacity=".85"')); }
// قطاع في القماش: خيوط + جلد تحته. wet 0..1
function wave(y, ph) { var d = ''; for (var x = -120; x <= 660; x += 10) d += (d ? 'L' : 'M') + x + ' ' + f(y + 31 * Math.cos((x - 30) / 80 * Math.PI + ph)); return d; }
function cloth(y, wet, front) {
  var s = '', i; [0, 1].forEach(function (r) { var yy = y + r * 92;
    if (!front) { s += P(wave(yy, r ? Math.PI : 0), '', INK, 27) + P(wave(yy, r ? Math.PI : 0), '', '#4b6b8d', 22); for (i = -1; i < 8; i++) s += E(30 + i * 80, yy, 20, 20, '#7d9fbe') + E(30 + i * 80, yy, 20, 20, 'url(#hatchD)', 1, ' stroke="none"') + P('M' + (22 + i * 80) + ' ' + (yy - 7) + 'q8 -7 16 0m-16 9q8 -7 16 0', '', INK, 1.4); }
    else s += P(wave(yy, r ? 0 : Math.PI), '', INK, 27) + P(wave(yy, r ? 0 : Math.PI), '', '#5f82a6', 22) + P(wave(yy, r ? 0 : Math.PI), '', '#9db8cf', 2.5, ' stroke-dasharray="14 10"'); });
  if (front && wet) s += P('M' + f(270 - 215 * wet) + ' ' + (y - 48) + 'H' + f(270 + 215 * wet) + 'Q' + f(270 + 180 * wet) + ' ' + f(y + 60 + 80 * wet) + ' 270 ' + f(y + 60 + 82 * wet) + 'Q' + f(270 - 180 * wet) + ' ' + f(y + 60 + 80 * wet) + ' ' + f(270 - 215 * wet) + ' ' + (y - 48) + 'Z', '#e9ecdf', 'none', 0, ' opacity=".5" stroke="none"');
  return s;
}
function skin(y) { return P('M-120 ' + y + 'Q80 ' + (y - 16) + ' 270 ' + y + 'T660 ' + y + 'V1100H-120Z', '#dba585', INK, 3) + P('M-120 ' + y + 'Q80 ' + (y - 16) + ' 270 ' + y + 'T660 ' + y + 'V1100H-120Z', 'url(#hatchD)') + P('M-120 ' + (y + 52) + 'Q80 ' + (y + 30) + ' 270 ' + (y + 52) + 'T660 ' + (y + 50), '', '#a86a4e', 3); }

// ── 0: ممكن حمل من غير علاقة كاملة؟
shot(0, camPush(270, 510, 1, 1.12), function (u, d, t) {
  var w = W(0, 11, t) > 0, h = [48, -148 + 3 * Math.sin(t * 2)];
  return room(t) + wom(270, 880, 1.75, t, { half: 1, wide: w, lx: w ? 0 : 3, ly: w ? 0 : 3, tilt: w ? 0 : 4, r: [[68, -188], [96, -92], h], held: testk(48, -165 + 3 * Math.sin(t * 2), 10) })
    + qm(82, 250, 1.1, t, u - .35, 0) + qm(150, 150, .75, t, W(0, 4, t), 2) + qm(470, 200, 1, t, W(0, 7, t), 4);
});
// 1: نزل على الهدوم، بيعدّي؟
shot(1, camPush(270, 520, 1.02, 1.16), function (u, d, t) {
  var a = W(1, 3, t), y = lerp(-80, 500, clamp((a + .35) / .4) * clamp((a + .35) / .4)), k = on(a - .02, .3), s = weave(0), q = W(1, 7, t);
  if (k <= 0) s += drop(270, y, 3.4, '#eceee2');
  else { s += blob(270, 500, 1.5 * pop(a), t); for (var i = 0; i < 7; i++) { var an = i * .9 + t * .5; s += sp(270 + Math.cos(an) * (40 + 80 * hash(i)), 500 + Math.sin(an) * (30 + 60 * hash(i + 3)), .85 * k, an * 57.3 + 90, t, i, { face: 1 }); } }
  s += label(110, 770, 130, 860, 'clothes', '#46698a', (u - .3) / .5);
  if (q > 0) s += G(368, 772, .95 * pop(q), E(6, 6, 122, 122, INK) + '<clipPath id="lz"><circle r="118"/></clipPath><g clip-path="url(#lz)">' + bgc('#efe3c6') + G(-148, -322, .55, skin(720) + cloth(520, 0) + cloth(520, 0, 1)) + P('M0 -88V' + f(-88 + 118 * on(q, .5)), '', INK, 20, ' stroke-dasharray="20 22"') + P('M0 -88V' + f(-88 + 118 * on(q, .5)), '', '#f3cf7a', 12, ' stroke-dasharray="20 22"') + (q > .35 ? P('M-24 34H24L0 66Z', '#f3cf7a', INK, 3) : '') + '</g>' + E(0, 0, 118, 118, 'none', 1, ' stroke="#2a2622" stroke-width="6"') + qm(-66, -96, 1.5, t, q - .3, 1));
  return s;
});
// 2: الحمل بيحصل إزاي: عدسة على البطن
shot(2, function (u, d) { var k = ease((u - .35) / (d - .5)); return [270, lerp(510, 566, k), lerp(1, 1.75, k)]; }, function (u, d, t) {
  var k = on(u - .15, .5), s = room(t) + wom(270, 590, 1.22, t, { happy: 1, l: [[-68, -188], [-100, -110], [-100, -14]], r: [[68, -188], [100, -110], [100, -14]] });
  if (k > 0) s += '<clipPath id="ck"><circle cx="270" cy="566" r="' + f(104 * k) + '"/></clipPath><g clip-path="url(#ck)">' + R(120, 420, 300, 300, '#f6e6d2') + G(270 - 270 * .33, 566 - 585 * .33, .33, uter(t)) + '</g>' + E(270, 566, 104 * k, 104 * k, 'none', 1, ' stroke="#2a2622" stroke-width="8"') + E(270, 566, 104 * k, 104 * k, 'none', 1, ' stroke="#e0b040" stroke-width="3.5"');
  return s;
});
// 3: مهمة واحدة: للبويضة
shot(3, camPush(275, 560, 1.02, 1.1), function (u, d, t) {
  var p = .06 + .84 * ease((u - .2) / (d - .3)), s = bgc('#f6e6d2') + uter(t);
  s += P('M' + RT.map(function (q) { return q[0] + ' ' + q[1]; }).join('L'), '', '#f3cf7a', 4, ' stroke-dasharray="4 14" opacity=".9"');
  s += label(EG[0], EG[1] - 16, 440, 190, 'egg', '#c4532c', (W(3, 4, t) + .1) / .5) + label(212, 330, 120, 205, 'uterus', '#46698a', (u - .3) / .5) + label(222, 780, 100, 780, 'vagina', '#46698a', (u - .1) / .5);
  return s + onRt(p, .95, t, 0, { face: 1 });
});
// 4: ملايين بتبدأ، مئات بتقرّب
shot(4, function (u, d) { var k = ease((u - 1.1) / 1.5); return [lerp(270, 330, k), lerp(640, 470, k), lerp(1.12, 1.2, k)]; }, function (u, d, t) {
  var s = bgc('#f6e6d2') + uter(t), i, n = 80, sw = '';
  for (i = 0; i < n; i++) { var mx = i < 7 ? .82 + .1 * hash(i + 50) : .12 + .55 * Math.pow(hash(i + 7), 1.3), p = Math.min(mx, .3 * hash(i) - .02 + Math.max(0, u - .2) * (.2 + .2 * hash(i + 90))), st = i >= 7 && p >= mx ? .6 : 0; if (p < 0) continue;
    var wd = p < .27 ? 28 : p < .42 ? 7 : p < .6 ? 8 + 190 * (p - .4) : 5; sw += onRt(p, .42, t, i, { k: st }, (hash(i + 30) - (p > .45 && p < .6 ? .75 : .5)) * 2 * wd); }
  s += sw;
  s += (W(4, 4, t) > .1 ? '' : tag(134, 760, 'MILLIONS', '#46698a', W(4, 0, t), 26)) + tag(300, 215, 'A FEW HUNDRED', '#c4532c', W(4, 7, t), 28);
  return s;
});
// 5: لحد 5 أيام جوه
shot(5, camPush(270, 520, 1.03, 1.1), function (u, d, t) {
  var s = bgc('#f6e6d2') + G(270, 430, .86, G(-270, -590, 1, uter(t, { noegg: 1 }))), i, w0 = W(5, 8, t);
  for (i = 0; i < 9; i++) { var q = i < 4 ? [270 + (i - 1.5) * 24 * Math.sin(t * .8 + i), 268 + i * 17] : [270 + 5 * Math.sin(t + i), 330 + (i - 4) * 28]; s += sp(q[0], q[1], .46, -90 + 28 * Math.sin(t * 1.3 + i * 2), t, i, { face: 1 }); }
  for (i = 0; i < 5; i++) { var k = W(5, 6, t) - i * .2, x = 82 + i * 94; if (k <= 0) continue; s += G(x, 830, .9 * pop(k), R(-40 + 5, -48 + 5, 84, 104, INK, 9) + R(-42, -50, 84, 104, '#f8f2e4', 9) + P('M-42 -20V-41Q-42 -50 -33 -50H33Q42 -50 42 -41V-20Z', '#c4532c') + E(-18, -50, 4, 8, '#8d959a') + E(18, -50, 4, 8, '#8d959a') + tx(0, -27, 19, 'DAY', '#f8f2e4') + tx(0, 36, 52, i + 1)); }
  return s;
});
// 6: دافي ورطب: لقطة قريبة من جوه
shot(6, camPush(270, 510, 1, 1.12), function (u, d, t) {
  var s = bgc('#8f3f48', 0), i, up = '', dn = ''; for (var x = -120; x <= 660; x += 12) { up += 'L' + x + ' ' + f(250 + 34 * Math.sin(x / 38 + .3) + 6 * Math.sin(t * 1.5 + x / 60)); dn += 'L' + x + ' ' + f(790 + 34 * Math.sin(x / 41) + 6 * Math.sin(t * 1.4 + x / 70)); }
  s += E(270, 520, 420, 330, 'url(#sun)', .4 + .1 * Math.sin(t * 3));
  s += P('M-120 -120' + up + 'V-120Z', '#dd9388', INK, 3.4) + P('M-120 -120' + up + 'V-120Z', 'url(#hatchD)') + P('M-120 1100' + dn + 'V1100Z', '#dd9388', INK, 3.4) + P('M-120 1100' + dn + 'V1100Z', 'url(#hatchD)');
  for (i = 0; i < 18; i++) s += E(((hash(i) * 700 + t * 26) % 700) - 80, 310 + 420 * hash(i + 9) + 6 * Math.sin(t + i), 4 + 7 * hash(i + 3), 4 + 7 * hash(i + 3), '#dff0f4', .4);
  for (i = 0; i < 5; i++) s += sp(125 + i * 80 + 14 * Math.sin(t * .9 + i), [400, 610, 480, 660, 430][i] + 14 * Math.sin(t * 1.4 + i * 2), 1.35, 10 * Math.sin(t + i), t, i, { face: 1 });
  var a = W(6, 1, t), b = W(6, 3, t), c = W(6, 8, t);
  if (a > 0) s += G(130, 235, pop(a), R(-17, -80, 34, 130, '#f8f2e4', 17) + E(0, 58, 28, 28, '#c4532c') + R(-7, 40 - 90 * on(a, .5), 14, 90 * on(a, .5) + 8, '#c4532c', 6, ' stroke="none"') + P('M17 -50h12M17 -26h12M17 -2h12', '', INK, 3) + tag(96, -8, '37°C', '#c4532c', a, 32));
  if (b > 0) s += drop(380, 215 + 5 * Math.sin(t * 3), 1.5 * pop(b)) + drop(440, 245 + 5 * Math.sin(t * 3 + 2), 1.05 * pop(b - .12));
  if (c > 0) s += G(270, 830, pop(c) * (1 + .07 * Math.sin(t * 9)), P('M0 38C-62 -6 -40 -48 -14 -44Q-3 -42 0 -28Q3 -42 14 -44C40 -48 62 -6 0 38Z', '#c4532c', INK, 3.4) + P('M-34 -2h18l7 -15l12 28l8 -13h22', '', '#f8f2e4', 5));
  return s;
});
// 7: برّه الجسم كل حاجة بتتغير
shot(7, camPush(270, 510, 1.1, 1.02), function (u, d, t) {
  var k = ease((W(7, 1, t) + .1) / .6), z = W(7, 4, t), s = bgc('#efe3c6') + E(430, 210, 210 + 10 * Math.sin(t * 2), 210, 'url(#sun)') + E(430, 210, 54, 54, '#f3cf7a'), i;
  for (i = 0; i < 10; i++) s += G(430, 210, 1, P('M70 0H96', '', INK, 9) + P('M70 0H96', '', '#f3cf7a', 5), i * 36 + t * 14);
  for (i = 0; i < 4; i++) { var p = (t * .6 + i * .27) % 1; s += P('M' + f(-140 + 640 * p) + ' ' + (330 + i * 60) + 'q40 -26 80 0t80 0', '', '#7fa3b8', 6, ' opacity="' + f(.85 * Math.sin(p * 3.14)) + '"'); }
  s += R(-120, 730, 780, 400, '#c9ab80') + R(-120, 730, 780, 400, 'url(#hatchD)') + P('M-120 730H660', '', INK, 3.4);
  s += P('M70 732C76 610 170 560 270 560S464 610 470 732Z', '#e9ecdf', INK, 3.4, ' fill-opacity=".9"') + P('M112 676Q140 612 210 592', '', '#fff', 10);
  for (i = 0; i < 4; i++) s += sp(165 + i * 78 + (z > 0 ? 3 * Math.sin(t * 34 + i) : 9 * Math.sin(t + i)), 668 + 22 * (i % 2), 1.25, 0, t, i, { face: 1, sad: z > 0 });
  s += tag(150, 850, 'OUTSIDE', '#46698a', W(7, 1, t), 32);
  if (k < 1) s = s + '<clipPath id="wp"><rect x="' + f(-120 + 800 * k) + '" y="-120" width="900" height="1300"/></clipPath><g clip-path="url(#wp)">' + bgc('#8f3f48', 0) + E(270, 520, 420, 330, 'url(#sun)', .4) + [0, 1, 2, 3].map(function (i) { return sp(165 + i * 78, 668 + 22 * (i % 2), 1.25, 0, t, i, { face: 1 }); }).join('') + tag(400, 850, 'INSIDE', '#c4532c', 1, 32) + '</g>' + P('M' + f(-120 + 800 * k) + ' -120V1100', '', INK, 6);
  return s;
});
// 8: على الجلد أو القماش بينشف
shot(8, camPush(270, 510, 1, 1.08), function (u, d, t) {
  var a = W(8, 1, t), b = W(8, 3, t), y = ease((W(8, 6, t) + .25) / 1.2), s = bgc('#dba585', 0) + R(-120, -120, 780, 1200, 'url(#hatchD)'), i;
  for (i = 0; i < 16; i++) s += P('M' + f(hash(i) * 520) + ' ' + f(100 + hash(i + 4) * 380) + 'q9 -7 18 0', '', '#a86a4e', 2.6);
  for (i = 0; i < 7; i++) s += P('M' + f(30 + hash(i + 20) * 480) + ' ' + f(130 + hash(i + 24) * 340) + 'q16 -34 6 -58', '', '#6b4634', 2.6);
  s += '<clipPath id="hf"><rect x="-120" y="512" width="780" height="700"/></clipPath><g clip-path="url(#hf)">' + weave(0) + '</g>' + P('M-120 512H660', '', INK, 7);
  [[310, 1], [730, 2]].forEach(function (q, j) { s += E(270, q[0], 172, 140, '#8d8b74', .28 * y, ' stroke="#6d6a55" stroke-width="3" stroke-dasharray="9 8"') + blob(270, q[0], 1.35 - .6 * y, t, .86 - .25 * y, y > .6 ? '#d9d3b4' : 0); for (i = 0; i < 3; i++) s += sp(270 + (i - 1) * 74 * (1 - .45 * y), q[0] + (i % 2 ? -26 : 22) * (1 - .4 * y), .95 - .15 * y, 30 * i + 12 * Math.sin(t + i), t * (1 - .5 * y), i, { face: 1, sad: 1 }); s += vapor(270, q[0] - 70, t + j, ease(W(8, 4, t) / .4)); });
  return s + tag(92, 150, 'SKIN', '#c4532c', a, 30) + tag(110, 580, 'FABRIC', '#46698a', b, 30);
});
// 9: نشف = ماتوا
shot(9, camPush(270, 520, 1.05, 1.18), function (u, d, t) {
  var k = ease((W(9, 3, t)) / .7), z = W(9, 5, t), s = weave(0), i;
  s += blob(270, 510, 1.72, t * (1 - k), .92, k > .5 ? '#cfc7a4' : '#e0ddc4');
  if (k > 0) s += P('M130 470l58 26l-16 54l62 38M390 420l-46 44l26 58l-40 60M260 390l-14 52l44 34M200 610l54 -20l34 34', '', '#7d7556', 4, ' opacity="' + f(k) + '"');
  for (i = 0; i < 5; i++) { var x = 270 + [-96, 84, -10, -70, 92][i], y = 510 + [-52, -60, 4, 74, 62][i]; s += sp(x, y, 1.3, [-20, 30, 5, 165, -14][i], t * (z > 0 ? 0 : 1 - .6 * k), i, { face: 1, sad: 1, k: z > 0 ? 1 : k * .45 }); }
  return s + tag(270, 800, 'DRY = DEAD', '#c4532c', z, 40);
});
// 10: القماش بيشرب ويحبس
var TRAP = [[104, 556, 40], [196, 520, 80], [270, 588, 20], [346, 524, 100], [430, 556, 60], [176, 606, -10]];
function trapped(t, k, o) { return TRAP.map(function (q, i) { return sp(lerp(q[0] * .4 + 170, q[0], k) + 3 * Math.sin(t * 19 + i), lerp(424 + 34 * (i > 2), q[1], k), .92, q[2] * k + 9 * Math.sin(t * 6 + i), t, i, { face: 1, sad: 1 }); }).join(''); }
shot(10, function (u, d) { var k = ease((u - 1.2) / 2); return [270, lerp(490, 540, k), lerp(1, 1.14, k)]; }, function (u, d, t) {
  var so = ease((W(10, 6, t) + .1) / 1.1), tr = W(10, 11, t), s = bgc('#efe3c6') + skin(790) + cloth(520, so);
  s += '<g opacity="' + f(1 - .3 * so) + '">' + cloth(520, so, 1) + '</g>' + (so > 0 ? trapped(t, so) : '');
  if (so < 1) { var h = 120 * (1 - so); s += P('M130 484C130 ' + f(484 - h * 1.5) + ' 410 ' + f(484 - h * 1.5) + ' 410 484Z', '#e9ecdf', INK, 3.2, ' fill-opacity=".9"') + (so <= 0 ? TRAP.map(function (q, i) { return sp(200 + (i % 3) * 66, 424 + 34 * (i > 2), .8, 0, t, i, { face: 1 }); }).join('') : ''); }
  if (so > 0 && so < 1) for (var i = 0; i < 5; i++) s += P('M' + (150 + i * 60) + ' ' + f(500 + 60 * ((t * 2 + i * .3) % 1)) + 'v24m-9 -10l9 11l9 -11', '', '#f8f2e4', 5);
  return s + label(92, 612, 120, 730, 'threads', '#46698a', W(10, 5, t) / .4) + label(420, 830, 420, 900, 'skin', '#c4532c', (u - .4) / .5) + tag(270, 300, 'TRAPPED', '#c4532c', tr, 40);
});
// 11: مش بتعدّي من الهدوم
shot(11, camPush(270, 560, 1.12, 1.03), function (u, d, t) {
  var a = Math.max(0, W(11, 2, t)), h = Math.abs(Math.sin(a * 5)), s = bgc('#efe3c6') + skin(790) + cloth(520, 1) + '<g opacity=".7">' + cloth(520, 1, 1) + '</g>' + trapped(t, 1), c = W(11, 5, t);
  s += sp(270, 440 - 70 * h, 1.7, 90, t, 1, { face: 1, sad: a > 0 }) ; if (a > 0 && h < .35) s += P('M196 470l-26 -16M206 446l-18 -26M344 470l26 -16M334 446l18 -26', '', '#c4532c', 6);
  s += cross(270, 742, 1.5, c) + tag(270, 890, 'NO PREGNANCY', '#46698a', W(11, 9, t), 32);
  return s;
});
// 12: المفاجأة: ممكن بس نادر
shot(12, camPush(270, 510, 1, 1.08), function (u, d, t) {
  var p = W(12, 9, t), r = W(12, 12, t), s = bgc('#efdfbf') + E(270, 300, 330, 330, 'url(#sun)', .8), i, C = [270, 838], an;
  s += wom(270, 700, 1.38, t, { half: 1, wide: p < 0, happy: 0, l: [[-68, -188], [-104, -120], [-96, -190]], r: [[68, -188], [104, -120], [96, -190]] });
  s += R(-120, 610, 780, 500, '#e2cfa6') + R(-120, 610, 780, 500, 'url(#grid)') + P('M-120 610H660', '', INK, 3.4);
  function arc(a, b, c) { function q(z) { return f(C[0] + Math.cos(z) * 190) + ' ' + f(C[1] + Math.sin(z) * 190); } return P('M' + q(a) + 'A190 190 0 0 1 ' + q(b), '', c, 54).replace('stroke-linecap="round"', 'stroke-linecap="butt"'); }
  s += arc(3.142, 6.282, INK).replace('stroke-width="54"', 'stroke-width="61"') + arc(3.1416, 3.86, '#9aa4a6') + arc(3.88, 4.7, '#e0b040') + arc(4.72, 6.283, '#c4532c');
  an = p < 0 ? 3.3 + .06 * Math.sin(t * 9) : lerp(3.3, 4.28, on(p, .5)) + .04 * Math.sin(t * 6); if (p > 0 && r < 0) an += .25 * Math.sin(p * 9) * Math.max(0, 1 - p);
  s += G(C[0], C[1], 1, P('M0 -13L170 0L0 13Z', '#f8f2e4', INK, 3.4) + E(0, 0, 24, 24, INK), an * 57.3) + tx(78, 885, 25, 'NEVER') + tx(462, 885, 25, 'OFTEN');
  s += qm(80, 250, 1.1, t, p < 0 ? W(12, 1, t) : 0, 0) + qm(465, 250, 1.1, t, p < 0 ? W(12, 3, t) : 0, 3);
  return s + tag(270, 160, 'POSSIBLE', '#c4532c', p, 38) + tag(270, 600, 'RARE', '#46698a', r, 40);
});
// 13: تلامس مباشر مع الفتحة
shot(13, function (u, d) { var k = ease((u - 1.2) / 1.6); return [270, lerp(560, 680, k), lerp(1, 1.14, k)]; }, function (u, d, t) {
  var c = W(13, 7, t), h = lerp(120, 0, ease((W(13, 4, t) + .1) / 1.1)), s = bgc('#f6e6d2') + uter(t), i;
  s += drop(270, 946 + h, 2, '#eceee2'); if (c < .3) s += sp(262, 966 + h, .6, -90, t, 1, { face: 1 });
  if (c > 0) for (i = 0; i < 6; i++) { var p = (c - .1 - i * .14) * .16; if (p > 0) s += onRt(Math.min(p, .5), .62, t, i, { face: 1 }, (i % 3 - 1) * 15); }
  s += (c > 0 && c < .8 ? E(270, 905, 40 + 90 * c, 14 + 30 * c, 'none', 1 - c, ' stroke="#c4532c" stroke-width="6"') : '');
  return s + label(310, 898, 420, 830, 'opening', '#c4532c', (W(13, 9, t) + .1) / .4) + label(318, 700, 422, 690, 'vagina', '#46698a', (W(13, 12, t) + .2) / .4) + label(232, 940 + h, 136, 962, 'fresh semen', '#46698a', W(13, 5, t) / .4);
});
// 14: خرافة × خطر حقيقي
shot(14, camPush(270, 510, 1, 1.04), function (u, d, t) {
  var m = W(14, 4, t), c = W(14, 5, t), r = W(14, 9, t), i, k = on(c + .2, .4);
  var s = '<clipPath id="ta"><rect x="-120" y="-120" width="780" height="630"/></clipPath><g clip-path="url(#ta)">' + bgc('#efe3c6') + G(0, -60, 1, skin(500) + cloth(330, 1) + '<g opacity=".7">' + cloth(330, 1, 1) + '</g>' + G(0, -190, 1, trapped(t, 1))) + '</g>';
  s += '<g transform="translate(0 ' + f(620 * (1 - k)) + ')"><clipPath id="tb"><rect x="-120" y="510" width="780" height="700"/></clipPath><g clip-path="url(#tb)">' + bgc('#f6e6d2') + G(0, -135, 1, uter(t) + drop(270, 950, 2, '#eceee2')) + [0, 1, 2, 3].map(function (i) { var p = (t * .5 + i / 4) % 1; return sp(270 + (i % 2 ? 14 : -14), 770 - 200 * p, .62, -90, t, i, { face: 1 }); }).join('') + '</g>' + P('M-120 510H660', '', INK, 8) + '</g>';
  s += cross(270, 235, 2.1, m) + tag(270, 440, 'MYTH', '#46698a', m, 44);
  if (r > 0) s += G(440, 640, pop(r) * (1 + .04 * Math.sin(t * 8)), P('M0 -62L66 52H-66Z', '#e0b040', INK, 5) + tx(0, 40, 76, '!')) + tag(270, 892, 'REAL RISK', '#c4532c', r, 42);
  return s;
});
