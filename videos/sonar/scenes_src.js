// السونار بيشوف إزاي جوه الرحم: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: أوضة الكشف examRoom() (الست رقم ٣ نايمة + فكري الدكتور + الشاشة)، وقطاع البطن sec() (المسبار، الجيل، الطبقات، المية، البيبي)،
// وقطاع المسبار من جوه probeCut()، وشاشة السونار الكبيرة bigScreen() بصورة usImg().
var FYR = 930, MT = 700;
var FAT = "#efd9a2", MUS2 = "#d98c7c", UTW = "#e6a7a2", FLUID = "#c4dde8", BACKC = "#e9c3a8", GEL = "#9fd3ea", CRYS = "#e3a23e", PSHELL = "#e9e6de", SCR = "#2b2d31";
function deg(a) { return a * Math.PI / 180; }
function arcD(cx, cy, r, a0, a1) { return "M" + f(cx + Math.cos(deg(a0)) * r) + " " + f(cy + Math.sin(deg(a0)) * r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(cx + Math.cos(deg(a1)) * r) + " " + f(cy + Math.sin(deg(a1)) * r); }
// موجات بتطلع من نقطة: o {n, sp, r0, R, a0, a1, col, w, k}
function fronts(cx, cy, t, o) {
  o = o || {}; var s = "", n = o.n || 5, k = o.k == null ? 1 : o.k; if (k <= 0) return "";
  for (var i = 0; i < n; i++) { var p = (t * (o.sp || 0.7) + i / n) % 1, r = (o.r0 || 8) + p * (o.R || 400); s += '<path d="' + arcD(cx, cy, r, o.a0 == null ? 62 : o.a0, o.a1 == null ? 118 : o.a1) + '" stroke="' + (o.col || BLUE) + '" stroke-width="' + (o.w || 4) + '" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p * 0.85)) + '"/>'; }
  return s;
}
function front1(cx, cy, r, a0, a1, col, w, o_) { return r <= 0 ? "" : '<path d="' + arcD(cx, cy, r, a0, a1) + '" stroke="' + col + '" stroke-width="' + (w || 5) + '" fill="none" stroke-linecap="round" opacity="' + f(o_ == null ? 1 : o_) + '"/>'; }
function mixC(a, b, k) { k = clamp(k); var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }

// ══ المسبار: وشه عند (x, y) ولفوق جسمه، rot لفّة بالدرجات ══
function probeS(x, y, s, rot, o) {
  o = o || {}; var g = '<path d="M0 -168 C0 -230 40 -250 60 -300" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 -168 C0 -230 40 -250 60 -300" stroke="#4a4f57" stroke-width="8" fill="none" stroke-linecap="round"/>';
  g += shape("M-40 -20 C-44 -70 -26 -112 -18 -170 L18 -170 C26 -112 44 -70 40 -20 Z", PSHELL, true, 2.6);
  g += line(-20, -120, 20, -120, INK, 1.6, ' opacity=".5"') + line(-24, -100, 24, -100, INK, 1.6, ' opacity=".5"') + R(-10, -150, 20, 8, "#5b7fa3", 1.4, 3);
  g += R(-42, -22, 84, 22, "#8fa9b8", 2.4, 8);
  return G(x, y, s, g, rot || 0);
}
// ══ قطاع المسبار من جوه (كبير): o {vib (رعشة)، zap (كهربا)، wave (موجات طالعة)} ══
function probeCut(x, y, s, t, o) {
  o = o || {}; var g = "", vib = o.vib || 0;
  g += '<path d="M0 -330 C0 -380 30 -420 50 -470" stroke="' + INK + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M0 -330 C0 -380 30 -420 50 -470" stroke="#4a4f57" stroke-width="15" fill="none" stroke-linecap="round"/>';
  var OUT = "M-110 -40 C-118 -150 -70 -230 -46 -340 L46 -340 C70 -230 118 -150 110 -40 Z";
  g += shape(OUT, PSHELL, false, 3.2);
  // الجزء المقطوع: من جوه
  g += clipD(OUT, R(-90, -330, 180, 300, "#d9d4c8", 0) + '<rect x="-90" y="-330" width="180" height="300" fill="url(#hatch)"/>');
  g += R(-86, -120, 172, 50, "#5a5550", 2.2, 4);
  // الأسلاك
  for (var i = 0; i < 8; i++) { var cx = -70 + i * 20; g += '<path d="M' + f(cx * 0.2) + ' -330 C' + f(cx * 0.2) + ' -230 ' + f(cx) + ' -200 ' + f(cx) + ' -120" stroke="' + (o.zap ? "#c79a2c" : "#8b6f3a") + '" stroke-width="2.6" fill="none"/>'; if (o.zap) { var P = [[cx * 0.2, -330], [cx * 0.2, -260], [cx * 0.6, -200], [cx, -150], [cx, -120]]; g += flow(P, t + i * 0.13, 2, "#f2c14e", 1.1, 4, 1, "#9a7a20"); } }
  // البلورات
  for (var j = 0; j < 8; j++) { var bx = -78 + j * 20, ph = Math.sin(t * 38 + j * 0.9) * 3.2 * vib; g += R(bx - ph * 0.3, -70 - ph, 16 + ph * 0.6, 34 + ph * 2, CRYS, 2, 2); if (o.zap) g += op(0.4 + 0.6 * Math.abs(Math.sin(t * 20 + j)), '<path d="M' + f(bx + 8) + ' -66 l-5 10 l7 0 l-5 12" stroke="#fff6c8" stroke-width="2" fill="none"/>'); }
  if (vib > 0) for (var m = 0; m < 2; m++) { var sd = m ? 1 : -1; g += op(vib * (0.5 + 0.5 * Math.sin(t * 30)), '<path d="M' + f(sd * 100) + ' -70 q' + f(sd * 10) + ' 10 0 20 M' + f(sd * 112) + ' -76 q' + f(sd * 14) + ' 16 0 32" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  g += R(-104, -36, 208, 36, "#8fa9b8", 2.8, 12) + '<rect x="-104" y="-36" width="208" height="36" rx="12" fill="url(#hatch)"/>';
  g += shape(OUT, "none", false, 3.2);
  if (o.wave) g += clipD("M-400 0 H400 V600 H-400 Z", fronts(0, -10, t, { n: 6, sp: 1.6, R: 520, a0: 55, a1: 125, col: BLUE, w: 5, k: o.wave }));
  return G(x, y, s, g);
}

// ══ الجنين في القطاع (وشه لليمين، راسه يمين): o {bone (عضم منور)، heart (قلب بينبض)، xr} ══
var HEAD = [438, 712, 62], HEARTP = [360, 752];
function fetus(t, o) {
  o = o || {}; var g = "", bn = o.bone || 0, sk = "#f0c4a6";
  // رجلين
  g += tube([[232, 770], [292, 816], [236, 846]], 26, sk) + E(226, 850, 16, 10, sk, 2);
  // جسم
  g += shape("M196 742 C190 690 250 668 320 668 C370 668 392 690 400 720 C410 770 380 800 330 806 C270 812 202 800 196 742 Z", sk, false, 2.4);
  g += tube([[262, 782], [306, 826], [258, 856]], 24, "#f4cfb4") + E(250, 860, 15, 9, "#f4cfb4", 2);
  // راس
  g += circle(HEAD[0], HEAD[1], HEAD[2], sk, false, 2.4);
  g += '<path d="M478 730 q8 4 2 12" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M462 708 q6 -4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + E(418, 714, 9, 12, "#e5ad8f", 1.6);
  // دراع
  var wv = Math.sin(t * 2.4) * 6 * (o.wave || 0);
  g += tube([[372, 744], [404, 784], [440 + wv, 770 - wv]], 18, "#f4cfb4") + circle(444 + wv, 768 - wv, 10, "#f4cfb4", false, 1.8);
  // الحبل السري
  g += '<path d="M330 800 C340 860 300 900 250 920" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M330 800 C340 860 300 900 250 920" stroke="#c9b6d9" stroke-width="8" fill="none"/>';
  // قلب
  var hb = 1 + 0.18 * Math.max(0, Math.sin(t * 15));
  if (o.heart) g += G(HEARTP[0], HEARTP[1], 0.6 * hb, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", "#d24b45", false, 3));
  // العضم منور
  if (bn > 0) {
    g += op(bn, '<circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] + 14) + '" fill="url(#glowW)"/>' + '<circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] - 5) + '" fill="none" stroke="#fffdf4" stroke-width="9"/><circle cx="' + HEAD[0] + '" cy="' + HEAD[1] + '" r="' + (HEAD[2] - 5) + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/>');
    for (var i = 0; i < 9; i++) { var q = along([[214, 728], [250, 690], [320, 682], [384, 696]], i / 8); g += op(bn, circle(q[0], q[1], 7, "#fffdf4", false, 1.4)); }
  }
  return g;
}
// ══ قطاع البطن: الستة طبقات على شكل قبة، والمسبار فوق ══
// o {lift (المسبار مرفوع: فيه هوا)، gel (0..1)، air (فقاعات)، bone، heart، wave، ruler}
var SKX = 320, SKY = 330, SKC = 780;
function dome(rx, ry, bot) { return "M" + f(SKX - rx) + " " + f(SKC + 200) + " L" + f(SKX - rx) + " " + SKC + " A" + rx + " " + ry + " 0 0 1 " + f(SKX + rx) + " " + SKC + " L" + f(SKX + rx) + " " + f(bot) + " L" + f(SKX - rx) + " " + f(bot) + " Z"; }
var SKIN_D = dome(470, 450, 1200), FLUID_D = dome(372, 352, 975);
function sec(t, o) {
  o = o || {}; var g = paper();
  g += shape(SKIN_D, "#e8b496", false, 3);
  g += shape(dome(458, 438, 1200), FAT, true, 1.6);
  g += shape(dome(428, 408, 1200), MUS2, true, 1.8);
  g += shape(dome(404, 384, 1200), UTW, false, 2.2);
  g += shape(FLUID_D, FLUID, false, 2.2);
  g += op(0.5, dots(t, 60, 470, 520, 460, 18, "#ffffff", 0.3));
  // ضهر الأم وعمودها الفقري تحت
  g += R(-300, 975, 1240, 300, BACKC, 2.6) + '<rect x="-300" y="975" width="1240" height="300" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) g += R(20 + i * 70, 1000, 54, 34, BONE, 2, 8);
  g += fetus(t, o);
  // الجيل
  var lift = o.lift || 0, py = SKY - 2 - lift;
  if (o.gel > 0) { var gw = 60 + 50 * o.gel; g += shape("M" + f(SKX - gw) + " " + f(SKY + 4) + " Q" + SKX + " " + f(SKY - 18 - lift) + " " + f(SKX + gw) + " " + f(SKY + 4) + " Z", GEL, false, 2); g += op(0.7, '<path d="M' + f(SKX - gw * 0.5) + ' ' + f(SKY - 4) + ' q10 -6 20 0" stroke="#fff" stroke-width="3" fill="none"/>'); }
  if (o.air > 0) for (var b = 0; b < 7; b++) g += op(o.air, circle(SKX - 34 + b * 11, SKY - 6 - (b % 2) * 6, 4 + (b % 3), "#ffffff", false, 1.2));
  g += probeS(SKX, py, 0.9, 0);
  return g;
}

// ══ صورة السونار: مروحة رأسها عند (0, 0) ونازلة لتحت. o {build (0..1 بتترسم)، wave، beat} ══
function fanD(R0, R1, a0, a1) { return "M" + f(Math.cos(deg(a0)) * R0) + " " + f(Math.sin(deg(a0)) * R0) + " L" + f(Math.cos(deg(a0)) * R1) + " " + f(Math.sin(deg(a0)) * R1) + " A" + R1 + " " + R1 + " 0 0 1 " + f(Math.cos(deg(a1)) * R1) + " " + f(Math.sin(deg(a1)) * R1) + " L" + f(Math.cos(deg(a1)) * R0) + " " + f(Math.sin(deg(a1)) * R0) + " A" + R0 + " " + R0 + " 0 0 0 " + f(Math.cos(deg(a0)) * R0) + " " + f(Math.sin(deg(a0)) * R0) + " Z"; }
var FAN = fanD(26, 300, 50, 130);
function usImg(t, o) {
  o = o || {}; var g = '<path d="' + FAN + '" fill="#4a4a4a"/>', sp = "";
  for (var i = 0; i < 260; i++) { var x = -230 + hash(i) * 460, y = 20 + hash(i + 50) * 290, c = 90 + Math.floor(hash(i + 7) * 120); sp += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(1.5 + hash(i + 3) * 3) + '" fill="rgb(' + c + ',' + c + ',' + c + ')" opacity=".7"/>'; }
  g += sp;
  g += '<path d="' + arcD(0, -40, 150, 40, 140) + '" stroke="#c9c9c9" stroke-width="10" fill="none" opacity=".8"/>';
  g += '<ellipse cx="0" cy="196" rx="190" ry="92" fill="#070707"/>';
  var wv = Math.sin(t * 2.4) * 8 * (o.wave || 0);
  g += '<ellipse cx="-50" cy="208" rx="82" ry="44" fill="#808080" transform="rotate(-6 -50 208)"/>';
  g += '<path d="M-110 236 q40 40 -6 52" stroke="#8a8a8a" stroke-width="18" fill="none" stroke-linecap="round"/>';
  g += '<path d="M10 226 q24 24 ' + f(46 + wv) + ' ' + f(6 - wv) + '" stroke="#909090" stroke-width="13" fill="none" stroke-linecap="round"/>';
  g += '<circle cx="76" cy="186" r="52" fill="#8c8c8c"/><circle cx="76" cy="186" r="48" fill="none" stroke="#f4f4f4" stroke-width="6"/>';
  for (var j = 0; j < 8; j++) { var q = along([[-122, 196], [-90, 172], [-30, 166], [24, 176]], j / 7); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4.5" fill="#f0f0f0"/>'; }
  var hb = 0.6 + 0.4 * Math.max(0, Math.sin(t * 15));
  g += '<circle cx="2" cy="206" r="' + f(9 + 3 * hb) + '" fill="#1a1a1a" stroke="#dcdcdc" stroke-width="' + f(1.5 + 2 * hb * (o.beat || 0)) + '"/>';
  var id = "fan" + (++CLIPN), out = '<clipPath id="' + id + '"><path d="' + FAN + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '</g>';
  if (o.build != null) {
    var a = 50 + 80 * clamp(o.build), id2 = "fb" + (++CLIPN);
    out = '<path d="' + FAN + '" fill="#111"/><clipPath id="' + id2 + '"><path d="M0 0 L' + f(Math.cos(deg(50)) * 400) + ' ' + f(Math.sin(deg(50)) * 400) + ' A400 400 0 0 1 ' + f(Math.cos(deg(a)) * 400) + ' ' + f(Math.sin(deg(a)) * 400) + ' Z"/></clipPath><g clip-path="url(#' + id2 + ')">' + out + '</g>';
    out += '<path d="M' + f(Math.cos(deg(a)) * 26) + ' ' + f(Math.sin(deg(a)) * 26) + ' L' + f(Math.cos(deg(a)) * 300) + ' ' + f(Math.sin(deg(a)) * 300) + '" stroke="#9fe0ff" stroke-width="4" opacity=".9"/>';
  }
  return out + '<path d="' + FAN + '" fill="none" stroke="#9aa" stroke-width="1.6" opacity=".6"/>';
}
// ══ شاشة السونار الكبيرة في نص الكادر ══
function bigScreen(t, o) {
  o = o || {}; var g = paper();
  g += R(36, 238, 568, 452, INK, 0, 22) + R(30, 230, 568, 452, SCR, 3, 22) + R(52, 252, 524, 408, "#111316", 2, 10);
  g += G(314, 280, 1.12, usImg(t, o));
  g += T("12 cm", 540, 290, 15, "#8fd", 700) + T("B-MODE", 110, 290, 15, "#8fd", 700);
  for (var i = 0; i < 6; i++) g += line(560, 320 + i * 55, 570, 320 + i * 55, "#8fd", 2);
  g += R(80, 700, 480, 110, "#d9d4c8", 3, 18) + '<rect x="80" y="700" width="480" height="110" rx="18" fill="url(#hatch)"/>';
  for (var k = 0; k < 7; k++) g += R(110 + k * 44, 724, 32, 22, "#f4efe0", 1.8, 4);
  g += circle(470, 756, 30, "#6b6560", false, 2.4) + circle(470, 756, 18, "#9aa0a6", false, 1.6);
  return g;
}
// يحوّل نقطة من صورة السونار لمكانها في الشاشة الكبيرة
function scr(x, y) { return [314 + x * 1.12, 280 + y * 1.12]; }

// ══ أوضة الكشف: الست رقم ٣ نايمة على السرير، وفكري الدكتور واقف ورا السرير، والشاشة على الحيطة ══
var BELLY = [292, 592];
function lady(t, o) {
  o = o || {}; var g = "";
  g += E(96, 694, 62, 18, "#f4efe0", 2.4);
  // الطرحة والراس
  g += shape("M70 690 C52 650 70 612 106 610 C140 610 150 640 146 664 C160 676 168 690 172 700 L70 700 Z", HIJ, true, 2.4);
  g += shape("M108 616 C132 612 150 630 148 652 C146 668 132 676 116 672 C104 668 98 650 100 634 Z", SKINB, false, 2);
  g += '<path d="M110 616 C100 634 102 660 118 674" stroke="' + HIJD + '" stroke-width="4" fill="none"/>';
  g += '<path d="M146 640 l8 4 l-7 4" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linejoin="round"/>';
  g += (o.smile ? '<path d="M128 630 q6 -5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<path d="M128 628 q6 4 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  g += o.smile ? '<path d="M134 660 q8 2 10 -6" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : line(136, 660, 144, 656, INK, 2.2);
  g += circle(112, 660, 3, "#d9b04a", false, 1);
  // الجسم: كارديجان، بلوزة، البطن، الجينز
  g += shape("M150 700 L150 662 C172 646 210 642 240 646 L248 700 Z", CARD3, true, 2.4);
  g += shape("M226 700 L228 648 C236 640 246 636 252 638 L256 700 Z", TOP3, false, 2);
  g += shape("M246 700 L246 640 C258 606 296 584 326 600 C350 614 360 660 360 700 Z", SKINB, false, 2.4);
  g += '<path d="M300 650 q4 4 0 8" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
  g += shape("M352 700 L350 652 C380 644 412 630 434 644 C452 654 468 664 476 668 L476 700 Z", JEAN, true, 2.4);
  g += '<path d="M360 684 C400 676 430 666 470 684" stroke="' + JEAND + '" stroke-width="2" fill="none"/>';
  g += shape("M472 700 L470 652 C470 640 490 640 492 652 L494 700 Z", SHOE3, false, 2.2);
  // الدراع
  g += tube([[180, 664], [214, 690], [238, 664]], 15, CARD3D) + circle(242, 660, 9, SKINB, false, 1.8);
  if (o.gel) g += op(o.gel, shape("M262 612 C280 592 310 588 326 604 C312 600 286 604 262 612 Z", GEL, false, 1.8));
  return g;
}
function ikArm(X, Y, s, P, tx, ty, flp) {
  var J = joints(P), lx = (tx - X) / s * (flp ? -1 : 1), ly = (ty - Y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5);
  var a = Math.atan2(dy, dx) * 180 / Math.PI, c = Math.acos(clamp((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d))) * 180 / Math.PI, ua = a + c, El = add(J.S, ua, LEN.ua);
  return { ua: ua, fa: Math.atan2(ly - El[1], lx - El[0]) * 180 / Math.PI };
}
function monitorW(t, o) {
  o = o || {}; var g = R(616, 300, 40, 24, "#9aa0a6", 2) + line(560, 330, 630, 312, "#6b6560", 8) + R(422, 284, 200, 160, SCR, 3, 12) + R(434, 296, 176, 136, "#111316", 1.6, 6);
  g += G(522, 300, 0.43, usImg(t, o));
  return g;
}
function examRoom(t, o) {
  o = o || {}; var g = '<rect x="-600" y="-600" width="1840" height="' + (FYR + 600) + '" fill="#e9eef0"/><rect x="-600" y="-600" width="1840" height="' + (FYR + 600) + '" fill="url(#grid)" opacity=".6"/>';
  g += '<rect x="-600" y="' + FYR + '" width="1840" height="900" fill="#cfd8d6"/>' + line(-600, FYR, 1240, FYR, INK, 3) + R(-600, FYR - 22, 1840, 22, "#dfe6e4", 2);
  // ستارة وحاجات على الحيطة
  g += shape("M-40 120 C-30 300 -50 500 -36 760 L60 760 C46 500 66 300 56 120 Z", "#a9c3cf", true, 2.4) + R(-60, 110, 200, 12, "#8a9aa0", 2, 4);
  g += R(170, 250, 120, 150, "#f8f2e4", 2.6, 6) + T("+", 230, 345, 80, "#c8403a", 900);
  g += monitorW(t, o);
  // الدكتور (فكري) ورا السرير، وشه للشمال، ماسك المسبار على البطن
  var X = 440, Y = 706, S = 2.6, P = { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 70, fa2: 110, hd: 18 };
  var pr = o.probeRot == null ? 22 : o.probeRot, sw = Math.sin(t * 1.3) * (o.scan == null ? 1 : o.scan), bx = BELLY[0] + sw * 14, by = BELLY[1] + Math.abs(sw) * 4;
  var hx = bx + Math.sin(deg(pr)) * 40, hy = by - Math.cos(deg(pr)) * 40, a = ikArm(X, Y, S, P, hx, hy, true); P.ua1 = a.ua; P.fa1 = a.fa;
  g += person(X, Y, S, P, { who: "fikri", coat: 1, flip: 1 });
  // السرير
  g += R(30, MT, 480, 34, "#f4efe0", 2.6, 10) + R(40, MT + 34, 460, 26, "#9aa0a6", 2.4, 4) + R(60, MT + 60, 16, FYR - MT - 60, "#7d8590", 2) + R(460, MT + 60, 16, FYR - MT - 60, "#7d8590", 2) + R(40, FYR - 40, 460, 14, "#7d8590", 2, 4);
  g += lady(t, o);
  g += probeS(bx, by, 0.36, pr);
  // إيد الدكتور فوق المسبار
  g += circle(hx, hy, 10, SKINB, false, 1.8);
  return g;
}

// ══ حاجات صغيرة ══
function earS(x, y, s) { return G(x, y, s, shape("M6 -46 C42 -50 56 -14 38 10 C26 26 28 42 8 48 C-8 52 -14 38 -6 30 C2 22 -4 10 -12 4 C-30 -10 -26 -44 6 -46 Z", SKINB, false, 2.6) + '<path d="M10 -30 C30 -30 34 -10 22 4 C14 12 14 22 8 28" stroke="' + SKINS + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); }
function stopwatch(x, y, r, t, k) { k = pop(k); if (k <= 0) return ""; var a = t * 6; return G(x, y, k, R(-10, -r - 22, 20, 14, GREY, 2, 3) + circle(0, 0, r, "#f8f2e4", false, 3) + line(0, 0, Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, ORANGE, 4) + circle(0, 0, 5, INK, false, 0)); }
function mountain(t) {
  var g = paper() + shape("M-140 120 L-40 -60 L10 10 L70 -110 L160 120 Z", "#b9b2a4", true, 2.4) + shape("M70 -110 L50 -70 L88 -76 Z", "#f4efe0", false, 1.6);
  g += figure(-110, 90, 0.5, t, ORANGE) + fronts(-96, 50, t, { n: 3, sp: 0.8, R: 110, a0: -30, a1: 20, col: BLUE, w: 3 }) + fronts(40, 30, t + 0.6, { n: 3, sp: 0.8, R: 110, a0: 160, a1: 210, col: ORANGE, w: 3 });
  return g;
}
function xrayMachine(x, y, s, t) { var g = R(-20, -260, 40, 220, "#9aa0a6", 2.4) + R(-90, -300, 180, 60, "#e6d8bd", 2.6, 12) + R(-50, -240, 100, 50, "#cfcabd", 2.4, 6); g += op(0.45 + 0.3 * Math.sin(t * 6), shape("M-40 -190 L-110 -20 L110 -20 L40 -190 Z", "#f2c14e", false, 0)); g += R(-120, -40, 240, 40, "#7d8590", 2.4, 6); return G(x, y, s, g); }
function trefoil(x, y, r, k) { k = pop(k); if (k <= 0) return ""; var g = circle(0, 0, r, "#f2c14e", false, 3); for (var i = 0; i < 3; i++) { var a = -90 + i * 120; g += '<path d="M0 0 L' + f(Math.cos(deg(a - 30)) * r * 0.85) + ' ' + f(Math.sin(deg(a - 30)) * r * 0.85) + ' A' + f(r * 0.85) + ' ' + f(r * 0.85) + ' 0 0 1 ' + f(Math.cos(deg(a + 30)) * r * 0.85) + ' ' + f(Math.sin(deg(a + 30)) * r * 0.85) + ' Z" fill="' + INK + '"/>'; } return G(x, y, k, g + circle(0, 0, r * 0.2, "#f2c14e", false, 2)); }
function sepia(k) { return op(k, '<rect x="-600" y="-600" width="1840" height="2200" fill="#c9a66b" style="mix-blend-mode:multiply" opacity=".45"/>'); }
function oldMachine(x, y, s, t) {
  var g = R(-120, -230, 240, 230, "#8a7a62", 3, 10) + '<rect x="-120" y="-230" width="240" height="230" rx="10" fill="url(#hatch)"/>' + circle(-30, -140, 62, "#1d2a22", false, 3) + circle(-30, -140, 52, "#24402f", false, 1.6);
  var tr = "M-78 -130"; for (var i = 0; i <= 24; i++) { var xx = -78 + i * 4, yy = -130 - (i === 6 ? 40 : i === 7 ? -10 : i === 17 ? 28 : i === 18 ? -6 : Math.sin(t * 20 + i) * 2); tr += " L" + xx + " " + f(yy); } g += '<path d="' + tr + '" stroke="#8ff0a0" stroke-width="2.6" fill="none"/>';
  for (var k = 0; k < 3; k++) g += circle(70, -190 + k * 50, 14, "#d9cbb0", false, 2) + line(70, -190 + k * 50, 70 + Math.cos(t + k) * 10, -190 + k * 50 + Math.sin(t + k) * 10, INK, 2);
  g += R(-100, -40, 200, 40, "#6b5a45", 2.4, 4);
  return G(x, y, s, g);
}

// ══════════════ المشاهد ══════════════
// 0: الست على سرير الكشف، فكري بيحرك المسبار، وعلى الشاشة البيبي
shot(0, camMove([300, 580, 1.0], [360, 520, 1.1]), function (u, d, t) {
  var s = examRoom(t, { wave: 1 });
  s += op(ease((u - 2.4) / 0.4), ring(522, 380, 70, t, ease((u - 2.4) / 0.8)));
  return s;
});
// 1: صوت ← ؟ ← صورة
shot(1, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper();
  s += card(40, 380, 220, 260) + G(150, 510, 1, R(-50, -36, 40, 72, GREY, 2.4, 6) + shape("M-10 -36 L40 -76 L40 76 L-10 36 Z", "#cdc9bb", true, 2.4) + fronts(46, 0, t, { n: 3, sp: 0.9, R: 60, a0: -40, a1: 40, col: BLUE, w: 4 }));
  s += T("صوت", 150, 610, 32, BLUE, 900);
  s += card(380, 380, 220, 260, SCR) + G(490, 410, 0.62, usImg(t, { wave: 1 })) + T("صورة", 490, 610, 32, "#f8f2e4", 900);
  s += arrow(270, 510, 370, 510, ORANGE, 6, ease((u - 0.3) / 0.6));
  s += qMark(320, 330, (u - 0.6) / 0.5, t, 0.9);
  return s;
});
// 2: زوم على المسبار في إيد الدكتور
shot(2, camMove([320, 560, 1.0], [300, 560, 1.9]), function (u, d, t) {
  var s = examRoom(t, { wave: 1, scan: 0.4 });
  s += label(300, 548, 360, 430, "المسبار", OLIVE, ease((u - 1.6) / 0.6), 22);
  return s;
});
// 3: المسبار من جوه: البلورات والكهربا
shot(3, camMove([320, 600, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var z = u > 1.8, s = paper() + probeCut(320, 860, 1.25, t, { zap: z, vib: ease((u - 2.0) / 0.5) });
  s += label(260, 770, 120, 900, "بلورات", OLIVE, ease((u - 0.8) / 0.6), 26);
  s += label(300, 520, 520, 470, "كهربا", ORANGE, ease((u - 1.8) / 0.6), 26);
  return s;
});
// 4: الرعشة بتطلع موجات صوت
shot(4, camMove([320, 640, 1.08], [320, 560, 0.95]), function (u, d, t) {
  var s = paper() + probeCut(320, 600, 1.0, t, { zap: 1, vib: 1, wave: ease((u - 0.3) / 0.6) });
  s += nb("٢–٥ مليون ذبذبة / ثانية", 320, 900, (u - 1.4) / 0.4, 22);
  return s;
});
// 5: ودنك بتسمع لحد ٢٠ ألف بس
shot(5, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  s += R(40, 600, 560, 60, "#f8f2e4", 3, 30) + R(40, 600, 200, 60, OLIVE, 3, 30) + R(380, 600, 220, 60, ORANGE, 3, 30) + '<rect x="380" y="600" width="220" height="60" rx="30" fill="url(#hatch)"/>';
  s += T("صوتنا", 140, 642, 28, "#fff", 900) + T("السونار", 490, 642, 28, "#fff", 900);
  s += T("٢٠ ألف", 240, 710, 24, INK, 900) + line(240, 590, 240, 672, INK, 3) + T("٢–٥ مليون", 490, 710, 24, INK, 900);
  s += earS(140, 470, 1.6) + check(220, 400, (u - 0.6) / 0.4);
  s += op(ease((u - 1.8) / 0.4), earS(490, 470, 1.6) + fronts(380, 480, t, { n: 4, sp: 1.2, R: 70, a0: -30, a1: 30, col: ORANGE, w: 4 })) + crossMark(490, 470, 1.4, (u - 2.6) / 0.4);
  return s;
});
// 6: الهوا بيرجّع الصوت
shot(6, camMove([320, 520, 1.0], [320, 420, 1.3]), function (u, d, t) {
  var s = sec(t, { lift: 18, air: 1 });
  s += label(300, 316, 200, 420, "هوا", BLUE, ease((u - 1.8) / 0.6), 26);
  var inner = R(-160, -160, 320, 120, PSHELL, 2) + R(-160, -60, 320, 26, "#8fa9b8", 2) + R(-160, 40, 320, 200, "#e8b496", 2.4) + '<rect x="-160" y="40" width="320" height="200" fill="url(#hatch)"/>';
  for (var b = 0; b < 9; b++) inner += circle(-130 + b * 32, -4 + (b % 2) * 14, 9 + (b % 3) * 2, "#ffffff", false, 1.6);
  inner += waveRay(-80, -30, 0, 38, t, BLUE, 6, 18, 1, 4) + waveRay(0, 38, 80, -30, t, ORANGE, 6, 18, ease((u - 2.4) / 0.5), 4);
  s += inset(430, 200, 105, G(0, 0, 0.75, inner), (u - 1.2) / 0.4) + crossMark(430, 240, 0.7, (u - 3.4) / 0.4);
  return s;
});
// 7: الجيل بيطرد الهوا والصوت يدخل
shot(7, camMove([320, 420, 1.5], [320, 560, 1.0]), function (u, d, t) {
  var g = ease(u / 1.2), s = sec(t, { lift: 18 * (1 - g), air: 1 - g, gel: 1 });
  s += label(370, 320, 520, 230, "جيل", BLUE, ease((u - 0.3) / 0.6), 26);
  s += clipD(SKIN_D, fronts(SKX, SKY, t, { n: 5, sp: 0.8, R: 640, a0: 62, a1: 118, col: BLUE, w: 4, k: ease((u - 1.4) / 0.6) }));
  return s;
});
// 8: الصوت بيمشي بسرعة ١٥٤٠ متر في الثانية
shot(8, camMove([320, 560, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), p = (u * 0.55) % 1;
  s += clipD(SKIN_D, front1(SKX, SKY, 10 + p * 640, 62, 118, BLUE, 7, 1 - p * 0.5) + front1(SKX, SKY, p * 640 - 30, 64, 116, BLUE, 3, 0.5));
  s += nb("١٥٤٠ متر / ثانية", 320, 220, (u - 1.6) / 0.4, 24);
  return s;
});
// 9: الصوت يخبط في البيبي ويرجع صدى، زي الجبل
shot(9, camMove([320, 600, 1.03], [360, 560, 1.08]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), p = clamp(u / 1.3), r = p * 330;
  s += clipD(SKIN_D, front1(SKX, SKY, 10 + r, 62, 118, BLUE, 6, 1 - p * 0.3));
  if (u > 1.3) s += clipD(SKIN_D, fronts(HEAD[0], HEAD[1] - HEAD[2], t, { n: 4, sp: 0.9, R: 300, a0: 215, a1: 290, col: ORANGE, w: 5 }));
  s += label(470, 652, 480, 540, "صدى", ORANGE, ease((u - 1.6) / 0.6), 26);
  s += inset(170, 230, 110, G(0, 0, 0.7, mountain(t)), (u - 2.6) / 0.4);
  return s;
});
// 10: المسبار ساكت ومستني
shot(10, camMove([320, 500, 1.2], [320, 440, 1.4]), function (u, d, t) {
  var s = sec(t, { gel: 1 });
  s += clipD(SKIN_D, fronts(HEAD[0], HEAD[1] - HEAD[2], t, { n: 4, sp: 0.6, R: 300, a0: 215, a1: 290, col: ORANGE, w: 5 }));
  s += earS(410, 220, 0.9) + op(0.5 + 0.5 * Math.sin(t * 5), fronts(400, 220, t, { n: 2, sp: 1, R: 30, a0: 150, a1: 210, col: ORANGE, w: 3 }));
  var bx = 120, bw = 400, by = 540, sc = (u * 0.5) % 1;
  s += card(90, 490, 460, 150);
  s += R(bx, by, bw, 44, "#f8f2e4", 2.6, 22) + R(bx, by, 16, 44, ORANGE, 2.4, 8) + R(bx + 16, by, bw - 16, 44, BLUE, 2.4, 22) + '<rect x="' + (bx + 16) + '" y="' + by + '" width="' + (bw - 16) + '" height="44" rx="22" fill="url(#hatch)"/>';
  s += line(bx + sc * bw, by - 10, bx + sc * bw, by + 54, INK, 4);
  s += T("بيبعت", bx + 10, by - 18, 20, ORANGE, 900) + T("بيسمع… تقريبًا كل الوقت", bx + bw / 2 + 20, by + 82, 22, BLUE, 900);
  return s;
});
// 11: الوقت ← العمق
shot(11, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = sec(t, { gel: 1 }), top = HEAD[1] - HEAD[2];
  s += clipD(SKIN_D, fronts(HEAD[0], top, t, { n: 3, sp: 0.6, R: 300, a0: 215, a1: 290, col: ORANGE, w: 4 }));
  var k = ease((u - 0.6) / 0.8);
  s += op(k, R(84, SKY, 26, top - SKY, "#f8f2e4", 2.4, 4)); for (var i = 0; i <= 8; i++) s += op(k, line(84, SKY + i * (top - SKY) / 8, 98, SKY + i * (top - SKY) / 8, INK, 2));
  s += op(k, line(110, top, HEAD[0], top, ORANGE, 3, ' stroke-dasharray="8 7"'));
  s += stopwatch(530, 220, 52, t, (u - 0.2) / 0.4);
  s += nb("عمق", 150, top + 50, (u - 2.2) / 0.4, 22);
  return s;
});
// 12: قوة الصدى ← اللون
shot(12, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + '<defs><linearGradient id="gBW" x1="0" x2="1"><stop offset="0" stop-color="#050505"/><stop offset=".5" stop-color="#808080"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>';
  s += R(60, 560, 520, 80, "url(#gBW)", 3, 14);
  var W = [[110, 2, "ضعيف"], [320, 7, "متوسط"], [530, 14, "قوي"]];
  W.forEach(function (w, i) { var k = ease((u - 0.2 - i * 0.3) / 0.4); s += op(k, waveRay(w[0], 300, w[0], 540, t, ORANGE, 6, 20, k, w[1]) + T(w[2], w[0], 280, 28, INK, 900)); });
  s += T("أسود", 110, 690, 26, INK, 900) + T("رمادي", 320, 690, 26, INK, 900) + T("أبيض", 530, 690, 26, INK, 900);
  return s;
});
// 13–15: الشاشة الكبيرة: المية سودا، اللحم رمادي، العضم أبيض
shot(13, camMove([320, 500, 1.0], [300, 520, 1.15]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(-150, 220);
  s += ring(a[0], a[1], 40, t, ease((u - 0.6) / 0.7)) + label(a[0], a[1] - 40, 170, 190, "مية = سودا", INK, ease((u - 1.2) / 0.6), 26);
  return s;
});
shot(14, camMove([300, 520, 1.15], [290, 520, 1.25]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(-50, 208);
  s += ring(a[0], a[1], 70, t, ease((u - 0.4) / 0.7)) + label(a[0], a[1] - 40, 330, 190, "لحم = رمادي", INK, ease((u - 1.0) / 0.6), 26);
  return s;
});
shot(15, camMove([290, 520, 1.25], [340, 500, 1.3]), function (u, d, t) {
  var s = bigScreen(t, { wave: 0.5 }), a = scr(76, 186);
  s += op(0.5 + 0.5 * Math.sin(t * 5), '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="80" fill="url(#glowW)"/>');
  s += ring(a[0], a[1], 66, t, ease((u - 0.4) / 0.7)) + label(a[0], a[1] - 66, 300, 190, "عضم = أبيض", INK, ease((u - 1.0) / 0.6), 26);
  return s;
});
// 16: الصورة بتترسم وبتتعاد ٣٠ مرة في الثانية
shot(16, camMove([340, 500, 1.3], [320, 560, 1.0]), function (u, d, t) {
  var s = bigScreen(t, { build: (u * 2.2) % 1 });
  s += nb("+٣٠ صورة / ثانية", 320, 900, (u - 2.4) / 0.4, 24);
  return s;
});
// 17: البيبي بيتحرك لايف والأم بتبتسم
shot(17, camMove([320, 560, 1.0], [380, 500, 1.15]), function (u, d, t) {
  var s = examRoom(t, { wave: 1.6, smile: 1, scan: 0.3 });
  s += G(470, 260, 1, R(-44, -18, 88, 36, "#f8f2e4", 2.4, 18) + op(0.4 + 0.6 * Math.abs(Math.sin(t * 4)), circle(-26, 0, 8, "#d63b2f", false, 1.4)) + T("لايف", 10, 9, 22, INK, 900));
  return s;
});
// 18: الصدى من القلب بيرجع بنغمة مختلفة
shot(18, camMove([320, 560, 1.0], [350, 600, 1.3]), function (u, d, t) {
  var s = sec(t, { gel: 1, heart: 1 });
  s += waveRay(SKX, SKY + 10, HEARTP[0], HEARTP[1] - 14, t, BLUE, 7, 26, ease(u / 1.0), 4);
  s += waveRay(HEARTP[0] + 8, HEARTP[1] - 14, SKX + 110, SKY + 40, t, ORANGE, 7, 12, ease((u - 1.2) / 1.0), 4);
  s += label(HEARTP[0] + 10, HEARTP[1], 470, 860, "قلب", OLIVE, ease((u - 0.8) / 0.6), 22);
  s += tag("نغمة مختلفة", 470, 470, (u - 2.4) / 0.4, ORANGE, 22);
  return s;
});
// 19: الجهاز بيسمّعك نبض البيبي
shot(19, camMove([320, 560, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bigScreen(t, { beat: 1, wave: 0.3 });
  var tr = "M80 860", x0 = (t * 120) % 80;
  s += R(60, 820, 520, 90, "#111316", 3, 10);
  for (var i = 0; i < 60; i++) { var x = 70 + i * 8.6, ph = ((x + x0 * 1) % 80) / 80, y = 880 - (ph < 0.12 ? Math.sin(ph / 0.12 * Math.PI) * 50 : 0); tr += (i ? " L" : "M") + f(x) + " " + f(y); }
  s += '<path d="' + tr + '" stroke="#7ee08a" stroke-width="3" fill="none"/>';
  var hb = 1 + 0.15 * Math.max(0, Math.sin(t * 15));
  s += heart(560, 200, 1.3 * hb, "#d24b45") + nb("١١٠ – ١٦٠ نبضة / دقيقة", 280, 200, (u - 2.0) / 0.4, 22);
  return s;
});
// 20: صوت بس… من غير إشعاع
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  s += card(30, 300, 270, 420) + probeS(165, 640, 0.75, 0) + clipD("M30 640 H300 V720 H30 Z", fronts(165, 640, t, { n: 4, sp: 0.9, R: 150, col: BLUE, w: 4 })) + T("صوت", 165, 360, 34, BLUE, 900) + check(165, 790, (u - 0.8) / 0.4);
  s += card(340, 300, 270, 420) + xrayMachine(475, 690, 0.95, t) + T("أشعة إكس", 475, 360, 30, INK, 900) + trefoil(475, 520, 34, (u - 1.6) / 0.4) + crossMark(475, 790, 1.2, (u - 2.4) / 0.4);
  return s;
});
// 21: سنة ١٩٥٦، إيان دونالد في اسكتلندا
shot(21, camMove([320, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#ece0c4"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += '<rect x="-600" y="' + FYR + '" width="1840" height="900" fill="#cdbb98"/>' + line(-600, FYR, 1240, FYR, INK, 3);
  s += R(60, 230, 180, 220, "#cfe0e6", 3, 4) + line(150, 230, 150, 450, INK, 3) + line(60, 340, 240, 340, INK, 3);
  s += oldMachine(440, FYR - 120, 1.15, t) + R(330, FYR - 120, 220, 120, "#7a6a52", 2.6, 4);
  s += person(240, 706, 2.6, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -20, ua2: 84, fa2: 92, hd: 0 }, { who: "fikri", coat: 1 });
  s += sepia(1);
  s += tag("١٩٥٦", 470, 300, (u - 1.0) / 0.4, ORANGE, 40) + tag("اسكتلندا", 470, 400, (u - 1.8) / 0.4, INK, 26);
  return s;
});
// 22: الجهاز كان بيكشف الشروخ في حديد المراجل والمراكب
shot(22, camMove([320, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#ece0c4"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += R(-600, 470, 1840, 120, "#9cbccb", 0) + wind(t, -100, 480, 840, 90, 5, "#6f93a6") + line(-600, 470, 1240, 470, INK, 2.4);
  s += shape("M40 330 L630 330 L590 480 L110 480 Z", "#6b7a86", true, 3) + R(140, 250, 220, 80, "#e6d8bd", 2.6, 4) + R(400, 210, 50, 120, "#c8403a", 2.6) + R(400, 230, 50, 16, INK, 0);
  for (var w = 0; w < 6; w++) s += circle(170 + w * 32, 290, 9, "#cfe3ee", false, 1.8);
  s += op(0.45 + 0.3 * Math.sin(t * 2), circle(430 + Math.sin(t) * 6, 170, 26, "#cdc9bb", false, 0) + circle(456, 132, 20, "#cdc9bb", false, 0));
  s += circle(300, 420, 30, "none", false, 3) + '<path d="M270 432 L60 620 M330 432 L580 620" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 7"/>';
  s += T("مركب", 110, 230, 30, INK, 900) + T("حديد", 100, 860, 28, INK, 900);
  s += R(40, 620, 560, 200, "#9aa0a6", 3) + '<rect x="40" y="620" width="560" height="200" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) s += circle(70 + i * 62, 640, 7, "#7d8590", false, 1.6);
  s += '<path d="M380 700 L400 730 L388 750 L412 790" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linejoin="round"/>';
  s += probeS(330, 618, 0.5, 0) + clipD("M40 620 H600 V820 H40 Z", fronts(330, 620, t, { n: 4, sp: 0.8, R: 160, col: BLUE, w: 4 }) + fronts(392, 712, t + 0.3, { n: 3, sp: 0.8, R: 90, a0: 200, a1: 280, col: ORANGE, w: 4, k: ease((u - 1.4) / 0.5) }));
  s += label(398, 740, 520, 900, "شرخ", ORANGE, ease((u - 2.2) / 0.6), 26);
  s += sepia(0.6);
  return s;
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
