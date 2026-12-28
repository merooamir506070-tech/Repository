var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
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
// ══ المصحف وكارت الآية (من فيديو رجب: videos/rajab) ══
var MGREEN = "#2f6b4f", MGOLD = "#c9a24a";
function QT(text, x, y, sz, col, op_) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" opacity="' + (op_ == null ? 1 : f(op_)) + '" style="font:' + sz + 'px Hafs, serif;fill:' + (col || INK) + ';direction:rtl">' + text + '</text>'; }
function mushaf(x, y, s, t, k, sura) { sura = sura || "سُورَةُ التَّوۡبَةِ";
  var g = '<circle cx="0" cy="-20" r="' + f(280 + Math.sin(t * 2) * 10) + '" fill="url(#glowW)" opacity="' + f(0.9 * k) + '"/>';
  // الرحلة (حامل المصحف) على شكل X
  g += '<path d="M-210 250 L190 70 L210 96 L-180 280 Z" fill="#9a6a3e" stroke="' + INK + '" stroke-width="2.6"/><path d="M210 250 L-190 70 L-210 96 L180 280 Z" fill="#b07f4e" stroke="' + INK + '" stroke-width="2.6"/>';
  // الغلاف الأخضر من ورا
  g += '<path d="M0 -70 C-70 -112 -160 -112 -226 -82 L-226 150 C-160 120 -70 120 0 160 C70 120 160 120 226 150 L226 -82 C160 -112 70 -112 0 -70 Z" fill="' + MGREEN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // الصفحتين
  g += '<path d="M0 -58 C-60 -98 -150 -98 -212 -70 L-212 136 C-150 106 -60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -58 C60 -98 150 -98 212 -70 L212 136 C150 106 60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/>';
  [-1, 1].forEach(function (d) {
    g += '<g transform="scale(' + d + ' 1)">';
    g += '<path d="M16 -46 C60 -78 140 -80 196 -58 L196 118 C140 96 60 96 16 124 Z" fill="none" stroke="' + MGOLD + '" stroke-width="4"/>';
    g += '<path d="M26 -36 C64 -64 136 -66 186 -48 L186 108 C136 88 64 88 26 112 Z" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
    g += '<path d="M28 -46 C72 -70 142 -72 192 -56 L192 -4 C142 -20 72 -18 28 8 Z" fill="' + MGREEN + '" stroke="' + MGOLD + '" stroke-width="3"/>';   // خانة اسم السورة
    for (var i = 0; i < 4; i++) g += '<path d="M40 ' + f(30 + i * 20) + ' C80 ' + f(-4 + i * 18) + ' 130 ' + f(-6 + i * 18) + ' 174 ' + f(2 + i * 18) + '" stroke="' + GREY + '" stroke-width="2.4" fill="none" opacity=".55"/>';
    g += '</g>';
  });
  g += QT(sura, 110, -22, 29, "#fff3cf") + QT(sura, -110, -22, 29, "#fff3cf");
  g += line(0, -58, 0, 146, INK, 2.4);
  return G(x, y, s, g);
}
function verseCard(y, lines, sz, n, cols) {
  var h = 70 + lines.length * sz * 1.55, s = card(30, y, 580, h, "#fbf4df") + '<rect x="46" y="' + f(y + 16) + '" width="548" height="' + f(h - 32) + '" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/><rect x="58" y="' + f(y + 28) + '" width="524" height="' + f(h - 56) + '" rx="8" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
  lines.forEach(function (ln, i) { s += QT(ln, 320, y + 50 + sz * 1.05 + i * sz * 1.55, sz, (cols && cols[i]) || INK, clamp(n - i)); });
  return s;
}
// ══ رسومات فيديو «تحريم الخنزير»: خنزير، بقرة، طاسة، كتاب، ألواح، خط زمني، ختم المنع ══
var PK = "#efae9f", PKD = "#d98a7c", RED = "#c43a2b", LEA = "#6b3a2a", LEAD = "#4a271c", PAGE = "#fbf4df", GOLD = "#c9a24a", STONE = "#b9b2a4";
HR.WHO.host = { sk: "#d9a480", sd: "#b97f5e", hr: "#2c2420", hl: "#5d4a3e", top: "#5f7f52", nose: .45, ear: .4, brow: .45 };
HR.WHO.jew = { sk: "#e8bd9c", sd: "#cb9372", hr: "#4a3325", hl: "#7d5d47", top: "#3d4a5c", nose: .4, ear: .4, brow: .4 };
HR.WHO.chr = { sk: "#c08a62", sd: "#9a6846", hr: "#241c18", hl: "#51423a", top: "#a8564a", nose: .5, ear: .35, brow: .35 };
function kk(u, a, b) { return ease((u - a) / (b - a)); }
function halo(s, x, y, sz, col, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:900 ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + ';stroke:#fbf7ea;stroke-width:' + f(sz * .24) + 'px;paint-order:stroke;stroke-linejoin:round">' + s + '</text>'; }
function wall(c, floor, fc) { return '<rect x="-700" y="-700" width="2040" height="2400" fill="' + c + '"/><rect x="-700" y="-700" width="2040" height="2400" fill="url(#grid)"/>' + (floor ? R(-700, floor, 2040, 1200, fc || "#cfae7e", 3) + '<rect x="-700" y="' + floor + '" width="2040" height="1200" fill="url(#hatch)"/>' : ""); }
function pth(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function thick(d, col, w) { return pth(d, INK, w + 6) + pth(d, col, w); }
// علامة المنع
function ban(x, y, r, k, o) { k = clamp(k); if (k <= 0) return ""; var s = lerp(2.1, 1, ease(k)); return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')" opacity="' + f(Math.min(1, k * 2) * (o || 1)) + '"><path d="M' + f(-r * .7) + ' ' + f(-r * .7) + ' L' + f(r * .7) + ' ' + f(r * .7) + '" stroke="' + INK + '" stroke-width="' + f(r * .2 + 7) + '"/><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="' + f(r * .2 + 7) + '"/><path d="M' + f(-r * .7) + ' ' + f(-r * .7) + ' L' + f(r * .7) + ' ' + f(r * .7) + '" stroke="' + RED + '" stroke-width="' + f(r * .2) + '"/><circle r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="' + f(r * .2) + '"/></g>'; }
function xBig(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, pth("M-34 -34 L34 34 M34 -34 L-34 34", INK, 25) + pth("M-34 -34 L34 34 M34 -34 L-34 34", RED, 17)); }
function okBig(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, pth("M-32 2 L-8 28 L36 -28", INK, 25) + pth("M-32 2 L-8 28 L36 -28", "#7f9a4a", 17)); }
function qq(x, y, s, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, circle(3, 4, 54, INK) + circle(0, 0, 54, BONE, false, 3) + T("?", 0, 32, 88, ORANGE, 900), Math.sin(t * 3) * 8); }
// رجل حيوان بحافر مشقوق
function leg(x, y, h, w, col, sw, far) { return G(x, y, 1, shape("M" + -w / 2 + " 0 L" + f(-w * .38) + " " + h + " H" + f(w * .38) + " L" + w / 2 + " 0 Z", col, far, 3) + shape("M" + f(-w * .44) + " " + h + " L" + f(-w * .52) + " " + (h + 20) + " H-2 L0 " + (h + 4) + " L2 " + (h + 20) + " H" + f(w * .52) + " L" + f(w * .44) + " " + h + " Z", "#4b3a33", false, 2.4), sw); }
// خنزير من الجنب، وشه لليمين. الأصل نص الجسم. o.chew
function pig(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 3, e = Math.sin(t * 5) > .92, w = o.walk ? Math.sin(t * 6) * 13 : 0, g = '<ellipse cx="10" cy="172" rx="205" ry="15" fill="' + INK + '" opacity=".2"/>';
  g += leg(-88, 62, 78, 46, PKD, -w, 1) + leg(98, 62, 78, 44, PKD, w, 1);
  g += thick("M-176 -28 q-34 -8 -28 -34 q8 -22 24 -6 q8 18 -14 20 q-24 -2 -26 -26", PK, 9);
  g += G(0, b, 1, shape("M-180 -20 C-180 -96 -100 -112 -20 -108 C70 -112 140 -96 150 -30 C156 50 90 92 -10 92 C-110 94 -180 60 -180 -20 Z", PK, false, 3.6) + '<path d="M-172 14 C-160 74 -80 92 -10 92 C80 92 148 54 150 -20 C120 44 40 62 -40 58 C-110 56 -150 40 -172 14 Z" fill="' + PKD + '" opacity=".55"/><path d="M-172 14 C-160 74 -80 92 -10 92 C80 92 148 54 150 -20 C120 44 40 62 -40 58 C-110 56 -150 40 -172 14 Z" fill="url(#hatchD)"/>' + pth("M-120 -84 q12 -8 26 -9 M-70 -98 q14 -4 28 -3", "#fbd8cd", 7));
  g += leg(-118, 60, 84, 52, PK, w) + leg(66, 60, 84, 50, PK, -w);
  // الراس
  var j = o.chew ? Math.abs(Math.sin(t * 9)) * 9 : 0;
  g += G(158, -42 + b * 1.4, 1, shape("M-34 -52 C-44 -100 -20 -112 -2 -98 L10 -58 Z", PKD, true, 3) + shape("M-66 -6 C-66 -62 -20 -78 24 -66 C54 -58 66 -36 72 -14 L110 -12 C120 -8 120 32 108 36 L70 38 C52 " + f(66 + j) + " 10 " + f(72 + j) + " -22 58 C-54 46 -66 24 -66 -6 Z", PK, false, 3.6) + '<path d="M-60 16 C-44 50 10 70 70 38 L74 24 C30 44 -30 40 -60 16 Z" fill="url(#hatchD)"/>' + E(108, 12, 14, 25, "#e39a8b", 3) + E(106, 4, 3.4, 5.5, "#7a3d35", 0) + E(109, 20, 3.4, 5.5, "#7a3d35", 0) + pth("M76 " + f(42 + j * .5) + " q-20 " + f(14 + j * .3) + " -42 4", INK, 3.6) + (e ? pth("M20 -18 q9 7 18 0", INK, 4) : E(30, -20, 9.5, 11, "#fff", 2.4) + E(33, -19, 5, 6.5, INK, 0) + circle(35, -22, 1.8, "#fff", false, .1)) + E(14, 18, 16, 10, "#e58a7c", 0, ' opacity=".6"') + shape("M-20 -58 C-56 -92 -10 -112 20 -84 C26 -60 14 -36 0 -30 C-4 -44 -8 -52 -20 -58 Z", PK, true, 3.4), Math.sin(t * 1.6) * 2.4);
  return G(x, y, s, g);
}
// بقرة من الجنب بتجترّ، وشها لليمين
function cow(x, y, s, t, o) {
  o = o || {}; var W = "#f6efe0", B = "#8a5a3c", j = Math.sin(t * 7), g = '<ellipse cx="0" cy="190" rx="215" ry="14" fill="' + INK + '" opacity=".2"/>';
  g += leg(-120, 60, 100, 44, "#ddd0b6", 0, 1) + leg(104, 60, 100, 42, "#ddd0b6", 0, 1);
  g += thick("M-182 -60 C-214 -20 -206 40 -" + f(204 + 8 * Math.sin(t * 2)) + " 74", W, 8) + E(-204 - 8 * Math.sin(t * 2), 86, 11, 18, B, 2.6);
  var bd = "M-186 -66 C-160 -100 -60 -96 0 -90 C70 -94 140 -104 160 -60 C170 10 150 70 100 80 C20 96 -90 96 -150 76 C-190 50 -194 -20 -186 -66 Z";
  g += shape(bd, W, false, 3.6) + clipD(bd, E(-100, -50, 66, 48, B, 0) + E(40, 10, 60, 44, B, 0) + E(-150, 70, 50, 30, B, 0) + E(130, -86, 46, 30, B, 0) + '<rect x="-200" y="44" width="400" height="60" fill="url(#hatchD)"/>') + '<path d="' + bd + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>';
  if (o.st) { g += op(o.st, E(20, 26, 62, 42, "#e8a59b", 3) + E(20, 26, 46, 28, "#a9b86a", 2) + pth("M62 6 C96 -20 120 -40 160 -70 C190 -84 210 -70 232 -56", "#e8a59b", 12)); for (var i = 0; i < 4; i++) { var p = (t * .55 + i / 4) % 1, q = along([[62, 6], [110, -32], [160, -70], [196, -80], [232, -56]], p); g += op(o.st, circle(q[0], q[1], 8, "#7f9a4a", false, 2)); } }
  g += E(-20, 88, 32, 18, "#efae9f", 3) + leg(-146, 60, 104, 48, W) + leg(74, 60, 104, 46, W);
  g += G(196, -92, 1, shape("M-30 -34 C-34 -62 -20 -70 -10 -72 C-12 -54 -4 -46 4 -42 Z", "#e6d8b4", false, 3) + shape("M-34 -20 C-70 -34 -84 -16 -76 0 C-60 8 -44 2 -30 -6 Z", B, true, 3) + shape("M-46 -20 C-30 -50 20 -48 38 -26 L74 28 C84 52 70 " + f(66 + j * 4) + " 48 " + f(66 + j * 5) + " C20 " + f(66 + j * 4) + " 6 50 -14 40 C-40 26 -52 4 -46 -20 Z", W, false, 3.6) + shape("M50 18 C76 16 86 38 78 54 C66 " + f(70 + j * 5) + " 40 " + f(70 + j * 5) + " 28 50 C28 32 36 20 50 18 Z", "#efb6a6", false, 3) + E(70, 32, 4, 6, INK, 0) + pth("M" + f(34 + j * 4) + " 52 q18 " + f(8 + j * 3) + " 38 0", INK, 3.4) + E(18, -12, 7, 8, INK, 0) + circle(20, -15, 2.2, "#fff", false, .1) + pth("M" + f(66 + j * 5) + " 54 q14 10 26 2 M" + f(62 + j * 5) + " 58 q10 14 22 14", "#7f9a4a", 5), Math.sin(t * 1.3) * 2);
  return G(x, y, s, g);
}
// ستيك في الطاسة. c من 0 ني لـ1 مستوي
function mix(a, b, k) { var p = function (h, i) { return parseInt(h.substr(1 + i * 2, 2), 16); }; return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(lerp(p(a, i), p(b, i), clamp(k))); }).join(",") + ")"; }
function steak(x, y, s, c) { var d = "M-120 6 C-126 -46 -60 -66 -6 -56 C40 -72 112 -58 122 -8 C128 40 70 58 14 48 C-40 62 -112 50 -120 6 Z"; return G(x, y, s, shape(d.replace(/6 C-126/, "20 C-126"), mix("#a84f49", "#5a3220", c), false, 3.4) + shape(d, mix("#e58a80", "#a5663a", c), false, 3.4) + clipD(d, pth("M-124 -20 C-70 -70 40 -74 118 -30", mix("#fbe3d6", "#e2b277", c), 15) + pth("M-60 6 q40 -24 90 -6 M20 26 q30 -10 56 2", mix("#f3b9ad", "#c98a55", c), 6) + op(c, pth("M-80 -40 L-40 40 M-34 -54 L10 44 M14 -60 L58 40 M62 -56 L98 20", "#4a2a1a", 8)))); }
function steam(x, y, t, n, k, h) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * .5 + i / n) % 1, X = x + (i - (n - 1) / 2) * 52, Y = y - p * (h || 190); s += op(k * Math.sin(p * Math.PI) * .75, pth("M" + f(X) + " " + f(Y) + " q18 -20 0 -40 q-18 -20 0 -40", "#fff", 11)); } return s; }
function stove(t, heat) { var s = ""; for (var i = 0; i < 9; i++) { var X = 210 + i * 27, h = (30 + 13 * Math.sin(t * 13 + i * 2)) * heat; s += shape("M" + (X - 11) + " 800 Q" + (X - 13) + " " + f(800 - h * .6) + " " + X + " " + f(800 - h * 1.5) + " Q" + (X + 13) + " " + f(800 - h * .6) + " " + (X + 11) + " 800 Z", "#5b8fc4", false, 2) + shape("M" + (X - 5) + " 800 Q" + (X - 6) + " " + f(800 - h * .3) + " " + X + " " + f(800 - h * .8) + " Q" + (X + 6) + " " + f(800 - h * .3) + " " + (X + 5) + " 800 Z", "#f2b04a", false, 1); } return s + R(150, 800, 340, 26, "#3b3f46", 3, 6) + R(-700, 826, 2040, 900, "#c9c2b3", 3.4) + '<rect x="-700" y="826" width="2040" height="900" fill="url(#hatch)"/>' + [150, 320, 490].map(function (q) { return circle(q, 905, 34, "#3b3f46", true, 3) + line(q, 905, q + 12, 882, "#fff", 6); }).join(""); }
function pan(c, t, heat) { var s = stove(t, heat); s += thick("M470 716 C540 706 590 690 700 676", "#3b3f46", 26); s += shape("M112 676 H528 C520 744 480 764 430 766 H210 C160 764 120 744 112 676 Z", "#50565e", true, 3.6) + E(320, 676, 208, 44, "#6b727b", 3.6) + E(320, 680, 184, 34, "#33373d", 2.4); for (var i = 0; i < 10; i++) { var p = (t * 1.6 + hash(i)) % 1; s += op((1 - p) * heat, circle(170 + hash(i + 4) * 300, 676 - Math.sin(p * 3.14) * 46, 5, "#f2c26a", false, 1.6)); } return s + steak(320, 660, 1.12, c); }
function thermo(x, y, k) { var h = 260, c = k > .75 ? RED : ORANGE; return G(x, y, 1, R(-22 + 5, -h + 6, 44, h + 10, INK, 0, 22) + circle(5, 36, 42, INK) + R(-22, -h, 44, h + 20, "#fbfaf2", 3.4, 22) + circle(0, 30, 40, c, false, 3.4) + R(-10, lerp(-20, -h + 24, k), 20, lerp(30, h - 14, k), c, 0, 6) + [0, 1, 2, 3, 4].map(function (i) { return line(22, -h + 40 + i * 46, 36, -h + 40 + i * 46, INK, 3.4); }).join("") + E(-12, 20, 7, 10, "#fff", 0, ' opacity=".6"')); }
function worm(x, y, s, t, dead, i) { var a = dead ? 0 : 9 * Math.sin(t * 8 + i), c = dead ? "#b9b2a4" : "#f1dfa8", d = "M-44 0 Q-22 " + f(-26 + a) + " 0 0 T44 0"; return G(x, y, s, thick(d, c, 15) + (dead ? pth("M34 -9 l9 9 M43 -9 l-9 9", INK, 3) : circle(38, -4, 3, INK, false, .1) + circle(47, -3, 3, INK, false, .1)), (i * 67) % 360); }
// كتاب مفتوح (صفحتين)؛ o.k الفتح، o.h العنوان، o.L السطور على الشمال، o.R على اليمين: [نص, لون, ثخانة]، o.mark [من, لحد] سطور يمين متعلمة وmk تقدمها
function book(x, y, s, t, o) {
  var k = o.k == null ? 1 : o.k, g = '<ellipse cx="0" cy="250" rx="' + f(300 * lerp(.55, 1, k)) + '" ry="20" fill="' + INK + '" opacity=".22"/>';
  if (k <= .5) { var q = lerp(1, .06, k * 2); g += shape("M0 -210 H250 V236 H0 Z", PAGE, true, 3.6) + '<g transform="scale(' + f(1) + ' 1)"><g transform="scale(' + q.toFixed(3) + ' 1)">' + R(0, -222, 262, 470, LEA, 4, 8) + '<rect x="0" y="-222" width="262" height="470" fill="url(#hatchD)"/>' + '<rect x="24" y="-196" width="214" height="418" rx="6" fill="none" stroke="' + GOLD + '" stroke-width="5"/>' + T("THE", 131, -60, 34, "#f0d792", 800) + T("BIBLE", 131, 0, 62, "#f0d792", 900) + line(66, 34, 196, 34, GOLD, 4) + '</g></g>' + R(-10, -224, 20, 474, LEAD, 3.4, 6); return G(x - 131 * (1 - k * 2), y, s, g); }
  var w = lerp(.06, 1, (k - .5) * 2);
  [1, -1].forEach(function (d) { var L = d < 0 ? o.L : o.R, z = d < 0 ? w : 1, c = '<g transform="scale(' + z.toFixed(3) + ' 1)">';
    c += shape("M0 -214 L" + d * 288 + " -222 V244 L0 252 Z", o.cover || LEA, true, 4) + shape("M0 -196 C" + d * 70 + " -222 " + d * 200 + " -222 " + d * 272 + " -204 V222 C" + d * 200 + " 204 " + d * 70 + " 204 0 232 Z", "#e6d9b8", false, 2.6) + shape("M0 -202 C" + d * 70 + " -230 " + d * 200 + " -230 " + d * 266 + " -212 V210 C" + d * 200 + " 194 " + d * 70 + " 194 0 222 Z", PAGE, false, 3) + '<path d="M0 -202 C' + d * 16 + ' -210 ' + d * 30 + ' -214 ' + d * 44 + ' -217 V203 C' + d * 28 + ' 207 ' + d * 14 + ' 213 0 222 Z" fill="' + INK + '" opacity=".09"/>';
    if (L) L.forEach(function (ln, i) { var Y = -150 + i * (o.lh || 38), cx = d * 142; if (d > 0 && o.mark && i >= o.mark[0] && i <= o.mark[1]) { var n = o.mark[1] - o.mark[0] + 1, m = clamp((o.mk || 0) * n - (i - o.mark[0])); c += '<rect x="26" y="' + (Y - 25) + '" width="' + f(232 * m) + '" height="33" rx="4" fill="#ffd23f" opacity=".85"/>'; } if (ln[0] === "~") c += '<path d="M' + (cx - 108) + ' ' + (Y - 8) + ' h' + (216 - (hash(i + d * 3) * 60 | 0)) + '" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round" opacity=".5"/>'; else c += T(ln[0], cx, Y, ln[2] || 25, ln[1] || INK, ln[3] || 800); });
    g += c + '</g>'; });
  return G(x, y, s, g + line(0, -202, 0, 224, INK, 3) + shape("M-9 216 V268 L0 258 L9 268 V216 Z", RED, false, 2.4));
}
// لوحين حجر (شريعة موسى) — رمز، من غير رسم أي نبي
function tablets(x, y, s, t, k) { var g = '<circle r="' + f(230 + 10 * Math.sin(t * 2)) + '" fill="url(#glowW)" opacity="' + f(k == null ? 1 : k) + '"/>'; [-1, 1].forEach(function (d) { var X = d * 72; g += G(X, 0, 1, shape("M-58 130 V-70 C-58 -124 58 -124 58 -70 V130 Z", "#8d8677", false, 3.4) .replace("M-58", "M-52") + shape("M-62 126 V-74 C-62 -128 62 -128 62 -74 V126 Z", STONE, true, 3.6) + [0, 1, 2, 3, 4].map(function (i) { return pth("M-38 " + (-52 + i * 36) + " h" + (76 - ((i * 23 + (d > 0 ? 9 : 0)) % 30)), "#5d574b", 8) + pth("M-38 " + (-49 + i * 36) + " h" + (76 - ((i * 23 + (d > 0 ? 9 : 0)) % 30)), "#d8d2c4", 2.4); }).join("") + pth("M40 126 l-12 -26 l8 -14", INK, 2.4)); }); return G(x, y, s, g); }
// رق (مخطوطة) — رمز لزمن عيسى
function scroll(x, y, s, t) { var g = '<circle r="200" fill="url(#glowW)"/>' + shape("M-104 -84 H104 V84 H-104 Z", "#efe0b8", true, 3.4) + [0, 1, 2, 3, 4].map(function (i) { return pth("M-72 " + (-54 + i * 27) + " h" + (144 - (i * 31) % 40), GREY, 6); }).join(""); [-1, 1].forEach(function (d) { g += R(d * 112 - 17, -100, 34, 200, "#e2cf9f", 3.4, 14) + R(d * 112 - 8, -124, 16, 26, "#8a5a3c", 3, 5) + R(d * 112 - 8, 98, 16, 26, "#8a5a3c", 3, 5); }); return G(x, y, s, g); }
// ── الخط الزمني: موسى (320) ← عيسى (980) ← القرآن (1640). نفس الرسمة لكل المشاهد ──
var TX = [320, 770, 1220];
function timeline(t, on, o) {
  o = o || {}; var s = '<rect x="-900" y="-700" width="3900" height="2400" fill="#efe3c6"/><rect x="-900" y="-700" width="3900" height="2400" fill="url(#grid)"/>';
  s += shape("M-900 800 C-500 640 -300 760 0 690 C200 640 420 640 560 700 C800 770 1000 700 1300 730 C1600 700 1800 740 2200 700 C2500 690 2800 740 3000 700 V1700 H-900 Z", "#dcc79c", true, 3);
  s += shape("M-120 716 L120 470 L200 540 L320 452 L420 540 L470 500 L600 726 Z", "#c5b08a", true, 3);
  s += thick("M-900 800 H3000", "#b98d5a", 26); for (var i = -14; i < 50; i++) s += line(i * 60, 790, i * 60, 810, INK, 3);
  var st = [["LAW OF MOSES", tablets(TX[0], 440, 1.12, t, on[0]), "#5d574b"], ["JESUS", scroll(TX[1], 500, 1.05, t), "#8a5a3c"], ["QURAN", mushaf(TX[2], 470, .82, t, 1, "ٱلۡقُرۡءَانُ"), MGREEN]];
  st.forEach(function (q, i) { var k = on[i]; s += '<g opacity="' + f(lerp(.32, 1, k)) + '">' + q[1] + '</g>' + circle(TX[i], 800, 25, INK) + circle(TX[i], 800, 20, k > .4 ? ORANGE : PUTTY, false, 3); if (k > 0) s += circle(TX[i], 800, 26 + 14 * ((t * 1.2) % 1), "none", false, 3).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '" opacity="' + f(k * (1 - (t * 1.2) % 1)) + '"'); s += tag(q[0], TX[i], 880, k > 0 ? .4 : 0, q[2], 40, "#fbf7ea"); });
  return s;
}
function person(x, y, s, t, who, o) { return HR.head(x, y, s, t, who, o); }
function kippa() { return '<path d="M-92 -196 C-84 -262 84 -262 92 -196 C40 -222 -40 -222 -92 -196 Z" fill="#3f6fa8" stroke="' + INK + '" stroke-width="3.6"/><path d="M-84 -206 C-40 -236 40 -236 84 -206" stroke="#f3cf7a" stroke-width="6" fill="none"/>'; }
function beard(col) { return '<path fill-rule="evenodd" d="M-150 -6 C-150 60 -138 130 -104 180 C-70 226 -34 240 0 240 C34 240 70 226 104 180 C138 130 150 60 150 -6 C138 50 118 78 92 88 C60 82 30 88 0 92 C-30 88 -60 82 -92 88 C-118 78 -138 50 -150 -6 Z M-46 122 C-20 108 20 108 46 122 C36 146 -36 146 -46 122 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3.4"/>' + pth("M-90 130 q14 40 36 60 M90 130 q-14 40 -36 60 M0 172 v44 M-34 168 q4 30 14 44 M34 168 q-4 30 -14 44", "#7d5d47", 4); }
function plate(x, y, s, inner) { return G(x, y, s, E(5, 10, 170, 46, INK, 0) + E(0, 0, 170, 46, "#fbfaf2", 3.6) + E(0, -3, 122, 30, "#ece5d2", 2.4) + (inner || "")); }
// ── المشاهد (u = الثواني من أول السطر) ──
var C = camPush(320, 522, 1, 1.06);
// 0: Is the ban on pork just an Islamic rule?
shot(0, camPush(320, 540, 1.0, 1.03), function (u, d, t) {
  var s = wall("#e9ddc0", 812, "#b7c98c");
  for (var i = 0; i < 7; i++) s += R(-60 + i * 120, 690, 26, 150, "#d9b27a", 3, 5); s += R(-200, 722, 1100, 24, "#d9b27a", 3) + R(-200, 778, 1100, 24, "#d9b27a", 3);
  s += pig(285, 725, 1.1, t, {}) + ban(320, 700, 226, (u - .33) / .28, .94);
  s += op(kk(u, .9, 1.1) * (1 - kk(u, 1.6, 1.8)), halo("PORK?", 320, 270, 104, RED));
  var k = pop(u - 1.8); if (k > 0) s += G(320, 230, k * .74, mushaf(0, 0, 1, t, 1, "ٱلۡقُرۡءَانُ")) + op(kk(u, 2.0, 2.2), halo("Only Islam?", 320, 432, 52, MGREEN));
  return s + qq(560, 180, 1.0, u - 2.2, t);
});
// 1: Many people think it's only about health.
shot(1, camPush(320, 540, 1.05, 1), function (u, d, t) {
  var s = wall("#dfe6dc"), k = pop(u - .35);
  s += person(320, 760, .92, t, "host", { h: .45, side: .15, look: [0, -8], mood: "calm", bpop: 1 });
  s += pbub(430, 480, u - .15, circle(0, 0, 17, "#fff", false, 3)) + pbub(400, 440, u - .22, circle(0, 0, 25, "#fff", false, 3));
  if (k > 0) { s += G(320, 252, k, shape("M-210 70 C-290 60 -280 -40 -204 -46 C-200 -130 -80 -150 -36 -104 C10 -160 130 -146 146 -76 C240 -90 290 10 218 56 C200 120 90 130 50 94 C10 134 -100 134 -130 92 C-160 104 -196 96 -210 70 Z", "#fff", false, 4));
    s += heart(214, 262, 2.3 + .16 * Math.sin(t * 7), "#d9574a") + pth("M160 262 h26 l12 -26 l18 52 l14 -38 l10 12 h26", "#fff", 7);
    s += op(kk(u, .8, 1.05), G(320, 262, 1, R(-13, -44, 26, 88, OLIVE, 3, 4) + R(-44, -13, 88, 26, OLIVE, 3, 4) + R(-12, -12, 24, 24, OLIVE, 0)));
    s += op(kk(u, 1.0, 1.2), worm(430, 256, 1.15, t, 0, 0) + worm(424, 298, .8, t, 0, 0)); }
  return s + op(kk(u, 1.1, 1.3), halo("HEALTH", 320, 452, 66, BLUE));
});
// 2: So if you cook it well, it's fine... right?
shot(2, camPush(320, 560, 1.08, 1), function (u, d, t) {
  var c = kk(u, .4, 1.25), s = wall("#efe3c6") + pan(c, t, 1) + steam(320, 560, t, 5, c, 210) + thermo(560, 480, c);
  return s + okBig(190, 330, 2.0, u - 1.23) + op(kk(u, 1.23, 1.4), halo("fine?", 190, 460, 54, OLIVE)) + qq(380, 320, 1.6, u - 1.7, t);
});
// 3: Not quite. Cooking can kill parasites, but it doesn't change the ruling.
shot(3, function (u) { var k = kk(u, .55, 1.0) * (1 - kk(u, 2.1, 2.5)); return [320, lerp(545, 560, k), 1 + .06 * k]; }, function (u, d, t) {
  var z = kk(u, .55, .95) * (1 - kk(u, 2.15, 2.45)), s = wall("#efe3c6") + pan(1, t, 1) + steam(320, 560, t, 5, 1, 210) + thermo(560, 480, 1), i;
  s += op(1 - kk(u, .5, .7), xBig(320, 330, 2.5, u + .03));
  if (z > 0) { var dead = u > 1.55, g = '<rect x="-250" y="-250" width="500" height="500" fill="#a5663a"/><rect x="-250" y="-250" width="500" height="500" fill="url(#hatchD)"/>' + pth("M-240 -90 q120 -50 240 0 t240 0 M-240 60 q120 -50 240 0 t240 0 M-240 170 q120 -50 240 0 t240 0", "#c98a55", 12); [[-90, -80], [70, -100], [-20, 20], [110, 50], [-110, 100], [30, 130]].forEach(function (q, j) { g += worm(q[0], q[1], 1.15, t, u > 1.42 + j * .07, j * 2 + 1); }); s += line(320, 640, 320, 560, INK, 4) + G(275, 350, z, circle(6, 8, 206, INK) + inset(0, 0, 202, g, 1)) + op(z, halo(dead ? "parasites ✓ dead" : "parasites", 320, 625, 48, dead ? OLIVE : BLUE)); }
  s += ban(290, 380, 180, (u - 2.87) / .28) + op(kk(u, 3.15, 3.35), tag("RULING: STILL THE SAME", 320, 640, u - 3.15, RED, 36, "#fbf7ea"));
  return s;
});
// 4: In the Quran, the flesh of swine is forbidden in four different verses.
shot(4, camPush(320, 522, 1, 1.03), function (u, d, t) {
  var s = wall("#e6ead6") + mushaf(320, 700, 1.02, t, 1, "ٱلۡقُرۡءَانُ"), n = 1 + kk(u, .75, 1.1);
  s += op(kk(u, .1, .5), verseCard(86, ["﴿ حُرِّمَتۡ عَلَيۡكُمُ ٱلۡمَيۡتَةُ", "وَٱلدَّمُ وَلَحۡمُ ٱلۡخِنزِيرِ ﴾"], 47, n, [INK, u > 1.3 ? RED : INK]));
  s += op(kk(u, .85, 1.2), T("“Forbidden to you are carrion,", 320, 350, 29, INK, 700) + '<text x="320" y="390" text-anchor="middle" style="font:700 29px Noto Sans Arabic;fill:' + INK + '">blood, and <tspan style="font-weight:900;fill:' + RED + '">the flesh of swine</tspan>”</text>' + T("Quran 5:3 (part of the verse)", 320, 430, 23, GREY, 700));
  [["2:173", 92], ["5:3", 244], ["6:145", 396], ["16:115", 548]].forEach(function (q, i) { var k = pop(u - 2.6 - i * .2); if (k > 0) s += G(q[1], 968 - 4 * Math.abs(Math.sin(t * 3 + i)), k, card(-69, -33, 138, 62, MGREEN) + T(q[0], 0, 11, 34, "#fff3cf", 900)); });
  return s;
});
// 5: One of them gives the reason in a single word: rijs, meaning impure.
shot(5, camPush(320, 500, 1, 1.05), function (u, d, t) {
  var a = kk(u, 2.05, 2.4), s = wall("#e6ead6") + mushaf(320, 770, .92, t, 1, "ٱلۡأَنۡعَامِ");
  s += verseCard(96, ["﴿ أَوۡ لَحۡمَ خِنزِيرࣲ", "فَإِنَّهُۥ رِجۡسٌ ﴾"], 56, 3, [INK, a > .3 ? RED : INK]);
  s += op(1 - a, T("“…or the flesh of swine,", 320, 398, 31, INK, 700) + T("for it is …”", 320, 440, 31, INK, 700) + T("Quran 6:145 (part of the verse)", 320, 486, 23, GREY, 700));
  if (a > 0) s += G(320, 470, pop(u - 2.05), card(-230, -98, 460, 186, "#fbf7ea") + T("RIJS", 0, u > 3.0 ? -14 : 28, 88, MGREEN, 900) + op(kk(u, 3.05, 3.3), T("= IMPURE", 0, 62, 60, RED, 900)));
  return s;
});
// 6: But this didn't begin with Islam. (الخط الزمني بيرجع لورا)
shot(6, function (u) { var k = kk(u, .35, 1.45); return [lerp(1220, 545, k), 560, lerp(1.08, .84, k)]; }, function (u, d, t) {
  var s = timeline(t, [kk(u, 1.0, 1.4), kk(u, .7, 1.0), 1]), X = lerp(1220, 545, kk(u, .35, 1.45));
  s += xBig(1220, 215, 1.1, u - .2) + halo("the beginning?", 1220, 140, 46, INK);
  for (var i = 0; i < 3; i++) s += op(kk(u, .75, .95) * (.4 + .6 * Math.abs(Math.sin(t * 6 - i))), shape("M" + f(X + 60 - i * 70) + " 180 l-54 44 l54 44 Z", ORANGE, false, 3.4));
  return s;
});
// 7: Open the Bible, to Leviticus, chapter eleven.
shot(7, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var s = wall("#e3dccb", 800, "#a87850"), k = kk(u, .12, .95), i;
  s += '<circle cx="320" cy="520" r="430" fill="url(#glowW)"/>' + book(320, 590, .98, t, { k: k, L: [["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["LEVITICUS", BLUE, 40, 900], ["", INK], [u > 1.9 ? "11" : "", RED, 96, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]].map(function (q, j) { return j === 0 && u < 1.0 ? ["~"] : q; }) });
  if (u > .5 && u < 1.3) for (i = 0; i < 4; i++) { var p = clamp((u - .5 - i * .13) / .35); if (p > 0 && p < 1) { var w = Math.cos(p * Math.PI); s += shape("M320 376 Q" + f(320 + w * 150) + " " + f(340 - 50 * Math.sin(p * 3.14)) + " " + f(320 + w * 280) + " 366 V806 Q" + f(320 + w * 150) + " " + f(790 - 40 * Math.sin(p * 3.14)) + " 320 826 Z", PAGE, false, 2.6); } }
  return s + tag("LEVITICUS 11", 320, 230, u - 1.75, BLUE, 52, "#fbf7ea");
});
// 8: It says the pig has a split hoof, but doesn't chew the cud.
function hoofBig(k, t) { var o = 12 + 16 * k; return shape("M-88 -230 L-70 -40 H70 L88 -230 Z", PK, true, 4) + [-1, 1].map(function (d) { return G(d * o, 0, 1, shape("M" + d * 72 + " -44 C" + d * 100 + " 10 " + d * 106 + " 70 " + d * 92 + " 104 C" + d * 60 + " 116 " + d * 24 + " 108 " + d * 4 + " 88 C" + d * 4 + " 40 " + d * 6 + " 0 " + d * 2 + " -44 Z", "#5d463b", true, 4) + pth("M" + d * 70 + " -16 q" + d * 14 + " 50 " + d * 8 + " 96", "#8d7061", 6)); }).join(""); }
shot(8, camPush(320, 530, 1, 1.03), function (u, d, t) {
  var b = kk(u, 1.85, 2.2), s = wall("#dfe6c8", 470, "#b7c98c");
  s += '<rect x="-700" y="' + f(lerp(1300, 560, b)) + '" width="2040" height="1000" fill="#d3deb4" stroke="' + INK + '" stroke-width="4"/>';
  s += pig(lerp(290, 250, b), lerp(640, 330, b), lerp(1.2, .92, b), t, { chew: u > 2.2 });
  if (b < 1) { var k = kk(u, 1.1, 1.4) * (1 - b); if (k > 0) s += line(369, 822, 394, 490, INK, 4, ' opacity="' + f(k) + '"') + G(400, 330, k, circle(6, 8, 172, INK) + inset(0, 0, 168, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ecd8"/>' + hoofBig(kk(u, 1.3, 1.65), t), 1)) + op(k, halo("split hoof", 230, 580, .1, BLUE)) + okBig(545, 200, 1.4, (u - 1.55) * (k > .1 ? 1 : 0)) + tag("SPLIT HOOF", 390, 545, (u - 1.35) * (b > .3 ? 0 : 1), BLUE, 40, "#fbf7ea"); }
  if (b > 0) { s += op(b, G(290, lerp(1100, 815, b), .98, cow(0, 0, 1, t, { st: kk(u, 2.4, 2.7) })));
    s += tag("split hoof ✓", 172, 130, u - 2.05, OLIVE, 30, "#fbf7ea") + tag("chews cud ✗", 470, 130, u - 2.5, RED, 30, "#fbf7ea") + xBig(545, 330, 1.25, u - 2.55) + tag("chews cud ✓", 320, 612, u - 2.75, OLIVE, 34, "#fbf7ea"); }
  return s;
});
// 9: So it's unclean, and its meat must not be eaten.
shot(9, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = kk(u, .85, 1.2), s = wall("#e3dccb", lerp(900, 760, a), "#a87850");
  s += book(320, lerp(540, 350, a), lerp(1, .92, a), t, { lh: 40, L: [["LEVITICUS", BLUE, 38, 900], ["11:7–8", RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["", INK], ["(KJV)", GREY, 22], ["~"]], mark: u < .95 ? [0, 2] : [0, 5], mk: u < .95 ? kk(u, .1, .5) : lerp(.5, 1, kk(u, 1.05, 1.9)) });
  if (a > 0) s += op(a, plate(320, 860, 1.5, steam(0, -60, t, 3, .8, 90) + steak(0, -22, .78, 1))) + ban(320, 828, 150, (u - 1.75) / .28);
  return s;
});
// 10: Deuteronomy repeats the same command.
shot(10, camPush(320, 540, 1.04, 1), function (u, d, t) {
  var s = wall("#e3dccb"), k = kk(u, 0, .4), F = function (h, r, a, m) { return { lh: 40, L: [[h, BLUE, h.length > 9 ? 31 : 38, 900], [r, RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…it is", INK, 31], ["UNCLEAN", RED, 42, 900], ["unto you: ye", INK, 30], ["shall NOT EAT", RED, 32, 900], ["of their", INK, 31], ["flesh…”", INK, 31], ["(KJV)", GREY, 22], ["~"], ["~"]].map(function (q, i) { return a ? [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["(KJV)", GREY, 22], ["~"], ["~"]][i] : q; }), mark: [0, 5], mk: m }; };
  s += book(320, lerp(420, 285, k), .9, t, F("LEVITICUS", "11:7–8", 1, 1)) + book(320, lerp(1400, 790, k), .9, t, F("DEUTERONOMY", "14:8", 0, kk(u, .72, 1.4)));
  return s + pbub(320, 536, u - 1.05, circle(4, 6, 48, INK) + circle(0, 0, 48, ORANGE, false, 3.4) + R(-24, -16, 48, 11, "#fff", 0, 3) + R(-24, 6, 48, 11, "#fff", 0, 3));
});
// 11: That's the law of Moses, given many centuries before the Quran.
shot(11, function (u) { var k = kk(u, 1.3, 2.75); return [lerp(320, 770, k), lerp(540, 430, k), lerp(1.2, .5, k)]; }, function (u, d, t) {
  var s = timeline(t, [1, kk(u, 1.9, 2.2) * .5, kk(u, 2.5, 2.9)]), k = kk(u, 1.35, 2.75), P = [], i;
  if (u < 1.6) for (i = 0; i < 10; i++) { var a = i / 10 * 6.283 + t * .3; s += op(.7 * (1 - kk(u, 1.2, 1.6)), line(320 + Math.cos(a) * 220, 440 + Math.sin(a) * 220, 320 + Math.cos(a) * 258, 440 + Math.sin(a) * 258, GOLD, 9)); }
  for (i = 0; i <= 30; i++) { var p = i / 30 * k; P.push([lerp(340, 1200, p), 210 - Math.sin(p * Math.PI) * 330]); }
  if (k > .02) { s += thick(poly(P), ORANGE, 26); var e = P[30], b = P[27], an = Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3; s += G(e[0], e[1], 1, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), an); }
  return s + op(kk(u, 1.95, 2.25), halo("MANY CENTURIES", 770, 60, 104, INK));
});
// 12: Observant Jews still keep it today, and Jesus himself was born under that law.
shot(12, function (u) { return u < 1.5 ? [320, 540, 1 + u * .03] : [lerp(500, 545, kk(u, 1.5, 3.6)), 540, lerp(.95, .84, kk(u, 1.6, 3.6))]; }, function (u, d, t) {
  if (u < 1.5) { var s = wall("#dfe6e6", 830, "#a87850"), sh = Math.sin(clamp((u - .2) / 1.2) * 12) * 5; s = wall("#dfe6e6") + R(410, 120, 170, 210, "#bcd3dc", 4) + line(495, 120, 495, 330, INK, 4) + line(410, 225, 580, 225, INK, 4) + R(60, 130, 210, 150, "#8a5a3c", 4) + [0, 1, 2, 3, 4].map(function (i) { return R(74 + i * 38, 150, 30, 126, [BLUE, RED, OLIVE, GOLD, "#7b5c8e"][i], 3); }).join("");
    s += person(320, 520, .86, t, "jew", { h: .12, side: .1, mood: "smile", rot: sh, over: beard("#4a3325") + kippa() }) + R(-700, 830, 2040, 900, "#a87850", 4) + '<rect x="-700" y="830" width="2040" height="900" fill="url(#hatchD)"/>';
    s += plate(lerp(320, 430, kk(u, .75, 1.1)), 900, 1.15, steak(0, -20, .76, 1)) + ban(lerp(320, 430, kk(u, .75, 1.1)), 880, 96, (u - .84) / .25) + tag("TODAY", 160, 890, u - 1.05, BLUE, 44, "#fbf7ea"); return s; }
  var g = timeline(t, [1, kk(u, 1.6, 1.9), 0]), k = kk(u, 2.6, 3.3), Q = [], i; for (i = 0; i <= 20; i++) { var p = i / 20 * k; Q.push([lerp(400, 700, p), 300 - Math.sin(p * Math.PI) * 130]); }
  if (k > .03) { var e = Q[20], b = Q[17]; g += thick(poly(Q), ORANGE, 15) + G(e[0], e[1], .62, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3); }
  return g + op(kk(u, 2.95, 3.2), halo("“made under the law”", 545, 110, 54, INK) + halo("Galatians 4:4", 545, 1000, 42, GREY));
});
// 13: Most Christians believe this rule no longer applies to them.
shot(13, camPush(320, 540, 1.05, 1), function (u, d, t) {
  var s = wall("#e8dccb"), k = pop(u - .95);
  s += person(320, 730, .92, t, "chr", { h: .3, side: .1, mood: u > 1.6 ? "smile" : "calm", look: [0, -4] }) + G(320, 1000, 1, pth("M-70 -76 Q0 26 70 -76", GOLD, 5) + R(-7, -28, 14, 66, GOLD, 3, 2) + R(-23, -10, 46, 14, GOLD, 3, 2) + R(-5, -10, 10, 14, GOLD, 0));
  if (k > 0) s += G(320, 262, k, shape("M-250 -130 H250 Q270 -130 270 -110 V110 Q270 130 250 130 H50 L4 184 L-10 130 H-250 Q-270 130 -270 110 V-110 Q-270 -130 -250 -130 Z", "#fff", false, 4) + G(-150, 0, .3, book(0, 0, 1, t, { L: [["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["RULE", BLUE, 60, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]] })) + op(kk(u, 1.55, 1.75), T("No longer", 96, -22, 54, INK, 900) + T("applies", 96, 42, 54, INK, 900)) + op(kk(u, 2.0, 2.2), T("Mark 7 · Acts 10", 96, 94, 28, GREY, 800)));
  return s;
});
// 14: But the text is still there.
shot(14, camMove([320, 540, 1], [440, 500, 1.55]), function (u, d, t) {
  return wall("#e3dccb", 850, "#a87850") + '<circle cx="320" cy="500" r="460" fill="url(#glowW)"/>' + book(320, 540, 1, t, { lh: 40, L: [["LEVITICUS", BLUE, 38, 900], ["11:7–8", RED, 44, 900], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"], ["~"]], R: [["“…he is", INK, 31], ["UNCLEAN", RED, 42, 900], ["to you.", INK, 31], ["Of their flesh", INK, 30], ["shall ye", INK, 31], ["NOT EAT…”", RED, 38, 900], ["", INK], ["(KJV)", GREY, 22], ["~"]], mark: [0, 5], mk: kk(u, .2, 1.1) }) + sparkle(470, 480, t, kk(u, .9, 1.2), 7, 190);
});
// 15: So the ban on pork isn't just a Muslim diet rule. It's a command far older than Islam.
shot(15, function (u) { if (u < 2.95) return [320, 530, 1 + u * .015]; var k = kk(u, 3.0, 4.6); return [lerp(1220, 770, k), lerp(540, 430, k), lerp(1, .5, k)]; }, function (u, d, t) {
  if (u < 2.95) { var s = wall("#e9ddc0", 800, "#b7c98c"); s += pig(290, 740, 1.05, t, {}) + ban(312, 690, 205, (u - .2) / .28, .94) + G(178, 262, pop(u - 1.55) * .56, mushaf(0, 0, 1, t, 1, "ٱلۡقُرۡءَانُ")) + G(468, 270, pop(u - 2.05), plate(0, 20, .86, G(0, -14, 1, shape("M-50 0 C-40 -40 40 -40 50 0 Z", "#7f9a4a", true, 3) + circle(-16, -14, 13, "#d9574a", false, 3) + circle(22, -8, 12, "#f2c26a", false, 3)))) + op(kk(u, 1.4, 1.6), halo("JUST a diet rule?", 320, 446, 52, INK)); return s + xBig(320, 262, 1.7, u - 2.5); }
  var g = timeline(t, [kk(u, 4.0, 4.5), kk(u, 3.7, 4.0) * .8, 1]), k = kk(u, 3.2, 4.5), P = [], i;
  for (i = 0; i <= 30; i++) { var p = i / 30 * k; P.push([lerp(1200, 340, p), 210 - Math.sin(p * Math.PI) * 330]); }
  if (k > .02) { var e = P[30], b = P[27]; g += thick(poly(P), ORANGE, 26) + G(e[0], e[1], 1, shape("M-50 -54 L48 0 L-50 54 Z", ORANGE, false, 6), Math.atan2(e[1] - b[1], e[0] - b[0]) * 57.3); }
  return g + op(kk(u, 3.95, 4.3), halo("FAR OLDER", 770, 70, 150, RED));
});
