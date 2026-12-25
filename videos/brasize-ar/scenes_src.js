// مقاس الحمالة: مشهد لكل سطر. العالم 640×1045، نص الكاميرا (320, 522)
var MXX = 300, MYY = 560, MSS = 1.5;   // المانيكان الرئيسي
// 0: مكنة المقاسات
shot(0, camMove([320, 522, 1.0], [320, 518, 1.02]), function (u, d, t) {
  var w = cue(0, "غلط"), m = cue(0, "الطريقة"), r = cue(0, "الصح"), ok = u > r - 0.1, bad = u > w - 0.1 && u < m - 0.1, np, lpz;
  np = u < m ? 3 + 10 * (1 - Math.pow(1 - clamp(u / (w - 0.1)), 3)) * 1 : 13 + 8 * ease((u - m) / (r - 0.1 - m)); lpz = u < m ? 8 * (1 - Math.pow(1 - clamp(u / (w - 0.1)), 3)) : 8 + 10 * ease((u - m) / (r - 0.1 - m));
  var lev = u < 0.6 ? Math.sin(clamp(u / 0.6) * 3.14) : Math.sin(clamp((u - m + 0.2) / 0.6) * 3.14), g = wall("#ead7dc");
  g += machine(420, 474, 0.86, t, np, lpz, ok ? 1 : bad ? -1 : 0, lev) + R(250, 672, 340, 210, "#a8794a", 4, 6) + '<rect x="250" y="672" width="340" height="210" fill="url(#hatchD)"/>';
  g += w3(142, 960, 1.12, t, { mood: ok ? "smile" : "sad", look: 4, tilt: ok ? 0 : 5, l: ok ? [[-98, -424], [-84, -524]] : [[-96, -350], [-60, -300]], r: ok ? [[98, -424], [84, -524]] : [[92, -350], [34, -446]] });
  if (bad) g += crossMark(420, 440, 2.2, (u - w) / 0.3);
  return g + (bad ? tag("مقاس غلط!", 430, 160, (u - w) / 0.3, ORANGE, 44) : "") + (ok ? tag("المقاس الصح", 430, 160, (u - r) / 0.3, OLIVE, 44) + sparkle(430, 420, t, ease((u - r) / 0.3), 7, 220) : "") + (!bad && !ok ? qMark(420, 150, u / 0.4, t, 0.9) : "");
});
// 1: 24 من 30
shot(1, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var a = cue(1, "تمانين"), g = paper(), n = 0;
  for (var i = 0; i < 30; i++) { var x = 90 + (i % 6) * 92, y = 330 + Math.floor(i / 6) * 118, on = i < 24 && u > a + i * 0.055; if (on) n++; g += pbub(x, y + Math.sin(t * 2.4 + i) * 3, (u - 0.7 - i * 0.02) / 0.3, icon(0, 0, 0.94, on ? ORANGE : i >= 24 && u > a + 1.4 ? "#9db36a" : "#b9c4c2")) + (on ? crossMark(x + 26, y - 34, 0.36, (u - a - i * 0.055) / 0.2) : ""); }
  g += pbub(320, 150, u / 0.35, card(-250, -86, 500, 172, CRM) + (u < a ? T("30 بنت", 0, 28, 84, INK, 900) : LT(Math.round(n / 30 * 100) + "%", 0, 42, 124, ORANGE)));
  return g + tag("لابسين مقاس غلط", 320, 950, nk(u, 1, "لابسين"), ORANGE, 42);
});
// 2: في دقيقة وفي البيت
shot(2, camPush(320, 540, 1.0, 1.07), function (u, d, t) {
  var g = paper() + '<rect x="-600" y="880" width="1840" height="700" fill="#b9c79a"/><rect x="-600" y="880" width="1840" height="700" fill="url(#hatch)"/>' + line(-600, 880, 1240, 880, INK, 4);
  g += shape("M10 420 L320 130 L630 420 Z", "#c96f5a", true, 5) + R(56, 420, 528, 462, "#f3e6cc", 5) + R(56, 850, 528, 34, "#cdb48c", 4) + R(110, 180, 50, 110, "#a8794a", 4);
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.4 + i / 3, 0, 1); g += op(0.8 * (1 - p), circle(135 + p * 30, 170 - p * 90, 12 + p * 16, "#fff", false, 2)); }
  g += w3(210, 872, 0.78, t, { mood: "calm", look: 4, r: [[98, -370], [34, -450]], tilt: 5 });
  var k = nk(u, 2, "دقيقة"), sw = u * 2.2;
  g += G(440, 620, 1 + 0.06 * Math.max(0, Math.sin(t * 8)) * clamp(k), R(-14, -150, 28, 34, "#b9bcc0", 3.4, 4) + circle(0, 0, 122, GOLD, true, 5) + circle(0, 0, 98, "#fffaf0", false, 3.4) + '<path d="M0 0 L0 -92 A92 92 0 ' + (sw % 6.28 > 3.14 ? 1 : 0) + ' 1 ' + f(Math.sin(sw) * 92) + ' ' + f(-Math.cos(sw) * 92) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' + line(0, 0, Math.sin(sw) * 84, -Math.cos(sw) * 84, ORANGE, 7) + LT("60", 0, 58, 46, INK) + circle(0, 0, 9, INK, false, 0));
  return g + tag("دقيقة واحدة", 440, 800, k, BLUE, 34) + qMark(320, 320, (u - 0.3) / 0.35, t, 0.9);
});
// 3: شريط ومراية
shot(3, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var g = cloth("#d7b98a"), k = sg(u, cue(3, "شريط") - 0.4, cue(3, "شريط") + 0.6), xe = lerp(520, 90, k), i;
  g += R(92, 292, 446, 58, INK, 0, 0, ' opacity="' + f(0.15 * k) + '"') + (k > 0 ? R(xe, 276, 520 - xe, 56, TP, 4) : "");
  for (i = 0; i < 27; i++) { var x = 510 - i * 16; if (x > xe + 6) g += line(x, 276, x, i % 5 ? 294 : 308, i % 5 ? INK : ORANGE, i % 5 ? 2.4 : 4); if (i % 5 === 0 && i && x > xe + 20 && i < 26) g += LT(i, x, 328, 20, INK); }
  if (k > 0) g += R(xe - 12, 270, 18, 68, "#b9bcc0", 3, 3);
  g += circle(520, 262, 86, "#c96f5a", true, 5) + G(520, 262, 1, P_("M0 0 C16 -22 40 0 20 26 C-10 52 -56 16 -40 -24 C-14 -66 56 -50 60 4", INK, 5) + circle(0, 0, 14, GOLD, false, 3), -k * 520);
  g += tag("شريط قياس", 300, 420, nk(u, 3, "شريط"), ORANGE, 44);
  var mk = pop(nk(u, 3, "ومراية")); if (mk > 0) g += G(320, 690, mk, R(-24, 130, 48, 170, "#a8794a", 4, 20) + E(8, 10, 152, 172, INK, 0) + E(0, 0, 150, 170, GOLD, 5) + E(0, 0, 124, 144, "#dcebee", 4) + clipD("M-124 0 A124 144 0 1 1 124 0 A124 144 0 1 1 -124 0 Z", w3(0, 700, 1.25, t, { mood: "smile" }) + '<path d="M' + f(-240 + wrap(t * 160, 0, 480)) + ' -160 l60 0 l-120 330 l-60 0 Z" fill="#fff" opacity=".4"/>'), 6);
  return g;
});
// 4: الليبل
shot(4, camMove([320, 522, 1.0], [320, 500, 1.12]), function (u, d, t) {
  var g = cloth("#b98094"), a = nk(u, 4, "رقم"), b = nk(u, 4, "وحرف"), c = nk(u, 4, "خمسة");
  g += label75(320, 480, 1.35, "75", "C", clamp(u / 1.7), { t: t, rot: Math.sin(t * 1.4) * 1.5, ka: 0.25 + 0.75 * clamp(a), kb: 0.25 + 0.75 * clamp(b) });
  if (a > 0) g += arrow(230, 760, 250, 632 + Math.sin(t * 5) * 6, BLUE, 9, ease(a)) + tag("رقم", 224, 800, a, BLUE, 56);
  if (b > 0) g += arrow(470, 760, 456, 632 + Math.sin(t * 5) * 6, ORANGE, 9, ease(b)) + tag("حرف", 474, 800, b, ORANGE, 56);
  return g + (c > 0 ? sparkle(320, 470, t, ease(c), 8, 290) : "");
});
// 5: الرقم للقفص، والحرف للكوب
shot(5, camPush(320, 522, 1.0, 1.02), function (u, d, t) {
  var a = nk(u, 5, "محيط"), b = nk(u, 5, "والحرف"), pl = 0.5 + 0.5 * Math.sin(t * 6), g = wall("#d8e4d2");
  g += smann(290, 570, 1.5, { on: sbra({}) + (b > 0 ? op(ease(b) * (0.55 + 0.45 * pl), '<path d="M20 -20 C10 -70 34 -130 66 -190 C92 -170 106 -150 119 -128 C137 -96 127 -62 101 -42 C85 -28 77 -14 73 4 C50 8 30 0 20 -20 Z" fill="' + ORANGE + '" stroke="#fff" stroke-width="6"/>') : "") + band0(ease(a) * 1.0) });
  g += pbub(108, 170, u / 0.35, card(-90, -78, 180, 156, CRM) + LT("75", 0, 44, 116, BLUE)) + pbub(528, 170, nk(u, 5, "والحرف"), card(-90, -78, 180, 156, CRM) + LT("C", 0, 44, 116, ORANGE));
  if (a > 0) g += P_("M106 250 C60 400 80 520 170 566", BLUE, 7, ' stroke-dasharray="4 16"') + tag("محيط القفص", 148, 690, a, BLUE, 34);
  if (b > 0) g += P_("M530 250 C580 330 560 390 500 416", ORANGE, 7, ' stroke-dasharray="4 16"') + tag("حجم الكوب", 490, 560, nk(u, 5, "حجم"), ORANGE, 34);
  return g;
});
// 6: أول خطوة
shot(6, camMove([320, 522, 1.0], [320, 522, 1.06]), function (u, d, t) {
  var k = sg(u, cue(6, "لفي") - 0.1, cue(6, "الصدر") + 0.2), g = wall();
  g += smann(MXX, MYY, MSS, { tank: 1, on: band0(k) }) + step("1", "تحت الصدر", u / 0.35);
  if (k > 0.05 && k < 1) g += hand(MXX + MSS * lerp(-74, 77, k) - 20, MYY + 30, 0.95, -14);
  if (k >= 1) g += arrow(560, 560, 440 - Math.sin(t * 6) * 8, 560, ORANGE, 10, 1) + tag("هنا", 540, 490, nk(u, 6, "على"), ORANGE, 44);
  return g;
});
// 7: مستوي + النفس + الرقم
shot(7, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var k = sg(u, cue(7, "ومستوي") - 0.2, cue(7, "قدام") + 0.3), tl = lerp(1, 0, k), br = nk(u, 7, "وطلّعي"), n = nk(u, 7, "وخدي"), g = wall();
  g += smann(MXX - 80, MYY, MSS, { tank: 1, on: band0(1, -46 * tl) });
  g += level(MXX - 80, 660, 330, tl, t);
  if (k >= 0.9 && br <= 0) g += line(40, 560, 600, 560, OLIVE, 5, ' stroke-dasharray="16 12"') + check(540, 470, (u - cue(7, "قدام")) / 0.3) + tag("قدام", 540, 610, nk(u, 7, "قدام"), OLIVE, 38) + tag("ورا", 80, 610, nk(u, 7, "ورا"), OLIVE, 38);
  if (br > 0) { var q = pop(br); g += G(480, 250, q, circle(8, 10, 142, INK, false, 0) + circle(0, 0, 140, "#f6dfd0", false, 5) + clipD("M-138 0 A138 138 0 1 1 138 0 A138 138 0 1 1 -138 0 Z", w3(-20, 790, 1.5, t, { mood: "blow", shut: 1 }))); for (var i = 0; i < 4; i++) { var p = wrap(t * 0.7 + i / 4, 0, 1); g += op(ease(br) * Math.sin(p * 3.14), circle(462 + p * 110, 326 + p * 50, 12 + p * 20, "#eef6f8", false, 2.4)); } }
  return g + (n > 0 ? P_("M470 730 L" + (MXX + 36) + " 566", INK, 4) + lbox("76", 500, 760, n, 100, BLUE) : "");
});
// 8: الكورة بتقع في أقرب خمسة
function valley(x) { return 610 - 62 * Math.cos((x - 320) / 190 * 6.283) * -1; }
shot(8, camMove([320, 522, 1.0], [320, 526, 1.05]), function (u, d, t) {
  var g = paper(), a = cue(8, "ستة"), r = cue(8, "قرّبيه"), k = clamp((u - r) / 1.1), e = 1 - Math.cos(k * 9) * Math.exp(-k * 4.2), x = 320 + 38 * (1 - e * clamp(k * 40)), P = [], i, xx;
  for (xx = -100; xx <= 740; xx += 8) P.push([xx, valley(xx)]);
  g += shape(poly(P) + " L740 1200 L-100 1200 Z", "#b9c79a", true, 5);
  ["70", "75", "80"].forEach(function (n, i) { var X = 130 + i * 190, on = i === 1 && u > cue(8, "خمسة"); g += line(X, 690, X, 730, INK, 5) + (on ? '<circle cx="' + X + '" cy="786" r="110" fill="url(#glowW)"/>' : "") + lbox(n, X, 790, (u - i * 0.1) / 0.3, on ? 74 : 54, on ? BLUE : GREY); });
  for (i = 1; i < 5; i++) { g += line(320 + i * 38, 716, 320 + i * 38, 730, INK, 3) + line(320 - i * 38, 716, 320 - i * 38, 730, INK, 3) + line(130 - i * 38, 716, 130 - i * 38, 730, INK, 3) + line(510 + i * 38, 716, 510 + i * 38, 730, INK, 3); }
  var dy = u < a + 0.2 ? lerp(-420, 0, Math.pow(clamp((u - a + 0.25) / 0.45), 2)) : 0;
  g += G(x, valley(x) - 58 + dy, 1, circle(5, 6, 56, INK, false, 0) + G(0, 0, 1, circle(0, 0, 56, ORANGE, true, 5) + LT(k > 0.75 ? "75" : "76", 0, 20, 56, "#fff"), (x - 320) * 1.2));
  if (k > 0 && k < 0.7) g += arrow(470, 420, 350, 420, ORANGE, 11, clamp(k * 3));
  return g + tag("لأقرب خمسة", 320, 150, (u - r) / 0.35, INK, 44) + (u > cue(8, "خمسة") ? tag("يبقى 75", 320, 340, nk(u, 8, "يبقى"), BLUE, 60) + sparkle(320, 540, t, ease(nk(u, 8, "يبقى")), 6, 130) : "");
});
// 9: تاني خطوة
shot(9, camMove([320, 522, 1.0], [320, 522, 1.05]), function (u, d, t) {
  var k = sg(u, cue(9, "لفي") - 0.1, cue(9, "أعلى") + 0.4), pt = nk(u, 9, "أعلى"), no = nk(u, 9, "من"), g = wall("#ecdcc8");
  g += smann((MXX - 60), MYY, MSS, { tank: 1, on: op(0.45, band0(1)) + bust0(k) }) + step("2", "أعلى نقطة", u / 0.35);
  if (k > 0.05 && k < 1) g += hand((MXX - 60) + MSS * lerp(-94, 131, k) - 20, MYY - 105, 0.95, -14);
  var y = MYY - 94 * MSS; if (pt > 0) g += ring((MXX - 60) + 128 * MSS, y, 46, t, ease(pt));
  if (no > 0) g += pbub(500, 720, no, card(-112, -92, 224, 184, CRM) + P_("M-86 " + f(-20 + Math.sin(t * 9) * 2) + " H86", TP, 26) + P_("M-86 -34 H86 M-86 -6 H86", INK, 3) + arrow(-30, -20, -92, -20, ORANGE, 8, 1) + arrow(30, -20, 92, -20, ORANGE, 8, 1) + T("ماتشديش", 0, 62, 38, INK, 900)) + crossMark(500, 700, 1.5, no - 1);
  return g;
});
// 10: الشريط بيجري لحد 93
shot(10, camPush(320, 522, 1.0, 1.1), function (u, d, t) {
  var g = cloth("#d9a78a"), a = cue(10, "وتسعين"), v = lerp(80, 93, ease(u / a)), i, W1 = 74;
  g += R(-300, 410, 1240, 190, INK, 0, 0, ' opacity=".25" transform="translate(0 12)"') + R(-300, 400, 1240, 190, TP, 5);
  for (i = 66; i < 106; i++) { var x = 320 + (i - v) * W1; if (x < -80 || x > 720) continue; g += line(x, 400, x, i % 5 ? 440 : 462, i % 5 ? INK : ORANGE, i % 5 ? 4 : 7) + LT(i, x, 535, 42, i % 5 ? INK : ORANGE); for (var j = 1; j < 5; j++) g += line(x + j * W1 / 5, 400, x + j * W1 / 5, 420, INK, 2); }
  g += circle(330, 508, 156, INK, false, 0) + clipD("M166 496 A154 154 0 1 1 474 496 A154 154 0 1 1 166 496 Z", '<rect x="160" y="330" width="330" height="330" fill="#f6ead0"/>' + R(100, 376, 440, 240, TP, 5) + line(320, 376, 320, 440, ORANGE, 10) + LT(Math.round(v), 320, 570, 120, u > a ? ORANGE : INK)) + '<circle cx="320" cy="496" r="154" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="320" cy="496" r="154" fill="none" stroke="' + GOLD + '" stroke-width="13"/>';
  g += G(430, 606, 1, R(0, -20, 200, 42, "#a8794a", 5, 18), 45);
  return g + tag("أعلى نقطة", 320, 220, u / 0.35, ORANGE, 48) + (u > a ? sparkle(320, 496, t, ease((u - a) / 0.3), 8, 220) : "");
});
// 11: طرح الشريطين
shot(11, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var g = cloth("#c9d3c0"), a = nk(u, 11, "تلاتة", 0.7), b = nk(u, 11, "ستة", 0.6), c = nk(u, 11, "الفرق", 0.4), n = nk(u, 11, "سبعتاشر"), X = 64, U_ = 512 / 93, k0 = sg(u, 0.2, 1.2), i;
  var strip = function (y, v, k, col, nm) { var w = v * U_ * k, s = R(X + 6, y + 8, w, 84, INK, 0, 0, ' opacity=".25"') + R(X, y, w, 84, TP, 4.4); for (var i = 1; i * 5 < v * k; i++) s += line(X + i * 5 * U_, y, X + i * 5 * U_, y + (i % 2 ? 18 : 30), i % 2 ? INK : ORANGE, 3); return s + (k > 0.6 ? LT(v, X + Math.min(w, 418) / 2, y + 70, 54, col) : "") + op(k, T(nm, X + 90, y - 18, 30, col, 900)); };
  g += strip(300, 93, k0, ORANGE, "الصدر") + strip(460, 76, sg(u, 0.7, 1.6), BLUE, "تحت الصدر");
  if (c > 0) { var x1 = X + 76 * U_, x2 = X + 512; g += op(ease(c), '<rect x="' + f(x1) + '" y="300" width="' + f(x2 - x1) + '" height="84" fill="' + ORANGE + '" opacity="' + f(0.55 + 0.25 * Math.sin(t * 7)) + '"/>' + line(x1, 290, x1, 560, ORANGE, 5, ' stroke-dasharray="12 9"') + line(x2, 290, x2, 560, ORANGE, 5, ' stroke-dasharray="12 9"') + arrow(x1 + 46, 502, x1 + 6, 502, ORANGE, 7, 1) + arrow(x2 - 46, 502, x2 - 6, 502, ORANGE, 7, 1)); }
  g += pbub(320, 740, nk(u, 11, "تلاتة"), card(-270, -84, 540, 168, CRM) + LT("93", -200, 34, 92, ORANGE) + op(nk(u, 11, "ناقص"), LT("−", -115, 30, 80, INK)) + op(b, LT("76", -30, 34, 92, BLUE)) + op(c, LT("=", 62, 30, 80, INK)) + op(n, LT("17", 176, 36, 110, ORANGE)));
  return g + tag("الفرق 17 سنتي", 320, 920, nk(u, 11, "سنتي") + 0.2, ORANGE, 46) + tag("الكبير ناقص الصغير", 320, 150, nk(u, 11, "اطرحي"), INK, 38);
});
// 12 و13: سلم الكوبايات
var CX_ = [96, 246, 396, 546], CH_ = [760, 670, 580, 490], CC = ["#9db8c9", "#a9bd86", "#dd8a62", "#b693b8"], CN = ["12–14", "14–16", "16–18", "18–20"];
function stairs(t, on, k) {
  var g = wall("#e8dfca", 1010);
  for (var i = 0; i < 4; i++) { var x = CX_[i], y = CH_[i], q = on[i]; g += R(x - 74, y, 148, 1010 - y, i % 2 ? "#cfae7e" : "#dcc093", 4.4) + '<rect x="' + (x - 74) + '" y="' + y + '" width="148" height="' + (1010 - y) + '" fill="url(#hatch)"/>'; g += pbub(x - 6, y - 4, q <= 0 ? 1 : 1, op(q > 0 ? 1 : 0.35, cupT(0, 0, 0.72 + i * 0.13, CC[i], q > 0 && q < 5))); if (q > 0) g += pbub(x, y + 74, q, circle(0, 0, 50, CRM, false, 4) + LT("ABCD"[i], 0, 24, 68, CC[i] === CC[2] ? ORANGE : INK)) + pbub(x, y + 170, q, card(-66, -32, 132, 64, CRM) + LT(CN[i], 0, 13, 36, BLUE)); }
  return g;
}
shot(12, camMove([300, 620, 1.12], [250, 620, 1.18]), function (u, d, t) {
  return stairs(t, [nk(u, 12, "اتناشر"), nk(u, 12, "ستاشر"), 0, 0]) + tag("الفرق بالسنتي", 250, 330, nk(u, 12, "الفرق"), INK, 40) + (u > cue(12, "A") ? sparkle(96, 700, t, ease(nk(u, 12, "A")) * (1 - ease(nk(u, 12, "ولحد"))), 5, 90) : "") + (u > cue(12, "B") ? sparkle(246, 600, t, ease(nk(u, 12, "B")), 5, 100) : "");
});
shot(13, camMove([330, 600, 1.1], [330, 560, 1.02]), function (u, d, t) {
  var c = nk(u, 13, "C"), k = ease(c), g = stairs(t, [9, 9, nk(u, 13, "تمنتاشر"), nk(u, 13, "عشرين")]);
  if (c > 0) g += G(388, lerp(160, 330, k) + Math.sin(t * 5) * 7, 1, shape("M-20 46 L0 78 L20 46 Z", ORANGE, false, 4) + circle(0, 0, 54, ORANGE, true, 4.4) + LT("17", 0, 22, 62, "#fff"));
  return g + tag("إنتِ هنا", 196, 330, c - 0.8, ORANGE, 44);
});
// 14: النتيجة
shot(14, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var a = nk(u, 14, "خمسة"), b = nk(u, 14, "C"), g = wall("#d8e4d2"), k = ease(b);
  g += '<circle cx="320" cy="300" r="330" fill="url(#glowW)" opacity="' + f(k) + '"/>' + w3(320, 1005, 0.94, t, { mood: b > 0 ? "smile" : "calm", l: [[-124, -500], [-122, -622]], r: [[124, -500], [122, -622]] });
  g += label75(320, 310, 1.05, "75", "C", 1, { t: t, ka: a, kb: b, gap: 30 * (1 - k), rot: Math.sin(t * 1.6) * 2 });
  return g + tag("مقاسك في المثال", 320, 130, nk(u, 14, "مقاسك"), INK, 42) + (b > 0 ? sparkle(320, 330, t, k, 9, 270) : "");
});
// 15: الماركات والبروفة
shot(15, camMove([320, 522, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = sg(u, cue(15, "فلازم") - 0.2, cue(15, "فلازم") + 0.4), g = wall("#ead7dc", 930), a = nk(u, 15, "ماركة"), b = nk(u, 15, "للتانية");
  var two = pbub(166, 400, (u - 0.1) / 0.3, card(-146, -160, 292, 330, CRM) + fbra(0, 50, 0.52, "#6f9a93", "#4f7a73", 1.1) + T("ماركة 1", 0, -112, 34, INK, 900) + LT("75C", 0, 128, 54, BLUE)) + pbub(474, 400, (u - 0.25) / 0.3, card(-146, -160, 292, 330, CRM) + fbra(0, 50, 0.45, "#c9825a", "#a5633d", 0.85) + T("ماركة 2", 0, -112, 34, INK, 900) + LT("75C", 0, 128, 54, BLUE)) + (b > 0 ? arrow(50, 520, 30, 520, ORANGE, 1, 0) + tag("نفس الرقم… مش نفس الحجم", 320, 700, b, ORANGE, 36) : "");
  g += op(1 - k, two);
  if (k > 0) {   // أوضة البروفة طالعة من تحت
    var o = sg(u, cue(15, "تجرّبي") - 0.1, cue(15, "قبل") + 0.2), y0 = lerp(1100, 0, k), c = "";
    c += R(90, 130, 460, 840, "#a8794a", 5, 10) + R(116, 176, 408, 794, "#f3e6cc", 4) + E(320, 940, 170, 22, "#b98094", 3) + w3(320, 936, 1.16, t, { mood: "smile", l: [[-104, -350], [-50, -322]], r: [[100, -430], [84, -512]] });
    for (var i = 0; i < 6; i++) { var w = lerp(68, 17, o), x = 524 - (i + 1) * w, sw = Math.sin(t * 3 + i) * 3; c += shape("M" + f(x) + " 186 H" + f(x + w) + " C" + f(x + w + sw) + " 460 " + f(x + w + sw) + " 700 " + f(x + w + sw) + " 900 H" + f(x + sw) + " C" + f(x + sw) + " 700 " + f(x + sw) + " 460 " + f(x) + " 186 Z", i % 2 ? "#c96f5a" : "#b85f4b", true, 3); }
    c += R(100, 168, 440, 18, GOLD, 3.4, 8) + R(170, 66, 300, 84, CRM, 4, 12) + T("البروفة", 320, 124, 46, INK, 900);
    g += G(0, y0, 1, c);
  }
  return g + tag("جرّبي الأول", 320, 990, nk(u, 15, "قبل"), OLIVE, 40);
});
// 16: المشابك
shot(16, camMove([320, 522, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var g = cloth("#e3d3b5"), a = nk(u, 16, "أوسع"), m = sg(u, cue(16, "الأستك"), cue(16, "مع")), z = sg(u, cue(16, "تضيّقيها") - 0.2, cue(16, "تضيّقيها") + 0.3), i, j, col = lerp(0, 2, z), wv = m * (1 - z);
  var xh = 262 + col * 82 + 0;   // مكان الخطاف
  // الناحية اليمين: 3 صفوف حلقات
  g += R(226, 420, 700, 210, BR, 5, 8) + '<rect x="226" y="420" width="700" height="210" fill="url(#hatch)"/>'; for (i = 0; i < 9; i++) g += line(500 + i * 26 + wv * i * 5, 420, 500 + i * 26 + wv * i * 5, 630, BRD, 3);
  g += R(226, 440, 244, 170, "#d8a3b4", 4, 6);
  for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) g += P_("M" + (276 + i * 82) + " " + (478 + j * 82) + " a14 14 0 1 1 0 28", INK, 9) + P_("M" + (276 + i * 82) + " " + (478 + j * 82) + " a14 14 0 1 1 0 28", "#dfe2e4", 4.5);
  // الناحية الشمال بالخطاطيف
  g += R(-420, 420, xh + 420 - 26, 210, BR, 5, 8) + '<rect x="-420" y="420" width="' + f(xh + 394) + '" height="210" fill="url(#hatch)"/>' + R(xh - 86, 420, 60, 210, BRD, 4);
  for (j = 0; j < 2; j++) g += P_("M" + f(xh - 40) + " " + (492 + j * 82) + " H" + f(xh + 24) + " c14 0 14 18 0 18 H" + f(xh + 8), INK, 12) + P_("M" + f(xh - 40) + " " + (492 + j * 82) + " H" + f(xh + 24) + " c14 0 14 18 0 18 H" + f(xh + 8), "#e8ebec", 6);
  [["أوسع", 0], ["", 1], ["أضيق", 2]].forEach(function (q) { var X = 280 + q[1] * 82; g += pbub(X, 372, (u - 0.1 - q[1] * 0.1) / 0.3, circle(0, 0, 28, Math.round(col) === q[1] ? ORANGE : CRM, false, 3.4) + LT(q[1] + 1, 0, 13, 36, Math.round(col) === q[1] ? "#fff" : INK)); });
  if (a > 0 && z < 0.5) g += tag("أوسع مشبك", 280, 260, a, ORANGE, 46) + arrow(280, 304, 280, 338 + Math.sin(t * 6) * 4, ORANGE, 8, 1);
  { g += P_("M80 760 " + Array.from({ length: 12 }, function (_, i) { return "L" + f(80 + (i + 0.5) * lerp(24, 40, m)) + " " + (i % 2 ? 724 : 796); }).join(" ") + " L" + f(80 + 12 * lerp(24, 40, m)) + " 760", INK, 13) + P_("M80 760 " + Array.from({ length: 12 }, function (_, i) { return "L" + f(80 + (i + 0.5) * lerp(24, 40, m)) + " " + (i % 2 ? 724 : 796); }).join(" ") + " L" + f(80 + 12 * lerp(24, 40, m)) + " 760", GOLD, 7) + tag(m > 0.1 ? "الأستك بيوسع" : "الأستك", 320, 890, u / 0.35, BLUE, 40); }
  return g + (z > 0 ? tag("ضيّقيها", 440, 260, z, OLIVE, 50) : "");
});
// 17: الحزام مستوي ولا طالع
shot(17, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var k = sg(u, cue(17, "بيطلع") - 0.1, cue(17, "لفوق") + 0.4), ok = nk(u, 17, "مستوي"), g = wall(k > 0 ? mix(CLB, "#eed2c4", k) : CLB), x = 340, y = 540, r = 78 * k;
  g += smann(x, y, 1.6, { on: sbra({ ride: r }) });
  g += line(40, y + 4, 610, y + 4, k > 0.1 ? GREY : OLIVE, 5, ' stroke-dasharray="16 12"');
  if (k > 0) g += arrow(150, y + 40, 150, y - 40 - 90 * k + Math.sin(t * 6) * 6, ORANGE, 13, 1);
  if (k < 0.1) g += check(120, 420, ok) + tag("مستوي", 124, 660, ok, OLIVE, 46); else g += crossMark(120, 300, 1.4, (u - cue(17, "لفوق")) / 0.3);
  g += tag("من ورا", 126, 200, nk(u, 17, "من"), INK, 38);
  return g + tag("واسع عليكي", 330, 890, nk(u, 17, "واسع"), ORANGE, 52);
});
// 18: كوب صغير وكوب كبير
shot(18, function (u, d) { var k = sg(u, cue(18, "ولو") + 3.1, cue(18, "القماش") + 0.4); return [320, lerp(500, 545, k), 1.03]; }, function (u, d, t) {
  var g = cloth("#e6d6bd"), a = nk(u, 18, "صغير"), b = nk(u, 18, "كبير"), k = nk(u, 18, "القماش"), z = function (y, cup, w) { return R(66, y - 196, 520, 400, INK, 0, 22) + R(58, y - 206, 520, 400, "#dbe8e6", 5, 22) + clipD("M62 " + (y - 202) + " h512 v392 h-512 Z", smann(250, y + 180, 1.9, { noStand: 1, on: sbra({ cup: cup }) })); };
  g += z(300, "small") + z(750, "big");
  if (u > cue(18, "طالع") - 0.1 && k <= 0) g += arrow(530, 90, 486, 160 + Math.sin(t * 7) * 6, ORANGE, 10, 1) + ring(424, 214, 62, t, ease(nk(u, 18, "طالع")));
  g += tag("الكوب صغير", 215, 470, a, ORANGE, 46);
  if (k > 0) g += arrow(560, 520, 500, 580 + Math.sin(t * 7) * 6, BLUE, 10, 1) + op(ease(k), P_("M380 560 q10 -12 20 0 t20 0 t20 0 t20 0", BLUE, 0.1));
  return g + tag("مكرمش", 470, 850, nk(u, 18, "مكرمش"), BLUE, 40) + tag("الكوب كبير", 215, 920, b, BLUE, 46);
});
// 19: الكتف شايل الحمل
shot(19, camMove([320, 522, 1.0], [320, 522, 1.03]), function (u, d, t) {
  var m = nk(u, 19, "بتعلّم"), w = sg(u, cue(19, "والكتف") - 0.2, cue(19, "الحمل") + 0.2), lo = nk(u, 19, "الحزام"), g = wall("#ecdcc8"), dg = 16 * ease(m), sw = Math.sin(t * 2.4) * 5;
  g += smann(290, 640, 1.6, { on: sbra({ ride: 40 * ease(lo), dig: dg }) + (m > 0 ? op(ease(m) * (0.6 + 0.4 * Math.sin(t * 7)), P_("M-28 -268 L-40 -292 M4 -276 L4 -302 M34 -268 L48 -290", ORANGE, 7) + E(2, -250, 40, 14, "none", 0, ' style="stroke:' + ORANGE + ';stroke-width:6"')) : "") });
  g += tag("علامة في الكتف", 462, 70, m, ORANGE, 32);
  if (w > 0) g += G(296, 262, w, line(0, -30, 0, 66, INK, 7) + shape("M-50 66 H50 L74 170 H-74 Z", "#5a5f66", true, 4.4) + P_("M-18 66 C-18 34 18 34 18 66", INK, 7) + T("الحمل", 0, 134, 38, "#fff", 900), sw);
  if (lo > 0) g += tag("واسع", 106, 520, lo, BLUE, 42) + arrow(106, 560, 160, 590, BLUE, 8, 1);
  return g + (w > 0 ? pbub(320, 930, w, card(-280, -60, 560, 120, CRM) + T("الكتف", 215, 14, 36, ORANGE, 900) + R(-250, -20, 390, 40, "#e6dcc4", 3.4, 20) + '<rect x="' + f(138 - 384 * w) + '" y="-17" width="' + f(384 * w) + '" height="34" rx="17" fill="' + ORANGE + '"/>') : "");
});
// 20: المكنة تاني: 75C → 80B
shot(20, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var a = sg(u, cue(20, "كبّري"), cue(20, "الرقم") + 0.4), b = sg(u, cue(20, "وصغّري"), cue(20, "الحرف") + 0.3), e = nk(u, 20, "تمانين"), g = wall("#d8e4d2", 800);
  g += R(60, 790, 520, 300, "#a8794a", 5, 6) + '<rect x="60" y="790" width="520" height="300" fill="url(#hatchD)"/>' + machine(300, 560, 1.18, t, 1 + a, 2 - b, e > 0 ? 1 : 0, 0);
  if (u < cue(20, "كبّري")) g += tag("الحزام ضيق", 172, 190, nk(u, 20, "الحزام"), ORANGE, 36) + tag("الكوب مظبوط", 474, 190, nk(u, 20, "والكوب"), OLIVE, 36);
  else if (e <= 0) g += tag("الرقم +5", 172, 190, nk(u, 20, "كبّري"), BLUE, 42) + arrow(50, 640, 50, 460 + Math.sin(t * 6) * 8, BLUE, 14, 1) + (b > 0 ? tag("الحرف −1", 474, 190, b, ORANGE, 42) + arrow(574, 650, 574, 790 + Math.sin(t * 6) * 8, ORANGE, 14, 1) : "");
  else g += pbub(320, 140, e, card(-240, -70, 480, 140, CRM) + LT("75C", -130, 30, 78, GREY) + arrow(-40, 4, 36, 4, INK, 8, 1) + LT("80B", 134, 32, 92, OLIVE)) + sparkle(320, 500, t, ease(e), 8, 290);
  return g;
});
// 21: قيسي تاني
shot(21, camPush(320, 522, 1.0, 1.02), function (u, d, t) {
  var w = nk(u, 21, "وزنك"), p = nk(u, 21, "الحمل"), m = nk(u, 21, "والرضاعة"), g = wall("#ecdcc8", 900), q = ease(p);
  g += R(210, 922, 220, 40, "#c3c7c9", 4, 10) + w3(320, 930, 1.32, t, { mood: "smile", preg: q > 0.5 ? 1 : 0, l: [[-98, -330], [-50, -288]], r: [[98, -330], [50, -288]], front: q > 0.5 ? "" : G(0, -352, 1, stape(-68, 0, 68, 0, 8, sg(u, 0.1, 0.8), 22)) });
  g += pbub(106, 300, w, circle(0, 0, 88, CRM, false, 4.4) + circle(0, 0, 66, "#dcebee", false, 3) + P_("M-48 10 A50 50 0 0 1 48 10", INK, 4, ' stroke-dasharray="3 9"') + line(0, 22, Math.sin(Math.sin(t * 2.6) * 0.9) * 54, 22 - Math.cos(Math.sin(t * 2.6) * 0.9) * 54, ORANGE, 7) + circle(0, 22, 8, INK, false, 0) + T("كجم", 0, 54, 24, INK, 800)) + tag("الوزن", 106, 430, w, BLUE, 36);
  g += pbub(528, 300, p, circle(0, 0, 88, CRM, false, 4.4) + G(0, 6, 1, shape("M-30 50 C-60 10 -40 -50 6 -54 C50 -52 62 -4 36 28 C18 52 -8 60 -30 50 Z", "#f0b8a8", true, 3.4) + circle(12, -18, 21, "#efc3a2", false, 3) + P_("M-6 4 C-28 12 -30 36 -8 38 C14 38 24 20 14 8", "#efc3a2", 15))) + tag("الحمل", 528, 430, p, ORANGE, 36);
  g += pbub(528, 600, m, circle(0, 0, 80, CRM, false, 4.4) + G(0, 8, 1, R(-24, -26, 48, 76, "#fbfaf2", 3.4, 12) + R(-24, 4, 48, 46, "#f3e2c2", 2.6, 10) + R(-28, -40, 56, 16, PINK, 3.4, 4) + shape("M-14 -40 C-14 -60 -8 -58 -6 -70 H6 C8 -58 14 -60 14 -40 Z", "#e9b48a", false, 3), Math.sin(t * 3) * 10)) + tag("الرضاعة", 520, 720, m, OLIVE, 36);
  return g + tag("قيسي من جديد", 320, 90, u / 0.35, INK, 42);
});
// 22: منديلين وشريط ستان
shot(22, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var g = cloth("#cbb084"), a = nk(u, 22, "منديلين"), r = sg(u, cue(22, "وشريط") - 0.1, cue(22, "ستان") + 0.3), s0 = sg(u, 0.2, 1.4) * (1 - sg(u, cue(22, "منديلين") - 0.3, cue(22, "منديلين") + 0.05)), i;
  if (s0 > 0) g += op(s0, fbra(320, 540, 1.15, BR, BRD, 1, Math.sin(t * 1.5) * 2) + tag("من أوائل الحمالات", 320, 260, (u - 0.5) / 0.3, INK, 40));
  var hk = function (x, k, s) { if (k <= 0) return ""; k = pop(k); var h = R(-118, -118, 236, 236, "#fffaf0", 4, 4) + '<rect x="-104" y="-104" width="208" height="208" fill="none" stroke="#7d9bb5" stroke-width="5"/><rect x="-92" y="-92" width="184" height="184" fill="none" stroke="#7d9bb5" stroke-width="2" stroke-dasharray="6 6"/>' + P_("M-60 -100 C-30 -20 20 30 96 60", GREY, 2.4, ' opacity=".5"') + G(58, 62, 0.5, heart(0, 0, 1, PINK)); return G(x, 470, k * 0.88, h, 45 + s * Math.sin(t * 1.6) * 2); };
  g += hk(178, a, 1) + hk(462, a - 0.5, -1);
  if (r > 0) { var P = [[65, 290], [120, 250], [170, 300], [240, 470], [320, 520], [400, 470], [470, 300], [520, 250], [575, 290]], Q = [], PP = crPts(P, 8), z; for (i = 0; i <= 60; i++) if (i / 60 <= r) { z = along(PP, i / 60); Q.push([z[0], z[1] + Math.sin(t * 3 + i * 0.3) * 3]); } if (Q.length > 2) { g += P_(smooth(Q), INK, 30) + P_(smooth(Q), PINK, 22) + P_(smooth(Q), "#f6c9d1", 5); var e = Q[Q.length - 1]; if (r < 1) g += G(e[0], e[1], 1, line(0, 0, 60, -70, INK, 9) + line(0, 0, 60, -70, "#dfe2e4", 5), Math.sin(t * 16) * 12); } if (r > 0.95) g += G(320, 520, 1, shape("M0 0 C-60 -50 -84 0 -60 26 C-40 40 -14 18 0 0 C14 18 40 40 60 26 C84 0 60 -50 0 0 Z", PINK, true, 4) + circle(0, 4, 13, "#d67f90", false, 3.4)) + P_("M310 540 C300 600 280 630 " + f(262 + Math.sin(t * 2) * 8) + " 680 M330 540 C340 600 360 630 " + f(378 + Math.sin(t * 2) * 8) + " 680", PINK, 18); }
  return g + tag("منديلين", 320, 760, a, BLUE, 50) + tag("+ شريط ستان", 320, 880, nk(u, 22, "وشريط"), ORANGE, 50);
});
// 23: براءة 1914 والفلوس
shot(23, camMove([320, 500, 1.04], [320, 540, 1.0]), function (u, d, t) {
  var g = cloth("#7d6a55"), s = nk(u, 23, "وأربعتاشر"), m = nk(u, 23, "وباعتها"), c = nk(u, 23, "بألف"), i, dr = sg(u, 0.4, 2.2);
  g += G(320, 440, 1, R(-222, -330, 460, 680, INK, 0, 4, ' opacity=".4"') + R(-236, -344, 472, 690, "#f3e4c0", 4.4, 4) + '<rect x="-216" y="-324" width="432" height="650" fill="none" stroke="#a58a55" stroke-width="3"/>' + T("براءة اختراع", 0, -256, 50, "#5a4326", 900) + line(-150, -226, 150, -226, "#5a4326", 3)
    + clipD("M-230 -210 H" + f(-230 + 460 * dr) + " V160 H-230 Z", both(P_("M8 -20 C10 -100 60 -140 110 -150 L150 -60 C120 0 60 20 8 -20 Z M110 -150 C120 -196 150 -200 160 -160 L186 -30 M150 -60 L190 -30 L188 -4 L80 0", "#5a4326", 5) + P_("M30 -40 L100 -120 M50 -24 L124 -96 M80 -14 L140 -70", "#a58a55", 3)) + P_("M0 -20 V40 C-40 70 -80 60 -110 90 M0 40 C40 70 80 60 110 90", "#5a4326", 4) + T("شكل 1", -160, 130, 26, "#5a4326", 700))
    + [190, 222, 254].map(function (y, i) { return line(-190, y, 60 + i * 40, y, "#b79f6d", 6); }).join(""), -2);
  if (s > 0) g += G(440, 660, lerp(2.2, 1, ease(s)), op(ease(s), circle(0, 0, 96, "none", false, 0).replace(/stroke="[^"]*" stroke-width="[^"]*"/, 'stroke="#b8332c" stroke-width="10"') + '<circle r="78" fill="none" stroke="#b8332c" stroke-width="4"/>' + LT("1914", 0, 22, 62, "#b8332c")), -14);
  if (m > 0) for (i = 0; i < 9; i++) { var y1 = 960 - (i % 3) * 22, x = 110 + Math.floor(i / 3) * 74 + (i % 3) * 8, k = clamp((u - cue(23, "وباعتها") - i * 0.09) / 0.45); if (k > 0) g += coin(x, lerp(-60, y1, k * k), 34, k < 1 ? u * 12 : 0); }
  return g + lbox("$1500", 460, 920, c, 78, OLIVE);
});
// 24: مشهد المتابعة
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(24, "لايك") - 0.15, tap = cue(24, "وتابعنا") + 0.12, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
