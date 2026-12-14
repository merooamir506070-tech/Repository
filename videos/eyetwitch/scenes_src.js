// ليه تحت عينك بيرفرف: مشهد لكل سطر (0 لـ20)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 1 و3–5 و9 و14 و19 على رسمة واحدة: وش كبير من قدام faceF()، والكاميرا بتقرّب على العين اليمين في الشاشة (410, 490).
// السطور 6–7 على رسمة ألياف العضلة وطرف العصب fibers(). زيزو (شكل فيديو الإغماء) من lib_zizo.js.

// ══════════════ أدوات الفيديو ده ══════════════
var MUS = "#c96a5c", MUSL = "#e49a8c", NERV = "#f2c14e", NERVD = "#c99a2a", IRIS = "#6b4a2e", WALLE = "#efe2c4", FLOORE = "#e6d6b6", COFFEE = "#6b4226", TEA = "#c9772f", CAN = "#3f8f8a";
var FLR = 900, ZS = 2.55, EX = 410, EY = 490;   // مكان العين اللي بترف
// الرفة: نبضات في شكل دفعات (0..1)
function twv(t) { var burst = clamp((Math.sin(t * 2.1) + Math.sin(t * 1.3 + 1)) * 0.9); return burst * (0.5 + 0.5 * Math.sin(t * 40)); }
// خط بيترسم تدريجي (k من 0 لـ1)
function drawPath(P, k, w, col) { if (k <= 0) return ""; var d = smooth(P); return '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(k)) + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - clamp(k)) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
// علامات حركة صغيرة حوالين حاجة بترف
function jumpMarks(x, y, k, t, s) { if (k <= 0) return ""; s = s || 1; var p = 0.5 + 0.5 * Math.abs(Math.sin(t * 12)); return op(k * p, G(x, y, s, '<path d="M-60 6 q-8 -10 0 -20 M-72 10 q-12 -16 0 -32 M60 6 q8 -10 0 -20 M72 10 q12 -16 0 -32" stroke="' + ORANGE + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>')); }

// ── العين من قدام: cx, cy النص. o.blink (0 مفتوحة، 1 مقفولة)، o.tw الرفة (0..1)، o.red احمرار، o.dry نشفان ──
function eyeF(cx, cy, o) {
  o = o || {}; var op_ = 1 - clamp(o.blink || 0), tw = o.tw || 0, g = "";
  var up = 34 * op_, dn = 28 * Math.max(0.15, op_);
  var alm = "M" + f(cx - 52) + " " + f(cy) + " Q" + f(cx) + " " + f(cy - up * 1.25) + " " + f(cx + 52) + " " + f(cy) + " Q" + f(cx) + " " + f(cy + dn * 1.05 - tw * 7) + " " + f(cx - 52) + " " + f(cy) + " Z";
  if (o.dark) g += E(cx, cy + 34, 48, 14, "#b89a9a", 0, ' opacity=".55"');
  g += '<path d="' + alm + '" fill="' + (o.red ? "#f6e2dc" : "#fbfaf4") + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var inner = circle(cx, cy - 2, 19, IRIS, false, 1.6) + circle(cx, cy - 2, 8.5, "#1e1a18", false, 0) + circle(cx + 6, cy - 8, 4, "#fff", false, 0);
  if (o.red) inner += '<path d="M' + f(cx - 48) + ' ' + f(cy + 2) + ' l14 -4 l6 6 M' + f(cx + 48) + ' ' + f(cy) + ' l-14 -5 l-5 7 M' + f(cx - 40) + ' ' + f(cy + 10) + ' l12 2" stroke="#d0574d" stroke-width="1.6" fill="none"/>';
  g += clipD(alm, inner);
  if (o.dry) g += op(o.dry, '<path d="M' + f(cx - 30) + ' ' + f(cy - 8) + ' l8 6 l-4 6 M' + f(cx + 28) + ' ' + f(cy + 6) + ' l8 -6 l6 4" stroke="#d0574d" stroke-width="1.6" fill="none"/>');
  // الجفن اللي فوق وخط الطية
  g += '<path d="M' + f(cx - 52) + ' ' + f(cy) + ' Q' + f(cx) + ' ' + f(cy - up * 1.25) + ' ' + f(cx + 52) + ' ' + f(cy) + '" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M' + f(cx - 46) + ' ' + f(cy - 12 - up * 0.3) + ' Q' + f(cx) + ' ' + f(cy - 26 - up * 0.9) + ' ' + f(cx + 48) + ' ' + f(cy - 12 - up * 0.3) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".55"/>';
  // الجفن اللي تحت: بيترفع وبينط مع الرفة
  g += '<path d="M' + f(cx - 44) + ' ' + f(cy + 24 - tw * 4) + ' Q' + f(cx - 6) + ' ' + f(cy + 44 - tw * 16) + ' ' + f(cx + 42) + ' ' + f(cy + 22 - tw * 4) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  if (tw > 0.05) g += E(cx - 4, cy + 34 - tw * 8, 26, 7 * tw, "#e8a98c", 0, ' opacity=".75"');
  return g;
}
// ── الوش الكبير من قدام (النص 320, 560) ──
// o: tw الرفة (0..1)، xr العضلة الحلقية (0..1)، hl الألياف اللي تحت بتنور، nerve العصب (0..1)، pulse نبضات العصب، blink، worry، smile، tired، red، dry، wrink تجاعيد الجبهة، calm
function faceF(t, o) {
  o = o || {}; var g = "", tw = o.tw || 0;
  var nb = (wrap(t * 0.33, 0, 1) < 0.035) ? 1 : 0, bl = Math.max(o.blink || 0, o.noBlink ? 0 : nb);
  g += shape("M20 1080 C40 920 170 880 250 868 L390 868 C470 880 600 920 620 1080 Z", SHIRT, true, 2.6) + '<path d="M262 868 L320 940 L378 868" fill="#44698c" stroke="' + INK + '" stroke-width="2.2"/>';
  g += R(266, 760, 108, 120, SKINB, 2.4) + '<path d="M266 800 Q320 830 374 800" stroke="' + SKINS + '" stroke-width="3" fill="none"/>';
  g += E(104, 540, 30, 56, SKINB, 2.4) + E(536, 540, 30, 56, SKINB, 2.4) + '<path d="M96 515 q14 20 4 46 M544 515 q-14 20 -4 46" stroke="' + SKINS + '" stroke-width="3" fill="none"/>';
  var FACE = "M320 248 C442 248 530 330 530 478 C530 640 468 762 320 800 C172 762 110 640 110 478 C110 330 198 248 320 248 Z";
  g += shape(FACE, SKINB, false, 2.8);
  g += '<path d="M150 600 Q170 700 250 760" stroke="' + SKINS + '" stroke-width="2" fill="none" opacity=".6"/><path d="M490 600 Q470 700 390 760" stroke="' + SKINS + '" stroke-width="2" fill="none" opacity=".6"/>';
  // الشعر
  g += shape("M112 476 C92 300 200 214 320 214 C452 214 552 300 528 476 C520 404 492 352 444 332 C384 348 262 350 200 330 C150 352 122 404 112 476 Z", HAIRC, false, 2.4) + '<path d="M210 250 q40 -10 90 6 M330 238 q60 -4 110 24" stroke="#4a423c" stroke-width="2.4" fill="none"/>';
  if (o.wrink) g += op(o.wrink, '<path d="M210 372 q55 -14 110 0 q55 14 110 0 M220 394 q50 -12 100 0 q50 12 100 0" stroke="' + SKINS + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  // الحواجب
  var w = o.worry ? 1 : 0;
  g += '<path d="M168 ' + f(428) + ' Q228 ' + f(402) + ' 286 ' + f(422 - w * 18) + '" stroke="' + HAIRC + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  g += '<path d="M354 ' + f(422 - w * 18) + ' Q412 ' + f(402) + ' 472 ' + f(428) + '" stroke="' + HAIRC + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
  // العضلة الحلقية حوالين العين اليمين (في الشاشة)
  var xr = clamp(o.xr || 0);
  if (xr > 0) {
    var ringD = "M" + (EX - 118) + " " + EY + " A118 94 0 1 0 " + (EX + 118) + " " + EY + " A118 94 0 1 0 " + (EX - 118) + " " + EY + " Z M" + (EX - 60) + " " + EY + " A60 34 0 1 1 " + (EX + 60) + " " + EY + " A60 34 0 1 1 " + (EX - 60) + " " + EY + " Z";
    var m = '<path d="' + ringD + '" fill="' + MUS + '" fill-rule="evenodd" stroke="' + INK + '" stroke-width="2.4"/>';
    for (var i = 1; i < 6; i++) { var rx = 60 + i * 10, ry = 34 + i * 10; m += '<ellipse cx="' + EX + '" cy="' + EY + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + MUSL + '" stroke-width="2.2"/>'; }
    if (o.hl) { var hp = 0.5 + 0.5 * Math.abs(Math.sin(t * 30)); for (var j = 1; j < 6; j++) { var rx2 = 60 + j * 10, ry2 = 34 + j * 10; m += '<path d="M' + f(EX - rx2 * 0.6) + ' ' + f(EY + ry2 * 0.8) + ' A' + rx2 + ' ' + ry2 + ' 0 0 0 ' + f(EX + rx2 * 0.6) + ' ' + f(EY + ry2 * 0.8) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(3 + 2 * hp) + '" opacity="' + f(o.hl * hp) + '"/>'; } }
    g += op(xr, m);
  }
  g += eyeF(230, EY, { blink: bl, red: o.red, dry: o.dry, dark: o.tired }) + eyeF(EX, EY, { blink: bl, tw: tw, red: o.red, dry: o.dry, dark: o.tired });
  if (tw > 0.05 && !o.noMarks) g += jumpMarks(EX, EY + 44, tw, t, 0.9);
  // المناخير والبُق
  g += '<path d="M318 500 L300 604 Q322 620 344 604" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if (o.smile) g += '<path d="M262 672 Q320 716 378 672" stroke="' + INK + '" stroke-width="3.4" fill="#b8434f" stroke-linejoin="round"/><path d="M276 678 Q320 690 364 678" stroke="#fff" stroke-width="5" fill="none"/>';
  else if (o.worry) g += '<path d="M282 690 Q320 674 358 690" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  else g += '<path d="M280 684 Q320 694 360 684" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  // العصب السابع: من قدام الودن لفروعه
  var nk = clamp(o.nerve || 0);
  if (nk > 0) {
    var N0 = [[548, 640], [522, 604]], B = [[[522, 604], [506, 540], [478, 430], [430, 400]], [[522, 604], [490, 560], [440, 552]], [[522, 604], [460, 640], [380, 650]], [[522, 604], [490, 700], [400, 744]]];
    g += drawPath(N0, nk * 2, 9, NERV);
    B.forEach(function (P, i) { g += drawPath(P, (nk - 0.4) / 0.5 - i * 0.05, 6, i === 1 && o.hlB ? ORANGE : NERV); });
    if (o.pulse) B.forEach(function (P, i) { g += flow(N0.concat(P.slice(1)), t, 2, "#fff7c0", o.pulse * (i === 1 ? 1.4 : 0.7), 5, 1, NERVD); });
  }
  return g;
}
// ── ألياف العضلة وطرف العصب (حوالين 0,0) ── o.tw الألياف اللي بتتنفض، o.pulse سرعة الإشارات، o.lab
function fibers(t, o) {
  o = o || {}; var g = "", twk = clamp(o.tw || 0), hot = o.hot || [1, 4];
  for (var i = 0; i < 6; i++) {
    var y = -100 + i * 40, isH = hot.indexOf(i) >= 0, j = isH ? twk * Math.sin(t * 34 + i) * 6 : 0, sq = isH ? 1 - twk * 0.12 * Math.abs(Math.sin(t * 34 + i)) : 1;
    var col = isH && twk > 0.1 ? "#e07a4f" : MUS;
    g += G(0, y + j, 1, '<g transform="scale(' + f(sq) + ' 1)">' + R(-200, -16, 400, 32, col, 2.4, 16) + '<path d="M-180 -6 H180 M-180 6 H180" stroke="' + MUSL + '" stroke-width="2" opacity=".8"/>' + (function () { var s = ""; for (var k = -180; k <= 180; k += 18) s += line(k, -12, k, 12, INK, 1, ' opacity=".25"'); return s; })() + '</g>');
    if (isH && twk > 0.1) g += jumpMarks(0, y + j - 4, twk, t + i, 2.4);
  }
  // طرف العصب جاي من فوق وبيلمس الأليفتين
  var P1 = [[40, -300], [30, -200], [10, -150], [-60, -70]], P2 = [[10, -150], [60, -100], [90, 60]];
  g += tube(P1, 12, NERV) + tube(P2, 9, NERV) + E(-60, -66, 16, 8, NERVD, 2) + E(90, 64, 16, 8, NERVD, 2);
  if (o.pulse) { g += flow(P1, t, 3, "#fff", o.pulse, 7, 1, NERVD) + flow([[40, -300], [30, -200], [10, -150], [60, -100], [90, 60]], t + 0.3, 3, "#fff", o.pulse, 7, 1, NERVD); }
  if (o.angry) { var a = 0.5 + 0.5 * Math.sin(t * 12); g += op(o.angry * a, '<path d="M-10 -250 l-22 14 l18 6 l-20 16 M70 -230 l20 10 l-16 8 l22 14" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
  return g;
}
// ── أدوات صغيرة ──
function phoneS(x, y, s, t, glow) { var g = R(-40, -76, 80, 152, "#2a2622", 3, 14) + R(-32, -64, 64, 124, glow ? "#dff1fb" : "#8aa4b0", 1.6, 6); if (glow) for (var i = 0; i < 4; i++) g += R(-24, -52 + i * 26, 48 - (i % 2) * 14, 12, "#9cc0d6", 0, 4); return G(x, y, s, g); }
function chair(x, y, s) { return G(x, y, s, R(-60, -10, 130, 18, WOOD, 2.4, 4) + R(-60, -170, 16, 170, WOOD, 2.2, 3) + R(-54, 8, 12, 110, WOOD, 2) + R(52, 8, 12, 110, WOOD, 2)); }
function desk(x, y, w) { return R(x, y, w, 22, "#c9a77a", 2.6, 4) + R(x + 14, y + 22, 18, FLR - y - 22, "#b38d5e", 2.2) + R(x + w - 32, y + 22, 18, FLR - y - 22, "#b38d5e", 2.2); }
function roomE(t, night) {
  var s = '<rect x="-600" y="-400" width="1840" height="1500" fill="' + (night ? "#3b4458" : WALLE) + '"/><rect x="-600" y="-400" width="1840" height="1500" fill="url(#grid)" opacity="' + (night ? ".15" : ".4") + '"/>';
  s += '<rect x="-600" y="' + FLR + '" width="1840" height="500" fill="' + (night ? "#5a5a66" : FLOORE) + '"/><rect x="-600" y="' + FLR + '" width="1840" height="500" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLR, 1240, FLR, INK, 3);
  return s;
}
function cup(x, y, s, t, col, label) { var g = shape("M-40 -60 L40 -60 L32 30 C30 40 -30 40 -32 30 Z", "#f8f2e4", false, 2.6) + '<path d="M40 -40 C70 -40 70 10 36 6" stroke="' + INK + '" stroke-width="6" fill="none"/>' + E(0, -60, 40, 9, col, 2.2); for (var i = 0; i < 3; i++) { var p = wrap(t * 0.6 + i / 3, 0, 1); g += op(1 - p, '<path d="M' + f(-18 + i * 18) + ' ' + f(-74 - p * 60) + ' q10 -12 0 -24 q-10 -12 0 -24" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); } if (label) g += T(label, 0, 90, 26, INK, 900); return G(x, y, s, g); }
function teaGlass(x, y, s, t) { var g = shape("M-30 -70 L30 -70 L24 40 L-24 40 Z", "#f6f3ea", false, 2.4) + clipD("M-30 -70 L30 -70 L24 40 L-24 40 Z", R(-40, -50 + Math.sin(t * 3) * 2, 80, 100, TEA, 0)) + R(-38, 40, 76, 10, "#e8e2d4", 2, 4); for (var i = 0; i < 2; i++) { var p = wrap(t * 0.6 + i / 2, 0, 1); g += op(1 - p, '<path d="M' + f(-8 + i * 16) + ' ' + f(-80 - p * 50) + ' q8 -10 0 -20 q-8 -10 0 -20" stroke="' + GREY + '" stroke-width="3" fill="none"/>'); } g += T("شاي", 0, 90, 26, INK, 900); return G(x, y, s, g); }
function canE(x, y, s, t) { return G(x, y, s, R(-30, -80, 60, 130, CAN, 2.6, 10) + E(0, -80, 30, 8, "#b9bcc0", 2) + '<path d="M-8 -50 L6 -50 L-4 -20 L10 -20 L-10 20 L-2 -8 L-14 -8 Z" fill="' + NERV + '" stroke="' + INK + '" stroke-width="1.6"/>' + T("طاقة", 0, 90, 26, INK, 900), Math.sin(t * 2) * 3); }
function bed(x, y, s) { return G(x, y, s, R(-260, -70, 520, 70, "#7f9fb6", 2.6, 8) + R(-280, -150, 24, 200, WOOD, 2.4, 4) + R(256, -110, 24, 160, WOOD, 2.4, 4) + R(-250, -110, 130, 44, "#f4f1ea", 2.2, 18)); }
function syringe(x, y, s, rot, push, fill) { var pz = clamp(push || 0); return G(x, y, s, line(0, 0, 70, 0, "#9aa1a6", 3) + R(70, -14, 130, 28, "#eef5f8", 2.4, 4) + R(70 + 130 * pz, -11, 130 * (1 - pz), 22, fill || "#cfe3ee", 0) + R(200, -20, 10, 40, "#b9bcc0", 2) + R(210 - 0 + 0, -5, 60 - 0, 10, "#b9bcc0", 2) + R(270, -18, 10, 36, "#b9bcc0", 2) + (function () { var s2 = ""; for (var i = 0; i < 5; i++) s2 += line(90 + i * 22, -14, 90 + i * 22, -4, INK, 1.4); return s2; })(), rot || 0); }
function calE(x, y, s, n, marks, t, fade) {
  var g = card(-170, -150, 340, 300, "#fbfaf2") + R(-170, -150, 340, 56, "#c8323a", 2.6, 14) + R(-170, -110, 340, 16, "#c8323a", 0) + T("الأسبوع ده", 0, -110, 26, "#fff", 900);
  for (var i = 0; i < 7; i++) { var cx = -130 + (i % 4) * 86, cy = -40 + Math.floor(i / 4) * 100; g += R(cx - 34, cy - 34, 68, 68, "#f3ecdc", 1.8, 8) + T(ar(i + 1), cx, cy + 10, 26, INK, 800); if (i < n) { var k = marks[i] * (1 - (fade || 0) * (i / 6)); if (k > 0.05) g += op(k, G(cx, cy - 2, 0.32, eyeF(0, 0, { tw: twv(t + i) }))); } }
  return G(x, y, s, g);
}
function brainIcon(x, y, s) { return G(x, y, s, shape("M-60 10 C-80 -10 -70 -50 -40 -54 C-30 -76 0 -76 10 -60 C30 -76 66 -64 64 -36 C84 -20 80 16 56 24 C52 44 20 50 6 38 C-10 52 -46 44 -46 26 C-58 26 -64 18 -60 10 Z", BRAINC, true, 2.6) + '<path d="M-40 -20 q14 -10 24 4 q10 12 24 -2 M-20 10 q14 -8 28 4" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".6"/>'); }
function stressCloud(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) g += circle(-60 + i * 30, Math.sin(i * 2) * 10, 34, "#7f8794", false, 2.4); g += G(0, 40, 1, '<path d="M-4 0 L-16 30 L0 30 L-10 60 L18 18 L2 18 L12 0 Z" fill="' + NERV + '" stroke="' + INK + '" stroke-width="2"/>'); return G(x, y + Math.sin(t * 2) * 4, s, g); }
function bigCount(x, y, n, unit, k, col) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-120, -80, 240, 160) + T(n, 0, 20, 70, col || ORANGE, 900) + T(unit, 0, 62, 24, INK, 800)); }
function personSit(x, o, tgt) { var P = lerpPose(POSE.SIT, POSE.SIT, 0), y = FLR - 94; if (tgt) P = ik(x, y, ZS, P, tgt); return { svg: person(x, y, ZS, P, o || {}), y: y, P: P }; }

// ── ستتين جداد لمشهد ٢ (من الجنب، وشهم لليمين، الرجلين عند y = 0) ──
// woman1: طرحة نبيتي، عباية زيتوني طويلة بكمام كريمي، وماسكة كوباية شاي
function woman1(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.5, g = "", HJ = "#8e3b4a", HJD = "#6e2c38", AB = "#6f7a3a", ABD = "#58612d";
  g += E(-14, -6, 26, 9, "#4a3426", 2) + E(26, -6, 28, 9, "#4a3426", 2);
  var u = "";
  u += limb3([[-8, -392], [-20, -300], [-10, -226]], ABD, 24) + R(-20, -238, 22, 16, "#f1e6d0", 2, 4) + circle(-10, -218, 10, SKINB, false, 1.8);
  u += shape("M-30 -404 Q2 -418 32 -404 L54 -20 Q4 -8 -50 -20 Z", AB, true, 2.6) + line(4, -380, 6, -30, INK, 1.4, ' opacity=".4"');
  // الراس والطرحة
  u += shape("M-44 -460 C-56 -520 -8 -556 34 -530 C58 -512 60 -470 50 -440 C60 -420 54 -394 30 -386 L-38 -380 C-52 -400 -50 -430 -44 -460 Z", HJ, true, 2.4);
  u += shape("M8 -514 C34 -516 46 -494 44 -470 C44 -452 34 -436 16 -436 C4 -436 -2 -450 -2 -470 C-2 -494 0 -512 8 -514 Z", SKINS, false, 2.2);
  u += '<path d="M44 -480 q8 6 2 13" fill="' + SKINS + '" stroke="' + INK + '" stroke-width="2"/>';
  u += '<path d="M6 -516 C-8 -500 -10 -460 4 -436 C14 -426 34 -428 44 -440" stroke="' + HJD + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  u += E(28, -484, 3.6, 4.4, INK, 0) + line(20, -498, 38, -500, "#3a2418", 2.6);
  var m = o.talk ? Math.abs(Math.sin(t * 9)) : 0;
  u += o.talk ? E(32, -457, 5, 2 + 4 * m, "#7a3a33", 1.4) : '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  // الدراع اللي قدام ماسك كوباية شاي
  u += limb3([[14, -392], [40, -318], [76, -330]], AB, 24) + R(66, -340, 22, 16, "#f1e6d0", 2, 4) + circle(92, -332, 10, SKINS, false, 2);
  u += G(100, -352, 0.32, teaGlass(0, 0, 1, t).replace(/<text[^>]*>شاي<\/text>/, ""));
  g += '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// woman2: شعر كيرلي قصير بني محمر، نضارة، كارديجان مرجاني فوق بلوزة بيضا، جيبة كحلي، وشنطة على كتفها
function woman2(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.4 + 1) * 1.5, g = "", CD = "#e07a5f", CDD = "#c0604a", SK = "#2f3d5c", HR = "#8a4a2a", HRD = "#6a361e";
  g += limb3([[-10, -130], [-14, -14]], "#e9b896", 16) + shape("M-26 -14 C-28 -2 4 -2 8 -8 L0 -14 Z", "#2a2622", false, 2);
  g += limb3([[8, -130], [12, -14]], SKINB, 16) + shape("M0 -14 C-2 -2 32 0 34 -8 L26 -14 Z", "#2a2622", false, 2);
  var u = "";
  u += limb3([[-8, -392], [-14, -300], [-4, -236]], CDD, 22) + circle(-4, -228, 10, SKINB, false, 1.8);
  u += shape("M-34 -256 L38 -256 L48 -120 L-44 -120 Z", SK, true, 2.4);
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -250 Q2 -240 -34 -250 Z", "#f8f5ee", false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L4 -320 L10 -230 Q-14 -222 -40 -230 L-38 -300 Z", CD, true, 2.4) + shape("M22 -398 Q30 -404 36 -396 L42 -232 Q34 -228 26 -230 L22 -300 Z", CDD, true, 2.2);
  u += '<path d="M-20 -400 C-40 -340 -50 -300 -44 -250" stroke="#7a4a2a" stroke-width="5" fill="none"/>' + R(-64, -262, 40, 52, "#b07a45", 2.4, 8);
  u += R(-7, -440, 16, 30, SKINB, 2) + circle(6, -476, 36, SKINB, false, 2.4) + '<path d="M40 -480 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // شعر كيرلي
  var C = [[-30, -500], [-14, -516], [6, -520], [20, -516], [-36, -478], [-34, -456], [-26, -436], [-40, -500], [32, -506]];
  C.forEach(function (q, i) { u += circle(q[0], q[1], (q[0] > 25 ? 10 : 15 + (i % 3) * 2), i % 2 ? HR : HRD, false, 1.6); });
  u += circle(-4, -462, 7, SKINB, false, 1.6) + circle(-4, -450, 3.5, "#e8c66a", false, 1.1);
  u += circle(26, -480, 3.6, INK, false, 0) + '<circle cx="26" cy="-480" r="10" fill="none" stroke="' + INK + '" stroke-width="2.2"/><path d="M16 -482 L-4 -476" stroke="' + INK + '" stroke-width="2"/>' + line(16, -496, 34, -497, HRD, 2.6);
  var m = o.talk ? Math.abs(Math.sin(t * 9 + 1)) : 0;
  u += o.talk ? E(30, -455, 5, 2 + 4 * m, "#7a3a33", 1.4) : '<path d="M22 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  u += limb3([[14, -392], [30, -320], [66, -300]], CD, 22) + circle(72, -298, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══════════════ المشاهد ══════════════
// 0: زيزو قاعد على المكتب بيبص في الموبايل، ودايرة تكبير على عينه بترف
shot(0, camMove([330, 600, 1.1], [320, 560, 1.0]), function (u, d, t) {
  // الإيد مرفوعة قدام الوش والموبايل جواها، والصباع الكبير على الشاشة
  var x = 250, y = FLR - 94, P = ik(x, y, ZS, POSE.SIT, [372 + Math.sin(t * 1.5) * 3, 600]), W = jw(x, y, ZS, P, "W1");
  var s = roomE(t) + chair(232, FLR - 80, 1) + desk(340, 690, 260) + person(x, y, ZS, P, { mouth: 0 });
  s += G(W[0] + 22, W[1] - 26, 0.5, phoneS(0, 0, 1, t, 1), 12);
  s += G(W[0], W[1], 1, '<path d="M-6 -14 C4 -22 22 -20 26 -8 C30 6 22 22 8 22 C-4 22 -12 12 -12 0 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M14 -18 C18 -34 34 -40 40 -30" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M14 -18 C18 -34 34 -40 40 -30" stroke="' + SKINB + '" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M4 0 h16 M4 8 h14" stroke="' + INK + '" stroke-width="1.4" opacity=".45"/>');
  s += inset(430, 330, 150, G(0, 0, 1.7, G(-EX, -EY - 20, 1, faceF(t, { tw: twv(t), noBlink: 1 }))), (u - 0.5) / 0.5);
  s += line(330, 470, 300, 520, INK, 2, ' stroke-dasharray="6 6"');
  return s;
});
// 1: الوش الكبير، والجفن اللي تحت بينط
shot(1, camMove([360, 520, 1.15], [400, 500, 1.6]), function (u, d, t) {
  return paper() + faceF(t, { tw: twv(t) * 1.2, worry: u > 1.5 }) + tag("بينط!", 520, 640, (u - 1.2) / 0.4, ORANGE, 30);
});
// 2: ستتين بيتكلموا «حد بيجيب في سيرتك»، وبعدين ✗ وعلامة استفهام
shot(2, camMove([320, 580, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = roomE(t) + woman1(150, FLR, 1.15, t, { talk: u < 1.9 && Math.sin(t * 1.2) > 0 }) + flip(490, woman2(490, FLR, 1.15, t, { talk: u < 1.9 && Math.sin(t * 1.2) <= 0 }));
  s += bubble("حد بيجيب في سيرتك!", 320, 220, (u - 0.3) / 0.4, 30, -80);
  s += crossMark(320, 220, 1.4, (u - 1.9) / 0.4) + qMark(320, 430, (u - 2.3) / 0.4, t, 0.9);
  return s;
});
// 3: الجلد بيبقى شفاف وتبان العضلة الحلقية حوالين العين
shot(3, camMove([380, 520, 1.3], [EX, EY + 10, 2.05]), function (u, d, t) {
  var xr = ease((u - 0.3) / 1.0);
  return paper() + faceF(t, { tw: twv(t) * 0.6, xr: xr, noMarks: 1 }) + label(EX - 70, EY + 70, EX - 20, EY + 175, "", OLIVE, (u - 1.6) / 0.8) + G(EX - 20, EY + 200, 0.62, tag("العضلة الدائرية للعين", 0, 0, (u - 1.9) / 0.4, OLIVE, 30));
});
// 4: العين بترمش والعضلة بتنقبض، وعداد الرمشات
shot(4, camMove([EX, EY + 10, 2.05], [EX - 20, EY + 30, 1.85]), function (u, d, t) {
  var b = Math.max(0, Math.sin(t * 5)) > 0.85 ? 1 : 0, s = paper() + faceF(t, { xr: 1, blink: b, noBlink: 1, hl: b * 0.8 });
  s += G(EX - 20, EY + 210, 0.55, bigCount(0, 0, "١٥ لـ٢٠", "رمشة في الدقيقة", (u - 0.6) / 0.4));
  return s;
});
// 5: العصب السابع بينور من قدام الودن لحد العين
shot(5, camMove([EX, EY + 20, 1.7], [420, 560, 1.2]), function (u, d, t) {
  var nk = ease((u - 0.3) / 1.6);
  return paper() + faceF(t, { xr: 1, nerve: nk, pulse: u > 1.8 ? 0.5 : 0, hlB: u > 2.4 }) + label(546, 636, 470, 820, "", NERVD, (u - 1.6) / 0.8) + tag("العصب السابع", 400, 850, (u - 2.0) / 0.4, NERVD, 30);
});
// 6: دايرة تكبير على الألياف: أليفتين بيتنفضوا لوحدهم، والمخ عليه ✗
shot(6, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + G(320, 640, 1, fibers(t, { tw: ease((u - 1.0) / 0.5) }));
  s += label(200, 580, 150, 400, "", OLIVE, (u - 0.4) / 0.6) + tag("ألياف العضلة", 150, 370, (u - 0.8) / 0.4, OLIVE, 28);
  s += G(480, 300, 1, brainIcon(0, 0, 0.9)) + crossMark(480, 300, 1.2, (u - 2.6) / 0.4) + tag("المخ مطلبش", 480, 410, (u - 3.0) / 0.4, ORANGE, 22);
  return s;
});
// 7: طرف العصب متهيّج والإشارات ماشية ورا بعض، والألياف بتنط مع كل إشارة
shot(7, camMove([320, 520, 1.08], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + G(320, 640, 1, fibers(t, { tw: 1, pulse: 0.9, angry: ease((u - 0.2) / 0.5) }));
  s += tag("متهيّج", 160, 330, (u - 0.6) / 0.4, ORANGE, 26) + tag("إشارات", 500, 330, (u - 1.6) / 0.4, BLUE, 26);
  return s;
});
// 8: قطاع الجلد: تحت العين رفيع والنطّة بتبان، في الخد تخين والنطّة مستخبية
shot(8, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var j = twv(t) * 14, s = paper();
  s += card(40, 300, 260, 460) + T("تحت العين", 170, 350, 28, INK, 900) + card(340, 300, 260, 460) + T("الخد", 470, 350, 28, INK, 900);
  // تحت العين: جلد رفيع فوق العضلة
  s += clipD("M40 380 H300 V760 H40 Z", R(40, 600, 260, 160, MUS, 2.4) + '<path d="M40 ' + f(560 - j) + ' Q170 ' + f(540 - j * 2.2) + ' 300 ' + f(560 - j) + ' L300 600 L40 600 Z" fill="' + MUS + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M40 ' + f(548 - j) + ' Q170 ' + f(528 - j * 2.2) + ' 300 ' + f(548 - j) + ' L300 ' + f(562 - j) + ' Q170 ' + f(542 - j * 2.2) + ' 40 ' + f(562 - j) + ' Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>');
  s += jumpMarks(170, 505 - j * 2, twv(t) * 1.4, t, 1);
  // الخد: جلد ودهن تخان
  s += clipD("M340 380 H600 V760 H340 Z", R(340, 640, 260, 120, MUS, 2.4) + R(340, 520, 260, 120, "#f3dc9a", 2.2) + '<rect x="340" y="520" width="260" height="120" fill="url(#hatch)" opacity=".4"/>' + R(340, 470, 260, 50, SKINB, 2.2));
  s += tag("رفيع جدًا", 170, 830, (u - 0.6) / 0.4, ORANGE, 28) + tag("تخين", 470, 830, (u - 1.6) / 0.4, OLIVE, 28);
  return s;
});
// 9: كارت باسم «ميوكيميا الجفن» جنب الوش
shot(9, camMove([380, 540, 1.3], [380, 540, 1.4]), function (u, d, t) {
  return paper() + faceF(t, { tw: twv(t) }) + G(320, 860, pop((u - 0.3) / 0.4), card(-220, -60, 440, 120) + T("ميوكيميا الجفن", 0, 14, 40, BLUE, 900) + T("Eyelid Myokymia", 0, 48, 20, GREY, 700));
});
// 10: بالليل، زيزو صاحي في السرير والساعة ٣ الفجر
shot(10, camMove([330, 640, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = roomE(t, 1) + R(390, 220, 170, 190, "#1d2433", 3, 6) + circle(500, 280, 30, "#f4e6b0", false, 2) + circle(512, 270, 26, "#1d2433", false, 0) + line(475, 220, 475, 410, INK, 3);
  s += bed(320, FLR - 40, 1);
  var P = lerpPose(POSE.LIE, POSE.LIE, 0), y = FLR - 110 - 14 * ZS * 0.5;
  s += person(400, y, 2.2, P, { eyes: 1 }) + R(250, y - 40, 300, 60, "#b5cbe0", 2.4, 20) + inset(200, 560, 0, "", 0);
  s += clockC(150, 330, 80, 0.25, t, BLUE) + numBox("٣ الفجر", 150, 450, (u - 0.4) / 0.4, 22);
  return s;
});
// 11: التوتر: سحابة فوق راس زيزو، وهرمونات ماشية للعصب
shot(11, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var y = zStandY(FLR, ZS), s = roomE(t) + person(170, y, ZS, POSE.TENSE, { mouth: 1 });
  s += stressCloud(190, 300, 1, t);
  var P = [[220, 470], [330, 470], [420, 560]];
  s += op(ease((u - 0.6) / 0.4), flow(P, t, 6, "#d0574d", 0.6, 9, 1, INK)) + G(500, 620, 0.55, fibers(t, { tw: ease((u - 1.0) / 0.4), angry: 1 }));
  s += tag("هرمونات", 330, 420, (u - 0.8) / 0.4, BLUE, 24);
  return s;
});
// 12: قهوة وشاي وطاقة، والكافيين بيسرّع الإشارات في العصب
shot(12, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += pbub(140, 380, (u - 0.2) / 0.4, cup(0, 0, 1, t, COFFEE, "قهوة")) + pbub(320, 380, (u - 0.6) / 0.4, teaGlass(0, 0, 1, t)) + pbub(500, 390, (u - 1.0) / 0.4, canE(0, 0, 1, t));
  var sp = 0.4 + 1.2 * ease((u - 1.8) / 1.0);
  s += G(320, 760, 0.6, fibers(t, { tw: 1, pulse: sp })) + tag("أسرع", 520, 640, (u - 2.4) / 0.4, ORANGE, 26) + arrows(t, 140, 480, 300, 640, 3, "#8a5a3a", 20);
  return s;
});
// 13: عدّاد الرمش بيقل للنص قدام الشاشة، والعين بتنشف
shot(13, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + card(30, 240, 270, 520) + card(340, 240, 270, 520);
  s += G(165, 420, 0.8, eyeF(0, 0, { blink: Math.max(0, Math.sin(t * 5)) > 0.9 ? 1 : 0 })) + T("عادي", 165, 300, 28, INK, 900) + G(165, 620, 0.5, bigCount(0, 0, ar(16), "في الدقيقة", (u - 0.3) / 0.4, OLIVE));
  var dry = ease((u - 2.4) / 1.0);
  s += phoneS(560, 380, 0.4, t, 1) + G(475, 480, 0.8, eyeF(0, 0, { blink: Math.max(0, Math.sin(t * 2.5)) > 0.97 ? 1 : 0, red: dry > 0.4, dry: dry })) + T("قدام الشاشة", 475, 290, 24, INK, 900);
  s += G(475, 640, 0.5, bigCount(0, 0, ar(counter(u, 1.0, 2.2, 16, 8)), "في الدقيقة", (u - 0.9) / 0.4, ORANGE)) + tag("للنص", 320, 860, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 14: الوش مبتسم، وعلامة ✓ خضرا
shot(14, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  return paper() + faceF(t, { tw: twv(t) * 0.4, smile: 1 }) + check(500, 300, (u - 0.6) / 0.4) + tag("مش خطيرة", 320, 900, (u - 1.2) / 0.4, OLIVE, 28);
});
// 15: نتيجة أيام عليها رفة، وبعدين بتختفي لوحدها
shot(15, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var marks = [1, 1, 0.8, 0.6, 0, 0, 0];
  var s = paper() + bigCount(160, 260, "ثواني", "وتروح", (u - 0.1) / 0.4, ORANGE) + G(320, 600, 1.1, calE(0, 0, 1, 7, marks.map(function (m, i) { return u > 0.8 + i * 0.25 ? m : 0; }), t, ease((u - 3.0) / 1.0)));
  s += tag("بتختفي لوحدها", 320, 880, (u - 3.4) / 0.4, OLIVE, 26);
  return s;
});
// 16: تلات نصايح بتظهر ورا بعض: سرير، قهوة عليها ✗، وشاشة مقفولة
shot(16, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 330, (u - 0.1) / 0.4, G(0, 0, 1.3, card(-150, -100, 300, 200) + G(0, 40, 0.42, bed(0, 0, 1)) + zzz(60, -20, t, 1) + T("نام كويس", 0, 90, 26, INK, 900)));
  s += pbub(170, 700, (u - 1.0) / 0.4, G(0, 0, 1.12, card(-130, -110, 260, 220) + cup(0, 0, 0.8, t, COFFEE) + crossMark(0, -10, 0.8, 1) + T("قلّل الكافيين", 0, 96, 24, INK, 900)));
  s += pbub(470, 700, (u - 2.0) / 0.4, G(0, 0, 1.12, card(-130, -110, 260, 220) + R(-70, -70, 140, 100, "#2a2622", 2.6, 8) + R(-60, -60, 120, 80, "#3a4458", 0, 4) + zzz(20, -20, t, 1, "#fff") + T("ريّح عينك", 0, 96, 24, INK, 900)));
  return s;
});
// 17: تلات علامات خطر، وبعدين فكري الدكتور
shot(17, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper(), dk = ease((u - 4.6) / 0.6), sh = 1 - 0.25 * dk;
  s += G(0, 0, 1, pbub(170, 290, (u - 0.2) / 0.4, G(0, 0, 1.15 * sh, card(-125, -110, 250, 220) + G(0, -14, 0.42, calE(0, 0, 1, 0, [], t)) + T("أكتر من كام أسبوع", 0, 92, 20, BLD, 900))));
  s += pbub(470, 290, (u - 1.6) / 0.4, G(0, 0, 1.15 * sh, card(-125, -110, 250, 220) + G(0, -10, 1.3, eyeF(0, 0, { blink: 1 })) + T("بتقفل خالص", 0, 92, 22, BLD, 900)));
  s += pbub(dk > 0 ? lerp(320, 170, dk) : 320, 600, (u - 3.0) / 0.4, G(0, 0, 1.15 * sh, card(-125, -120, 250, 240) + G(0, -14, 0.32, G(-320, -540, 1, faceF(t, { tw: twv(t) }))) + shake(0, -14, 0.6, t) + T("الوش كله بيرتعش", 0, 104, 20, BLD, 900)));
  if (dk > 0) { var y = zStandY(FLR, ZS); s += op(dk, person(480, y, ZS, POSE.STAND, { who: "fikri", coat: 1, flip: 1 })) + tag("روح لدكتور", 470, 960, (u - 5.0) / 0.4, ORANGE, 26); }
  return s;
});
var BLD = "#c0392b";
// 18: الجبهة فيها تجاعيد، وسرنجة بوتوكس
shot(18, camMove([320, 420, 1.35], [320, 440, 1.25]), function (u, d, t) {
  var wr = 1 - ease((u - 1.8) / 0.8);
  return paper() + faceF(t, { wrink: wr }) + syringe(560, 300, 1, 160, ease((u - 1.2) / 0.8)) + tag("بوتوكس", 200, 230, (u - 0.4) / 0.4, BLUE, 28);
});
// 19: ختم ١٩٨٩، والحقنة جنب الجفن، والرفة بتهدى
shot(19, camMove([EX, EY + 40, 1.5], [360, 540, 1.15]), function (u, d, t) {
  var calm = ease((u - 3.2) / 1.2), s = paper() + faceF(t, { tw: twv(t) * 1.2 * (1 - calm), smile: calm > 0.8 });
  s += syringe(590, 640, 0.8, 200, ease((u - 2.4) / 0.8));
  s += G(300, 300, pop((u - 0.8) / 0.4), G(0, 0, 0.9, '<rect x="-120" y="-50" width="240" height="100" rx="12" fill="none" stroke="' + BLD + '" stroke-width="6"/>' + T("١٩٨٩", 0, 24, 60, BLD, 900), -10));
  s += tag("تقلّص الجفون", 320, 880, (u - 4.6) / 0.4, OLIVE, 26);
  return s;
});
// 20: مشهد المتابعة: كارت الصفحة، لايك، والإيد تدوس «متابعة»
shot(20, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
