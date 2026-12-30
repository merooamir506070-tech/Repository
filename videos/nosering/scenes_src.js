// المشاهد: سطر لكل shot. W = ثواني من نطق الكلمة رقم k
function wd(i, k, t) { return t - LN[i].w[k]; }
function on(x, d) { return ease(clamp(x / (d || 0.35))); }
function wat(i, k) { return LN[i].w[k] - LN[i].start + 0.08; }
var SX = 22, SYF = 68;   // مكان الثقب على وش الست
function faceW(t, o) { return bustE(t, o); }
function gemF(t, k) { return k ? G(SX, SYF, 0.2 * k, gem(0, 0, 23, t)) : ""; }
function faceBg() { return clinicB(); }
function tearF(t, k) {   // دمعة ماشية على الخد من العين اليمين
  if (k <= 0) return ""; var s = P_("M72 17 C84 24 100 18 108 4", "#d6f0fa", 5 * clamp(k * 2), ' opacity=".9"'), i;
  for (i = 0; i < 2; i++) { var p = clamp(k * 1.5 - i * 0.85); if (p <= 0) continue; var x = 88 + 12 * Math.sin(p * 2.4), y = 20 + 112 * p * p; s += P_("M82 20 Q" + f(90) + " " + f((20 + y) / 2) + " " + f(x) + " " + f(y - 6), "#bfe6f4", 4, ' opacity=".6"') + dropS(x, y, 0.5 * clamp(p * 6), "#8fd0ea"); }
  return s;
}
// 0 — الإبرة قدام وش الست، وبعدين قريب على المناخير
shot(0, function (u, d) { var c = wat(0, 7); return u < c ? [320, lerp(522, 505, ease(u / c)), lerp(1, 1.16, ease(u / c))] : [lerp(340, 372, (u - c) / (d - c)), 545, lerp(1, 1.12, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = wat(0, 7), s;
  if (u < c) {
    s = faceBg() + G(300, 520, 1.42, faceW(t, { gx: 0.75, gy: 0.5 }));
    return s + glowC(300 + SX * 1.42, 520 + SYF * 1.42, 60 + 8 * Math.sin(t * 7), "gR", on(wd(0, 4, t)) * 0.7) + needleH(lerp(440, 372, ease(u / c)), lerp(590, 612, ease(u / c)), 0.5, -14);
  }
  var h = wat(0, 11), k = ease((u - c) / (h - c)), pin = u - h, inn = ease(pin / 0.5);
  s = noseB(t, { red: 0.7 * inn, swell: 0 });
  s += '<ellipse cx="' + NX + '" cy="' + NY + '" rx="' + f(6 + 9 * inn) + '" ry="' + f(5 + 7 * inn) + '" fill="#7a2320" stroke="' + INK + '" stroke-width="2"/>';
  return s + needleH(lerp(NX + 100, NX, k) - 30 * inn, lerp(NY - 30, NY, k) + 8.6 * inn, 0.68, -16, 40 * inn + 0.01) + (inn > 0 ? stars_(NX, NY, t, on(pin, 0.3)) : "");
});
function stars_(x, y, t, k) { var s = "", i; for (i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.4, r = 62 + 26 * k; s += P_("M" + f(x + Math.cos(a) * r) + " " + f(y + Math.sin(a) * r) + " L" + f(x + Math.cos(a) * (r + 26 * k)) + " " + f(y + Math.sin(a) * (r + 26 * k)), RED_, 6, ' opacity="' + f(k * (0.6 + 0.4 * Math.sin(t * 9 + i))) + '"'); } return s; }
// 1 — الفص بيلمع برّه، وبعدين ندخل المناخير: الطرف التاني وسط الشعر والمخاط
shot(1, function (u, d) { var c = wat(1, 6), k; if (u < c) { k = ease(u / c); return [lerp(330, NX, k), lerp(540, NY, k), lerp(1, 2.5, k * k)]; } k = ease((u - c) / (d - c)); return [lerp(330, 380, k), lerp(530, 545, k), lerp(0.98, 1.3, k)]; }, function (u, d, t) {
  var c = wat(1, 6);
  if (u < c) return noseB(t, { stud: 1, red: 0.15 }) + glint(NX + 14, NY - 14, 40, Math.max(0, Math.sin(clamp((u - 0.15) / 0.5) * 3.14)) * 0.9) + glint(NX - 14, NY + 8, 30, Math.max(0, Math.sin(clamp((u - 0.75) / 0.55) * 3.14)) * 0.8);
  var v = u - c, inn = ease(v / 0.5), x = lerp(640, 440, inn), y = 535 + 3 * Math.sin(t * 2), m = on(wd(1, 18, t), 0.5), s = RDEFS + tunnelBg(t) + tHairs(t, 0.62), i;
  var dr = wrap(t * 0.55, 0, 1);
  s += '<ellipse cx="640" cy="' + f(y + 4) + '" rx="96" ry="120" fill="#e9a29b" stroke="' + INK + '" stroke-width="3"/><ellipse cx="616" cy="' + f(y + 3) + '" rx="46" ry="60" fill="#8a2f33" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M' + f(x + 20) + ' ' + f(y - 21) + ' H1000 V' + f(y + 21) + ' H' + f(x + 20) + ' Z" fill="url(#rod)" stroke="' + INK + '" stroke-width="3"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="52" fill="url(#ballM)" stroke="' + INK + '" stroke-width="3.6"/>' + E(x - 17, y - 19, 14, 9, "#fff", 0);
  // المخاط بيغلّف الطرف وبينقّط
  if (m > 0) s += op(m, '<path d="M900 ' + f(y - 58) + ' C760 ' + f(y - 60) + ' ' + f(x + 90) + ' ' + f(y - 34 - 3 * Math.sin(t * 3)) + ' ' + f(x + 30) + ' ' + f(y - 52) + ' C' + f(x - 40) + ' ' + f(y - 80) + ' ' + f(x - 78) + ' ' + f(y - 20) + ' ' + f(x - 62) + ' ' + f(y + 26) + ' C' + f(x - 46) + ' ' + f(y + 74) + ' ' + f(x - 14) + ' ' + f(y + 60) + ' ' + f(x - 8) + ' ' + f(y + 78 + 44 * dr) + ' C' + f(x) + ' ' + f(y + 112 + 60 * dr) + ' ' + f(x + 22) + ' ' + f(y + 104 + 50 * dr) + ' ' + f(x + 22) + ' ' + f(y + 74) + ' C' + f(x + 40) + ' ' + f(y + 46) + ' ' + f(x + 110) + ' ' + f(y + 78) + ' 900 ' + f(y + 90) + ' Z" fill="#d9dd7c" fill-opacity=".46" stroke="' + MUCD + '" stroke-width="4"/>' + P_("M" + f(x - 40) + " " + f(y - 30) + " q16 -26 42 -24 M" + f(x + 90) + " " + f(y - 26) + " q60 -14 110 -12", "#fdfde6", 8) + [0, 1, 2, 3].map(function (j) { return circle(x + 60 + j * 34, y + 44 + 9 * Math.sin(j * 2 + t), 6 + 2 * (j % 2), "#f1f3bb", false, 1.6); }).join(""));
  for (i = 0; i < 5; i++) { var a = 1.0 + i * 1.1, q = TP(a, 300 + 30 * (i % 2)); s += op(0.75 * m, E(q[0], q[1] + 6 * Math.sin(t + i), 34, 15, "#d9dd7c", 2)); }
  return s + tagL(x - 10, y, 300, 330, "back of the stud", "#2f567a", ease((u - wat(1, 9)) / 0.6), 28) + tagL(x - 20, y + 66, 330, 770, "mucus", "#7f8a2c", ease(wd(1, 20, t) / 0.45), 32);
});
// 2 — العين بتدمّع
shot(2, function (u, d) { return [lerp(320, 335, ease(u / d)), lerp(560, 535, ease(u / d)), lerp(1, 1.13, ease(u / d))]; }, function (u, d, t) {
  var inn = ease((u - wat(2, 3)) / 0.35), k = clamp((u - wat(2, 5)) / 1.5), n = wd(2, 11, t), s = faceBg();
  s += G(210, 500, 2.15, faceW(t, { gx: 0.55, gy: 0.45 }) + '<g transform="translate(0 0)">' + el2(SX, SYF, 26, 24, "gR", 0.75 * inn) + tearF(t, k) + '</g>');
  s = RDEFS + glowDefs() + s;
  s += needleH(lerp(330, 210 + SX * 2.15 - 5 * inn, ease(u / wat(2, 4))), lerp(760, 500 + SYF * 2.15 - 10 * inn, ease(u / wat(2, 4))), 0.6, 64, 18 * inn + 0.01);
  return s + pbub(152, 212, on(n + 0.35, 0.3) ? pop(n + 0.35) : 0, circle(7, 7, 84, INK, false, 0) + circle(0, 0, 84, "#a9cfe6", false, 4) + circle(-28, -16, 9, INK, false, 0) + circle(28, -16, 9, INK, false, 0) + P_("M-34 38 Q0 6 34 38", INK, 8) + P_("M-46 -42 l24 -10 M46 -42 l-24 -10", INK, 6)) + xM(152, 212, 1.5, pop(n));
});
// 3 — العصب المشترك
var GG = [128, 8], NVN = [[22, 66], [40, 62], [62, 50], [90, 34], GG], NVE = [GG, [118, -14], [104, -22], [86, -20], [78, -8]], NVB = [GG, [134, -40], [118, -96], [70, -128], [20, -132]];
shot(3, camPush(320, 505, 1, 1.12), function (u, d, t) {
  var a = wd(3, 4, t), b = wd(3, 7, t), m = wd(3, 10, t), rf = wd(3, 2, t), s = RDEFS + glowDefs() + faceBg(), nv = function (P) { return smooth(P); };
  var g = faceW(t, { gx: 0.2, gy: 0.2, nb: 1 }), hd = "M0 -205 C-108 -205 -152 -120 -148 -30 C-146 40 -138 96 -108 150 C-80 198 -36 236 0 236 C36 236 80 198 108 150 C138 96 146 40 148 -30 C152 -120 108 -205 0 -205 Z";
  g += '<path transform="translate(0 6) scale(.95 .96)" d="' + hd + '" fill="#2b4a70" opacity=".3"/>';
  // المخ
  g += op(0.95, shape("M-104 -92 C-120 -150 -70 -190 -20 -178 C0 -196 40 -194 58 -176 C104 -178 124 -130 104 -92 C96 -66 50 -70 30 -78 C0 -66 -40 -66 -58 -78 C-80 -66 -100 -72 -104 -92 Z", BRAIN, false, 2) + P_("M0 -186 V-76 M-80 -140 q20 -20 34 0 q14 18 30 -4 M-88 -104 q18 -16 34 2 M24 -150 q18 -20 34 0 q14 14 30 -6 M28 -108 q22 -16 36 2", BRAIND, 4));
  [NVB, NVE, NVN, [GG, [120, 60], [98, 110], [70, 150]]].forEach(function (P, i) { g += P_(nv(P), INK, i === 3 ? 6 : 9) + P_(nv(P), i === 3 ? "#c79a35" : GOLDN, i === 3 ? 3.6 : 6); });
  g += circle(GG[0], GG[1], 9, GOLDN, false, 2.4);
  var pu = function (P, p, r) { var q = along(P, p); return el2(q[0], q[1], r * 2.4, r * 2.4, "glowW", 1) + circle(q[0], q[1], r, "#fff", false, 1.4); };
  if (rf > 0) { var c = wrap(rf * 0.75, 0, 1); g += c < 0.45 ? pu(NVN, c / 0.45, 5) : c < 0.95 ? pu(NVB, clamp((c - 0.45) / 0.5), 5) + pu(NVE, clamp((c - 0.45) / 0.5), 5) : ""; }
  g += tearF(t, clamp((b + 0.6) / 1.7)) + el2(SX, SYF, 26, 24, "gR", on(a) * 0.9);
  s += G(300, 510, 1.5, g);
  s += ring(300 + SX * 1.5 - 14, 510 + 58 * 1.5, 48, t, on(a)) + ring(300 + 70 * 1.5, 510, 76, t, on(b));
  return s + tagL(300 + GG[0] * 1.5, 510 + GG[1] * 1.5, 390, 850, "trigeminal nerve", "#96660c", ease((m) / 0.6), 30);
});
// 4 — مش مجوهرات، ده جرح
shot(4, camPush(320, 540, 1.06, 1.2), function (u, d, t) {
  var j = wd(4, 3, t), w = wd(4, 8, t), al = on(w, 0.25), s = secW(t, { stud: 1, raw: lerp(0.55, 1, al), red: 0.25 + 0.75 * al });
  s += op(clamp(1 - al) * on(j + 0.1), glint(80, SY - 26, 46, 0.6 + 0.4 * Math.sin(t * 7)));
  s += j > 0 && w < 0.05 ? pbub(320, 330, pop(j), R(-128, -52, 268, 116, INK, 0, 18) + R(-134, -58, 268, 116, "#fbf6ea", 3.4, 18) + G(-66, 0, 1, gem(0, 0, 32, t)) + T("jewelry", 48, 11, 30, INK, 900)) + xM(320, 330, 1.5, pop(j - 0.3)) : "";
  if (al > 0) s += '<rect x="-300" y="-300" width="1300" height="1800" fill="#e02318" opacity="' + f(0.16 * al * (0.5 + 0.5 * Math.sin(t * 14))) + '"/>' + pbub(320, 330, pop(w), R(-118, -46, 248, 104, INK, 0, 14) + R(-124, -52, 248, 104, RED_, 3.4, 14) + T("WOUND!", 0, 16, 48, "#fff", 900));
  return s;
});
// 5 — الدم بيجري، والمناخير بتحمر وتورم
shot(5, function (u, d) { var c = wat(5, 5); return u < c ? [320, 500, lerp(1.1, 1.22, u / c)] : [lerp(360, 385, (u - c) / (d - c)), 555, lerp(1.02, 1.16, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = wat(5, 5), k = ease((u - 0.15) / 0.9), i, s;
  if (u >= c) { var r = ease((u - wat(5, 7)) / 0.5), w = ease((u - wat(5, 10)) / 0.45); return noseB(t, { stud: 1, red: 0.35 + 0.85 * r, swell: w * (1 + 0.06 * Math.sin(t * 8)) }) + (r > 0 ? wavesH(NX + 40, NY - 150, t, r) : ""); }
  s = secW(t, { stud: 1, raw: 1, red: 0.5 + 0.5 * k, vw: 0.75 * k, sw: 0.45 * k });
  for (i = 0; i < 8; i++) { var p = clamp((u - 0.25 - i * 0.1) / 0.7); if (p <= 0) continue; var z = i % 2 ? 1 : -1; s += wbc(lerp(262 + (i % 3) * 60, 215 + i * 30, p) , SY + z * lerp(230, 66 + 12 * (i % 3), ease(p)), 0.62, t, i); }
  return s + arrow(320, 170, 320, 330, RED_, 9, on(u - 0.2)) + arrow(320, 910, 320, 750, RED_, 9, on(u - 0.2));
});
function wavesH(x, y, t, k) { var s = "", i; for (i = 0; i < 4; i++) { var p = wrap(t * 0.7 + i / 4, 0, 1), X = x - 70 + i * 44; s += P_("M" + f(X) + " " + f(y + 30 - 80 * p) + " q14 -14 0 -30 t0 -30", RED_, 6, ' opacity="' + f(k * Math.sin(p * 3.14)) + '"'); } return s; }
// 6 — الجلد بيحاول يقفل والحلق في السكة
shot(6, camPush(320, 540, 1.06, 1.2), function (u, d, t) {
  var a = wd(6, 9, t), st = wd(6, 1, t), b = wd(6, 7, t), beat = b > 0 ? Math.pow(Math.abs(Math.sin(b * 4.2)), 0.6) : 0, s = secW(t, { stud: 1, raw: 1, red: 0.55, vw: 0.5, sw: 0.45, push: 1.1 * beat }), hit = beat > 0.85;
  s += tagL(320, SY, 320, 330, "stud in the way", "#2f567a", ease((wd(6, 6, t)+0.35) / 0.4) * (b < 0.1 ? 1 : 0), 30);
  if (b > 0) s += arrow(320, SY - 190, 320, SY - 74 + 14 * beat, OLIVE, 11, 1) + arrow(320, SY + 190, 320, SY + 74 - 14 * beat, OLIVE, 11, 1) + (hit ? [250, 320, 390].map(function (x) { return P_("M" + x + " " + (SY - 22) + " l-8 -20 M" + x + " " + (SY + 22) + " l8 20", "#fff3c8", 5); }).join("") : "");
  return s + (a > 0 ? xM(320, 300, 1.7, pop(a)) : "");
});
// 7 — جلد جديد من الناحيتين لحد ما النفق يكمل
shot(7, function (u, d) { var k = ease(u / d); return [320, 540, lerp(1.3, 1.62, k)]; }, function (u, d, t) {
  var g0 = wat(7, 2), g1 = wat(7, 15), g = clamp((u - g0) / (g1 - g0)), be = wd(7, 9, t), dn = wd(7, 15, t), gr = u < g0 ? 0 : 0.12 + 0.9 * ease(g), s = secW(t, { side: 0, stud: 1, raw: 1, red: 0.5 * (1 - 0.7 * g), vw: 0.4 * (1 - g), sw: 0.4 * (1 - 0.7 * g), grow: Math.min(1, gr), mat: clamp(dn) * 0.6 });
  s += tagL(188, SY - 34, 290, 400, "new skin", "#b2553f", ease(wd(7, 3, t) / 0.4) * (be < 0 ? 1 : 0), 26);
  if (be > -0.1 && dn < 0) s += arrow(170, SY + 105, 290, SY + 105, OLIVE, 10, on(be + 0.1)) + arrow(470, SY + 105, 350, SY + 105, OLIVE, 10, on(be + 0.1));
  if (dn > 0) s += pbub(320, 400, pop(dn), R(-86, -30, 178, 68, INK, 0, 12) + R(-91, -35, 178, 68, OLIVE, 3, 12) + T("TUNNEL", -2, 10, 32, "#fff", 900)) + [0, 1, 2, 3, 4, 5].map(function (i) { return glint(200 + i * 48, SY + (i % 2 ? 58 : -58), 17, Math.max(0, Math.sin((dn * 1.6 + i * 0.3) * 3.14))); }).join("");
  return s;
});
// 8 — برّه أسابيع، وجوه شهور
shot(8, function (u, d) { var c = wat(8, 6); return u < c ? [lerp(330, 370, u / c), 550, lerp(1, 1.12, u / c)] : [320, 520, lerp(1.04, 1.16, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = wat(8, 6), s, i;
  if (u < c) {
    var h = ease((u - 0.2) / 0.9), wk = wd(8, 5, t); s = noseB(t, { stud: 1, red: 0.6 * (1 - h) });
    for (i = 0; i < 3; i++) s += cal(140 + i * 128, 270 + (i === 1 ? -14 : 0), 0.86 * pop(u - 0.45 - i * 0.22), -6 + i * 6, "WEEK", "" + (i + 1), "#5c8a4a");
    return s + check(NX + 60, NY - 110, pop(wk)) + glint(NX, NY, 34, Math.max(0, Math.sin(clamp((wk + 0.1) / 0.6) * 3.14)));
  }
  var v = u - c, n = Math.min(6, 1 + Math.floor(v / 0.27)), q = clamp(v / 1.7);
  s = secW(t, { stud: 1, raw: 1, red: 0.45 * (1 - q), vw: 0.35 * (1 - q), sw: 0.25 * (1 - q), grow: lerp(0.2, 0.86, q), mat: 0.3 * q });
  for (i = 0; i < n; i++) { var p = clamp(v / 0.27 - i), lv = i < n - 1; if (lv) { var o = clamp(v / 0.27 - i - 1) * 1.1; if (o < 1.1) s += op(1.1 - o, cal(320 + (i % 2 ? 1 : -1) * 330 * o, 300 + 170 * o * o, 1.15, (i % 2 ? 1 : -1) * 60 * o, "MONTH", "" + (i + 1), RED_)); } }
  return s + cal(320, 300, 1.15, -3, "MONTH", "" + n, RED_);
});
// 9 — الحلق اتشال بدري والنفق بيقفل
shot(9, function (u, d) { return [320, 540, lerp(1.04, 1.16, ease((u - 0.6) / (d - 1)))]; }, function (u, d, t) {
  var o = ease((u - wat(9, 1)) / 0.95), c = 0.42 * ease((u - wat(9, 9)) / 1.6), h = wd(9, 7, t), hr = Math.max(0, h) * 2.6, s = secW(t, { stud: 0, off: 640 * o, raw: 0.8, red: 0.25 + 0.35 * c, vw: 0.2, grow: 1, mat: 0.1, close: c });
  if (h > -0.1) { var a = Math.min(hr, 3.2) * 6.283; s += pbub(320, 262, pop(h + 0.1), circle(6, 7, 84, INK, false, 0) + circle(0, 0, 84, "#fbf6ea", false, 5) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var A = i / 12 * 6.283; return line(Math.cos(A) * 66, Math.sin(A) * 66, Math.cos(A) * 76, Math.sin(A) * 76, INK, i % 3 ? 3 : 6); }).join("") + line(0, 0, Math.sin(a) * 58, -Math.cos(a) * 58, INK, 6) + line(0, 0, Math.sin(a / 12 + 0.6) * 38, -Math.cos(a / 12 + 0.6) * 38, RED_, 9) + circle(0, 0, 8, INK, false, 0)); }
  if (c > 0) s += arrow(320, SY - 150, 320, SY - 62, RED_, 11, on(c * 7)) + arrow(320, SY + 150, 320, SY + 62, RED_, 11, on(c * 7));
  return s;
});
