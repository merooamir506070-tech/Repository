// لبن الأم واللبن الصناعي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الست استايل ٣ (mama3) والبيبي والببرونة والمعدة من فيديو التكريع (lib.js). كارت الصفحة من فيديو الشنط.
// السطور 9 و15 و16 على رسمة واحدة: قطاع جدار مصارين الطفل gutSec().

// ══════════════ أدوات الفيديو ده ══════════════
var TIN = "#eef1f3", TIND = "#cfd6dc", TINB = "#5b87b0", COL = "#f2c14e", COLD = "#d9a52c", FORE = "#e9f1f4", HIND = "#fbefcf", MICR = "#8a6bb0", GOOD = "#7fae5a", GOODD = "#5f8d3e";
var HMOC = ["#e07a8a", "#f2c14e", "#7aa6d6", "#9fcf7a", "#c89be0"];

// علبة لبن صناعي: o.open غطا مفتوح، o.q علامة استفهام على العلبة
function tin(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-80, -110, 160, 220, TIN, 2.8, 10) + '<rect x="-80" y="-110" width="160" height="220" rx="10" fill="url(#hatch)" opacity=".35"/>';
  g += R(-80, -50, 160, 110, TINB, 2.4, 0) + circle(0, 4, 34, "#f8f2e4", false, 2.2);
  g += o.q ? T("؟", 0, 22, 54, ORANGE, 900) : (circle(0, -2, 13, SKINB, false, 1.6) + shape("M-16 26 C-16 8 16 8 16 26 Z", ONES, false, 1.6));
  g += T("لبن أطفال", 0, -64, 20, INK, 800) + R(-80, 70, 160, 14, TIND, 2, 0);
  if (o.open) g += G(-60, -112, 1, R(0, -12, 150, 14, TIND, 2.4, 6), -28);
  else g += R(-86, -126, 172, 20, TIND, 2.6, 8);
  return G(x, y, s, g);
}
// بقرة من الجنب (وشها لليمين). o.grow 0..1 لعجل صغير
function cow(x, y, s, t, o) {
  o = o || {}; var g = "", tl = Math.sin(t * 3) * 10, hb = Math.sin(t * 1.6) * 3;
  g += '<path d="M-110 -110 Q' + f(-140 + tl) + ' -60 ' + f(-130 + tl) + ' -20" stroke="' + INK + '" stroke-width="4" fill="none"/>' + circle(-130 + tl, -16, 7, INK, false, 0);
  [[-80, 0], [-50, 0], [60, 0], [90, 0]].forEach(function (p, i) { g += R(p[0] - 10, -70, 22, 70, i % 2 ? "#e8e2d6" : "#f6f3ea", 2.4, 4) + R(p[0] - 11, -12, 24, 12, INK, 0, 3); });
  g += E(0, -110, 125, 62, "#f6f3ea", 2.8);
  g += shape("M-60 -150 C-30 -170 0 -150 -10 -120 C-30 -100 -70 -110 -60 -150 Z", INK, false, 0) + shape("M30 -90 C60 -100 70 -70 50 -60 C30 -54 20 -76 30 -90 Z", INK, false, 0);
  if (!o.calf) g += E(-10, -52, 30, 14, "#f2b6b0", 2.2) + line(-22, -40, -22, -32, INK, 2) + line(0, -40, 0, -32, INK, 2);
  g += G(130, -150 + hb, 1, E(0, 0, 40, 30, "#f6f3ea", 2.6) + E(30, 12, 22, 18, "#f2c4ba", 2.2) + circle(32, 10, 3, INK, false, 0) + circle(40, 14, 3, INK, false, 0) + circle(4, -8, 5, INK, false, 0) + shape("M-30 -22 L-46 -34 L-26 -12 Z", "#f6f3ea", false, 2) + (o.calf ? "" : '<path d="M-14 -26 q-6 -16 -16 -18 M10 -28 q4 -16 14 -18" stroke="' + BONE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'));
  return G(x, y, s, g);
}
// مكعب بروتين (شكل مجسّم بسيط)
function cube(x, y, z, col) { return G(x, y, 1, shape("M0 0 L" + z + " 0 L" + z + " " + z + " L0 " + z + " Z", col, true, 2.4) + shape("M0 0 L" + f(z * 0.35) + " " + f(-z * 0.3) + " L" + f(z * 1.35) + " " + f(-z * 0.3) + " L" + z + " 0 Z", "#f2e6cf", false, 2.2) + shape("M" + z + " 0 L" + f(z * 1.35) + " " + f(-z * 0.3) + " L" + f(z * 1.35) + " " + f(z * 0.7) + " L" + z + " " + z + " Z", "#c9b38c", false, 2.2)); }
// كلية: o.sweat عرق، o.shake
function kidney(x, y, s, t, o) {
  o = o || {}; var sh = o.shake ? Math.sin(t * 30) * 3 : 0, g = "";
  g += shape("M-30 -70 C30 -90 70 -40 60 10 C50 60 10 90 -30 70 C-60 56 -60 20 -36 4 C-20 -6 -20 -20 -36 -30 C-56 -44 -54 -62 -30 -70 Z", "#b9584e", true, 2.8);
  g += '<path d="M-30 -4 C-50 0 -70 10 -80 30" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + E(18, -10, 6, 8, INK, 0) + E(36, -12, 6, 8, INK, 0) + '<path d="M16 30 q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  if (o.sweat) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(70 + i * 12, -60 + p * 60, 0.35, "#9fd0e8")); }
  return G(x + sh, y, s, g);
}
// جسم مضاد شكل Y
function ab(x, y, s, rot, col) { var d = "M0 18 L0 0 L-13 -15 M0 0 L13 -15"; return G(x, y, s, '<path d="' + d + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || BLUE) + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', rot || 0); }
// ميكروب بشوك
function microbe(x, y, r, t, col) { var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.6; s += line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * (r + 9), Math.sin(a) * (r + 9), INK, 2.2) + circle(Math.cos(a) * (r + 10), Math.sin(a) * (r + 10), 3, col || MICR, false, 1.2); } return G(x, y, 1, s + circle(0, 0, r, col || MICR, true, 2.4) + circle(-r * 0.3, -r * 0.2, r * 0.18, "#fff", false, 0) + circle(r * 0.25, r * 0.15, r * 0.12, "#fff", false, 0), Math.sin(t * 2) * 8); }
// بكتيريا نافعة (كبسولة خضرا مبتسمة)
function goodB(x, y, s, t, rot) { return G(x, y, s, R(-26, -13, 52, 26, GOOD, 2.4, 13) + '<rect x="-26" y="-13" width="52" height="26" rx="13" fill="url(#hatch)" opacity=".4"/>' + circle(-6, -2, 2.4, INK, false, 0) + circle(6, -2, 2.4, INK, false, 0) + '<path d="M-6 5 q6 5 12 0" stroke="' + INK + '" stroke-width="2" fill="none"/>', (rot || 0) + Math.sin(t * 3) * 6); }
// قطاع جدار المصارين: الزغابات من تحت، والتجويف فوق. o.coat 0..1 الأجسام المضادة مفروشة، o.mic ميكروبات بترتد، o.hmo حبوب السكر، o.eat البكتيريا بتاكل
var VIL = [];
for (var vi = 0; vi < 7; vi++) VIL.push(40 + vi * 94);
function gutSec(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, "#f3e2d4", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".25"/>';
  var top = 760, d = "M-600 1500 L-600 " + top;
  VIL.forEach(function (x, i) { var w = Math.sin(t * 1.4 + i) * 6; d += " L" + f(x - 36) + " " + top + " C" + f(x - 40 + w) + " 560 " + f(x + 40 + w) + " 560 " + f(x + 36) + " " + top; });
  d += " L1240 " + top + " L1240 1500 Z";
  s += shape(d, "#d9867a", true, 3);
  VIL.forEach(function (x, i) { s += '<path d="M' + f(x) + ' ' + (top + 120) + ' L' + f(x + Math.sin(t * 1.4 + i) * 4) + ' 610" stroke="#b8483e" stroke-width="3" fill="none" opacity=".6"/>'; });
  s += R(-600, top + 140, 1840, 600, "#c76e62", 3) + T("جدار المصارين", 320, top + 220, 34, "#fff", 900);
  // الأجسام المضادة مفروشة على الزغابات
  var c = clamp(o.coat || 0);
  if (c > 0) VIL.forEach(function (x, i) { for (var j = 0; j < 5; j++) { var k = clamp(c * 6 - (i * 0.4 + j * 0.15)); if (k <= 0) continue; var side = j % 2 ? 1 : -1, yy = top - 20 - j * 34, xx = x + side * (30 - j * 4); s += op(k, ab(xx, yy, 0.9, side * 60, BLUE)); } });
  // ميكروبات بتيجي وترتد
  if (o.mic) for (var m = 0; m < 4; m++) { var p = (t * 0.45 + m / 4) % 1, mx = 80 + m * 150, h = 1 - Math.abs(p * 2 - 1), my = 160 + h * (c > 0.5 ? 380 : 560); s += microbe(mx + (p - 0.5) * 60, my, 22, t + m, MICR); if (c > 0.5 && h > 0.92) s += op((h - 0.92) / 0.08, star(mx, my + 40, 16, ORANGE)); }
  // حبوب السكر (HMOs) ماشية في التجويف
  if (o.hmo) for (var q = 0; q < o.hmo; q++) { var pp = (t * 0.12 + hash(q)) % 1, hx = -40 + pp * 720, hy = 200 + hash(q + 9) * 320 + Math.sin(t * 2 + q) * 10; if (o.eat && hash(q + 3) < o.eat) continue; s += circle(hx, hy, 9, HMOC[q % 5], false, 1.8); }
  if (o.bact) for (var b = 0; b < o.bact; b++) { var bx = 60 + (b * 97) % 540, by = 640 - (b % 3) * 70 + Math.sin(t * 2 + b) * 6; s += goodB(bx, by, 0.9, t + b, b * 40); }
  return s;
}
// قطرة لبن كبيرة
function bigDrop(x, y, s, col, t) { return G(x, y, s, shape("M0 -110 C40 -50 70 -10 70 30 A70 70 0 0 1 -70 30 C-70 -10 -40 -50 0 -110 Z", col, true, 3) + '<path d="M-36 20 C-40 0 -30 -20 -18 -36" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>'); }
// ميزان بكفتين: tilt سالب = الشمال أتقل
function balance(x, y, t, tilt, inL, inR) {
  var a = tilt * 14, r = 170, dx = Math.cos(a / 57.3) * r, dy = Math.sin(a / 57.3) * r, s = "";
  s += shape("M-60 260 L60 260 L20 230 L-20 230 Z", WOOD, true, 2.6) + R(-8, 0, 16, 232, WOOD, 2.4, 4);
  s += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, "#c9a77a", 5) + circle(0, 0, 12, COLD, false, 2.4);
  [[-dx, -dy, inL], [dx, dy, inR]].forEach(function (p) { s += line(p[0], p[1], p[0] - 50, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 50, p[1] + 110, INK, 2) + shape("M" + f(p[0] - 80) + " " + f(p[1] + 110) + " Q" + f(p[0]) + " " + f(p[1] + 150) + " " + f(p[0] + 80) + " " + f(p[1] + 110) + " Z", "#d9c08e", false, 2.4) + G(p[0], p[1] + 106, 1, p[2]); });
  return G(x, y, 1, s);
}
// مشهد الرضاعة من الجنب (رسم بسيط) من فيديو التكريع
function nurse(t) {
  var sk = Math.sin(t * 3) * 2, lc = "";
  lc += shape("M40 340 L120 360 C128 410 150 440 186 470 C214 494 222 540 196 572 C178 592 150 598 128 596 L124 780 L40 780 Z", SKINB, false, 2.6);
  lc += '<path d="M120 360 C128 410 150 440 186 470" stroke="' + SKINS + '" stroke-width="3" fill="none" opacity=".7"/>' + '<path d="M130 560 C150 576 176 574 192 560" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  lc += E(210, 528, 9, 14, "#c98b70", 1.8);
  lc += shape("M40 300 L84 300 C96 360 104 400 96 440 L90 780 L40 780 Z", CARD3, true, 2.4) + shape("M40 300 L40 250 L130 250 L120 300 Z", TOP3, false, 2);
  lc += shape("M238 560 C300 560 320 640 312 720 L230 740 C210 680 214 600 238 560 Z", ONES, true, 2.4);
  lc += '<g transform="translate(262 ' + f(506 + sk) + ') scale(-1.1 1.1)">' + babyHead({ sleep: 1 }, t) + '</g>';
  return lc;
}
// غلاية بتغلي
function kettle(x, y, s, t) { var g = shape("M-80 0 C-90 -80 -60 -120 0 -120 C60 -120 90 -80 80 0 Z", "#c9cdd2", true, 2.8) + shape("M70 -70 L130 -110 L136 -96 L84 -50 Z", "#b6bbc0", false, 2.4) + '<path d="M-50 -120 C-50 -170 50 -170 50 -120" stroke="' + INK + '" stroke-width="9" fill="none"/>' + R(-20, -132, 40, 14, INK, 0, 6); for (var i = 0; i < 4; i++) { var p = (t * 0.7 + i / 4) % 1; g += op(1 - p, '<path d="M' + f(134 + Math.sin(p * 9 + i) * 10) + ' ' + f(-110 - p * 140) + ' q12 -14 0 -28" stroke="#9aa6ad" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return G(x, y, s, g); }
// معلقة لبن بودرة
function scoop(x, y, s, rot, full) { return G(x, y, s, R(0, -6, 110, 12, "#f6f3ea", 2.2, 6) + shape("M-60 -26 L0 -26 L0 20 C0 34 -60 34 -60 20 Z", "#f6f3ea", false, 2.6) + (full ? R(-60, -30, 60, 8, "#f3ead2", 1.6, 2) : ""), rot); }
// حلّة على النار
function pot(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) { var fl = 0.8 + 0.3 * Math.sin(t * 9 + i * 2); g += G(-80 + i * 40, 60, 1, shape("M0 0 C-18 -20 -6 -40 0 -" + f(56 * fl) + " C6 -40 18 -20 0 0 Z", i % 2 ? "#f2c14e" : ORANGE, false, 2)); } g += R(-130, 60, 260, 20, "#5b5450", 2.4, 4) + shape("M-120 -80 L120 -80 L110 40 C100 60 -100 60 -110 40 Z", "#8b8f93", true, 3) + R(-140, -92, 280, 18, "#6e7276", 2.6, 6) + R(-170, -60, 50, 14, "#6e7276", 2.4, 6) + R(120, -60, 50, 14, "#6e7276", 2.4, 6); for (var j = 0; j < 3; j++) { var p = (t * 0.5 + j / 3) % 1; g += op(1 - p, '<path d="M' + f(-60 + j * 60) + ' ' + f(-100 - p * 120) + ' q14 -16 0 -32 q-14 -16 0 -32" stroke="#a9a29a" stroke-width="5" fill="none" stroke-linecap="round"/>'); } return G(x, y, s, g); }
function sack(x, y, s, col, txt) { return G(x, y, s, shape("M-50 50 C-60 0 -50 -40 -30 -60 L30 -60 C50 -40 60 0 50 50 Z", col, true, 2.6) + '<path d="M-30 -60 Q0 -74 30 -60" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + T(txt, 0, 14, 24, INK, 900)); }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
var MAMA3X = 200;

// ══════════════ المشاهد ══════════════
// 0: الأم شايلة البيبي، وعلى الترابيزة علبة لبن صناعي وببرونة، وVS بينهم
shot(0, camMove([320, 560, 1.1], [320, 560, 1.0]), function (u, d, t) {
  var s = room2(t) + R(380, 720, 240, 16, WOOD, 2.4, 4) + R(400, 736, 14, 194, WOOD, 2.2) + R(586, 736, 14, 194, WOOD, 2.2);
  s += tin(450, 610, 0.62, t) + bottle(560, 650, 0.42, t, 0.7, {});
  s += mama3(MAMA3X, FL2, 1.2, t, { hold: 1, smile: 1, pat: 0 });
  s += pbub(320, 420, (u - 0.5) / 0.4, circle(0, 0, 44, ORANGE, false, 3) + T("VS", 0, 14, 36, "#fff", 900));
  s += tag("لبن الأم", 170, 170, (u - 0.2) / 0.4, OLIVE, 26) + tag("صناعي", 500, 450, (u - 0.9) / 0.4, BLUE, 26);
  return s;
});
// 1: قطرة لبن الأم وببرونة الصناعي: = بتتحول ≠، وعلامة استفهام
shot(1, camMove([320, 560, 1.22], [320, 560, 1.3]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 0.5), b = Math.sin(t * 2) * 6;
  s += bigDrop(170, 560 + b, 1.1, MILK, t) + bottle(470, 580 - b, 0.95, t, 0.65, { bub: 6 });
  s += tag("لبن الأم", 170, 760, (u - 0.2) / 0.4, OLIVE, 26) + tag("صناعي", 470, 800, (u - 0.4) / 0.4, BLUE, 26);
  s += op(1 - k, T("=", 320, 590, 110, INK, 900)) + op(k, T("≠", 320, 590, 110, ORANGE, 900));
  s += qMark(320, 300, (u - 2.2) / 0.4, t, 0.9);
  return s;
});
// 2: بقرة ← ماسورة ← المصنع بتروس ← علب على السير
shot(2, camMove([300, 600, 1.05], [360, 600, 1.0]), function (u, d, t) {
  var s = paper() + R(-600, 820, 1840, 400, FLOORC, 0) + line(-600, 820, 1240, 820, INK, 3);
  s += cow(110, 820, 0.62, t);
  s += tube([[160, 700], [220, 700], [260, 640], [300, 640]], 16, "#d9dde1") + flow([[160, 700], [220, 700], [260, 640], [300, 640]], t, 5, MILK, 0.6, 6);
  s += R(300, 470, 230, 260, "#c9b49a", 2.8, 4) + '<rect x="300" y="470" width="230" height="260" fill="url(#hatch)" opacity=".5"/>' + shape("M300 470 L340 420 L380 470 L420 420 L460 470 L500 420 L530 470 Z", "#b59d80", false, 2.6) + R(470, 340, 34, 100, "#8c7a66", 2.4);
  for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(1 - p, circle(487 + Math.sin(p * 6) * 8, 330 - p * 120, 14 + p * 20, "#d8d2c8", false, 2)); }
  s += gearS(370, 560, 40, t, 0.7, "#e2d6c2") + gearS(445, 610, 30, t, -0.9, "#e2d6c2");
  s += R(300, 740, 340, 26, "#6e6a64", 2.4, 12); for (var j = 0; j < 8; j++) s += circle(320 + j * 44, 753, 8, "#b9b2a4", false, 1.6);
  for (var c = 0; c < 4; c++) { var x = 330 + ((t * 50 + c * 90) % 330); s += tin(x, 690, 0.24, t); }
  s += label(110, 720, 120, 380, "لبن البقر", OLIVE, ease((u - 0.8) / 0.6)) + label(415, 520, 415, 300, "المصنع", ORANGE, ease((u - 3.0) / 0.6));
  return s;
});
// 3: عجل بيكبر بسرعة جنب بيبي صغير، ومسطرة
shot(3, camMove([320, 640, 1.15], [320, 640, 1.2]), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 400, FLOORC, 0) + line(-600, 860, 1240, 860, INK, 3), g = lerp(0.45, 0.85, ease((u - 0.3) / 2));
  s += cow(230, 860, g, t, { calf: g < 0.65 });
  s += R(70, 380, 26, 480, "#f6f3ea", 2.2, 4); for (var i = 0; i < 12; i++) s += line(70, 860 - i * 40, i % 2 ? 84 : 92, 860 - i * 40, INK, 2);
  s += arrow(140, 860 - 260 * g, 140, 860 - 340 * g, ORANGE, 4, 1);
  s += baby(470, 860, 0.8, SIT, t, { smile: 1 });
  s += tag("عجل", 200, 400, (u - 0.2) / 0.4, OLIVE, 28) + tag("طفل", 470, 560, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 4: تلات مكعبات بروتين قدام مكعب واحد، والكلية بتعرق
shot(4, camMove([320, 540, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + card(40, 240, 270, 400) + card(330, 240, 270, 400);
  s += T("لبن البقر", 175, 300, 30, INK, 900) + T("لبن الأم", 465, 300, 30, INK, 900);
  for (var i = 0; i < 3; i++) s += pbub(135, 560 - i * 80, (u - 0.3 - i * 0.3) / 0.35, cube(-35, -35, 70, "#e8d3a8"));
  s += pbub(425, 560, (u - 0.3) / 0.35, cube(-35, -35, 70, "#e8d3a8"));
  s += numBox("×٣", 175, 690, (u - 1.4) / 0.4, 30) + T("بروتين", 465, 680, 28, BLUE, 900);
  s += kidney(320, 850, 0.9, t, { sweat: u > 2.4, shake: u > 2.4 }) + op(ease((u - 2.4) / 0.3), tag("تقيل عليها", 320, 990, 1, ORANGE, 26));
  return s;
});
// 5: العلبة مفتوحة: البروتين بيطلع، وبيدخل لاكتوز وزيوت وحديد وفيتامينات
shot(5, camMove([320, 600, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + tin(320, 760, 1.2, t, { open: 1 });
  // البروتين طالع
  var po = ease((u - 0.3) / 0.9); s += op(1 - ease((u - 1.4) / 0.4), cube(280 - po * 180, 560 - po * 260, 60, "#e8d3a8")) + op(po * (1 - ease((u - 1.6) / 0.3)), T("−", 120, 300, 70, ORANGE, 900));
  var items = [[1.6, "لاكتوز", function () { return cube(-24, -24, 48, "#fbfaf2"); }, 120], [2.8, "زيوت نباتية", function () { return dropS(0, 0, 1.2, "#e8c44e"); }, 250], [3.9, "حديد", function () { return circle(0, 0, 26, "#8a7f78", true, 2.6) + T("Fe", 0, 10, 24, "#fff", 900); }, 390], [4.8, "فيتامينات", function () { return R(-30, -14, 60, 28, ORANGE, 2.4, 14) + line(0, -14, 0, 14, INK, 2); }, 520]];
  items.forEach(function (it) { var k = ease((u - it[0]) / 0.7), x = lerp(it[3], 320, k), y = lerp(260, 600, k * k); if (u > it[0] - 0.4) s += op(1 - ease((u - it[0] - 0.7) / 0.2), G(x, y, 1, it[2]())) + tag(it[1], it[3], 190, (u - it[0] + 0.4) / 0.4, it[1] == "لاكتوز" ? BLUE : it[1] == "حديد" ? OLIVE : INK, 22); });
  return s;
});
// 6: ميزان: قطرة لبن الأم والعلبة بيتوازنوا تقريبًا، وبعدين "مش في كل حاجة"
shot(6, camMove([320, 600, 1.22], [320, 600, 1.3]), function (u, d, t) {
  var tl = Math.sin(u * 2.4) * Math.exp(-u * 0.6) * 1.0 - 0.15 * ease((u - 2.4) / 0.6);
  var s = paper() + balance(320, 380, t, tl, bigDrop(0, -40, 0.5, MILK, t), tin(0, -50, 0.42, t));
  s += tag("في الأكل ≈", 320, 300, (u - 0.6) / 0.4, OLIVE, 26) + crossMark(320, 860, 0.7, (u - 3.2) / 0.4) + tag("مش في كل حاجة", 320, 960, (u - 3.4) / 0.4, ORANGE, 26);
  return s;
});
// 7: قطرة صفرا تقيلة بتنزل بالبطيء في معلقة، ونتيجة "٣ أيام"
shot(7, camMove([320, 520, 1.1], [320, 560, 1.2]), function (u, d, t) {
  var s = paper(), p = (u * 0.25) % 1;
  s += bigDrop(320, 380, 0.9, COL, t) + op(1 - p, dropS(320, 480 + p * 260, 0.7, COL));
  s += scoop(260, 800, 1.6, 0) + E(240, 790, 40, 10, COL, 1.6);
  s += card(400, 160, 170, 150) + R(400, 160, 170, 40, ORANGE, 2.6, 0) + T("٣ أيام", 485, 270, 40, INK, 900);
  s += label(370, 360, 520, 600, "السَّرسوب", ORANGE, ease((u - 3.4) / 0.6), 30) + tag("أصفر وتقيل", 160, 200, (u - 2.0) / 0.4, OLIVE, 24);
  return s;
});
// 8: دايرة تكبير على القطرة: أجسام مضادة جواها، ودرع "أول تطعيم"
shot(8, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + bigDrop(140, 820, 0.7, COL, t) + E(140, 860, 30, 8, COL, 1.6);
  var inn = R(-260, -260, 520, 520, "#fbf0c8", 0); for (var i = 0; i < 12; i++) { var a = i * 2.4 + t * 0.3, r = 50 + (i % 4) * 50; inn += ab(Math.cos(a) * r, Math.sin(a) * r, 1.6, a * 57, BLUE); }
  s += inset(360, 470, 220, inn, (u - 0.4) / 0.5) + op(ease((u - 0.6) / 0.4), line(190, 760, 260, 650, INK, 2, ' stroke-dasharray="6 6"'));
  s += tag("أجسام مضادة", 360, 750, (u - 1.4) / 0.4, BLUE, 26);
  s += pbub(500, 880, (u - 2.8) / 0.4, shape("M0 -60 L50 -40 C50 10 30 40 0 60 C-30 40 -50 10 -50 -40 Z", OLIVE, true, 3) + '<path d="M-18 0 L-4 14 L20 -14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>') + tag("أول تطعيم", 360, 970, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 9: قطاع المصارين: الأجسام المضادة بتتفرش والميكروبات بترتد
shot(9, camMove([320, 560, 1.0], [320, 600, 1.08]), function (u, d, t) {
  return gutSec(t, { coat: ease((u - 0.3) / 1.6), mic: 1 }) + tag("الباب مقفول", 320, 110, (u - 3.0) / 0.4, ORANGE, 28);
});
// 10: الأم بيقرب منها ميكروب، جسمها بيعمل أجسام مضادة، وبتمشي للطفل في اللبن
shot(10, camMove([300, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = room2(t) + mama3(MAMA3X, FL2, 1.2, t, { hold: 1, smile: u > 2.5 });
  var mk = ease(u / 0.6); s += op(mk * (1 - ease((u - 1.8) / 0.4)), microbe(lerp(560, 400, mk), 300, 30, t, MICR));
  var P = [[220, 470], [300, 520], [330, 500], [300, 420], [290, 380]];
  if (u > 1.4) for (var i = 0; i < 5; i++) { var p = ((u - 1.4) * 0.5 + i / 5) % 1; var q = along(P, p); s += ab(q[0], q[1], 1.1, i * 40, BLUE); }
  s += op(ease((u - 1.4) / 0.4), circle(220, 470, 40 + 6 * Math.sin(t * 4), "url(#glowO)", false, 0));
  s += tag("ميكروب", 470, 210, (u - 0.3) / 0.4, ORANGE, 24) + tag("أجسام مضادة ليه", 450, 650, (u - 2.0) / 0.4, BLUE, 24);
  return s;
});
// 11: العلبة عليها علامة استفهام والميكروبات بتلف حواليها
shot(11, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + tin(320, 560, 1.3, t, { q: 1 });
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.5; s += microbe(320 + Math.cos(a) * 240, 560 + Math.sin(a) * 300, 24, t + i, i % 2 ? MICR : "#b7745a"); }
  s += tag("ما تعرفش", 320, 950, (u - 0.6) / 0.4, ORANGE, 28) + tag("الميكروب اللي في بيتك", 320, 160, (u - 2.4) / 0.4, INK, 24);
  return s;
});
// 12: الأم بترضع، وموجة ألوان ماشية في اللبن
shot(12, camMove([300, 560, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = paper() + clipD("M40 200 H600 V940 H40 Z", G(-30, -60, 1.35, nurse(t)));
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1, c = [FORE, HIND, COL][i % 3]; s += circle(lerp(220, 290, p), lerp(640, 650, p) + Math.sin(p * 9) * 12, 10, c, false, 1.6); }
  s += tag("بيتغيّر", 470, 300, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 13: كوباية بتتملى: أول الرضعة مايّه، وآخرها دسم
shot(13, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), k = clamp(u / (d - 0.3)), id = "cup" + (++CLIPN), top = lerp(840, 360, k);
  s += '<clipPath id="' + id + '"><path d="M200 300 L440 300 L410 860 L230 860 Z"/></clipPath>';
  s += '<g clip-path="url(#' + id + ')"><rect x="180" y="' + f(top + Math.sin(t * 3) * 4) + '" width="300" height="' + f(Math.max(0, 600 - top)) + '" fill="' + HIND + '"/><rect x="180" y="' + f(Math.max(top, 600)) + '" width="300" height="300" fill="' + FORE + '"/><rect x="180" y="300" width="300" height="600" fill="url(#hatch)" opacity=".3"/></g>';
  s += shape("M200 300 L440 300 L410 860 L230 860 Z", "none", false, 3);
  s += label(420, 760, 530, 700, "مايّه أكتر", BLUE, ease((u - 0.3) / 0.5), 26) + dropS(530, 860, 0.8, "#9fd0e8");
  s += label(436, 400, 530, 330, "دسم أكتر", ORANGE, ease((u - 2.5) / 0.5), 26) + op(ease((u - 2.6) / 0.4), heart(540, 230, 1.4, "#e0424b"));
  s += T("أول الرضعة", 120, 830, 24, INK, 800) + op(ease((u - 2.3) / 0.4), T("آخرها", 120, 480, 24, INK, 800));
  return s;
});
// 14: الطفل بيكبر على 3 مقاسات، واللبن بيتلوّن معاه
shot(14, camMove([320, 640, 1.25], [320, 640, 1.3]), function (u, d, t) {
  var s = paper() + R(-600, 860, 1840, 400, FLOORC, 0) + line(-600, 860, 1240, 860, INK, 3);
  [[110, 0.5, FORE, 0.2], [300, 0.7, HIND, 1.2], [510, 0.92, COL, 2.2]].forEach(function (b, i) { var k = pop((u - b[3]) / 0.4); if (k <= 0) return; s += G(b[0], 860, k, G(-b[0], -860, 1, baby(b[0], 860, b[1], SIT, t, { smile: 1 }) + dropS(b[0] + 10, 860 - 260 * b[1] - 70, 0.7, b[2]))); });
  s += arrow(150, 380, 470, 380, ORANGE, 5, ease((u - 0.4) / 2.0)) + tag("على مقاسه", 320, 280, (u - 2.8) / 0.4, ORANGE, 28);
  return s;
});
// 15: ترجع للمصارين: حبوب سكر ملوّنة ماشية من غير ما تتهضم
shot(15, camMove([320, 500, 1.0], [320, 520, 1.06]), function (u, d, t) {
  return gutSec(t, { hmo: 22 }) + nb("+" + ar(counter(u, 0.4, 2.4, 0, 150)), 320, 110, (u - 0.3) / 0.4, 30) + tag("نوع سكر", 320, 600, (u - 1.0) / 0.4, BLUE, 26) + crossMark(520, 860, 0.5, (u - 2.8) / 0.4);
});
// 16: بكتيريا نافعة بتاكل الحبوب وبتكتر
shot(16, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var n = 2 + Math.floor(ease((u - 0.8) / 2.4) * 7);
  return gutSec(t, { hmo: 22, eat: clamp((u - 0.8) / 3), bact: n }) + tag("مش أكل للطفل", 320, 110, (u - 0.2) / 0.4, ORANGE, 26) + tag("البكتيريا النافعة", 320, 230, (u - 1.6) / 0.4, OLIVE, 26);
});
// 17: معدتين وساعتين: لبن الأم بيخلص في ساعتين، والصناعي لحد أربعة
shot(17, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + card(30, 230, 285, 680) + card(325, 230, 285, 680), k = clamp((u - 0.5) / (d - 1.0));
  s += T("لبن الأم", 172, 290, 30, INK, 900) + T("صناعي", 467, 290, 30, INK, 900);
  s += stomach(160, 560, 0.5, t, { milk: lerp(0.6, 0, clamp(k * 2)) }) + stomach(455, 560, 0.5, t, { milk: lerp(0.6, 0.02, k) });
  s += clockC(172, 780, 56, clamp(k * 2) * 2 / 12, t, OLIVE) + clockC(467, 780, 56, k * 4 / 12, t, ORANGE);
  s += nb("ساعتين", 172, 880, (u - 1.0) / 0.4, 20) + nb("لحد ٤ ساعات", 467, 880, (u - 2.6) / 0.4, 20);
  return s;
});
// 18: الطفل اللي بيرضع طبيعي صحي بيعيّط بدري، والأم بتضحك
shot(18, camMove([320, 700, 1.22], [320, 700, 1.28]), function (u, d, t) {
  var s = room2(t) + crib(320, FL2, 1.1, t) + baby(400, FL2 - 40, 0.9, BACK, t, { cry: u > 0.5 }) + cry(260, FL2 - 140, u > 0.5 ? 1 : 0, t);
  s += clockC(140, 470, 56, (u * 0.4) % 1, t, ORANGE) + tag("بيجوع أسرع", 300, 380, (u - 0.9) / 0.4, ORANGE, 28);
  return s;
});
// 19: العلبة: كلمة "عدو" بتتشطب، وعلامة صح "حل آمن"
shot(19, camMove([320, 580, 1.12], [320, 580, 1.18]), function (u, d, t) {
  var s = paper() + tin(320, 560, 1.2, t) + tag("عدو", 320, 230, (u - 0.1) / 0.4, INK, 30) + crossMark(320, 230, 0.6, (u - 0.9) / 0.4);
  s += check(480, 760, (u - 1.8) / 0.4) + tag("حل آمن", 320, 900, (u - 2.0) / 0.4, OLIVE, 30);
  return s;
});
// 20: غلاية بتغلي، والمعلقة بتتسوّى بالسكينة، وعداد المعالق
shot(20, camMove([320, 600, 1.1], [320, 600, 1.15]), function (u, d, t) {
  var s = paper() + kettle(170, 520, 1.0, t) + tag("متغلية", 170, 220, (u - 0.3) / 0.4, BLUE, 26);
  s += tin(470, 520, 0.7, t, { open: 1 });
  var sk = ease((u - 2.2) / 0.8); s += scoop(420, 800, 1.3, 0, 1) + G(lerp(300, 460, sk), 760, 1, R(-60, -6, 160, 12, "#c9cdd2", 2.2, 3) + R(100, -10, 60, 20, WOOD, 2.2, 6));
  s += nb("معلقة " + ar(Math.min(3, 1 + Math.floor(Math.max(0, u - 2.2) / 1.0))) + " من ٣", 400, 900, (u - 2.0) / 0.4, 22) + tag("لا زيادة ولا ناقص", 320, 1000, (u - 4.2) / 0.4, ORANGE, 24);
  return s;
});
// 21: كارت تاريخ بلون سيبيا: ليبيج و١٨٦٥ ودورق بيفوّر
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + card(40, 180, 560, 700, SEPIA);
  // ليبيج: راجل بشعر طويل على الجناب وسوالف وبدلة غامقة
  var g = shape("M-110 220 C-110 120 -60 90 0 90 C60 90 110 120 110 220 Z", COAT, true, 2.6) + shape("M-20 90 L0 140 L20 90 Z", "#f6f3ea", false, 2) + R(-14, 60, 28, 34, SKINB, 2, 4);
  g += E(0, 0, 54, 66, SKINB, 2.6) + shape("M-56 -10 C-70 -60 -30 -84 0 -80 C30 -84 70 -60 56 -10 C50 -30 44 -50 30 -56 C10 -40 -20 -46 -40 -50 C-48 -40 -50 -26 -56 -10 Z", "#6b5a4a", false, 2.2) + shape("M-56 -10 C-62 20 -56 46 -40 56 L-40 10 Z", "#6b5a4a", false, 2) + shape("M56 -10 C62 20 56 46 40 56 L40 10 Z", "#6b5a4a", false, 2);
  g += circle(-18, -6, 4, INK, false, 0) + circle(18, -6, 4, INK, false, 0) + line(-30, -22, -8, -20, INK, 3) + line(8, -20, 30, -22, INK, 3) + '<path d="M0 0 L-6 22 L4 24" stroke="' + INK + '" stroke-width="2" fill="none"/>' + line(-12, 38, 12, 38, INK, 2.4);
  s += G(220, 460, 1.3, g);
  s += numBox("١٨٦٥", 470, 300, (u - 0.6) / 0.4, 36);
  s += G(470, 560, 1, shape("M-20 -100 L20 -100 L20 -40 L70 60 C76 74 66 84 52 84 L-52 84 C-66 84 -76 74 -70 60 L-20 -40 Z", "#f6f3ea", false, 2.6) + shape("M-50 40 L50 40 L68 66 C72 76 64 82 52 82 L-52 82 C-64 82 -72 76 -68 66 Z", MILK, true, 1.6));
  for (var i = 0; i < 4; i++) { var p = (t * 0.6 + i / 4) % 1; s += op(1 - p, circle(470 + Math.sin(p * 7 + i) * 10, 600 - p * 200, 6 + p * 6, "#fff", false, 1.4)); }
  s += tag("يوستوس فون ليبيج", 320, 800, (u - 3.6) / 0.4, ORANGE, 26) + tag("أول لبن صناعي اتباع", 320, 120, (u - 1.4) / 0.4, INK, 24);
  return s;
});
// 22: حلّة على النار، وبيقع فيها لبن بقر ودقيق قمح ودقيق شعير
shot(22, camMove([320, 600, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = paper() + pot(320, 760, 1.4, t);
  s += sack(110, 330, 1.2, "#e8d9b0", "قمح") + sack(530, 330, 1.2, "#d6b98a", "شعير");
  s += G(320, 240, 1, shape("M-40 -60 L40 -60 L50 60 L-50 60 Z", "#f6f3ea", true, 2.6) + T("لبن", 0, 14, 28, INK, 900), Math.sin(t) * 6 + 20);
  for (var i = 0; i < 9; i++) { var p = (t * 0.7 + i / 9) % 1, src = [[110, 400], [530, 400], [340, 310]][i % 3], k = ease((u - [1.2, 2.6, 0.2][i % 3]) / 0.4); if (k <= 0) continue; s += op(k * (1 - p), circle(lerp(src[0], 320, p), lerp(src[1], 640, p), 8, i % 3 == 2 ? MILK : i % 3 ? "#d6b98a" : "#efe3c2", false, 1.4)); }
  return s;
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
