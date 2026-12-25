// من فيديو الضوافر: وش البيبي من قدام faceF() والست رقم ٣ mama4()، وراس البيبي
var NAILE = "#fdf8f1";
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
