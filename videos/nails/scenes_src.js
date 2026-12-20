// اوعي تسيبي ضوافر ابنك الرضيع تكبر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: إيد البيبي من قريب bigHand() (الضوافر بتطول/بتتقص/مبرد/جوانتي)، وش البيبي من قدام faceF()، قطاع الجلد skinSec()، رجل من فوق footTop()، الرحم womb()، والأوضة بالست الجديدة mama4() والبيبي الجديد.

// ── البيبي الجديد: شعر أشقر فاتح بخصلة ملفوفة فوق، وبيبي مرجاني بياقة كريمي ──
ONES = "#ec8f7a"; ONESD = "#cf705c"; ONES2 = "#ec8f7a"; ONES2D = "#cf705c"; HAIRB = "#c8914a"; DIAP = "#fbf6ea";
var FATC = "#f3d77a", NAIL = "#f7e1dc", NAILE = "#fdf8f1", SKINA = "#d9a184", SKINAD = "#c08468", GERM = "#7aa64a", GERM2 = "#b0577a", MITT = "#a9cfe0", MITTD = "#86b3c8", STEELC = "#b9bcc0";
function curl(x, y, s) { return G(x, y, s, '<path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + HAIRB + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 0 C-4 -16 14 -22 18 -10 C21 -1 10 4 6 -3" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".5"/>'); }
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-38 -16 C-36 -44 4 -54 28 -40 C14 -42 -2 -40 -14 -32 C-24 -26 -32 -20 -38 -16 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>' + curl(-2, -46, 1.1);
  g += circle(24, 16, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".75"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 5.5, 7 * bl, INK, 0) + circle(25.5, -10.5, 2, "#fff", false, 0); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="#c4535a" stroke-linecap="round"/>';
  else if (o.oh) g += E(32, 22, 5, 6, "#7a3a30", 1.6);
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -22, 30, -16, INK, 2.2);
  if (o.scr) g += op(o.scr, '<path d="M8 4 l16 10 M4 12 l14 9" stroke="' + BLOOD + '" stroke-width="2.4" stroke-linecap="round"/>');
  // الياقة الكريمي
  return g;
}
babyF = (function (old) { return function (o, t) { return old(o, t) + curl(-2, -32, 0.8); }; })(babyF);

