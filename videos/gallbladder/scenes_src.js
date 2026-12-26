// ── المشاهد ──
var C0 = [320, 522];
// 0: Which organ in your body stores a green liquid, and squeezes it out when you eat?
shot(0, function (u) { var a = kk(u, 0.75, 1.5), b = kk(u, 3.1, 3.6), k = a - b * 0.62; return [320, lerp(540, 455, k), lerp(1, 1.95, k)]; }, function (u, d, t) {
  var sq = Math.max(kk(u, 2.55, 2.85) - kk(u, 3.6, 4.0), 0), e = kk(u, 3.2, 3.6), ch = u > 3.75, hy = lerp(232, 34, e) + (ch ? 185 * kk(u, 3.8, 4.15) : 0), hx = lerp(146, 48, e) + (ch ? 92 * kk(u, 3.8, 4.1) : 0);
  var fork = '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(-38) + ')">' + '<path d="M0 26 V-40" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M0 26 V-40" stroke="#c7ccd2" stroke-width="4" stroke-linecap="round"/><path d="M-8 -62 V-46 Q0 -34 8 -46 V-62 M0 -62 V-40" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + (ch ? "" : G(0, -68, 0.5, circle(-14, 0, 17, "#c5713e", true, 4) + circle(12, 4, 18, "#d98a4d", true, 4))) + '</g>';
  var s = room(t) + '<ellipse cx="320" cy="1022" rx="120" ry="13" fill="#2a2622" opacity=".25"/>';
  s += manF(320, 238, 1, { xr: kk(u, 0.5, 0.95), bil: { hl: 0.3 + 0.7 * kk(u, 1.3, 1.7), sq: sq, conc: 0.35, open: sq, dim: 0.15 }, over: u > 2.6 ? op(sq, bflow(CYS.concat(CBD.slice(1)), t, 9, 0.8, 9)) : "", m: u > 3.35 && !ch ? 1 : 0, chew: ch, up: 1 - e, ly: 1, L: [-128, 268], bL: 1, R: [hx, hy], bR: -1, nhR: 1, front: fork + fist(hx, hy + 6, -38) }, t);
  s += qM(452, 262, u - 0.95, t, 0.5 * (1 - kk(u, 3.1, 3.4)));
  return s;
});
// 1: It's your gallbladder, a small pouch tucked under your liver.
shot(1, camMove([250, 520, 1.5], [312, 500, 1.02]), function (u, d, t) {
  var s = bil({ hl: 1, conc: 0.35, dim: 0.25, livGlow: kk(u, 2.1, 2.5) }, t);
  s += labL(200, 600, 200, 704, "gallbladder", "#55752a", kk(u, 0.3, 0.9), 38) + op(kk(u, 2.25, 2.6), T("LIVER", 230, 306, 52, "#fff", 900));
  s += op(kk(u, 1.1, 1.5) * (1 - kk(u, 2.2, 2.6)), ring(206, 536, 142, t, kk(u, 1.1, 1.8)));
  return s;
});
// 2: Your liver makes that liquid, called bile, up to a liter a day.
shot(2, camMove([300, 360, 1.3], [320, 545, 1.0]), function (u, d, t) {
  var s = bil({ conc: 0.35, dim: 0.72, fill: 0.7, livGlow: 0.7 }, t), k = kk(u, 0.2, 0.7);
  var L0 = [[130, 330], [180, 260], [250, 230], [320, 220], [200, 360], [290, 300], [430, 230], [120, 400], [480, 250], [360, 280]];
  s += clipD(LIVD, L0.map(function (q, i) { var p = wrap(t * 0.55 + i * 0.37, 0, 1), to = i % 3 === 2 || q[0] > 400 ? [424, 294] : [272, 332]; return op(k * Math.min(1, p * 5) * (1 - Math.pow(p, 6)), drop(lerp(q[0], to[0], p * p), lerp(q[1], to[1], p * p), 0.62 * Math.min(1, p * 3), BILE)); }).join(""));
  s += op(k, bflow(HEPA, t, 5, 0.6, 5.5) + bflow(HEPB, t, 5, 0.6, 5.5));
  s += op(1 - kk(u, 1.3, 1.6), T("LIVER", 215, 250, 0.1, "#fff", 900)) + op(kk(u, 1.4, 1.7), halo("bile", 480, 440, 64, "#55752a"));
  // زجاجة لتر
  var f0 = kk(u, 1.95, 3.1), B = "M-34 -190 V-140 C-36 -110 -76 -104 -78 -64 V150 Q-78 172 -56 172 H56 Q78 172 78 150 V-64 C76 -104 36 -110 34 -140 V-190 Z", lv = lerp(170, -60, f0);
  s += pbub(470, 760, u - 1.75, '<path d="' + B + '" fill="#eef4f2" stroke="' + INK + '" stroke-width="4"/>' + clipD(B, '<path d="M-90 ' + f(lv) + ' q22 ' + f(-8 * Math.sin(t * 6)) + ' 45 0 t45 0 t45 0 t45 0 V190 H-90 Z" fill="' + BILE + '"/>') + '<path d="' + B + '" fill="none" stroke="' + INK + '" stroke-width="4"/>' + R(-40, -208, 80, 24, "#55752a", 3, 5) + [-60, 0, 60, 120].map(function (y) { return line(50, y, 76, y, INK, 3); }).join("") + '<path d="M-58 -50 V130" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>' + op(kk(u, 2.35, 2.6), halo("1 L", -4, 60, 66, INK)));
  // قرص 24 ساعة
  s += pbub(190, 800, u - 2.7, circle(0, 0, 88, "#fbf7ea", false, 5) + (function () { var a = Math.min(0.999, kk(u, 2.75, 3.5)) * 2 * Math.PI, x = Math.sin(a) * 74, y = -Math.cos(a) * 74; return '<path d="M0 0 V-74 A74 74 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" opacity=".3"/>' + line(0, 0, x * 0.85, y * 0.85, INK, 5); })() + halo("24 h", 0, 20, 46, INK));
  return s;
});
// 3: Between meals, your gallbladder stores it and makes it more concentrated.
shot(3, camMove([300, 500, 1.15], [215, 535, 1.75]), function (u, d, t) {
  var fl = lerp(0.25, 1, kk(u, 0.8, 2.2)), c = kk(u, 2.05, 3.0), s = bil({ fill: fl, conc: c, dim: 0.35, hl: 0 }, t);
  s += op(1 - kk(u, 2.1, 2.5), bflow(HEPA, t, 5, 0.6, 5.5) + bflow(HEPB, t, 5, 0.6, 5.5) + bflow(CYS.slice().reverse(), t, 5, 0.8, 4.2));
  if (u < 2) s += op(1 - kk(u, 0.75, 1.05), G(420, 770, 0.72, circle(0, 0, 205, '#c9dbe0', true, 4) + E(0, 0, 118, 118, "#fbf7ea", 4) + E(0, 0, 78, 78, "#f3ecd8", 2.4) + line(-150, -70, -150, 80, INK, 8) + '<path d="M-166 -96 V-60 Q-150 -44 -134 -60 V-96 M-150 -96 V-50" stroke="' + INK + '" stroke-width="5" fill="none"/>' + line(150, -90, 150, 80, INK, 10)));
  if (u > 1.95) for (var i = 0; i < 12; i++) { var q = wrap(t * 0.8 + i / 12, 0, 1), sd = i % 2 ? 1 : -1, y = 60 + hash(i + 2) * 110, a = kk(u, 1.95, 2.3); var lx = sd * (28 + q * 86), r = GBR * Math.PI / 180, X = NECK[0] + GBS * (lx * Math.cos(r) - y * Math.sin(r)), Y = NECK[1] + GBS * (lx * Math.sin(r) + y * Math.cos(r)); s += op(a * Math.sin(q * Math.PI), drop(X, Y, 0.42, WAT, sd > 0 ? -66 : 114)); }
  s += op(kk(u, 2.2, 2.5), halo("water out", 150, 722, 30, BLUE)) + op(kk(u, 1.4, 1.7) * (1 - kk(u, 1.95, 2.15)), halo("stored", 150, 722, 34, "#55752a"));
  return s;
});
// 4: Then you bite into a juicy burger.
shot(4, camPush(320, 522, 1, 1.07), function (u, d, t) {
  var up = kk(u, 0.02, 0.36), dn = kk(u, 0.62, 0.95), by = lerp(lerp(150, 2, up), 118, dn), bit = u > 0.6, s = room(t);
  var bg = burger(0, by, 0.74, bit, t), fing = "";
  [-1, 1].forEach(function (q) { for (var i = 0; i < 4; i++) fing += '<path d="M' + f(q * 88) + ' ' + f(by - 22 + i * 17) + ' L' + f(q * (50 + (i === 0 || i === 3 ? 6 : 0))) + ' ' + f(by - 20 + i * 16) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M' + f(q * 88) + ' ' + f(by - 22 + i * 17) + ' L' + f(q * (50 + (i === 0 || i === 3 ? 6 : 0))) + ' ' + f(by - 20 + i * 16) + '" stroke="' + SKM + '" stroke-width="14.5" stroke-linecap="round"/>'; });
  var dr = ""; if (bit) for (var j = 0; j < 5; j++) { var p = wrap(t * 0.95 + j / 5, 0, 1); dr += op((1 - p) * 1.6, drop(-52 + j * 26, by + 50 + p * p * 190, 0.36 + 0.1 * (j % 2), FAT)); }
  s += manF(320, 470, 2, { bust: 1, m: !bit && u > 0.18 ? 1 : 0, chew: bit && u > 0.72, up: 0.6, ly: 2, closed: bit && u > 1.0, L: [-88, by + 8], bL: 1, R: [88, by + 8], bR: -1, nh: 1, front: bg + fing + dr }, t);
  if (bit && u < 0.95) for (var c = 0; c < 9; c++) { var a = c * 0.7, r = (u - 0.6) * 520; s += op(1 - (u - 0.6) / 0.35, circle(320 + Math.cos(a) * r, 420 + Math.sin(a) * r * 0.7, 6, "#e3a457", false, 2)); }
  s += R(-600, 1010, 1840, 400, "#9a6a3e", 3.4) + '<rect x="-600" y="1010" width="1840" height="400" fill="url(#hatch)"/>';
  return s;
});
// 5: When that fat reaches your small intestine, a hormone called CCK sends the signal.
var FP = [[500, 330], [520, 440], [480, 560], [404, 604], [350, 596], [300, 622], [284, 690], [282, 790]], SIG = [[262, 720], [180, 760], [106, 716], [92, 640], [140, 612]];
function fatIn(t, k, o) { var s = ""; for (var i = 0; i < 7; i++) { var q = along(FP.slice(5).concat([[306, 850], [380, 884], [470, 872]]), clamp(0.06 + i * 0.12)); s += op(k, fatB(q[0] + 7 * Math.sin(t * 2 + i * 2), q[1] + 6 * Math.cos(t * 1.7 + i), (o || 1) * (11 + (i % 3) * 3))); } return s; }
shot(5, camMove([430, 540, 1.3], [250, 660, 1.42]), function (u, d, t) {
  var s = bil({ conc: 0.9, hl: kk(u, 3.75, 4.2) }, t);
  for (var i = 0; i < 8; i++) { var p = clamp(u / 1.55 - i * 0.055), q = along(FP, p * (1 - i * 0.075)); s += fatB(q[0] + 9 * Math.sin(t * 2 + i * 2.1), q[1] + 7 * Math.cos(t * 1.8 + i), 12 + (i % 3) * 3.4); }
  s += op(1 - kk(u, 0.95, 1.2), halo("fat", 570, 700, 56, "#b8860b"));
  s += op(kk(u, 1.1, 1.4) * (1 - kk(u, 2.7, 3.0)), halo("small intestine", 300, 922, 30, "#a4523f")) + op(kk(u, 1.6, 1.9) * (1 - kk(u, 2.6, 2.9)), ring(284, 740, 74, t, kk(u, 1.6, 2.1)));
  var v = kk(u, 2.1, 2.5); s += op(v, tube(SIG, 17, "#d0685c"));
  if (u > 2.4) { var m = kk(u, 2.5, 3.9); for (var j = 0; j < 9; j++) { var z = wrap(t * 0.6 + j / 9, 0, 1) * m, g = along(SIG, z); s += G(g[0], g[1], 1, '<path d="M0 -10 L9 0 L0 10 L-9 0 Z" fill="' + "#4f8fd0" + '" stroke="' + INK + '" stroke-width="2"/>'); } }
  s += nbL("CCK", 128, 834, u - 2.9, 34);
  if (u > 3.75) for (var w = 0; w < 3; w++) { var h = wrap(t * 1.1 + w / 3, 0, 1); s += op((1 - h) * 0.9, '<circle cx="196" cy="548" r="' + f(90 + h * 70) + '" fill="none" stroke="#4f8fd0" stroke-width="5"/>'); }
  return s;
});
// 6: Squeeze!
shot(6, function (u) { var k = Math.min(1, u / 0.14); return [225 + 6 * Math.sin(u * 60) * Math.exp(-u * 6), 545, lerp(1.45, 2.05, ease(k))]; }, function (u, d, t) {
  var k = Math.min(1, Math.max(0, (u - 0.06) / 0.2)), sq = k < 1 ? ease(k) : 0.94 + 0.06 * Math.cos(u * 26), s = bil({ conc: 0.9, sq: sq, open: k, hl: 0.8 }, t), X = 204, Y = 552;
  for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283 + 0.2, r = 128 + 10 * Math.sin(t * 20 + i); if (a > 4.6 && a < 6.2) continue; s += op(k, line(X + Math.cos(a) * r, Y + Math.sin(a) * r * 1.12, X + Math.cos(a) * (r + 26 + (i % 2) * 16), Y + Math.sin(a) * (r + 26 + (i % 2) * 16) * 1.12, ORANGE, 6)); }
  var r0 = GBR * 3.1416 / 180; [70, 125].forEach(function (y) { [-1, 1].forEach(function (q) { var P = function (x) { return [NECK[0] + GBS * (x * Math.cos(r0) - y * Math.sin(r0)), NECK[1] + GBS * (x * Math.sin(r0) + y * Math.cos(r0))]; }, A = P(q * 104), B = P(q * (46 + 8 * Math.sin(t * 16))); s += arrow(A[0], A[1], B[0], B[1], ORANGE, 9, k); }); });
  s += bflow(CYS.concat(CBD.slice(1)), t, 10, 0.9, 5.5, kk(u, 0.1, 0.8));
  return s;
});
// 7: Your gallbladder contracts, and bile flows through a small tube into your intestine.
shot(7, function (u, d) { var a = kk(u, 0.9, 2.2), b = kk(u, 2.6, 3.8); return [lerp(lerp(235, 320, a), 318, b), lerp(lerp(530, 590, a), 660, b), lerp(lerp(1.7, 1.5, a), 1.28, b)]; }, function (u, d, t) {
  var P = CYS.concat(CBD.slice(1)), sq = 0.75 + 0.25 * Math.sin(u * 5 - 1), v = lerp(1, 0.35, kk(u, 1, 4)), m = kk(u, 1.0, 2.7), D2 = [[300, 756], [284, 800], [306, 852], [380, 884], [470, 872], [540, 846]], e = kk(u, 2.9, 4.0);
  var s = bil({ conc: 0.9, sq: sq, fill: v, open: kk(u, 2.3, 2.7), hl: 0.35 * (1 - m) }, t) + fatIn(t, 1);
  s += '<path d="' + smooth(P) + '" stroke="' + BILE + '" stroke-width="8" fill="none" stroke-dasharray="' + f(480 * m) + ' 900"/>' + bflow(P, t, 14, 0.55, 6.5, m);
  if (e > 0) s += op(0.75, '<path d="' + smooth(D2) + '" stroke="' + BILE + '" stroke-width="30" stroke-linecap="round" fill="none" stroke-dasharray="' + f(340 * e) + ' 900"/>') + fatIn(t, 1) + bflow(D2, t, 9, 0.4, 7, e);
  s += labL(356, 590, 392, 505, "bile duct", "#55752a", kk(u, 2.1, 2.7), 32, "start") + op(kk(u, 3.35, 3.7), halo("intestine", 190, 850, 38, "#a4523f"));
  return s;
});
// 8: But why do you need it? Because fat and water don't mix.
shot(8, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#dfe6dc"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".6"/>' + R(-600, 900, 1840, 700, "#c69a6b", 3.4) + '<rect x="-600" y="900" width="1840" height="700" fill="url(#hatch)"/>';
  var GL = "M140 380 L176 896 Q178 916 200 916 H440 Q462 916 464 896 L500 380 Z", pour = kk(u, 0.15, 1.35), st = kk(u, 1.6, 1.9) - kk(u, 2.5, 2.75), sep = kk(u, 2.5, 3.2), oil = 86 * pour, wl = 500, inn = '<rect x="100" y="' + wl + '" width="440" height="440" fill="' + WAT + '"/>';
  var ly = op(1 - st, '<path d="M100 ' + f(wl - oil) + ' q55 ' + f(7 * Math.sin(t * 4)) + ' 110 0 t110 0 t110 0 t110 0 V' + (wl + 4) + ' q-55 8 -110 0 t-110 0 t-110 0 t-110 0 Z" fill="' + FAT + '" stroke="' + INK + '" stroke-width="2.6"/>');
  var bl = ""; if (u > 1.55) for (var i = 0; i < 22; i++) { var a = t * 5 + i * 1.9, r = 30 + hash(i) * 104, tx = 320 + Math.cos(a) * r, ty = 640 + hash(i + 5) * 210 + Math.sin(a) * 26, q = kk(u, 2.45 + hash(i) * 0.25, 2.95 + hash(i + 1) * 0.3), hx = 190 + hash(i + 8) * 260; bl += op(kk(u, 1.55, 1.85) * (1 - kk(u, 2.8, 3.1)), fatB(lerp(tx, hx, q), lerp(ty, wl - 30, q), 11 + hash(i + 3) * 15)); }
  for (var b = 0; b < 8; b++) { var p = wrap(t * 0.4 + b / 8, 0, 1); inn += op(0.6 * Math.sin(p * 3.14), circle(190 + hash(b) * 260, 900 - p * 370, 5, "#d6ebf7", false, 1)); }
  s += '<path d="' + GL + '" fill="#f4f8f6" stroke="none"/>' + clipD(GL, inn + ly + bl);
  if (u > 1.4 && u < 2.9) { var an = Math.sin(t * 9) * 14, sp = kk(u, 1.4, 1.65) - kk(u, 2.55, 2.85); s += clipD("M-600 -600 H1240 V896 H-600 Z", '<g transform="translate(' + f(320 + Math.sin(t * 9) * 46) + ' ' + f(lerp(-200, 460, sp)) + ') rotate(' + f(an * 0.5 + 8) + ')">' + R(-7, -340, 14, 620, "#c7ccd2", 3, 7) + E(0, 300, 30, 46, "#c7ccd2", 3) + '</g>'); }
  s += '<path d="' + GL + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M172 420 L198 850" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".75"/>';
  if (u < 1.6) { var by = lerp(0, -400, kk(u, 1.25, 1.55)); s += op(pour < 1 ? 1 : 0, '<path d="M342 ' + 250 + ' C326 262 320 280 320 ' + f(wl - oil) + '" stroke="' + INK + '" stroke-width="19" fill="none"/><path d="M342 250 C326 262 320 280 320 ' + f(wl - oil) + '" stroke="' + FAT + '" stroke-width="14" fill="none"/>') + '<g transform="translate(342 ' + (246 + by) + ') rotate(-118)">' + shape("M-13 0 V-44 C-14 -62 -48 -70 -48 -104 V-250 H48 V-104 C48 -70 14 -62 13 -44 V0 Z", "#f6dc8c", true, 3.4) + R(-34, -210, 68, 84, "#fbf4e4", 2.6, 4) + '<g transform="rotate(180 0 -168)">' + T("OIL", 0, -157, 30, INK, 900) + '</g></g>'; }
  s += op(1 - kk(u, 1.25, 1.5), qM(505, 230, u - 0.1, t, 1.1));
  s += op(kk(u, 2.75, 3.0), halo("fat", 320, 476, 46, "#a8760a") + halo("water", 320, 740, 58, "#2f6390")) + G(320, 604, 1, crossMark(0, 0, 0, 0)) + G(556, 560, 1.4, crossMark(0, 0, 1, u - 2.85));
  return s;
});
// 9: Bile works like dish soap, breaking big fat drops into tiny ones.
function coat(x, y, r, t, k, n) { var s = ""; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.4, z = Math.max(3, Math.min(9, r * 0.13)), q = r + lerp(150, z * 0.7, k); s += '<g transform="translate(' + f(x + Math.cos(a) * q) + ' ' + f(y + Math.sin(a) * q) + ')"><circle r="' + f(z) + '" fill="' + BILE + '" stroke="' + BILD + '" stroke-width="1.8"/></g>'; } return s; }
shot(9, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var s = lumen(t, 110, 0), cx = 320, cy = 560, k1 = kk(u, 1.5, 2.1), k2 = kk(u, 2.35, 3.0), ap = kk(u, 0.05, 0.95), R0 = 175, w = 5 * Math.sin(t * 6) * ap;
  if (k1 < 1) s += op(1 - k1 * 1.3, '<g transform="translate(' + cx + ' ' + cy + ') scale(' + f((1 + w * 0.006) * 100) / 100 + ' ' + f((1 - w * 0.006) * 100) / 100 + ')">' + fatB(0, 0, R0) + '</g>' + op(clamp(ap * 3), coat(cx, cy, R0, t, ap, 26)));
  if (k1 > 0) for (var i = 0; i < 4; i++) {
    var a = i * 1.571 + 0.785, px = cx + Math.cos(a) * lerp(70, 172, k1), py = cy + Math.sin(a) * lerp(70, 168, k1) + 6 * Math.sin(t * 2 + i);
    if (k2 < 1) s += op(k1 * 2 * (1 - k2 * 1.3), fatB(px, py, 90) + coat(px, py, 90, t, 1, 15));
    if (k2 > 0) for (var j = 0; j < 5; j++) { var b = j * 1.257 + i, r = [38, 32, 42, 28, 35][j], qx = px + Math.cos(b) * lerp(35, 92, k2) + (px - cx) * 0.14 * k2, qy = py + Math.sin(b) * lerp(35, 92, k2) + (py - cy) * 0.3 * k2 + 7 * Math.sin(t * 2.4 + i * 3 + j); s += op(k2 * 2, fatB(qx, qy, r * 0.82) + coat(qx, qy, r * 0.82, t, 1, 9)); }
  }
  s += op(1 - kk(u, 0.6, 0.85), halo("bile", 320, 300, 60, "#55752a"));
  // صابون المواعين
  var ds = pop(u - 0.68) * (1 - kk(u, 1.95, 2.25)); if (ds > 0) {
    var bub = ""; for (var m = 0; m < 9; m++) { var p = wrap(t * 0.5 + m / 9, 0, 1); bub += op(1 - p, circle(-30 + m * 16 + 8 * Math.sin(t * 3 + m), 70 - p * 110, 8 + (m % 3) * 5, "#eaf5fb", false, 2)); }
    s += G(320, 206, ds * 0.93, '<circle r="172" fill="#dcebe6" stroke="' + INK + '" stroke-width="4"/>' + clipD("M-172 0 A172 172 0 0 1 172 0 A172 172 0 0 1 -172 0 Z", E(30, 92, 150, 50, "#fbf7ea", 4) + E(30, 88, 104, 30, "#efe6cf", 2.4) + E(10, 90, 60 * (1 - kk(u, 1.1, 1.9) * 0.6), 17, FAT, 2.4) + bub) + '<g transform="translate(-58 -20) rotate(24)">' + shape("M-34 -56 C-46 -20 -46 40 -36 62 H36 C46 40 46 -20 34 -56 Z", "#5fae7a", true, 3.4) + R(-14, -78, 28, 22, "#f4efe0", 3, 3) + shape("M-9 -78 L-5 -98 H5 L9 -78 Z", ORANGE, false, 3) + R(-32, -26, 64, 58, "#fbf4e4", 2.6, 6) + T("SOAP", 0, 11, 21, INK, 900) + '</g><circle r="172" fill="none" stroke="' + INK + '" stroke-width="4"/>');
  }
  s += op(kk(u, 3.0, 3.3), halo("tiny drops", 320, 190, 52, "#a8760a"));
  return s;
});
// 10: Now your enzymes can digest the fat, and your body can absorb it.
function enz(x, y, s, rot, m) { var a = 10 + 32 * m, r = a * Math.PI / 180; return G(x, y, s, shape("M" + f(Math.cos(r) * 46) + " " + f(-Math.sin(r) * 46) + " A46 46 0 1 0 " + f(Math.cos(r) * 46) + " " + f(Math.sin(r) * 46) + " L6 0 Z", "#5d86b0", true, 3.2) + '<path d="M-26 -24 A36 36 0 0 1 -4 -36" stroke="#b9d2e8" stroke-width="6" fill="none" stroke-linecap="round"/>', rot); }
shot(10, function (u) { var k = kk(u, 1.6, 2.4); return [320, lerp(490, 678, k), lerp(1.05, 1.24, k)]; }, function (u, d, t) {
  var ab = kk(u, 1.75, 2.5), s = lumen(t, 330, ab), VX = [32, 128, 224, 320, 416, 512, 608];
  var D = [[110, 420], [300, 275], [530, 420], [215, 570], [430, 570]], SD = [1, 1, -1, -1, 1];
  // دهون مهضومة نازلة للخمل
  for (var i = 0; i < 30; i++) { var o = D[i % 5], v = VX[1 + (i * 3) % 5], h = 1070 - 330 - ((((v - 32) / 96) % 2) ? 26 : 0), p = clamp((u - 0.95 - hash(i) * 0.9) / 1.5), P = [[o[0] + (hash(i + 2) - 0.5) * 90, o[1] + (hash(i + 7) - 0.5) * 70], [lerp(o[0], v, 0.6), 650], [v, h + 34], [v, 1090]], q = along(P, p * p * (3 - 2 * p)); s += op(clamp((u - 0.8 - hash(i) * 0.3) * 4), G(q[0] + 3 * Math.sin(t * 3 + i), q[1], 1, circle(0, 0, 8.5, FAT, false, 2))); }
  D.forEach(function (q, i) { var c = kk(u, 0.45 + i * 0.09, 1.5 + i * 0.07), m = Math.abs(Math.sin(t * 9 + i)), sd = SD[i], x = q[0] + 6 * Math.sin(t * 2 + i), y = q[1] + 6 * Math.cos(t * 1.7 + i), r = 44 * (1 - c); if (r > 5) s += fatB(x, y, r) + coat(x, y, r, t, 1, 10); var en = kk(u, 0.05 + i * 0.05, 0.5 + i * 0.05), dx = sd * lerp(300, 34 + r * 0.8, en); s += op(1 - kk(u, 1.95, 2.25), enz(x + dx, y, 1, sd > 0 ? 180 : 0, m)); });
  s += op(kk(u, 0.35, 0.65) * (1 - kk(u, 1.7, 1.95)), halo("enzymes", 320, 180, 54, "#2f6390"));
  s += op(ab, [128, 320, 512].map(function (x) { return arrow(x - 48, 640 + 12 * Math.sin(t * 5), x - 48, 720 + 12 * Math.sin(t * 5), ORANGE, 10, 1); }).join("") + halo("absorbed", 320, 420, 0.1, ORANGE)) + op(kk(u, 2.2, 2.45), halo("absorbed", 320, 630, 56, ORANGE));
  return s;
});
// 11: And if your gallbladder is removed?
shot(11, camMove([300, 520, 1.25], [290, 520, 1.12]), function (u, d, t) {
  var k = kk(u, 0.75, 1.35); return bil({ conc: 0.6, fill: 0.6, gbOp: 1 - kk(u, 0.95, 1.4), gx: -150 * k, gy: 60 * k, dash: kk(u, 0.75, 1.05), noGb: u > 0.85, dim: 0.3 }, t) + qM(196, 530, u - 1.05, t, 0.9);
});
// 12: You can still digest fat, because bile drips straight from your liver into your intestine.
shot(12, camMove([300, 700, 1.3], [320, 540, 1.0]), function (u, d, t) {
  var m = kk(u, 1.3, 3.2), s = bil({ noGb: 1, gbOp: 0, dash: 0.75, open: 0.5 + 0.5 * m, livGlow: kk(u, 2.7, 3.1) }, t), e = kk(u, 2.6, 3.8), D2 = [[300, 756], [284, 800], [306, 852], [380, 884], [470, 872]];
  if (e > 0) s += op(0.55, '<path d="' + smooth(D2) + '" stroke="' + BILE + '" stroke-width="26" stroke-linecap="round" fill="none" stroke-dasharray="' + f(280 * e) + ' 900"/>');
  s += fatIn(t, 1, lerp(1, 0.62, e));
  [HEPA, HEPB].forEach(function (H, j) { for (var i = 0; i < 6; i++) { var P = H.concat(CBD.slice(1)), p = wrap(t * 0.3 + i / 6 + j * 0.08, 0, 1); if (p < m) { var q = along(P, p); s += drop(q[0], q[1], 0.34, BILE); } } });
  s += op(kk(u, 2.9, 3.2), T("LIVER", 215, 306, 52, "#fff", 900)) + op(kk(u, 0.3, 0.6) * (1 - kk(u, 1.4, 1.7)), halo("fat", 190, 780, 56, "#a8760a"));
  s += arrow(420, 470, 420, 700, "#55752a", 13, kk(u, 1.9, 2.7)) + op(kk(u, 3.7, 4.0), halo("intestine", 450, 948, 42, "#a4523f"));
  s += pbub(140, 820, u - 3.2, '<circle r="112" fill="#dfe6dc"/>' + clipD("M-112 0 A112 112 0 0 1 112 0 A112 112 0 0 1 -112 0 Z", manF(0, 52, 0.98, { bust: 1, happy: 1 }, t)) + '<circle r="112" fill="none" stroke="' + INK + '" stroke-width="4"/>') + G(232, 902, 0.62, check(0, 0, u - 3.6));
  return s;
});
