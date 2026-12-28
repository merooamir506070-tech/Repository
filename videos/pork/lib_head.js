// رؤوس الشخصيات من فيديو haircut، معزولة جوه HR
var HR = (function () {
var LN = window.TIMING.lines, SH = [];
function L(i) { return i >= LN.length ? window.TIMING.duration + 1.5 : Math.max(0, LN[i].start - 0.08); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function lerp(a, b, k) { return a + (b - a) * k; }
function pop(u) { return u <= 0 ? 0 : u < .22 ? 1.12 * ease(u / .22) : u < .36 ? lerp(1.12, 1, (u - .22) / .14) : 1; }
function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function f(n) { return (+n).toFixed(1); }
var INK = '#2a2622'; function ink(fl, ex, w) { return /^url\(#(gas|sun|vig|mD|mN|hatch|grid|wat)/.test(fl) || !/^url/.test(fl) || /stroke|opacity|filter/.test(ex || '') ? '' : ' stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round"'; }
function hx(tag) { return tag + tag.replace(/fill="[^"]*"/, 'fill="url(#hatchD)"').replace(/stroke="[^"]*"/, 'stroke="none"'); }
function G(x, y, s, inner, r, o) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r || 0) + ') scale(' + (+s).toFixed(3) + ')"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + '>' + inner + '</g>'; }
function P(d, fill, st, sw, ex) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : ink(fill || '', ex)) + (ex || '') + '/>'; }
function E(x, y, a, b, fill, o, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="' + fill + '"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + ink(fill, ex) + (ex || '') + '/>'; }
function R(x, y, w, h, fill, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + ink(fill, ex) + (ex || '') + '/>'; }
function lg(id, a, vert) { return '<linearGradient id="' + id + '" x2="' + (vert ? 0 : 1) + '" y2="' + (vert ? 1 : 0) + '">' + stops(a) + '</linearGradient>'; }
function rg(id, a, fx, fy) { return '<radialGradient id="' + id + '" fx="' + (fx || .5) + '" fy="' + (fy || .5) + '">' + stops(a) + '</radialGradient>'; }
function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>'; }).join(''); }
var DEFS = '<defs><linearGradient id="bg"><stop stop-color="#7f9a4a"/></linearGradient><linearGradient id="bp"><stop stop-color="#8a78a8"/></linearGradient><linearGradient id="bo"><stop stop-color="#d08a4e"/></linearGradient><linearGradient id="tD"><stop stop-color="#d98c84"/></linearGradient><linearGradient id="tN"><stop stop-color="#a97f96"/></linearGradient><linearGradient id="tX"><stop stop-color="#b3a097"/></linearGradient><linearGradient id="mD"><stop stop-color="#f0dccb"/></linearGradient><linearGradient id="mN"><stop stop-color="#a9a6b8"/></linearGradient><linearGradient id="pD"><stop stop-color="#e2a69a"/></linearGradient><linearGradient id="pN"><stop stop-color="#a5849c"/></linearGradient><linearGradient id="chr"><stop stop-color="#c3c8c8"/></linearGradient><linearGradient id="chv"><stop stop-color="#c3c8c8"/></linearGradient><linearGradient id="skn"><stop stop-color="#e0ab8c"/></linearGradient><linearGradient id="skN"><stop stop-color="#b39aa8"/></linearGradient><linearGradient id="tooth"><stop stop-color="#f8f3e6"/></linearGradient><linearGradient id="gum"><stop stop-color="#dc968c"/></linearGradient><linearGradient id="egg"><stop stop-color="#f4ead6"/></linearGradient><linearGradient id="ball"><stop stop-color="#cfd2d6"/></linearGradient><linearGradient id="room"><stop stop-color="#f0dfbd"/></linearGradient><linearGradient id="roomN"><stop stop-color="#6d7490"/></linearGradient><linearGradient id="pil"><stop stop-color="#f8f4e8"/></linearGradient><linearGradient id="pilN"><stop stop-color="#b4b7cc"/></linearGradient><linearGradient id="bla"><stop stop-color="#6d93b3"/></linearGradient><linearGradient id="blaN"><stop stop-color="#4d6283"/></linearGradient>' + rg('gas', [[0, '#a9b83e', .8], [.55, '#a9b83e', .42], [1, '#a9b83e', 0]]) + lg('wat', [[0, '#a9cfe0', .8], [1, '#6fa3c4', .6]], 1) + rg('sun', [[0, '#ffdf93', .9], [.45, '#ffd37a', .4], [1, '#ffd37a', 0]]) + '</defs>';
// gas cloud
function gas(x, y, s, t, k, n) { var o = ''; n = n || 9; for (var i = 0; i < n; i++) { var a = hash(i) * 6.28 + t * .25 * (i % 2 ? 1 : -1), r = 70 * hash(i + 20); o += E(Math.cos(a) * r * 1.35, Math.sin(a) * r + Math.sin(t * 1.4 + i) * 8, 62 + 38 * hash(i + 5), 54 + 30 * hash(i + 9), 'url(#gas)'); } return G(x, y, s, o, 0, k); }
// bacterium: type 0 rod green, 1 round purple, 2 orange rod
function bact(x, y, s, ty, t, sd, o) {
  o = o || {}; var fill = ['url(#bg)', 'url(#bp)', 'url(#bo)'][ty], col = INK, a = ty == 1 ? 21 : 32, b = ty == 1 ? 21 : 19, g = '', n = 11;
  for (var i = 0; i < n; i++) { var q = i / n * 6.283 + .2, w = Math.sin(t * 7 + i + sd) * 4, cx = Math.cos(q), cy = Math.sin(q); g += P('M' + f(cx * a * .9) + ' ' + f(cy * b * .9) + 'Q' + f(cx * (a + 7) + w) + ' ' + f(cy * (b + 7)) + ' ' + f(cx * (a + 13) - w) + ' ' + f(cy * (b + 13) + w), '', col, 1.8); }
  g += ty == 1 ? E(0, 0, a, b, fill) + E(0, 0, a, b, 'url(#hatchD)') : R(-a, -b, a * 2, b * 2, fill, b) + R(-a, -b, a * 2, b * 2, 'url(#hatchD)', b);
  g += E(-a * .3, -b * .55, a * .38, b * .17, '#fff', .55);
  if (o.face) { var bl = (t * .7 + sd * .37) % 1 < .06 ? .15 : 1; g += E(-8, -2, 5, 6 * bl, '#fff') + E(9, -2, 5, 6 * bl, '#fff') + E(-7, -1, 2.6, 3.2 * bl, '#1a1020') + E(10, -1, 2.6, 3.2 * bl, '#1a1020') + (o.eat != null ? E(1, 9, 6, 1.5 + 5 * o.eat, '#3a0d22') : P('M-6 7Q1 14 8 7', '', '#1a1020', 2.2)); }
  else for (i = 0; i < 3; i++) g += E(-10 + i * 10, 4 * (i % 2 ? 1 : -1), 2.6, 2.6, '#0003');
  return G(x, y, s, g, o.r || 0);
}
// tongue landscape inside the mouth
function surf(x, t) { return 640 + 20 * Math.sin(x / 105 + 1) + 9 * Math.sin(x / 47) + 3 * Math.sin(t * 1.2 + x / 90); }
function path(fn, t, off) { var d = ''; for (var x = -120; x <= 660; x += 15) d += (d ? 'L' : 'M') + x + ' ' + f(fn(x, t) + (off || 0)); return d; }
// n: 0 day .. 1 night, water: layer height, dry: 0..1
function mouth(t, n, dry) {
  var s = R(-120, -120, 780, 1200, 'url(#mD)') + R(-120, -120, 780, 1200, 'url(#mN)', 0, ' opacity="' + f(n) + '"');
  var pal = 'M-120 -120H660V150Q520 215 270 190T-120 175Z'; s += R(-120, -120, 780, 1200, 'url(#grid)', 0, ' opacity=".55"') + P(pal, 'url(#pD)') + P(pal, 'url(#pN)', 0, 0, ' opacity="' + f(n) + '"');
  for (var i = 0; i < 9; i++) s += P('M' + (-60 + i * 78) + ' ' + f(172 + 9 * Math.sin(i)) + 'q36 -34 72 0', '', '#fff', 5, ' opacity=".09"');
  for (i = 0; i < 14; i++) s += E((hash(i) * 700 + t * 9 * (hash(i + 4) - .4) + 700) % 700 - 80, 230 + hash(i + 2) * 370 + Math.sin(t + i) * 8, 1.5 + 2.5 * hash(i + 8), 1.5 + 2.5 * hash(i + 8), n > .5 ? '#5f5a78' : '#c98a78', .5);
  var pp = ''; for (var x = -110; x < 650; x += 19) { var h = 17 + 11 * hash(x), y = surf(x, t); pp += P('M' + f(x - 7) + ' ' + f(y + 8) + 'V' + f(y - h + 8) + 'a7 8 0 0 1 14 0V' + f(y + 8) + 'Z', ''); }
  var body = path(surf, t) + 'V1080H-120Z';
  s += '<g fill="#eab0a4" stroke="#2a2622" stroke-width="2">' + pp.replace(/fill="none"/g, '') + '</g>' + (n > 0 ? '<g fill="#bd94a9" stroke="#2a2622" stroke-width="2" opacity="' + f(n) + '">' + pp.replace(/fill="none"/g, '') + '</g>' : '');
  s += P(body, 'url(#tD)') + P(body, 'url(#tN)', 0, 0, ' opacity="' + f(n) + '"') + (dry ? P(body, 'url(#tX)', 0, 0, ' opacity="' + f(dry) + '"') : '') + '<path d="' + body + '" fill="url(#hatchD)"/>';
  if (dry) [40, 190, 330, 480].forEach(function (x, i) { var y = surf(x, t); s += P('M' + x + ' ' + f(y + 3) + 'l14 34l-16 26l20 38m-4 -64l24 20', '', '#2c0f1e', 4, ' opacity="' + f(dry) + '"'); });
  return s;
}
function water(t, h) { if (h < 1) return ''; function top(x) { return surf(x, t) - h - 7 * Math.sin(x / 60 - t * 3) * Math.min(1, h / 30); } var d = path(top, t), b = ''; for (var x = 660; x >= -120; x -= 15) b += 'L' + x + ' ' + f(surf(x, t) + 5); var s = P(d + b + 'Z', 'url(#wat)') + P(d, '', INK, 2.6); for (var i = 0; i < 7; i++) { var q = (i * 120 + t * 130) % 780 - 120, y = surf(q, t) - h * .45; s += P('M' + f(q) + ' ' + f(y) + 'q25 -9 60 2', '', '#fff', 3, ' opacity=".55"'); } return s; }
function colony(t, n, sd, bounce, slide) { var s = ''; for (var i = 0; i < n; i++) { var x = -60 + 660 * hash(i * 3 + sd) + (slide || 0) * (1 + hash(i)), y = surf(x, t) - 14 - 26 * hash(i + 40) * Math.min(1, n / 40); if (x > 700) continue; s += bact(x, y - (bounce ? Math.abs(Math.sin(t * 6 + i)) * bounce : 0), .62 + .4 * hash(i + 11), i % 5 == 4 ? 2 : i % 2, t, i, { r: 30 * (hash(i + 6) - .5), face: !!bounce }); } return s; }
// shower head on the palate; k = flow 0..1
function shower(x, t, k, to) {
  var s = ''; for (var i = 0; i < 46; i++) { if (hash(i + 60) > k) continue; var p = (t * 1.7 + hash(i)) % 1, dx = (i % 12 - 5.5) * 15, y0 = 352, y1 = to - 12; s += P('M' + f(x + dx * (1 + p * .5)) + ' ' + f(lerp(y0, y1, p)) + 'l' + f(dx * .03) + ' 26', '', '#4a86ad', 3.4); }
  if (k > .3) for (i = 0; i < 12; i++) { p = (t * 2.2 + hash(i + 9)) % 1; s += E(x + (i - 5.5) * 24 + (i - 5.5) * p * 8, to - 10 - 46 * p * (1 - p) * 2.4, 5, 5, '#6fa3c4', 1 - p); }
  return s + R(x - 11, 150, 22, 130, 'url(#chr)') + E(x, 180, 34, 12, 'url(#chv)') + P('M' + (x - 26) + ' 278h52l62 52h-176Z', 'url(#chr)') + R(x - 94, 328, 188, 22, 'url(#chr)', 10) + [0,1,2,3,4,5,6,7,8].map(function (j) { return E(x - 76 + j * 19, 345, 4, 3, '#33404d'); }).join('') + E(x - 40, 300, 5, 16, '#fff', .6);
}
function valve(x, y, a) { var s = ''; for (var i = 0; i < 4; i++) s += G(0, 0, 1, R(-7, -40, 14, 40, 'url(#chr)', 7) + E(0, -42, 13, 13, 'url(#bp)'), i * 90); return R(x - 84, y - 9, 84, 18, 'url(#chv)', 4) + G(x, y, 1, s + E(0, 0, 17, 17, 'url(#chv)'), a); }
// face on a pillow, seen from the front. o: night, open 0..1, eyes 0..1
function face(x, y, s, t, o) {
  var N = o.night, sk = N ? 'url(#skN)' : 'url(#skn)', hair = N ? '#3a3648' : '#4a3427', hi = N ? '#5d5870' : '#7a5b45', ln = INK, op = o.open, g = '';
  g += E(-128, 6, 22, 34, sk) + E(128, 6, 22, 34, sk) + P('M-70 100L-62 210H62L70 100Z', N ? '#9a8293' : '#cb9476', INK, 2.6);
  g += P('M-138 -20Q-160 -190 0 -196Q160 -190 138 -20Q120 -90 0 -96Q-120 -90 -138 -20Z', hair);
  var ch = 150 + 26 * op; g += P('M-124 -40Q-124 -150 0 -152Q124 -150 124 -40Q126 60 82 ' + f(ch - 34) + 'Q44 ' + f(ch) + ' 0 ' + f(ch) + 'Q-44 ' + f(ch) + ' -82 ' + f(ch - 34) + 'Q-126 60 -124 -40Z', sk) + P('M124 -40Q126 60 82 ' + f(ch - 34) + 'Q44 ' + f(ch) + ' 0 ' + f(ch) + 'Q70 ' + f(ch - 40) + ' 88 -40Z', 'url(#hatchD)');
  g += P('M-130 -30Q-140 -170 0 -178Q140 -170 130 -30Q112 -92 62 -112Q40 -84 -22 -110Q-60 -78 -96 -84Q-122 -66 -130 -30Z', hair) + P('M-90 -132Q-30 -166 50 -150M-70 -112Q-20 -140 40 -132', '', hi, 5) + P('M-20 -176q-10 -34 14 -44M16 -176q8 -26 34 -28', '', hair, 12);
  [-1, 1].forEach(function (d) { var ex = d * 52, e = o.eyes; g += P('M' + (ex - 28) + ' ' + f(-48 - 8 * op) + 'Q' + ex + ' ' + f(-66 - 8 * op) + ' ' + (ex + 28) + ' ' + f(-48 - 8 * op), '', hair, 9);
    if (e > .15) g += E(ex, -14, 21, 14 * e, '#fff') + E(ex, -12, 9, Math.min(9, 13 * e), '#4a2c1a') + E(ex + 3, -15, 3, 3, '#fff') + P('M' + (ex - 23) + ' -14Q' + ex + ' ' + f(-14 - 26 * e) + ' ' + (ex + 23) + ' -14', '', ln, 5);
    else g += P('M' + (ex - 24) + ' -16Q' + ex + ' 6 ' + (ex + 24) + ' -16', '', ln, 5) + P('M' + (ex - 18) + ' -7l-5 8M' + ex + ' -4v9M' + (ex + 18) + ' -7l5 8', '', ln, 3);
    g += E(d * 78, 36, 24, 14, N ? '#8a4f80' : '#ee7d62', .35); });
  g += P('M-6 -8Q-20 34 -14 40Q0 50 14 40', '', ln, 4.5);
  var mh = 6 + 46 * op, mw = 34 + 8 * op, my = 84 + 10 * op; g += E(0, my, mw + 7, mh + 8, N ? '#8d5f70' : '#c4675a', 1, ' stroke="#2a2622" stroke-width="2.6"') + E(0, my, mw, mh, '#4a2424');
  if (op > .3) g += P('M' + f(-mw * .72) + ' ' + f(my - mh * .66) + 'Q0 ' + f(my - mh * 1.2) + ' ' + f(mw * .72) + ' ' + f(my - mh * .66) + 'L' + f(mw * .6) + ' ' + f(my - mh * .4) + 'H' + f(-mw * .6) + 'Z', N ? '#aeb2e6' : '#fffaf0') + E(0, my + mh * .6, mw * .62, mh * .34, N ? '#8b5277' : '#e4767c');
  return G(x, y, s, g, (o.tilt || 0) + Math.sin(t * 1.3) * 1.2);
}
function bed(N, t) { var b = Math.sin(t * 1.6) * 6; return { back: P('M10 420Q-10 330 80 330Q270 300 460 330Q550 330 530 420Q560 620 500 690H40Q-20 620 10 420Z', N ? 'url(#pilN)' : 'url(#pil)') + P('M70 380Q50 460 80 560M470 380Q490 460 460 560', '', INK, 2.4), front: P('M-120 ' + f(770 + b) + 'Q90 ' + f(700 + b) + ' 270 ' + f(735 + b) + 'T660 ' + f(745 + b) + 'V1080H-120Z', N ? 'url(#blaN)' : 'url(#bla)') + P('M-120 ' + f(790 + b) + 'H660V1080H-120Z', 'url(#hatchD)') + P('M-120 ' + f(770 + b) + 'Q90 ' + f(700 + b) + ' 270 ' + f(735 + b) + 'T660 ' + f(745 + b) + 'v46Q450 ' + f(775 + b) + ' 270 ' + f(781 + b) + 'T-120 ' + f(816 + b) + 'Z', N ? '#c3c6d8' : '#f8f4e8', INK, 2.6) + P('M90 850Q120 920 100 1000M300 840Q280 910 320 990M450 850Q470 920 440 1000', '', INK, 2.4) }; }
function moon(x, y, s) { return E(x, y, 95 * s, 95 * s, 'url(#sun)', .4) + P('M' + (x + 12 * s) + ' ' + (y - 40 * s) + 'a42 42 0 1 0 28 62a34 34 0 0 1 -28 -62Z', '#f3dc98', INK, 2.6); }
function clock(x, y, s, t, h, ring) { var g = P('M-34 44l-14 20M34 44l14 20', '', INK, 7) + E(-30, -48, 19, 15, '#c4532c', 1, ' stroke="#2a2622" stroke-width="2.6" transform="rotate(-30 -30 -48)"') + E(30, -48, 19, 15, '#c4532c', 1, ' stroke="#2a2622" stroke-width="2.6" transform="rotate(30 30 -48)"') + E(0, 0, 57, 57, '#c4532c', 1, ' stroke="#2a2622" stroke-width="2.8"') + E(0, 0, 46, 46, '#f8f2e4', 1, ' stroke="#2a2622" stroke-width="2"') + G(0, 0, 1, P('M0 0V-24', '', '#2b1a30', 7), h * 30) + G(0, 0, 1, P('M0 0V-36', '', '#2b1a30', 4), h * 360) + E(0, 0, 5, 5, '#c43c4a'); return G(x, y, s, g, ring ? Math.sin(t * 45) * 7 : 0); }
function camPush(x, y, a, b) { return function (u, d) { return [x, y, lerp(a, b, ease(u / d))]; }; }
function shot(line, cam, draw) { SH.push({ line: line, a: L(line), cam: cam, draw: draw }); }

// part name with a pointer line
function label(px, py, lx, ly, text, col, k) { k = clamp(k); if (k <= 0) return ''; var w = text.length * 14.5 + 26, ex = lerp(px, lx, clamp(k * 1.7)), ey = lerp(py, ly, clamp(k * 1.7));
  return P('M' + f(px) + ' ' + f(py) + 'L' + f(ex) + ' ' + f(ey), '', INK, 2.4) + E(px, py, 5, 5, col, 1, ' stroke="#2a2622" stroke-width="1.6"') + (k > .5 ? G(lx, ly, pop((k - .5) * .8), R(-w / 2 + 3, -19, w, 42, INK, 8) + R(-w / 2, -22, w, 42, '#f8f2e4', 8, ' stroke="#2a2622" stroke-width="2.2"') + '<text y="8" text-anchor="middle" style="font:800 25px Noto Sans Arabic;fill:' + col + '">' + text + '</text>') : ''); }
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
// شخص واحد في الفيديو كله: نفس الألوان، والملامح بس اللي بتتغير (nose/ear/brow من 0 لـ1)
function ME(n, e, b) { return { sk: '#e6b391', sd: '#c98a6a', hr: '#33271f', hl: '#6d5647', top: '#3f7d86', nose: n, ear: e, brow: b }; }
var WHO = { a: ME(.4, .4, .35), bn: ME(1, .4, .35), sn: ME(0, .4, .35), be: ME(.4, 1, .35), se: ME(.4, 0, .35), tb: ME(.4, .4, 1), dummy: { sk: '#e9dfca', sd: '#c9b999', hr: '#8a6a4a', hl: '#c09a70', top: '#a89c84', nose: .4, ear: .4, brow: 0 } };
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
  if (!o.blank) {
  var yb, X, th, up, a, b, bw, lk = o.look || [3 * Math.sin(t * 1.1), 0], bp = o.bpop || 0;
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
  }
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
return { head: head, WHO: WHO, defs: DEFS }; })();