// ── وش البيبي من قدام (نص الوش 0,0، نص القطر 150) ──
// o: sleep, cry, smile, oh, scr 0..1 (خربوشة على الخد)، eye 0..1 (خربوشة جنب العين)، suck (صباع في بقه)، red 0..1 (التهاب)
function faceF(x, y, s, t, o) {
  o = o || {}; var g = "", bl = Math.abs(Math.sin(t * 0.8)) > 0.975 ? 0.15 : 1;
  g += shape("M-110 150 C-100 200 100 200 110 150 L120 260 L-120 260 Z", ONES, true, 2.6) + shape("M-60 160 C-30 200 30 200 60 160 C40 176 -40 176 -60 160 Z", "#fbf1e2", false, 2);
  g += E(-150, 10, 26, 34, SKINB, 2.4) + E(150, 10, 26, 34, SKINB, 2.4) + '<path d="M-156 0 q10 10 0 22 M156 0 q-10 10 0 22" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += E(0, 0, 152, 160, SKINB, 3);
  g += '<path d="M-126 -76 C-110 -150 90 -170 130 -80 C96 -118 40 -130 -6 -122 C-60 -116 -100 -98 -126 -76 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="2"/>' + curl(-6, -136, 2.4);
  g += E(-88, 52, 30, 20, BLUSH, 0, ' opacity=".55"') + E(88, 52, 30, 20, BLUSH, 0, ' opacity=".55"');
  if (o.sleep) g += '<path d="M-74 -6 q22 16 44 0 M30 -6 q22 16 44 0" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if (o.cry) g += '<path d="M-76 -10 l40 8 M76 -10 l-40 8" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + op(0.8, dropS(-60, 30 + (t * 40) % 40, 0.4, "#bfe0ec") + dropS(60, 30 + (t * 40 + 20) % 40, 0.4, "#bfe0ec"));
  else g += E(-52, -6, 15, 19 * bl, INK, 0) + circle(-47, -12, 5, "#fff", false, 0) + E(52, -6, 15, 19 * bl, INK, 0) + circle(57, -12, 5, "#fff", false, 0) + '<path d="M-72 -38 q20 -10 38 -2 M34 -40 q20 -8 38 2" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-10 30 q10 10 20 0" stroke="' + SKINS + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  if (o.cry) g += E(0, 92, 30, 20 + 6 * Math.abs(Math.sin(t * 8)), "#7a3a30", 2.4);
  else if (o.suck) g += E(0, 86, 18, 16, "#c4535a", 2);
  else if (o.oh) g += E(0, 88, 14, 17, "#7a3a30", 2.2);
  else if (o.smile) g += '<path d="M-30 78 q30 30 60 0" stroke="' + INK + '" stroke-width="3" fill="#c4535a" stroke-linecap="round"/>';
  else g += '<path d="M-18 86 q18 10 36 0" stroke="#b8434f" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if ((o.red || 0) > 0) g += op(o.red * (0.6 + 0.3 * Math.sin(t * 5)), E(84, 50, 54, 36, "#e8735e", 0, ' opacity=".55"'));
  if ((o.scr || 0) > 0) { var k = clamp(o.scr); g += '<path d="M60 22 l' + f(56 * k) + ' ' + f(40 * k) + ' M50 42 l' + f(52 * k) + ' ' + f(36 * k) + ' M58 64 l' + f(40 * k) + ' ' + f(26 * k) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  if ((o.eye || 0) > 0) { var e = clamp(o.eye); g += '<path d="M78 -30 l' + f(30 * e) + ' ' + f(30 * e) + '" stroke="' + BLOOD + '" stroke-width="4" stroke-linecap="round"/>'; }
  return G(x, y, s, g);
}

// ── إيد البيبي من قريب (ضهر الإيد، الرسغ عند 0,0، الصوابع لفوق) ──
// o: len 0..1 (طول الضفر الزيادة)، sharp (طرف مسنن)، round (قص مدوّر)، dirt 0..1، mitt 0..1، press (صباع الأم بيدوس طرف صباع)، glow (لمعة على الأطراف)، hl رقم الصباع المنوّر
var FING = [[-70, -150, -268, 34, -12], [-24, -168, -318, 36, -3], [22, -166, -310, 36, 4], [64, -150, -262, 32, 12]];
function fingerTip(F) { var a = F[4] * Math.PI / 180, h = F[1] - F[2]; return [F[0] + Math.sin(a) * h, F[1] - Math.cos(a) * h]; }
function bigHand(x, y, s, t, o) {
  o = o || {}; var g = "", len = clamp(o.len || 0), wig = o.still ? 0 : Math.sin(t * 2.4);
  // الكم
  g += shape("M-92 60 L-86 -30 C-40 -44 40 -44 86 -30 L92 60 Z", ONES, true, 2.6) + '<path d="M-88 -26 C-40 -40 40 -40 88 -26" stroke="#fbf1e2" stroke-width="10" fill="none"/>';
  var hand = "";
  // الإيد
  hand += shape("M-84 -40 C-110 -80 -104 -150 -84 -176 C-40 -196 50 -196 84 -176 C104 -150 100 -80 80 -40 C40 -24 -40 -24 -84 -40 Z", SKINB, false, 3);
  // الصباع الكبير ناحية الشمال
  hand += G(-80, -84, 1, shape("M0 0 C-22 -6 -60 -30 -66 -60 C-70 -80 -50 -86 -38 -74 C-24 -60 -10 -40 10 -30 Z", SKINB, false, 3) + nailAt(-52, -70, 22, 24, len, o, -40, 4, t), 0);
  for (var i = 0; i < 4; i++) {
    var F = FING[i], rot = F[4] + (o.still ? 0 : Math.sin(t * 2 + i) * 2), w = F[3], h = F[1] - F[2];
    var fg = '<path d="M' + f(-w / 2) + ' 10 L' + f(-w / 2) + ' ' + f(-h + w / 2) + ' A' + f(w / 2) + ' ' + f(w / 2) + ' 0 0 1 ' + f(w / 2) + ' ' + f(-h + w / 2) + ' L' + f(w / 2) + ' 10 Z" fill="' + (o.hl === i ? "#f6d2b8" : SKINB) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    fg += '<path d="M' + f(-w * 0.3) + ' ' + f(-h * 0.45) + ' q' + f(w * 0.3) + ' 6 ' + f(w * 0.6) + ' 0 M' + f(-w * 0.3) + ' ' + f(-h * 0.25) + ' q' + f(w * 0.3) + ' 5 ' + f(w * 0.6) + ' 0" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';
    fg += nailAt(0, -h + 26, w * 0.72, 34, len, o, 0, i, t);
    hand += G(F[0], F[1], 1, fg, rot);
  }
  hand += '<path d="M-40 -60 q8 -6 16 0 M0 -64 q8 -6 16 0 M38 -60 q8 -6 16 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += G(0, 0, 1, hand, wig * 2);
  if ((o.mitt || 0) > 0) { var m = clamp(o.mitt), dy = (1 - m) * 380; g += '<g transform="translate(0 ' + f(dy) + ')" opacity="' + f(Math.min(1, m * 3)) + '">' + shape("M-104 -20 C-140 -150 -110 -320 0 -340 C110 -330 140 -160 104 -20 Z", MITT, true, 3) + R(-108, -40, 216, 50, MITTD, 2.6, 14) + line(-90, -28, 90, -28, "#fff", 2, ' opacity=".7"') + line(-90, -14, 90, -14, "#fff", 2, ' opacity=".7"') + heart(0, -200, 1.2, "#f2c14e") + '</g>'; }
  return G(x, y, s, g);
}
// ضفر على طرف صباع: (x, yTop) فوق الضفر، len الطول الزيادة
function nailAt(x, y, w, h, len, o, rot, i, t) {
  var g = "", ext = len * 30, r = w / 2;
  if (ext > 0.5) {
    var tip = o.sharp ? ' L' + f(x + r * 0.5) + ' ' + f(y - ext * 0.8) + ' L' + f(x + r * 0.2) + ' ' + f(y - ext) + ' L' + f(x - r * 0.1) + ' ' + f(y - ext * 0.75) + ' L' + f(x - r * 0.45) + ' ' + f(y - ext * 0.95) : ' C' + f(x + r * 0.9) + ' ' + f(y - ext * 1.25) + ' ' + f(x - r * 0.9) + ' ' + f(y - ext * 1.25) + ' ' + f(x - r * 0.9) + ' ' + f(y - ext * 0.4);
    g += '<path d="M' + f(x + r) + ' ' + f(y + 4) + ' L' + f(x + r * 0.9) + ' ' + f(y - ext * 0.5) + tip + ' L' + f(x - r * 0.9) + ' ' + f(y - ext * 0.4) + ' L' + f(x - r) + ' ' + f(y + 4) + ' Z" fill="' + NAILE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if ((o.dirt || 0) > 0) for (var k = 0; k < 3; k++) g += circle(x - r * 0.5 + k * r * 0.5, y - ext * 0.3, 2.6, "#6b5a45", false, 0).replace("<circle", '<circle opacity="' + f(o.dirt) + '"');
  }
  g += '<path d="M' + f(x - r) + ' ' + f(y + h) + ' L' + f(x - r) + ' ' + f(y + 6) + ' Q' + f(x) + ' ' + f(y - 4) + ' ' + f(x + r) + ' ' + f(y + 6) + ' L' + f(x + r) + ' ' + f(y + h) + ' Q' + f(x) + ' ' + f(y + h - 8) + ' ' + f(x - r) + ' ' + f(y + h) + ' Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M' + f(x - r * 0.5) + ' ' + f(y + h * 0.6) + ' q' + f(r * 0.5) + ' -6 ' + f(r) + ' 0" stroke="#fff" stroke-width="2.4" fill="none"/>';
  if (o.glow && ext > 4) g += '<circle cx="' + f(x) + '" cy="' + f(y - ext * 0.8) + '" r="' + f(8 + 4 * Math.sin((t || 0) * 6 + (i || 0))) + '" fill="url(#glowO)"/>';
  return g;
}
// قصافة بيبي (من الجنب، البوز ناحية -x)
function clipper(x, y, s, open, rot) {
  var a = -14 * clamp(open), g = "";
  g += G(0, 0, 1, shape("M-70 -4 L60 -10 C76 -10 80 4 64 6 L-70 6 Z", STEELC, false, 2.4) + line(-60, 0, 50, -3, "#fff", 2, ' opacity=".6"'), 0);
  g += '<g transform="rotate(' + f(a) + ' 40 -8)">' + shape("M-70 -14 L56 -26 C80 -28 84 -12 60 -12 L-70 -6 Z", STEELC, false, 2.4) + R(-20, -46, 120, 16, "#e98aa6", 2.2, 8) + '</g>';
  g += circle(40, -8, 6, "#8a8f96", false, 1.8);
  return G(x, y, s, g, rot || 0);
}
// مبرد ناعم
function nailFile(x, y, s, rot) { return G(x, y, s, R(-110, -12, 220, 24, "#e9b7c6", 2.4, 12) + '<rect x="-104" y="-8" width="208" height="16" rx="8" fill="url(#hatch)" opacity=".6"/>' + R(40, -12, 70, 24, "#f2c14e", 2, 12), rot || 0); }

// ── رجل البيبي من فوق (الكعب تحت، الصوابع فوق) ──
function footTop(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-70 120 C-90 40 -84 -60 -60 -110 C-30 -150 50 -150 74 -100 C92 -50 88 50 66 120 C30 150 -40 150 -70 120 Z", SKINB, false, 3);
  var T5 = [[-50, -128, 30], [-14, -150, 22], [16, -150, 21], [42, -140, 19], [64, -118, 17]];
  for (var i = 0; i < 5; i++) {
    var q = T5[i], r = q[2], ext = clamp(o.len || 0) * 14;
    g += circle(q[0], q[1], r, SKINB, false, 2.6);
    if (ext > 0) g += '<path d="M' + f(q[0] - r * 0.6) + ' ' + f(q[1] - r * 0.5) + ' L' + f(q[0] - r * 0.55) + ' ' + f(q[1] - r * 0.6 - ext) + ' L' + f(q[0] + r * 0.55) + ' ' + f(q[1] - r * 0.6 - ext) + ' L' + f(q[0] + r * 0.6) + ' ' + f(q[1] - r * 0.5) + ' Z" fill="' + NAILE + '" stroke="' + INK + '" stroke-width="2"/>';
    g += R(q[0] - r * 0.6, q[1] - r * 0.7, r * 1.2, r * 0.9, NAIL, 2, 4);
    if (o.straight && i === 0) g += op(o.straight, line(q[0] - r - 10, q[1] - r * 0.7, q[0] + r + 10, q[1] - r * 0.7, ORANGE, 3, ' stroke-dasharray="6 5"'));
  }
  g += '<path d="M-40 60 q30 10 60 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  return G(x, y, s, g);
}

// ── قطاع الجلد: عمود واحد (x نص العمود، y سطح الجلد)، epi سُمك الطبقة اللي فوق ──
// o: scr 0..1 (جرح)، germ 0..1 (ميكروبات داخلة)، red 0..1 (التهاب)، title
function skinCol(x, y, w, epi, t, o) {
  o = o || {}; var g = "", H = 330, x0 = x - w / 2;
  g += R(x0, y, w, epi, "#f0c6a8", 2.6) + '<rect x="' + f(x0) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(epi) + '" fill="url(#hatch)" opacity=".5"/>';
  g += R(x0, y + epi, w, 150, "#f6ddd0", 2.6);
  for (var i = 0; i < 3; i++) g += '<path d="M' + f(x0 + 20 + i * w / 3) + ' ' + f(y + epi + 140) + ' q20 -50 ' + f(w / 6) + ' -90 q' + f(w / 10) + ' 40 ' + f(w / 6) + ' 90" stroke="' + BLOOD + '" stroke-width="3" fill="none" opacity=".7"/>';
  g += R(x0, y + epi + 150, w, H - epi - 150, FATC, 2.6);
  for (var j = 0; j < 6; j++) g += circle(x0 + 24 + (j % 3) * w / 3, y + epi + 180 + Math.floor(j / 3) * 50, 18, "#f8e7a6", false, 1.4);
  if ((o.red || 0) > 0) g += op(o.red * (0.5 + 0.3 * Math.sin(t * 5)), '<ellipse cx="' + f(x) + '" cy="' + f(y + epi + 40) + '" rx="' + f(w * 0.45) + '" ry="70" fill="#e8735e" opacity=".55"/>');
  if ((o.scr || 0) > 0) { var k = clamp(o.scr), dp = (epi + 30) * k; g += '<path d="M' + f(x - 18) + ' ' + f(y - 2) + ' L' + f(x) + ' ' + f(y + dp) + ' L' + f(x + 18) + ' ' + f(y - 2) + ' Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>'; }
  if ((o.germ || 0) > 0) for (var m = 0; m < 9; m++) { var p = ((t * 0.35 + m / 9) % 1), gx = x + Math.sin(m * 2.1) * (60 - 50 * p), gy = y - 80 + p * (epi + 110); g += op(o.germ * Math.min(1, (1 - p) * 4), germ(gx, gy, 0.9, t + m, m % 2 ? GERM2 : GERM)); }
  return g;
}
function germ(x, y, s, t, col) { var g = E(0, 0, 14, 9, col || GERM, 2); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.sin(t * 3) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 9, Math.cos(a) * 20, Math.sin(a) * 14, INK, 1.4); } g += circle(-4, -2, 2.4, INK, false, 0) + circle(4, -2, 2.4, INK, false, 0); return G(x, y, s, g, Math.sin(t * 2) * 20); }

