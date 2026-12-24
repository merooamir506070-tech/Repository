// تلامس الجلد أثناء النوم: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: سرير من فوق bedTop() والزوجين متغطيين لحد الرقبة، وقطاع الجلد skinT() للحرارة والأعصاب (4–6، 9–10)، وإيدين ماسكين بعض clasp().
var OXT = "#e0708a", COOL = "#5f9ccf", WARM = "#f08a3a", NERV = "#e8b93a", CRT = "#c9603a", WOODB = "#8c6a4a", HERC = "#d2688a", HIMC = "#4f86c6", NIGHTB = "#465170";
var PAJM = "#8fb3cf", PAJW = "#e9b3bd";

function handTap(x, y, s, rot) { return hand(x, y, s, rot); }
function glowAt(x, y, r, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#glowO)" opacity="' + f(clamp(k)) + '"/>'; }
function strokeP(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }

// ══ راس شرح جديدة (قطاع سهمي بشكل زيزو): كتاف بقميص أزرق وياقة، شعر قصير، ودن، والمخ متلوّن بفصوصه، وتحت المهاد والغدة النخامية واضحين ══
var HNN = 0;
function headNew(x, y, s, t, o) {
  o = o || {}; var id = "hn" + (++HNN), g = "";
  var HEAD = "M-46 300 L-40 200 C-150 186 -224 108 -226 -8 C-228 -150 -126 -236 8 -236 C134 -236 214 -160 220 -58 C222 -34 220 -20 226 -4 C234 16 246 36 258 60 C250 70 240 72 232 74 C236 88 234 100 228 110 C232 126 226 142 212 150 C206 176 190 196 160 200 C128 204 108 214 100 240 L96 300 Z";
  var SK = "M-150 128 C-218 76 -216 -142 -122 -204 C-40 -250 112 -240 178 -154 C214 -104 214 -40 204 -2 C196 28 176 44 154 44 C126 44 112 62 102 84 L40 116 C0 144 -80 156 -150 128 Z";
  var BR = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
  g += '<defs><clipPath id="' + id + 'b"><path d="' + BR + '"/></clipPath></defs>';
  // كتاف وقميص بياقة
  g += shape("M-250 420 C-250 330 -170 290 -60 280 L120 280 C220 290 290 330 290 420 Z", SHIRT, true, 2.8);
  g += shape("M-50 276 L20 330 L-20 360 L-70 290 Z", "#44698c", false, 2.2) + shape("M100 276 L40 330 L80 358 L118 290 Z", "#44698c", false, 2.2);
  for (var b = 0; b < 2; b++) g += circle(30, 370 + b * 30, 4, INK, false, 0);
  // الراس والرقبة
  g += '<path d="' + HEAD + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="' + HEAD + '" fill="url(#hatch)" opacity=".3"/>';
  // شعر قصير بخصلات
  g += '<path d="M-232 -10 C-238 -130 -160 -238 0 -246 C130 -250 204 -186 222 -110 C200 -120 190 -150 160 -166 C150 -150 130 -156 120 -176 C100 -160 70 -170 60 -190 C40 -172 0 -180 -14 -196 C-40 -176 -90 -180 -110 -196 C-130 -170 -170 -160 -190 -120 C-200 -80 -210 -40 -232 -10 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الجمجمة رفيعة
  g += '<path d="' + SK + '" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>';
  // المخ بفصوصه
  g += '<g clip-path="url(#' + id + 'b)">';
  g += '<path d="M30 -260 L300 -260 L300 100 L70 100 L50 20 Z" fill="#f2c48d"/>';
  g += '<path d="M30 -260 L50 20 L-60 -20 L-130 -260 Z" fill="#d9c6e8"/>';
  g += '<path d="M-130 -260 L-60 -20 L-90 120 L-260 120 L-260 -260 Z" fill="#bcd6ea"/>';
  g += '<path d="M-60 -20 L50 20 L70 100 L-90 120 Z" fill="#cfe2b8"/>';
  ["M-170 -60 C-150 -90 -160 -120 -130 -140", "M-140 0 C-110 -30 -130 -60 -96 -84", "M-80 -160 C-50 -176 -20 -168 0 -192", "M70 -176 C96 -150 120 -166 140 -146", "M120 -100 C150 -80 156 -50 178 -48", "M90 -40 C110 -30 120 -10 150 -14", "M-40 -110 C-20 -90 0 -110 20 -94", "M-10 30 C10 20 30 34 50 30", "M-60 60 C-40 46 -20 60 0 52"].forEach(function (d) { g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>'; });
  g += '<path d="M40 -214 C30 -140 60 -60 50 20" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>';
  g += '</g><path d="' + BR + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  // الجسم الجاسئ
  g += '<path d="M-90 -14 C-70 -70 60 -84 104 -26 C76 -50 -46 -50 -70 -4 Z" fill="#fbf4ea" stroke="' + INK + '" stroke-width="2"/>';
  // المخيخ بخطوط
  g += E(-108, 108, 56, 34, "#e3a79c", 2.4);
  for (var i = 0; i < 5; i++) g += '<path d="M' + (-156 + i * 6) + ' ' + (92 + i * 8) + ' q44 -14 94 0" stroke="#b96f66" stroke-width="2" fill="none"/>';
  // جذع المخ والحبل الشوكي
  g += '<path d="M-20 46 C-24 90 -16 112 -26 140 C-34 168 -38 200 -42 300 L-8 300 C-4 200 4 168 12 140 C22 110 20 86 18 50 Z" fill="#f0c49a" stroke="' + INK + '" stroke-width="2.4"/>';
  // تحت المهاد والغدة النخامية
  g += '<path d="M40 56 L54 76" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + E(56, 84, 14, 10, "#e58fa8", 2.2) + E(38, 50, 22, 14, "#f6b5c8", 2.2) + '<ellipse cx="38" cy="50" rx="22" ry="14" fill="url(#hatch)" opacity=".4"/>';
  // الوش: عين مقفولة مرتاحة وحاجب ودن
  g += '<path d="M194 -4 q16 8 30 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M196 2 l-3 6 M206 6 l-1 6 M216 5 l1 6" stroke="' + INK + '" stroke-width="1.4"/>';
  g += '<path d="M190 -26 q18 -10 36 -2" stroke="' + HAIRC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M220 150 q8 5 14 -2" stroke="#9a5a4a" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}

function hearts(x, y, t, k, n, col) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = (t * 0.4 + i / (n || 6)) % 1; s += op(k * Math.sin(p * 3.14), heart(x + Math.sin(p * 6 + i) * 30 + (hash(i) - 0.5) * 80, y - p * 200, 0.5 + 0.3 * hash(i + 4), col || OXT)); } return s; }
// ══ وش من قدام (نايم): m راجل / w ست ══
function faceTop(x, y, s, rot, who, o) {
  o = o || {}; var w = who === "w", H = w ? "#2b1d16" : HAIRC, g = "";
  if (w) g += shape("M-58 -20 C-70 -90 60 -96 62 -22 C70 20 92 60 86 118 C60 128 40 116 34 80 L-34 60 C-52 40 -56 10 -58 -20 Z", H, false, 2.4) + strokeP("M58 0 C66 40 78 70 74 108 M48 20 C54 60 62 80 58 108", "#4a3226", 2);
  else g += E(-55, 6, 10, 15, SKINS, 2) + E(55, 6, 10, 15, SKINS, 2);
  g += shape("M-52 -14 C-52 -70 52 -70 52 -14 C53 24 34 66 0 68 C-34 66 -53 24 -52 -14 Z", SKINB, false, 2.6);
  g += E(-29, 26, 11, 7, "#f0a58e", 0, ' opacity=".55"') + E(29, 26, 11, 7, "#f0a58e", 0, ' opacity=".55"');
  if (w) g += shape("M-54 0 C-60 -74 -10 -78 6 -74 C52 -72 60 -30 56 6 C48 -14 34 -34 8 -44 C-10 -32 -42 -26 -54 0 Z", H, false, 2.2);
  else g += shape("M-54 -2 C-62 -60 -30 -82 4 -80 C44 -80 62 -48 54 -2 C50 -18 46 -30 40 -38 C20 -32 -10 -32 -30 -42 C-42 -34 -50 -20 -54 -2 Z", H, false, 2.2);
  g += strokeP("M-34 -14 q11 -7 22 -1 M12 -15 q11 -6 22 1", H, w ? 3 : 5);
  if (o.awake) g += E(-22, 4, 9, 6, "#fff", 1.8) + E(22, 4, 9, 6, "#fff", 1.8) + circle(-20 + (o.look || 0), 4, 4, "#3a2a20", false, 0) + circle(24 + (o.look || 0), 4, 4, "#3a2a20", false, 0);
  else g += strokeP("M-33 3 q11 9 22 0 M11 3 q11 9 22 0", INK, 2.8) + (w ? strokeP("M-32 6 l-4 4 M-24 9 l-1 5 M32 6 l4 4 M24 9 l1 5", INK, 1.8) : "");
  g += strokeP("M-2 8 q-6 14 3 16", "#b9785c", 2.2);
  g += o.sad ? strokeP("M-10 46 q10 -7 20 0", "#a8514a", 3) : strokeP("M-12 42 q12 9 24 0", w ? "#c4535a" : "#a8514a", w ? 4 : 3);
  if (!w) g += '<path d="M-44 28 C-34 62 -14 68 0 68 C14 68 34 62 44 28 C36 50 20 54 0 54 C-20 54 -36 50 -44 28 Z" fill="' + HAIRC + '" opacity=".13"/>';
  return G(x, y, s, g, rot);
}
// ══ السرير من فوق. o.gap البعد بينهم، o.paj بيجامات باينة، o.warm نور عند التلامس، o.core توهج الحرارة، o.clothes البيجامات مطوية جنب السرير ══
function bedTop(t, o) {
  o = o || {}; var br = Math.sin(t * 1.5) * 4, gp = o.gap || 0, s = "", top = o.paj ? 500 : 432;
  s += R(-600, -600, 1840, 2300, NIGHTB, 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchW)" opacity=".10"/>';
  for (var i = 0; i < 12; i++) s += line(-600, i * 110 - 100, 1240, i * 110 - 100, "#39435e", 2);
  s += R(20, 640, 600, 470, "#8a6f86", 2.4, 24) + R(34, 654, 572, 440, "none", 2, 18).replace('fill="none"', 'fill="none" stroke-dasharray="10 8"');
  s += R(60, 130, 520, 60, WOODB, 2.8, 14) + '<rect x="60" y="130" width="520" height="60" rx="14" fill="url(#hatch)" opacity=".5"/>';
  s += R(76, 178, 488, 850, "#efe9da", 2.8, 22);
  [[196, -3], [444, 3]].forEach(function (p) { s += G(p[0], 312, 1, shape("M-104 -76 C-60 -90 60 -90 104 -76 C116 -30 116 30 104 76 C60 88 -60 88 -104 76 C-116 30 -116 -30 -104 -76 Z", "#fbf7ec", false, 2.4) + strokeP("M-88 -56 q14 10 16 26 M88 56 q-14 -10 -16 -26", "#cfc6b0", 2.4), p[1]); });
  var mx = 238 - gp, wx = 402 + gp;
  if (o.paj) {
    s += shape("M" + (mx - 118) + " 560 C" + (mx - 118) + " 440 " + (mx - 60) + " 418 " + mx + " 416 C" + (mx + 50) + " 418 " + (mx + 92) + " 440 " + (mx + 92) + " 560 Z", PAJM, true, 2.6) + strokeP("M" + (mx - 26) + " 416 L" + mx + " 450 L" + (mx + 26) + " 416", INK, 2.4);
    s += shape("M" + (wx - 86) + " 560 C" + (wx - 86) + " 444 " + (wx - 50) + " 420 " + wx + " 418 C" + (wx + 56) + " 420 " + (wx + 106) + " 444 " + (wx + 106) + " 560 Z", PAJW, true, 2.6) + strokeP("M" + (wx - 24) + " 418 L" + wx + " 450 L" + (wx + 24) + " 418", INK, 2.4);
    s += R(mx - 13, 386, 26, 36, SKINB, 0) + R(wx - 12, 386, 24, 36, SKINB, 0);
  }
  s += faceTop(wx, 338 + br * 0.3, 1.12, -9, "w", o) + faceTop(mx, 334 - br * 0.3, 1.18, 9, "m", o);
  // البطانية
  var b = "M60 " + f(top + 14) + " C120 " + f(top - 8 + br) + " 180 " + f(top - 14 + br) + " " + f(mx) + " " + f(top - 6 + br) + " C" + f(mx + 50) + " " + f(top + 2 + br) + " " + f(wx - 50) + " " + f(top + 2 + br) + " " + f(wx) + " " + f(top - 6 + br) + " C470 " + f(top - 14 + br) + " 530 " + f(top - 8 + br) + " 580 " + f(top + 14);
  s += '<path d="' + b + ' L590 1036 C400 1052 240 1052 50 1036 Z" fill="#7e9cc4" stroke="' + INK + '" stroke-width="2.8"/><path d="' + b + ' L590 1036 C400 1052 240 1052 50 1036 Z" fill="url(#hatch)" opacity=".35"/>';
  s += clipD(b + " L590 " + (top + 62) + " C400 " + (top + 76) + " 240 " + (top + 76) + " 50 " + (top + 62) + " Z", R(0, top - 40, 640, 140, "#dbe6f2", 0)) + '<path d="M54 ' + (top + 62) + ' C240 ' + (top + 76) + ' 400 ' + (top + 76) + ' 586 ' + (top + 62) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  s += strokeP("M" + (mx - 100) + " " + (top + 110) + " C" + (mx - 122) + " 720 " + (mx - 80) + " 860 " + (mx - 60) + " 990 M" + (mx + 74) + " " + (top + 120) + " C" + (mx + 60) + " 740 " + (mx + 50) + " 860 " + (mx + 30) + " 990 M" + (wx + 104) + " " + (top + 110) + " C" + (wx + 118) + " 720 " + (wx + 80) + " 860 " + (wx + 56) + " 990 M" + (wx - 40) + " 700 C" + (wx - 60) + " 800 " + (wx - 40) + " 900 " + (wx - 30) + " 990", "#5f7ea6", 3);
  if (o.core) s += glowAt(mx - 10, 640, 150 + 8 * Math.sin(t * 3), o.core) + glowAt(wx + 10, 640, 140 + 8 * Math.sin(t * 3 + 1), o.core);
  if (o.warm) s += glowAt(320, 400, 100 + 8 * Math.sin(t * 3), o.warm);
  if (o.dim) s += '<rect x="-600" y="-600" width="1840" height="2300" fill="#10141c" opacity="' + f(0.45 * o.dim) + '"/>';
  return s;
}
// بيجامة مطوية
function folded(x, y, s, col, rot) { return G(x, y, s, R(-60, 10, 120, 26, col, 2.4, 8) + R(-56, -18, 112, 30, col, 2.4, 8) + '<rect x="-56" y="-18" width="112" height="30" rx="8" fill="url(#hatch)" opacity=".5"/>' + strokeP("M-20 -18 L0 0 L20 -18", INK, 2.2), rot || 0); }

// ══ قطاع الجلد. o.heat حرارة طالعة، o.block القماش حابسها، o.cloth قماش (0..1)، o.lift رفعه، o.sweat عرق، o.evap بيتبخر، o.nerve أعصاب ظاهرة، o.fire الأعصاب بتنبض ══
var SY = 610;
var LOOPX = [110, 330, 540], NM = [[760, 985], [600, 940], [470, 870], [390, 800]];
var NB = [[[600, 940], [560, 820], [580, 740], [566, 672]], [[470, 870], [470, 780], [444, 720], [452, 668]], [[390, 800], [398, 740], [380, 700], [386, 668]], [[390, 800], [300, 770], [270, 720], [262, 670]], [[390, 800], [220, 810], [190, 740], [196, 670]]];
function skinT(t, o) {
  o = o || {}; var s = paper(), i, j, n;
  s += R(-600, SY + 300, 1840, 700, "#f3dc8e", 0); for (i = 0; i < 26; i++) s += E(-180 + (i % 13) * 82 + (i > 12 ? 40 : 0), SY + 345 + Math.floor(i / 13) * 66, 40, 30, "#f7e6a8", 1.6);
  s += R(-600, SY + 56, 1840, 256, "#f6d9c8", 0) + '<rect x="-600" y="' + (SY + 56) + '" width="1840" height="256" fill="url(#hatch)" opacity=".18"/>';
  s += strokeP("M-300 " + (SY + 310) + " C0 " + (SY + 290) + " 300 " + (SY + 328) + " 940 " + (SY + 304), INK, 2);
  // البشرة: صفوف خلايا
  var bw = "M-300 " + SY; for (i = -300; i <= 940; i += 40) bw += " Q" + (i + 20) + " " + (SY - 7) + " " + (i + 40) + " " + SY;
  var bb = ""; for (i = 960; i > -300; i -= 40) bb += " Q" + (i - 20) + " " + (SY + 74) + " " + (i - 40) + " " + (SY + 54);
  s += '<path d="' + bw + " L980 " + (SY + 54) + " L960 " + (SY + 54) + bb + ' Z" fill="#efbfa2" stroke="' + INK + '" stroke-width="2.6"/>';
  for (j = 0; j < 3; j++) for (i = 0; i < 22; i++) s += E(-90 + i * 40 + (j % 2) * 20, SY + 13 + j * 15, 15, 4.6, "#f7d3bd", 1, ' opacity=".8"');
  // الشعيرات الدموية: شريان أحمر ووريد أزرق وحلقات
  if (!o.noVes) {
    var A = [[-100, SY + 280], [160, SY + 268], [420, SY + 286], [760, SY + 270]], V = [[-100, SY + 306], [200, SY + 296], [460, SY + 312], [760, SY + 298]], vw = 9 + 5 * (o.wide || 0);
    s += tube(V, 11, "#7f9fc6") + tube(A, 12, "#c4544a");
    LOOPX.forEach(function (x) { var P = [[x - 22, SY + 274], [x - 20, SY + 170], [x - 10, SY + 92], [x + 6, SY + 86], [x + 16, SY + 100], [x + 24, SY + 180], [x + 28, SY + 300]]; s += tube(P.slice(3), vw, "#8fa6cc") + tube(P.slice(0, 4), vw, "#d0665a") + flow(P, t, 5, "#fbe0d8", 0.35, 3.6); });
    s += flow(A, t, 9, "#fbe0d8", 0.18, 4);
  }
  // غدة عرق
  if (o.gland) { var GX = 220; s += tube([[GX, SY + 2], [GX + 8, SY + 40], [GX - 6, SY + 90], [GX + 4, SY + 170]], 7, "#9cc3dd") + tube([[GX + 4, SY + 170], [GX - 30, SY + 190], [GX + 34, SY + 206], [GX - 32, SY + 222], [GX + 30, SY + 238], [GX - 14, SY + 250]], 12, "#9cc3dd"); }
  // الأعصاب
  if (o.nerve) { var nk = clamp(o.nerve), fr = o.fire || 0, nn = "";
    NB.forEach(function (P) { nn += tube(P, 5, NERV); }); nn += tube(NM, 12, NERV);
    NB.forEach(function (P) { var e = P[3]; nn += glowAt(e[0], e[1], 34 + 6 * Math.sin(t * 7), fr) + strokeP("M" + e[0] + " " + e[1] + " l-11 -14 M" + e[0] + " " + e[1] + " l0 -18 M" + e[0] + " " + e[1] + " l11 -14", INK, 5) + strokeP("M" + e[0] + " " + e[1] + " l-11 -14 M" + e[0] + " " + e[1] + " l0 -18 M" + e[0] + " " + e[1] + " l11 -14", NERV, 2.6); });
    if (fr > 0) { NB.forEach(function (P, q) { nn += op(fr, flow(P.slice().reverse(), t + q * 0.17, 2, "#fff6c8", 0.8, 5.5)); }); nn += op(fr, flow(NM.slice().reverse(), t, 5, "#fff6c8", 0.7, 7)); }
    s += op(nk, nn); }
  // الحرارة
  if (o.heat) { var ht = o.block ? SY - 14 - (o.lift || 0) * 300 : SY - 300; for (i = 0; i < 7; i++) { var hx = 60 + i * 88, p0 = (t * 0.32 + hash(i)) % 1, y0 = SY + 90, y1 = Math.max(ht, SY - 300); s += op(clamp(o.heat) * 0.9, waveRay(hx, y0, hx, y1, t, WARM, 8, 46, 1, 5)) + op(clamp(o.heat) * Math.sin(p0 * 3.14), glowAt(hx, lerp(y0, y1, p0), 24, 1)) + (o.block && !(o.lift > 0.3) ? "" : op(clamp(o.heat), strokeP("M" + (hx - 12) + " " + (y1 + 12) + " L" + hx + " " + (y1 - 6) + " L" + (hx + 12) + " " + (y1 + 12), WARM, 5))); } }
  if (o.block && o.block > 0) for (i = 0; i < 6; i++) { var q = (t * 0.5 + i / 6) % 1, bx = 100 + i * 88; s += op(o.block * Math.sin(q * 3.14), strokeP("M" + (bx - 26) + " " + f(SY - 24) + " q26 -26 52 0 l-4 " + f(16) + " m4 -16 l-16 2", CRT, 5)); }
  // عرق على السطح
  var sw = o.sweat || 0, ev = o.evap || 0;
  if (sw > 0) for (i = 0; i < 9; i++) { var k = clamp(sw * 9 - i) * (1 - 0.85 * ev); s += E(50 + i * 68 + hash(i) * 20, SY - 6, 20 * k, 13 * k, "#a9d3ec", 2) + E(44 + i * 68 + hash(i) * 20, SY - 10, 5 * k, 3 * k, "#fff", 0); }
  if (ev > 0) for (i = 0; i < 16; i++) { var pe = (t * 0.4 + hash(i + 2)) % 1; s += op(ev * Math.sin(pe * 3.14), circle(40 + hash(i) * 560 + pe * 60, SY - 20 - pe * 260, 5 + 4 * hash(i + 5), "#cfe6f4", false, 1.4)); }
  // القماش التقيل
  if (o.cloth) { var cy = SY - 130 - (o.lift || 0) * 420, c = ""; c += '<path d="M-300 ' + cy; for (i = -300; i < 940; i += 62) c += " q15.5 -12 31 0 t31 0"; c += " V" + (cy + 96) + " H-300 Z" + '" fill="#6f5a86" stroke="' + INK + '" stroke-width="2.8"/>'; for (j = 0; j < 3; j++) for (i = 0; i < 34; i++) c += strokeP("M" + (-200 + i * 32 + (j % 2) * 16) + " " + (cy + 24 + j * 27) + " l9 10 l9 -10", "#a793bd", 4); s += op(o.cloth, c); }
  return s;
}
// صباع بيلمس السطح عند x
function finger(x, y, rot) {
  var g = shape("M-46 -60 C-46 6 46 6 46 -60 L58 -560 L-60 -560 Z", SKINB, true, 3) + shape("M40 -40 C50 -60 52 -100 49 -132 C36 -134 28 -120 28 -92 C28 -66 32 -46 40 -40 Z", "#fbe4d8", false, 2.2);
  g += strokeP("M-46 -196 q18 9 36 2 M-47 -212 q18 9 34 3 M-52 -390 q20 10 40 2", "#c98f70", 2.6);
  return G(x, y, 1, '<g transform="scale(-1 1)">' + g + "</g>", rot);
}
// ══ ترمومتر: v من 0 لـ1 ══
function therm(x, y, h, v, t, col) {
  var g = R(-20, -h, 40, h + 10, "#fdfaf2", 3, 20) + circle(0, 26, 36, col, false, 3) + R(-10, -h * v, 20, h * v + 14, col, 0, 10);
  for (var i = 1; i < 8; i++) g += line(20, -h * i / 8, i % 2 ? 30 : 38, -h * i / 8, INK, 2.4);
  return G(x, y, 1, g + E(-12, 14, 7, 10, "#fff", 0, ' opacity=".6"'));
}
// ══ إيدين ماسكين بعض: دراع من الشمال (الراجل) ودراع من اليمين (الست) ══
function clasp(x, y, s, t, k) {
  k = k == null ? 1 : clamp(k); var dx = (1 - k) * 190, sq = Math.sin(t * 2) * 1.5, g = "", fg = "";
  // إيد الست (ورا)
  var L2 = shape("M420 -58 L190 -44 C150 -52 110 -58 60 -50 C20 -46 -30 -34 -52 -18 C-66 -4 -54 8 -36 6 C-46 20 -34 32 -18 30 C-20 44 -4 52 12 46 C20 60 44 62 70 56 C120 62 160 56 190 48 L420 66 Z", "#f7d3b8", true, 3);
  L2 += shape("M440 -84 L236 -62 C228 -20 228 30 236 68 L440 92 Z", BLOUSE, true, 3) + shape("M252 -66 L230 -62 C222 -20 222 30 230 70 L252 72 Z", BLOUSED, false, 2.4);
  // إيد الراجل (قدام): ضهر الإيد، والصوابع ملفوفة
  var P = shape("M-440 -66 L-190 -52 C-150 -62 -110 -66 -70 -58 C-44 -52 -22 -42 -8 -28 C6 0 2 34 -18 54 C-60 72 -130 70 -190 60 L-440 78 Z", SKINB, true, 3);
  P += shape("M-460 -96 L-240 -74 C-230 -26 -230 36 -240 80 L-460 104 Z", SHIRT, true, 3) + shape("M-258 -76 L-232 -74 C-222 -26 -222 36 -232 82 L-258 80 Z", "#44698c", false, 2.4);
  for (var i = 0; i < 4; i++) { var fy = -36 + i * 25; fg += shape("M-34 " + (fy - 12) + " C10 " + (fy - 18) + " 50 " + (fy - 15) + " " + (76 - Math.abs(i - 1.3) * 9) + " " + (fy - 8) + " C" + (90 - Math.abs(i - 1.3) * 9) + " " + (fy - 2) + " " + (88 - Math.abs(i - 1.3) * 9) + " " + (fy + 12) + " " + (72 - Math.abs(i - 1.3) * 9) + " " + (fy + 13) + " C40 " + (fy + 14) + " 6 " + (fy + 12) + " -34 " + (fy + 13), SKINB, false, 2.6) + strokeP("M14 " + (fy - 8) + " q5 8 0 15", "#c98f70", 2); }
  var th = shape("M-96 -56 C-70 -86 -30 -92 6 -84 C28 -80 30 -60 10 -56 C-14 -54 -34 -48 -52 -34 Z", SKINB, false, 2.8);
  g += G(dx, sq, 1, L2) + G(-dx, -sq, 1, P + (k > 0.6 ? fg + th : fg + th));
  return G(x, y, s, g);
}
// ══ خطوط نبض ══
function ecgP(x, y, w, t, col, ph, sw) { var P = "", N = 150; for (var i = 0; i <= N; i++) { var q = ((i / N * 3.2 - t * 0.9 + ph) % 1 + 1) % 1, v = 0; if (q > 0.40 && q < 0.44) v = 14; else if (q >= 0.44 && q < 0.48) v = -62; else if (q >= 0.48 && q < 0.52) v = 26; else if (q > 0.62 && q < 0.76) v = -12 * Math.sin((q - 0.62) / 0.14 * 3.14); P += (i ? "L" : "M") + f(x + w * i / N) + " " + f(y + v) + " "; } return strokeP(P, col, sw || 5); }
// وصول إيد لنقطة (IK): يرجع زوايا الدراع
function armTo(P, s, x, y, tx, ty, n, bend) { var J = joints(P), S = [x + J.S[0] * s, y + J.S[1] * s], dx = (tx - S[0]) / s, dy = (ty - S[1]) / s, D = Math.min(57, Math.max(4, Math.hypot(dx, dy))), a = Math.atan2(dy, dx), c = Math.acos(clamp((900 + D * D - 784) / (60 * D) * 0.5 + 0.5) * 2 - 1); var ua = a + (bend || 1) * c, ex = Math.cos(ua) * 30, ey = Math.sin(ua) * 30, fx = Math.cos(a) * D - ex, fy = Math.sin(a) * D - ey; var Q = {}; for (var k in P) Q[k] = P[k]; Q["ua" + n] = ua * 57.296; Q["fa" + n] = Math.atan2(fy, fx) * 57.296; return Q; }
function chair(x, y, s) { return G(x, y, s, R(-52, 0, 92, 14, WOODB, 2.6, 4) + R(-60, -130, 14, 250, WOODB, 2.6, 4) + R(24, 14, 12, 106, WOODB, 2.6, 3) + R(-60, -130, 14, 20, "#a8794a", 2.2, 4)); }
// اسم جزء: خط من النقطة لكارت
function lab(px, py, x, y, txt, col, k, sz) { k = clamp(k); return k <= 0 ? "" : line(px, py, lerp(px, x, ease(k)), lerp(py, y, ease(k)), INK, 3) + circle(px, py, 7, col, false, 2) + tag(txt, x, y, (k - 0.4) * 1.5, col, sz || 26); }
function badge(x, y, k, inner, txt, col) { return pbub(x, y, k, circle(0, 0, 64, "#f8f2e4", false, 3.4) + inner) + tag(txt, x, y + 98, k - 0.3, col, 24); }
// كارت نتيجة أسابيع
function pants(x, y, s, sq, t) { var w = 1 - 0.16 * sq + 0.01 * Math.sin(t * 5); return G(x, y, s, strokeP("M0 -190 C0 -218 26 -216 24 -196 C22 -184 0 -186 0 -166 M-90 -130 L0 -168 L90 -130", INK, 6) + '<g transform="scale(' + f(w * 100) / 100 + ' 1)">' + shape("M-88 -130 L88 -130 C96 -60 100 40 86 250 L22 250 C18 130 10 60 0 20 C-10 60 -18 130 -22 250 L-86 250 C-100 40 -96 -60 -88 -130 Z", "#4c668e", true, 3) + R(-90, -134, 180, 26, "#3d5476", 2.6, 4) + circle(0, -120, 6, "#d9b25a", false, 1.6) + strokeP("M0 -106 V16 M-80 -96 q24 34 50 -10 M80 -96 q-24 34 -50 -10 M-54 30 V240 M54 30 V240", "#2f4160", 2.6) + "</g>"); }
function sperm(x, y, a, t, k) { return op(k, G(x, y, 1, strokeP("M-8 0 q-10 " + f(8 * Math.sin(t * 9)) + " -20 0 t-20 0 t-14 0", INK, 2.6) + E(2, 0, 11, 7.5, "#dfeaf2", 2.2), a)); }

// ══════════════ المشاهد ══════════════
// 0: السرير من فوق بالليل
shot(0, camMove([320, 540, 1.0], [320, 470, 1.14]), function (u, d, t) {
  var s = bedTop(t, { warm: 0.75 * ease((u - 2.0) / 0.8) });
  s += zzz(130, 250, t, 1, "#dfe9ff") + zzz(480, 240, t + 1, 1, "#ffdfe6");
  return s + G(320, 690, 1, tag("تلامس الجلد", 0, 0, (u - 2.4) / 0.4, ORANGE, 32)) + qMark(320, 820, (u - 3.0) / 0.4, t, 0.9);
});
// 1: حرارة وأعصاب وهرمونات
shot(1, camMove([320, 522, 1.0], [320, 522, 1.05]), function (u, d, t) {
  var s = bedTop(t, { dim: 0.55 });
  s += op(1 - ease((u - 1.6) / 0.3), pbub(320, 560, (u - 0.2) / 0.3, heart(0, 0, 2.4, OXT)));
  s += badge(130, 620, (u - 1.75) / 0.35, G(0, 14, 0.46, therm(0, 0, 100, 0.65, t, WARM)), "حرارة", WARM);
  s += badge(320, 700, (u - 2.2) / 0.35, strokeP("M-40 34 C-16 20 -12 0 0 -4 C16 -10 20 -26 36 -34 M0 -4 C-6 -20 -20 -26 -30 -34 M0 -4 C20 4 26 14 40 20", INK, 10) + strokeP("M-40 34 C-16 20 -12 0 0 -4 C16 -10 20 -26 36 -34 M0 -4 C-6 -20 -20 -26 -30 -34 M0 -4 C20 4 26 14 40 20", NERV, 6), "أعصاب", "#a87a10");
  s += badge(510, 620, (u - 2.45) / 0.35, heart(-16, -8 + Math.sin(t * 4) * 3, 0.8, OXT) + heart(20, 16 - Math.sin(t * 4) * 3, 0.6, OXT) + circle(18, -26, 8, "#8a6bbf", false, 2) + circle(-24, 26, 7, NERV, false, 2), "هرمونات", OXT);
  return s;
});
// 2: إيدين بيقربوا ويتمسكوا
shot(2, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var k = ease((u - 0.1) / 1.0), s = paper() + glowAt(320, 640, 190 + 10 * Math.sin(t * 3), k * 0.8) + clasp(310, 640, 1.0, t, k);
  return s + qMark(320, 360, (u - 0.9) / 0.4, t, 1.3) + zzz(430, 340, t, ease((u - 1.2) / 0.4), BLUE);
});
// 3: الحرارة بتنزل درجة
shot(3, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.9) / 1.6), s = bedTop(t, { core: 1 - 0.65 * k, dim: 0.35 });
  s += card(420, 440, 180, 470) + therm(490, 830, 330, lerp(0.8, 0.52, k), t, k > 0.7 ? COOL : WARM) + arrow(565, 560, 565, 690, COOL, 7, ease((u - 1.4) / 0.6));
  s += tag("حرارة جسمك من جوه", 230, 640, (u - 0.6) / 0.4, WARM, 25) + numBox("حوالي درجة", 220, 750, (u - 1.9) / 0.4, 32);
  return s;
});
// 4: قطاع الجلد والحرارة طالعة
shot(4, camMove([320, 620, 1.12], [320, 540, 1.0]), function (u, d, t) {
  var s = skinT(t, { heat: ease((u - 0.2) / 0.5), wide: ease(u / 1.0) });
  s += tag("الحرارة بتخرج", 320, 210, (u - 0.7) / 0.4, WARM, 32) + lab(560, SY + 28, 540, 500, "الجلد", ORANGE, (u - 0.8) / 0.6, 30) + lab(354, SY + 200, 320, 985, "أوعية دموية", "#b8483e", (u - 0.2) / 0.6, 28);
  return s;
});
// 5: قماش تقيل حابس الحرارة
shot(5, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var dn = 1 - ease(u / 0.5), s = skinT(t, { heat: 1, block: ease((u - 0.5) / 0.4), cloth: 1, lift: dn, sweat: ease((u - 1.4) / 1.0), gland: 1, wide: 1 });
  s += tag("هدوم تقيلة", 320, 370, (u - 0.4) / 0.4, "#6f5a86", 32) + tag("الحرارة محبوسة", 320, 260, (u - 1.0) / 0.4, CRT, 28) + lab(222, SY + 222, 320, 985, "غدة عرق", COOL, (u - 1.4) / 0.6, 28);
  return s;
});
// 6: القماش بيتشال والهوا بيعدي
shot(6, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var l = ease((u - 0.1) / 0.7), s = skinT(t, { heat: 1, block: 1 - l, cloth: 1 - ease((u - 0.5) / 0.3), lift: l, sweat: 1, evap: ease((u - 1.5) / 1.4), gland: 1, wide: 1 });
  s += op(ease((u - 0.8) / 0.4), wind(t, 0, SY - 230, 640, 190, 9, COOL)) + tag("الهوا بيوصل", 320, 210, (u - 1.0) / 0.4, COOL, 32) + tag("العرق بيتبخر", 320, 300, (u - 2.0) / 0.4, OLIVE, 28);
  return s;
});
// 7: بنطلون ضيق وترمومتر، وعدسة ميكروسكوب العدد فيها بيقل
shot(7, camMove([320, 540, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var sq = ease((u - 0.7) / 0.6), h = ease((u - 1.6) / 1.4), less = ease((u - 3.8) / 1.4), s = paper();
  s += glowAt(200, 440, 130 + 8 * Math.sin(t * 4), h) + pants(200, 400, 1.15, sq, t) + arrow(40, 440, 86, 440, CRT, 7, sq) + arrow(360, 440, 314, 440, CRT, 7, sq) + tag("ضيقة", 200, 170, (u - 0.7) / 0.4, CRT, 28);
  s += therm(500, 540, 280, lerp(0.35, 0.85, h), t, h > 0.5 ? "#d8504a" : WARM) + arrow(575, 460, 575, 330, "#d8504a", 7, ease((u - 2.0) / 0.5));
  var inn = '<rect x="-200" y="-200" width="400" height="400" fill="#e8f1f4"/>'; for (var i = 0; i < 16; i++) { var a = hash(i) * 360, px = Math.sin(t * 0.5 + i) * 14 + (hash(i + 3) - 0.5) * 200, py = Math.cos(t * 0.6 + i * 2) * 12 + (hash(i + 8) - 0.5) * 200; inn += sperm(px, py, a, t + i, i < 6 ? 1 : 1 - clamp(less * 10 - (i - 6))); }
  s += inset(320, 850, 135, inn, (u - 3.2) / 0.4) + tag("العدد ممكن يقل", 320, 1010, (u - 4.0) / 0.4, BLUE, 25);
  return s;
});
// 8: بيجامة خفيفة… واللمس حاجة تانية
shot(8, camMove([320, 540, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var k = ease((u - 1.5) / 0.7), s = paper(), sh = Math.sin(t * 2) * 5;
  var pj = strokeP("M0 -150 C0 -178 26 -176 24 -156 C22 -146 0 -146 0 -126 M-80 -92 L0 -128 L80 -92", INK, 6) + shape("M-46 -96 L-90 -84 L-160 20 L-112 56 L-84 14 L-88 160 L88 160 L84 14 L112 56 L160 20 L90 -84 L46 -96 C30 -72 -30 -72 -46 -96 Z", PAJM, true, 3) + strokeP("M0 -76 V158 M-46 -96 L0 -56 L46 -96", INK, 2.6) + circle(8, -20, 4, "#fff", false, 1.6) + circle(8, 30, 4, "#fff", false, 1.6) + circle(8, 80, 4, "#fff", false, 1.6) + R(-66, 0, 44, 46, "none", 2.4, 4);
  s += G(320, lerp(560, 330, k), lerp(1.4, 0.8, k), pj, sh) + op(1 - k, wind(t, 0, 480, 640, 200, 7, COOL)) + check(lerp(500, 440, k), lerp(380, 250, k), (u - 0.6) / 0.4);
  if (k > 0) s += op(k, glowAt(320, 730, 180 + 10 * Math.sin(t * 3), 0.8) + clasp(310, 730, 0.95, t, ease((u - 1.7) / 0.7)));
  return s + tag("هدوم خفيفة", 320, lerp(850, 510, k), (u - 0.3) / 0.4, COOL, 28) + tag("اللمس شغل تاني", 320, 930, (u - 2.4) / 0.4, ORANGE, 32);
});
// 9: أعصاب C-tactile تحت الجلد
shot(9, camMove([320, 560, 1.0], [350, 680, 1.22]), function (u, d, t) {
  var s = skinT(t, { nerve: ease((u - 0.3) / 0.6), fire: ease((u - 1.4) / 0.5), noVes: 1 });
  s += tag("أعصاب اللمسة الحنينة", 350, 420, (u - 1.0) / 0.4, ORANGE, 27) + lab(430, 835, 290, 955, "C-tactile", "#a87a10", (u - 2.5) / 0.6, 34);
  return s;
});
// 10: صباع بيمشي ببطء على الجلد
shot(10, camMove([320, 560, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var x = lerp(200, 430, 0.5 - 0.5 * Math.cos(u * 1.1)), s = skinT(t, { nerve: 1, fire: 1, noVes: 1 });
  s += glowAt(x, SY + 10, 90, 0.9) + finger(x, SY + 34, 42);
  s += arrow(180, 565, 90, 565, BLUE, 0.1, 0) + tag("بطيئة", 120, 250, (u - 0.6) / 0.4, BLUE, 32) + tag("دافية", 120, 345, (u - 1.2) / 0.4, WARM, 32) + tag("زي حرارة الجلد", 320, 985, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 11: الإشارة من الدراع للمخ
shot(11, camMove([320, 700, 1.12], [320, 500, 1.0]), function (u, d, t) {
  var s = paper() + headNew(330, 400, 0.98, t, {}), kk = ease((u - 0.2) / 1.2), W = [[60, 905], [170, 870], [282, 830], [300, 690], [302, 560], [312, 460], [345, 390]];
  s += shape("M-60 860 C60 830 160 838 270 850 L270 940 C160 948 60 960 -60 960 Z", SKINB, true, 2.8) + shape("M250 836 L700 800 L700 990 L250 952 Z", SHIRT, true, 2.8);
  s += op(kk, strokeP(smooth(W), INK, 11) + strokeP(smooth(W), NERV, 7) + flow(W, t, 8, "#fff6c8", 0.45, 7));
  s += glowAt(60, 850, 60 + 6 * Math.sin(t * 5), 0.9) + hand(62, 985, 1.15, 4);
  s += glowAt(355, 380, 120 + 10 * Math.sin(t * 5), ease((u - 1.4) / 0.6)) + pbub(355, 380, (u - 1.6) / 0.4, heart(0, 4, 1.1 + 0.08 * Math.sin(t * 6), OXT));
  s += tag("مناطق المشاعر", 440, 105, (u - 1.8) / 0.4, OXT, 27) + tag("أمان", 480, 890, (u - 3.0) / 0.4, OLIVE, 34);
  return s;
});
// 12: حضن وهما واقفين بهدومهم، والأوكسيتوسين
shot(12, camMove([320, 560, 1.0], [320, 540, 1.07]), function (u, d, t) {
  var s = floorBg(t), S = 3.3, y = FY - 93 * S, b = Math.sin(t * 1.6), Z = lerpPose(POSE.STAND, POSE.STAND, 0), W = lerpPose(POSE.STAND, POSE.STAND, 0);
  Z.ua1 = 32 + b; Z.fa1 = -8; Z.ua2 = 14; Z.fa2 = 18; Z.hd = 12; W.ua1 = 24 - b; W.fa1 = -22; W.ua2 = 40; W.fa2 = 10; W.hd = 14;
  s += glowAt(320, 440, 250, 0.7) + person(382, y + 12, S * 0.96, W, { who: "wife", flip: 1, eyes: 0 }) + person(262, y, S, Z, { who: "zizo", eyes: 0 });
  s += hearts(180, 420, t, ease((u - 0.8) / 0.5), 6, OXT) + hearts(470, 420, t + 0.5, ease((u - 0.8) / 0.5), 6, OXT);
  return s + tag("الأوكسيتوسين", 320, 180, (u - 1.4) / 0.4, OXT, 36) + tag("هرمون الترابط", 320, 990, (u - 2.2) / 0.4, OLIVE, 28);
});
// 13: مساج رقبة وكتف
function massage(t) {
  var S = 3.1, zy = FY - 93 * S, cx = 380, cy = FY - 120 * 1.2, s = "", m = Math.sin(t * 5) * 7;
  var W = lerpPose(POSE.SIT, POSE.SIT, 0); W.tr = -92; W.th1 = 2; W.sh1 = 88; W.th2 = 6; W.sh2 = 92; W.ua1 = 72; W.fa1 = 20; W.ua2 = 76; W.fa2 = 16; W.hd = 8;
  var wy = cy - 26, J = joints(W), sx = cx + J.S[0] * S, sy = wy + J.S[1] * S;
  var Z = lerpPose(POSE.STAND, POSE.STAND, 0); Z.tr = -84; Z.hd = 14; Z = armTo(Z, S, 190, zy, sx - 30, sy + 8 + m, 1, 1); Z = armTo(Z, S, 190, zy, sx - 16, sy - 2 - m, 2, 1);
  s += chair(cx - 8, cy, 1.2) + person(cx, wy, S, W, { who: "wife", eyes: 0 }) + person(190, zy, S, Z, { who: "zizo" });
  return { s: s, x: sx, y: sy };
}
shot(13, camMove([320, 560, 1.0], [330, 520, 1.1]), function (u, d, t) {
  var M = massage(t), s = floorBg(t) + glowAt(M.x, M.y, 120, 0.7) + M.s;
  s += tag("مساج للرقبة والكتف", 330, 190, (u - 1.0) / 0.4, ORANGE, 30) + pbub(540, 330, (u - 3.0) / 0.4, warnSign(0, 0, 1, t)) + tag("موقف صعب", 520, 420, (u - 3.2) / 0.4, CRT, 24);
  return s;
});
// 14: عمودين كورتيزول
shot(14, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = ease((u - 0.8) / 1.4), s = paper(), W = Math.sin(t * 3) * 0.008;
  s += line(80, 860, 580, 860, INK, 4) + line(80, 860, 80, 300, INK, 4);
  for (var i = 1; i < 5; i++) s += line(80, 860 - i * 120, 580, 860 - i * 120, "#cfc4a6", 2, ' stroke-dasharray="8 8"');
  s += barC(210, 858, 120, 270, OLIVE, a * 0.9 + 0.1 + W) + barC(450, 858, 120, 500, CRT, a * 0.92 + 0.08 + W);
  s += G(210, 930, 1.5, mini(0, 0, 1, "#cf7f86")) + G(450, 930, 1.5, mini(0, 0, 1, PUTTY)) + tag("مع مساج", 210, 1000, (u - 0.5) / 0.4, OLIVE, 24) + tag("من غير", 450, 1000, (u - 0.7) / 0.4, CRT, 24);
  s += tag("الكورتيزول: هرمون التوتر", 320, 190, (u - 0.1) / 0.4, CRT, 29) + tag("زاد أقل", 210, 520, (u - 2.4) / 0.4, OLIVE, 32);
  return s;
});
// 15: أربع أسابيع وجهاز الضغط
shot(15, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = floorBg(t), n = Math.min(4, 1 + Math.floor(clamp((u - 0.7) / 1.4) * 4)), k = ease((u - 3.2) / 1.2), S = 2.9, cy = FY - 120 * 1.15, P = lerpPose(POSE.SIT, POSE.SIT, 0);
  P.tr = -90; P.th1 = 2; P.sh1 = 88; P.th2 = 6; P.sh2 = 92; P.ua1 = 58; P.fa1 = -4; P.ua2 = 74; P.fa2 = 14;
  var J = joints(P), px = 170, py = cy - 24, ax = px + (J.S[0] * 0.45 + J.E1[0] * 0.55) * S, ay = py + (J.S[1] * 0.45 + J.E1[1] * 0.55) * S;
  s += chair(px - 8, cy, 1.15) + person(px, py, S, P, { who: "zizo" }) + G(ax, ay, 1, R(-24, -26, 48, 52, "#3f8f8a", 3, 8) + line(-24, -8, 24, -8, "#2f6f6a", 3), -32);
  var g = R(-120, -120, 240, 240, INK, 0, 30) + circle(0, 0, 104, "#fdfaf2", false, 4); for (var i = 0; i <= 10; i++) { var a = (150 + i * 24) * Math.PI / 180; g += line(Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a) * 94, Math.sin(a) * 94, i > 6 ? "#d8504a" : INK, 5); }
  var na = lerp(330, 235, k) + Math.sin(t * 8) * 3; g += G(0, 0, 1, shape("M-14 -6 L78 0 L-14 6 Z", k > 0.6 ? OLIVE : "#d8504a", false, 2), na) + circle(0, 0, 11, INK, false, 0) + T("ضغط الدم", 0, 66, 25, INK, 800);
  s += strokeP("M" + f(ax + 20) + " " + f(ay + 10) + " C" + f(ax + 90) + " " + f(ay + 130) + " 440 760 470 660", INK, 8) + G(470, 540, 1, g);
  s += pbub(200, 270, (u - 0.4) / 0.4, G(0, 0, 1.05, calPage(0, 0, "", 1)) + T("أسبوع", 0, 14, 28, INK, 800) + T(ar(n), 0, 70, 56, ORANGE, 900)) + arrow(604, 470, 604, 610, OLIVE, 8, k) + tag("أقل", 470, 730, (u - 3.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: معمل النوم: ١٢ سرير وشاشة موجات
function miniBed(x, y, s, t, i) { var b = Math.sin(t * 1.6 + i) * 1.5; return G(x, y, s, R(-52, -62, 104, 126, "#efe9da", 2.6, 10) + R(-46, -56, 44, 30, "#fff", 1.6, 8) + R(2, -56, 44, 30, "#fff", 1.6, 8) + E(17, -34, 17, 19, "#2b1d16", 1.6) + circle(-17, -36, 15, HAIRC, false, 1.6) + circle(-16, -33, 12, SKINB, false, 1.4) + circle(16, -33, 12, SKINB, false, 1.4) + strokeP("M-21 -32 q3 3 6 0 M-14 -32 q3 3 5 0 M11 -32 q3 3 5 0 M18 -32 q3 3 5 0", INK, 1.6) + shape("M-54 " + f(-16 + b) + " Q0 " + f(-24 + b) + " 54 " + f(-16 + b) + " L54 66 L-54 66 Z", "#7e9cc4", true, 2.4)); }
shot(16, camMove([320, 540, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2300, "#3b4660", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatchW)" opacity=".12"/>';
  s += R(70, 130, 500, 190, "#1f2a2a", 4, 16); for (var j = 0; j < 3; j++) { var P = []; for (var i = 0; i <= 60; i++) P.push([90 + i * 7.6, 175 + j * 50 + Math.sin(i * (0.5 + j * 0.3) - t * 5) * (8 + 6 * Math.sin(i * 0.17 + t + j))]); s += strokeP(poly(P), ["#7ee08a", "#9fe6ff", "#ffb3c4"][j], 3.4); }
  for (var n = 0; n < 12; n++) s += pbub(115 + (n % 4) * 137, 445 + Math.floor(n / 4) * 172, (u - 1.0 - n * 0.12) / 0.3, miniBed(0, 0, 1.08, t, n));
  return s + tag("١٢ زوج", 320, 960, (u - 2.4) / 0.4, ORANGE, 36);
});
// 17: نوم الأحلام +١٠٪
shot(17, camMove([320, 540, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var g = ease((u - 0.9) / 1.0), s = G(0, 330, 1, bedTop(t, { dim: 0.25 }));
  s = R(-600, -600, 1840, 2300, NIGHTB, 0) + s;
  s += trailDots(320, 600, 320, 470, g) + cloud(320, 290, lerp(1.4, 2.1, g), "", (u - 0.5) / 0.4);
  s += op(ease((u - 0.8) / 0.4), star(180, 230, 20, "#f2c14e", t * 20) + star(470, 250, 16, "#f2c14e", -t * 20) + heart(450, 350, 0.7, OXT) + G(195, 345, 0.8, '<path d="M8 -26 A28 28 0 1 0 26 14 A22 22 0 1 1 8 -26 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2.4"/>'));
  s += op(ease((u - 0.9) / 0.4), T("نوم الأحلام", 320, 270, 36, BLUE, 900)) + pbub(320, 350, (u - 1.8) / 0.4, T("+" + ar(counter(u, 1.8, 2.9, 0, 10)) + "٪", 0, 16, 72, ORANGE, 900));
  return s;
});
// 18: مراحل النوم بتتطابق
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8), s = paper() + card(50, 340, 540, 420), ST = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 0], SB = [1, 0, 3, 1, 3, 0, 2, 0, 3, 1, 0, 2];
  ["صاحي", "أحلام", "خفيف", "عميق"].forEach(function (n, i) { s += T(n, 545, 428 + i * 88, 22, GREY, 800) + line(74, 420 + i * 88, 500, 420 + i * 88, "#d8cdb0", 2, ' stroke-dasharray="6 8"'); });
  function hyp(A, dy, col) { var P = ""; for (var i = 0; i < 12; i++) { var x0 = 78 + i * 35, y = 420 + A[i] * 88 + dy; P += (i ? "L" : "M") + f(x0) + " " + f(y) + " L" + f(x0 + 35) + " " + f(y) + " "; } return strokeP(P, INK, 11) + strokeP(P, col, 7); }
  var B = SB.map(function (v, i) { return lerp(v, ST[i], k); }), hx = 78 + ((t * 0.35) % 1) * 420;
  s += hyp(ST, -7, HIMC) + hyp(B, 7, HERC) + line(hx, 370, hx, 730, ORANGE, 3, ' opacity=".7"');
  s += G(200, 230, 0.85, faceTop(0, 0, 1, 0, "m")) + G(440, 215, 0.85, faceTop(0, 0, 1, 0, "w")) + R(160, 300, 80, 12, HIMC, 2, 6) + R(380, 304, 80, 12, HERC, 2, 6);
  return s + tag("ماشيين مع بعض", 320, 860, (u - 0.8) / 0.35, OLIVE, 34);
});
// 19: للأمانة: عدسة على البحث
shot(19, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + G(320, 560, 1, R(-196, -276, 400, 560, INK, 0, 10) + R(-204, -284, 400, 560, "#fffdf6", 3, 10), -2), i;
  s += G(320, 560, 1, T("بحث علمي", 0, -220, 34, INK, 900) + line(-160, -196, 160, -196, INK, 3), -2);
  for (i = 0; i < 9; i++) s += G(320, 560, 1, R(-160 + (i % 3 === 2 ? 90 : 0), -160 + i * 42, i % 3 === 2 ? 230 : 320, 12, "#d8cdb0", 0, 6), -2);
  var lx = 320 + Math.sin(u * 1.3) * 100, ly = 540 + Math.cos(u * 1.0) * 90;
  s += line(lx + 74, ly + 74, lx + 168, ly + 168, INK, 30) + line(lx + 78, ly + 78, lx + 164, ly + 164, WOODB, 21) + '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="104" fill="#eef6fa" stroke="' + INK + '" stroke-width="16"/><circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="104" fill="none" stroke="#9aa3ad" stroke-width="9"/>' + T("؟", lx, ly + 44, 130, ORANGE, 900);
  return s + tag("للأمانة", 320, 190, (u - 0.1) / 0.4, OLIVE, 36) + tag("لسه مفيش إثبات مباشر", 320, 940, (u - 1.6) / 0.4, CRT, 29);
});
// 20: بيجامات قطن وحضن دافي
shot(20, camMove([320, 540, 1.0], [320, 470, 1.12]), function (u, d, t) {
  var c = 1 - ease((u - 1.4) / 0.5), k = ease((u - 1.3) / 0.6), s = bedTop(t, { paj: 1, gap: lerp(26, 0, k), warm: k * 0.8, awake: c > 0.5, look: 0 });
  for (var i = 0; i < 9; i++) { var p = (t * 0.25 + hash(i)) % 1, x = 90 + hash(i + 4) * 460, y = 200 + p * 420; s += op(c * Math.sin(p * 3.14), G(x, y, 1, strokeP("M-14 0 H14 M-7 -12 L7 12 M7 -12 L-7 12", "#e8f4ff", 4), t * 40)); }
  s += op(c, tag("بردان؟", 320, 680, (u - 0.2) / 0.4, COOL, 32)) + tag("قطن خفيف", 320, 700, (u - 1.9) / 0.4, OLIVE, 32) + tag("حضن دافي", 320, 800, (u - 2.8) / 0.4, OXT, 32);
  return s;
});
// 21: ماسك إيدها وهي بتتوجع: النبض والنفس بيتطابقوا
shot(21, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var S = 2.75, cy = FY - 120 * 1.12, k = ease((u - 1.4) / 0.8), sy = ease((u - 4.0) / 1.2), s = floorBg(t), P = lerpPose(POSE.SIT, POSE.SIT, 0);
  P.tr = lerp(-86, -72, k); P.th1 = 2; P.sh1 = 88; P.th2 = 6; P.sh2 = 92; P.ua2 = 74; P.fa2 = 16; P.hd = -6; var W = lerpPose(P, P, 0); W.hd = lerp(12, -4, sy);
  var hy = cy - 92, zx = 124, wx = 516; P = armTo(P, S, zx, cy - 22, lerp(260, 318, k), hy + lerp(30, 0, k), 1, 1); var mir = 2 * wx - lerp(380, 322, k); W = armTo(W, S, wx, cy - 22, mir, hy, 1, 1);
  s += chair(zx - 8, cy, 1.12) + flip(wx, chair(wx - 8, cy, 1.12)) + glowAt(320, hy, 80 + 6 * Math.sin(t * 5), k) + person(wx, cy - 22, S, W, { who: "wife", flip: 1, eyes: sy > 0.5 ? 1 : 0 }) + person(zx, cy - 22, S, P, { who: "zizo" });
  s += op(ease((u - 2.0) / 0.3) * (1 - 0.7 * sy), G(335, 490 + Math.sin(t * 9) * 4, 0.9, shape("M10 -44 L-24 6 L-2 6 L-12 44 L26 -10 L2 -10 Z", "#d8504a", false, 3)));
  s += op(ease((u - 3.4) / 0.4), card(60, 120, 520, 250) + heart(104, 200, 0.8 + 0.12 * Math.max(0, Math.sin(t * 5.6)), HIMC) + heart(104, 300, 0.8 + 0.12 * Math.max(0, Math.sin(t * 5.6 + 2 * (1 - sy))), HERC) + ecgP(140, 205, 410, t, HIMC, 0) + ecgP(140, 310, 410, t, HERC, 0.43 * (1 - sy)));
  return s + tag("مع بعض", 320, 430, (u - 5.4) / 0.4, OLIVE, 32);
});
// 22: الوجع بيقل من لمسة إيد
shot(22, camMove([320, 560, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var k = ease((u - 0.1) / 0.8), s = paper() + glowAt(320, 680, 210 + 10 * Math.sin(t * 4), 0.9) + clasp(310, 680, 1.05, t, 1) + hearts(320, 610, t, ease((u - 0.8) / 0.4), 6, OXT);
  s += R(110, 280, 420, 54, "#f8f2e4", 3, 27) + R(116, 286, lerp(400, 130, k), 42, k > 0.6 ? OLIVE : "#d8504a", 0, 21) + T("الوجع", 320, 250, 36, INK, 900) + arrow(480, 380, 330, 380, OLIVE, 8, k);
  return s + tag("لمسة إيد", 320, 900, (u - 0.8) / 0.35, OXT, 38);
});
// 23: مشهد المتابعة: لايك، وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp_ = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp_), hy = lerp(900, 670, hp_) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp_ > 0.01) s += handTap(hx + 30, hy + 85, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  return s;
});
