// ══ أدوات مشتركة (من فيديو ringstring) ══
function ink(fl, ex, w) { return /^#/.test(fl) && fl !== '#fff' && !/stroke|opacity|filter/.test(ex || '') ? ' stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round"' : ''; }
function W(i, k, t) { return t - LN[i].w[k]; }                       // ثواني من نطق الكلمة k
function on(x, d) { return ease(x / (d || .35)); }
function tx(x, y, s, str, col, o, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + s + 'px Noto Sans Arabic;fill:' + (col || INK) + '"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + (ex || '') + '>' + str + '</text>'; }
function tag(x, y, str, col, k, s) { if (k <= 0) return ''; s = s || 30; var w = str.length * s * .64 + 34, h = s * 1.65; return G(x, y, pop(k), R(-w / 2 + 5, -h / 2 + 5, w, h, INK, 10) + R(-w / 2, -h / 2, w, h, col, 10) + tx(0, s * .36, s, str, '#f8f2e4')); }
function bgc(c, g) { return R(-120, -120, 780, 1200, c) + (g === 0 ? '' : R(-120, -120, 780, 1200, 'url(#grid)')); }
function cross(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-34 -34L34 34M34 -34L-34 34', '', INK, 24) + P('M-34 -34L34 34M34 -34L-34 34', '', '#c4532c', 16)); }
function limb(d, w, c) { return P(d, '', INK, w + 5.5) + P(d, '', c || SK, w); }
function pinchB(c) { c = c || SK; return limb('M300 -190L190 -130', 120, c) + limb('M170 -70Q110 -30 84 6', 36, c) + limb('M190 -60Q150 0 118 26', 34, c); }
function pinchF(c) { c = c || SK; return limb('M190 -120Q120 -150 62 -96Q30 -62 8 -14', 42, c) + limb('M196 -90Q110 -74 70 -36Q46 -10 14 6', 40, c) + P('M170 -160Q210 -120 196 -66L300 -130L280 -250Z', c, 'none', 0) + (c === GLV ? '' : E(16, -26, 10, 15, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(28 16 -26)"') + E(28, 2, 14, 9, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-28 28 2)"')) + P('M98 -118q8 10 6 20M108 -58q-6 -8 -14 -8', '', '#8a5a44', 2); }
function pinch(x, y, s, r, c, mir) { var g = pinchB(c) + pinchF(c); return G(x, y, s, mir ? '<g transform="scale(-1 1)">' + g + '</g>' : g, r); }
function arr(x, y, r, len, c, s) { return G(x, y, s || 1, P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', INK, 17) + P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', c, 10.5), r); }
function check(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-32 2L-8 28L36 -28', '', INK, 24) + P('M-32 2L-8 28L36 -28', '', GRN, 16)); }
function star(x, y, s, k) { return k <= 0 || k > 1 ? '' : G(x, y, s * Math.sin(k * 3.14), P('M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z', '#f3cf7a', INK, 2.4), k * 60); }
// ══ رسومات «قصة الشعر لشكل وشك»: head() وش من قدام بملامح وشعر متغيّرين ══
var SK = '#e6b391', GLV = '#9fc3cf', GRN = '#7f9a4a', RED = '#c4532c', BLU = '#3f6fa8';
// الشخصيات: لون بشرة، ضل، شعر، لمعة، هدوم + ملامح (nose/ear/brow من 0 لـ1)
var WHO = {
  a: { sk: '#e6b391', sd: '#c98a6a', hr: '#2f2723', hl: '#62524a', top: '#3f7d86', nose: .4, ear: .4, brow: .35 },
  bn: { sk: '#e8b896', sd: '#cd8f6e', hr: '#3b2a20', hl: '#76573f', top: '#c4703c', nose: 1, ear: .4, brow: .35 },
  sn: { sk: '#f0c7a8', sd: '#d59d7c', hr: '#a9703a', hl: '#d6a263', top: '#5c7fa3', nose: 0, ear: .4, brow: .3 },
  be: { sk: '#efc3a4', sd: '#d2977a', hr: '#8f4526', hl: '#c4744a', top: '#6f8a4a', nose: .4, ear: 1, brow: .3 },
  se: { sk: '#b87f5c', sd: '#94603f', hr: '#231d1b', hl: '#57483f', top: '#d0a03c', nose: .45, ear: 0, brow: .4 },
  tb: { sk: '#d9a27c', sd: '#b67d58', hr: '#211b19', hl: '#574840', top: '#8a5f86', nose: .4, ear: .4, brow: 1 }
};
var hid = 0;
// o: h ارتفاع الشعر من فوق (0 لازق .. 1 عالي)، side جوانب (0 قصيرة .. 1 مغطية أول الودن)، fr قُصّة على الجبهة، mood، look، cape
function head(x, y, s, t, who, o) {
  o = o || {}; var C = WHO[who], g = '', z, i, id = 'hd' + (hid++), v = function (k, d) { return o[k] == null ? d : o[k]; };
  var ns = v('nose', C.nose), er = v('ear', C.ear), br = v('brow', C.brow), h = v('h', .3), sd = v('side', .25), fr = v('fr', 0), md = o.mood || 'calm', bl = (t + x * .013) % 3.1 < .12;
  // الكتاف
  if (!o.bare) {
    if (o.cape) { g += P('M-60 170C-140 226 -300 250 -350 430L-390 900H390L350 430C300 250 140 226 60 170Z', '#f4ecd8', INK, 3.4); for (i = -4; i <= 4; i++) if (i) g += P('M' + i * 22 + ' 236Q' + i * 62 + ' 420 ' + i * 84 + ' 900', '', '#b9cfd6', 12); g += P('M-82 196Q0 262 82 196L90 226Q0 300 -90 226Z', '#8fb0ba', INK, 3); }
    else g += P('M-62 176C-130 236 -300 246 -340 420L-360 900H360L340 420C300 246 130 236 62 176Z', C.top, INK, 3.4) + P('M80 230C290 250 330 330 340 420L360 900H190Q240 500 80 230Z', 'url(#hatchD)') + P('M-88 218Q0 316 88 218', '', INK, 14) + P('M-88 218Q0 316 88 218', '', '#f4ecd8', 9);
    g += P('M-60 130L-64 212Q0 282 64 212L60 130Z', C.sk, INK, 3) + P('M-60 160Q0 236 60 160L64 206Q0 250 -62 196Z', C.sd, 'none', 0, ' opacity=".7"');
  }
  // الودان: الحجم بيكبر لبره ولفوق
  var es = lerp(.62, 1.75, er), eh = lerp(.7, 1.42, er), wig = o.wig ? 5 * Math.sin(t * 13) * o.wig : 0;
  for (z = -1; z < 2; z += 2) g += '<g transform="translate(' + z * 142 + ' -2) scale(' + f(z) + ' 1) rotate(' + f(wig) + ')">' + P('M-6 ' + f(-34 * eh) + 'C' + f(14 * es) + ' ' + f(-78 * eh) + ' ' + f(56 * es) + ' ' + f(-62 * eh) + ' ' + f(48 * es) + ' ' + f(-8 * eh) + 'C' + f(42 * es) + ' ' + f(26 * eh) + ' ' + f(24 * es) + ' ' + f(58 * eh) + ' -4 ' + f(38 * eh) + 'Z', C.sk, INK, 3.2) + P('M2 ' + f(-26 * eh) + 'C' + f(18 * es) + ' ' + f(-56 * eh) + ' ' + f(42 * es) + ' ' + f(-46 * eh) + ' ' + f(35 * es) + ' ' + f(-6 * eh) + 'Q' + f(30 * es) + ' ' + f(12 * eh) + ' ' + f(17 * es) + ' ' + f(24 * eh) + 'M' + f(8 * es) + ' ' + f(-16 * eh) + 'Q' + f(28 * es) + ' ' + f(-14 * eh) + ' ' + f(14 * es) + ' ' + f(12 * eh), '', C.sd, 4) + '</g>';
  // الوش
  var face = 'M0 -206C104 -206 156 -140 151 -30C150 50 134 112 94 160C64 194 30 204 0 204C-30 204 -64 194 -94 160C-134 112 -150 50 -151 -30C-156 -140 -104 -206 0 -206Z';
  g += P(face, C.sk, INK, 3.4) + '<clipPath id="' + id + '"><path d="' + face + '"/></clipPath><g clip-path="url(#' + id + ')">' + P('M160 -60C150 50 120 120 40 210H170Z', C.sd, 'none', 0, ' opacity=".45"') + P('M160 -60C150 50 120 120 40 210H170Z', 'url(#hatchD)');
  // جوانب محلوقة: ضل خفيف بنقط
  for (z = -1; z < 2; z += 2) { g += P('M' + z * 160 + ' -180L' + z * 112 + ' -150Q' + z * 120 + ' -70 ' + z * 134 + ' ' + 8 + 'L' + z * 160 + ' 14Z', C.hr, 'none', 0, ' opacity=".5"'); for (i = 0; i < 14; i++) g += P('M' + f(z * (126 + 22 * hash(i))) + ' ' + f(-140 + 140 * hash(i + 9)) + 'l' + z * 3 + ' 8', '', C.hr, 2.4); }
  g += E(-88, 62, 30, 17, '#e07a5c', .3, ' stroke="none"') + E(88, 62, 30, 17, '#e07a5c', .3, ' stroke="none"') + '</g>';
  // العين والحاجب
  var lk = o.look || [3 * Math.sin(t * 1.1), 0], bp = o.bpop || 0;
  for (z = -1; z < 2; z += 2) {
    var X = z * 62;
    if (bl || md === 'happy') g += P('M' + (X - 26) + ' -8Q' + X + ' ' + (md === 'happy' ? -34 : 8) + ' ' + (X + 26) + ' -8', '', INK, 6);
    else g += P('M' + (X - 30) + ' -10Q' + X + ' -42 ' + (X + 30) + ' -10Q' + X + ' 12 ' + (X - 30) + ' -10Z', '#fffdf6', INK, 3) + E(X + lk[0], -13 + lk[1], 13, 13, '#5a3a22') + E(X + lk[0], -13 + lk[1], 6, 6, '#140d0a') + E(X + lk[0] + 4, -18 + lk[1], 3.4, 3.4, '#fff', 1, ' stroke="none"') + P('M' + (X - 31) + ' -10Q' + X + ' -44 ' + (X + 31) + ' -10', '', INK, 5.4);
    var th = lerp(8, 27, br), up = (md === 'worry' ? 8 : 0), yb = -52 - 7 * br - 9 * bp;
    var a = z * 24, b = z * 108, bw = 'M' + a + ' ' + f(yb - up + 5) + 'Q' + f(z * 66) + ' ' + f(yb - 22 - th * .5) + ' ' + b + ' ' + f(yb + 6 + up * .6) + 'Q' + f(z * 68) + ' ' + f(yb - 14 + th * .62) + ' ' + a + ' ' + f(yb - up + 5 + th * .9) + 'Z';
    g += P(bw, C.hr, C.hr, 3); if (br > .6) for (i = 0; i < 7; i++) g += P('M' + f(z * (32 + i * 10)) + ' ' + f(yb + 7 - 7 * Math.sin((i + .5) / 7 * 3.14)) + 'l' + z * 8 + ' -10', '', C.hl, 2.6);
  }
  // الأنف: عرض وطول
  var nw = lerp(.58, 1.85, ns), nh = lerp(.62, 1.28, ns), q = function (a, b) { return f(a * nw) + ' ' + f(-22 + (b + 22) * nh) + ' '; };
  if (ns > .7) g += P('M' + q(-15, -20) + 'C' + q(-18, 14) + q(-28, 34) + q(-38, 50) + 'C' + q(-46, 68) + q(-28, 80) + q(-16, 72) + 'Q' + q(0, 86) + q(16, 72) + 'C' + q(28, 80) + q(46, 68) + q(38, 50) + 'C' + q(28, 34) + q(18, 14) + q(15, -20) + 'Z', C.sk, 'none', 0) + E(-6, -22 + 74 * nh, 15, 12, '#fff', .3, ' stroke="none"');
  g += P('M' + q(14, -18) + 'C' + q(18, 14) + q(30, 34) + q(38, 50) + 'C' + q(42, 66) + q(28, 76) + q(16, 72) + 'C' + q(22, 50) + q(14, 10) + q(14, -18) + 'Z', C.sd, 'none', 0, ' opacity=".75"') + P('M' + q(-14, -16) + 'C' + q(-18, 14) + q(-26, 34) + q(-37, 50) + 'C' + q(-45, 67) + q(-28, 79) + q(-16, 72) + 'Q' + q(0, 85) + q(16, 72) + 'C' + q(28, 79) + q(45, 67) + q(37, 50), '', INK, 3.8);
  for (z = -1; z < 2; z += 2) g += E(z * 19 * nw, -22 + 89 * nh, 8 * nw, 5.4 * nh, '#5b2a22');
  // البق
  var my = 118 + 14 * ns;
  g += md === 'happy' || md === 'smile' ? P('M-46 ' + (my - 6) + 'Q0 ' + (my + 10) + ' 46 ' + (my - 6) + 'Q34 ' + (my + 36) + ' 0 ' + (my + 36) + 'Q-34 ' + (my + 36) + ' -46 ' + (my - 6) + 'Z', '#7d3033', INK, 3.4) + P('M-39 ' + (my - 2) + 'Q0 ' + (my + 11) + ' 39 ' + (my - 2) + 'L34 ' + (my + 9) + 'Q0 ' + (my + 20) + ' -34 ' + (my + 9) + 'Z', '#fffdf6', 'none', 0) : P(md === 'worry' ? 'M-32 ' + (my + 10) + 'Q0 ' + (my - 8) + ' 32 ' + (my + 10) : 'M-34 ' + my + 'Q0 ' + (my + 10) + ' 34 ' + my, '', INK, 5.4) + P('M-15 ' + (my + 24) + 'q15 6 30 0', '', C.sd, 3.4);
  // الجوانب الطويلة: بتنزل من فوق وتغطي أول الودن
  if (sd > .02) for (z = -1; z < 2; z += 2) { var yb2 = lerp(-120, 2, sd), xo = lerp(154, 150 + 46 * lerp(.7, 1.25, er), sd), d = 'M' + z * 104 + ' -160Q' + f(z * (xo + 2)) + ' -170 ' + f(z * xo) + ' ' + f(yb2 - 44) + 'Q' + f(z * (xo + 5)) + ' ' + f(yb2 - 16) + ' ' + f(z * (xo - 10)) + ' ' + f(yb2) + 'L' + f(z * (xo - 20)) + ' ' + f(yb2 - 10) + 'L' + f(z * (xo - 30)) + ' ' + f(yb2 + 8) + 'L' + f(z * lerp(144, xo - 42, .5)) + ' ' + f(yb2 - 6) + 'L' + z * 132 + ' ' + f(yb2 + 10) + 'Q' + z * 122 + ' ' + f(yb2 - 50) + ' ' + z * 104 + ' -140Z';
    g += P(d, C.hr, INK, 3.2) + P('M' + z * 124 + ' -140Q' + z * 144 + ' ' + f(yb2 - 70) + ' ' + z * 140 + ' ' + f(yb2 - 14) + 'M' + z * 134 + ' -150Q' + f(z * (xo - 8)) + ' ' + f(yb2 - 80) + ' ' + f(z * (xo - 16)) + ' ' + f(yb2 - 20), '', C.hl, 4); }
  // فوق: قوس بخصل، الارتفاع h
  var H = lerp(66, 205, h), N = 8, pts = [], sway = 3 * Math.sin(t * 2) * h; for (i = 0; i <= N; i++) { var an = Math.PI * (1 - i / N), bump = 1 + (h > .15 ? .1 * h * Math.sin(i * 2.1 + 1) : 0); pts.push([Math.cos(an) * lerp(158, 172, h) + (i > 0 && i < N ? 18 * h : 0) + sway * Math.sin(an), -142 - Math.sin(an) * H * bump * (1 + .1 * h * i / N)]); }
  d = 'M-152 -78L' + f(pts[0][0]) + ' ' + f(pts[0][1]); for (i = 1; i <= N; i++) { var A = pts[i - 1], B = pts[i], mx = (A[0] + B[0]) / 2, m2 = (A[1] + B[1]) / 2, r = 10 + 13 * h; d += 'Q' + f(mx + mx * r / 170 + 8 * h) + ' ' + f(m2 - r * Math.max(.2, -(m2 + 142) / H)) + ' ' + f(B[0]) + ' ' + f(B[1]); }
  d += 'L152 -78Q146 -112 118 -134Q60 -152 0 -146Q-70 -140 -118 -128Q-146 -110 -152 -78Z'; g += P(d, C.hr, INK, 3.4);
  for (i = 0; i < 9; i++) { var bx = -116 + i * 29, a1 = Math.PI * (1 - (i + 1) / 10), ex = Math.cos(a1) * 140 + 16 * h, ey = -142 - Math.sin(a1) * H * .82; g += P('M' + bx + ' -152Q' + f(bx - 14 - 10 * h) + ' ' + f((ey - 152) / 2) + ' ' + f(ex) + ' ' + f(ey), '', i % 3 ? C.hl : INK, i % 3 ? 4 : 2.6); }
  // قُصّة نازلة على الجبهة (بتتزق على الجنب مع fr)
  if (fr > .03) { var by = lerp(-140, -36, fr), n = 7; d = 'M-136 -124'; for (i = 0; i < n; i++) { var x0 = -136 + i * 272 / n, x1 = x0 + 272 / n; d += 'Q' + f(x0 - 2) + ' ' + f(by - 34) + ' ' + f((x0 + x1) / 2 + 10) + ' ' + f(by + 9 * Math.sin(i * 2.3)) + 'Q' + f(x1 + 4) + ' ' + f(by - 30) + ' ' + f(x1) + ' ' + f(lerp(-140, by - 42, .7)); } g += P(d + 'L138 -128Q100 -196 0 -196T-136 -124Z', C.hr, INK, 3) + P('M-138 -130Q0 -206 138 -130L120 -150Q0 -216 -120 -150Z', C.hr, 'none', 0); for (i = 0; i < 6; i++) g += P('M' + (-104 + i * 41) + ' -168Q' + (-116 + i * 42) + ' ' + f(by - 60) + ' ' + (-100 + i * 41) + ' ' + f(by - 22), '', C.hl, 4); }
  return G(x, y, s, g + (o.over || ''), o.rot);
}
// ── محل الحلاقة: حيطة، مراية بلمبات، رف ──
function shop(t, c, o) {
  o = o || {}; var s = bgc(c || '#efe3c6'), i;
  s += R(24, 74, 492, 640, INK, 60) + R(14, 64, 492, 640, '#b9845a', 60) + R(14, 64, 492, 640, 'url(#hatchD)', 60) + R(46, 96, 428, 576, o.m || '#dfe8e4', 40) + P('M90 380L250 130M110 440L330 120', '', '#fff', 14, ' opacity=".6"');
  for (i = 0; i < 6; i++) [30, 490].forEach(function (x) { var on_ = .75 + .25 * Math.sin(t * 3 + i * 2 + x); s += E(x, 150 + i * 94, 34, 34, 'url(#sun)', .7 * on_) + E(x, 150 + i * 94, 12, 12, '#ffe7a3'); });
  return s;
}
function ring(x, y, a, b, t, k, c) { return k <= 0 ? '' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(lerp(1.5, 1, ease(k / .3))) + ')" opacity="' + f(clamp(k / .2)) + '"><ellipse rx="' + a + '" ry="' + b + '" fill="none" stroke="' + INK + '" stroke-width="10"/><ellipse rx="' + a + '" ry="' + b + '" fill="none" stroke="' + (c || RED) + '" stroke-width="6" stroke-dasharray="16 10" stroke-dashoffset="' + f(-t * 40) + '"/></g>'; }
function scissors(x, y, s, a, r) { var b = function (d) { return '<g transform="rotate(' + f(d * a) + ')">' + P('M' + -d * 9 + ' 6L' + d * 7 + ' -128L' + d * 12 + ' 4Z', '#cfd6d8', INK, 3) + P('M0 0Q' + -d * 10 + ' 40 ' + -d * 26 + ' 58', '', INK, 17) + P('M0 0Q' + -d * 10 + ' 40 ' + -d * 26 + ' 58', '', RED, 10) + E(-d * 36, 84, 25, 32, 'none', 1, ' stroke="#2a2622" stroke-width="16"') + E(-d * 36, 84, 25, 32, 'none', 1, ' stroke="#c4532c" stroke-width="9.5"') + '</g>'; }; return G(x, y, s, b(1) + b(-1) + E(0, 0, 7, 7, '#f3cf7a'), r); }
function comb(x, y, s, r) { var g = R(-100, -18, 200, 28, BLU, 9, ' stroke="#2a2622" stroke-width="3"'); for (var i = 0; i < 17; i++) g += P('M' + (-90 + i * 11.2) + ' 10V54', '', INK, 6.5) + P('M' + (-90 + i * 11.2) + ' 8V52', '', BLU, 3.6); return G(x, y, s, g, r); }
// مكنة حلاقة في إيد: السنون فوق عند (0,0)
function clipper(x, y, s, r, t) { var j = 2 * Math.sin(t * 90), g = limb('M150 330Q70 260 30 170', 92, SK), i; g += P('M-36 24L-42 220Q0 246 42 220L36 24Z', '#3d4a5c', INK, 3.4) + P('M10 30L14 226Q36 226 42 218L36 24Z', 'url(#hatchD)') + R(-10, 70, 20, 44, RED, 8) + P('M-40 26L-34 0H34L40 26Z', '#cfd6d8', INK, 3); for (i = 0; i < 9; i++) g += P('M' + f(-30 + i * 7.5 + j) + ' 0v-14', '', INK, 3.4); [130, 160, 190].forEach(function (y, k) { g += limb('M58 ' + (y + 26) + 'Q30 ' + (y - 6) + ' -36 ' + (y + 2), 27, SK); }); return G(x, y, s, g, r); }
function bits(x, y, t, k, c, n) { var s = ''; for (var i = 0; i < (n || 12); i++) { var p = (t * 1.1 + hash(i)) % 1; s += G(x + 90 * (hash(i + 5) - .5) + 30 * p * (hash(i) - .5), y + 280 * p * p + 10, 1, P('M-8 0Q0 -7 9 2', '', c, 4.5), 360 * hash(i + 2) + 200 * p, k * (1 - p)); } return s; }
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
    var ph = limb('M250 620Q190 420 118 300', 120, SK) + R(-163, -262, 336, 610, INK, 40) + R(-170, -270, 336, 610, '#3d4a5c', 40) + '<clipPath id="ph"><rect x="-150" y="-238" width="296" height="546" rx="20"/></clipPath><g clip-path="url(#ph)">' + R(-150, -238, 296, 546, '#c9dbe0') + E(-2, 0, 200, 240, 'url(#sun)', .8) + head(-2, 56, .82, t, 'sn', { h: .95, side: 0, mood: 'smile', nose: .4 }) + R(-150, 250, 296, 60, '#f8f2e4') + G(-112, 279, .55, P('M0 22C-46 -8 -26 -38 0 -16C26 -38 46 -8 0 22Z', RED)) + P('M-70 272H60M-70 288H10', '', '#a89c84', 6) + '</g>' + E(-2, -252, 5, 5, '#111');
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
  s += head(CX, 590, 1.14, t, 'bn', { h: lerp(0, .95, k) + ov, side: .15, cape: 1, mood: b > 0 ? 'smile' : k > .4 ? 'calm' : 'worry', look: k < .3 ? [0, 6] : [0, -5] });
  s += ring(CX, 640, 96, 82, t, a > 0 ? 0 : u - .1) ;
  if (a > 0 && b < .2) s += arr(70, 330 - 8 * Math.sin(t * 7), 0, 110, GRN, 1.05) + arr(470, 330 - 8 * Math.sin(t * 7), 0, 110, GRN, 1.05);
  if (b < 0) s += tag(CX, 890, 'BIG NOSE', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'VOLUME + HEIGHT', GRN, a);
  else { var w = Math.max(0, b); s += G(CX, 896, pop(b) * .76, scale(0, 0, 1, lerp(17, 0, ease((b - .1) / .6)) + 5 * Math.sin(w * 8) * Math.exp(-w * 2.4), WHO.bn)) + check(462, 250, 1.1, W(2, 12, t)); }
  return s;
});
// 3: أنف صغير ← أوطى
shot(3, camPush(CX, CY - 10, 1, 1.04), function (u, d, t) {
  var k = ease((W(3, 2, t)) / .7), a = W(3, 2, t), s = shop(t, '#dfe6da'), top = lerp(590 - 1.14 * 365, 590 - 1.14 * 215, k);
  s += head(CX, 590, 1.14, t, 'sn', { h: lerp(1, .06, k), side: .35, cape: 1, mood: k > .7 ? 'smile' : 'worry', look: k < .3 ? [0, 5] : [0, 0] });
  s += ring(CX, 598, 50, 48, t, a > 0 ? 0 : u - .05);
  if (a > 0) s += P('M90 ' + f(590 - 1.14 * 365) + 'H450', '', RED, 4, ' stroke-dasharray="10 9"') + G(0, 0, 1, arr(150, top - 96, 180, 74, GRN, 1) + arr(390, top - 96, 180, 74, GRN, 1));
  return s + tag(CX, 890, 'SMALL NOSE', RED, a > 0 ? 0 : u - .05, 32) + bot(890, 'LOWER TOP', GRN, W(3, 4, t));
});
// 4: ودان كبيرة ← الجوانب تغطي أول الودن
shot(4, camPush(CX, CY + 10, 1.02, 1.06), function (u, d, t) {
  var k = ease((W(4, 4, t) + .1) / .8), a = W(4, 2, t), s = shop(t, '#e6e3cb'), up = W(4, 5, t) - .1;
  s += head(CX, 590, 1.06, t, 'be', { h: .28, side: lerp(0, 1, k), cape: 1, wig: 1 - k, mood: k > .8 ? 'smile' : 'worry', look: [k > .3 ? 0 : 10 * Math.sin(t * 7), 0] });
  if (a < 0) s += ring(74, 582, 66, 112, t, u - .1) + ring(466, 582, 66, 112, t, u - .1);
  if (a > .1 && k < 1) s += arr(58, 360 + 60 * k, 180, 70, GRN, .95) + arr(482, 360 + 60 * k, 180, 70, GRN, .95);
  return s + label(462, 548, 420, 404, 'covered', '#5f7a30', up * 2.4) + label(466, 612, 418, 752, 'visible', '#46698a', (up - .25) * 2.4) + tag(CX, 890, 'BIG EARS', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'LONGER SIDES', GRN, W(4, 4, t));
});
// 5: ودان صغيرة ← قصّر الجوانب
shot(5, camPush(CX, CY, 1.02, 1.07), function (u, d, t) {
  var a = W(5, 2, t), k = ease(a / .85), s = shop(t, '#f0dcc6'), y = lerp(640, 420, k), out = ease((W(5, 7, t) - .05) / .3);
  s += head(CX, 590, 1.14, t, 'se', { h: .42, side: lerp(1, 0, k), cape: 1, mood: k > .8 ? 'smile' : 'calm' });
  if (a > -.3 && out < 1) s += bits(90, y, t, 1 - out, WHO.se.hr) + bits(450, y, t + .4, 1 - out, WHO.se.hr) + clipper(lerp(600, 462, ease((a + .3) / .3)) + 180 * out, y, .95, -8, t);
  if (a < 0) s += ring(CX - 178, 588, 44, 66, t, u - .1) + ring(CX + 178, 588, 44, 66, t, u - .1);
  var z = W(5, 5, t); return s + star(88, 500, 1.2, (z - .1) / .6) + star(454, 480, 1.2, (z - .25) / .6) + tag(CX, 890, 'SMALL EARS', RED, a > 0 ? 0 : u - .1, 32) + bot(890, 'SHORT SIDES', GRN, W(5, 3, t));
});
// 6: حواجب تقيلة ← الجبهة مكشوفة
shot(6, camPush(CX, CY - 5, 1.02, 1.06), function (u, d, t) {
  var a = W(6, 2, t), k = ease((a - .15) / .8), z = W(6, 9, t), s = shop(t, '#ead9d0'), bp = z > 0 ? Math.abs(Math.sin(z * 7)) * Math.exp(-z * 1.6) : 0, i;
  s += head(CX, 590, 1.14, t, 'tb', { h: lerp(.25, .6, k), side: .15, fr: 1 - k, cape: 1, bpop: bp, mood: z > 0 ? 'smile' : k > .5 ? 'calm' : 'worry' });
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
