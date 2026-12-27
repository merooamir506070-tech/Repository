// اوعي تنامي بالمكياج والمسكرة: مشهد لكل سطر (0 لـ23). العالم 640×1045، والكاميرا [x, y, zoom] ونصها (320, 522).
function C0(z) { return camMove([320, 522, 1.0], [320, 522, z || 1.05]); }
function E0(k) { return ease(clamp(k)); }
function CK(K) { return function (u, d) { return camK(u, K.map(function (q) { return [q[0] < 0 ? d + 0.4 : q[0], q[1], q[2], q[3]]; })); }; }
function rug(y) { return E(320, y, 330, 60, "#d98f95", 3) + E(320, y, 290, 46, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>'); }
function nightT(k) { return '<rect x="-600" y="-600" width="1840" height="2300" fill="#1c2a55" opacity="' + f(k) + '"/>'; }
function tray(x, y) { return shape("M" + (x - 110) + " " + y + " H" + (x + 110) + " L" + (x + 90) + " " + (y + 46) + " H" + (x - 90) + " Z", "#c9d3d8", true, 3.4); }

// 0: نايمة بالمكياج، والمسكرة بتسيح
shot(0, CK([[0, 320, 540, 1.0], [2.6, 320, 520, 1.12], [-1, 320, 490, 1.75]]), function (u, d, t) {
  var a = cue(0, "إنتي"), q = E0((u - 0.4) / 3.6), x = E0((u - cue(0, "اوعي") - 0.1) / 0.3) * (1 - E0((u - a + 0.35) / 0.3));
  return bedTop(t, { shut: 1, mk: 1, sm2: 0.25 + 0.75 * q }) + nightT(0.1) + (x > 0 ? crossMark(320, 480, 3.6 * x, x) : "") + zzz(520, 250, t, 1, "#fff") + (u > a ? qMark(470, 330, nk(u, 0, "عارفة"), t, 0.55) + qMark(172, 340, nk(u, 0, "إيه"), t, 0.45) : "");
});
// 1: راجعة تعبانة، وترمي نفسها على السرير
shot(1, function (u, d) { return u < cue(1, "رميتي") - 0.1 ? [320, 522, 1.0] : camK(u, [[cue(1, "رميتي"), 320, 540, 1.0], [d + 0.4, 320, 470, 1.18]]); }, function (u, d, t) {
  var a = cue(1, "رميتي") - 0.1, S = 0.305, s;
  if (u < a) {
    var w = Math.sin(t * 7), xx = lerp(130, 300, E0(u / a));
    s = bg2("#d9cfe2", "#c9a27a", 880) + R(40, 270, 200, 610, "#5a4436", 3.4, 4) + shape("M40 270 L-60 220 V930 L40 880 Z", "#a8704a", true, 3.4) + R(430, 330, 150, 180, "#1d2540", 6, 4) + moon(500, 410, 34) + rug(990);
    return s + E(xx, 1006, 120, 13, "#6d4c4a", 0, ' opacity=".35"') + GB(xx, 172 + 7 * Math.abs(w), S, lwk(bodyF(t, { heel: 1, worry: 0.8, gy: 0.6, l: [[-318, 770], [-300 + 20 * w, 1090]], r: [[318, 770], [310, 1080]] }).replace(/<\/g>$/, "</g>") + mkO(t, { mk: 1 }), 2.2)) + G(xx + 96, 525, 1, P_("M-22 -10 C-24 -60 24 -60 22 -10", INK, 8) + shape("M-46 -12 H46 L56 74 H-56 Z", "#8a4f7d", true, 3.4) + circle(0, 22, 8, "#e9c15a", false, 2.4), 6 * w);
  }
  var k = clamp((u - a) / 0.32), b = k < 1 ? 0 : Math.exp(-(u - a - 0.32) * 5) * Math.sin((u - a - 0.32) * 20), z = lerp(1.5, 1, k * k) + 0.05 * b, bg = E0((u - a - 0.15) / 0.5);
  s = bgC("#c9d0e4") + R(-600, -600, 1840, 760, "#7d5a42", 0) + line(-600, 160, 1240, 160, INK, 4) + shape("M-20 640 C-60 480 -50 270 10 210 C180 170 460 170 630 210 C690 270 700 480 660 640 C460 680 180 680 -20 640 Z", "#f7f2e6", true, 3.6) + P_("M80 760 q60 40 40 160 M560 740 q-50 80 -20 180 M200 900 q30 40 10 120", "#a9b2cc", 5);
  s += '<g transform="translate(320 560) rotate(-5) scale(' + z.toFixed(3) + ') translate(-320 -560)">' + E(320, 760, 150, 330, "#5a6488", 0, ' opacity=".22"') + GB(320, 365, 0.44, lwk(bodyF(t, { heel: 1, shut: u > cue(1, "وقولتي") + 0.3 ? 1 : 0, gy: -0.3, worry: 0.5, l: [[-420, 640], [-470, 330]], r: [[420, 640], [480, 340]] }) + mkO(t, { mk: 1, shut: u > cue(1, "وقولتي") + 0.3 ? 1 : 0 }), 2)) + '</g>';
  s += G(lerp(760, 575, bg), lerp(600, 850, bg), 1.1, P_("M-22 -10 C-24 -60 24 -60 22 -10", INK, 8) + shape("M-46 -12 H46 L56 74 H-56 Z", "#8a4f7d", true, 3.4) + circle(0, 22, 8, "#e9c15a", false, 2.4), 200 * bg - 180);
  return s + nightT(0.1) + pill("هغسله الصبح", 330, 215, nk(u, 1, "هغسله"), "#4a5f92", 40);
});
// 2: الساعة بتجري لحد الصبح
shot(2, CK([[0, 320, 540, 1.0], [-1, 320, 510, 1.08]]), function (u, d, t) {
  var k = clamp(u / d), day = E0((u - cue(2, "لحد") + 0.2) / 0.6), s = bedTop(t, { shut: 1, mk: 1, sm2: 0.5 + 0.5 * k }) + nightT(0.22 * (1 - day)) + '<rect x="-600" y="-600" width="1840" height="2300" fill="#ffd27a" opacity="' + f(0.22 * day) + '"/>';
  s += op(nk(u, 2, "لوشك"), ring(410, 555, 52, t, E0(nk(u, 2, "لوشك")))) + op(nk(u, 2, "وعينيكي"), ring(250, 474, 56, t, 1) + ring(390, 474, 56, t, 1));
  return s + G(530, 290, 1, wallClock(0, 0, 74, u, 9) + (day > 0.5 ? sunS(-425, -10, 34, t) : moon(-425, -10, 34)));
});
// 3: من الخد لجوه المسام
var CKX = 320 - 86 * 2.4, CKY = 540 - 78 * 2.4;
shot(3, function (u, d) { var a = cue(3, "صغيرة") - 0.1; return u < a ? [320, 522, 1] : camK(u, [[a, 320, 500, 1.0], [d + 0.4, 330, 530, 1.1]]); }, function (u, d, t) {
  var a = cue(3, "صغيرة") - 0.1, k = E0((u - a) / 0.6), z = lerp(1.1, 2.4, E0(u / a)), X = 320 - 86 * z, Y = 540 - 78 * z, s = bgC("#cfe0e6"), i;
  if (k < 1) { var p = ""; for (i = 0; i < 40; i++) { var an = hash(i) * 6.283, r = 48 * Math.sqrt(hash(i + 50)); p += '<ellipse cx="' + f(86 + Math.cos(an) * r) + '" cy="' + f(80 + Math.sin(an) * r * 0.8) + '" rx="1.7" ry="1.3" fill="#a5603f"/>'; } s += BM(X, Y, z, t, { gx: 0.5, gy: 0.7, sm: 1, ex: op(nk(u, 3, "فتحات"), p) }, 0.6); }
  if (k > 0) { var rr = 760 * k + 30; s += '<clipPath id="zc3"><circle cx="320" cy="540" r="' + f(rr) + '"/></clipPath><g clip-path="url(#zc3)">' + sec(t, { seb: 0.15, nohair: 1, open: 24 }) + op(E0(nk(u, 3, "زيت", 0.5)), flow([[320, 620], [320, 520], [320, 430], [322, 392]], t, 5, SEB, 0.45, 11, 1, "#9a7420") + flow([[320, 392], [400, 384], [560, 394]], t, 5, SEB, 0.4, 9, 1, "#9a7420") + flow([[320, 392], [240, 392], [80, 402]], t + 0.3, 5, SEB, 0.4, 9, 1, "#9a7420")) + '</g>' + (k < 1 ? '<circle cx="320" cy="540" r="' + f(rr) + '" fill="none" stroke="' + INK + '" stroke-width="8"/>' : ""); }
  return s + lab(320, 420, 170, 270, "المسام", BLUE, nk(u, 3, "المسام"), 44) + lab(470, 660, 480, 830, "غدة الزيت", "#9a7420", nk(u, 3, "زيت"), 36);
});
// 4: المكياج بيتخلط بالزيت والعرق والتراب
shot(4, C0(1.08), function (u, d, t) {
  var o = { seb: 0.3, nohair: 1, open: 24 }, z = nk(u, 4, "بالزيت", 0.6), w = nk(u, 4, "والعرق", 0.6), g = nk(u, 4, "والتراب", 0.6), k = clamp(u / d), s = sec(t, o) + sky(o, "#cfe6f2", 1), i, h = 26 + 14 * clamp(z);
  s += sunS(lerp(70, 570, k), 250 - 90 * Math.sin(k * 3.14) + 40, 44, t) + mkL(t, o, E0(u / 0.7), h, clamp((z + w + g) / 3));
  if (z > 0) s += op(z, flow([[320, 520], [320, 440], [322, 380]], t, 4, SEB, 0.6, 12, 1, "#9a7420"));
  if (w > 0) for (i = 0; i < 6; i++) { var q = wrap(t * 0.5 + i / 6, 0, 1); s += op(w * (1 - q * 0.4), dropS(110 + i * 90 + 6 * Math.sin(i * 3), 345 - 50 * Math.sin(q * 3.14), 0.62, "#a4d8ee")); }
  if (g > 0) for (i = 0; i < 16; i++) { q = wrap(t * 0.55 + hash(i), 0, 1); s += op(g * Math.min(1, 4 * (1 - q)), crumb(40 + hash(i + 9) * 570 + 14 * Math.sin(t * 2 + i), lerp(180, 366, q), 7 + 5 * hash(i + 3), t * 60 + i * 40, i).replace(MASC, "#7a6650")); }
  return s + pill("مكياج", 95, 480, nk(u, 4, "المكياج"), "#a5653c", 34) + pill("زيت", 470, 500, z, "#b98a1c", 34) + pill("عرق", 520, 590, w, "#3f93b8", 34) + pill("تراب", 95, 590, g, "#6d5a48", 34);
});
// 5: بالليل، الخليط قاعد ساعات
shot(5, C0(1.08), function (u, d, t) {
  var k = clamp(u / d), o = { seb: 0.3 + 0.2 * k, nohair: 1, open: 24 }, s = sec(t, o) + sky(o, "#26355f", 1), i, n = 1 + Math.floor(7.99 * E0((u - 0.6) / (d - 1)));
  for (i = 0; i < 16; i++) s += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i * 1.7)), dot(20 + hash(i) * 600, 120 + hash(i + 9) * 190, 3, "#fff8d8"));
  s += moon(lerp(90, 540, k), 270 - 80 * Math.sin(k * 3.14), 40) + mkL(t, o, 1, 42, 1);
  for (i = 0; i < 5; i++) { var x = 70 + i * 125, w = 5 * Math.sin(t * 3 + i); s += P_("M" + x + " " + f(330 + w) + " q12 -12 0 -24 q-12 -12 0 -24", "#dba27c", 5, ' opacity=".7"'); }
  return s + pbub(320, 800, nk(u, 5, "ساعات"), wallClock(0, 0, 100, u, 7)) + pill(ar(n) + " ساعات زيادة", 320, 960, nk(u, 5, "ساعات"), NAVY, 42) + pill("الخليط لسه هنا", 320, 480, nk(u, 5, "الخليط"), "#a5653c", 36);
});
// 6: سدة وزيت محبوس
shot(6, camMove([320, 480, 1.12], [320, 540, 1.2]), function (u, d, t) {
  var p = E0((u - cue(6, "يسد") + 0.15) / 0.4), z = E0((u - cue(6, "والزيت")) / 1.3), o = { seb: 0.35 + 0.65 * z, sw: 0.15 + 0.55 * z, h: 34 * z, nohair: 1, open: 24, red: 0.35 * z }, y = SF(320, o), s = sec(t, o) + mkL(t, o, 1, 36, 1);
  s += op(p, G(320, lerp(y - 70, y + 14, p), 1, shape("M-40 -24 C-20 -34 20 -34 40 -24 C34 0 26 40 20 62 C10 74 -10 74 -20 62 C-26 40 -34 0 -40 -24 Z", "#9c6440", true, 3.6) + crumb(-8, 8, 8, 30, 1) + dot(9, 24, 6, SEB) + crumb(4, 44, 7, 70, 2)));
  if (z > 0.1) for (var i = 0; i < 4; i++) { var q = wrap(t * 0.8 + i / 4, 0, 1); s += op(z * Math.sin(q * 3.14), arrow(300 + (i % 2) * 40, y + 190 - q * 40, 300 + (i % 2) * 40, y + 140 - q * 40, HOTM, 8, 1)); }
  return s + pill("سدة", 460, 310, p, HOTM, 40) + pill("زيت محبوس", 320, 910, nk(u, 6, "يتحبس"), "#b98a1c", 38);
});
// 7: رؤوس سودا وحبوب على وشها
var BH = [[-14, 62], [-4, 74], [8, 60], [15, 72], [-9, 46], [6, 44], [1, 86], [-22, 70]], PM = [[-96, 104, 0.32], [84, 116, 0.36], [-34, 196, 0.3], [106, 84, 0.24], [44, 200, 0.24], [-40, -92, 0.28], [30, -110, 0.24]];
shot(7, CK([[0, 320, 540, 1.0], [-1, 320, 560, 1.12]]), function (u, d, t) {
  var b = nk(u, 7, "الرؤوس", 0.6), p = nk(u, 7, "والحبوب", 0.35), X = 320, Y = 500, S = 1.65, e = "", s = bgC("#dce9ea");
  BH.forEach(function (q, i) { e += op(clamp(b * 2 - i * 0.12), '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.8" fill="#1c1410" stroke="#a5603f" stroke-width="1.2"/>'); });
  s += BM(X, Y, S, t, { worry: 0.9, gx: 0.3 * Math.sin(t * 2), gy: 0.4, ex: e + PM.map(function (q, i) { var k = pop(clamp(p * 1.3 - i * 0.1)); return k > 0 ? GB(q[0], q[1], q[2] * k * 0.85, pim(0, 0, 1, t + i, {})) : ""; }).join("") }, 0.75);
  if (b > 0 && u < cue(7, "والحبوب")) s += magnL(500, 800, 118, '<rect x="-150" y="-150" width="300" height="300" fill="#f2bf9c"/>' + [[-40, -30], [36, 6], [-20, 58], [52, -62]].map(function (q) { return E(q[0], q[1], 24, 20, "#c98463", 3) + E(q[0], q[1], 15, 12, "#15100d", 0) + dot(q[0] - 5, q[1] - 5, 3, "#8d7a70"); }).join(""), b, X, Y + 66 * S);
  return s + pill("رؤوس سودا", 170, 930, b, "#3a2a22", 38) + pill("حبوب", 500, 930, p, HOTM, 40);
});
// 8: قدام المراية: ناشفة وباهتة
shot(8, C0(1.12), function (u, d, t) {
  var r = nk(u, 8, "يهيّج", 0.6), n = nk(u, 8, "ناشفة", 0.5), b = nk(u, 8, "وباهتة", 0.6), e = '<path d="M0 -170 C-92 -170 -132 -100 -130 -20 C-128 40 -122 96 -96 148 C-70 190 -30 222 0 222 C30 222 70 190 96 148 C122 96 128 40 130 -20 C132 -100 92 -170 0 -170 Z" fill="#9aa39c" opacity="' + f(0.3 * clamp(b)) + '"/>';
  e += op(0.9 * r * (1 - 0.6 * clamp(b)), el(-84, 92, 60, 46, "mRed") + el(84, 92, 60, 46, "mRed") + el(0, -100, 80, 34, "mRed"));
  [[-86, 84], [80, 96], [-10, -104], [4, 196]].forEach(function (q, i) { e += op(clamp(n * 1.4 - i * 0.12), P_("M" + (q[0] - 26) + " " + q[1] + " l12 -8 l10 9 l12 -10 l14 8 M" + (q[0] - 12) + " " + (q[1] - 8) + " l-4 -14 M" + (q[0] + 8) + " " + (q[1] - 8) + " l6 -13 M" + (q[0] - 4) + " " + (q[1] + 1) + " l3 14", "#a5603f", 2.2) + '<path d="M' + (q[0] - 18) + ' ' + (q[1] + 12) + ' l10 -5 l6 7 l-8 6 Z M' + (q[0] + 12) + ' ' + (q[1] + 10) + ' l9 -4 l5 7 l-9 4 Z" fill="#fdf1e4" stroke="#b87b5d" stroke-width="1.2"/>'); });
  var s = bathBg(t) + mirror(t, BM(320, 470, 0.92, t, { worry: 1, gy: 0.3, gx: 0.3 * Math.sin(t * 1.7), sm2: 0.25, ex: e }, 1)); s += pointH(208 + 8 * Math.sin(t * 5), 590 + 6 * Math.cos(t * 5), 0.8, 22, 1);
  return s + sunS(560, 215, 34, t) + pill("ناشفة", 160, 945, n, "#b0673f", 40) + pill("باهتة", 480, 945, b, "#6d7a74", 40);
});
// 9: المخدة بتاخد وترجّع
shot(9, C0(1.04), function (u, d, t) {
  var a = cue(9, "بتاخد"), b = cue(9, "وترجّعه"), L = E0((u - a) / 0.6) * (1 - E0((u - b) / 0.55)), nx = u > b, s = sideS(t, { shut: L < 0.5 ? 1 : 0, mk: nx ? 0.25 : 1 - 0.35 * E0((u - a) / 0.5), sm2: nx ? 0.3 : 0.7, lift: L, st: E0((u - a + 0.3) / 0.6), worry: L }), i;
  if (L > 0.6 && !nx) s += arrow(430, 560, 330, 660, HOTM, 14, E0((L - 0.6) / 0.3));
  if (nx) for (i = 0; i < 9; i++) { var q = wrap(t * 0.7 + i / 9, 0, 1); s += op(E0((u - b - 0.3) / 0.4) * Math.sin(q * 3.14), crumb(110 + i * 38, lerp(720, 600, q), 9, i * 50, i).replace(MASC, i % 3 ? "#8a5a3c" : MASC)); }
  if (nx) for (i = 0; i < 3; i++) s += op(E0((u - b - 0.4) / 0.4), arrow(130 + i * 120, 780 - 8 * Math.sin(t * 6), 130 + i * 120, 700 - 8 * Math.sin(t * 6), HOTM, 12, 1));
  return s + pill("نصيب المخدة", 250, 900, nk(u, 9, "نصيبها") * (nx ? 0 : 1), "#a5653c", 38) + pill("الليلة اللي بعدها", 280, 905, nk(u, 9, "الليلة"), NAVY, 38);
});
// 10: زووم على العين
shot(10, function (u, d) { return camK(u, [[0, 320, 540, 1.0], [0.35, 320, 540, 1.02], [d + 0.2, 412, 512, 2.7]]); }, function (u, d, t) {
  return bgC("#d8cfe6") + BM(320, 510, 1.3, t, { mk: 1, sm2: 0.55, gx: 0.25 * Math.sin(t * 2), gy: 0.1, worry: 0.6 }, 0.9) + op(nk(u, 10, "عينيكي"), ring(411, 512, 76, t, 1));
});
// 11: المسكرة بتتفتت
shot(11, CK([[0, 320, 540, 1.12], [-1, 320, 500, 1.0]]), function (u, d, t) {
  var k = E0((u - cue(11, "بتتفتت") + 0.1) / 0.5), s = skinBg(), bl = Math.pow(Math.max(0, Math.sin(u * 3.4 - 0.6)), 14), i;
  s += bigE(315, 570, 1.02, t, { mk: 1, c: bl, gx: 0.2 * Math.sin(t), gy: 0.1 });
  for (i = 0; i < 26; i++) { var q = wrap(u * 0.55 + hash(i + 2), 0, 1), p = bz(EUP(0), 0.06 + 0.9 * hash(i + 31)), x = 315 + 1.02 * p[0] + 26 * Math.sin(t * 2 + i) * q, y = 570 + 1.02 * p[1] - 70 + 330 * q * q; s += op(k * Math.min(1, 5 * (1 - q)), crumb(x, y, 7 + 8 * hash(i + 7), t * 70 + i * 40, i)); }
  if (k > 0) s += magnL(500, 890, 112, '<rect x="-150" y="-150" width="300" height="300" fill="#f6d9c4"/>' + P_("M-90 130 C-60 40 0 -20 70 -120", MASC, 26) + [0, 1, 2, 3, 4, 5].map(function (j) { return crumb(-58 + j * 27 + 10 * Math.sin(t * 2 + j), 30 - j * 17 + 34 + 10 * Math.abs(Math.sin(t * 3 + j)), 13, j * 60 + t * 40, j); }).join(""), nk(u, 11, "لحتت"), 430, 470);
  return s + pill("المسكرة ناشفة", 190, 900, nk(u, 11, "بتنشف"), "#3a2a22", 34);
});
// 12: فركة وخربشة
shot(12, CK([[0, 320, 522, 1.0], [1.9, 320, 540, 1.06], [-1, 325, 545, 1.45]]), function (u, d, t) {
  var b = cue(12, "ممكن"), rub = E0(u / 0.3) * (1 - E0((u - b) / 0.35)), sc = E0((u - cue(12, "وتخربشها") + 0.1) / 0.5), en = E0((u - b + 0.1) / 0.6), w = Math.sin(t * 15) * 46 * rub, ins = "", i, s = skinBg();
  for (i = 0; i < 11; i++) { var hx = -120 + hash(i + 3) * 260, hy = -90 + hash(i + 8) * 150; ins += op(en, crumb(hx + 5 * Math.sin(t * 5 + i), lerp(hy - 130, hy, en), 9 + 7 * hash(i), i * 47 + t * 20, i)); }
  s += bigE(315, 560, 1.12, t, { mk: 0.8, sm: 0.45, c: rub, red: 0.35 + 0.65 * sc, scr: sc, ins: ins, gx: 0.12 * Math.sin(t * 6) * sc });
  if (rub > 0.02) { s += op(rub, P_("M130 330 q50 -40 110 -10 M560 320 q-50 -40 -110 -6", HOTM, 9)) + pointH(340 + w, lerp(900, 545, rub), 2.0, -16, -1); for (i = 0; i < 8; i++) s += op(rub, crumb(200 + hash(i) * 280 + w * 0.4, 640 + hash(i + 4) * 90, 9, i * 50 + t * 90, i)); }
  return s + pill("خربشة", 320, 790, nk(u, 12, "وتخربشها"), HOTM, 42);
});
// 13–14: غدد الجفن على نفس الرسمة
shot(13, CK([[0, 320, 540, 1.3], [1.6, 320, 522, 1.0], [-1, 320, 540, 1.08]]), function (u, d, t) {
  var g = E0((u - cue(13, "حرف") + 0.1) / 1.8), o = nk(u, 13, "زيت", 0.4), s = skinBg() + bigE(315, 560, 1.15, t, { gl: g, oil: clamp(o), tear: E0(nk(u, 13, "دموعك", 0.6)), gx: 0.15 * Math.sin(t) });
  s += op(1 - g, P_("M" + 60 + " 560 C140 420 390 380 588 520", BLUE, 7, ' stroke-dasharray="16 12"'));
  return s + lab(330, 372, 200, 250, "غدد الجفن", "#9a7420", nk(u, 13, "الغدد"), 42) + pill("زيت يحمي الدموع", 320, 860, nk(u, 13, "يحمي"), "#b98a1c", 40) + (nk(u, 13, "تنشف") > 0 ? check(320, 960, nk(u, 13, "تنشف")) : "");
});
shot(14, CK([[0, 320, 540, 1.08], [3.0, 320, 540, 1.02], [-1, 350, 470, 1.35]]), function (u, d, t) {
  var p = E0((u - cue(14, "سد") + 0.2) / 0.7), r = E0((u - cue(14, "تنشف") + 0.1) / 0.8), c = pop(clamp((u - cue(14, "كيس") + 0.35) / 0.6));
  var s = skinBg() + bigE(315, 560, 1.15, t, { gl: 1, plug: p, red: r, dry: r, cyst: c, tear: 1 - r, gx: 0.1 * Math.sin(t * 3) });
  return s + pill("مسدودة", 170, 860, p * (c > 0 ? 0 : 1), "#3a2a22", 38) + pill("ناشفة وبتحرق", 430, 860, nk(u, 14, "وتحرقك") * (c > 0 ? 0 : 1), HOTM, 38) + lab(398, 352, 230, 270, "كيس دهني", HOTM, nk(u, 14, "دهني"), 34);
});
// 15: أستراليا و25 سنة مسكرة
var AUS = "M-236 40 C-250 -10 -240 -50 -200 -66 C-170 -80 -150 -96 -140 -126 C-120 -150 -96 -140 -86 -160 C-60 -190 -20 -180 -4 -168 C-14 -136 10 -118 40 -104 C64 -110 66 -170 80 -206 C98 -190 104 -150 118 -126 C136 -90 176 -60 196 -20 C226 20 222 70 200 110 C186 150 160 170 124 168 C94 170 74 150 60 126 C50 116 40 126 30 118 C20 90 -20 74 -60 82 C-110 90 -140 120 -190 120 C-226 114 -224 80 -236 40 Z";
function wom2(x, y, s, t, o, k) { o.hair = ["#a86a35", "#d59a5c", "#7d4d26"]; o.top = ["#5f9a94", "#3f7a75"]; return BM(x, y, s, t, o, k); }
shot(15, function (u, d) { var a = cue(15, "ست") - 0.1; return u < a ? [320, lerp(530, 545, u / a), lerp(1, 1.12, u / a)] : [320, 530, lerp(1, 1.07, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(15, "ست") - 0.1, k = E0((u - cue(15, "فضلت")) / 1.7), n = Math.round(25 * k), s, i;
  if (u < a) { s = bgC("#a9d6e6"); for (i = 0; i < 12; i++) s += P_("M" + f(20 + hash(i) * 560) + " " + f(190 + hash(i + 5) * 720 + 5 * Math.sin(t * 3 + i)) + " q14 -12 28 0 q14 12 28 0", "#dff2f7", 5); return s + G(320, 540, 1.2, shape(AUS, "#e9b36a", true, 4) + shape("M118 200 C130 192 160 192 168 200 C166 224 146 240 136 236 C124 228 118 214 118 200 Z", "#e9b36a", true, 4)) + pbub(540, 640 - 14 * Math.abs(Math.sin(t * 4)), u / 0.25, shape("M0 0 C-34 -48 -40 -66 -40 -84 A40 40 0 0 1 40 -84 C40 -66 34 -48 0 0 Z", HOTM, false, 4) + dot(0, -84, 15, "#fff")) + pill("أستراليا", 320, 860, u / 0.25, BLUE, 50); }
  var mv = Math.sin(t * 6), w = nk(u, 15, "ومتشيلهاش");
  s = bgC("#f0dccb") + R(60, 190, 520, 780, "#e6eeee", 0, 40).replace("/>", ' opacity=".7"/>') + wom2(280, 510, 1.12, t, { mk: 0.5 + 0.5 * k, sm2: 0.8 * clamp(w), gy: -0.4 }, 0.95);
  s += G(8 * mv, -9 * Math.abs(mv), 1, wand(396, 478, 0.95, -42) + fist(548, 640, 0.8, -8).split(SHIRT).join("#5f9a94"));
  s += pbub(130, 290, (u - a) / 0.3, card(-88, -78, 176, 156) + R(-88, -78, 176, 44, ORANGE, 2.6, 12) + T("سنة", 0, -46, 32, "#fff", 800) + T((n > 24 ? "+" : "") + ar(n), 0, 52, 78, INK, 900));
  return s + pill("من غير ما تتشال كويس", 320, 940, w, HOTM, 34);
});
// 16: الدكتورة قلبت الجفن
function drF(x, y, s, t, o, k) { o.hair = ["#26211f", "#5a5350", "#26211f"]; o.top = ["#f4f3ec", "#c9d3d3"]; o.ex = '<g fill="#fff" fill-opacity=".18" stroke="#26211f" stroke-width="5"><circle cx="-70" cy="2" r="50"/><circle cx="70" cy="2" r="50"/><path d="M-20 -4 Q0 -14 20 -4"/></g>' + P_("M-70 350 C-80 500 -40 540 0 560 M70 350 C80 500 40 540 0 560 V640", "#3f5a70", 9) + circle(0, 660, 24, "#c9d3d8", false, 3.4); return BM(x, y, s, t, o, k); }
function evHand(x, y, k) { return P_("M" + f(x + 34) + " " + f(y - 10) + " L" + f(x + 250) + " " + f(y - 330), INK, 74) + P_("M" + f(x + 34) + " " + f(y - 10) + " L" + f(x + 250) + " " + f(y - 330), "#8fb8dc", 66) + P_("M" + f(x + 22) + " " + f(y + 2) + " q-6 -30 26 -40", "#d5e7f5", 6); }
shot(16, function (u, d) { var a = cue(16, "قلبت") - 0.1; return u < a ? [320, 522, lerp(1, 1.06, u / a)] : camK(u, [[a, 320, 522, 1.0], [d + 0.4, 325, 510, 1.12]]); }, function (u, d, t) {
  var a = cue(16, "قلبت") - 0.1, s;
  if (u < a) return clinicB() + wom2(178, 640, 0.82, t, { mk: 0.8, sm2: 0.6, worry: 0.7, gx: 0.7 }, 1.1) + drF(465, 470, 0.86, t, { gx: -0.7, gy: 0.5 }, 1.1) + pill("الدكتورة", 465, 235, nk(u, 16, "الدكتورة"), BLUE, 38);
  var e = E0((u - a) / 0.6), l = Math.floor(clamp((u - cue(16, "تحته") + 0.1) / 0.9) * 8.99);
  s = skinBg() + bigE(315, 610, 1.15, t, { ev: e, lumps: l, gy: 0.55, red: 0.5, mk: 0.5 }) + evHand(445, lerp(520, 330, e));
  return s + lab(320, 415, 185, 235, "كتل سودا", "#3a2a22", nk(u, 16, "كتل"), 42) + pill("بقايا مسكرة", 320, 890, nk(u, 16, "بقايا"), HOTM, 40);
});
// 17: العملية، وبعدها الندوب
shot(17, CK([[0, 320, 522, 1.0], [1.8, 320, 530, 1.03], [-1, 325, 530, 1.12]]), function (u, d, t) {
  var b = cue(17, "بس") - 0.1, n = clamp(u / (b - 0.1)) * 6, j = Math.floor(n), fr = n - j, s = skinBg(), left = u > b ? 0 : 8 - j - 1, sc = E0((u - cue(17, "ندوب") + 0.25) / 0.6), i;
  s += bigE(315, 590, 1.15, t, { ev: 1, lumps: Math.max(0, left), gy: 0.35, red: 0.5 - 0.3 * sc, scar: sc, mk: 0 });
  if (u < b) { var p = LP(Math.max(0, 7 - j)), x0 = 315 + p[0] * 1.15, y0 = 590 + p[1] * 1.15, q = E0(fr * 1.2), x = lerp(x0, 150, q), y = lerp(y0, 850, q) - 60 * Math.sin(q * 3.14); s += tray(150, 870); for (i = 0; i < j; i++) s += lump(90 + (i % 5) * 30, 864 - Math.floor(i / 5) * 18, 16, i); s += lump(x, y, 18, j) + P_("M" + f(x + 14) + " " + f(y - 6) + " Q" + f(x + 120) + " " + f(y - 150) + " " + f(x + 300) + " " + f(y - 300) + " M" + f(x + 14) + " " + f(y + 10) + " Q" + f(x + 170) + " " + f(y - 110) + " " + f(x + 300) + " " + f(y - 300), INK, 14) + P_("M" + f(x + 14) + " " + f(y - 6) + " Q" + f(x + 120) + " " + f(y - 150) + " " + f(x + 300) + " " + f(y - 300) + " M" + f(x + 14) + " " + f(y + 10) + " Q" + f(x + 170) + " " + f(y - 110) + " " + f(x + 300) + " " + f(y - 300), "#c3ccd2", 8); }
  s += pbub(505, 860, nk(u, 17, "ساعة") * (u < b ? 1 : 0), wallClock(0, 0, 76, u, 4) + pill("ساعة ونص", 0, 122, 1, BLUE, 32));
  return s + pill("ندوب", 320, 860, nk(u, 17, "ندوب"), HOTM, 46);
});
// 18: ليلة واحدة ولا عادة
shot(18, C0(1.05), function (u, d, t) {
  var a = cue(18, "الخطر") - 0.1, k = clamp((u - a) / 1.0), n = u < a ? 1 : 1 + Math.floor(k * 27.99), s = bgC("#e6e2f0"), i;
  s += clipD("M-600 -600 H1240 V700 H-600 Z", BM(320, 330, 0.72, t, { mk: 0.9, sm2: 0.15 + 0.85 * k, sm: u < a ? 1 : 0, worry: k }, 1.3)) + card(60, 520, 520, 440) + R(60, 520, 520, 62, u < a ? OKM : HOTM, 3, 12) + T(u < a ? "ليلة واحدة" : "كل ليلة!", 320, 565, 42, "#fff", 900);
  for (i = 0; i < 28; i++) { var x = 60 + 520 - 44 - (i % 7) * 72, y = 632 + Math.floor(i / 7) * 86, on = i < n; s += R(x - 30, y - 34, 60, 70, on ? (u < a ? "#d5e6bd" : "#f3b9ae") : "#fbf6ea", 2.4, 8); if (on) s += G(x, y, 1, moon(0, 0, 18) + (u < a ? "" : P_("M-14 14 L14 -14 M-14 -14 L14 14", HOTM, 6))); }
  return s;
});
// 19: قطنة، وتستني، وتمسح لتحت
shot(19, CK([[0, 320, 522, 1.0], [2.6, 320, 522, 1.05], [-1, 320, 530, 1.06]]), function (u, d, t) {
  var h = E0((u - cue(19, "على") + 0.35) / 0.45), dn = cue(19, "وامسحي") + 0.1, q = clamp((u - dn) / 0.85), w = u > dn ? E0(q) : 0, X = 320, Y = 480, S = 1.35, r2 = E0((u - cue(19, "بالراحة") - 0.4) / 0.6), nof = nk(u, 19, "غير"), ex = X - 70 * S, ey = Y + 2 * S, s = bathBg(t);
  s += BM(X, Y, S, t, { shut: 1, mk: 1, sm2: 0.6, off: E0((u - dn - 0.1) / 0.5), offR: 0, sm: 1 }, 0.9);
  var hw = cue(19, "كام") - 0.1, cx = lerp(120, ex, h), cy = lerp(1000, ey, h) + 200 * w;
  s += padH(cx, cy + 3 * Math.sin(t * 3), 1.35, 14, 1, E0((u - dn) / 0.4));
  s += G(545, 860, 1.15, R(-46, -110, 92, 190, "#bfe3ee", 3.4, 14) + R(-46, -20, 92, 100, "#8fc9dc", 0, 10) + R(-20, -146, 40, 38, "#f8f2e4", 3.4, 5) + T("مزيل", 0, 22, 30, INK, 900) + T("مكياج", 0, 54, 26, INK, 900));
  if (u > hw && u < dn) s += pbub(130, 290, (u - hw) / 0.25, stopW(0, 0, 0.95, (u - hw) / (dn - hw), ar(Math.min(9, 1 + Math.floor((u - hw) / (dn - hw) * 10)))));
  if (u > dn) s += arrow(ex - 95, ey - 20, ex - 95, ey + 190, OKM, 16, w);
  return s + (nof > 0 ? pbub(500, 270, nof, circle(0, 0, 84, "#f8f2e4", false, 4) + P_("M-46 0 H46 M-46 0 l18 -16 M-46 0 l18 16 M46 0 l-18 -16 M46 0 l-18 16", INK, 10) + P_("M-54 -54 L54 54", HOTM, 13)) + pill("من غير فرك", 480, 390, nof, HOTM, 30) : "");
});
// 20: غسول ومية ومرطب
shot(20, C0(1.1), function (u, d, t) {
  var b = cue(20, "وحطي") - 0.15, w = cue(20, "ومية") - 0.1, X = 320, Y = 480, S = 1.3, i, s = bathBg(t);
  if (u < b) {
    var fo = E0(u / 0.7) * (1 - E0((u - w - 0.2) / 0.7)); s += BM(X, Y, S, t, { shut: 1, sm: 1, mk: 0.25 * fo }, 0.9);
    for (i = 0; i < 54; i++) { var an = hash(i) * 6.283, r = 0.5 + 0.5 * hash(i + 30), bx = X + Math.cos(an) * 150 * r + 7 * Math.sin(t * 6 + i), by = Y + 110 + Math.sin(an) * 150 * r + 7 * Math.cos(t * 6 + i); if (by < Y + 40 && Math.abs(bx - X) > 40) continue; s += op(fo, circle(bx, by, 12 + hash(i + 3) * 20, "#ffffff", false, 1.8) + dot(bx - 6, by - 6, 4, "#cfe6f2")); }
    if (u > w) for (i = 0; i < 26; i++) s += op(E0((u - w) / 0.3), dropS(110 + hash(i) * 420, 270 + wrap(t * 420 + hash(i + 5) * 640, 0, 640), 0.5, "#8fd0ea"));
    if (u < w + 0.3) s += pointH(X - 130 + 14 * Math.sin(t * 7), Y + 150 + 14 * Math.cos(t * 7), 1.2, 22, 1) + pointH(X + 130 + 14 * Math.sin(t * 7), Y + 150 + 14 * Math.cos(t * 7), 1.2, -22, -1);
    return s + pill("غسول لطيف", 160, 235, nk(u, 20, "بغسول"), OKM, 36) + pill("مية فاترة", 480, 235, nk(u, 20, "ومية"), "#3f93b8", 36);
  }
  var c = E0((u - b) / 0.5), sp = E0((u - b - 0.4) / 0.6), e = ""; [[-92, 74], [92, 74], [0, -90], [0, 196]].forEach(function (q) { e += op(c * (1 - 0.65 * sp), '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + f(12 + 24 * sp) + '" ry="' + f(10 + 14 * sp) + '" fill="#fff" stroke="#cfd9de" stroke-width="1.6"/>'); });
  s += BM(X, Y, S, t, { sm: 1, gy: 0.1, ex: e }, 0.9) + pointH(X + 124 + 12 * Math.sin(t * 6), Y + 104 + 10 * Math.cos(t * 6), 1.2, -24, -1);
  s += G(135, 870, 1.15, R(-66, -46, 132, 92, "#f6e3ea", 3.4, 14) + R(-72, -76, 144, 36, "#e9c15a", 3.4, 8) + T("مرطب", 0, 16, 36, INK, 900));
  return s + sparkle(320, 480, t, sp, 7, 250) + pill("مرطب", 320, 235, nk(u, 20, "مرطب"), "#c06a86", 40);
});
// 21: المسكرة كل ٣ شهور
shot(21, C0(1.05), function (u, d, t) {
  var m = cue(21, "كل"), b = cue(21, "البكتيريا") - 0.25, n = Math.min(3, 1 + Math.floor((u - m) / 0.33)), z = E0((u - b) / 0.45), s = bgC("#f3dfd8") + R(-600, 760, 1840, 900, "#d9a98f", 3), i;
  if (z < 1) { s += op(1 - z, tubeM(180, 580, 1.15, -6 + 4 * Math.sin(t * 3)) + wand(330, 400, 1.0, 8)); for (i = 0; i < 3; i++) s += op(1 - z, cal(500, 330 + i * 160, 1.05, ar(i + 1), u > m && n > i ? (u - m - i * 0.33) / 0.25 : 0, "شهر")); }
  if (z > 0) {
    s += op(z, tubeM(320, 560, lerp(1.15, 2.15, z), 0, 1, 6 + Math.floor(34 * clamp((u - b) / 1.1)), t));
    s += op(z, warnSign(110, 340, 1.8, t)) + pill("بكتيريا", 510, 330, nk(u, 21, "البكتيريا"), "#567a2c", 40);
  }
  return s;
});
// 22: دقيقتين قبل النوم
shot(22, CK([[0, 320, 540, 1.12], [-1, 320, 530, 1.0]]), function (u, d, t) {
  var b = cue(22, "اللي") - 0.1, k = clamp(u / 1.4), s = bedTop(t, { shut: 1, sm: 1, pj: 1 }) + nightT(0.08) + sparkle(320, 450, t, 1, 8, 270) + zzz(520, 640, t, 1, "#fff");
  s += pbub(120, 260, u / 0.3, stopW(0, 0, 1.0, k, ar(k < 0.5 ? 1 : 2))) + pill("دقيقتين", 128, 380, nk(u, 22, "قبل"), OKM, 34);
  if (u > b) s += pbub(490, 900, (u - b) / 0.3, circle(0, 0, 122, "#f8f2e4", false, 5) + '<clipPath id="rb22"><circle r="116"/></clipPath><g clip-path="url(#rb22)">' + BDEFS + MDEFS + '<rect x="-130" y="-130" width="260" height="260" fill="#f2bf9c"/>' + G(0, 10, 0.4, bigE(0, 0, 1, t, { mk: 1, sm: 0.8, red: 1, scr: 1 })) + '</g>') + crossMark(490, 900, 2.2, E0((u - b - 0.35) / 0.3));
  return s;
});
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
