// ===== drawings for this video =====
var SW = ' stroke="#2a2622" stroke-width="2.6" stroke-linejoin="round"', CID = 0;
function T(x, y, s, txt, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 900) + ' ' + s + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + txt + '</text>'; }
function clip(shape, inner) { var id = 'c' + (++CID % 400); return '<clipPath id="' + id + '">' + shape + '</clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function star(x, y, s) { return G(x, y, s, P('M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z', '#ffe9a8', INK, 2)); }
function cross(x, y, s, k) { k = pop(k); return k ? G(x, y, s * k, P('M-34 -34L34 34M34 -34L-34 34', '', INK, 20) + P('M-34 -34L34 34M34 -34L-34 34', '', '#d93a2b', 13)) : ''; }
function paper(c) { return R(-120, -120, 780, 1300, c) + R(-120, -120, 780, 1300, 'url(#grid)', 0, ' opacity=".5"'); }
function table(y, c) { return R(-120, y, 780, 700, c || '#b98a5c') + P('M-120 ' + y + 'H660', '', INK, 3) + [40, 95, 160, 230].map(function (q, i) { return P('M-120 ' + (y + q) + 'Q' + (120 + i * 70) + ' ' + (y + q - 12) + ' 660 ' + (y + q + 6), '', '#8f6538', 2.4); }).join('') + R(-120, y, 780, 700, 'url(#hatchD)', 0, ' opacity=".5"'); }
function dropW(x, y, s, c) { return G(x, y, s, P('M0 -26C12 -8 19 2 19 12A19 19 0 0 1 -19 12C-19 2 -12 -8 0 -26Z', c || '#7fb2d2', INK, 2.4) + E(-6, 10, 4, 7, '#fff', .7)); }
function steam(x, y, w, h, t, o, n) { var s = ''; n = n || 5; for (var i = 0; i < n; i++) { var p = (t * .45 + i / n) % 1, X = x + (i - (n - 1) / 2) * w / n; s += P('M' + f(X) + ' ' + f(y - h * p) + 'q18 -20 0 -42t0 -42', '', '#fffdf5', 9, ' opacity="' + f(o * Math.sin(p * 3.14) * .9) + '"') + P('M' + f(X) + ' ' + f(y - h * p) + 'q18 -20 0 -42t0 -42', '', '#8b8578', 2.2, ' opacity="' + f(o * Math.sin(p * 3.14)) + '"'); } return s; }

// open mouth from the front, tongue out. o: coat 0..1, cut (coat only below this y), left (coat behind the scraper), wet
var TG = 'M152 500Q158 412 214 414Q250 402 270 414Q290 402 326 414Q382 412 388 500Q432 610 420 730Q400 884 270 886Q140 884 120 730Q108 610 152 500Z';
function tongue(t, o) {
  var c = o.coat == null ? 1 : o.coat, cut = o.cut || 0, s = o.bare ? '' : paper('#e0ab8c'), i, x, y;
  if (!o.bare)
  s += P('M-120 640Q60 1010 270 1010T660 640V1300H-120Z', '#d39a7b') + P('M-120 640Q60 1010 270 1010T660 640V1300H-120Z', 'url(#hatchD)');
  if (!o.bare) s += P('M205 148Q212 186 242 176Q270 200 298 176Q328 186 335 148', '', INK, 3.4) + E(236, 160, 12, 6, '#9c6149') + E(304, 160, 12, 6, '#9c6149') + P('M254 200Q250 226 240 240M286 200Q290 226 300 240', '', '#b57c60', 3);
  // lips
  s += P('M22 440Q90 262 196 244Q240 238 270 262Q300 238 344 244Q450 262 518 440Q470 690 270 700Q70 690 22 440Z', '#cd6a62', INK, 3.4);
  s += P('M22 440Q90 262 196 244Q240 238 270 262Q300 238 344 244Q450 262 518 440Q470 690 270 700Q70 690 22 440Z', 'url(#hatchD)');
  for (i = 0; i < 13; i++) { x = 92 + i * 30; var q = Math.abs(x - 270) / 200; s += P('M' + x + ' ' + f(272 + 88 * q * q) + 'q' + f((x - 270) * -.03) + ' 14 ' + f((x - 270) * -.05) + ' 28', '', '#a34a46', 2.2); }
  var cav = 'M68 438Q130 316 270 312Q410 316 472 438Q430 640 270 644Q110 640 68 438Z';
  s += P(cav, '#4a1f24', INK, 3) + clip('<path d="' + cav + '"/>', E(270, 470, 150, 96, '#6b2b30') + P('M258 330h24q8 60 -12 78q-20 -18 -12 -78Z', '#b8575a', INK, 2.4) + [-3, -2, -1, 0, 1, 2].map(function (k) { var w = Math.abs(k + .5) < 1 ? 56 : 48, X = 270 + (k + .5) * 54; return R(X - w / 2, 296 + 7 * (k + .5) * (k + .5), w, 62, '#f8f3e6', 14, SW) + E(X - 12, 326 + 7 * (k + .5) * (k + .5), 4, 14, '#fff', .9); }).join(''));
  // tongue body
  s += P(TG, '#de8580', INK, 3.4);
  var b = P(TG, 'url(#hatchD)', 0, 0, ' opacity=".6"');
  if (c > 0) { // white layer
    var cl = '', body = P('M170 430Q270 402 370 430Q404 600 388 730Q360 850 270 854Q180 850 152 730Q136 600 170 430Z', '#f4eee0', 0, 0, ' opacity="' + f(c) + '"');
    for (i = 0; i < 90; i++) { var a = i / 90 * 6.283; body += E(270 + Math.cos(a) * (116 + 14 * hash(i)), 640 + Math.sin(a) * (212 + 12 * hash(i + 7)), 7 + 9 * hash(i + 3), 7 + 8 * hash(i + 5), '#f4eee0', .95 * c); }
    for (i = 0; i < 90; i++) body += E(165 + 210 * hash(i + 100), 440 + 400 * hash(i + 200), 3 + 5 * hash(i), 2.5 + 3 * hash(i + 9), ['#fffdf6', '#d8cdb2', '#e6d9b4'][i % 3], c);
    b += cut ? clip('<rect x="-100" y="' + f(cut) + '" width="800" height="900"/>', body) : body;
  }
  for (i = 0; i < 120; i++) { x = 135 + 270 * hash(i + 31); y = 440 + 420 * hash(i + 61); b += E(x, y, 3.4, 3, i % 4 ? '#c9605f' : '#f0a7a0', (i % 4 ? .55 : .8) * (1 - .55 * c)); }
  b += P('M270 450Q262 640 270 820', '', '#a8474c', 5, ' opacity="' + f(.75 - .35 * c) + '"');
  if (o.wet) { for (i = 0; i < 7; i++) { var p = (t * .5 + hash(i)) % 1; b += dropW(160 + 220 * hash(i + 4), 440 + 420 * p, .7 + .4 * hash(i), '#a9d2e6').replace('<g ', '<g opacity="' + f(o.wet * Math.sin(p * 3.14)) + '" '); } b += P('M160 480Q140 620 160 760', '', '#fff', 9, ' opacity="' + f(.7 * o.wet) + '"'); }
  return s + clip('<path d="' + TG + '"/>', b) + P(TG, '', INK, 3.4) + P('M176 520Q156 620 168 720', '', '#fff', 7, ' opacity=".4"');
}
// wire scraper lying across the tongue at height y, m = scraped gunk 0..1
function scraper(y, m, t) {
  var s = '', i, w = 'M112 0Q270 34 428 0Q470 -14 478 50L520 640M112 0Q70 -14 62 50L20 640';
  for (i = 0; i < 26 * m; i++) s += E(146 + 248 * hash(i + 3), 24 + 26 * hash(i + 8) * m - 8 * Math.abs(hash(i + 3) - .5), 10 + 10 * hash(i + 1), 8 + 7 * hash(i + 2), i % 3 ? '#f8f3e4' : '#e2d6b6', 1, ' stroke="#2a2622" stroke-width="1.8"');
  return G(0, y, 1, s + P(w, '', INK, 19) + P(w, '', '#c3cacb', 13) + P('M130 -1Q270 30 410 -1', '', '#fff', 3.4));
}
function calendar(x, y, s, big, small, flip) { return G(x, y, s, R(-50, -44, 100, 100, INK, 10) + R(-54, -50, 100, 100, '#f8f2e4', 10, SW) + P('M-54 -22V-40a10 10 0 0 1 10 -10H36a10 10 0 0 1 10 10V-22Z', '#c4532c', INK, 2.6) + P('M-32 -60v18M24 -60v18', '', INK, 6) + G(-4, 0, 1, T(0, -6 + 0, 1, '') + T(0, 33, 34, big) + T(0, -28, 15, small, '#fff')), 6 * Math.sin((flip || 0) * 20) * Math.exp(-3 * (flip || 0))); }

// cells, crumbs
function cellD(x, y, s, r) { return G(x, y, s, P('M-38 -4Q-30 -26 -4 -22Q28 -30 38 -6Q42 18 14 22Q-22 30 -38 -4Z', '#f1e3d2', INK, 2.4) + E(2, 0, 11, 8, '#a8627c', 1, ' stroke="#2a2622" stroke-width="1.6"') + P('M-26 -4q6 -8 12 -8M20 10q8 -2 8 -8', '', '#b99f88', 2), r); }
// the bumps (papillae) close up. o: fill 0..1 (what is stuck), more 0..1, dry, wat (level 0..1), wash 0..1, drop
var GAP = [0, 1, 2, 3, 4].map(function (g) { return -67 + g * 135; });
var JUNK = []; (function () { for (var lay = 0; lay < 9; lay++) for (var g = 0; g < 5; g++) { var n = g * 9 + lay; JUNK.push({ g: g, lay: lay, x: GAP[g] + 40 * (hash(n + 2) - .5) + (lay % 2 ? 15 : -15), y: 770 - lay * 40, k: (lay + g * .15) / 9, ty: (n * 7 + lay) % 5, r: 60 * (hash(n) - .5) }); } })();
function bump(x, y, h, w, c, c2, dry) { return P('M' + (x - w) + ' ' + y + 'Q' + (x - w * .95) + ' ' + (y - h * .55) + ' ' + (x - w * .45) + ' ' + (y - h * .88) + 'Q' + x + ' ' + (y - h * 1.08) + ' ' + (x + w * .45) + ' ' + (y - h * .88) + 'Q' + (x + w * .95) + ' ' + (y - h * .55) + ' ' + (x + w) + ' ' + y + 'Z', c, INK, 3) + P('M' + (x + w * .1) + ' ' + y + 'Q' + (x + w * .5) + ' ' + (y - h * .5) + ' ' + (x + w * .2) + ' ' + (y - h * .9) + 'Q' + (x + w * .95) + ' ' + (y - h * .7) + ' ' + (x + w) + ' ' + y + 'Z', 'url(#hatchD)') + P('M' + (x - w * .55) + ' ' + (y - h * .3) + 'Q' + (x - w * .55) + ' ' + (y - h * .6) + ' ' + (x - w * .25) + ' ' + (y - h * .82), '', c2, 7) + (dry ? P('M' + (x - 6) + ' ' + (y - h * .7) + 'l12 26l-14 20l12 30M' + (x + 12) + ' ' + (y - h * .35) + 'l-12 22l10 18', '', '#6b3030', 3.4, ' opacity="' + f(dry) + '"') : ''); }
function bumps(t, o) {
  var D = o.dry || 0, i, s = paper('#e9c3b2') + R(-120, -120, 780, 1300, '#cfae92', 0, ' opacity="' + f(D) + '"'), c = '#d98c84', wl = o.wat || 0, wash = o.wash || 0;
  s += P('M-120 -120H660V120Q520 190 270 168T-120 150Z', '#c9756f', INK, 3) + P('M-120 -120H660V120Q520 190 270 168T-120 150Z', 'url(#hatchD)');
  for (i = -1; i < 6; i++) s += '<g opacity=".55">' + bump(i * 118 + 10, 850, 380 + 40 * hash(i + 3), 40, '#c98f8c', '#dba9a4') + '</g>';
  if (o.back) s += o.back;
  JUNK.forEach(function (q, n) {
    var lim = q.lay < 5 ? (o.fill || 0) * 1.75 : (o.more || 0) * 1.0 + .555 * (o.more ? 1 : 0), p = o.set ? (lim > q.k ? 1 : 0) : clamp((lim - q.k) * 5); if (p <= 0) return;
    var y = lerp(q.y - 560, q.y, p * p), x = q.x + (1 - p) * 40 * Math.sin(n), r = q.r + (1 - p) * 200, a = 1;
    if (wash > 0) { var w = clamp(wash * 1.9 - (q.lay < 5 ? .55 - q.lay * .09 : 0) - q.g * .08); x += 700 * w * w; y -= 170 * Math.sin(Math.min(1, w * 2) * 1.57) * (w > 0 ? 1 : 0); r += 260 * w; if (x > 640) return; }
    s += q.ty < 3 ? bact(x, y, .98, q.ty, t, n, { face: 1, r: r * .6 }) : cellD(x, y, .98, r);
  });
  for (i = 0; i < 5; i++) s += bump(i * 135, 830, 380 + 40 * hash(i + 11) + 5 * Math.sin(t * 1.5 + i), 46, c, '#efb3ab', D);
  if (wl > 0) { var top = lerp(830, 400, wl), d = ''; for (var x = -120; x <= 660; x += 15) d += (d ? 'L' : 'M') + x + ' ' + f(top + 13 * Math.sin(x / 55 - t * 4) + 6 * Math.sin(x / 23 + t * 3)); s += P(d + 'V1080H-120Z', '#8cc3de', 0, 0, ' opacity=".5"') + P(d, '', INK, 3); for (i = 0; i < 9; i++) { var q = (i * 95 + t * 240) % 800 - 130; s += P('M' + f(q) + ' ' + f(top + 34 + 38 * i) + 'q34 -12 76 2', '', '#fff', 4, ' opacity=".7"'); } for (i = 0; i < 10; i++) { q = (t * .6 + hash(i)) % 1; s += E(540 * hash(i + 4), lerp(860, top + 14, q), 5 + 5 * hash(i), 5 + 5 * hash(i), '#e6f5fb', .9, ' stroke="#2a2622" stroke-width="1.5"'); } }
  s += P('M-120 800Q-60 772 0 800T135 800T270 800T405 800T540 800T675 800V1300H-120Z', c, INK, 3) + P('M-120 800Q-60 772 0 800T135 800T270 800T405 800T540 800T675 800V1300H-120Z', 'url(#hatchD)');
  if (D) s += P('M60 850l20 30l-14 24l26 34M330 846l-16 30l20 26l-10 36M470 860l16 26l-12 30', '', '#6b3030', 4, ' opacity="' + f(D) + '"');
  return s;
}

// lemon half (front face), ginger slice, ginger root
function lemon(x, y, s, r) { var g = E(0, 0, 62, 62, '#f0c22e', 1, SW) + E(0, 0, 52, 52, '#fbf3cf') + E(0, 0, 47, 47, '#f8db62'); for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283; g += P('M0 0L' + f(Math.cos(a) * 48) + ' ' + f(Math.sin(a) * 48), '', '#fbf3cf', 6); } return G(x, y, s, g + E(0, 0, 8, 8, '#fbf3cf') + E(16, 22, 4, 7, '#f5ead0', 1, ' stroke="#2a2622" stroke-width="1.4"') + E(-24, -12, 4, 7, '#f5ead0', 1, ' stroke="#2a2622" stroke-width="1.4"') + P('M-40 -34Q-26 -50 -6 -53', '', '#fff', 5, ' opacity=".8"'), r); }
function gslice(x, y, s, r) { return G(x, y, s, P('M-46 4Q-50 -30 -14 -34Q26 -42 44 -14Q56 18 26 32Q-28 44 -46 4Z', '#a9793f', INK, 2.6) + P('M-38 2Q-42 -24 -12 -27Q22 -34 37 -11Q46 14 22 25Q-24 36 -38 2Z', '#f2d583') + P('M-24 0Q-26 -14 -8 -17Q14 -20 23 -6Q28 8 12 14Q-16 20 -24 0Z', '', '#cfa24a', 2.2) + E(-6, -2, 2, 2, '#cfa24a') + E(8, 2, 2, 2, '#cfa24a'), r); }
function groot(x, y, s, r) { var d = 'M-120 20Q-130 -20 -92 -26Q-70 -30 -56 -20Q-62 -66 -30 -74Q2 -78 4 -44Q6 -30 20 -28Q50 -36 62 -18Q84 -58 112 -38Q132 -18 104 6Q92 36 50 34Q36 62 4 56Q-20 50 -24 36Q-60 48 -84 40Q-112 40 -120 20Z'; return G(x, y, s, P(d, '#cf9c56', INK, 2.8) + P(d, 'url(#hatchD)') + P('M-90 -14q10 24 -2 44M-46 -16q24 6 40 -4M-12 -8q14 22 2 50M58 -10q-12 18 -4 36M84 -22q14 6 22 0M-42 -58q14 8 32 2', '', '#8a5f2a', 2.6), r); }
// see-through pot on the stove. o: boil, gin (seconds since ginger), lem, flame 0..1
function potS(t, o) {
  var B = o.boil, i, p, s = paper('#efe0c0'), fl = o.flame, wt = 545;
  s += [0, 1, 2, 3, 4, 5].map(function (k) { return [0, 1, 2].map(function (j) { return R(-60 + k * 118 + (j % 2) * 0, 80 + j * 110, 112, 104, (k + j) % 2 ? '#e8d5ad' : '#f3e7cc', 4, ' stroke="#c9b68c" stroke-width="2"'); }).join(''); }).join('');
  s += table(800, '#8d9398') + R(60, 768, 420, 34, '#4a4f55', 10, SW) + P('M96 768V744H136M444 768V744H404M210 768V748M330 768V748', '', INK, 9);
  for (i = 0; i < 13; i++) { var h = (16 + 50 * fl) * (.75 + .25 * Math.sin(t * 17 + i * 2.1)), X = 138 + i * 22; s += P('M' + (X - 10) + ' 766Q' + (X - 12) + ' ' + f(766 - h * .5) + ' ' + f(X + 3 * Math.sin(t * 13 + i)) + ' ' + f(766 - h) + 'Q' + (X + 12) + ' ' + f(766 - h * .5) + ' ' + (X + 10) + ' 766Z', '#5b8fc0', INK, 2) + P('M' + (X - 4) + ' 766Q' + X + ' ' + f(766 - h * .7) + ' ' + (X + 4) + ' 766Z', '#ffe08a'); }
  // knob
  s += E(270, 868, 42, 42, '#d9dcdc', 1, SW) + G(270, 868, 1, R(-6, -38, 12, 46, '#c4532c', 5, ' stroke="#2a2622" stroke-width="2.2"'), lerp(-60, 100, fl)) + E(200, 890, 7, 5, '#5b8fc0') + P('M330 896q-12 -16 0 -34q12 18 0 34Z', '#5b8fc0', INK, 2);
  s += steam(270, 420, 300, 230, t, B, 6);
  var body = 'M92 430V680Q92 716 132 716H408Q448 716 448 680V430Z', d = '';
  s += P('M92 500H52Q34 500 34 520T52 540H92M448 500H488Q506 500 506 520T488 540H448', '', INK, 20) + P('M92 500H52Q34 500 34 520T52 540H92M448 500H488Q506 500 506 520T488 540H448', '', '#7b838a', 12);
  s += P(body, '#eaf3f4', INK, 4);
  for (var x = 80; x <= 460; x += 10) d += (d ? 'L' : 'M') + x + ' ' + f(wt - 40 + (3 + 9 * B) * Math.sin(x / 19 + t * 11) * Math.sin(x / 47 - t * 5));
  var tint = clamp(o.tea || 0), w = P(d + 'V760H80Z', '#a5d0e2') + P(d + 'V760H80Z', '#e7c063', 0, 0, ' opacity="' + f(tint * .85) + '"') + P(d, '', INK, 3);
  for (i = 0; i < 46; i++) { if (hash(i + 50) > B * 1.1 + .12) continue; p = (t * (.7 + .7 * B) + hash(i)) % 1; var r = (4 + 9 * hash(i + 7)) * (.5 + .7 * p); w += E(112 + 316 * hash(i + 3) + 7 * Math.sin(t * 6 + i), lerp(706, wt - 36, p), r, r, '#f4fbfd', .95, ' stroke="#2a2622" stroke-width="1.6"'); }
  s += clip('<path d="' + body + '"/>', w);
  if (o.gin != null) [[170, 600, -20], [262, 662, 15], [205, 565, 40], [158, 672, 5], [300, 590, -35]].forEach(function (q, i) { var e = clamp((o.gin - i * .11) / .32); if (e <= 0) return; s += gslice(q[0] + 6 * Math.sin(t * 2 + i), lerp(120, q[1], e * e) + (e == 1 ? 9 * Math.sin(t * 3 + i * 2) : 0), 1.0, q[2] + (1 - e) * 240 + 8 * Math.sin(t * 2 + i)); });
  if (o.lem != null) { p = clamp(o.lem / .34); if (p > 0) { s += lemon(372 + 5 * Math.sin(t * 2), lerp(110, 632, p * p) + (p == 1 ? 8 * Math.sin(t * 2.6) : 0), 1.02, (1 - p) * 200 + 8 * Math.sin(t * 1.8)); var z = clamp((o.lem - .3) / .45); if (z > 0 && z < 1) for (i = 0; i < 8; i++) s += dropW(372 + (i - 3.5) * 34 * z, 500 - 150 * z * (1 - z) * (2 + hash(i) * 1.6), .55, '#a5d0e2'); } }
  return s + P('M92 430V680Q92 716 132 716H408Q448 716 448 680V430', '', INK, 4) + R(80, 416, 380, 20, '#c3c8c8', 10, SW) + P('M116 460V660', '', '#fff', 10, ' opacity=".75"');
}
function timer(x, y, s, m) { var g = R(-20, -118, 40, 24, '#c4532c', 6, SW) + E(4, 5, 100, 100, INK) + E(0, 0, 100, 100, '#c4532c', 1, SW) + E(0, 0, 82, 82, '#f8f2e4', 1, SW), a = m / 10 * 5.2, i; if (m > .05) g += P('M0 0V-78A78 78 0 ' + (a > 3.1416 ? 1 : 0) + ' 1 ' + f(Math.sin(a) * 78) + ' ' + f(-Math.cos(a) * 78) + 'Z', '#f0b35e'); for (i = 0; i <= 10; i++) { var q = i / 10 * 5.2; g += P('M' + f(Math.sin(q) * 66) + ' ' + f(-Math.cos(q) * 66) + 'L' + f(Math.sin(q) * 78) + ' ' + f(-Math.cos(q) * 78), '', INK, i % 5 ? 2.6 : 5); } g += G(0, 0, 1, P('M0 10V-60', '', INK, 7), a * 57.2958) + E(0, 0, 8, 8, INK) + R(-36, 20, 72, 44, '#f8f2e4', 8, SW) + T(0, 54, 34, Math.round(m), '#c4532c') + T(0, -24, 15, 'MIN'); return G(x, y, s, g); }

