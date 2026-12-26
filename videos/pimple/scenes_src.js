// الحباية: مشهد لكل سطر (0–22). العالم 640×1045 ونص الكاميرا (320, 522)
function face(x, y, s, t, o, p) { o = o || {}; o.ex = (p === 0 ? "" : pim(CX, CY_, 1, t, p || {})) + (o.ex || ""); return gF(x, y, s, t, o); }
function FP(x, y, s) { return [x + CX * s, y + CY_ * s]; }
// 0: إياكي
shot(0, camPush(320, 540, 1, 1.12), function (u, d, t) {
  var a = cue(0, "إياكي") - 0.1, X = 300, Y = 500, S = 1.42, p = FP(X, Y, S), k = ease(u / a), b = ease((u - a) / 0.35), s = bathBg(t) + face(X, Y, S, t, { mouth: u > a ? "o" : "flat", gx: 0.5, gy: 0.7, brow: 0.6 }, { s: 1.2 });
  var gap = lerp(lerp(190, 34, k), 90, b), w = 3 * Math.sin(t * 9) * (1 - b);
  s += pointH(p[0] - gap + w, p[1] + 26 + gap * 0.5, 1.25, 38, 1) + pointH(p[0] + gap - w, p[1] + 26 + gap * 0.5, 1.25, -38, -1);
  return s + ring(p[0], p[1], 60, t, ease(u / 0.6)) + crossMark(p[0], p[1], 1.7, b);
});
// 1: قدام المراية
shot(1, camMove([320, 522, 1], [330, 560, 1.12]), function (u, d, t) {
  var k = ease(u / d * 1.1), S = 0.98, X = 310, Y = 510, p = FP(X, Y, S), g = lerp(170, 28, k), w = 3 * Math.sin(t * 8);
  return bathBg(t) + mirror(t, face(X, Y, S, t, { mouth: "flat", gx: 0.4, gy: 0.6 }) + pointH(p[0] - g + w, p[1] + 16 + g * 0.8, 0.8, 34, 1) + pointH(p[0] + g - w, p[1] + 16 + g * 0.8, 0.8, -34, -1)) + tag("لوحدهم!", 320, 960, nk(u, 1, "لوحدهم"), ORANGE, 40);
});
// 2: ندخل تحت الجلد
shot(2, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var a = cue(2, "تحت") - 0.15, k = ease((u - a) / 0.7), z = lerp(1.4, 2.6, ease(u / a)), X = 320 - CX * z, Y = 540 - CY_ * z, s = paper() + face(X, Y, z, t, { gx: 0.6, gy: 0.6 });
  if (k > 0) { var r = 760 * k + 30; s += '<clipPath id="zc"><circle cx="320" cy="540" r="' + f(r) + '"/></clipPath><g clip-path="url(#zc)">' + sec(t, { seb: 0.8, flk: 0.5, sw: 0.5, h: 40, plug: 1, red: 0.5 }) + '</g><circle cx="320" cy="540" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="8"/>'; }
  return s + qMark(130, 250, (u - a - 0.5) / 0.3, t, 1.0) + tag("تحت الجلد", 400, 930, (u - a - 0.3) / 0.3, BLUE, 40);
});
// 3: مسام سليم
shot(3, camMove([320, 500, 1], [330, 540, 1.1]), function (u, d, t) {
  var s = sec(t, { seb: 0.12 }); s += op(ease((u - cue(3, "والدهون")) / 0.4), flow([[334, 600], [330, 520], [330, 440], [342, 380], [380, 340]], t, 5, SEB, 0.35, 8, 1, "#9a7420"));
  return s + lab(306, 402, 185, 290, "فتحة صغيرة", BLUE, nk(u, 3, "فتحة"), 34) + lab(362, 250, 500, 215, "الشعرة", INK, nk(u, 3, "الشعرة"), 34) + lab(476, 660, 440, 800, "الغدة الدهنية", "#9a7420", nk(u, 3, "والدهون"), 32);
});
// 4: السدة ثم جوه النفق
shot(4, function (u, d) { var a = cue(4, "والبكتيريا") - 0.15; return u < a ? [320, lerp(500, 540, u / a), lerp(1.05, 1.5, ease(u / a))] : [320, 540, lerp(1, 1.12, (u - a) / (d - a))]; }, function (u, d, t) {
  var a = cue(4, "والبكتيريا") - 0.15; if (u < a) return sec(t, { seb: ease(u / 1.4) * 0.95, flk: ease((u - 0.9) / 0.8), plug: ease((u - 0.3) / 0.4), sw: 0.45 * ease(u / 1.8), h: 18 * ease(u / 1.8) }) + lab(338, 398, 440, 300, "سدة", ORANGE, nk(u, 4, "بتتسد"), 30) + lab(300, 600, 225, 730, "جلد ميت", INK, nk(u, 4, "وجلد"), 26);
  return tunnel(t, 4 + 38 * clamp((u - a) / 1.5), 1) + tag("بكتيريا بتتكاتر", 320, 940, (u - a - 0.15) / 0.3, "#567a2c", 40);
});
// 5: جنود المناعة
shot(5, camMove([320, 580, 1.2], [320, 500, 1.02]), function (u, d, t) {
  var k = ease((u - cue(5, "والمكان") + 0.1) / 1.0); return sec(t, { seb: 0.9, flk: 0.5, plug: 1, bact: 16, sw: 0.45 + 0.3 * k, h: 18 + 50 * k, red: 0.15 + 0.85 * k, cells: clamp(u / 1.5) }) + tag("خلايا المناعة", 320, 960, nk(u, 5, "جنود"), BLUE, 38) + tag("احمرار وورم", 320, 235, nk(u, 5, "يحمر"), REDP, 38);
});
// 6: الراس البيضا
shot(6, camMove([320, 480, 1.05], [320, 470, 1.3]), function (u, d, t) {
  var k = ease(u / 1.3), s = sec(t, { seb: 0.3, pus: 0.25 + 0.75 * k, bact: 10, sw: 0.75 + 0.25 * k, h: 68 + 34 * k, red: 0.95, cells: 1, dome: ease((u - 0.3) / 0.6), nohair: 1 });
  return s + lab(300, 316, 215, 235, "الراس البيضا", INK, nk(u, 6, "البيضا"), 28) + lab(330, 520, 470, 640, "صديد", "#a5781a", nk(u, 6, "صديد"), 36);
});
// 7–9: العصر على نفس القطاع
function press(t, q, o) { var j = 3 * Math.sin(t * 20) * q, d = lerp(230, 104, q); o.h = 102 + 22 * q; return sec(t, o) + bigF(320 - d + j, lerp(300, 392, q), 0.95, -26) + bigF(320 + d - j, lerp(300, 392, q), 0.95, 26); }
var PO = function (x) { var o = { seb: 0.3, pus: 1, bact: 12, sw: 1, red: 1, cells: 1, dome: 1, nohair: 1 }; for (var k in x) o[k] = x[k]; return o; };
shot(7, camMove([320, 500, 1], [320, 490, 1.12]), function (u, d, t) {
  var b = nk(u, 7, "بيطلع"), q = ease(u / 0.7), s = press(t, q, PO({})); for (var i = 0; i < 3; i++) { var p = wrap(t * 0.9 + i / 3, 0, 1); s += op(clamp(b) * Math.sin(p * 3.14), arrow(320, 250 - p * 70, 320, 205 - p * 70, BLUE, 12, 1)); }
  return s + tag("كله لبرة؟", 320, 900, nk(u, 7, "لبرة"), BLUE, 42);
});
shot(8, camMove([320, 500, 1.1], [320, 590, 1.32]), function (u, d, t) {
  var a = cue(8, "يفرقع") - 0.05, b = clamp((u - a) / 0.35), s = press(t, 1, PO({ burst: b })), z = u - a;
  if (z > 0 && z < 0.8) s += op(1 - z / 0.8, ring(240, 640, 70 + z * 90, t, 1) + ring(400, 640, 70 + z * 90, t, 1));
  return s + tag("الجدار انفجر!", 320, 850, (u - a - 0.15) / 0.3, REDP, 34);
});
shot(9, camMove([320, 590, 1.25], [320, 640, 1.05]), function (u, d, t) {
  var k = ease(u / 1.8), g = ease((u - cue(9, "والالتهاب") + 0.1) / 0.9), s = press(t, 1, PO({ burst: 1, leak: k, brk: g, red: 1.0 }));
  [130, 510].forEach(function (x, i) { var p = wrap(t * 0.7 + i * 0.4, 0, 1); s += op(g, arrow(x, 760 + p * 24, x, 880 + p * 24, REDP, 13, 1)); });
  return s + tag("أعمق", 320, 1010, nk(u, 9, "أعمق"), REDP, 44);
});
// 10: من غير عصر / بعد العصر
shot(10, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var b = cue(10, "تبقى") - 0.15, k = clamp((u - 0.4) / 1.6), g = ease((u - b) / 0.9), n = 1 + Math.floor(k * 4.99);
  var s = paper() + fcard(270, 340, 400, 340, cheek(t, {}, pim(0, 0, 2.6 * (1 - 0.85 * k), t, { r: 1 - 0.8 * k, w: 1 - k })), SKINB, (u + 0.3) / 0.3) + cal(548, 330, 1.05, ar(Math.min(5, n)), (u - 0.1) / 0.3) + tag("لو سبتيها", 270, 545, (u - 0.1) / 0.3, OLIVE, 34);
  return s + fcard(270, 800, 400, 340, cheek(t, {}, '<circle r="' + f(150 * g) + '" fill="' + REDP + '" opacity=".25"/><circle r="' + f(105 * g * (1 + 0.03 * Math.sin(t * 8))) + '" fill="' + REDP + '" opacity=".4"/>' + circle(0, 0, 40 + 40 * g, "#d75a48", true, 3) + P_("M-40 -34 q22 -26 50 -22", "#f3a694", 6)), SKINB, (u - b) / 0.3) + tag("لو عصرتيها", 270, 1005, (u - b - 0.1) / 0.3, REDP, 34) + (u > b + 0.3 ? P_("M500 720 l44 -26 M506 790 h54 M500 860 l44 26", REDP, 10, ' opacity="' + f(0.6 + 0.4 * Math.sin(t * 9)) + '"') : "");
});
// 11: الضفر بيجرح
shot(11, camMove([320, 470, 1.05], [320, 480, 1.25]), function (u, d, t) {
  var a = cue(11, "بتجرح"), b = cue(11, "وتدخل") - 0.1, q = ease((u - a + 0.2) / 0.5), s = sec(t, { seb: 0.4, red: 0.5 + 0.3 * q, sw: 0.3, h: 10 }), x0 = lerp(lerp(560, 468, q), 545, ease((u - b) / 0.5)), y0 = lerp(lerp(330, 416, q), 385, ease((u - b) / 0.5)), i;
  s += op(q, shape("M426 " + f(SF(440, { h: 10 }) - 3) + " L452 " + f(400 + 74 * q) + " L500 " + f(SF(500, { h: 10 }) - 3) + " Z", "#b8302a", false, 3.4) + dropS(500 + 14, 424 + ((t * 30) % 20), 0.4, "#c9352c"));
  s += bigF(x0 - 4 + 5 * Math.sin(t * 7) * q, y0, 1.05, 20);
  for (i = 0; i < 9; i++) { var hx = x0 - 34 + hash(i) * 62, hy = y0 - 6 - hash(i + 4) * 40, k = u > b ? wrap((u - b) * 0.8 + hash(i + 8), 0, 1) : 0, tx = 455 + (hash(i + 2) - 0.5) * 150, ty = 480 + hash(i + 6) * 150; s += rod(lerp(hx, tx, ease(k)), lerp(hy, ty, ease(k)), 1.15, i * 47 + t * 40); }
  return s + tag("جرح", 250, 300, nk(u, 11, "بتجرح"), REDP, 36) + lab(455, 590, 400, 790, "بكتيريا جديدة", "#567a2c", nk(u, 11, "بكتيريا"), 32);
});
// 12: بقعة، حفرة، كولاجين
shot(12, camPush(320, 540, 1, 1.04), function (u, d, t) {
  var a = cue(12, "بقعة") - 0.1, b = cue(12, "حفرة") - 0.2, c = cue(12, "الكولاجين") - 0.2, k = ease((u - c - 0.4) / 0.8), s = paper(), blob = "M-60 -20 C-50 -66 30 -70 58 -34 C80 0 60 52 14 56 C-36 62 -72 26 -60 -20 Z";
  s += fcard(468, 330, 262, 330, cheek(t, {}, '<path d="' + blob + '" fill="#8a5130" opacity="' + f(0.6 * ease((u - a) / 0.5)) + '"/><path d="' + blob + '" transform="scale(.66)" fill="#6d3c22" opacity="' + f(0.55 * ease((u - a) / 0.5)) + '"/>'), SKINB, (u - a + 0.3) / 0.3) + tag("بقعة شهور", 468, 530, (u - a) / 0.3, "#8a5130", 32);
  s += fcard(176, 330, 262, 330, cheek(t, {}, E(0, 0, 58, 44, "#b9745a", 3) + E(4, 8, 44, 28, "#8f4f3b", 0) + E(8, 13, 24, 14, "#6b3527", 0) + P_("M-50 26 C-20 50 30 50 54 20", "#fbe0cc", 6)), SKINB, (u - b) / 0.3) + tag("حفرة علطول", 176, 530, (u - b - 0.1) / 0.3, REDP, 32);
  s += fcard(320, 800, 550, 380, G(-320 * 0.92, -470 * 0.92, 0.92, sec(t, { nohair: 1, open: 8, brk: k, dent: 95 * k, red: 0.25, seb: 0.2 })), "#f4cbb0", (u + 0.3) / 0.3) + (k > 0.3 ? arrow(320, 640, 320, 715, REDP, 13, ease((k - 0.3) / 0.4)) : "") + tag("الكولاجين اتكسر", 320, 1000, nk(u, 12, "الكولاجين"), BLUE, 34);
  return s;
});
// 13–14: مثلث الخطر
shot(13, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var a = t * 1.5, X = 320, Y = 570, S = 1.42, s = paper() + gF(X, Y, S, t, { gx: 0.7 * Math.cos(a), gy: 0.5 * Math.sin(a), mouth: "flat", brow: 0.5 }), k = ease(u / 0.4), lx = lerp(X + 110 * Math.cos(a), X, ease((u - 1.6) / 0.7)), ly = lerp(Y + 60 + 130 * Math.sin(a), Y + 90, ease((u - 1.6) / 0.7));
  s += '<path fill-rule="evenodd" d="M-600 -600 H1240 V1700 H-600 Z M' + f(lx - 135) + ' ' + f(ly) + ' a135 135 0 1 0 270 0 a135 135 0 1 0 -270 0 Z" fill="#2a2430" opacity="' + f(0.55 * k) + '"/>' + '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="135" fill="none" stroke="' + ORANGE + '" stroke-width="9"/>';
  return s + qMark(530, 220, nk(u, 13, "لازم"), t, 0.9);
});
var TRI = [[0, -58], [62, 172], [-62, 172]];
function tri(X, Y, S, k, t) { var P = TRI.map(function (p) { return [X + p[0] * S, Y + p[1] * S]; }), C = P.concat([P[0]]), d = "M" + f(P[0][0]) + " " + f(P[0][1]), n = clamp(k) * 3; for (var i = 0; i < 3; i++) { var q = clamp(n - i); if (q > 0) d += " L" + f(lerp(C[i][0], C[i + 1][0], q)) + " " + f(lerp(C[i][1], C[i + 1][1], q)); } return (k >= 1 ? '<path d="' + d + ' Z" fill="' + REDP + '" opacity="' + f(0.3 + 0.12 * Math.sin(t * 6)) + '"/>' : "") + P_(d, INK, 17) + P_(d, REDP, 10) + P.map(function (p, i) { return n > i - 0.02 && k > 0 ? circle(p[0], p[1], 12, "#fff", false, 4) : ""; }).join(""); }
shot(14, camMove([320, 560, 1.02], [320, 590, 1.18]), function (u, d, t) {
  var X = 320, Y = 570, S = 1.42; return paper() + gF(X, Y, S, t, { mouth: "flat", gx: 0.15 * Math.sin(t) }) + tri(X, Y, S, (u - 0.25) / 2.3, t) + tag("مثلث الخطر", 320, 990, nk(u, 14, "الخطر"), REDP, 44);
});
// 15–16: الأوردة لورا العين (قطاع جانبي)
var VN = [[238, 96], [226, 52], [204, 16], [186, -14], [160, -4], [118, 22]], VN2 = [[214, 140], [196, 104], [190, 60], [204, 16]];
function hs(t, X, Y, S, k, o) { var a = HAIRC, m = crv(VN, 30, k), g = circle(-214, -196, 62, GH, true, 3) + P_("M-250 -210 C-230 -240 -190 -240 -174 -204", GHL, 4) + headPro(0, 0, 1, t, {}).replace("#5b7fa3", "#7a4e2c") + P_("M222 -8 l12 -8 M216 -12 l10 -10", INK, 3.4) + shape("M224 140 C236 138 240 146 230 150 C238 156 230 164 220 160 Z", LIPS, false, 2);
  g += P_(smooth(crv(VN2, 16, clamp(k * 2))), INK, 11) + P_(smooth(crv(VN2, 16, clamp(k * 2))), "#5f74b8", 7); if (k > 0) g += P_(smooth(m), INK, 15) + P_(smooth(m), "#5f74b8", 10); if (k >= 1) g += E(112, 24, 30, 19, "#5f74b8", 3) + flow(crv(VN, 30), t, 8, "#c4d0f2", 0.35, 4, 1, "#2c3c70"); g += pim(240, 104, 0.6, t, {});
  return G(X, Y, S, g + (o || "")); }
