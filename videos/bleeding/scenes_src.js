// لو حد انجرح أو نزف من دماغه: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// زيزو (شكل فيديو الإغماء) هو اللي بيتعور، وفكري هو اللي بيسعف. lib_zizo.js
// السطور 6–9 على رسمة واحدة: قطاع في جلد الدراع armSec(). السطور 15–16 و18–19 و25 على رسمة واحدة: قطاع الراس headSec().

// ══════════════ أدوات الفيديو ده ══════════════
var BLD = "#c0392b", BLDD = "#8e2a22", BLDL = "#e8968a", CLOTH = "#f4f1ea", CLOTHS = "#e3ddd0", SKULL = "#efe6d2", BRAIND = "#c98f88", SCALP = "#e9b48f", FAT = "#f3dc9a", MUSCL = "#d27a6c", VEINC = "#6d3a5a", PLT = "#f2c14e", SNOW = "#f7f9fb", WALLK = "#efe2c4", FLOORK = "#e6d6b6";
var FLR = 900, ZS = 2.55;

// نقط دم بتنقط من نقطة لحد الأرض
function drips(x, y, t, k, yEnd, n, sp) {
  if (k <= 0) return ""; var s = ""; n = n || 3;
  for (var i = 0; i < n; i++) { var p = wrap(t * (sp || 0.9) + i / n, 0, 1); s += op(k * (1 - p * 0.3), dropS(x + Math.sin(i * 2.3) * 4, lerp(y, yEnd, p * p), 0.28, BLD)); }
  return s;
}
function pool(x, y, rx, k) { return k <= 0 ? "" : E(x, y, rx * k, rx * k * 0.22, BLD, 2, ' opacity=".9"') + E(x - rx * 0.25 * k, y - 2, rx * 0.3 * k, rx * 0.05 * k, BLDL, 0, ' opacity=".7"'); }
// سكينة: a زاوية
function knife(x, y, s, a) { return G(x, y, s, R(-36, -5, 36, 10, "#5a3d2a", 2, 4) + shape("M0 -6 L70 -6 C80 -6 86 0 88 6 L0 6 Z", "#d9dde1", false, 2) + line(6, -1, 70, -1, "#fff", 2), a); }
// المطبخ: حيطة وشباك ورخامة عليها لوح تقطيع وبصلة
function kitchenK(t) {
  var s = '<rect x="-600" y="-400" width="1840" height="1500" fill="' + WALLK + '"/><rect x="-600" y="-400" width="1840" height="1500" fill="url(#grid)" opacity=".4"/>';
  s += R(80, 200, 190, 200, "#cfe6f2", 3, 6) + sunS(210, 270, 26, t) + line(175, 200, 175, 400, INK, 3) + line(80, 300, 270, 300, INK, 3);
  s += '<rect x="-600" y="' + FLR + '" width="1840" height="500" fill="' + FLOORK + '"/><rect x="-600" y="' + FLR + '" width="1840" height="500" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLR, 1240, FLR, INK, 3);
  s += R(400, 640, 300, 22, "#c9a77a", 2.6, 4) + R(416, 662, 270, 238, "#e3d3b0", 2.4, 4) + line(550, 670, 550, 890, INK, 2) + circle(535, 760, 5, INK, false, 0) + circle(565, 760, 5, INK, false, 0);
  s += R(420, 626, 150, 14, "#b98a55", 2.2, 4) + E(540, 612, 22, 18, "#d9b7d6", 2.2) + '<path d="M540 594 q2 -10 6 -12" stroke="' + OLIVE + '" stroke-width="3" fill="none"/>';
  return s;
}
// زيزو واقف: الراس ناحية اليمين. tgt: نقطة الإيد القريبة
function zizoAt(x, P, o, tgt) { var y = zStandY(FLR, ZS); if (tgt) P = ik(x, y, ZS, P, tgt); return { svg: person(x, y, ZS, P, o || {}), W: jw(x, y, ZS, P, "W1"), P: P, y: y }; }
// زيزو نايم على الأرض: الراس شمال
function lying(x, o, P) { P = P || POSE.LIE; var y = FLR - 14 * ZS; return { svg: person(x, y, ZS, P, o || {}), C: jw(x, y, ZS, P, "C"), y: y }; }
// موبايل كبير بالأرقام
function phoneK(x, y, s, digits, t, ring) {
  var g = R(-80, -150, 160, 300, "#2a2622", 3, 22) + R(-68, -130, 136, 250, "#eef3f2", 2, 10);
  g += T(digits || "", 0, -78, 44, INK, 900);
  var K = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  for (var i = 0; i < 9; i++) { var cx = -40 + (i % 3) * 40, cy = -30 + Math.floor(i / 3) * 40; g += circle(cx, cy, 15, "#dfe6e4", false, 1.4) + T(K[i], cx, cy + 6, 16, INK, 700); }
  g += circle(0, 100, 16, "#58a55c", false, 2);
  if (ring) for (var j = 0; j < 3; j++) { var p = wrap(t * 0.9 + j / 3, 0, 1); g += op(ring * (1 - p), '<path d="M' + f(95 + p * 40) + ' -70 a' + f(30 + p * 40) + ' ' + f(30 + p * 40) + ' 0 0 1 0 80" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); }
  return G(x, y, s, g);
}
// زجاجة لتر بدم (fill من 0 لـ1)
function bottleL(x, y, s, fill) {
  var d = "M-22 -70 L-22 -58 C-40 -50 -40 -36 -40 -20 L-40 60 C-40 66 -36 70 -30 70 L30 70 C36 70 40 66 40 60 L40 -20 C40 -36 40 -50 22 -58 L22 -70 Z";
  var h = 128 * clamp(fill), g = shape(d, "#f4f6f6", false, 2.4);
  if (h > 0.5) g += clipD(d, R(-44, 70 - h, 88, h + 2, BLD, 0) + R(-44, 70 - h, 88, 5, BLDL, 0));
  g += R(-24, -84, 48, 16, "#7c8a8f", 2, 4) + T("١ لتر", 0, 30, 17, fill > 0.3 ? "#fff" : INK, 800);
  return G(x, y, s, g);
}
// عربية إسعاف من الجنب بنور بيومض
function ambK(x, y, s, t) {
  var b = Math.sin(t * 9) > 0, g = R(-150, -110, 220, 120, "#fbfbf8", 3, 10) + shape("M70 -80 L120 -80 L150 -40 L150 10 L70 10 Z", "#fbfbf8", false, 3);
  g += R(80, -72, 34, 30, "#cfe6f2", 2, 4) + shape("M118 -72 L140 -42 L118 -42 Z", "#cfe6f2", false, 2);
  g += R(-150, -40, 300, 14, BLD, 2, 0) + R(-60, -98, 16, 50, BLD, 0) + R(-77, -81, 50, 16, BLD, 0);
  g += R(-30, -130, 40, 20, b ? "#2f7fd0" : "#9dc3e8", 2, 5) + (b ? E(-10, -120, 50, 24, "url(#glowW)", 0) : "");
  g += circle(-90, 14, 26, "#333", false, 3) + circle(-90, 14, 10, "#bbb", false, 2) + circle(100, 14, 26, "#333", false, 3) + circle(100, 14, 10, "#bbb", false, 2);
  return G(x, y, s, g);
}
function bolt(x, y, s, k) { return k <= 0 ? "" : op(k, G(x, y, s, shape("M0 -30 L-14 4 L0 4 L-8 30 L16 -8 L2 -8 L10 -30 Z", "#f2c14e", false, 2.2))); }

// ══ قطاع الدراع (حوالين 0,0): جلد، دهون، شريان، عضل، وجرح في النص ══
// o: bleed 0..1، press 0..1 (القماشة والإيد بينزلوا)، lift 0..1 (الإيد بتترفع)، clot 0..1، soak 0..1، cloth2 0..1، lab 0..1
function armSec(t, o) {
  o = o || {}; var s = "", W = 300;
  s += R(-W, -160, 2 * W, 18, SKINB, 2.4, 0) + R(-W, -142, 2 * W, 50, "#f0c3a5", 2, 0) + '<rect x="' + (-W) + '" y="-142" width="' + 2 * W + '" height="50" fill="url(#hatch)" opacity=".4"/>';
  s += R(-W, -92, 2 * W, 110, FAT, 2, 0); for (var i = 0; i < 16; i++) s += circle(-W + 20 + i * 38, -40 + (i % 2) * 34, 15, "#f7e7b8", false, 1);
  s += R(-W, 18, 2 * W, 150, MUSCL, 2.4, 0); for (var j = 0; j < 7; j++) s += '<path d="M' + (-W) + ' ' + (36 + j * 20) + ' C-100 ' + (30 + j * 20) + ' 100 ' + (44 + j * 20) + ' ' + W + ' ' + (36 + j * 20) + '" stroke="#a9584c" stroke-width="1.4" fill="none"/>';
  // الشريان (أحمر) والوريد (غامق)
  s += tube([[-W, -30], [W, -30]], 26, BLD) + tube([[-W, 80], [W, 80]], 22, VEINC);
  s += flow([[-W, -30], [W, -30]], t, 10, "#f2a79c", 0.5, 4, 1, BLDD) + flow([[W, 80], [-W, 80]], t, 8, "#a77a96", 0.35, 4, 1, INK);
  // الجرح: شق لحد الشريان
  var bl = clamp(o.bleed == null ? 1 : o.bleed);
  s += shape("M-22 -162 L-4 -40 L4 -40 L22 -162 Z", BLDD, false, 2);
  // الجلطة: صفائح صفرا بتتجمع وخيوط
  var ck = clamp(o.clot || 0), lift = clamp(o.lift || 0);
  var stuck = ck * (1 - ease(lift * 2));   // الجلطة اللي فاضلة في الجرح
  for (var q = 0; q < 10; q++) { var pq = wrap(t * 0.5 + q / 10, 0, 1); if (ck > 0.05 && ck < 1) s += op(ck, E(lerp(-W, -4, pq), -30 + Math.sin(q * 3) * 6, 6, 3, PLT, 1)); }
  if (stuck > 0.02) {
    s += op(stuck, E(0, -60, 18 * stuck + 4, 26 * stuck + 4, "#d65a46", 1.6) + '<path d="M-14 -80 L12 -50 M12 -82 L-12 -46 M-16 -62 L16 -62" stroke="' + PLT + '" stroke-width="2"/>');
    for (var r = 0; r < 6; r++) s += op(stuck, E(-10 + (r % 3) * 10, -70 + Math.floor(r / 3) * 18, 5, 3, PLT, 1));
  }
  // الدم طالع من الجرح
  if (bl > 0.02) {
    for (var b = 0; b < 8; b++) { var p = wrap(t * 0.9 + b / 8, 0, 1), side = b % 2 ? 1 : -1; var x = p < 0.5 ? 0 : side * (p - 0.5) * 220, y = p < 0.5 ? lerp(-40, -170, p * 2) : -170 + Math.pow(p - 0.5, 2) * 40; s += op(bl * (1 - p * 0.5), circle(x, y, 7, BLD, false, 1.2)); }
    s += E(0, -166, 70 * bl + 10, 9 * bl + 3, BLD, 1.6);
  }
  // القماشة والإيد
  var pr = clamp(o.press || 0), up = ease(lift) * 200, cy = lerp(-420, -178, ease(pr)) - up;
  if (pr > 0) {
    var sk = clamp(o.soak || 0);
    s += R(-120, cy - 22, 240, 26, CLOTH, 2.4, 6) + '<rect x="-120" y="' + f(cy - 22) + '" width="240" height="26" fill="url(#hatch)" opacity=".3"/>';
    if (sk > 0) s += E(0, cy - 9, 30 + 80 * sk, 7 + 5 * sk, BLD, 0, ' opacity="' + f(0.5 + 0.4 * sk) + '"');
    if (stuck > 0.02 && lift > 0) s += op(ck, E(0, cy + 8, 16, 10, "#d65a46", 1.4) + E(-8, cy + 12, 5, 3, PLT, 1));   // حتة من الجلطة لازقة في القماشة
    var c2 = clamp(o.cloth2 || 0);
    if (c2 > 0) { var y2 = lerp(-520, cy - 26, ease(c2)); s += R(-110, y2 - 22, 220, 24, "#e7eef2", 2.4, 6); }
    var py = cy - 26 - (c2 > 0 ? 24 * ease(c2) : 0);
    s += '<path d="M-60 ' + f(py) + ' C-70 ' + f(py - 30) + ' -40 ' + f(py - 60) + ' 10 ' + f(py - 60) + ' C60 ' + f(py - 60) + ' 80 ' + f(py - 30) + ' 70 ' + f(py) + ' Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
    s += tube([[40, py - 50], [140, py - 220], [220, py - 420]], 62, SKINB) + tube([[150, py - 240], [230, py - 440]], 70, SHIRT);
    if (pr > 0.9 && lift < 0.05) s += arrow(-160, py - 70, -160, py - 10, ORANGE, 5, 1) + arrow(170, py - 70, 170, py - 10, ORANGE, 5, 1);
  }
  var lk = clamp(o.lab || 0);
  s += label(-200, -151, -230, -250, "الجلد", OLIVE, lk) + label(-220, -30, -250, -320, "شريان", BLD, lk);
  return s;
}

// ══ قطاع الراس (حوالين 0,0): فروة، جمجمة، المخ، والوش ناحية اليمين ══
// o: cut 0..1، vess 0..1، press، frac 0..1، around 0..1، hema 0..1، box 0..1، lab
var HX = 210, HY = 190;
function ep(a, k) { a = a * Math.PI / 180; return [HX * k * Math.cos(a), HY * k * Math.sin(a)]; }
function ellP(k, dx, dy) { return "M" + f(-HX * k + (dx || 0)) + " " + f(dy || 0) + " a" + f(HX * k) + " " + f(HY * k) + " 0 1 0 " + f(2 * HX * k) + " 0 a" + f(HX * k) + " " + f(HY * k) + " 0 1 0 " + f(-2 * HX * k) + " 0 Z"; }
function headSec(t, o) {
  o = o || {}; var s = "";
  // الراس كلها من الجنب في خط واحد: قفا، جمجمة، جبهة، مناخير، شفايف، دقن، رقبة
  var nape = ep(140, 1), fh = ep(-35, 1);
  var HEAD = "M-100 340 L-112 205 C-128 168 -148 140 " + f(nape[0]) + " " + f(nape[1]) + " A" + HX + " " + HY + " 0 1 1 " + f(fh[0]) + " " + f(fh[1]) +
    " C196 -80 208 -40 210 -6 C212 10 216 22 226 40 L254 84 C258 92 250 98 238 96 C230 98 226 104 232 112 C236 118 230 124 224 124 C230 130 232 140 224 146 C228 160 228 182 214 196 C190 214 150 214 110 206 C90 202 80 214 88 240 L100 340 Z";
  s += shape(HEAD, SKINB, false, 2.8) + '<path d="M-100 340 L-112 205 C-128 168 -148 140 ' + f(nape[0]) + ' ' + f(nape[1]) + ' L-40 340 Z" fill="url(#hatch)" opacity=".35"/>';
  // الشعر ماشي مع شكل الجمجمة من القفا للجبهة
  var h0 = ep(132, 1.0), h1 = ep(-38, 1.0);
  s += '<path d="M' + f(h0[0]) + ' ' + f(h0[1]) + ' A' + HX + ' ' + HY + ' 0 1 1 ' + f(h1[0]) + ' ' + f(h1[1]) + '" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(h0[0]) + ' ' + f(h0[1]) + ' A' + HX + ' ' + HY + ' 0 1 1 ' + f(h1[0]) + ' ' + f(h1[1]) + '" stroke="' + HAIRC + '" stroke-width="21" fill="none" stroke-linecap="round"/>';
  // أوعية الفروة (كتير)
  var vk = clamp(o.vess || 0), vp = 0.5 + 0.5 * Math.sin(t * 6);
  for (var i = 0; i < 22; i++) { var a = 170 + i * 8.4, p1 = ep(a, 0.955), p2 = ep(a + 4, 0.94); s += '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' Q' + f((p1[0] + p2[0]) / 2 + 4) + ' ' + f((p1[1] + p2[1]) / 2 - 4) + ' ' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + BLD + '" stroke-width="' + f(2.4 + vk * 2 * vp) + '" fill="none" stroke-linecap="round" opacity="' + f(0.55 + 0.45 * vk) + '"/>'; }
  // الجمجمة
  s += shape(ellP(0.9), SKULL, false, 2.4) + '<path d="' + ellP(0.9) + '" fill="url(#hatch)" opacity=".45"/>';
  for (var d = 0; d < 30; d++) { var pd = ep(d * 12, 0.85); s += circle(pd[0], pd[1], 2.2, "#d8c8a6", false, 0); }
  // ملامح الوش (عين وحاجب ومناخير وبُق) بره الجمجمة
  s += '<path d="M194 6 q10 -6 20 0" stroke="' + HAIRC + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + shape("M196 22 q8 -7 15 0 q-7 6 -15 0 Z", "#fff", false, 1.6) + circle(205, 22, 3, INK, false, 0);
  s += '<path d="M238 86 q-8 -2 -10 -10" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M224 124 h-10" stroke="#9a5a4a" stroke-width="3" stroke-linecap="round"/>';
  // المخ (بيتزق لما النزيف يكبر)
  var hk = clamp(o.hema || 0), bx = 26 * hk, by = 18 * hk, bk = 0.78 - 0.07 * hk;
  s += shape(ellP(0.8), "#e9dfd0", false, 1.6);   // الأم الجافية
  var brain = ellP(bk, bx, by);
  s += shape(brain, BRAINC, false, 2.2);
  var gy = ""; for (var g = 0; g < 9; g++) { var ang = g * 40, c = ep(ang, bk * 0.55); gy += '<path d="M' + f(c[0] + bx - 30) + ' ' + f(c[1] + by) + ' q10 -14 20 0 q10 14 20 0 q10 -14 20 0" stroke="' + BRAIND + '" stroke-width="2.4" fill="none"/>'; }
  s += clipD(brain, gy + '<path d="M' + f(-120 + bx) + ' ' + f(40 + by) + ' C' + f(-40 + bx) + ' ' + f(10 + by) + ' ' + f(40 + bx) + ' ' + f(60 + by) + ' ' + f(110 + bx) + ' ' + f(30 + by) + '" stroke="' + BRAIND + '" stroke-width="3" fill="none"/>');
  // النزيف جوه (بين الجمجمة والمخ، فوق شمال)
  if (hk > 0.01) {
    var A = ep(-150, 0.8), B = ep(-80, 0.8), M = ep(-115, 0.8 - 0.34 * hk);
    s += '<path d="M' + f(A[0]) + ' ' + f(A[1]) + ' A' + f(HX * 0.8) + ' ' + f(HY * 0.8) + ' 0 0 1 ' + f(B[0]) + ' ' + f(B[1]) + ' Q' + f(M[0] * 1.06) + ' ' + f(M[1] * 1.06) + ' ' + f(A[0]) + ' ' + f(A[1]) + ' Z" fill="' + BLDD + '" stroke="' + INK + '" stroke-width="2"/>';
    s += op(0.5 + 0.3 * Math.sin(t * 5), E(M[0] - 10, M[1] - 20, 60 * hk + 20, 40 * hk + 14, "url(#glowO)", 0));
    if (hk > 0.4) for (var w = 0; w < 3; w++) { var pa = -140 + w * 25, q0 = ep(pa, 0.72 - 0.25 * hk), q1 = ep(pa, 0.42 - 0.1 * hk); s += arrow(q0[0], q0[1], q1[0], q1[1], ORANGE, 4, clamp((hk - 0.4) / 0.3)); }
  }
  // جرح الفروة والدم اللي بره
  var ck = clamp(o.cut || 0), W0 = ep(-62, 1), W1 = ep(-62, 0.9);
  if (ck > 0) {
    s += '<path d="M' + f(W0[0] - 8) + ' ' + f(W0[1] - 6) + ' L' + f(W1[0]) + ' ' + f(W1[1]) + ' L' + f(W0[0] + 10) + ' ' + f(W0[1] + 4) + ' Z" fill="' + BLDD + '" stroke="' + INK + '" stroke-width="1.6"/>';
    var bp = [[W0[0], W0[1]], [W0[0] + 50, W0[1] + 10], [ep(-20, 1.06)[0], ep(-20, 1.06)[1]], [ep(0, 1.08)[0], ep(0, 1.08)[1]], [ep(10, 1.08)[0], ep(10, 1.08)[1] + 120]];
    s += op(ck * (1 - 0.7 * clamp(o.press || 0)), '<path d="' + smooth(bp) + '" stroke="' + BLD + '" stroke-width="' + f(8 + 6 * vk) + '" fill="none" stroke-linecap="round"/>' + flow(bp, t, 7, BLD, 0.6, 6, 1, BLDD));
  }
  // كسر في العضمة: حتة داخلة لجوه
  var fk = clamp(o.frac || 0);
  if (fk > 0) {
    var a1 = ep(-74, 0.9), a2 = ep(-50, 0.9), b1 = ep(-50, 0.8), b2 = ep(-74, 0.8), dn = 16 * fk, n1 = ep(-62, 1), nx = -n1[0] / 200 * dn, ny = -n1[1] / 200 * dn;
    s += '<path d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' L' + f(a2[0]) + ' ' + f(a2[1]) + ' L' + f(b1[0]) + ' ' + f(b1[1]) + ' L' + f(b2[0]) + ' ' + f(b2[1]) + ' Z" fill="' + SCALP + '"/>';
    s += G(nx, ny, 1, '<path d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' L' + f(a2[0]) + ' ' + f(a2[1]) + ' L' + f(b1[0]) + ' ' + f(b1[1]) + ' L' + f(b2[0]) + ' ' + f(b2[1]) + ' Z" fill="' + SKULL + '" stroke="' + INK + '" stroke-width="2"/>');
    s += op(fk, '<path d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' l-14 10 l8 8 l-12 10 M' + f(a2[0]) + ' ' + f(a2[1]) + ' l12 8 l-6 10 l12 8" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  }
  // القماشة والإيد بالراحة على الجرح، أو إيدين حوالين الجرح
  var pr = clamp(o.press || 0), ar_ = clamp(o.around || 0), nrm = ep(-62, 1), L = Math.hypot(nrm[0], nrm[1]), ux = nrm[0] / L, uy = nrm[1] / L, rot = Math.atan2(uy, ux) * 180 / Math.PI + 90;
  if (pr > 0 && ar_ < 1) {
    var off = lerp(160, 10, ease(pr)) + 120 * ease(ar_);
    s += op(1 - ar_, G(W0[0] + ux * off, W0[1] + uy * off, 1, R(-70, -14, 140, 24, CLOTH, 2.4, 6) + '<path d="M-44 -12 C-50 -40 -20 -60 10 -60 C40 -60 56 -40 46 -12 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + tube([[10, -56], [10, -200]], 50, SKINB), rot));
  }
  if (ar_ > 0) for (var h = -1; h <= 1; h += 2) { var pp = ep(-62 + h * 26, 1), off2 = lerp(140, 6, ease(ar_)); s += G(pp[0] + ux * off2, pp[1] + uy * off2, 1, R(-30, -12, 60, 22, CLOTH, 2.2, 6) + '<path d="M-24 -10 C-28 -34 -10 -46 4 -46 C20 -46 30 -34 24 -10 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>' + tube([[2, -42], [2, -170]], 40, SKINB), rot); }
  // صندوق مقفول
  var bxk = clamp(o.box || 0);
  if (bxk > 0) s += op(bxk, '<rect x="-245" y="-225" width="490" height="450" rx="18" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="18 10"/>' + G(-245, -225, 1, R(-22, -6, 44, 36, "#f2c14e", 2.4, 5) + '<path d="M-12 -6 V-18 a12 12 0 0 1 24 0 V-6" stroke="' + INK + '" stroke-width="4" fill="none"/>'));
  var lk = clamp(o.lab || 0);
  if (lk > 0) s += label(ep(-120, 0.97)[0], ep(-120, 0.97)[1], 30, -290, "فروة الراس", OLIVE, lk) + label(ep(160, 0.88)[0], ep(160, 0.88)[1], -150, 300, "الجمجمة", INK, lk) + label(-40, 40, 110, 250, "المخ", BRAIND, lk);
  return s;
}

// وش من قدام بسيط للعلامات
function faceF(x, y, s, t, o) {
  o = o || {}; var g = circle(0, 0, 60, SKINB, false, 2.6) + shape("M-60 -6 C-64 -56 -20 -74 6 -72 C40 -72 66 -50 60 -8 C44 -30 10 -40 -20 -34 C-36 -30 -50 -20 -60 -6 Z", HAIRC, false, 2);
  if (o.sleep) g += '<path d="M-32 0 q10 8 20 0 M12 0 q10 8 20 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  else if (o.dizzy) for (var e = -1; e <= 1; e += 2) g += '<path d="M' + (e * 22) + ' 0 m-8 0 a8 8 0 1 1 8 8 a5 5 0 1 1 -5 -5" stroke="' + INK + '" stroke-width="2.4" fill="none" transform="rotate(' + f(t * 200 * e) + ' ' + (e * 22) + ' 0)"/>';
  else g += circle(-22, 0, 5, INK, false, 0) + circle(22, 0, 5, INK, false, 0);
  if (o.pain) g += '<path d="M-34 -16 l16 6 M34 -16 l-16 6" stroke="' + INK + '" stroke-width="3"/>';
  if (o.vomit) { g += E(0, 30, 14, 12, "#5a2a22", 2); for (var i = 0; i < 4; i++) { var p = wrap(t * 1.4 + i / 4, 0, 1); g += op(1 - p, circle(Math.sin(i * 2) * 10, 40 + p * 70, 7 - p * 3, "#a6b84a", false, 1.2)); } }
  else g += '<path d="M-16 32 q16 ' + (o.pain || o.dizzy ? -8 : 6) + ' 32 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  return G(x, y, s, g);
}
// عين كبيرة: pr نص قطر الحدقة
function eyeF(x, y, s, pr) { return G(x, y, s, shape("M-80 0 C-40 -50 40 -50 80 0 C40 50 -40 50 -80 0 Z", "#fff", false, 3) + circle(0, 0, 34, "#6b8f5e", false, 2) + circle(0, 0, pr, "#141414", false, 0) + circle(10, -10, 6, "#fff", false, 0)); }
// دراع قريب من الجنب (أفقي)
function armClose(t, o) {
  o = o || {}; var s = shape("M-120 470 C100 466 360 470 470 480 C520 484 540 520 540 560 C540 600 520 636 470 640 C360 650 100 654 -120 650 Z", SKINB, false, 3) + '<path d="M-120 620 C100 626 360 626 470 616 C510 612 530 600 536 584 C530 640 500 650 470 650 C360 656 100 656 -120 650 Z" fill="url(#hatch)" opacity=".5"/>';
  s += '<path d="M520 520 C560 500 600 500 620 520 M524 560 C570 550 610 556 630 566 M520 600 C560 600 600 610 616 626" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  return s;
}
function beltK(x, k, t) { if (k <= 0) return ""; var sq = 8 * ease(k); return op(clamp(k * 3), R(x - 20, 460 + sq, 40, 200 - 2 * sq, "#6b4a2e", 2.6, 4) + R(x - 26, 470 + sq, 52, 36, "#c9b27a", 2.4, 4) + R(x - 14, 478 + sq, 28, 20, "#6b4a2e", 2, 2) + line(x + 20, 540, x + 90, 520 - 10 * Math.sin(t * 3), "#6b4a2e", 14)); }
function shard(x, y, s) { return G(x, y, s, shape("M-18 40 L-8 -70 L20 -40 L22 40 Z", "#cfe6f2", false, 2.6) + line(-4, -40, 6, 20, "#fff", 4)); }

// ══════════════ المشاهد ══════════════
// 0: زيزو بيقطّع بصل والسكينة تعوّر إيده، والدم ينقط. وبعدين دايرة فيها خبطة في الراس
shot(0, camMove([380, 560, 1.15], [340, 560, 1.0]), function (u, d, t) {
  var cut = u > 0.9, jerk = ease((u - 0.9) / 0.3), tgt = cut ? [lerp(470, 430, jerk), lerp(624, 560, jerk)] : [470 + Math.sin(t * 9) * 10, 624];
  var Z = zizoAt(330, POSE.STAND, { mouth: cut ? 1 : 0 }, tgt), s = kitchenK(t) + Z.svg;
  s += cut ? "" : knife(Z.W[0] + 4, Z.W[1] - 4, 1, 20);
  if (cut) { s += knife(520, 634, 0.9, 0) + drips(Z.W[0], Z.W[1] + 8, t, ease((u - 1.1) / 0.3), 640, 3) + pool(470, 638, 50, ease((u - 1.6) / 1.5)); }
  s += tag("جرح", 160, 520, (u - 1.2) / 0.4, BLD, 28);
  s += inset(470, 270, 130, G(0, 30, 6, headR({ eyes: 0 }, 0)) + '<path d="M-10 -78 C-40 -66 -66 -30 -74 30" stroke="' + BLD + '" stroke-width="12" fill="none" stroke-linecap="round"/>' + flow([[-10, -78], [-40, -62], [-64, -26], [-74, 30]], t, 4, BLD, 0.8, 7, 1, BLDD) + bolt(70, -90, 1.4, 1), (u - 2.6) / 0.5);
  return s;
});
// 1: نقطة دم كبيرة بتنبض، وساعة، وعلامة خطر
shot(1, camMove([320, 560, 1.1], [320, 560, 1.18]), function (u, d, t) {
  var s = paper(), b = 1 + 0.06 * Math.sin(t * 7);
  s += dropS(320, 560, 4.2 * b, BLD);
  s += qMark(140, 330, (u - 0.4) / 0.4, t, 0.8) + clockC(500, 360, 70, wrap(t * 0.3, 0, 1), t, BLD);
  if (u > 1.6) s += G(320, 840, pop((u - 1.6) / 0.4), warnSign(0, 0, 1.6, t));
  return s;
});
// 2: زيزو واقف وجنبه خمس زجاجات لتر بتتملي
shot(2, camMove([320, 600, 1.0], [330, 600, 1.05]), function (u, d, t) {
  var Z = zizoAt(120, POSE.STAND, {}), s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3) + Z.svg;
  for (var i = 0; i < 5; i++) s += bottleL(240 + i * 76, 820, 0.95, ease((u - 0.3 - i * 0.25) / 0.4) );
  s += numBox("٥ لتر", 430, 660, (u - 1.6) / 0.4, 28);
  s += op(0.6 + 0.4 * Math.sin(t * 6), heart(132, 540, 0.7, BLD));
  return s;
});
// 3: لتر ونص بيفضوا، وزيزو بيصفر، وعلامة خطر
shot(3, camMove([330, 600, 1.05], [330, 590, 1.1]), function (u, d, t) {
  var dr = ease((u - 0.6) / 1.4), pale = u > 1.6, Z = zizoAt(120, lerpPose(POSE.STAND, POSE.DIZZY, ease((u - 2) / 0.8) * 0.6), { pale: pale, eyes: pale ? 0 : 1 }), s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3) + Z.svg;
  for (var i = 0; i < 5; i++) { var fl = i === 4 ? 1 - dr : i === 3 ? 1 - 0.5 * dr : 1; s += bottleL(240 + i * 76, 820, 0.95, fl); }
  s += numBox("١.٥ لتر", 500, 650, (u - 0.8) / 0.4, 24) + arrow(544, 690, 544, 730, ORANGE, 5, ease((u - 1) / 0.4));
  s += op(0.6 + 0.4 * Math.sin(t * 14), heart(132, 540, 0.7, BLD));
  s += G(360, 400, pop((u - 2.2) / 0.4), warnSign(0, 0, 1.5, t)) + tag("خطر", 360, 500, (u - 2.5) / 0.4, BLD, 30);
  return s;
});
// 4: موبايل في الإيد بيتكتب عليه ١٢٣، وعربية إسعاف
shot(4, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var n = u > 1.9 ? 3 : u > 1.6 ? 2 : u > 1.3 ? 1 : 0, dg = ["", "١", "١٢", "١٢٣"][n], s = paper();
  s += hand(250, 640, 1.6, 0) + phoneK(300, 520, 1.3, dg, t, u > 2.1 ? 1 : 0);
  s += G(330, 860, 0.9 * pop((u - 0.3) / 0.4), ambK(0, 0, 1, t));
  return s;
});
// 5: شاش وفوطة وطرف تيشيرت
shot(5, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), b = Math.sin(t * 2) * 6;
  s += pbub(320, 360 + b, (u - 1.4) / 0.4, card(-110, -90, 220, 180) + E(0, 0, 60, 40, CLOTH, 2.4) + E(0, 0, 18, 12, CLOTHS, 2) + '<path d="M40 30 L90 70 L60 80" fill="' + CLOTH + '" stroke="' + INK + '" stroke-width="2"/>' + T("شاش", 0, 130, 30, INK, 900));
  s += pbub(160, 680 - b, (u - 2.2) / 0.4, card(-110, -90, 220, 180) + R(-70, -50, 140, 100, "#9cc9bd", 2.4, 6) + '<path d="M-70 30 H70 M-70 40 H70" stroke="#fff" stroke-width="4"/>' + T("فوطة", 0, 130, 30, INK, 900));
  s += pbub(480, 680 + b, (u - 3.0) / 0.4, card(-110, -90, 220, 180) + shape("M-60 -60 L-20 -70 C-10 -56 10 -56 20 -70 L60 -60 L80 -20 L50 -10 L50 60 L-50 60 L-50 -10 L-80 -20 Z", SHIRT, true, 2.4) + '<path d="M-50 60 L-50 40 M50 60 L50 40" stroke="' + INK + '" stroke-width="2"/>' + arrow(0, 60, 0, 100, ORANGE, 4, 1) + T("تيشيرت", 0, 130, 30, INK, 900));
  s += tag("نضيفة", 320, 200, (u - 0.8) / 0.4, OLIVE, 28);
  return s;
});
// 6: قطاع الدراع: القماشة والإيد بينزلوا ويضغطوا
shot(6, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var pr = ease((u - 0.4) / 0.8);
  return paper() + G(320, 640, 1, armSec(t, { bleed: 1 - 0.6 * pr, press: pr, lab: (u - 0.1) / 0.7 })) + tag("اضغط جامد", 320, 180, (u - 1.6) / 0.4, ORANGE, 30);
});
// 7: عشر دقايق ضغط، وإيد بتترفع تبص عليها ✗
shot(7, camMove([320, 540, 1.08], [320, 520, 1.0]), function (u, d, t) {
  var cl = ease(u / 3.6), s = paper() + G(320, 640, 1, armSec(t, { bleed: 0.25, press: 1, clot: 0.3 + 0.4 * cl }));
  s += clockC(150, 230, 80, cl, t, OLIVE) + numBox("١٠ دقايق", 150, 360, (u - 0.6) / 0.4, 22);
  s += pbub(470, 230, (u - 2.0) / 0.4, card(-100, -80, 200, 160) + G(0, 30, 0.6, hand(0, 0, 1, 0)) + arrow(50, 30, 50, -50, BLUE, 4, 1)) + crossMark(470, 230, 1.3, (u - 2.6) / 0.4);
  return s;
});
// 8: الجلطة بتتكوّن، وبعدين الإيد تترفع فتتقطع والدم يرجع
shot(8, camMove([320, 560, 1.05], [320, 540, 1.12]), function (u, d, t) {
  var lift = ease((u - 1.6) / 0.8), ret = clamp(lift * 1.4), s = paper() + G(320, 640, 1, armSec(t, { bleed: 0.1 + 0.9 * ret, press: 1, clot: 0.8, lift: lift - ease((u - 3.8) / 0.8) }));
  s += label(320, 590, 140, 260, "الجلطة", "#d65a46", ease((u - 0.3) / 0.6)) + crossMark(320, 600, 1.0, (u - 2.6) / 0.4);
  return s;
});
// 9: القماشة بتغرق دم، ✗ على شيلها، وقماشة تانية فوقها
shot(9, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var sk = ease(u / 1.4), s = paper() + G(320, 640, 1, armSec(t, { bleed: 0.4, press: 1, soak: sk, clot: 0.5, cloth2: (u - 2.6) / 0.6 }));
  s += pbub(140, 200, (u - 1.5) / 0.4, card(-90, -70, 180, 140) + R(-50, -10, 100, 22, CLOTH, 2.2, 6) + E(0, 1, 30, 6, BLD, 0) + arrow(0, -14, 0, -60, BLUE, 4, 1)) + crossMark(140, 200, 1.1, (u - 1.9) / 0.4);
  s += tag("واحدة تانية فوقها", 400, 180, (u - 2.8) / 0.4, OLIVE, 26);
  return s;
});
// 10: زيزو رافع إيده المتعورة فوق مستوى قلبه
shot(10, camMove([300, 560, 1.12], [300, 560, 1.2]), function (u, d, t) {
  var up = ease((u - 0.5) / 0.9), x = 290, y = zStandY(FLR, ZS), Pb = POSE.STAND, tg = [lerp(360, 360, up), lerp(660, 300, up)];
  var P = ik(x, y, ZS, Pb, tg), W = jw(x, y, ZS, P, "W1"), S = jw(x, y, ZS, P, "S"), s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3);
  s += person(x, y, ZS, P, {}) + circle(W[0] + 10, W[1] - 4, 18, CLOTH, false, 2) + E(W[0] + 10, W[1] - 4, 8, 6, BLDL, 0);
  var hy = S[1] + 48;
  s += op(0.75 + 0.25 * Math.sin(t * 7), heart(x + 10, hy, 0.6, BLD));
  s += op(ease((u - 1.2) / 0.5), '<path d="M40 ' + f(hy) + ' H600" stroke="' + BLD + '" stroke-width="3" stroke-dasharray="12 8"/>') + label(560, hy, 560, hy + 80, "مستوى القلب", BLD, ease((u - 1.4) / 0.6));
  s += arrow(470, hy - 10, 470, W[1] + 10, ORANGE, 5, ease((u - 1.8) / 0.5)) + tag("أعلى", 520, W[1] + 40, (u - 2.2) / 0.4, ORANGE, 26);
  return s;
});
// 11: حتة إزاز مغروزة: إيد بتشدها ✗، وبعدين إيدين بيضغطوا حواليها
shot(11, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + armClose(t) + E(320, 476, 40, 8, BLD, 1.6) + shard(320, 450, 1.1);
  var pull = ease((u - 2.4) / 0.4) - ease((u - 3.4) / 0.4);
  if (pull > 0.01) s += hand(360, 330 - 20 * Math.sin(t * 8), 1.0, 180) + arrow(420, 330, 420, 230, BLUE, 5, 1) + crossMark(320, 300, 1.4, (u - 2.8) / 0.4);
  var pr = ease((u - 3.8) / 0.6);
  if (pr > 0) for (var h = -1; h <= 1; h += 2) s += G(320 + h * lerp(260, 120, pr), 400, 1, R(-50, 50, 100, 24, CLOTH, 2.2, 6) + '<path d="M-40 52 C-46 20 -20 0 0 0 C20 0 46 20 40 52 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + tube([[0, 4], [h * 60, -200]], 54, SKINB));
  s += label(330, 400, 470, 260, "متشدهاش", ORANGE, ease((u - 1.2) / 0.6)) + tag("اضغط حواليها", 320, 760, (u - 4.2) / 0.4, OLIVE, 28);
  return s;
});
// 12: بن ومعجون سنان وتراب، و✗ على كل واحد، وميكروبات
shot(12, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper(), b = Math.sin(t * 2) * 5;
  s += pbub(160, 330 + b, (u - 0.3) / 0.4, card(-110, -110, 220, 220) + R(-50, -40, 100, 110, "#6b4a2e", 2.4, 10) + R(-56, -62, 112, 26, "#c9a77a", 2.4, 6) + T("بن", 0, 30, 30, "#fff", 900)) + crossMark(160, 330, 1.3, (u - 0.8) / 0.4);
  s += pbub(480, 330 - b, (u - 1.0) / 0.4, card(-110, -110, 220, 220) + G(0, 0, 1, shape("M-70 -20 L50 -24 L70 -10 L70 10 L50 24 L-70 20 Z", "#f6f6f6", false, 2.4) + R(70, -12, 22, 24, "#4f7aa0", 2, 3) + R(-40, -10, 70, 20, "#7fb4dc", 0, 3), -20)) + crossMark(480, 330, 1.3, (u - 1.6) / 0.4);
  s += pbub(320, 640 + b, (u - 1.8) / 0.4, card(-110, -100, 220, 200) + shape("M-80 50 C-60 -10 -20 -30 0 -30 C30 -30 60 -10 80 50 Z", "#a98a62", true, 2.4) + circle(-30, 20, 6, "#7d6446", false, 1) + circle(20, 10, 5, "#7d6446", false, 1)) + crossMark(320, 640, 1.3, (u - 2.3) / 0.4);
  var mk = ease((u - 3.0) / 0.5);
  for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + t * 0.6, r = 210 + 20 * Math.sin(t * 2 + i); s += op(mk, G(320 + Math.cos(a) * r, 520 + Math.sin(a) * r * 1.1, 1, E(0, 0, 16, 10, "#9fbf5a", 2) + '<path d="M-16 0 l-10 -4 M16 0 l10 4" stroke="' + INK + '" stroke-width="1.6"/>', a * 57)); }
  s += tag("تلوث", 320, 900, (u - 3.3) / 0.4, BLD, 30);
  return s;
});
// 13: الدم طالع دفعات، وحزام بيتربط فوق الجرح بخمسة سنتي، وساعة
shot(13, camMove([340, 560, 1.05], [320, 560, 1.0]), function (u, d, t) {
  var bk = ease((u - 4.0) / 0.8), sp = 1 - 0.85 * bk, s = paper() + armClose(t) + E(400, 476, 30, 7, BLD, 1.6);
  var p = wrap(t * 1.3, 0, 1);
  for (var i = 0; i < 6; i++) { var q = clamp(p * 1.2 - i * 0.08); if (q <= 0 || q >= 1) continue; s += op(sp, circle(400 + q * 120, 470 - Math.sin(q * Math.PI) * 140 * (0.6 + 0.4 * Math.sin(t * 8.2)), 9 - i, BLD, false, 1.2)); }
  s += op(sp * 0.6, pool(470, 700, 80, 1));
  s += label(400, 470, 460, 300, "دفعات", BLD, ease((u - 0.6) / 0.6));
  s += beltK(250, ease((u - 3.4) / 0.8), t);
  s += op(ease((u - 4.6) / 0.4), line(250, 700, 400, 700, INK, 2.4) + line(250, 690, 250, 710, INK, 2.4) + line(400, 690, 400, 710, INK, 2.4) + T("٥ سم", 325, 740, 26, ORANGE, 900));
  s += pbub(130, 260, (u - 5.6) / 0.4, clockC(0, 0, 64, wrap(t * 0.15, 0, 1), t, ORANGE)) + tag("افتكر الساعة", 130, 370, (u - 5.9) / 0.4, ORANGE, 22);
  return s;
});
// 14: زيزو وقع على السلم ودماغه بتنزف، وعلامة استفهام
shot(14, camMove([300, 640, 1.1], [300, 640, 1.18]), function (u, d, t) {
  var s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3);
  for (var i = 0; i < 5; i++) s += R(420 + i * 50, FLR - (i + 1) * 46, 400, 46, "#d8c4a0", 2.4, 0);
  var Z = lying(300, { eyes: 0 });
  s += Z.svg + pool(Z.C[0] - 30, FLR - 4, 60, ease(u / 1.2) * 0.9 + 0.1) + qMark(260, 420, (u - 0.2) / 0.4, t, 0.9);
  return s;
});
// 15: قطاع الراس: الفروة مليانة أوعية بتنبض، والجرح الصغير بينزف كتير
shot(15, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  return paper() + G(270, 580, 0.95, headSec(t, { vess: ease((u - 0.6) / 0.6), cut: ease((u - 2.4) / 0.4), lab: (u - 0.3) / 0.7 })) + tag("أوعية دموية كتير", 320, 160, (u - 1.0) / 0.4, BLD, 24) + tag("جرح صغير = دم كتير", 400, 940, (u - 3.4) / 0.4, OLIVE, 24);
});
// 16: ضغط بالراحة، وبعدين العضمة لينة وداخلة لجوه، فالإيدين يضغطوا حوالين الجرح
shot(16, camMove([320, 520, 1.04], [330, 500, 1.1]), function (u, d, t) {
  var fr = ease((u - 2.6) / 0.6), ar = ease((u - 4.3) / 0.8);
  var s = paper() + G(270, 580, 0.95, headSec(t, { vess: 0.4, cut: 1, press: ease((u - 0.2) / 0.8), frac: fr, around: ar }));
  s += tag("بالراحة", 150, 200, (u - 0.8) / 0.4, OLIVE, 26) + tag("لينة أو داخلة لجوه؟", 330, 900, (u - 2.8) / 0.4, ORANGE, 24);
  s += crossMark(380, 330, 0.9, (u - 3.8) / 0.4);
  return s;
});
// 17: زيزو نايم وفكري ساند راسه، والفقرات في دايرة تكبير
shot(17, camMove([320, 680, 1.15], [320, 660, 1.1]), function (u, d, t) {
  var s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3), Z = lying(400, { eyes: 0 });
  s += Z.svg + person(130, zStandY(FLR, ZS) + 30, ZS, POSE.KNEEL, { who: "fikri" });
  for (var h = -1; h <= 1; h += 2) s += palmR(Z.C[0] + h * 30, Z.C[1] - 6, 2.2, h * 90);
  var vi = "";
  for (var i = 0; i < 6; i++) { var gl = 0.5 + 0.5 * Math.sin(t * 5 - i * 0.6); vi += R(-60 + i * 22, -20, 18, 40, i < 3 ? "#f6c19a" : BONE, 2, 4); }
  vi += op(0.5 + 0.4 * Math.sin(t * 5), E(-25, 0, 60, 36, "url(#glowO)", 0)) + T("الفقرات", 0, 70, 26, INK, 900);
  s += inset(400, 360, 150, G(30, 0, 1.4, vi), (u - 2.4) / 0.5);
  s += tag("متحركش رقبته", 330, 160, (u - 1.1) / 0.4, ORANGE, 28);
  return s;
});
// 18: الدم اللي بره خفيف، والنزيف اللي جوه بيكبر
shot(18, camMove([310, 560, 1.0], [300, 530, 1.08]), function (u, d, t) {
  var hk = ease((u - 1.6) / 1.6) * 0.45, s = paper() + G(270, 580, 0.95, headSec(t, { cut: 1, vess: 0.3, hema: hk }));
  s += tag("بره", 500, 300, (u - 0.4) / 0.4, OLIVE, 26) + tag("جوه", 120, 250, (u - 2.0) / 0.4, BLD, 30) + ring(205, 450, 85, t, ease((u - 2.4) / 0.6));
  return s;
});
// 19: الجمجمة صندوق مقفول، والدم بيتجمع ويضغط على المخ
shot(19, camMove([300, 560, 1.12], [300, 560, 1.0]), function (u, d, t) {
  var hk = 0.45 + 0.5 * ease((u - 1.4) / 2), s = paper() + G(270, 580, 0.95, headSec(t, { hema: hk, box: ease((u - 0.2) / 0.6) }));
  s += tag("صندوق مقفول", 320, 180, (u - 0.6) / 0.4, ORANGE, 26) + tag("بيضغط على المخ", 320, 920, (u - 2.8) / 0.4, BLD, 26);
  return s;
});
// 20: العلامات: ترجيع، نعاس، لخبطة في الكلام، صداع بيزيد
shot(20, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + T("علامات الخطر", 320, 160, 40, BLD, 900) + G(320, 120, pop((u - 0.2) / 0.4), warnSign(-180, 30, 0.8, t));
  var C = [[170, 360, 1.6, "ترجيع", { vomit: 1 }], [470, 360, 3.0, "نعاس", { sleep: 1 }], [170, 700, 3.8, "لخبطة في الكلام", { dizzy: 1 }], [470, 700, 5.1, "صداع بيزيد", { pain: 1 }]];
  C.forEach(function (c) {
    var k = (u - c[2]) / 0.4, g = card(-135, -130, 270, 280) + faceF(0, -10, 1, t, c[4]) + T(c[3], 0, 120, c[3].length > 8 ? 22 : 28, INK, 900);
    if (c[4].sleep) g += zzz(60, -60, t, 1);
    if (c[4].dizzy) g += bubble("كـ..لا..م", 80, -90, 1, 16);
    if (c[4].pain) g += bolt(-70, -70, 1, 0.6 + 0.4 * Math.sin(t * 9)) + bolt(70, -70, 1, 0.6 + 0.4 * Math.cos(t * 9));
    s += pbub(c[0], c[1], k, g);
  });
  return s;
});
// 21: حدقة عين أوسع من التانية، ومية شفافة من الودن، ودم من المناخير
shot(21, camMove([320, 520, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var s = paper(), pg = lerp(12, 28, ease((u - 0.6) / 1.0));
  s += pbub(320, 360, u / 0.4, card(-290, -120, 580, 240) + eyeF(-140, 0, 1, 12) + eyeF(140, 0, 1, pg)) + ring(460, 360, 70, t, ease((u - 1.4) / 0.6));
  s += pbub(170, 720, (u - 2.4) / 0.4, card(-130, -130, 260, 260) + shape("M-20 -80 C40 -90 70 -40 60 10 C52 50 20 60 10 90 C0 110 -40 100 -40 70 C-40 40 -10 40 -10 10 C-10 -20 -50 -20 -50 -40 C-50 -70 -40 -78 -20 -80 Z", SKINB, false, 2.6) + E(-6, 0, 12, 16, "#c98f6e", 2) + dropS(-10, 40 + wrap(t * 30, 0, 50), 0.6, "#cfe6f2") + T("الودن", 0, 120, 26, INK, 900));
  s += pbub(470, 720, (u - 3.6) / 0.4, card(-130, -130, 260, 260) + shape("M-10 -90 C0 -40 30 -10 50 20 C60 40 40 50 20 46 C10 54 -10 54 -20 46 C-40 50 -60 40 -50 20 C-30 -10 -20 -40 -10 -90 Z", SKINB, false, 2.6) + E(-10, 40, 10, 6, "#7a4a3a", 0) + drips(-10, 46, t, 1, 110, 2, 1.1) + T("المناخير", 0, 120, 26, INK, 900));
  return s;
});
// 22: طوارئ: إسعاف بيومض، و✗ على الأكل والمية والأسبرين
shot(22, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + G(320, 380, pop(u / 0.4), ambK(0, 0, 1.3, t)) + tag("طوارئ", 320, 160, (u - 0.4) / 0.4, BLD, 34);
  var I = [[140, 1.6, E(0, 20, 80, 22, BONE, 2.4) + E(0, 6, 40, 16, "#e4b36a", 2)], [320, 2.1, shape("M-40 -60 L40 -60 L30 60 L-30 60 Z", "#cfe6f2", false, 2.6) + R(-34, -10, 68, 60, "#9ccbe6", 0, 0)], [500, 2.6, R(-60, -40, 120, 80, "#e6e6ea", 2.6, 10) + circle(-25, -10, 14, "#fff", false, 2) + circle(25, -10, 14, "#fff", false, 2) + circle(-25, 22, 14, "#fff", false, 2) + circle(25, 22, 14, "#fff", false, 2) + T("أسبرين", 0, 80, 22, INK, 900)]];
  I.forEach(function (c) { s += pbub(c[0], 760, (u - c[1]) / 0.35, card(-80, -90, 160, 200) + c[2]) + crossMark(c[0], 760, 1.1, (u - c[1] - 0.25) / 0.35); });
  return s;
});
// 23: زيزو بيضحك ويقول أنا كويس، الساعة تلف، وبعدين يقع، والنزيف بيكبر في دايرة
shot(23, camMove([300, 600, 1.05], [300, 620, 1.12]), function (u, d, t) {
  var fall = ease((u - 4.0) / 0.9), P = fall < 0.5 ? lerpPose(POSE.STAND, POSE.FALL1, fall * 2) : lerpPose(POSE.FALL1, POSE.LIE, fall * 2 - 1);
  var x = 260, y = lerp(zStandY(FLR, ZS), FLR - 14 * ZS, fall), s = paper() + R(-600, FLR, 1840, 400, FLOORK, 0) + line(-600, FLR, 1240, FLR, INK, 3);
  s += person(x, y, ZS, P, { mouth: u < 3 ? (Math.sin(t * 10) > 0 ? 1 : 0) : 0, eyes: fall > 0.3 ? 0 : 1, pale: u > 3.4 });
  s += bubble("أنا كويس", 200, 330, (u - 1.4) / 0.4, 30, 50);
  s += pbub(470, 230, (u - 3.0) / 0.4, clockC(0, 0, 70, wrap((u - 3) * 0.8, 0, 1), t, ORANGE) + T("بعد ساعات", 0, 110, 24, INK, 900));
  s += inset(470, 560, 105, G(0, 10, 0.42, headSec(t, { hema: 0.2 + 0.7 * ease((u - 3.0) / 2) })), (u - 3.2) / 0.4);
  return s;
});
// 24: جبل تلج، متزحلقة بتنزل وتقع، ٢٠٠٩، وإسعاف ورفضته
shot(24, camMove([320, 560, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#dfeaf2"/>' + shape("M-600 260 L-100 260 L760 900 L1240 900 L1240 1400 L-600 1400 Z", SNOW, false, 3);
  for (var i = 0; i < 4; i++) s += G(60 + i * 160, 300 + i * 120, 1, shape("M0 -70 L30 0 L-30 0 Z", "#5d7f58", false, 2) + shape("M0 -40 L36 30 L-36 30 Z", "#5d7f58", false, 2) + R(-6, 30, 12, 20, "#6b4a2e", 2, 0));
  var p = ease(u / 4.2), fall = ease((u - 4.0) / 0.6), x = lerp(0, 360, p), y = 260 + (x + 100) * 0.74 - 10;
  var body = G(0, 0, 1.1, figure(0, 0, 1, t, "#d9534f") + R(-14, -178, 28, 12, "#2f7fd0", 2, 4)) + line(-90, 4, 90, 4, INK, 6) + line(-70, 0, 60, -50, "#888", 3);
  s += G(x, y, 1, body, lerp(36, 110, fall));
  if (fall > 0.5) s += sparkle(x + 30, y - 30, t, 0.8, 5, 50);
  s += nb("٢٠٠٩", 520, 200, (u - 2.6) / 0.4, 32) + tag("ممثلة مشهورة", 200, 160, (u - 0.6) / 0.4, INK, 24);
  s += G(470, 860, pop((u - 5.6) / 0.4), ambK(0, 0, 0.8, t)) + crossMark(470, 830, 1.3, (u - 6.1) / 0.4);
  return s;
});
// 25: ساعتين وبدأ الصداع، وبعد يومين: قطاع الراس بالنزيف
shot(25, camMove([320, 540, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = paper();
  s += pbub(170, 260, u / 0.4, clockC(0, 0, 80, ease(u / 2) * (2 / 12), t, ORANGE) + T("ساعتين", 0, 125, 28, INK, 900));
  s += pbub(470, 280, (u - 1.4) / 0.4, card(-120, -130, 240, 270) + faceF(0, -10, 1.2, t, { pain: 1 }) + bolt(-80, -90, 1.1, 0.6 + 0.4 * Math.sin(t * 9)) + bolt(80, -90, 1.1, 0.6 + 0.4 * Math.cos(t * 9)) + T("صداع", 0, 125, 26, INK, 900));
  s += G(320, 720, 0.75 * pop((u - 2.9) / 0.5), headSec(t, { hema: 1 })) + tag("بعد يومين", 320, 500, (u - 3.0) / 0.4, BLD, 28) + label(240, 600, 520, 920, "نزيف في المخ", BLD, ease((u - 4.3) / 0.6));
  return s;
});