// enzyme: a round blue helper that chews sulfur. e eyes 0..1, m mouth 0..1
function enzyme(x, y, s, e, m, t, r) { var a = .08 + .62 * m, R0 = 62, g = P('M0 0L' + f(R0 * Math.cos(a)) + ' ' + f(-R0 * Math.sin(a)) + 'A62 62 0 1 0 ' + f(R0 * Math.cos(a)) + ' ' + f(R0 * Math.sin(a)) + 'Z', '#5f9cc4', INK, 3.2) + P('M0 0L' + f(R0 * Math.cos(a)) + ' ' + f(-R0 * Math.sin(a)) + 'A62 62 0 1 0 ' + f(R0 * Math.cos(a)) + ' ' + f(R0 * Math.sin(a)) + 'Z', 'url(#hatchD)') + E(-26, -34, 16, 8, '#fff', .5); g += e > .2 ? E(6, -32, 13, 14 * e, '#fff', 1, ' stroke="#2a2622" stroke-width="2.2"') + E(10, -31, 5.5, 7 * e, INK) : P('M-8 -30Q6 -20 20 -30', '', INK, 4.5); return G(x, y, s, g, r); }
function sulf(x, y, s, r, sp) { sp = sp || 0; return G(x, y, s, (sp ? '' : P('M0 0L-34 26M0 0L34 26', '', INK, 8)) + E(-34 - 40 * sp, 26 + 20 * sp, 14, 14, '#f8f2e4', 1 - sp, SW) + E(34 + 40 * sp, 26 + 20 * sp, 14, 14, '#f8f2e4', 1 - sp, SW) + E(0, -20 * sp, 27, 27, '#b9c24a', 1 - sp, SW) + (sp < .5 ? T(0, 11, 32, 'S') : ''), r); }

