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