shot(15, camMove([300, 540, 1], [400, 560, 1.35]), function (u, d, t) {
  var X = 290, Y = 560, S = 1.2, k = clamp((u - 0.2) / 1.7); return paper() + hs(t, X, Y, S, k, op(ease((u - cue(15, "المخ")) / 0.4) * (0.6 + 0.4 * Math.sin(t * 7)), P_("M78 58 C40 74 0 68 -30 78 M130 20 C106 22 92 38 80 58", REDP, 9))) + lab(X + 228 * S, Y + 52 * S, 520, 850, "الأوردة", BLUE, nk(u, 15, "الأوردة"), 30) + lab(X + 112 * S, Y + 24 * S, 300, 780, "ورا العين", "#3f5494", nk(u, 15, "ورا"), 28) + lab(X + 60 * S, Y - 130 * S, 400, 265, "المخ", REDP, nk(u, 15, "المخ"), 34);
});
shot(16, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var b = cue(16, "بس") - 0.1, k = ease((u - b) / 0.35), s = paper() + '<rect x="-600" y="-600" width="1840" height="2300" fill="#dfe8cf" opacity=".7"/>', i, j, r = 13, c = 9;
  for (i = 0; i < r; i++) for (j = 0; j < c; j++) { var hot = i === 6 && j === 4, on = ease((u - (i + j) * 0.04) / 0.25), x = 64 + j * 64, y = 180 + i * 64; if (!hot) s += op(on * (1 - 0.75 * k), G(x, y, 0.9 + 0.03 * Math.sin(t * 3 + i + j), circle(0, 0, 21, SKINB, false, 2.4) + shape("M-22 0 C-26 -34 26 -34 22 0 C10 -14 -10 -14 -22 0 Z", GH, false, 2) + circle(0, -27, 8, GH, false, 1.6) + P_("M-6 9 q6 5 12 0", LIPS, 2.6) + circle(-7, 1, 2.2, INK, false, 0) + circle(7, 1, 2.2, INK, false, 0))); }
  s += circle(320, 564, 32, REDP, false, 4) + T("!", 320, 580, 46, "#fff", 900) + tag("نادر جدًا", 320, 1000, op_h(nk(u, 16, "نادر"), k), OLIVE, 44);
  if (k > 0) s += pbub(320, 540, (u - b) / 0.35, circle(0, 0, 268, "#f8f2e4", false, 5) + '<clipPath id="rc"><circle r="262"/></clipPath><g clip-path="url(#rc)">' + hs(t, -50, 10, 0.92, 1, '<circle cx="112" cy="24" r="' + f(60 + 12 * Math.sin(t * 8)) + '" fill="' + REDP + '" opacity=".45"/>' + rod(112 + 6 * Math.sin(t * 5), 20, 1, 30) + rod(128, 32, 0.8, 100)) + '</g>') + pbub(130, 260, nk(u, 16, "خطر"), warnSign(0, 0, 1.7, t)) + tag("خطر بجد", 320, 900, nk(u, 16, "خطر"), REDP, 46);
  return s;
});
function op_h(k, h) { return h > 0.5 ? 0 : k; }
// 17: غسول، وابعدي إيدك
shot(17, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var a = cue(17, "اغسلي") - 0.2, b = cue(17, "وابعدي") - 0.15, X = 320, Y = 520, S = 1.25, p = FP(X, Y, S), i, s = bathBg(t);
  if (u < a) return s + face(X, Y, S, t, { mouth: "flat", brow: 0.7, gy: -0.6 }) + qMark(530, 220, u / 0.3, t, 1.1);
  if (u < b) { s += face(X, Y, S, t, { lid: 1, mouth: "smile" }); for (i = 0; i < 46; i++) { var sd = i % 2 ? 1 : -1, bx = X + sd * (74 + hash(i) * 110) + 8 * Math.sin(t * 6 + i), by = Y + 40 + hash(i + 20) * 230 + 8 * Math.cos(t * 6 + i); s += circle(bx, by, 14 + hash(i + 3) * 20, "#ffffff", false, 2) + circle(bx - 6, by - 6, 4, "#cfe6f2", false, 0); }
    s += pointH(X - 150 + 12 * Math.sin(t * 7), Y + 180 + 12 * Math.cos(t * 7), 1.15, 22, 1) + pointH(X + 150 + 12 * Math.sin(t * 7), Y + 180 + 12 * Math.cos(t * 7), 1.15, -22, -1); for (i = 0; i < 10; i++) s += dropS(60 + hash(i) * 520, 200 + wrap(t * 240 + hash(i + 5) * 700, 0, 700), 0.4, "#a9d6ea"); return s + G(560, 900, 1, R(-44, -90, 88, 150, "#8fc4b8", 3, 12) + R(-14, -124, 28, 34, "#f8f2e4", 3, 4) + P_("M0 -124 V-140 H-34", INK, 8)) + T("غسول", 560, 888, 25, "#fff", 900); }
  var k = ease((u - b) / 0.5); return s + face(X, Y, S, t, { mouth: "smile", gx: 0.3 }, { r: 0.8 }) + pointH(lerp(p[0] + 30, p[0] + 104, k), lerp(p[1] + 30, p[1] + 110, k), 1.2, -24, -1) + crossMark(p[0] + 116, p[1] + 250, 1.5, ease((u - b - 0.3) / 0.3));
});
// 18: تلج
shot(18, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var a = cue(18, "حطي") - 0.1, m = cue(18, "خمس") - 0.2, k = ease((u - a) / 0.6), X = 290, Y = 520, S = 1.3, p = FP(X, Y, S), q = clamp((u - m) / 1.2), s = bathBg(t) + face(X, Y, S, t, { mouth: u < a ? "sad" : "smile", brow: u < a ? 1 : 0, lid: 0.35 * k, gx: 0.4, gy: 0.4 }, { r: 1 - 0.4 * q });
  if (u < a) return s + P_("M" + f(p[0] + 50) + " " + f(p[1] - 40) + " l30 -20 M" + f(p[0] + 58) + " " + f(p[1]) + " h36 M" + f(p[0] + 50) + " " + f(p[1] + 40) + " l30 20", REDP, 8);
  var x = lerp(700, p[0] + 34, k), y = lerp(900, p[1] + 26, k) + 3 * Math.sin(t * 3); s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="120" fill="#9fdcf2" opacity="' + f(0.22 * k) + '"/>' + iceB(x, y, 0.95, t) + pointH(x + 30, y + 14, 1.15, -28, -1);
  s += snow(90, 270, 30, t * 20) + snow(150, 880, 24, -t * 24) + snow(560, 330, 22, t * 30) + tag("تلج في قماشة", 230, 965, nk(u, 18, "تلج"), BLUE, 34);
  return s + pbub(520, 240, (u - m) / 0.3, circle(0, 0, 84, "#f8f2e4", false, 4) + '<path d="M0 0 L0 -70 A70 70 0 0 1 ' + f(70 * Math.sin(1.05 * q * 1 + 0.001)) + ' ' + f(-70 * Math.cos(1.05 * q + 0.001)) + ' Z" fill="' + BLUE + '" opacity=".6"/>' + line(0, 0, 70 * Math.sin(1.05 * q) * 0.9, -70 * Math.cos(1.05 * q) * 0.9, INK, 6) + circle(0, 0, 7, INK, false, 0)) + tag("٥–١٠ دقايق", 500, 366, (u - m - 0.15) / 0.3, BLUE, 28);
});
// 19: كريم أو لزقة
shot(19, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var b = cue(19, "أو") - 0.15, z = 2.1, X = 300 - CX * z, Y = 540 - CY_ * z;
  if (u < b) { var k = ease(u / 0.6), q = ease((u - 0.6) / 0.5), s = paper() + face(X, Y, z, t, { gx: 0.6, gy: 0.6 }, { r: 0.8 }) + op(q, shape("M276 548 C270 524 292 512 304 516 C318 506 334 522 328 540 C332 558 312 566 300 560 C288 566 276 560 276 548 Z", "#fff", false, 3));
    s += G(lerp(720, 372, k), lerp(760, 604, k), 1.25, R(-12, -52, 24, 26, "#f8f2e4", 3, 4) + shape("M-30 -30 H30 L46 170 H-46 Z", "#dfeaf0", true, 3.2) + R(-39, 30, 78, 70, BLUE, 2.6, 6) + R(-50, 166, 100, 18, "#dfeaf0", 3, 3) + T("BP", 0, 78, 36, "#fff", 900), -44); return s + tag("بنزويل بيروكسايد", 320, 930, nk(u, 19, "بنزويل"), BLUE, 38); }
  var v = u - b, k2 = ease(v / 0.5), h = cue(19, "تحميها") - b - 0.1, bo = v > h ? Math.abs(Math.sin((v - h) * 5)) : 1, s2 = paper() + face(X, Y, z, t, { gx: 0.6, gy: 0.6 }, { r: 0.7 }), pr = lerp(1.5, 1, k2);
  s2 += op(k2, G(300, lerp(420, 540, k2), pr, '<circle r="74" fill="#fbe9c8" fill-opacity=".72" stroke="' + INK + '" stroke-width="3.4"/><circle r="58" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><circle r="22" fill="#fffdf2" opacity=".85"/>' + P_("M-46 -34 C-34 -52 -14 -60 4 -60", "#fff", 7)));
  if (v > h - 0.3) s2 += pointH(388 + 110 * bo, 590 + 90 * bo, 1.4, -42, -1) + (bo < 0.25 ? P_("M392 520 l34 -20 M396 560 h40 M372 490 l16 -34", ORANGE, 8) : "");
  return s2 + tag("لزقة حبوب", 320, 930, nk(u, 19, "لزقة"), OLIVE, 42);
});
// 20: دكتور الجلدية والحقنة
shot(20, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = cue(20, "دكتور") - 0.15, i = cue(20, "بحقنة"), m = cue(20, "يومين") - 0.3, k = ease((u - i) / 0.7), q = ease((u - m) / 0.7), s = paper(), r = lerp(74, 26, q);
  s += fcard(320, 800, 560, 370, cheek(t, {}, '<circle r="' + f(r * 1.7) + '" fill="' + REDP + '" opacity=".28"/>' + circle(0, 0, r, "#d75a48", true, 3.2) + P_("M" + f(-r * 0.5) + " " + f(-r * 0.4) + " q" + f(r * 0.3) + " " + f(-r * 0.4) + " " + f(r * 0.7) + " " + f(-r * 0.35), "#f3a694", 5)) + (u > i - 0.4 ? op(1 - ease((u - m) / 0.4), syr(lerp(180, 34, ease((u - i + 0.4) / 0.4)), lerp(-200, -24, ease((u - i + 0.4) / 0.4)), 0.72, 48, k)) : ""), SKINB, (u + 0.3) / 0.3);
  if (u > a) s += fcard(230, 370, 380, 400, R(-300, -300, 600, 600, "#cfe0dc", 0) + docF(0, 10, 0.72, t, { mouth: "smile", gx: 0.4 * Math.sin(t), gy: 0.3 }), "#cfe0dc", (u - a) / 0.3) + tag("دكتور الجلدية", 230, 592, (u - a - 0.1) / 0.3, OLIVE, 30);
  else s += tag("كبيرة وغويطة", 320, 500, (u - 0.1) / 0.3, REDP, 44) + arrow(320, 540, 320, 610, REDP, 12, ease((u - 0.4) / 0.3));
  return s + cal(530, 330, 1.25, "٢-٣", (u - m) / 0.3, "أيام");
});
// 21: علامات الطوارئ
shot(21, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var h = cue(21, "ومعاه") - 0.1, e = cue(21, "عينك") - 0.15, c = cue(21, "روحي") - 0.1, X = 280, Y = 520, S = 1.2;
  if (u > c) { var x = lerp(760, 330, ease((u - c) / 0.7)); return floorBg(t, "#d8d2c4") + R(60, 270, 520, 640, "#eef2ee", 4, 6) + R(100, 330, 440, 90, REDP, 3.4, 8) + T("الطوارئ", 320, 396, 60, "#fff", 900) + G(320, 540, 1, P_("M0 -60 V60 M-60 0 H60", REDP, 36)) + R(230, 680, 180, 230, "#bfe3f2", 3.4, 4) + line(320, 680, 320, 910, INK, 3) + '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + ambul(x, 930, 1.25, t) + '</g>'; }
  var g = ease(u / 1.2), en = ease((u - e) / 0.35), s = paper() + '<rect x="-600" y="-600" width="1840" height="2300" fill="#f3c9b8" opacity=".45"/>' + face(X, Y, S, t, { mouth: "sad", brow: 1, lid: 0.4, hot: ease((u - h) / 0.5), swell: en }, { s: 1.1 + 0.9 * g, w: 0.8 });
  s += tag("الورم بيزيد", 230, 235 - 25, op_h(nk(u, 21, "الورم"), en), REDP, 32) + tag("العين ورمت", 230, 210, (u - e) / 0.3, REDP, 36);
  return s + pbub(555, 470, (u - h) / 0.3, therm(0, 0, 1.15, clamp((u - h) / 0.8))) + tag("سخونية", 535, 590, (u - h - 0.1) / 0.3, REDP, 28);
});
// 22: سكريابين
shot(22, camMove([320, 540, 1], [320, 500, 1.12]), function (u, d, t) {
  var p = cue(22, "مات") - 0.1, b = cue(22, "بحباية") - 0.15, k = ease((u - b) / 0.3), s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#e2cfa8"/><rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".25"/>', i;
  s += R(90, 170, 460, 640, "#8c6a4a", 4, 10) + R(114, 194, 412, 592, "#cdb98f", 3, 4) + clipD("M116 196 H524 V784 H116 Z", scri(320, 470, 0.98, t, { ex: k > 0 ? pim(36, 122, 0.75, t, {}) : "" }) + op(ease((u - p) / 0.5) * 0.12, '<rect x="100" y="180" width="440" height="620" fill="#2a2430"/>'));
  s += R(-60, 850, 760, 300, "#2a2320", 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (j) { var dn = Math.sin(t * 5 + j * 2.1) > 0.75 && u < p ? 7 : 0; return R(-30 + j * 60, 880 + dn, 58, 220, "#fbf8f0", 2.6, 5); }).join("") + [0, 1, 3, 4, 5, 7, 8, 10].map(function (j) { return R(12 + j * 60, 880, 34, 120, "#1f1a17", 2.4, 4); }).join("");
  for (i = 0; i < 5; i++) { var q = wrap(t * 0.3 + i / 5, 0, 1), nx = (i % 2 ? 580 : 48) + 14 * Math.sin(t * 2 + i); s += op(Math.sin(q * 3.14) * (u < p ? 1 : 0.3), G(nx, 840 - q * 560, 1.1, E(0, 0, 13, 10, INK, 0) + P_("M12 0 V-48 q18 8 18 26", INK, 5))); }
  s += tag("١٩١٥", 320, 180, nk(u, 22, "ألف", 0.4), INK, 48) + tag("سكريابين", 320, 815, nk(u, 22, "سكريابين"), BLUE, 42);
  return s + (k > 0 ? ring(320 + 36 * 0.98, 470 + 122 * 0.98, 44, t, k) : "");
});