// glass mug with ginger-lemon tea
function mug(x, y, s, t) { var b = 'M-100 -120L-88 120Q-86 134 -70 134H70Q86 134 88 120L100 -120Z'; return G(x, y, s, P('M96 -70H128Q168 -66 160 0Q152 66 92 70', '', INK, 26) + P('M96 -70H128Q168 -66 160 0Q152 66 92 70', '', '#dfeaec', 18) + P(b, '#eef5f5', INK, 3.6) + clip('<path d="' + b + '"/>', P('M-110 -78Q-50 ' + f(-84 + 5 * Math.sin(t * 2)) + ' 0 -78T110 -78V150H-110Z', '#e9bd55', INK, 3) + gslice(-38, 70 + 5 * Math.sin(t * 1.4), .85, 20 + 5 * Math.sin(t)) + gslice(34, 88 + 4 * Math.sin(t * 1.7 + 1), .8, -30) + lemon(18, -24 + 6 * Math.sin(t * 1.5), .78, 10 * Math.sin(t * .9))) + P('M-76 -96L-66 92', '', '#fff', 9, ' opacity=".7"') + P(b, '', INK, 3.6)); }
function thermo(x, y, s, k) { var c = k > .62 ? '#d93a2b' : '#e89a3c', h = 40 + 220 * k; return G(x, y, s, R(-24, -200, 48, 260, '#f8f2e4', 24, SW) + E(0, 78, 42, 42, '#f8f2e4', 1, SW) + E(0, 78, 30, 30, c) + R(-11, 78 - h, 22, h, c, 11) + [0, 1, 2, 3, 4].map(function (i) { return P('M26 ' + (-170 + i * 45) + 'h' + (i % 2 ? 12 : 20), '', INK, 3); }).join('')); }

