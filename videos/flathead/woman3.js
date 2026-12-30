// الست رقم ٣ (من فيديو ضوافر البيبي)، ومعاها o.hand و o.walk
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone || o.kneel, dy = o.kneel ? 178 : sit ? 90 : 0, kn = function (P, c, q) { return shape("M" + (q - 26) + " -20 C" + (q - 34) + " -2 " + (q - 6) + " 2 " + (q + 24) + " -4 L" + (q + 22) + " -26 Z", SNK, false, 2) + limb3(P, c, 42); };
  if (o.kneel) {   // قاعدة على ركبها على الأرض
    g += kn([[-10, -72], [94, -32], [-24, -20]], TRD, -52) + kn([[-2, -66], [104, -28], [-14, -18]], TR, -40) + line(30, -52, 92, -32, "#2e3850", 1.4, ' opacity=".5"');
  } else if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else if (o.walk != null) {
    [[-Math.sin(o.walk) * 46, TRD, -10], [Math.sin(o.walk) * 46, TR, 8]].forEach(function (q) { var a = q[0], z = q[2]; g += shape("M" + (z - 22) + " -250 L" + (z + 22) + " -250 L" + f(z + a + 17) + " -14 L" + f(z + a - 17) + " -14 Z", q[1], true, 2.4) + shape("M" + f(z + a - 19) + " -14 C" + f(z + a - 21) + " -2 " + f(z + a + 20) + " 0 " + f(z + a + 25) + " -8 L" + f(z + a + 17) + " -14 Z", SNK, false, 2); });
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
    bb = o.babyG || '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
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
    back = o.kneel ? "" : limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    if (o.hand) {
      var hx = o.hand[0], hy = o.hand[1], ax = hx - 14, ay = hy + 392, dd = Math.max(1, Math.hypot(ax, ay)), L1 = Math.max(82, dd / 2 + 1), of = Math.sqrt(L1 * L1 - dd * dd / 4), e1 = [14 + ax / 2 - ay / dd * of, -392 + ay / 2 + ax / dd * of], e2 = [14 + ax / 2 + ay / dd * of, -392 + ay / 2 - ax / dd * of];
      front = limb3([[14, -392], e1[1] > e2[1] ? e1 : e2, [hx, hy]], SWT, 22) + circle(hx, hy, 11, SKINB, false, 2);
    } else front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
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
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + (o.smile ? P_("M22 -499 q9 -7 18 -1", HR4D, 2.6) : line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6));
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
