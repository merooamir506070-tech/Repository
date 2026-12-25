var WALLP = [538, 800, 1.2];   // مكان الحوض في وضع الرجل على الحيطة
// 0: What happens if you put your legs up a wall for five minutes every day?
shot(0, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 0.35, 1.55), s = room(t, { mat: 1 }) + plant(60, 850, 0.9, t);
  s += woman(lerp(490, WALLP[0], k), WALLP[1], 1.2, { rot: -90, leg: lerp(-218, -180, k) + (k >= 1 ? Math.sin(t * 2) * 0.6 : 0), split: lerp(9, 3, k), arm: [-20, -4], armF: [-14, 0] }, t);
  s += clock5(326, 345, 90, (u - 1.75) / 1, kk(u, 2.1, 2.9), t) + nbL("5 min", 326, 478, u - 2.24, 27);
  "MTWTFSS".split("").forEach(function (c, i) { s += pbub(92 + i * 70, 190, u - 2.62 - i * 0.07, R(-30, -38, 60, 76, "#f8f2e4", 2.6, 8) + R(-30, -38, 60, 26, ORANGE, 2.6, 8) + T(c, 0, -18, 20, "#fff", 900) + '<path d="M-13 14 L-3 24 L15 2" stroke="' + OLIVE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); });
  return s;
});
// 1: All day long, gravity pulls blood and fluid down into your feet.
shot(1, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var a = -Math.PI * (1 - clamp(u / 1.3) * 0.98), pl = kk(u, 1.5, 3.1), s = paper() + '<rect x="-600" y="968" width="1840" height="600" fill="#d8c39c"/><path d="M-600 968 H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += '<path d="M70 330 A250 240 0 0 1 570 330" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="4 12"/>' + sunS(320 + Math.cos(a) * 250, 330 + Math.sin(a) * 240, 30, t);
  s += woman(320, 472, 1.2, { x: kk(u, 0.1, 0.7), puff: pl, pool: pl * 0.9, arm: [6, 12], armF: [-6, 10], flow: u > 1.5 ? 0.3 : 0, rev: 1, sad: 1, vw: 10 }, t);
  var g = kk(u, 0.85, 1.4); s += bigDown(110, 430, 330, ORANGE, g, t, 40) + bigDown(530, 430, 330, ORANGE, g, t + 0.5, 40) + tag("gravity", 122, 385, u - 0.95, ORANGE, 32);
  s += labL(338, 880, 455, 850, "fluid", BLUE, kk(u, 2.15, 2.7), 22);
  s += op(pl, ring(336, 925, 78, t, kk(u, 2.6, 3.1)));
  return s;
});
// 2: But flip your legs up, and gravity starts working for you.
shot(2, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 0.12, 1.05), s = room(t, { bare: 1, mat: k > 0.9, wx: 200 * (1 - kk(u, 0.62, 0.95)) });
  s += woman(lerp(300, WALLP[0], kk(u, 0.35, 1.2)), lerp(472, WALLP[1], k * k), 1.2, { x: 1, rot: lerp(0, -90, k), leg: lerp(0, -180, k), split: 3 * k, puff: 1 - 0.3 * k, pool: 0.9 * (1 - kk(u, 0.7, 1.8)), arm: [lerp(6, -20, k), lerp(12, -4, k)], armF: [-14, 0], flow: u > 1.1 ? 0.36 : 0, vw: 11 }, t);
  var g = kk(u, 1.3, 1.8); s += bigDown(380, 330, 360, OLIVE, g, t, 46) + tag("gravity", 215, 420, u - 1.36, OLIVE, 34) + check(215, 540, u - 2.1);
  return s;
});
// 3: Blood flows easily through your veins, back to your heart.
shot(3, camMove([400, 470, 1.12], [330, 600, 1.12]), function (u, d, t) {
  var s = room(t, { bare: 1, mat: 1 });
  s += woman(WALLP[0], WALLP[1], 1.2, { x: 1, rot: -90, leg: -180, split: 3, puff: 0.7, arm: [-20, -4], armF: [-14, 0], flow: 0.45, vw: 14, eyes: "closed" }, t);
  // قطاع الوريد: صمامات بتفتح لتحت وكرات الدم نازلة
  var v = '<rect x="-160" y="-160" width="320" height="320" fill="#f1cdb8"/><rect x="-62" y="-170" width="124" height="340" fill="#6f9cc6" stroke="' + INK + '" stroke-width="3"/><rect x="-74" y="-170" width="13" height="340" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2"/><rect x="61" y="-170" width="13" height="340" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 16; i++) { var p = wrap(t * 0.75 + i / 16, 0, 1); v += G((hash(i) - 0.5) * 62, -190 + p * 380, 1, E(0, 0, 15, 10, "#a33a44", 2) + '<ellipse rx="7" ry="4" fill="#7f2530" opacity=".6"/>', hash(i + 5) * 180 + t * 60); }
  [-70, 70].forEach(function (y) { var w = Math.sin(t * 6 + y) * 4; [-1, 1].forEach(function (q) { v += '<path d="M' + q * 61 + ' ' + (y - 24) + ' C' + q * 50 + ' ' + y + ' ' + f(q * (43 + w)) + ' ' + (y + 20) + ' ' + f(q * (42 + w)) + ' ' + (y + 42) + ' C' + q * 56 + ' ' + (y + 24) + ' ' + q * 60 + ' ' + (y + 6) + ' ' + q * 61 + ' ' + y + ' Z" fill="#dbe8f2" stroke="' + INK + '" stroke-width="2.4"/>'; }); });
  s += op(kk(u, 0.75, 1.1), line(350, 430, 536, 500, INK, 2.4) + circle(536, 500, 7, ORANGE)) + inset(215, 420, 140, v, u - 0.7) + nbL("vein", 215, 588, u - 1.26, 24);
  s += ring(704 - 332, 783, 62, t, kk(u, 2.2, 2.8)) + op(kk(u, 1.9, 2.3), arrow(495, 735, 430, 762, ORANGE, 8, kk(u, 1.9, 2.4)));
  return s;
});
// 4: Extra fluid drains away, so puffy ankles can go down.
shot(4, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var p = 1 - kk(u, 0.8, 2.9), S = 3, s = paper(), dr = legD(1);
  var oy = 330 + 412 * S;   // القدم فوق
  s += '<rect x="520" y="-600" width="800" height="2200" fill="#d9c5a0" stroke="' + INK + '" stroke-width="3"/><rect x="520" y="-600" width="800" height="2200" fill="url(#hatch)"/>';
  s += '<g transform="translate(400 ' + oy + ') scale(' + S + ')">' + legG(180, { puff: p }, false);
  var inn = '<rect x="-80" y="0" width="200" height="420" fill="' + FLU + '" opacity="' + f(0.75 * p) + '"/>';
  for (var i = 0; i < 20; i++) { var q = wrap(t * 0.55 + i / 20, 0, 1), yy = 400 - q * 190; inn += '<g opacity="' + (Math.sin(q * Math.PI) * (0.35 + 0.65 * Math.max(p, 0.15))).toFixed(2) + '" transform="translate(' + f(lerp(-20, 22, hash(i)) + (q < 0.2 ? 10 : 0)) + ' ' + f(yy) + ') rotate(180) scale(.17)"><path d="M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z" fill="#4f93cc" stroke="' + INK + '" stroke-width="6"/></g>'; }
  s += '<g transform="rotate(180)">' + clipD(legD(p), inn) + op(1 - p, '<path d="' + dr + '" fill="none" stroke="' + ORANGE + '" stroke-width="1.6" stroke-dasharray="6 5" opacity=".9"/>') + '</g></g>';
  s += labL(385, 640, 225, 700, "fluid", BLUE, kk(u, 0.3, 0.9), 26) + bigDown(140, 760, 150, BLUE, kk(u, 0.7, 1.2), t, 34);
  s += u < 2.45 ? tag("puffy", 150, 230, u - 0.1, ORANGE, 38) : tag("less swelling", 185, 230, u - 2.45, OLIVE, 32);
  if (u > 2.5) s += check(150, 560, u - 2.6);
  return s;
});
// 5: Your heart fills a little more, and your body starts to relax.
shot(5, camMove([320, 500, 1.02], [320, 545, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#dfe5d6"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/><rect x="-600" y="1004" width="1840" height="600" fill="#7fa3a0"/><path d="M-600 1004 H1240" stroke="' + INK + '" stroke-width="3"/>' + R(90, 948, 170, 58, "#f3ead6", 2.6, 24);
  s += woman(700, 928, 1.9, { x: 0.75, rot: -90, leg: -160, arm: [-24, -10], armF: [-14, 0], eyes: u > 1.5 ? "closed" : "", flow: 0.3, vw: 9 }, t);
  var b = Math.pow(Math.max(0, Math.sin(t * lerp(7, 4, clamp(u / 3)))), 4), fl = 0.45 + 0.4 * kk(u, 0.35, 1.3), H = "M-10 -120 C-100 -136 -136 -50 -100 40 C-66 116 10 160 48 172 C112 112 142 20 104 -60 C82 -112 40 -124 -10 -120 Z", lv = 172 - 300 * fl;
  var h = '<path d="M-64 -100 V-240 M-96 60 V250" stroke="' + INK + '" stroke-width="50"/><path d="M-64 -100 V-240 M-90 60 V250" stroke="' + VEIN + '" stroke-width="44"/><path d="M10 -100 C0 -200 110 -200 100 -110" stroke="' + INK + '" stroke-width="48" fill="none"/><path d="M10 -100 C0 -200 110 -200 100 -110" stroke="#d9766a" stroke-width="42" fill="none"/>';
  h += flow([[-92, 240], [-92, 70], [-50, 0]], t, 7, "#dcebf7", 0.6, 9);
  h += '<path d="' + H + '" fill="#f0c6bb" stroke="' + INK + '" stroke-width="4"/>' + clipD(H, '<path d="M-160 ' + f(lv) + ' q40 ' + f(-14 * Math.sin(t * 4)) + ' 80 0 t80 0 t80 0 t80 0 V200 H-160 Z" fill="' + BLOOD + '"/>' + '<path d="M0 -130 C10 -30 20 80 46 180" stroke="#8a342c" stroke-width="9" fill="none" opacity=".75"/>') + '<path d="' + H + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  s += line(416, 906, 330, 640, INK, 2.6) + inset(320, 400, 235, '<rect x="-240" y="-240" width="480" height="480" fill="#fbf1e2"/>' + G(0, 5, 1 + 0.05 * b, h), u + 0.3);
  s += arrow(490, 440, 490, 330, ORANGE, 9, kk(u, 0.5, 1.0));
  s += nbL("+ blood", 320, 670, u - 0.8, 24);
  if (u > 1.7) { var r = kk(u, 1.7, 2.1); for (var i = 0; i < 3; i++) { var q = wrap(t * 0.4 + i / 3, 0, 1); s += op(r * Math.sin(q * Math.PI) * 0.9, '<path d="M' + f(120 + q * 10) + ' ' + f(830 - q * 80) + ' q18 -16 36 0 t36 0 t36 0" stroke="' + OLIVE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } s += tag("calm", 120, 730, u - 2.3, OLIVE, 34); }
  return s;
});
// 6: It won't burn fat, but tired legs will feel lighter.
shot(6, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 1.05, 1.4), s = "";
  if (k < 1) {
    var fl = function (z, c) { return shape("M0 0 C-60 0 -80 -50 -50 -100 C-44 -76 -30 -70 -26 -80 C-34 -130 0 -160 16 -190 C14 -150 60 -120 62 -66 C64 -26 40 0 0 0 Z", c, false, 3 / z); };
    s += paper() + G(320, 640, 2.1 + 0.05 * Math.sin(t * 11), fl(2, "#e8843f") + G(2, -4, 0.55 + 0.05 * Math.sin(t * 13), fl(2, "#f6cf62")));
    s += shape("M130 690 H510 Q540 690 540 720 V800 Q540 830 510 830 H130 Q100 830 100 800 V720 Q100 690 130 690 Z", "#d9d3c4", true, 4) + R(230, 715, 180, 70, "#22302e", 3, 8) + T("0.0", 320, 768, 50, "#7ee08a", 900) + T("fat burned", 320, 880, 36, INK, 800);
    s += G(320, 480, 3.4, crossMark(0, 0, 1, (u - 0.5)));
  }
  if (k > 0) {
    var w = Math.sin(t * 5.2), walk = '<rect x="-600" y="-600" width="1840" height="2000" fill="#cfe2ea"/>' + sunS(520, 180, 34, t) + '<path d="M-600 760 C-200 660 100 700 320 730 S800 660 1240 740 V1500 H-600 Z" fill="#a9b878" stroke="' + INK + '" stroke-width="2.4"/><rect x="-600" y="962" width="1840" height="600" fill="#e3d3ae"/><path d="M-600 962 H1240" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) walk += G(wrap(i * 180 - t * 170, -160, 920), 968, 0.7, shape("M-60 0 C-70 -50 -30 -80 0 -70 C30 -90 76 -50 60 0 Z", OLIVE, true, 2.6));
    walk += '<ellipse cx="300" cy="975" rx="' + f(120 - 14 * Math.abs(w)) + '" ry="12" fill="#2a2622" opacity=".25"/>' + woman(300, 470 - 18 * (1 - Math.abs(w)), 1.2, { leg: w * 20, split: w * 40, rot: 3, arm: [-w * 26, 24], armF: [w * 26, 24] }, t);
    for (var j = 0; j < 3; j++) { var q = wrap(t * 0.35 + j / 3, 0, 1); walk += op(Math.sin(q * Math.PI), G([110, 480, 545][j] + Math.sin(t * 2 + j) * 24, 860 - q * 330, 1.1, shape("M0 40 C-24 10 -20 -40 6 -66 C26 -34 20 14 0 40 Z", "#fdfaf0", false, 2.4) + line(0, 56, 5, -46, INK, 2), 24 + Math.sin(t * 2 + j) * 16)); }
    walk += sparkle(300, 790, t, kk(u, 1.9, 2.3), 6, 190) + tag("lighter legs", 498, 330, u - 2.2, OLIVE, 28);
    s += '<g transform="translate(' + f((1 - k) * 760) + ' 0)">' + walk + (k < 1 ? '<path d="M-60 -600 V1500" stroke="' + INK + '" stroke-width="5"/>' : "") + '</g>';
  }
  return s;
});
// 7: Heart failure, glaucoma, or a blood clot? Ask your doctor first.
function warnCard(x, k, art, l1, l2) { return pbub(x, 300, k, card(-93, -160, 186, 330, "#f8f2e4") + G(0, -40, 1, art) + T(l1, 0, 104, 27, ORANGE, 900) + (l2 ? T(l2, 0, 138, 27, ORANGE, 900) : "")); }
function doctorW(x, y, s, t, k) {
  var g = shape("M-150 300 C-156 150 -130 104 -60 84 L60 84 C130 104 156 150 150 300 Z", "#fbf8ef", true, 3.4) + shape("M-40 82 L0 170 L40 82 Z", "#5fa39a", false, 3) + shape("M-26 40 V84 C-12 104 12 104 26 84 V40 Z", "#a56e4b", false, 3);
  g += '<path d="M-62 86 L-20 210 L0 172 L20 210 L62 86" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M-54 92 C-60 170 -30 200 -30 226 M54 92 C64 150 58 190 58 214" stroke="#3b4048" stroke-width="7" fill="none"/>' + circle(58, 226, 15, "#b9bcc0", false, 3);
  for (var i = 0; i < 13; i++) { var a = Math.PI * (0.94 + i / 12 * 1.12); g += circle(Math.cos(a) * 66, -20 + Math.sin(a) * 74, 31, "#33241d", false, 2.6); }
  g += circle(0, -44, 62, "#33241d", false, 0) + shape("M-54 -30 C-54 20 -28 56 0 58 C28 56 54 20 54 -30 C50 -66 -50 -66 -54 -30 Z", "#b87f5a", false, 3) + '<path d="M-54 -26 C-40 -60 30 -66 54 -26 C40 -84 -40 -84 -54 -26 Z" fill="#33241d"/>';
  var bl = Math.sin(t * 1.9) > 0.98 ? 0.8 : 6; g += E(-22, -8, 5, bl, INK, 0) + E(22, -8, 5, bl, INK, 0) + '<path d="M-34 -26 q12 -8 24 0 M10 -26 q12 -8 24 0 M-2 -4 q-6 14 4 14" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<path d="M-17 26 Q0 ' + f(40 + 5 * Math.sin(t * 9)) + ' 17 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-34" cy="14" rx="9" ry="6" fill="#c4532c" opacity=".35"/><ellipse cx="34" cy="14" rx="9" ry="6" fill="#c4532c" opacity=".35"/>';
  var A = -8 + 8 * Math.sin(t * 5); g += '<g transform="translate(-128 190) rotate(' + f(A) + ')">' + shape("M-30 90 C-50 30 -64 -20 -60 -54 L-26 -60 C-20 -20 0 20 34 60 Z", "#fbf8ef", true, 3.2) + shape("M-62 -52 C-72 -76 -66 -96 -56 -98 L-54 -138 C-52 -148 -40 -148 -39 -138 L-38 -100 C-22 -98 -16 -80 -24 -56 Z", "#b87f5a", false, 3) + '</g>';
  return G(x, y + (1 - k) * 500, s, g);
}
shot(7, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#ead9b8"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)"/>';
  var hrt = G(0, 0, 1.7 + 0.08 * beat(t), heartA(0) + '<path d="M-18 -4 L-4 2 L-10 12 L6 18" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/>');
  var eye = shape("M-72 0 C-40 -46 40 -46 72 0 C40 46 -40 46 -72 0 Z", "#fff", false, 3) + circle(0, 0, 30, "#6f9c8a", true, 3) + circle(0, 0, 13, INK) + circle(8, -9, 5, "#fff", false, 0) + ring(0, 0, 46, t, 1) + arrow(0, -92, 0, -56, ORANGE, 5, 1) + arrow(0, 80, 0, 54, ORANGE, 5, 1);
  var vn = '<rect x="-36" y="-92" width="72" height="172" fill="#8fb4d6" stroke="' + INK + '" stroke-width="3"/>'; for (var i = 0; i < 5; i++) vn += E(-18 + (i * 13) % 38, 66 - (i * 17 + (t * 30) % 17) * 0.8, 9, 6, "#a33a44", 1.6);
  vn += shape("M-34 -34 C-20 -50 22 -48 34 -30 C36 -10 30 6 10 4 C-10 10 -34 2 -34 -34 Z", "#6e1f27", true, 3) + '<path d="M-24 -28 L20 -12 M-18 -8 L24 -32" stroke="#d99a92" stroke-width="2.4"/>';
  s += warnCard(116, u + 0.12, hrt, "HEART", "FAILURE") + warnCard(320, u - 0.6, eye, "GLAUCOMA") + warnCard(524, u - 1.45, vn, "BLOOD", "CLOT");
  s += doctorW(330, 750, 1.12, t, kk(u, 0.1, 0.6)) + bubble("Ask first!", 480, 565, u - 2.5, 32, -60);
  return s;
});