// dentist, front view, mask + mirror
function dentist(x, y, s, t) {
  var b = (t * .4) % 1 < .04 ? .15 : 1, n = Math.sin(t * 2.2) * 3, g = '';
  g += P('M-190 330Q-190 160 -90 132L-36 110H36L90 132Q190 160 190 330V520H-190Z', '#fbf8ee', INK, 3.2) + P('M-190 330Q-190 160 -90 132L-36 110H36L90 132Q190 160 190 330V520H-190Z', 'url(#hatch)') + P('M-46 112L0 230L46 112Z', '#4f9a94', INK, 3) + P('M-46 112L-84 180L-40 200L0 250M46 112L84 180L40 200L0 250V520', '', INK, 3) + R(56, 250, 74, 60, '#fbf8ee', 6, SW) + G(93, 268, .5, P('M-22 -20Q0 -8 22 -20Q34 0 18 40Q8 44 4 16Q0 8 -4 16Q-8 44 -18 40Q-34 0 -22 -20Z', '#cfe6ea', INK, 4)) + R(-30, 74, 60, 56, '#b9795a', 10, SW);
  var h = P('M-84 -40Q-92 -134 0 -138Q92 -134 84 -40Q86 40 50 78Q26 100 0 100Q-26 100 -50 78Q-86 40 -84 -40Z', '#cf9472', INK, 3.2) + E(-86, -4, 14, 24, '#cf9472', 1, SW) + E(86, -4, 14, 24, '#cf9472', 1, SW);
  h += P('M-92 -22Q-118 -170 0 -176Q118 -170 92 -22Q86 -78 50 -98Q-6 -72 -58 -92Q-84 -70 -92 -22Z', '#2f2a30', INK, 3) + P('M-60 -140Q-10 -164 48 -146', '', '#5b535c', 5);
  h += P('M-78 18Q0 -6 78 18Q80 60 46 84Q0 104 -46 84Q-80 60 -78 18Z', '#a9d3d0', INK, 3) + P('M-60 36Q0 18 60 36M-52 56Q0 42 52 56', '', '#5d908c', 2.6) + P('M-78 20L-88 -2M78 20L88 -2', '', INK, 3);
  [-1, 1].forEach(function (d) { h += E(d * 38, -26, 17, 14 * b, '#fff', 1, ' stroke="#2a2622" stroke-width="2.2"') + E(d * 38 + 2, -25, 7, 8 * b, '#3b2517') + P('M' + (d * 38 - 22) + ' ' + f(-56 + n * .4) + 'q22 -12 44 0', '', '#2f2a30', 7) + R(d * 38 - 29, -48, 58, 44, 'none', 14, ' stroke="#2a2622" stroke-width="4"'); });
  h += P('M-9 -28H9', '', INK, 4) + E(0, -112, 27, 27, '#c3c8c8', 1, SW) + E(0, -112, 16, 16, '#fff6c9', 1, SW) + P('M-90 -84Q-40 -116 -26 -112M90 -84Q40 -116 26 -112', '', INK, 6);
  g += G(0, 0, 1, h, n * .8);
  // arm with mirror
  var w = Math.sin(t * 3) * 6;
  g += G(-150, 250, 1, P('M-40 90Q-70 0 -30 -60L30 -50Q36 40 60 330H-60Q-60 200 -40 90Z', '#fbf8ee', INK, 3.2) + G(0, -70, 1, P('M0 40V-130', '', INK, 13) + P('M0 40V-130', '', '#c3cacb', 7) + E(0, -164, 37, 37, '#c3cacb', 1, SW) + E(0, -164, 27, 27, '#dff1f7', 1, SW) + P('M-14 -172L4 -184', '', '#fff', 6) + P('M-34 20Q-42 -20 -22 -30H18Q36 -26 32 6Q30 34 4 36H-14Q-30 36 -34 20Z', '#8fc4e0', INK, 3) + P('M-28 -10H20M-30 8H22', '', INK, 2.6), 4), w);
  return G(x, y, s, g);
}

