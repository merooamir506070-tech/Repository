// ══════════════ فيديو «ليه الخصيتين مش في نفس الطول؟» ══════════════
// العالم 640×1045 والنص (320, 522). رسمة مشتركة واحدة: قطاع طبي أمامي من الكلى لحد الكيس، pelvis().
// الرسمة من قدام، فـ«يمين» صاحب الجسم على شمال الشاشة، و«شمال» صاحب الجسم على يمين الشاشة.
var SKX = "#f2d2bd", TES = "#f6dccf", TESD = "#e7b7a6", EPI = "#d99a8a", KID = "#c8625a", KIDD = "#a44c46",
    VEIN = "#4f7fbf", VEIND = "#35609a", ART = "#d9483e", ARTD = "#b0362e", MUS = "#c97a5e", RED = "#d9483e", GRN = "#3f9a4f",
    MARBLE = "#ece8df", MARBLED = "#cfc9bc", MUSEUM = "#3a3530";

// ── مسارات الحبل المنوي (من الوريد لحد فوق الخصية) ──
var PR = [[292, 392], [276, 470], [258, 560], [250, 640], [262, 700], [278, 760], [288, 800]];   // يمين صاحب الجسم (شمال الشاشة): بيصب في الوريد الكبير
var PL = [[408, 292], [408, 400], [402, 520], [392, 640], [376, 712], [362, 790], [352, 836]];   // شمال صاحب الجسم (يمين الشاشة): بيصب في وريد الكلية
var ARR = [[338, 410], [300, 470], [270, 560], [258, 640], [270, 700], [284, 760], [292, 800]];
var ARL = [[358, 410], [394, 470], [394, 560], [384, 640], [368, 712], [356, 790], [348, 836]];
function subP(P, p) {   // أول جزء من المسار لحد النسبة p
  if (p >= 1) return P; var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tg = clamp(p) * L[L.length - 1], out = [P[0]];
  for (i = 1; i < P.length; i++) { if (L[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } }
  if (out.length < 2) out.push(along(P, Math.max(p, 0.01)));
  return out;
}
function shiftEnd(P, dy, n) {   // نزّل/طلّع آخر n نقط من المسار (عشان الخصية تتحرك)
  return P.map(function (q, i) { var w = clamp((i - (P.length - 1 - n)) / n); return [q[0], q[1] + dy * w]; });
}
function wig(P, amp, t) {   // نفس المسار بس متعرّج (دوالي)
  var out = []; for (var i = 0; i < P.length - 1; i++) for (var j = 0; j < 6; j++) { var k = j / 6, x = lerp(P[i][0], P[i + 1][0], k), y = lerp(P[i][1], P[i + 1][1], k), dx = P[i + 1][1] - P[i][1], dy = -(P[i + 1][0] - P[i][0]), dl = Math.hypot(dx, dy) || 1, s = Math.sin((i * 6 + j) * 1.3 + t * 2) * amp; out.push([x + dx / dl * s, y + dy / dl * s]); }
  out.push(P[P.length - 1]); return out;
}

// ── خصية (قطاع): بيضاوي وعليه البربخ ── side = -1 لما البربخ يبقى على شمال الشاشة
function testis(x, y, s, side, o) {
  o = o || {}; var g = "";
  g += E(0, 0, 31, 43, o.fill || TES, 2.6) + '<ellipse cx="0" cy="0" rx="31" ry="43" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 4; i++) g += '<path d="M' + f(-18 + i * 12) + ' -30 q' + f(8 * side) + ' 30 0 60" stroke="' + TESD + '" stroke-width="2" fill="none"/>';
  g += shape("M" + f(side * 18) + " -46 C" + f(side * 46) + " -44 " + f(side * 46) + " 10 " + f(side * 34) + " 36 C" + f(side * 30) + " 20 " + f(side * 34) + " -24 " + f(side * 14) + " -34 Z", EPI, false, 2);
  if (o.glow) g = '<ellipse cx="0" cy="0" rx="48" ry="60" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>' + g;
  return G(x, y, s, g);
}
// كلية
function kidney(x, y, s, flip) {
  var d = "M0 -58 C40 -60 52 -20 46 10 C40 50 10 66 -14 54 C-30 46 -20 20 -12 10 C-4 0 -6 -12 -16 -20 C-30 -32 -30 -56 0 -58 Z";
  return G(x, y, s, '<g transform="scale(' + (flip ? -1 : 1) + ' 1)">' + shape(d, KID, true, 2.6) + '<path d="M-10 -36 C6 -30 20 0 4 36" stroke="' + KIDD + '" stroke-width="2.4" fill="none"/></g>');
}

// ══ الرسمة المشتركة: قطاع أمامي ══
// o.lowL: نزول الشمال الزيادة (بكسل)، o.lift: العضلة رافعاهم 0..1، o.drop: نزول الخصيتين من البطن 0..1
// o.hiL / o.hiR: إضاءة الوريد ودم ماشي فيه، o.vari: دوالي 0..1، o.org: وضوح الأعضاء جوه البطن، o.mus: العضلة المشمّرة، o.heat
function pelvis(t, o) {
  o = o || {}; var s = paper(), org = o.org == null ? 1 : o.org, lowL = o.lowL == null ? 36 : o.lowL, lift = (o.lift || 0) * 70, drop = o.drop == null ? 1 : o.drop;
  // الجسم (جلد شفاف)
  var body = "M110 170 C100 330 80 480 96 600 C104 680 120 760 132 1045 L262 1045 C266 900 276 790 320 770 C364 790 374 900 378 1045 L508 1045 C520 760 536 680 544 600 C560 480 540 330 530 170 Z";
  s += shape(body, SKX, false, 2.8) + '<path d="' + body + '" fill="url(#hatch)" opacity=".18"/>';
  if (o.heat) s += op(o.heat, '<ellipse cx="320" cy="400" rx="230" ry="260" fill="url(#glowO)" opacity=".9"/>');
  // عضم الحوض
  var hip = "M146 460 C126 520 150 600 226 640 L300 682 L304 652 C262 628 222 592 214 530 C210 500 190 470 146 460 Z";
  s += op(0.75, shape(hip, BONE, true, 2) + '<g transform="translate(640 0) scale(-1 1)">' + shape(hip, BONE, true, 2) + '</g>');
  // الأعضاء
  var inner = kidney(186, 300, 1, true) + kidney(456, 284, 1, false);
  inner += tube([[292, 175], [292, 400], [290, 600]], 22, VEIN) + tube([[348, 175], [348, 400], [352, 600]], 16, ART);
  inner += tube([[214, 304], [292, 304]], 11, VEIN);                                     // وريد الكلية اليمين (قصير)
  inner += tube([[430, 290], [380, 290], [292, 292]], 11, VEIN);                         // وريد الكلية الشمال (طويل وبيعدّي فوق الشريان)
  inner += tube([[348, 270], [218, 290]], 7, ART) + tube([[348, 262], [428, 272]], 7, ART);
  s += op(org, inner);
  // الخصيتين: مكانهم
  var yR = 845 - lift, yL = 845 + lowL - lift * 0.9;
  var PR2 = shiftEnd(PR, -lift, 3), PL2 = shiftEnd(PL, lowL - 36 - lift * 0.9, 3), AR2 = shiftEnd(ARR, -lift, 3), AL2 = shiftEnd(ARL, lowL - 36 - lift * 0.9, 3);
  var tR = [288, yR], tL = [352, yL];
  if (drop < 1) {   // بينزلوا من جنب الكلى لتحت
    var rP = [[226, 380]].concat(PR2.slice(2)), lP = [[414, 380]].concat(PL2.slice(2));
    tR = along(rP, drop); tL = along(lP, drop); tR[1] += 43 * drop; tL[1] += 43 * drop;
    PR2 = subP(PR2, 0.25 + 0.75 * drop); PL2 = subP(PL2, 0.25 + 0.75 * drop); AR2 = subP(AR2, 0.25 + 0.75 * drop); AL2 = subP(AL2, 0.25 + 0.75 * drop);
  }
  // الكيس
  var sb = 960 - lift * 0.8, sw = 1 - (o.lift || 0) * 0.12;
  var sac = "M" + f(320 - 74 * sw) + " 724 C" + f(320 - 112 * sw) + " 780 " + f(320 - 112 * sw) + " " + f(sb - 40) + " " + f(320 - 64 * sw) + " " + f(sb) + " C" + f(320 - 30) + " " + f(sb + 26) + " " + f(320 + 40) + " " + f(sb + 30) + " " + f(320 + 70 * sw) + " " + f(sb + 4) + " C" + f(320 + 114 * sw) + " " + f(sb - 40) + " " + f(320 + 112 * sw) + " 780 " + f(320 + 74 * sw) + " 724 Z";
  if (drop >= 0.85) s += op((drop - 0.85) / 0.15, shape(sac, "#f0c8b2", false, 2.8) + '<path d="M320 740 L320 ' + f(sb + 10) + '" stroke="#c99a86" stroke-width="2" stroke-dasharray="6 6"/>');
  else s += op(0.4, shape(sac, "#f0c8b2", false, 2));
  // الحبل: شريان ووريد
  var vR = o.vari ? PR2 : PR2, vL = o.vari ? wig(PL2.slice(3), 7 * o.vari, t) : PL2;
  s += tube(AR2, 4, ART) + tube(AL2, 4, ART);
  s += tube(vR, 7, VEIN) + (o.vari ? tube(PL2.slice(0, 4), 7, VEIN) + tube(vL, 7 + 5 * o.vari, "#5a6fc0") : tube(vL, 7, VEIN));
  if (o.mus) {   // العضلة المشمّرة: ألياف حوالين الحبل
    var mm = ""; [[PR2, -1], [PL2, 1]].forEach(function (q) { for (var i = 0; i < 4; i++) { var a = along(q[0], 0.72 + i * 0.07); mm += '<path d="M' + f(a[0] - 14) + ' ' + f(a[1]) + ' q14 ' + f(-8 + 4 * Math.sin(t * 4 + i)) + ' 28 0" stroke="' + MUS + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; } });
    s += op(o.mus, mm);
  }
  var hpL = PL2.slice().reverse().concat([[380, 291], [300, 292]]);
  if (o.hiL) s += op(o.hiL, '<path d="' + smooth(hpL) + '" stroke="#9cc4ff" stroke-width="16" fill="none" opacity=".45" stroke-linecap="round"/>') + op(o.hiL, flow(hpL, t, 9, "#9cc4ff", 0.35, 5));
  if (o.hiR) s += op(o.hiR, '<path d="' + smooth(PR2.slice().reverse()) + '" stroke="#9cc4ff" stroke-width="16" fill="none" opacity=".45" stroke-linecap="round"/>') + op(o.hiR, flow(PR2.slice().reverse().concat([[292, 330]]), t, 7, "#9cc4ff", 0.45, 5));
  if (o.artF) s += op(o.artF, flow(AR2, t, 5, "#ffb3a8", 0.4, 4) + flow(AL2, t, 5, "#ffb3a8", 0.4, 4));
  s += testis(tR[0], tR[1], 1, -1, { glow: o.glowR }) + testis(tL[0], tL[1], o.bigL || 1, 1, { glow: o.glowL });
  return s;
}

// ── أيقونات بسيطة ──
function thermoS(x, y, h, v, col) {   // ترمومتر رأسي: v من 0 لـ1
  col = col || RED; var g = R(-16, -h, 32, h, "#fff", 2.6, 16) + circle(0, 22, 30, col, false, 2.6);
  g += R(-7, -h + 12 + (h - 12) * (1 - v), 14, (h - 12) * v + 14, col, 0, 7);
  for (var i = 1; i < 6; i++) g += line(16, -h * i / 6, 28, -h * i / 6, INK, 2);
  return G(x, y, 1, g);
}
function shieldI(x, y, s, t) { return G(x, y, s, shape("M0 -70 L60 -48 C60 10 40 46 0 70 C-40 46 -60 10 -60 -48 Z", BLUE, true, 3) + '<path d="M-24 0 L-6 18 L26 -18" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', Math.sin(t * 2) * 4); }
function veinI(x, y, s, t) { return G(x, y, s, tube([[-50, -60], [-10, -20], [-30, 20], [20, 60]], 14, VEIN) + tube([[10, -60], [40, -20], [10, 20], [50, 60]], 10, ART) + flow([[-50, -60], [-10, -20], [-30, 20], [20, 60]], t, 4, "#9cc4ff", 0.5, 4)); }
function thermoI(x, y, s, t) { return G(x, y, s, thermoS(0, 40, 110, 0.55 + 0.1 * Math.sin(t * 2))); }
function snow(x, y, s, rot) { var g = ""; for (var i = 0; i < 6; i++) { var a = i * 60; g += '<g transform="rotate(' + a + ')">' + line(0, 0, 0, -40, BLUE, 5) + line(0, -26, -10, -36, BLUE, 4) + line(0, -26, 10, -36, BLUE, 4) + '</g>'; } return G(x, y, s, g, rot); }
function boltI(x, y, s) { return G(x, y, s, shape("M10 -50 L-24 6 L-2 6 L-12 50 L26 -8 L4 -8 Z", "#f2c14e", false, 2.6)); }
function thigh(x, y, side, k) {   // فخدة من قدام (قطاع) side = -1 شمال الشاشة
  var d = side < 0 ? "M-150 -300 L40 -300 C30 -150 30 0 46 300 L-150 300 Z" : "M150 -300 L-40 -300 C-30 -150 -30 0 -46 300 L150 300 Z";
  return G(x, y, 1, shape(d, SKX, true, 2.8));
}
// مشهد الفخدين بيقفلوا: off = فرق الارتفاع بين الخصيتين، c = قفلة الرجلين 0..1
function squeeze(t, off, c, crash) {
  var s = paper(), gap = lerp(190, 120, c);
  s += thigh(320 - gap, 560, -1) + thigh(320 + gap, 560, 1);
  var dx = lerp(66, 42, c), push = 0;
  var y1 = 560 - off / 2, y2 = 560 + off / 2;
  if (!off) { var sq = clamp((c - 0.55) / 0.45); s += testis(320 - dx, y1, 1.6, -1, {}) + testis(320 + dx, y2, 1.6, 1, {}); if (crash) s += op(sq, star(320, y1 - 10, 34 + 6 * Math.sin(t * 20), "#f2c14e", t * 40)); return s; }
  var sl = clamp((c - 0.4) / 0.6); s += testis(320 - dx + 26 * sl, y1 - 14 * sl, 1.6, -1, {}) + testis(320 + dx - 26 * sl, y2 + 14 * sl, 1.6, 1, {});
  return s;
}
// تمثال إغريقي من قدام (ورقة شجر مكان الأعضاء)
function statue(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-90, 0, 180, 60, MARBLED, 2.6, 4) + R(-100, -14, 200, 18, MARBLE, 2.4, 3);
  g += shape("M-34 -14 L-30 -190 L-6 -200 L-4 -14 Z", MARBLE, true, 2.4) + shape("M34 -14 L30 -190 L6 -200 L4 -14 Z", MARBLE, true, 2.4);
  g += shape("M-50 -200 C-60 -280 -56 -340 -40 -370 L40 -370 C56 -340 60 -280 50 -200 Z", MARBLE, true, 2.6);
  g += line(-30, -330, -10, -320, MARBLED, 2) + line(30, -330, 10, -320, MARBLED, 2) + line(0, -300, 0, -240, MARBLED, 2);
  g += '<path d="M-40 -366 C-70 -350 -84 -300 -78 -250" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-40 -366 C-70 -350 -84 -300 -78 -250" stroke="' + MARBLE + '" stroke-width="20" fill="none" stroke-linecap="round"/>';
  g += '<path d="M40 -366 C70 -350 84 -300 78 -250" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M40 -366 C70 -350 84 -300 78 -250" stroke="' + MARBLE + '" stroke-width="20" fill="none" stroke-linecap="round"/>';
  g += R(-10, -396, 20, 28, MARBLE, 2.2) + circle(0, -424, 32, MARBLE, false, 2.6);
  for (var i = 0; i < 7; i++) g += circle(-24 + i * 8, -448 + Math.abs(i - 3) * 3, 9, MARBLED, false, 1.4);
  g += shape("M0 -214 C-26 -222 -30 -196 -14 -186 C-26 -176 -10 -160 0 -170 C10 -160 26 -176 14 -186 C30 -196 26 -222 0 -214 Z", "#7a9a52", false, 2);
  return G(x, y, s, g);
}