// ── قطاع العين من الجنب (القرنية ناحية +x) ──
function eyeSec(t, o) {
  o = o || {}; var g = "";
  g += circle(0, 0, 90, "#fbfaf2", false, 3);
  g += '<path d="M60 -66 C112 -40 112 40 60 66" fill="#dff0f6" stroke="' + INK + '" stroke-width="3"/>';
  g += R(48, -46, 12, 92, "#7a5236", 2, 4) + E(28, 0, 22, 34, "#cfe3ee", 2);
  g += '<path d="M-90 0 L-150 6" stroke="' + INK + '" stroke-width="16"/><path d="M-90 0 L-150 6" stroke="#f2c230" stroke-width="10"/>';
  if ((o.scr || 0) > 0) { var k = clamp(o.scr); g += '<path d="M' + f(100) + ' ' + f(-30) + ' l' + f(-10 * k) + ' ' + f(40 * k) + '" stroke="' + BLOOD + '" stroke-width="5" stroke-linecap="round"/>' + op(k * (0.5 + 0.5 * Math.sin(t * 6)), '<circle cx="96" cy="-10" r="30" fill="url(#glowO)"/>'); }
  return g;
}

// ── الرحم من قدام (قطاع): جدار عضلي، قنوات فالوب ومبايض، عنق الرحم، الكيس والسايل، المشيمة، الحبل السري، والجنين ──
// o: nails 0..1 (الضوافر بتلمع)، scr 0..1 (خرابيش على خده)
var MUSW = "#d98c86", MUSWD = "#b86a66", AMNI = "#dcebf0", PLAC = "#a8433f", PLACD = "#7f2e2c", CORD = "#d9b3c4";
function fetus(t, o) {
  var g = "", hm = Math.sin(t * 1.6) * 5;
  // الرجلين (اللي ورا)
  g += tube([[34, 92], [92, 58], [70, 128]], 26, SKINS) + E(84, 136, 20, 11, SKINS, 2);
  // الجسم: ضهر مقوّس
  var B = "M-16 -48 C-86 -34 -112 40 -84 98 C-58 146 16 156 54 120 C80 94 76 52 58 22 C44 -2 26 -22 18 -48 Z";
  g += shape(B, SKINB, false, 2.6) + '<path d="' + B + '" fill="url(#hatch)" opacity=".35"/>';
  g += '<path d="M-60 -10 C-88 30 -86 80 -60 112" stroke="' + SKINS + '" stroke-width="3" fill="none"/>';   // العمود الفقري
  // الرجل اللي قدام
  g += tube([[30, 100], [100, 74], [84, 140]], 30, SKINB) + E(98, 146, 22, 12, SKINB, 2.2) + '<path d="M112 140 q6 4 4 10 M106 144 q5 4 3 9" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/>';
  // الراس الكبيرة (وشها لليمين)
  g += '<path d="M-56 -112 C-60 -178 0 -200 46 -184 C88 -168 104 -128 96 -96 C92 -80 86 -70 78 -62 C70 -50 54 -44 36 -46 C0 -44 -50 -60 -56 -112 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.8"/>';
  g += '<path d="M96 -104 q12 6 4 16" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';   // المناخير
  g += '<path d="M54 -118 q10 7 22 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';   // عين مقفولة
  g += '<path d="M80 -74 q8 3 14 -2" stroke="' + INK + '" stroke-width="2" fill="none"/>';   // البق
  g += '<path d="M-6 -118 c-12 2 -14 22 -2 26 c8 2 10 -6 4 -10" fill="' + SKINS + '" stroke="' + INK + '" stroke-width="1.8"/>';   // الودن
  g += E(60, -88, 14, 9, BLUSH, 0, ' opacity=".5"');
  if ((o.scr || 0) > 0) g += op(o.scr, '<path d="M50 -100 l22 12 M44 -88 l20 11" stroke="' + BLOOD + '" stroke-width="3" stroke-linecap="round"/>');
  // الدراع والإيد عند الوش
  var hx = 66 + hm * 0.6, hy = -40 + hm;
  g += tube([[6, -26], [50, 14], [hx, hy]], 22, SKINB) + circle(hx, hy, 14, SKINB, false, 2.2);
  for (var i = 0; i < 4; i++) g += '<path d="M' + f(hx + 4) + ' ' + f(hy - 8 + i * 4) + ' l' + f(14 - i * 2) + ' ' + f(-6 + i * 1) + '" stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round"/><path d="M' + f(hx + 4) + ' ' + f(hy - 8 + i * 4) + ' l' + f(14 - i * 2) + ' ' + f(-6 + i * 1) + '" stroke="' + SKINB + '" stroke-width="3" stroke-linecap="round"/>';
  if ((o.nails || 0) > 0) g += op(o.nails, '<circle cx="' + f(hx + 18) + '" cy="' + f(hy - 10) + '" r="' + f(20 + 5 * Math.sin(t * 6)) + '" fill="url(#glowO)"/>' + E(hx + 17, hy - 11, 3.4, 2.4, NAIL, 1.2) + E(hx + 16, hy - 6, 3, 2.2, NAIL, 1.2));
  return g;
}
function womb(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 1.3) * 4;
  // قنوات فالوب والمبايض
  var tubeL = [[-196, -176], [-240, -196], [-272, -170], [-282, -120]], tubeR = tubeL.map(function (q) { return [-q[0], q[1]]; });
  g += tube(tubeL, 16, MUSW) + tube(tubeR, 16, MUSW);
  for (var k = 0; k < 5; k++) { g += line(-282, -120, -296 + k * 7, -96 + Math.abs(k - 2) * 3, INK, 2) + line(282, -120, 296 - k * 7, -96 + Math.abs(k - 2) * 3, INK, 2); }
  g += E(-238, -110, 30, 20, "#f1d2c8", 2.4) + E(238, -110, 30, 20, "#f1d2c8", 2.4) + '<path d="M-212 -116 L-196 -150 M212 -116 L196 -150" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 3"/>';
  // جدار الرحم + عنق الرحم + المهبل
  var OUT = "M-215 -150 C-205 -238 205 -238 215 -150 C228 -40 172 104 74 186 C58 198 52 214 50 240 L46 300 L-46 300 L-50 240 C-52 214 -58 198 -74 186 C-172 104 -228 -40 -215 -150 Z";
  g += R(-36, 296, 72, 70, "#e7b3ad", 2.4, 6) + '<rect x="-36" y="296" width="72" height="70" fill="url(#hatch)" opacity=".4"/>';
  g += shape(OUT, MUSW, true, 3);
  for (var i = 0; i < 9; i++) { var a = -2.6 + i * 0.65; g += '<path d="M' + f(Math.cos(a) * 196) + ' ' + f(-60 + Math.sin(a) * 170) + ' q12 10 4 26" stroke="' + MUSWD + '" stroke-width="2" fill="none" opacity=".6"/>'; }
  g += R(-10, 236, 20, 64, "#f6e3da", 2, 6);   // قناة عنق الرحم
  // الكيس والسايل
  var SAC = "M-180 -140 C-170 -204 170 -204 180 -140 C192 -40 140 92 40 164 C20 178 -20 178 -40 164 C-140 92 -192 -40 -180 -140 Z";
  g += '<path d="' + SAC + '" fill="' + AMNI + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += clipD(SAC, (function () { var q = ""; for (var i = 0; i < 10; i++) { var p = (t * 0.12 + i / 10) % 1; q += op(Math.sin(p * Math.PI) * 0.7, circle(-150 + hash(i) * 300, 150 - p * 330, 3 + hash(i + 3) * 4, "#fff", false, 1)); } return q; })());
  // المشيمة على الجدار فوق يمين
  g += '<path d="M60 -186 C120 -196 172 -170 182 -120 C160 -132 120 -146 70 -150 C56 -160 52 -176 60 -186 Z" fill="' + PLAC + '" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var j = 0; j < 4; j++) g += '<path d="M' + (80 + j * 24) + ' ' + (-176 + j * 8) + ' q6 12 -2 22" stroke="' + PLACD + '" stroke-width="2" fill="none"/>';
  // الحبل السري (ملفوف)
  var CP = [[110, -150], [130, -100], [96, -60], [120, -10], [80, 30], [30 + 0, 30 + b]];
  g += tube(CP, 12, CORD) + '<path d="' + smooth(CP) + '" stroke="#b07a93" stroke-width="3" stroke-dasharray="3 7" fill="none"/>';
  g += G(-40, 0 + b, 0.92, fetus(t, o));
  return G(x, y, s, g);
}
// ── تقويم صغير (n خانات، marks أرقام الأيام اللي فيها قصافة) ──
function calGrid(x, y, w, cols, n, marks, k, title, t) {
  k = pop(k); if (k <= 0) return ""; var cw = w / cols, rows = Math.ceil(n / cols), g = card(-w / 2 - 16, -70, w + 32, rows * cw + 90) + R(-w / 2 - 16, -70, w + 32, 50, ORANGE, 2.6, 14) + T(title, 0, -32, 28, "#fff", 900);
  for (var i = 0; i < n; i++) { var cx = -w / 2 + (i % cols) * cw, cy = Math.floor(i / cols) * cw; g += R(cx + 3, cy + 3, cw - 6, cw - 6, "#fbf6ea", 1.6, 4); if (marks.indexOf(i) >= 0) g += G(cx + cw / 2, cy + cw / 2, pop((t || 1) - i * 0.06) * Math.min(1, cw / 70), circle(0, 0, 24, OLIVE, false, 2) + '<path d="M-10 0 L-3 8 L11 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, k, g);
}


// طرف صباع من الجنب (الطرف ناحية +x): pr الصباع بيدوس الجلد لتحت، clip القصافة
function sideTip(t, pr, clip) {
  var g = "", d = 16 * pr;
  g += '<path d="M-200 -40 L-20 -40 C10 -40 30 -20 30 4 C30 ' + f(30 + d) + ' 0 ' + f(44 + d) + ' -40 ' + f(42 + d) + ' L-200 40 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  g += '<path d="M-100 -40 L-10 -42 C14 -44 34 -40 44 -30 C30 -34 14 -34 6 -32 L-100 -30 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M-60 10 q20 6 40 0" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += G(-16, 84 + d, 1, shape("M-40 80 C-50 10 -30 -40 0 -40 C30 -40 50 10 40 80 Z", SKINA, false, 3) + R(-20, -36, 40, 24, "#f0d3c6", 2, 10));
  g += op(pr, arrow(70, 20, 70, 80, ORANGE, 5, 1)) + op(pr, '<path d="M40 -34 L40 ' + f(10 + d) + '" stroke="' + OLIVE + '" stroke-width="3" stroke-dasharray="5 4"/>');
  g += op(clip, clipper(110, -36, 0.9, Math.abs(Math.sin(t * 4)), 180));
  return g;
}
// ── ست جديدة (بدل الست رقم ٣): شعر بوب مموّج نحاسي، حلق دايرة دهبي، بلوفر برقبة عالية لونه برقوقي، بنطلون زيتوني واسع، كوتشي أبيض ──
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", SWTD, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], SWTD, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], SWT, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], SWTD, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], SWT, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], SWTD, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], SWT, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والشعر: بوب مموّج نحاسي لحد الكتف
  var h = "";
  h += '<path d="M-50 -470 C-60 -540 20 -566 50 -520 C64 -498 60 -470 50 -452 L40 -410 C30 -396 10 -398 4 -412 L-34 -404 C-56 -414 -66 -440 -50 -470 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += R(-6, -444, 18, 40, SKINB, 2);
  h += shape("M10 -514 C36 -516 48 -494 46 -470 C46 -452 36 -436 18 -436 C6 -436 0 -450 0 -470 C0 -494 2 -512 10 -514 Z", SKINB, false, 2.2);
  h += '<path d="M46 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-36 -500 C-20 -540 30 -546 48 -510 C30 -520 18 -514 8 -502 C2 -486 -10 -478 -22 -474 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M-44 -470 q10 14 0 28 q-8 14 4 26 M-26 -468 q8 14 0 28 q-6 12 4 22" stroke="' + HR4D + '" stroke-width="2.4" fill="none"/>';
  h += circle(-2, -466, 8, SKINB, false, 1.8) + '<circle cx="-2" cy="-452" r="7" fill="none" stroke="#d8b04a" stroke-width="2.6"/>';
  h += '<path d="M-24 -404 C0 -390 30 -392 40 -404 L40 -394 C30 -380 -6 -380 -26 -394 Z" fill="' + SWTD + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// الأوضة: ورق + أرضية + شباك
function scene(t) { return room2(t); }
// بيبي نايم على ضهره على مرتبة (rot لدراعاته)
var MAT = "#c9b6d9";
function matBaby(x, y, s, t, P, o) { return R(x - 250 * s, y - 14 * s, 480 * s, 30 * s, MAT, 2.6, 14) + '<rect x="' + f(x - 250 * s) + '" y="' + f(y - 14 * s) + '" width="' + f(480 * s) + '" height="' + f(30 * s) + '" rx="14" fill="url(#hatch)" opacity=".4"/>' + baby(x + 80 * s, y - 14 * s, s, P, t, o || {}); }
function armsPose(P, a) { var Q = {}; for (var j in P) Q[j] = P[j].slice(); for (var j2 in a) Q[j2] = a[j2]; return Q; }

// ════════════════ المشاهد ════════════════
// 0: اوعي تسيبي ضوافر ابنك الرضيع تكبر… عارفة ليه؟
shot(0, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = scene(t) + mama4(230, FL2, 1.3, t, { hold: 1, smile: u < 1.2, worry: u >= 1.2 });
  s += inset(470, 640, 120, bigHand(0, 150, 0.62, t, { len: 0.4 + 0.6 * ease(u / 1.4), sharp: 1, glow: 1 }), (u - 0.2) / 0.4);
  s += crossMark(470, 640, 1.2, (u - 1.5) / 0.35) + tag("اوعي!", 470, 810, (u - 1.4) / 0.4, ORANGE, 40) + qMark(150, 300, (u - 2.0) / 0.4, t, 0.55);
  return s;
});
// 1: طب إيه اللي ممكن تعمله ضوافر صغيرة كده؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + bigHand(320, 900, 1.25, t, { len: 0.35, glow: 1 });
  s += ring(320 - 24 * 1.25, 900 - 330 * 1.25, 46, t, ease((u - 0.4) / 0.6));
  s += qMark(480, 330, (u - 0.8) / 0.4, t, 0.8) + tag("ضوافر صغيرة؟", 200, 280, (u - 0.3) / 0.4, INK, 32);
  return s;
});
// 2: ضوافر البيبي بتطول بسرعة، حوالي عُشر مليمتر كل يوم.
shot(2, camMove([320, 560, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var g = ease(u / d), day = 1 + Math.floor(g * 6.99), s = paper() + bigHand(300, 960, 1.3, t, { len: g * 0.9, still: 1 });
  // مسطرة جنب الصباع النص
  var tx = 300 + (-24) * 1.3, ty = 960 - 318 * 1.3;
  s += R(tx + 50, ty - 120, 34, 180, "#f2e2b8", 2.4, 4); for (var i = 0; i < 10; i++) s += line(tx + 50, ty - 110 + i * 18, tx + 50 + (i % 5 ? 12 : 22), ty - 110 + i * 18, INK, 2);
  s += arrow(tx + 110, ty + 10, tx + 110, ty - 40 * g - 10, ORANGE, 4, 1);
  s += numBox("0.1 mm", 470, 300, (u - 1.4) / 0.4, 26) + nb("كل يوم", 470, 380, (u - 1.8) / 0.4, 22) + tag("يوم " + ar(day), 160, 300, (u - 0.2) / 0.4, BLUE, 34);
  return s;
});
// 3: يعني في أسبوع واحد بس طرفها بيبقى حاد زي موس صغير.
shot(3, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + calGrid(320, 260, 420, 7, 7, [], (u - 0) / 0.4, "أسبوع واحد", u) ;
  var k = ease((u - 0.6) / 1.0);
  for (var i = 0; i < 7; i++) s += op(clamp(u * 2 - i * 0.2), T(ar(i + 1), 320 - 210 + 30 + i * 60, 270, 26, INK, 800));
  s += inset(220, 640, 150, G(0, 0, 1, '<rect x="-160" y="-160" width="320" height="320" fill="' + PAPER + '"/>' + G(0, 120, 3.2, nailAt(0, -40, 26, 34, 1, { sharp: 1, glow: 1 }, 0, 0, t) + '<path d="M-13 -6 L-13 40 M13 -6 L13 40" stroke="' + INK + '" stroke-width="2.4"/>', 0)), (u - 0.6) / 0.4);
  s += G(470, 640, pop((u - 1.6) / 0.4), shape("M-90 -30 L80 -30 L100 0 L80 30 L-90 30 Z", STEELC, true, 2.6) + R(-90, -30, 60, 60, "#46698a", 2.4, 4) + line(-20, 26, 92, 4, "#fff", 2.4));
  s += T("=", 345, 655, 60, ORANGE, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.6) / 0.3)) + '"') + tag("حاد!", 320, 870, (u - 2.0) / 0.4, ORANGE, 40);
  return s;
});
// 4: والبيبي لسه مش متحكم في إيديه، وإيده بتتحرك لوحدها من غير ما يقصد.
shot(4, camMove([320, 620, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var P = armsPose(BACK, { haF: [-70 + Math.sin(t * 3.1) * 40, -150 + Math.cos(t * 2.3) * 40], elF: [-86 + Math.sin(t * 3.1) * 14, -100], haB: [-110 + Math.cos(t * 2.7) * 40, -140 + Math.sin(t * 3.4) * 36], elB: [-104, -96] });
  var s = scene(t) + matBaby(300, FL2 - 20, 1.3, t, P, { oh: 1 });
  for (var i = 0; i < 3; i++) s += op(0.6, '<path d="M' + f(170 + i * 40) + ' ' + f(560 - i * 20) + ' q14 -14 0 -28" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
  s += tag("حركة لوحدها", 320, 330, (u - 0.8) / 0.4, ORANGE, 34) + label(230, 640, 330, 470, "مش متحكم", OLIVE, ease((u - 1.6) / 0.6), 26);
  return s;
});
// 5: وكمان عنده رد فعل اسمه Moro، أي صوت عالي يخليه يفرد دراعاته فجأة ويرجّعهم على وشه.
shot(5, camMove([320, 620, 1.05], [320, 600, 1.12]), function (u, d, t) {
  var t1 = 1.6, out = ease((u - t1) / 0.25) * (1 - ease((u - t1 - 1.2) / 0.6)), back = ease((u - t1 - 1.2) / 0.6);
  var rest = { haF: [-90, -110], elF: [-96, -80], haB: [-100, -104], elB: [-104, -80] }, OUT = { haF: [-60, -250], elF: [-74, -170], haB: [-150, -240], elB: [-120, -160] }, FACE = { haF: [-150, -70], elF: [-110, -110], haB: [-160, -60], elB: [-120, -100] };
  var Q = {}; for (var j in rest) { var a = lp(rest[j], OUT[j], out); Q[j] = lp(a, FACE[j], back); }
  var s = scene(t) + matBaby(300, FL2 - 20, 1.3, t, armsPose(BACK, Q), { oh: out > 0.3, worry: back > 0.3 });
  // صوت عالي
  var bk = pop((u - t1 + 0.3) / 0.3) * (1 - clamp((u - t1 - 1.0) / 0.4));
  if (bk > 0) s += G(500, 360, bk, shape("M0 -70 L20 -24 L70 -30 L34 4 L60 50 L10 26 L-30 60 L-24 14 L-70 0 L-26 -20 Z", "#f2c14e", false, 3) + T("بوم!", 0, 14, 34, ORANGE, 900), Math.sin(t * 20) * 6);
  s += nb("Moro", 160, 330, (u - 0.3) / 0.4, 26);
  if (back > 0.4) s += ring(300 + 80 * 1.3 - 160 * 1.3, FL2 - 34 - 50 * 1.3, 70, t, back);
  return s;
});
// 6: وجلد البيبي أرق من جلدنا بحوالي تلاتين في المية.
shot(6, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.2) / 0.6), y0 = 420;
  s += op(k, skinCol(190, y0, 220, 70, t, {}) + T("جلدنا", 190, y0 - 40, 34, INK, 900));
  s += op(ease((u - 0.8) / 0.6), skinCol(450, y0, 220, 49, t, {}) + T("جلد البيبي", 450, y0 - 40, 34, ORANGE, 900));
  s += op(ease((u - 1.4) / 0.4), '<path d="M70 ' + y0 + ' V' + (y0 + 70) + ' M60 ' + y0 + ' H80 M60 ' + (y0 + 70) + ' H80" stroke="' + INK + '" stroke-width="2.4"/><path d="M570 ' + y0 + ' V' + (y0 + 49) + ' M560 ' + y0 + ' H580 M560 ' + (y0 + 49) + ' H580" stroke="' + ORANGE + '" stroke-width="2.4"/>');
  s += numBox("−30%", 320, 870, (u - 1.6) / 0.4, 30) + label(450 - 80, y0 + 24, 450, 300, "الطبقة اللي فوق", OLIVE, ease((u - 2.0) / 0.6), 24);
  return s;
});
// 7: فخربوشة صغيرة ممكن تعمل جرح في خده أو جنب عينه.
shot(7, camMove([320, 560, 1.0], [340, 540, 1.1]), function (u, d, t) {
  var p = ease((u - 0.3) / 1.2), s = paper() + faceF(320, 540, 1.3, t, { scr: ease((u - 1.0) / 0.6), eye: ease((u - 1.8) / 0.4), cry: u > 1.3 });
  s += bigHand(lerp(640, 470, p) + Math.sin(t * 5) * 10, lerp(900, 760, p), 0.55, t, { len: 0.9, sharp: 1 });
  s += label(320 + 110 * 1.3, 540 + 40 * 1.3, 520, 330, "خده", ORANGE, ease((u - 1.2) / 0.5), 26) + label(320 + 90 * 1.3, 540 - 20 * 1.3, 150, 280, "جنب عينه", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 8: والجرح ده باب مفتوح للميكروبات، وبيلتهب بسهولة.
shot(8, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + skinCol(320, 470, 400, 49, t, { scr: 1, germ: ease((u - 0.4) / 0.5), red: ease((u - 1.8) / 0.6) });
  s += label(330, 500, 520, 330, "باب مفتوح", ORANGE, ease((u - 0.3) / 0.5), 26) + tag("التهاب", 320, 900, (u - 2.0) / 0.4, ORANGE, 36);
  return s;
});
// 9: والأخطر لو الضفر جه في عينه نفسها، ممكن يخدش القرنية.
shot(9, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + op(1 - ease((u - 1.0) / 0.4) * 0.7, faceF(320, 520, 1.2, t, { eye: ease((u - 0.4) / 0.4), cry: u > 0.6 }));
  s += inset(330, 600, 210, G(-20, 0, 1.6, eyeSec(t, { scr: ease((u - 1.6) / 0.5) })), (u - 1.0) / 0.4);
  s += label(330 + 1.6 * 80 - 20, 600 - 30, 520, 340, "القرنية", BLUE, ease((u - 1.6) / 0.6), 28) + warnSign(130, 320, 1, t).replace("<g", '<g opacity="' + f(clamp((u - 0.4) / 0.3)) + '"');
  return s;
});
// 10: وكمان البيبي بيحط إيده في بقه طول الوقت، والوسخ اللي تحت الضفر الطويل بيدخل معاها.
shot(10, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + faceF(320, 470, 1.1, t, { suck: 1 });
  var hy = 600 + Math.sin(t * 3) * 10;
  s += G(320, hy, 0.5, bigHand(0, 0, 1, t, { len: 0.8, dirt: 1, still: 1 }), 180);
  s += inset(500, 830, 110, G(0, -40, 2.6, nailAt(0, 0, 26, 34, 1, { dirt: 1 }, 0, 0, t)) + germ(-40 + Math.sin(t * 2) * 10, 40, 1, t, GERM) + germ(40, 50 + Math.cos(t * 2) * 8, 1, t + 1, GERM2), (u - 1.4) / 0.4);
  s += flow([[480, 760], [400, 640], [340, 580]], t, 4, "#6b5a45", 0.5, 5).replace(/<circle/g, '<circle opacity="' + f(clamp((u - 2.2) / 0.4)) + '"');
  s += label(500, 790, 150, 830, "الوسخ", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 11: طب الجوانتي؟ ينفع ساعات، بس مش طول الوقت.
shot(11, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(320, 960, 1.15, t, { len: 0.6, mitt: ease((u - 0.2) / 0.7) });
  s += tag("ساعات ✓", 180, 290, (u - 1.2) / 0.4, OLIVE, 34) + tag("طول الوقت ✗", 460, 290, (u - 2.0) / 0.4, ORANGE, 34);
  return s;
});
// 12: لأن البيبي بيتعلم الدنيا من إيده، بيلمس ويمص صوابعه ويهدّي نفسه.
shot(12, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += G(190, 600, 1, bigHand(0, 220, 0.6, t, { len: 0 }) + op(ease((u - 0.6) / 0.4), arrows(t, -30, -10, -30, -120, 3, BLUE, 60)), 0);
  s += op(ease((u - 0.4) / 0.4), R(60, 300, 260, 60, "#f2c14e", 2.4, 30) + T("بيلمس", 190, 342, 30, INK, 900));
  s += faceF(460, 560, 0.75, t, { suck: 1, sleep: u > 2.6 }) + op(ease((u - 1.8) / 0.4), R(340, 300, 240, 60, "#bfe0ec", 2.4, 30) + T("بيمص صوابعه", 460, 342, 28, INK, 900));
  s += sparkle(460, 560, t, ease((u - 2.6) / 0.5), 6, 150) + tag("بيهدّي نفسه", 460, 860, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 13: الحل البسيط إنك تقصي ضوافر إيده مرة أو مرتين في الأسبوع.
shot(13, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + calGrid(320, 330, 460, 7, 7, [1, 5], u / 0.4, "الأسبوع", u - 1.0);
  s += bigHand(220, 960, 0.85, t, { len: 0.9 * (1 - ease((u - 1.4) / 0.6)), round: 1 }) + clipper(470, 720 + Math.sin(t * 8) * 6, 1.1, Math.abs(Math.sin(t * 6)), -20);
  s += nb("١ – ٢ مرة", 320, 560, (u - 2.0) / 0.4, 24);
  return s;
});
// 14: وضوافر رجليه أبطأ، تكفيها مرة أو مرتين في الشهر.
shot(14, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + footTop(180, 720, 1.25, t, { len: 0.5 + 0.2 * Math.sin(t) });
  s += calGrid(450, 330, 280, 7, 28, [6, 20], (u - 1.2) / 0.4, "الشهر", u - 1.8);
  s += tag("أبطأ", 180, 330, (u - 0.4) / 0.4, BLUE, 38) + G(460 + Math.sin(t) * 6, 760, pop((u - 0.6) / 0.4), shape("M-50 20 C-60 -40 40 -50 40 10 Z", "#c99b6a", true, 2.4) + circle(-5, -5, 22, "#e0b98a", false, 2) + shape("M-70 24 L60 24 C74 24 80 8 70 4 L46 10 Z", "#b9cc8c", false, 2.2));
  s += nb("١ – ٢ مرة", 450, 620, (u - 2.4) / 0.4, 22);
  return s;
});
// 15: أحسن وقت وهو نايم، أو بعد الحمام لما الضوافر تكون طرية.
shot(15, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += G(320, 360, pop(u / 0.3), card(-260, -150, 520, 280, "#2e3440") + '<circle cx="190" cy="-90" r="30" fill="#efe6cf"/><circle cx="204" cy="-100" r="26" fill="#2e3440"/>' + matBaby(-20, 100, 0.65, t, BACK, { sleep: 1 }) + zzz(80, -40, t, 1, "#efe6cf"));
  var k = pop((u - 1.6) / 0.4);
  if (k > 0) { var bt = ""; bt += shape("M-220 -20 L220 -20 C210 90 150 120 0 120 C-150 120 -210 90 -220 -20 Z", "#dff0f6", true, 3) + R(-230, -36, 460, 20, "#fbfaf2", 2.4, 10); for (var i = 0; i < 4; i++) { var p = (t * 0.4 + i / 4) % 1; bt += op(Math.sin(p * Math.PI), '<path d="M' + (-120 + i * 80) + ' ' + f(-50 - p * 90) + ' q14 -14 0 -28 q-14 -14 0 -28" stroke="#9aa7b4" stroke-width="4" fill="none" stroke-linecap="round"/>'); } s += G(320, 760, k, card(-260, -200, 520, 340) + G(0, 40, 1, bt)) ; }
  s += tag("نايم", 120, 210, (u - 0.4) / 0.4, BLUE, 30) + tag("طرية", 500, 900, (u - 2.4) / 0.4, OLIVE, 34);
  return s;
});
// 16: استخدمي قصافة صغيرة مخصوصة للبيبي، ودوسي على طرف صباعه لتحت عشان تبعدي الجلد.
shot(16, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(300, 1110, 1.0, t, { len: 0.8, still: 1, hl: 1 });
  var F = FING[1], tip = [300 + (F[0]) * 1.0, 1110 + (F[2] + 26) * 1.0], pr = ease((u - 2.4) / 0.5);
  s += clipper(lerp(560, tip[0] + 96, ease(u / 1.0)), tip[1] - 10, 1.2, Math.abs(Math.sin(t * 4)) * (u > 1.2 ? 1 : 0.3), -6);
  s += inset(320, 420, 165, G(20, -10, 1.2, sideTip(t, pr, ease((u - 3.4) / 0.4))), (u - 1.8) / 0.4);
  s += label(tip[0] + 60, tip[1] - 10, 500, 690, "قصافة بيبي", BLUE, ease((u - 0.6) / 0.5), 26) + tag("الجلد بعيد", 320, 640, (u - 3.0) / 0.4, OLIVE, 30);
  return s;
});
// 17: ضوافر الإيد قصيها مدورة على شكل الصباع، وضوافر الرجل مستقيمة عشان ماتدخلش في اللحم.
shot(17, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper();
  s += G(170, 520, pop(u / 0.3), card(-140, -220, 280, 420) + G(0, 130, 4.2, nailAt(0, -40, 26, 34, 0, {}, 0, 0, t) + '<path d="M-13 -6 L-13 22 M13 -6 L13 22" stroke="' + INK + '" stroke-width="1.6"/>') + op(ease((u - 0.5) / 0.6), '<path d="M-64 -40 Q0 -100 64 -40" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>') + T("الإيد: مدوّرة", 0, 180, 28, INK, 900));
  s += G(470, 520, pop((u - 2.4) / 0.3), card(-140, -220, 280, 420) + G(0, 20, 0.8, footTop(0, 0, 1, t, { straight: ease((u - 3.0) / 0.5) })) + T("الرجل: مستقيمة", 0, 180, 28, INK, 900));
  s += inset(470, 860, 90, G(0, 20, 2.2, R(-30, -30, 60, 40, NAIL, 2, 4) + '<path d="M-36 -20 C-50 0 -40 20 -26 30" stroke="' + BLOOD + '" stroke-width="4" fill="none"/>') + crossMark(40, 44, 0.6, 1), (u - 4.2) / 0.4);
  return s;
});
// 18: وبعد القص عدي عليها بمبرد ناعم عشان مايفضلش أي طرف حاد.
shot(18, camMove([320, 540, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + bigHand(320, 1000, 1.3, t, { len: 0.15, sharp: u < 1.6, still: 1 });
  var F = FING[1], tip = [320 + F[0] * 1.3, 1000 + (F[2] + 22) * 1.3];
  s += nailFile(tip[0] + 40 + Math.sin(t * 9) * 40, tip[1] - 30, 1.1, -8);
  s += sparkle(tip[0], tip[1] - 20, t, ease((u - 1.8) / 0.4), 5, 70) + tag("ناعم", 160, 300, (u - 2.0) / 0.4, OLIVE, 36) + label(tip[0] + 100, tip[1] - 40, 520, 300, "مبرد", BLUE, ease((u - 0.5) / 0.5), 26);
  return s;
});
// 19: واوعي تقصيها بسنانك، لأنك ممكن تقطعي الجلد وتنقلي ميكروبات من بقك.
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), bite = Math.abs(Math.sin(t * 5)) * 16;
  var m = shape("M-160 0 C-120 -90 120 -90 160 0 C120 90 -120 90 -160 0 Z", "#c4535a", false, 3) + shape("M-130 0 C-90 -50 90 -50 130 0 C90 50 -90 50 -130 0 Z", "#5a2a22", false, 2);
  for (var i = 0; i < 5; i++) m += R(-80 + i * 32, -40 + bite * 0.5, 28, 26, "#fbfaf2", 2, 4) + R(-80 + i * 32, 14 - bite * 0.5, 28, 26, "#fbfaf2", 2, 4);
  s += G(320, 500, pop(u / 0.3), m) + G(320, 620, 0.5, bigHand(0, 0, 1, t, { len: 0.7, still: 1 }), 180);
  s += crossMark(320, 520, 2.4, (u - 0.8) / 0.35) + op(ease((u - 2.4) / 0.4), germ(200, 380, 1.2, t, GERM) + germ(450, 400, 1.2, t + 1, GERM2) + germ(480, 620, 1.1, t + 2, GERM));
  s += tag("يقطع الجلد", 320, 860, (u - 1.6) / 0.4, ORANGE, 32);
  return s;
});
// 20: ولو نزلت نقطة دم، اضغطي عليها بشاش نضيف، ومن غير بلاستر عشان مايتبلعش.
shot(20, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + bigHand(260, 1000, 1.2, t, { len: 0, still: 1 });
  var F = FING[1], tip = [260 + F[0] * 1.2, 1000 + (F[2] + 20) * 1.2];
  s += op(1 - ease((u - 1.4) / 0.3), dropS(tip[0], tip[1] - 30, 0.5 * pop(u / 0.4), BLOOD));
  s += G(tip[0], tip[1] - 10 + 6 * Math.sin(t * 4) * (u > 1.6 ? 1 : 0), pop((u - 1.2) / 0.4), R(-50, -40, 100, 60, "#fbfaf2", 2.4, 6) + '<path d="M-50 -20 H50 M-50 0 H50 M-20 -40 V20 M10 -40 V20" stroke="#d8d2c4" stroke-width="2"/>');
  s += label(tip[0] + 40, tip[1] - 20, 520, 300, "شاش نضيف", OLIVE, ease((u - 1.4) / 0.5), 26);
  s += G(500, 740, pop((u - 2.8) / 0.4), R(-90, -30, 180, 60, "#e8c39e", 2.4, 26) + R(-30, -30, 60, 60, "#f6e3cf", 2, 6) + crossMark(0, 0, 1.2, 1));
  return s;
});
// 21: والغريب إن ضوافر البيبي بتبدأ تتكون وهو لسه في بطن أمه من الأسبوع العاشر تقريبًا.
shot(21, camMove([320, 580, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + womb(320, 540, 1.0, t, { nails: ease((u - 2.6) / 0.6) });
  s += nb("الأسبوع " + ar(Math.min(10, 1 + Math.floor(ease((u - 1.6) / 2.0) * 9.99))), 320, 960, (u - 1.4) / 0.4, 26) + tag("في بطن أمه", 320, 250, (u - 0.6) / 0.4, ORANGE, 32);
  return s;
});
// 22: وفيه بيبيهات بيتولدوا وعلى وشهم خرابيش عملوها بضوافرهم وهما لسه جوه الرحم!
shot(22, camMove([320, 580, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var k = ease((u - 2.0) / 0.6), s = paper();
  s += op(1 - k, womb(320, 540, 1.0, t, { scr: ease((u - 0.6) / 0.6), nails: 1 }));
  s += op(k, faceF(320, 560, 1.2, t, { scr: 1, smile: 1 }) + label(320 + 110 * 1.2, 560 + 40 * 1.2, 520, 330, "خرابيش", ORANGE, ease((u - 2.6) / 0.5), 28));
  s += tag("!", 120, 300, (u - 3.0) / 0.3, ORANGE, 50);
  return s;
});