// ===== scenes =====
// 0: scraped clean, white again tomorrow
shot(0, camPush(270, 528, 1, 1.05), function (u, d, t) {
  var k = clamp(u / 1.25), y = lerp(440, 850, ease(k)), gone = ease((u - 1.3) / .35), back = ease((u - 1.95) / .8);
  var s = tongue(t, back > 0 ? { coat: back } : { coat: 1, cut: y + 8 });
  if (gone < 1) s += G(0, 500 * gone, 1, scraper(y, .25 + .75 * k, t));
  s += u < 1.75 && u > 1 ? star(190, 560, ease((u - 1) / .2)) + star(350, 660, ease((u - 1.15) / .2)) : '';
  return s + calendar(84, 196, 1.0 * pop(u + .2), u < 1.75 ? 'MON' : 'TUE', u < 1.75 ? 'TODAY' : 'NEXT DAY', Math.max(0, u - 1.75));
});
// 1: mouthwash, gum, still back
shot(1, camPush(270, 510, 1, 1.05), function (u, d, t) {
  var s, i;
  if (u < 1.68) {
    var g = ease((u - .82) / .3), a = ease((u - .15) / .3), lv = clamp((u - .3) / .5);
    s = paper('#dcebdc') + table(700);
    s += G(lerp(0, -620, g), 0, 1, P('M95 690V400Q95 360 130 350V310H230V350Q265 360 265 400V690Q265 706 249 706H111Q95 706 95 690Z', '#3fa287', INK, 3.4) + P('M200 706V350H230Q265 360 265 400V690Q265 706 249 706Z', 'url(#hatchD)') + R(122, 250, 116, 66, '#f8f2e4', 8, SW) + [0, 1, 2, 3, 4].map(function (j) { return P('M' + (140 + j * 20) + ' 262V306', '', '#b9ad92', 3); }).join('') + R(108, 450, 144, 130, '#f8f2e4', 8, SW) + T(180, 500, 32, 'MINT', '#2f7f69') + P('M180 566Q130 548 142 516Q182 516 180 566Q178 516 218 516Q230 548 180 566Z', '#5fae6a', INK, 2.4) + P('M118 400V640', '', '#fff', 8, ' opacity=".5"')
      + P('M335 520H475L462 690Q460 706 446 706H364Q350 706 348 690Z', '#f2f8f6', INK, 3.2) + P('M' + f(348 - 9 * lv * 1) + ' ' + f(694 - 110 * lv) + 'H' + f(462 + 9 * lv) + 'L460 692Q458 700 446 700H364Q352 700 350 692Z', '#7fcbb2', INK, 2.6) + (a > 0 && lv < 1 ? P('M405 60V' + f(694 - 110 * lv), '', INK, 20) + P('M405 60V' + f(694 - 110 * lv), '', '#7fcbb2', 14) : ''));
    if (g > 0) for (i = 0; i < 3; i++) { var e = ease((u - .84 - i * .09) / .28); s += G(lerp(900, 270 + (i - 1) * 24, e), 380 + i * 135, 1.12, R(-150, -34, 300, 68, '#f3ead6', 8, SW) + R(-150, -34, 214, 68, '#4fa58c', 8, SW) + R(-150, -34, 214, 68, 'url(#hatchD)', 8) + R(50, -34, 26, 68, '#cfd4d4', 2, SW) + T(-48, 13, 36, 'GUM', '#fff') + [0, 1, 2].map(function (j) { return P('M' + (92 + j * 18) + ' -20V20', '', '#c9bb98', 3); }).join(''), [-9, 6, -5][i] + 3 * Math.sin(t * 3 + i)); }
    return s;
  }
  s = tongue(t, { coat: ease((u - 1.75) / .8) });
  return s + colonyT(t, ease((u - 2.1) / .7));
});
function colonyT(t, k) { var s = ''; [[200, 540], [335, 600], [230, 690], [320, 770], [190, 800], [280, 500]].forEach(function (q, i) { var p = pop(k * 1.2 - i * .13); if (p > 0) s += bact(q[0], q[1], .85 * p, i % 3, t, i, { face: 1, r: 30 * (hash(i) - .5) + 6 * Math.sin(t * 6 + i) }); }); return s; }
// 2: not just dirt - magnifier
shot(2, function (u, d) { var k = ease(u / d); return [270, lerp(560, 600, k), lerp(1.05, 1.4, k)]; }, function (u, d, t) {
  var k = ease(u / .45), x = lerp(560, 270, k), y = lerp(900, 620, k), s = tongue(t, { coat: 1 }), i, g = R(0, 0, 0, 0, INK);
  g = R(-170, -170, 340, 340, '#f3ead8') + R(-170, -170, 340, 340, 'url(#hatch)');
  for (i = 0; i < 14; i++) { var a = i * 2.4, r = 30 * Math.sqrt(i); g += i % 4 == 3 ? cellD(Math.cos(a) * r, Math.sin(a) * r, .8, i * 40) : bact(Math.cos(a) * r * 1.1, Math.sin(a) * r * 1.1, .8 * pop(u - .3 - i * .03), i % 3, t, i, { face: 1, r: 20 * Math.sin(t * 5 + i) }); }
  return s + G(x, y, 1, P('M96 96L200 214', '', INK, 40) + P('M96 96L200 214', '', '#c4532c', 30) + E(0, 0, 146, 146, '#c3cacb', 1, SW) + clip('<circle r="128"/>', g) + E(0, 0, 128, 128, 'none', 1, SW) + P('M-96 -44Q-76 -88 -34 -104', '', '#fff', 10, ' opacity=".85"'));
});
// 3: bacteria + dead cells stuck between the bumps
shot(3, function (u, d) { return [270, lerp(500, 590, ease(u / 3)), lerp(1, 1.12, ease(u / 3.2))]; }, function (u, d, t) {
  var s = bumps(t, { fill: clamp((u - .15) / 2.5) });
  var b0 = JUNK.filter(function (q) { return q.g == 1 && q.lay < 5 && q.ty < 3; }).pop(), c0 = JUNK.filter(function (q) { return q.g == 3 && q.lay < 5 && q.ty > 2; }).pop();
  s += label(c0.x, c0.y, 415, 330, 'dead cells', '#c4532c', (u - 1.6) / .4) + label(b0.x, b0.y, 120, 330, 'bacteria', '#5d6e2c', (u - .7) / .4);
  return s + label(270, 460, 270, 250, 'tiny bumps', '#46698a', (u - 3) / .4);
});
// 4: dry mouth, they pile up
shot(4, function (u, d) { return [270, lerp(590, 520, ease(u / d)), lerp(1.12, 1, ease(u / d))]; }, function (u, d, t) {
  var k = ease((u - .15) / .8), s = bumps(t, { fill: 1, more: Math.max(.001, .9 * clamp((u - 1.05) / 1.1)), dry: k, wat: .5 * (1 - k) });
  for (var i = 0; i < 5; i++) { var p = (t * .5 + i / 5) % 1; s += P('M' + (60 + i * 105) + ' ' + f(400 - 170 * p) + 'q20 -18 0 -38t0 -38', '', '#c4532c', 5, ' opacity="' + f(.7 * k * Math.sin(p * 3.14)) + '"'); }
  return s + G(270, 240, pop(u - .55), dropW(0, 0, 2, '#7fb2d2') + P('M-52 -46L52 56', '', INK, 17) + P('M-52 -46L52 56', '', '#d93a2b', 11));
});
// 5-7: the pot
shot(5, camPush(270, 520, 1, 1.06), function (u, d, t) { return potS(t, { boil: ease(u / 1.2), flame: 1 }); });
shot(6, camPush(270, 510, 1.06, 1), function (u, d, t) {
  return potS(t, { boil: 1, flame: 1, gin: u - .5, lem: u - 1.25, tea: ease((u - .9) / 1.2) * .5 }) + (u < 1.4 ? G(110, 200, pop(u + .1) * (1 - ease((u - 1.05) / .3)), groot(0, 0, .9, -10)) : '');
});
shot(7, camPush(270, 520, 1, 1.05), function (u, d, t) { return potS(t, { boil: .42, flame: 1 - .8 * ease((u - .3) / .5), gin: 9, lem: 9, tea: .5 + .5 * ease(u / 1) }) + timer(400, 330, 1.12 * pop(u + .12), 10 * ease((u - .1) / .95)); });
// 8: lemon -> saliva -> wash
shot(8, function (u, d) { return u < 1.7 ? [270, 540, lerp(1.02, 1.12, u / 1.7)] : [270, 540, 1.04]; }, function (u, d, t) {
  if (u < 1.7) {
    var k = ease(u / .4), sq = .5 + .5 * Math.sin(t * 9), s = tongue(t, { coat: .8, wet: ease((u - .6) / .5) }), i;
    s += lemon(lerp(640, 400, k), 270, 1.5 + .05 * sq, -20 + 8 * Math.sin(t * 5));
    for (i = 0; i < 4; i++) { var p = (t * 1.5 + i / 4) % 1; if (u > .35) s += dropW(360 - 60 * p + i * 8, 350 + 230 * p * p, .6, '#f6d95c'); }
    [[118, 470], [422, 470]].forEach(function (q, i) { var h = ease((u - .7) / .4); for (var j = 0; j < 4; j++) { var p = (t * 1.3 + j / 4 + i * .1) % 1; if (h) s += G(0, 0, 1, dropW(q[0] + (i ? -1 : 1) * 26 * p, q[1] + 120 * p, .8 * h * (1 - p * .4), '#a9d2e6')); } });
    return s + label(150, 540, 120, 760, 'saliva', '#46698a', (u - .95) / .4);
  }
  return bumps(t, { fill: 1, more: .9, wat: .92 * ease((u - 1.65) / .5), wash: ease((u - 1.85) / 1.5) }) + (u > 2.6 ? star(135, 330, ease((u - 2.7) / .3)) + star(405, 300, ease((u - 2.9) / .3)) : '');
});
// 9: ginger wakes the enzyme, it breaks the sulfur
shot(9, camPush(270, 510, 1, 1.07), function (u, d, t) {
  var fade = 1 - ease((u - 3.1) / .65), wake = ease((u - .55) / .25), i, s, eat = u > 1.9;
  s = bumps(t, { fill: .3, set: 1, wat: .3 }) + gas(130, 330, 1.35, t, .85 * fade) + gas(410, 360, 1.35, t + 3, .85 * fade);
  // enzyme path: asleep on the left, then sweeps across the sulfur
  var tg = [[250, 300], [400, 260], [440, 440], [270, 480]], q = clamp((u - 2.15) / 1.4) * 4, X = 120, Y = 520, ang = 0, flip = false;
  if (q > 0) { var pts = [[120, 520]].concat(tg), n = Math.min(3, Math.floor(q)), z = ease(q - n); X = lerp(pts[n][0], pts[n + 1][0], z); Y = lerp(pts[n][1], pts[n + 1][1], z); ang = [-55, -15, 75, -12][n]; flip = n == 3; }
  tg.forEach(function (p, i) { var h = clamp((q - i - .75) * 2); if (h < 1) s += sulf(p[0] + 7 * Math.sin(t * 2 + i), p[1] + 9 * Math.cos(t * 1.7 + i), 1.15, 12 * Math.sin(t + i), h); });
  // ginger arrives
  var g = ease(u / .4); if (u < 2) s += G(0, 0, 1, gslice(lerp(-80, 120, g), lerp(200, 330, g) + 6 * Math.sin(t * 4), 1.35 * (1 - ease((u - 1.7) / .3)), 12 * Math.sin(t * 3))); 
  if (u > .3 && u < 1.5) for (i = 0; i < 4; i++) { var p = (t * 1.6 + i / 4) % 1; s += dropW(100 + i * 14, 380 + 90 * p, .55, '#f0c25a'); }
  if (wake > 0 && u < 1.6) [-60, -90, -120, -30, -150].forEach(function (a) { s += G(120, 520, 1, P('M0 ' + -88 + 'V-108', '', '#c4532c', 6), a + 90, 1 - ease((u - 1.2) / .4)); });
  var en = enzyme(0, 0, 1.2 * (1 + .18 * Math.sin(clamp((u - .55) / .3) * 3.14)), wake, u > 1.9 ? .5 + .5 * Math.sin(t * 22) : .12 * wake, t, ang);
  s += '<g transform="translate(' + f(X) + ' ' + f(Y + (q > 0 ? 0 : 4 * Math.sin(t * 3))) + ')' + (flip ? ' scale(-1 1)' : '') + '">' + en + '</g>';
  if (wake < .5) s += T(190, 440 - 10 * Math.sin(t * 3), 40, 'z') + T(216, 405 - 10 * Math.sin(t * 3), 28, 'z');
  if (fade > .35) s += label(70, 320, 120, 175, 'sulfur gas', '#5d6e2c', (u - 1.75) / .35);
  return s + (u < 2.1 ? label(150, 565, 220, 650, 'enzyme', '#46698a', (u - .95) / .4) : '');
});
// 10: warm, not hot
shot(10, camPush(270, 510, 1, 1.06), function (u, d, t) {
  var k = lerp(.98, .5, ease((u - .1) / .55)), n = pop(u - .85);
  var s = paper('#f0dfbd') + E(230, 520, 330, 300, 'url(#sun)', .8) + table(690) + steam(215, 420, 170, 200, t, .55 + .4 * k, 4) + lemon(70, 735, .8, 12) + groot(400, 775, .8, 6) + mug(210, 560, 1.12, t) + thermo(455, 470, .98, k);
  return s + label(478, 420, 440, 215, 'warm', '#c4532c', (u - .4) / .35) + (n > 0 ? G(140, 215, n, E(4, 5, 74, 74, INK) + E(0, 0, 74, 74, '#fff', 1, SW) + P('M0 -52Q40 -14 34 16Q28 48 0 48Q-28 48 -34 16Q-34 -6 -16 -18Q-10 -2 0 -6Q10 -24 0 -52Z', '#e8743a', INK, 3) + P('M0 6Q16 20 12 34Q8 44 0 44Q-8 44 -12 34Q-12 20 0 6Z', '#ffd86b') + P('M-50 -50L50 50', '', INK, 17) + P('M-50 -50L50 50', '', '#d93a2b', 11)) : '');
});
// 11: gentle, back to front
shot(11, camPush(270, 560, 1.02, 1.1), function (u, d, t) {
  var k = ease((u - .45) / (d - .75)), y = lerp(430, 852, k), a = clamp((u - 1.1) / 1), s = tongue(t, { coat: 1, cut: y + 8 }) + scraper(y, k, t);
  s += label(270, 440, 420, 215, 'back', '#46698a', (u - 1.35) / .3) + label(270, 868, 432, 905, 'front', '#c4532c', (u - 1.8) / .3);
  if (a > 0) { var e = lerp(470, 800, a), w = 'M270 460V' + f(e); s += P(w, '', INK, 21) + P('M270 ' + f(e + 46) + 'l-38 -48h76Z', '#ffd23f', INK, 4) + P(w, '', '#ffd23f', 14); }
  return s;
});
// 12: layer off, fresh breath
shot(12, camPush(270, 520, 1, 1.08), function (u, d, t) {
  var i, s;
  if (u < 1.2) { var o = ease(u / .8); s = tongue(t, { coat: 0, wet: .5 }); for (i = 0; i < 24; i++) s += E(150 + 240 * hash(i) + 260 * (hash(i) - .5) * o, 460 + 380 * hash(i + 5) - 620 * o * (.5 + hash(i + 2)), 12 + 14 * hash(i + 7), 10 + 9 * hash(i + 8), '#f8f3e4', 1 - o * .8, ' stroke="#2a2622" stroke-width="1.8"'); return s + [[180, 560], [350, 520], [330, 700], [210, 760]].map(function (q, i) { return star(q[0], q[1], 1.2 * Math.max(0, Math.sin(t * 4 + i * 1.6)) * ease((u - .3) / .3)); }).join(''); }
  var v = u - 1.2, k = ease(v / .5);
  s = R(-120, -120, 780, 1300, '#cfe3e0') + R(-120, -120, 780, 1300, 'url(#grid)', 0, ' opacity=".6"') + E(270, 480, 330, 330, 'url(#sun)', .9) + P('M-20 1100Q0 800 200 780H340Q540 800 560 1100Z', '#c4803c', INK, 3.4) + P('M-20 1100Q0 800 200 780H340Q540 800 560 1100Z', 'url(#hatchD)') + face(270, 540, 1.18, t, { open: .3 + .35 * k, eyes: .95 });
  for (i = 0; i < 9; i++) { var p = (t * .6 + i / 9) % 1, x = 270 + (i % 3 - 1) * 50 * p + 270 * p, y = 655 - 190 * p * p + (i % 3 - 1) * 60 * p; s += G(x, y, (.4 + p) * k, P('M-46 10Q-40 -14 -14 -10Q0 -34 24 -16Q50 -18 46 8Q40 24 10 20Q-30 30 -46 10Z', '#eaf7fb', INK, 2.4), 0, Math.sin(p * 3.14)); if (i % 3 == 0) s += G(x + 20, y - 46, .9 * k * Math.sin(p * 3.14), P('M0 34Q-40 10 -24 -26Q8 -24 0 34Q-6 -22 24 -30Q42 8 0 34Z', '#5fae6a', INK, 2.6), 60 * p); }
  return s + star(90, 260, k * (.8 + .3 * Math.sin(t * 5))) + star(455, 240, k * (.8 + .3 * Math.cos(t * 5))) + star(70, 640, k * .8);
});
// 13: two weeks -> dentist
shot(13, camPush(270, 510, 1, 1.05), function (u, d, t) {
  var i, s = paper('#dfe9e6'), k = ease((u - 1.25) / .45);
  s += R(-120, 760, 780, 500, '#9fc3bf') + P('M-120 760H660', '', INK, 3);
  if (k < 1) { var c = R(-172, -190, 352, 400, INK, 16) + R(-180, -200, 352, 400, '#f8f2e4', 16, SW) + P('M-180 -120V-184a16 16 0 0 1 16 -16H156a16 16 0 0 1 16 16V-120Z', '#c4532c', INK, 3) + T(-4, -146, 38, '2 WEEKS', '#fff') + P('M-110 -222v44M100 -222v44', '', INK, 11);
    for (i = 0; i < 14; i++) { var x = -148 + (i % 7) * 48, y = -50 + Math.floor(i / 7) * 110, p = clamp((u - .05 - i * .07) / .1); c += R(x - 21, y - 34, 42, 78, '#fff', 6, ' stroke="#2a2622" stroke-width="2"') + T(x, y + 2, 20, i + 1) + (p > 0 ? P('M' + (x - 13) + ' ' + (y + 12) + 'l' + f(26 * p) + ' ' + f(22 * p) + 'M' + (x + 13) + ' ' + (y + 12) + 'l' + f(-26 * p) + ' ' + f(22 * p), '', '#d93a2b', 5) : ''); }
    s += G(270 - 620 * k, 470, 1.32, c, -3); }
  if (k > 0) s += G(lerp(760, 0, k), 0, 1, R(330, 130, 170, 120, '#fff', 10, SW) + G(415, 188, 1.25, P('M-22 -30Q0 -18 22 -30Q38 -6 20 34Q9 40 4 12Q0 4 -4 12Q-9 40 -20 34Q-38 -6 -22 -30Z', '#f8f3e6', INK, 3)) + star(462, 156, .7 + .2 * Math.sin(t * 6)) + dentist(290, 500, 1.22, t));
  return s;
});