// ════════════════ المشاهد ════════════════
var SY = 845;   // مستوى الخصية اليمين
// 0: الخصيتين في الكيس، خط مستوى متقطع والشمال تحته
shot(0, camMove([320, 820, 1.7], [320, 830, 1.5]), function (u, d, t) {
  var s = pelvis(t, { lowL: 36 + 3 * Math.sin(t * 2) });
  var k = ease((u - 0.4) / 0.8);
  s += op(k, '<path d="M200 ' + SY + ' L' + f(lerp(200, 440, k)) + ' ' + SY + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7"/>');
  s += arrow(410, SY, 410, SY + 36, ORANGE, 4, ease((u - 1.3) / 0.5)) + qMark(440, 730, (u - 2.0) / 0.4, t);
  return s;
});
// 1: عيب؟ ولا قاصد؟
shot(1, camMove([320, 820, 1.5], [320, 800, 1.3]), function (u, d, t) {
  var s = pelvis(t, {});
  s += wordChip("عيب خلقي؟", 210, 690, (u - 0.3) / 0.4, "#f6d6cf") + wordChip("قاصد؟", 440, 690, (u - 1.4) / 0.4, "#dfe9cf");
  s += op(ease((u - 1.8) / 0.4), lamp(440, 600, t, Math.sin(t * 6) > 0, 0.7));
  return s;
});
// 2: عند أغلب الرجالة الشمال هي اللي أوطى
shot(2, camMove([320, 820, 1.3], [320, 830, 1.45]), function (u, d, t) {
  var s = pelvis(t, { glowL: 0.6 + 0.3 * Math.sin(t * 4) });
  s += op(1, '<path d="M200 ' + SY + ' L440 ' + SY + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7"/>');
  s += label(288, 820, 190, 740, "اليمين", BLUE, ease((u - 0.5) / 0.7)) + label(372, 900, 420, 960, "الشمال", ORANGE, ease((u - 1.2) / 0.7));
  s += tag("أغلب الرجالة", 320, 680, (u - 2.4) / 0.4, INK, 24);
  return s;
});
// 3: مش صدفة: ٣ أسباب
shot(3, camMove([320, 600, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var s = pelvis(t, { org: 0.5 }) + op(0.55, '<rect width="640" height="1045" fill="' + PAPER + '"/>');
  s += T("صدفة", 320, 270, 50, INK, 900) + crossMark(320, 255, 1.0, (u - 0.3) / 0.4);
  s += pbub(125, 560, (u - 1.2) / 0.4, G(0, 0, 1.2, card(-80, -90, 160, 180) + thermoI(0, -10, 0.8, t))) + callout("1", 125, 420, (u - 1.3) / 0.3);
  s += pbub(320, 560, (u - 1.6) / 0.4, G(0, 0, 1.2, card(-80, -90, 160, 180) + shieldI(0, 0, 1.0, t))) + callout("2", 320, 420, (u - 1.7) / 0.3);
  s += pbub(515, 560, (u - 2.0) / 0.4, G(0, 0, 1.2, card(-80, -90, 160, 180) + veinI(0, 0, 1.0, t))) + callout("3", 515, 420, (u - 2.1) / 0.3);
  s += tag("تصميم", 320, 780, (u - 1.0) / 0.4, OLIVE, 34);
  return s;
});
// 4: أول سبب: الحرارة
shot(4, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + callout("1", 320, 200, (u - 0.1) / 0.3) + thermoS(320, 720, 440, 0.4 + 0.25 * ease(u / 1.2) + 0.03 * Math.sin(t * 5));
  s += arrows(t, 380, 600, 540, 420, 3, ORANGE, 60) + tag("الحرارة", 320, 880, (u - 0.6) / 0.4, ORANGE, 36);
  return s;
});
// 5: الحيوانات المنوية محتاجة حرارة أقل بـ٢–٣ درجات
shot(5, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.6), s = paper();
  s += thermoS(190, 700, 360, 0.78 + 0.02 * Math.sin(t * 4)) + T("الجسم", 190, 790, 30, INK, 800) + nb("٣٧°", 190, 280, (u - 0.4) / 0.4, 26);
  s += thermoS(450, 700, 360, lerp(0.78, 0.66, k), BLUE) + T("الخصية", 450, 790, 30, INK, 800) + nb("٣٤°–٣٥°", 450, 280, (u - 1.6) / 0.4, 26);
  s += arrow(250, 360, 390, 400, BLUE, 5, ease((u - 2.2) / 0.6)) + numBox("٢–٣ درجات أقل", 320, 900, (u - 2.8) / 0.4, 28);
  // حيوانات منوية بتعوم
  for (var i = 0; i < 4; i++) { var a = t * 1.2 + i * 1.6, x = 450 + Math.cos(a) * 80, y = 500 + Math.sin(a * 1.3) * 60; s += op(ease((u - 1.0) / 0.6), G(x, y, 0.6, E(0, 0, 10, 7, "#fff", 2) + '<path d="M-10 0 q-10 ' + f(8 * Math.sin(t * 12 + i)) + ' -20 0 q-10 ' + f(-8 * Math.sin(t * 12 + i)) + ' -20 0" stroke="' + INK + '" stroke-width="2" fill="none"/>', a * 57 + 180)); }
  return s;
});
// 6: عشان كده برّه الجسم
shot(6, camMove([320, 600, 1.0], [320, 680, 1.12]), function (u, d, t) {
  var s = pelvis(t, { heat: 0.8, org: 0.8 });
  s += arrows(t, 320, 640, 320, 760, 3, BLUE, 80) + tag("٣٧°", 320, 420, (u - 0.3) / 0.4, RED, 30);
  s += ring(320, 870, 120, t, ease((u - 0.9) / 0.6)) + tag("برّه الجسم", 320, 1000, (u - 1.3) / 0.4, BLUE, 28);
  return s;
});
// 7: العضلة المشمّرة: في البرد تشد لفوق، في الحر تنزّل
shot(7, camMove([320, 780, 1.45], [320, 790, 1.45]), function (u, d, t) {
  var cold = u < d * 0.55, k = cold ? ease((u - 1.0) / 0.9) : 1 - ease((u - d * 0.55) / 0.9);
  var s = pelvis(t, { lift: k, mus: 1 });
  s += label(268, 720, 170, 650, "العضلة المشمّرة", OLIVE, ease((u - 0.3) / 0.7), 18);
  s += cold ? op(ease((u - 0.8) / 0.4), snow(470, 650, 0.9, t * 20)) + tag("برد", 470, 740, (u - 1.0) / 0.4, BLUE, 24) : op(1, sunS(470, 650, 40, t)) + tag("حر", 470, 740, 1, ORANGE, 24);
  s += arrow(200, cold ? 920 : 780, 200, cold ? 780 : 920, cold ? BLUE : ORANGE, 5, cold ? ease((u - 1.0) / 0.6) : ease((u - d * 0.55) / 0.6));
  return s;
});
// 8: واحدة أعلى من التانية: ما بيلزقوش والحرارة بتطلع
shot(8, camMove([320, 830, 1.6], [320, 830, 1.7]), function (u, d, t) {
  var s = pelvis(t, {});
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(ease((u - 0.6) / 0.5) * Math.sin(p * Math.PI), '<path d="M' + f(312 + i * 8) + ' ' + f(900 - p * 120) + ' q12 -18 0 -36 q-12 -18 0 -36" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  s += arrow(300, 870, 270, 870, INK, 3, ease((u - 1.2) / 0.4)) + arrow(340, 870, 370, 870, INK, 3, ease((u - 1.2) / 0.4));
  s += tag("مسافة", 320, 740, (u - 1.6) / 0.4, BLUE, 22) + tag("الحرارة بتطلع", 320, 990, (u - 2.6) / 0.4, ORANGE, 22);
  return s;
});
// 9: تاني سبب: الحماية
shot(9, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  return paper() + callout("2", 320, 280, (u - 0.1) / 0.3) + pbub(320, 520, (u - 0.2) / 0.4, shieldI(0, 0, 2.2, t)) + tag("الحماية", 320, 760, (u - 0.6) / 0.4, BLUE, 36);
});
// 10: لو في نفس المستوى: الرجلين يقفلوا ويتزنقوا
shot(10, camMove([320, 560, 1.15], [320, 560, 1.25]), function (u, d, t) {
  var c = ease((u - 1.0) / 1.6), s = squeeze(t, 0, c, true);
  s += op(1, '<path d="M200 560 L440 560" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7"/>') + tag("نفس المستوى", 320, 330, (u - 0.2) / 0.4, INK, 24);
  s += arrow(110, 760, 200, 760, INK, 5, c) + arrow(530, 760, 440, 760, INK, 5, c) + crossMark(320, 800, 0.7, (u - 2.8) / 0.4);
  return s;
});
// 11: على ارتفاعين: بيتزحلقوا جنب بعض
shot(11, camMove([320, 560, 1.25], [320, 560, 1.15]), function (u, d, t) {
  var c = ease((u - 0.8) / 1.8), s = squeeze(t, 110, c);
  s += tag("ارتفاعين مختلفين", 320, 330, (u - 0.2) / 0.4, INK, 24);
  s += arrow(110, 760, 200, 760, INK, 5, c) + arrow(530, 760, 440, 760, INK, 5, c) + check(320, 820, (u - 2.8) / 0.4);
  s += op(ease((u - 1.6) / 0.4), arrow(300, 470, 316, 450, OLIVE, 4, 1) + arrow(340, 650, 324, 670, OLIVE, 4, 1));
  return s;
});
// 12: تالت سبب: الأوعية الدموية
shot(12, camMove([320, 540, 1.0], [320, 560, 1.02]), function (u, d, t) {
  var s = pelvis(t, { artF: 1, hiL: 0.6, hiR: 0.6 }) + op(0.6, '<rect width="640" height="1045" fill="' + PAPER + '"/>');
  s += callout("3", 320, 300, (u - 0.1) / 0.3) + pbub(320, 520, (u - 0.2) / 0.4, card(-110, -120, 220, 240) + veinI(0, 0, 1.4, t));
  s += tag("الأوعية الدموية", 320, 760, (u - 0.6) / 0.4, BLUE, 30);
  return s;
});
// 13: اتكونوا جنب الكلى ونزلوا قبل الولادة
shot(13, camMove([320, 560, 1.0], [320, 600, 1.0]), function (u, d, t) {
  var dr = ease((u - 1.4) / 2.0), s = pelvis(t, { drop: dr });
  s += label(186, 260, 100, 200, "الكلى", KIDD, ease((u - 0.3) / 0.6)) + label(456, 244, 540, 200, "الكلى", KIDD, ease((u - 0.5) / 0.6));
  s += tag("قبل الولادة", 320, 1000, (u - 2.6) / 0.4, ORANGE, 26);
  return s;
});
// 14: كل خصية متعلقة بحبل فيه شرايين وأوردة
shot(14, camMove([320, 620, 1.0], [320, 680, 1.08]), function (u, d, t) {
  var s = pelvis(t, { artF: ease((u - 0.4) / 0.5), hiL: ease((u - 1.2) / 0.5) * 0.6, hiR: ease((u - 1.2) / 0.5) * 0.6 });
  s += label(258, 600, 140, 560, "الحبل", OLIVE, ease((u - 0.4) / 0.6)) + label(372, 520, 510, 470, "شريان", RED, ease((u - 1.1) / 0.6)) + label(404, 600, 520, 640, "وريد", BLUE, ease((u - 1.7) / 0.6));
  return s;
});
// 15: الوريد الشمال بيصب في وريد الكلية الشمال: مشوار أطول
shot(15, camMove([400, 560, 1.15], [400, 440, 1.3]), function (u, d, t) {
  var s = pelvis(t, { hiL: ease((u - 0.2) / 0.5) });
  s += label(408, 500, 520, 520, "الوريد الشمال", BLUE, ease((u - 0.3) / 0.6), 18) + label(400, 291, 470, 200, "وريد الكلية", KIDD, ease((u - 1.2) / 0.6), 18);
  s += ring(408, 292, 34, t, ease((u - 1.6) / 0.6)) + tag("مشوار أطول", 400, 700, (u - 2.4) / 0.4, ORANGE, 24);
  return s;
});
// 16: الوريد اليمين بيصب على طول في الوريد الكبير
shot(16, camMove([400, 440, 1.3], [260, 520, 1.25]), function (u, d, t) {
  var s = pelvis(t, { hiR: ease((u - 0.3) / 0.5), hiL: 0.25 });
  s += label(292, 260, 180, 200, "الوريد الكبير", BLUE, ease((u - 1.0) / 0.6), 18) + ring(292, 392, 30, t, ease((u - 1.2) / 0.5));
  s += tag("على طول", 240, 700, (u - 1.8) / 0.4, OLIVE, 24);
  return s;
});
// 17: الحبل الشمال أطول، فالشمال بتنزل أوطى
shot(17, camMove([320, 600, 1.0], [320, 680, 1.08]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.2), lo = ease((u - 1.6) / 0.9), s = pelvis(t, { lowL: lerp(10, 42, lo), hiL: 0.4, hiR: 0.4 });
  s += op(k, R(196, 392, 10, 410 * k, OLIVE, 2, 3) + T("أقصر", 172, 620, 22, OLIVE, 800)) + op(k, R(452, 292, 10, (556 + 32 * lo) * k, ORANGE, 2, 3) + T("أطول", 490, 620, 22, ORANGE, 800));
  s += arrow(412, 845, 412, 880, ORANGE, 4, lo) + tag("أوطى", 470, 940, (u - 2.2) / 0.4, ORANGE, 24);
  return s;
});
// 18: دوالي الخصية في الشمال: ٩٠٪
shot(18, camMove([340, 700, 1.15], [360, 740, 1.3]), function (u, d, t) {
  var v = ease((u - 0.4) / 1.2), s = pelvis(t, { vari: v, hiL: 0.3 });
  s += label(372, 720, 480, 650, "دوالي", "#5a6fc0", ease((u - 1.0) / 0.6));
  var p = ease((u - 2.0) / 1.6) * 0.9;
  s += pbub(170, 900, (u - 1.8) / 0.4, card(-90, -100, 180, 200) + pie(0, -14, 60, p, ORANGE) + T(ar(Math.round(p * 100)) + "٪", 0, 76, 30, INK, 900));
  return s;
});
// 19: اليمين غالبًا أكبر وأتقل
shot(19, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var tilt = -0.14 * ease((u - 0.6) / 1.0) + Math.sin(t * 3) * 0.01, s = paper();
  s += scale2(320, 400, t, tilt, testis(0, -52, 1.55, -1, {}), testis(0, -44, 1.35, 1, {}));
  s += T("اليمين", 120, 300, 34, BLUE, 900) + T("الشمال", 520, 300, 34, ORANGE, 900);
  s += tag("أكبر وأتقل", 140, 850, (u - 1.6) / 0.4, BLUE, 26);
  return s;
});
// 20: طبيعي… بس وجع مفاجئ أو تورم أو كتلة: دكتور فورًا
shot(20, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + check(320, 230, (u - 0.2) / 0.4) + T("طبيعي", 320, 320, 34, OLIVE, 900);
  var it = [["وجع مفاجئ", boltI(0, -20, 0.9)], ["تورم", circle(0, -20, 34 + 4 * Math.sin(t * 5), "#f0b4a2", true, 2.6)], ["كتلة", testis(0, -20, 0.7, 1, {}) + circle(10, -8, 9, RED, false, 2)]];
  for (var i = 0; i < 3; i++) s += pbub(125 + i * 195, 540, (u - 1.4 - i * 0.6) / 0.4, G(0, 0, 1.08, card(-80, -90, 160, 180, "#fbe6df") + it[i][1] + T(it[i][0], 0, 62, 22, RED, 900)));
  s += pbub(320, 800, (u - 4.0) / 0.4, card(-170, -60, 340, 120, "#e3efe3") + R(-140, -30, 60, 60, "#fff", 2.4, 8) + R(-122, -22, 24, 44, RED, 0) + R(-132, -12, 44, 24, RED, 0) + T("دكتور فورًا", 40, 14, 36, INK, 900));
  return s;
});
// 21: ١٩٧٦: عالم بريطاني درس أكتر من مية تمثال إغريقي
shot(21, camMove([320, 560, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = dark(MUSEUM) + R(0, 860, 640, 185, "#4a443d", 0);
  for (var i = 0; i < 3; i++) s += op(ease((u - 0.6 - i * 0.3) / 0.5), statue(130 + i * 190, 860, 0.85, t, {}));
  s += cal(130, 240, "١٩٧٦", (u - 0.3) / 0.4, 0.8) + numBox("+١٠٠ تمثال", 430, 220, (u - 3.0) / 0.4, 28);
  s += op(ease((u - 1.8) / 0.5), G(320, 560 + Math.sin(t * 2) * 6, 1, circle(0, 0, 50, "rgba(255,255,255,.18)", false, 4) + line(36, 36, 80, 80, INK, 12) + line(36, 36, 80, 80, "#b98a54", 7)));
  return s;
});
// 22: الارتفاع صح… بس الحجم غلط
shot(22, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 330, (u - 0.2) / 0.4, card(-270, -140, 540, 260) + T("الارتفاع", 150, -70, 34, INK, 900) + testis(-20, 0, 1.2, -1, {}) + testis(70, 34, 1.2, 1, {}) + G(-190, 10, 1.1, check(0, 0, 1)));
  s += pbub(320, 680, (u - 2.0) / 0.4, card(-270, -140, 540, 260) + T("الحجم", 150, -70, 34, INK, 900) + testis(-20, 0, 1.0, -1, {}) + testis(80, 30, 1.45, 1, {}) + G(-190, 10, 1.1, crossMark(0, 0, 1, 1)));
  s += tag("الحقيقة: اليمين أكبر", 320, 920, (u - 3.2) / 0.4, BLUE, 26);
  return s;
});
