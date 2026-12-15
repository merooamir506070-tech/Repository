// نفخة البطن بعد الأكل: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة manF(): راجل عادي من قدام، وعلى بطنه شباك أشعة بيبيّن المريء والمعدة والأمعاء والقولون والحجاب الحاجز.
// زيزو على السفرة من الجنب بـperson() (o.belly الكرش)، ورائد الفضاء astronaut().

// ══════════════ أدوات منقولة ══════════════
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
var RED = "#d0453c";
function soda(x, y, s, t, open_) { var g = shape("M-34 -40 C-34 -70 -16 -80 -14 -110 L-14 -140 L14 -140 L14 -110 C16 -80 34 -70 34 -40 L34 110 Q34 124 20 124 L-20 124 Q-34 124 -34 110 Z", "#9b3b2f", false, 3) + R(-34, -10, 68, 60, "#f2e6c8", 2.2, 0) + T("كولا", 0, 28, 20, RED, 900) + R(-18, -156, 36, 20, open_ ? "none" : "#c8323a", 2.4, 4); for (var i = 0; i < 6; i++) { var p = (t * 0.6 + i / 6) % 1; g += op(0.8 * (1 - p), circle(-20 + hash(i) * 40, 100 - p * 150, 3 + hash(i + 3) * 3, "#f6d9b0", false, 1)); } return G(x, y, s, g); }

// ══════════════ ألوان الفيديو ده ══════════════
var TEE = "#b5523b", TEED = "#93412f", TROU = "#5d6670", TROUD = "#4a525b", SHOE = "#6a4a32", HAIRF = "#2f2a26";
var INSIDE = "#f7e2d4", ESO = "#e3a196", STOM = "#e9998a", STOMD = "#c97a6c", FOOD = "#e8c98a", AIR = "#d9eef8", LIVER = "#a4523f", SMALLI = "#f0bca4", COLON = "#d9967a", COLOND = "#b97a60", LUNG = "#f3c6c0", HEARTC = "#c9473f", DIAC = "#c8605a", NERVE = "#f2c14e", GASB = "#bfe0f0", BACT = ["#6fae7b", "#d9a43a", "#8a7bc4", "#d07a9a"];

// ══════════════ الراجل من قدام ══════════════
// o: belly (0..1 البطن بتوسع)، xray (0..1 شباك الأشعة على البطن)، full (المعدة: 0 فاضية، 1 مليانة، 1.3 بلونة)، food، air (جيب هوا فوق)، bub (فقاعات في المعدة)،
//    gas (فقاعات في القولون)، bact (بكتيريا في القولون)، dia (0..1 الحجاب الحاجز نازل)، nerve (إشارة العصب)، eso (حاجة نازلة في المريء: {p, kind})، swallowAir، t
var MX = 320;
function torsoD(bw) {
  var R_ = [[452, 276], [440, 330], [436, 400], [430 + bw * 0.3, 460], [426 + bw, 530], [432 + bw * 0.7, 595], [430, 650]];
  var L_ = R_.map(function (q) { return [2 * MX - q[0], q[1]]; }).reverse();
  return smooth([[MX, 262]].concat(R_).concat([[MX, 655]]).concat(L_).concat([[MX, 262]])) + " Z";
}
function headF(t, o) {
  var g = "", bl = Math.abs(Math.sin(t * 0.8)) > 0.985 ? 0.15 : 1;
  g += E(MX - 54, 176, 12, 18, SKINB, 2) + E(MX + 54, 176, 12, 18, SKINB, 2);   // الودان
  g += '<path d="M' + (MX - 50) + ' 150 C' + (MX - 52) + ' 92 ' + (MX + 52) + ' 92 ' + (MX + 50) + ' 150 C' + (MX + 52) + ' 200 ' + (MX + 34) + ' 236 ' + MX + ' 238 C' + (MX - 34) + ' 236 ' + (MX - 52) + ' 200 ' + (MX - 50) + ' 150 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M' + (MX - 52) + ' 150 C' + (MX - 62) + ' 90 ' + (MX - 20) + ' 78 ' + MX + ' 80 C' + (MX + 30) + ' 78 ' + (MX + 64) + ' 92 ' + (MX + 52) + ' 150 C' + (MX + 46) + ' 128 ' + (MX + 30) + ' 118 ' + (MX + 10) + ' 122 C' + (MX - 14) + ' 112 ' + (MX - 40) + ' 124 ' + (MX - 52) + ' 150 Z" fill="' + HAIRF + '" stroke="' + INK + '" stroke-width="2"/>';
  g += line(MX - 34, 150, MX - 14, 148, INK, 3.4) + line(MX + 14, 148, MX + 34, 150, INK, 3.4);   // الحواجب
  g += E(MX - 23, 166, 7, 6 * bl, "#fff", 1.6) + E(MX + 23, 166, 7, 6 * bl, "#fff", 1.6) + circle(MX - 22, 166, 3.4 * bl, "#3a2a20", false, 0) + circle(MX + 24, 166, 3.4 * bl, "#3a2a20", false, 0);
  g += '<path d="M' + MX + ' 172 L' + (MX - 7) + ' 194 Q' + MX + ' 199 ' + (MX + 7) + ' 194" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  if (o.open) g += E(MX, 213, 11, 6 + 4 * o.open, "#7a3a33", 2);
  else if (o.sad) g += '<path d="M' + (MX - 14) + ' 216 Q' + MX + ' 206 ' + (MX + 14) + ' 216" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else g += '<path d="M' + (MX - 14) + ' 210 Q' + MX + ' 218 ' + (MX + 14) + ' 210" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  return g;
}
// المعدة: J من قدام، مكانها على يمين الشاشة (شمال الجسم). sz بيكبّرها
function stomPath() { return "M-22 -44 C-14 -70 30 -72 50 -46 C66 -24 62 14 44 40 C26 64 -20 70 -54 56 L-80 50 L-82 34 L-56 34 C-30 38 -8 30 -6 8 C-4 -12 -16 -26 -22 -44 Z"; }
function stomF(t, o) {
  var sz = o.full == null ? 0.5 : o.full, s = 0.62 + 0.5 * sz, g = "", d = stomPath(), id = "sf" + (++CLIPN);
  var inner = "", fd = o.food == null ? sz * 0.7 : o.food, lvl = lerp(66, -30, Math.max(0, Math.min(fd, 1.45))), wob = Math.sin(t * 2.4) * 3;
  inner += '<path d="M-100 ' + f(lvl + wob) + ' Q-20 ' + f(lvl - wob) + ' 80 ' + f(lvl + wob) + ' L80 90 L-100 90 Z" fill="' + FOOD + '"/>';
  for (var i = 0; i < 7; i++) inner += circle(-40 + hash(i * 3) * 90, lvl + 14 + hash(i * 5) * 40, 4 + hash(i) * 4, "#d4ae62", false, 0);
  if (o.air) inner += op(o.air, '<path d="M-100 -90 L80 -90 L80 ' + f(lerp(-40, lvl - 4, clamp(o.air))) + ' Q-10 ' + f(lerp(-30, lvl + 4, clamp(o.air))) + ' -100 ' + f(lerp(-40, lvl - 4, clamp(o.air))) + ' Z" fill="' + AIR + '"/>');
  var nb_ = Math.round((o.bub || 0) * 22);
  for (var j = 0; j < nb_; j++) { var by = wrap(lvl + 50 - t * (18 + hash(j) * 20) - hash(j + 9) * 80, -60, lvl + 50); inner += circle(-50 + hash(j * 7) * 100, o.mix ? lerp(-50, 50, hash(j * 11)) + Math.sin(t * 2 + j) * 6 : by, 3 + hash(j + 2) * 5, "#fff", false, 1.2); }
  g += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>';
  g += '<path d="' + d + '" fill="' + STOM + '" stroke="' + INK + '" stroke-width="' + f(2.6 / s) + '"/>';
  g += '<g clip-path="url(#' + id + ')" opacity=".9">' + inner + '</g>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".5"/>';
  g += '<path d="M-10 -40 C20 -50 40 -30 44 -6 M-30 46 C0 50 30 40 40 20" stroke="' + STOMD + '" stroke-width="' + f(2 / s) + '" fill="none" opacity=".7"/>';   // ثنايا
  return G(o.sx || 372, o.sy || 486, s, g);
}
function colonPts() { return [[318, 700], [324, 676], [360, 668], [398, 652], [406, 610], [404, 566], [384, 552], [320, 556], [256, 552], [236, 566], [234, 610], [240, 650]]; }
function smallI(t) {
  var P = [], g = "";
  for (var r = 0; r < 5; r++) for (var k = 0; k <= 10; k++) { var x = r % 2 ? 368 - k * 10 : 268 + k * 10; P.push([x + Math.sin(k * 1.7 + r) * 4, 582 + r * 18 + Math.sin(k * 2.2) * 5]); }
  return '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + SMALLI + '" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
}
function siPts() { var P = []; for (var r = 0; r < 5; r++) for (var k = 0; k <= 10; k++) { var x = r % 2 ? 368 - k * 10 : 268 + k * 10; P.push([x + Math.sin(k * 1.7 + r) * 4, 582 + r * 18 + Math.sin(k * 2.2) * 5]); } return P; }
var ESOP = [[MX, 238], [MX - 2, 300], [MX - 4, 380], [MX + 6, 420], [346, 444]];
function nervePts() { return [[MX - 10, 120], [MX - 16, 180], [MX - 14, 250], [MX - 16, 330], [MX - 10, 400], [MX + 16, 434], [352, 452]]; }
function manF(t, o) {
  o = o || {}; var g = "", bw = (o.belly || 0) * 40, xr = clamp(o.xray || 0), dia = clamp(o.dia || 0);
  // الرجلين
  var LG = "M216 630 L424 630 L422 700 L412 962 L334 962 L322 712 L318 712 L306 962 L228 962 L218 700 Z";
  g += '<path d="' + LG + '" fill="' + TROU + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + LG + '" fill="url(#hatch)" opacity=".5"/>' + line(MX, 650, MX, 712, INK, 2) + line(268, 760, 270, 940, TROUD, 2) + line(372, 760, 370, 940, TROUD, 2);
  g += E(262, 976, 52, 20, SHOE, 2.4) + E(378, 976, 52, 20, SHOE, 2.4);
  // الدراعين (ورا الجسم شوية)
  var arm = function (sg) { var sx = MX + sg * 128, P = [[sx, 290], [sx + sg * 30 + sg * bw * 0.5, 440], [sx + sg * 24 + sg * bw * 0.6, 590]]; return tube(P, 40, SKINB) + G(P[2][0], P[2][1] + 14, 1, E(0, 0, 20, 26, SKINB, 2.2)) + tube([[sx, 290], lp(P[0], P[1], 0.45)], 50, TEE); };
  g += arm(-1) + arm(1);
  // الرقبة
  g += R(MX - 22, 222, 44, 52, SKINB, 2.4, 6);
  // الجسم
  var TD = torsoD(bw);
  g += '<path d="' + TD + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.8"/>' + '<path d="' + TD + '" fill="url(#hatch)" opacity=".45"/>';
  g += '<path d="M' + (MX - 34) + ' 266 Q' + MX + ' 300 ' + (MX + 34) + ' 266" stroke="' + INK + '" stroke-width="2.6" fill="' + SKINB + '"/>';
  // الحزام
  g += R(214 - bw * 0.2, 622, 212 + bw * 0.4, 22, "#3a2a20", 2.2, 4) + R(MX - 16, 619, 32, 28, "#c9b27a", 2.2, 4);
  if (o.strain) for (var i = 0; i < 3; i++) g += op(o.strain * (0.5 + 0.5 * Math.sin(t * 9 + i)), line(MX - 50 + i * 50, 604, MX - 56 + i * 50, 590, ORANGE, 4));
  // شباك الأشعة على الجسم
  if (xr > 0) {
    var x = "";
    x += '<path d="' + TD + '" fill="' + INSIDE + '"/>';
    // الرئة والقلب والضلوع
    x += shape("M" + (MX - 18) + " 300 C" + (MX - 70) + " 292 " + (MX - 108) + " 340 " + (MX - 104) + " " + f(430 + dia * 20) + " Q" + (MX - 60) + " " + f(410 + dia * 28) + " " + (MX - 18) + " " + f(424 + dia * 26) + " Z", LUNG, false, 2);
    x += shape("M" + (MX + 18) + " 300 C" + (MX + 70) + " 292 " + (MX + 108) + " 340 " + (MX + 104) + " " + f(430 + dia * 20) + " Q" + (MX + 60) + " " + f(410 + dia * 28) + " " + (MX + 18) + " " + f(424 + dia * 26) + " Z", LUNG, false, 2);
    x += G(MX + 18, 392 + dia * 14, 1 + 0.04 * Math.sin(t * 7), shape("M0 22 C-30 4 -28 -20 -12 -20 C-4 -20 0 -12 0 -8 C0 -12 6 -22 16 -20 C32 -16 30 6 0 22 Z", HEARTC, false, 2));
    for (var r = 0; r < 6; r++) { var ry = 318 + r * 26; x += '<path d="M' + (MX - 8) + ' ' + ry + ' C' + (MX - 60) + ' ' + (ry - 4) + ' ' + (MX - 104) + ' ' + (ry + 6) + ' ' + (MX - 112) + ' ' + (ry + 30) + ' M' + (MX + 8) + ' ' + ry + ' C' + (MX + 60) + ' ' + (ry - 4) + ' ' + (MX + 104) + ' ' + (ry + 6) + ' ' + (MX + 112) + ' ' + (ry + 30) + '" stroke="' + BONE + '" stroke-width="6" fill="none" opacity=".85"/>'; }
    x += R(MX - 8, 300, 16, 120, BONE, 1.4, 6);   // عضمة القص
    // الكبد
    x += shape("M216 " + f(446 + dia * 26) + " C250 " + f(424 + dia * 28) + " 310 " + f(430 + dia * 28) + " 344 " + f(446 + dia * 26) + " C330 470 300 500 240 510 C222 500 214 476 216 " + f(446 + dia * 26) + " Z", LIVER, true, 2.2);
    // القولون والأمعاء
    x += smallI(t);
    x += tube(colonPts(), 24, COLON);
    var CP = colonPts(); for (var h = 1; h < CP.length - 1; h++) x += circle(CP[h][0], CP[h][1], 3, COLOND, false, 0);
    if (o.bact) { var nbct = Math.round(o.bact * 26); for (var b = 0; b < nbct; b++) { var q = along(CP, wrap(hash(b * 3) + t * 0.02, 0, 1)); x += circle(q[0] + Math.sin(t * 3 + b) * 4, q[1] + Math.cos(t * 2.6 + b) * 4, 3.2, BACT[b % 4], false, 0.8); } }
    if (o.gas) x += flow(CP.slice().reverse(), t, Math.round(o.gas * 14), GASB, 0.08, 7, 1, INK);
    if (o.gasSI) x += flow(siPts(), t, Math.round(o.gasSI * 12), GASB, 0.05, 5, 1, INK);
    // المريء والمعدة
    x += tube(ESOP, 14, ESO);
    x += stomF(t, o);
    // الحجاب الحاجز
    var dy = dia * 30, dd = "M206 " + f(452 + dy * 0.6) + " Q262 " + f(392 + dy * 1.4) + " " + MX + " " + f(416 + dy) + " Q378 " + f(392 + dy * 1.4) + " 434 " + f(452 + dy * 0.6);
    x += '<path d="' + dd + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="' + DIAC + '" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + f(o.diaHi ? 0.6 + 0.4 * Math.sin(t * 6) : 0.85) + '"/>';
    if (o.nerve) {
      var NP = nervePts(); x += '<path d="' + smooth(NP) + '" stroke="' + NERVE + '" stroke-width="4" fill="none" stroke-dasharray="2 0" opacity=".9"/>';
      x += flow(NP, t, 4, "#fff2a8", 0.7, 6, 1, ORANGE);
    }
    if (o.eso) { var e = o.eso, q2 = along(ESOP, clamp(e.p)); if (e.p > 0 && e.p < 1) x += e.kind === "air" ? circle(q2[0], q2[1], 8, "#fff", false, 1.6) : circle(q2[0], q2[1], 9, FOOD, false, 1.8) + (e.withAir ? circle(q2[0] + 10, q2[1] - 8, 5, "#fff", false, 1.4) : ""); }
    if (o.swallowAir) x += flow(ESOP, t, Math.round(o.swallowAir * 8), "#fff", 0.5, 5, 1, INK);
    g += op(xr, clipD(TD, x) + '<path d="' + TD + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>');
  }
  // الراس فوق كل حاجة
  g += headF(t, o);
  if (o.nerve && xr > 0) g += op(xr, circle(MX - 10, 128, 26, "#f2c7c0", false, 2) + '<path d="M' + (MX - 26) + ' 126 q8 -10 16 0 q8 10 16 0" stroke="' + DIAC + '" stroke-width="2" fill="none"/>');
  if (o.swallowAir) for (var a_ = 0; a_ < 5; a_++) { var p_ = wrap(t * 0.6 + a_ / 5, 0, 1); g += op(Math.sin(p_ * Math.PI), circle(MX + 90 - p_ * 90, 200 + Math.sin(a_ * 2) * 30 * (1 - p_), 6 + 4 * (1 - p_), "#fff", false, 1.6)); }
  return g;
}
// نقط مهمة في الرسمة (للأسماء والكاميرا)
var STO = [372, 486], COL = [404, 600], DIAP = [320, 416], MOUTH = [MX, 212];

// ══════════════ السفرة (زيزو قاعد بياكل من الجنب) ══════════════
var ZX = 200, ZY = 720, ZS = 3.6, TY = 650;
function dining(t) {
  var g = paper() + R(0, 940, 640, 105, "#d9c7a4", 0) + line(0, 940, 640, 940, INK, 2.6);
  g += R(60, 150, 160, 130, "#cfe2ea", 2.6, 4) + line(140, 150, 140, 280, INK, 2) + line(60, 215, 220, 215, INK, 2);   // شباك
  // الكرسي
  g += R(ZX - 70, ZY + 6, 120, 20, WOODC, 2.4, 4) + R(ZX - 70, ZY - 220, 18, 246, WOODC, 2.4, 4) + R(ZX - 64, ZY + 26, 14, 214, WOODC, 2.2) + R(ZX + 30, ZY + 26, 14, 214, WOODC, 2.2);
  return g;
}
var WOODC = "#a8774a";
function table_(t, plate) {
  var g = R(330, TY, 300, 22, WOODC, 2.6, 4) + R(590, TY + 22, 22, 940 - TY - 22, WOODC, 2.2) + R(350, TY + 22, 22, 940 - TY - 22, WOODC, 2.2);
  if (plate !== 0) {
    g += E(470, TY - 8, 70, 12, "#f8f2e4", 2.4) + E(470, TY - 14, 52, 10, "#e8c98a", 1.8);
    for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); g += op(Math.sin(p * Math.PI) * 0.7, '<path d="M' + f(450 + i * 20) + ' ' + f(TY - 30 - p * 60) + ' q10 -12 0 -24" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
    g += R(560, TY - 64, 34, 64, "#d9eef8", 2.4, 4) + R(560, TY - 40, 34, 40, "#9fc9e0", 0, 0) + R(560, TY - 64, 34, 64, "none", 2.4, 4);   // كوباية مية
  }
  return g;
}
// زيزو بياكل: الإيد بتروح بين الطبق والبق
function eater(t, u, o) {
  o = o || {}; var P = lerpPose(POSE.SIT, POSE.SIT, 0), sp = o.speed || 1, c = 0.5 - 0.5 * Math.cos(u * 2.6 * sp);
  var J = joints(P), mouth = [ZX + (J.C[0] + 12) * ZS, ZY + (J.C[1] + 8) * ZS];
  var tx = lerp(440, mouth[0] + 30, c), ty = lerp(TY - 14, mouth[1] + 22, c);
  P = reach(ZX, ZY, ZS, P, false, tx, ty, 1);
  var g = person(ZX, ZY, ZS, P, { belly: o.belly || 0, mouth: c > 0.85 ? 1 : 0, eyes: 1 });
  g += line(tx, ty, tx + 26, ty - 10, GREY, 4) + E(tx + 30, ty - 12, 8, 5, "#c9c9c9", 1.6);   // معلقة
  return g;
}
function beltPop(x, y, k, t) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 4; i++) { var a = -1.2 + i * 0.5; g += line(x + Math.cos(a) * 18, y + Math.sin(a) * 18, x + Math.cos(a) * (30 + 8 * Math.sin(t * 8)), y + Math.sin(a) * (30 + 8 * Math.sin(t * 8)), ORANGE, 4); } return op(k, g); }

// ══════════════ أيقونات ══════════════
function cupS(x, y, s, lvl, txt) { var g = shape("M-40 -60 L40 -60 L32 60 L-32 60 Z", "#eef5f8", false, 2.6) + clipD("M-40 -60 L40 -60 L32 60 L-32 60 Z", R(-50, 60 - 120 * lvl, 100, 120 * lvl, "#f3e4a6", 0)) + shape("M-40 -60 L40 -60 L32 60 L-32 60 Z", "none", false, 2.6); return G(x, y, s, g + (txt ? T(txt, 0, 100, 26, INK, 900) : "")); }
function clockFast(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 46, "#f8f2e4", false, 3) + line(0, 0, Math.cos(t * 9) * 32, Math.sin(t * 9) * 32, RED, 4) + line(0, 0, Math.cos(t * 1.2) * 22, Math.sin(t * 1.2) * 22, INK, 5) + circle(0, 0, 5, INK, false, 0) + line(-66, -10, -52, -10, INK, 3) + line(-70, 6, -54, 6, INK, 3)); }
function strawCup(x, y, k, t) { return pbub(x, y, k, line(4, -96, 20, -150, RED, 8) + shape("M-34 -70 L34 -70 L26 50 L-26 50 Z", "#f6d36a", true, 2.6) + R(-38, -84, 76, 16, "#f8f2e4", 2.4, 4) + circle(-6 + Math.sin(t * 5) * 6, -20, 5, "#fff", false, 1.2) + circle(8, 10 - (t * 30 % 40), 4, "#fff", false, 1.2)); }
function talk(x, y, k, t) { return pbub(x, y, k, bubble("بلا بلا", 0, 0, 1, 24)); }
function bean(x, y, s) { return G(x, y, s, shape("M-24 -10 C-24 -30 8 -30 16 -18 C22 -10 30 -12 30 2 C30 22 -24 24 -24 -10 Z", "#a0643c", true, 2.4) + '<path d="M-4 -8 q8 6 14 0" stroke="#f3e1c4" stroke-width="3" fill="none"/>'); }
function onion(x, y, s) { return G(x, y, s, shape("M0 -40 C6 -30 34 -12 34 12 C34 34 -34 34 -34 12 C-34 -12 -6 -30 0 -40 Z", "#c98aa6", false, 2.4) + '<path d="M0 -36 C-12 -10 -14 14 -6 30 M0 -36 C12 -10 14 14 6 30" stroke="#a56a86" stroke-width="2" fill="none"/>'); }
function cabbage(x, y, s) { return G(x, y, s, circle(0, 0, 34, "#9cc77e", false, 2.4) + '<path d="M-20 -18 C0 -30 22 -14 20 8 M-26 6 C-10 -8 10 -2 14 20 M0 -30 L0 30" stroke="#6f9f52" stroke-width="2.4" fill="none"/>'); }
function bacterium(x, y, s, col, t, i) { var w = Math.sin(t * 4 + i) * 0.1; return G(x, y, s, '<g transform="rotate(' + f(i * 40 + Math.sin(t + i) * 20) + ') scale(' + f(1 + w) + ' ' + f(1 - w) + ')">' + E(0, 0, 26, 13, col, 2.2) + E(-6, -3, 8, 4, "#fff", 0, ' opacity=".4"') + '<path d="M26 0 q10 -6 18 2 q8 8 16 0" stroke="' + INK + '" stroke-width="1.8" fill="none"/></g>'); }
function gasBub(x, y, r, txt, k) { return pbub(x, y, k, circle(0, 0, r, GASB, false, 2.4) + E(-r * 0.35, -r * 0.35, r * 0.22, r * 0.14, "#fff", 0) + T(txt, 0, r * 0.3, r * 0.75, BLUE, 900)); }
function milkGlass(x, y, s) { return G(x, y, s, shape("M-36 -70 L36 -70 L30 70 L-30 70 Z", "#eef5f8", false, 2.6) + R(-34, -40, 66, 108, "#fbfaf2", 0) + shape("M-36 -70 L36 -70 L30 70 L-30 70 Z", "none", false, 2.6) + T("لبن", 0, 20, 22, BLUE, 900)); }
function personIcon(x, y, col) { return G(x, y, 1, circle(0, -38, 15, col, false, 2) + shape("M-22 40 L-22 -2 Q-22 -18 0 -18 Q22 -18 22 -2 L22 40 Z", col, false, 2)); }
function drumstick(x, y, s) { return G(x, y, s, shape("M-40 -24 C-60 -50 -10 -70 10 -40 C20 -26 30 -10 24 2 L40 18 C50 12 58 22 50 30 C56 38 44 46 38 38 L22 22 C10 28 -6 22 -20 8 C-34 -6 -30 -14 -40 -24 Z", "#c88a3e", true, 2.4) + E(-14, -30, 10, 5, "#f2d6a0", 0, ' opacity=".7"')); }
function saltShaker(x, y, s, t) { var g = shape("M-26 -40 L26 -40 L32 60 L-32 60 Z", "#f8f2e4", false, 2.6) + R(-28, -66, 56, 28, "#b9bcc0", 2.4, 8) + T("ملح", 0, 22, 22, INK, 900); for (var i = 0; i < 6; i++) { var p = wrap(t * 0.9 + i / 6, 0, 1); g += circle(-14 + hash(i) * 28, -70 - p * -0, 0, "#fff", false, 0) + op(1 - p, circle(-12 + hash(i + 4) * 24, 70 + p * 60, 3, "#fff", false, 1)); } return G(x, y, s, g); }
function scaleIco(x, y, k, t) { return pbub(x, y, k, R(-50, -30, 100, 60, "#f8f2e4", 2.6, 12) + R(-26, -20, 52, 20, "#cfe2ea", 2, 4) + T(ar(70 - Math.round((t * 3) % 6)), 0, -4, 16, INK, 900) + arrow(60, -10, 60, 30, ORANGE, 5, 1)); }
function painIco(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 46, "#f8f2e4", false, 3) + shape("M-8 -30 L10 -6 L-4 -2 L12 30 L-14 0 L0 -4 Z", RED, false, 2)); }
function doctorX(x, y, k) { return pbub(x, y, k, card(-60, -60, 120, 120, "#fff") + R(-14, -40, 28, 80, RED, 0, 4) + R(-40, -14, 80, 28, RED, 0, 4)); }
function burpCloud(x, y, k, t, food) { k = pop(k); if (k <= 0) return ""; var s = ""; for (var i = 0; i < 5; i++) s += circle(Math.cos(i * 1.3) * 34, Math.sin(i * 1.3) * 20, 26, "#eef5f8", false, 2); s += T("إيييق!", 0, 10, 28, BLUE, 900); if (food) for (var j = 0; j < 6; j++) { var a = j * 1.05 + t * 0.6; s += circle(Math.cos(a) * (60 + j * 6), Math.sin(a) * (40 + j * 4), 6 + hash(j) * 4, FOOD, false, 1.6); } return G(x, y, k, s); }

// ══════════════ رائد الفضاء ══════════════
var SUIT = "#f3f1ea", SUITD = "#d6d3c8";
function astronaut(x, y, s, t, o) {
  o = o || {}; var g = "", sw = Math.sin(t * 1.2);
  g += tube([[-26, 60], [-50, 120 + sw * 6], [-46, 176]], 40, SUITD) + E(-46, 188, 26, 16, "#8a8a8a", 2.2);
  g += tube([[22, 60], [40, 124 - sw * 6], [70, 170]], 42, SUIT) + E(78, 180, 26, 16, "#8a8a8a", 2.2);
  g += R(-92, -86, 50, 120, "#cfcabd", 2.6, 10);   // الشنطة
  g += '<path d="M-50 -80 C-50 -100 50 -100 50 -80 L54 60 C54 80 -54 80 -54 60 Z" fill="' + SUIT + '" stroke="' + INK + '" stroke-width="2.8"/>' + '<path d="M-50 -80 C-50 -100 50 -100 50 -80 L54 60 C54 80 -54 80 -54 60 Z" fill="url(#hatch)" opacity=".35"/>';
  g += R(-24, -40, 48, 34, "#d8dde2", 2, 4) + circle(-10, -24, 4, RED, false, 1) + circle(4, -24, 4, BLUE, false, 1) + R(-36, 30, 72, 10, ORANGE, 1.6, 4);
  g += circle(0, -130, 62, SUIT, false, 3) + circle(8, -128, 46, "#2a3440", false, 2.6);   // الخوذة
  g += clipD("M-38 -128 A46 46 0 1 0 54 -128 A46 46 0 1 0 -38 -128 Z", circle(10, -122, 30, SKINB, false, 2) + circle(2, -130, 4, INK, false, 0) + circle(22, -130, 4, INK, false, 0) + (o.burp ? E(12, -108, 8, 6 + 3 * Math.sin(t * 9), "#7a3a33", 1.6) : '<path d="M4 -112 q8 6 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>') + '<path d="M-20 -150 C-10 -162 30 -162 40 -146 C26 -150 0 -152 -20 -150 Z" fill="' + HAIRF + '"/>' + E(30, -150, 14, 6, "#fff", 0, ' opacity=".35"'));
  // الدراعين
  var hA = o.hand || [90, -40];
  g += tube([[-44, -60], [-90, -10 + sw * 8], [-104, 40]], 34, SUITD) + circle(-104, 46, 16, "#8a8a8a", false, 2);
  g += tube([[44, -60], lp([44, -60], hA, 0.5).map(function (v, i) { return v + (i ? 20 : 10); }), hA], 34, SUIT) + circle(hA[0], hA[1], 16, "#8a8a8a", false, 2);
  if (o.pouch) g += G(hA[0] + 20, hA[1] - 26, 1, R(-18, -30, 36, 50, "#c9d4b0", 2.4, 6) + T("أكل", 0, 4, 14, INK, 900));
  return G(x, y, s, g, o.rot || 0);
}
function station(t) {
  var g = dark("#2c3640") + R(0, 0, 640, 1045, "url(#hatchW)", 0);
  for (var i = 0; i < 4; i++) g += line(0, 180 + i * 240, 640, 180 + i * 240, "#4a5865", 3);
  for (var j = 0; j < 6; j++) g += R(30 + j * 100, 200, 60, 40, "#3c4854", 1.6, 4) + circle(50 + j * 100, 220, 5, j % 2 ? "#7ee08a" : ORANGE, false, 0);
  g += circle(470, 420, 120, "#1a2028", false, 8) + clipD("M350 420 A120 120 0 1 0 590 420 A120 120 0 1 0 350 420 Z", R(340, 290, 260, 260, "#0d1420", 0) + globe(470, 520, 110, t));
  g += circle(470, 420, 120, "none", false, 0) + '<circle cx="470" cy="420" r="120" fill="none" stroke="#9aa6b2" stroke-width="5"/>';
  for (var k = 0; k < 8; k++) g += circle(380 + hash(k) * 180, 330 + hash(k + 3) * 80, 1.6, "#fff", false, 0);
  return g;
}
// معدة صغيرة في كارت للمقارنة
function stomCard(x, y, k, t, mix, title) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * 1.05, card(-130, -150, 260, 300, "#f8f2e4") + T(title, 0, -110, 26, INK, 900) + G(-372 + 22, -486 + 30, 1, stomF(t, { full: 0.9, food: mix ? 1.45 : 0.6, air: mix ? 0 : 0.8, bub: mix ? 0.9 : 0, mix: mix, sx: 372, sy: 486 })) + (mix ? "" : arrow(90, 10, 90, -70, BLUE, 4, 1) + T("هوا", 96, -86, 20, BLUE, 900))); }

// ══════════════ المشاهد ══════════════
// 0: زيزو على السفرة، بطنه بتكبر والحزام بيشد
shot(0, camMove([320, 600, 1.0], [300, 640, 1.12]), function (u, d, t) {
  var bl = ease((u - 0.6) / 2.6), s = dining(t) + eater(t, u, { belly: bl }) + table_(t);
  var J = joints(POSE.SIT), bx = ZX + (J.H[0] + 14) * ZS + bl * 30, by = ZY + (J.H[1] - 8) * ZS;
  s += beltPop(bx, by, ease((u - 2.4) / 0.4), t);
  s += pbub(470, 420, (u - 2.6) / 0.4, tag("الحزام ضاق!", 0, 0, 1, ORANGE, 30));
  return s;
});
// 1: علامة استفهام وفقاعات هوا حوالين البطن
shot(1, camMove([300, 640, 1.12], [300, 620, 1.05]), function (u, d, t) {
  var s = dining(t) + eater(t, 0, { belly: 1 }) + table_(t);
  s += qMark(470, 360, (u - 0.2) / 0.4, t, 0.9);
  var J = joints(POSE.SIT), bx = ZX + (J.H[0] + 20) * ZS + 30, by = ZY + (J.H[1] - 20) * ZS;
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.8; s += op(ease((u - 1.0) / 0.5), circle(bx + Math.cos(a) * 80, by + Math.sin(a) * 60, 10 + 4 * Math.sin(t * 3 + i), "#fff", false, 2)); }
  s += pbub(bx, by - 150, (u - 1.2) / 0.4, tag("هوا؟", 0, 0, 1, BLUE, 26));
  return s;
});
// 2: من جوه: المعدة فاضية وصغيرة، وجنبها كوباية ٧٥ مللي
shot(2, camMove([320, 522, 1.0], [370, 500, 1.5]), function (u, d, t) {
  var s = paper() + manF(t, { xray: ease((u - 0.2) / 0.8), full: 0, food: 0.05 });
  s += label(STO[0] + 10, STO[1] - 6, 470, 640, "المعدة", OLIVE, ease((u - 1.4) / 0.6), 24);
  s += pbub(530, 360, (u - 2.2) / 0.4, G(0, 0, 0.55, cupS(0, 0, 1, 0.6, "٧٥ مل")));
  return s;
});
// 3: لقمة نازلة، وإشارة من المخ على العصب، والمعدة بترتخي
shot(3, camMove([320, 360, 1.05], [340, 440, 1.25]), function (u, d, t) {
  var fl = ease((u - 2.6) / 1.8), s = paper() + manF(t, { xray: 1, full: fl * 0.5, food: 0.1 + fl * 0.3, nerve: u > 1.2, eso: { p: (u - 0.3) / 1.6 } });
  s += label(MX - 15, 330, 200, 520, "العصب الحائر", ORANGE, ease((u - 1.6) / 0.6), 24);
  s += pbub(MX - 10, 70, (u - 1.0) / 0.4, tag("المخ", 0, 0, 1, BLUE, 22));
  s += pbub(470, 400, (u - 3.0) / 0.4, tag("ارتخي!", 0, 0, 1, OLIVE, 24));
  return s;
});
// 4: المعدة بتكبر لحد لتر ونص
shot(4, camMove([360, 500, 1.5], [350, 500, 1.35]), function (u, d, t) {
  var g = ease((u - 0.2) / 1.6), s = paper() + manF(t, { xray: 1, full: lerp(0.5, 1, g), food: lerp(0.4, 0.75, g), belly: g * 0.4 });
  var v = lerp(0.075, 1.5, g);
  s += nb(ar(v.toFixed(v < 1 ? 2 : 1)).replace(".", "٫") + " لتر", 220, 360, (u - 0.1) / 0.3, 26);
  return s;
});
// 5: المعدة تحت الضلوع على الشمال، وبتزق البطن لقدام
shot(5, camMove([340, 480, 1.3], [330, 520, 1.15]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 1, food: 0.75, belly: 0.4 + 0.6 * ease((u - 1.8) / 1.4), strain: ease((u - 2.6) / 0.5) });
  s += label(418, 446, 575, 256, "تحت الضلوع", OLIVE, ease((u - 0.4) / 0.6), 22);
  s += pbub(470, 700, (u - 1.0) / 0.4, tag("الشمال", 0, 0, 1, BLUE, 22));
  s += bigArrow(450, 560, 560, 600, ease((u - 1.8) / 0.5)) + bigArrow(190, 560, 80, 600, ease((u - 1.8) / 0.5));
  return s;
});
// 6: الهوا اللي بتبلعه: فقاعات داخلة البق
shot(6, camMove([320, 300, 1.25], [320, 360, 1.1]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.7, food: 0.5, open: 0.6 + 0.4 * Math.sin(t * 3), swallowAir: ease((u - 0.4) / 0.6), air: ease((u - 1.4) / 1.4) * 0.5 });
  s += label(MX + 60, 206, 500, 140, "هوا", BLUE, ease((u - 0.8) / 0.6), 26);
  return s;
});
// 7: مع كل بلعة: لقمة ومعاها فقاعة، والهوا بيتجمع فوق
shot(7, camMove([340, 400, 1.35], [355, 450, 1.45]), function (u, d, t) {
  var p = wrap(u / 1.3, 0, 1), s = paper() + manF(t, { xray: 1, full: 0.75, food: 0.5, air: 0.4 + 0.3 * ease(u / 3), eso: { p: p, withAir: true } });
  s += pbub(210, 330, (u - 0.3) / 0.4, tag("بلعة", 0, 0, 1, ORANGE, 24)) + pbub(210, 410, (u - 0.8) / 0.4, tag("+ هوا", 0, 0, 1, BLUE, 24));
  s += label(380, 452, 520, 360, "هوا", BLUE, ease((u - 1.6) / 0.6), 24);
  return s;
});
// 8: بسرعة، بتتكلم، شفاطة: والهوا بيزيد
shot(8, camMove([320, 500, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var k = ease((u - 0.3) / 4), s = paper() + manF(t, { xray: 1, full: 0.8 + 0.2 * k, food: 0.5, air: 0.5 + 0.4 * k, swallowAir: 0.4 + 0.6 * k, open: 0.5 });
  s += clockFast(100, 300, (u - 0.2) / 0.4, t) + talk(110, 470, (u - 1.4) / 0.4, t) + strawCup(110, 700, (u - 2.8) / 0.4, t);
  s += pbub(540, 330, (u - 3.6) / 0.4, tag("× ٣", 0, 0, 1, ORANGE, 30));
  return s;
});
// 9: الكانز الفوار بيملا المعدة زي البلونة
shot(9, camMove([340, 500, 1.1], [350, 500, 1.25]), function (u, d, t) {
  var k = ease((u - 0.9) / 2.4), s = paper() + manF(t, { xray: 1, full: 0.8 + 0.5 * k, food: 0.45, air: 0.5 + 0.4 * k, bub: 0.3 + 0.7 * k, belly: 0.3 + 0.6 * k });
  s += pbub(160, 330, (u - 0.1) / 0.4, soda(0, 0, 0.7, t, u > 0.7)) + (u > 0.7 && u < 1.6 ? op(1 - (u - 0.7) / 0.9, gasBub(160, 200 - (u - 0.7) * 60, 18, "", 1)) : "");
  s += pbub(500, 300, (u - 2.4) / 0.4, tag("بلونة!", 0, 0, 1, ORANGE, 26));
  return s;
});
// 10: الكاميرا نازلة للقولون
shot(10, camMove([360, 480, 1.4], [320, 610, 1.6]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.7, food: 0.5, bact: ease((u - 0.8) / 1.0) });
  s += label(236, 600, 190, 430, "القولون", OLIVE, ease((u - 1.2) / 0.6), 22) + label(330, 620, 400, 780, "الأمعاء", OLIVE, ease((u - 1.6) / 0.6), 20);
  return s;
});
// 11: دايرة تكبير: تريليونات بكتيريا
shot(11, camMove([320, 610, 1.6], [320, 600, 1.45]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.7, food: 0.5, bact: 1 }), inn = R(-200, -200, 400, 400, "#f3d9c8", 0);
  for (var i = 0; i < 18; i++) inn += bacterium(Math.cos(i * 2.4) * (30 + (i * 37) % 120) + Math.sin(t + i) * 6, Math.sin(i * 2.4) * (30 + (i * 37) % 120) + Math.cos(t * 0.8 + i) * 6, 0.9, BACT[i % 4], t, i);
  s += inset(390, 470, 130, inn, (u - 0.3) / 0.5) + line(404, 590, 390, 600, INK, 2);
  s += nb("تريليونات", 390, 640, (u - 1.6) / 0.4, 22);
  s += pbub(220, 760, (u - 3.0) / 0.4, tag("≈ عدد خلايا جسمك", 0, 0, 1, BLUE, 20));
  return s;
});
// 12: الفول والبصل والكرنب ماشيين في الأمعاء لحد القولون
shot(12, camMove([320, 600, 1.35], [320, 600, 1.45]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.6, food: 0.4, bact: 1 });
  s += pbub(320, 320, (u - 1.2) / 0.4, card(-200, -60, 400, 120, "#f8f2e4")) + pbub(200, 320, (u - 1.4) / 0.4, bean(0, 0, 1.1)) + pbub(320, 320, (u - 2.0) / 0.4, onion(0, 0, 1.0)) + pbub(440, 320, (u - 2.6) / 0.4, cabbage(0, 0, 1.0));
  var SI = siPts(); for (var i = 0; i < 3; i++) { var p = clamp((u - 2.6 - i * 0.3) / 2.0), q = along(SI, p); if (p > 0 && p < 1) s += G(q[0], q[1], 0.38, i == 0 ? bean(0, 0, 1) : i == 1 ? onion(0, 0, 0.8) : cabbage(0, 0, 0.8)); }
  return s;
});
// 13: البكتيريا بتخمّر وتطلّع غازات
shot(13, camMove([320, 600, 1.4], [320, 580, 1.3]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.6, food: 0.4, bact: 1, gas: ease((u - 0.4) / 1.2), belly: 0.3 * ease((u - 1) / 2) });
  s += gasBub(170, 470, 44, "H₂", (u - 1.4) / 0.4) + gasBub(470, 470, 48, "CO₂", (u - 2.4) / 0.4) + gasBub(320, 790, 50, "CH₄", (u - 3.4) / 0.4);
  return s;
});
// 14: نص لتر لحد لتر ونص في اليوم: طبيعي
shot(14, camMove([320, 522, 1.0], [320, 522, 1.05]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.6, food: 0.4, bact: 0.6, gas: 0.6 });
  var v = lerp(0.5, 1.5, ease((u - 1.0) / 1.6));
  s += nb(ar(v.toFixed(1)).replace(".", "٫") + " لتر / يوم", 320, 80, (u - 0.2) / 0.3, 24);
  s += check(530, 760, (u - 3.4) / 0.4) + pbub(530, 860, (u - 3.6) / 0.4, tag("طبيعي", 0, 0, 1, OLIVE, 24));
  return s;
});
// 15: تلتين البشر مش بيهضموا سكر اللبن
shot(15, camMove([320, 522, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + op(0.35, manF(t, { xray: 1, full: 0.6, food: 0.4, gas: 0.3 + 0.7 * ease((u - 3) / 1.4) }));
  s += pbub(320, 330, (u - 0.2) / 0.5, card(-250, -150, 500, 300, "#f8f2e4"));
  for (var i = 0; i < 3; i++) s += pbub(200 + i * 120, 340, (u - 0.6 - i * 0.3) / 0.3, personIcon(0, 0, i < 2 ? ORANGE : OLIVE));
  s += pbub(320, 450, (u - 1.6) / 0.4, T("٢ من كل ٣", 0, 0, 30, INK, 900));
  s += pbub(320, 700, (u - 2.6) / 0.4, milkGlass(0, 0, 1.1)) + pbub(420, 640, (u - 3.2) / 0.3, gasBub(0, 0, 22, "", 1)) + pbub(220, 620, (u - 3.5) / 0.3, gasBub(0, 0, 16, "", 1));
  return s;
});
// 16: الدسم بيقعد في المعدة، والملح بيشيل مية
shot(16, camMove([350, 480, 1.25], [330, 520, 1.1]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.85, food: 0.65, belly: 0.3 + 0.3 * ease((u - 2.4) / 1.4) });
  s += pbub(120, 360, (u - 0.2) / 0.4, drumstick(0, 0, 1.1)) + pbub(120, 470, (u - 0.8) / 0.4, G(0, 0, 0.55, clockC(0, 0, 60, (t * 0.4) % 1, t)));
  s += pbub(530, 640, (u - 2.2) / 0.4, saltShaker(0, 0, 1, t));
  for (var i = 0; i < 4; i++) s += op(ease((u - 2.8) / 0.4), dropS(470 + (i % 2) * 120 - 60, 760 + Math.floor(i / 2) * 60 + Math.sin(t * 2 + i) * 6, 0.6, "#bfe0f0"));
  return s;
});
// 17: بطن منفوخة والغاز عادي
shot(17, camMove([320, 522, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + manF(t, { xray: 1, full: 0.6, food: 0.4, gas: 0.15, belly: 0.9, sad: 1 });
  s += pbub(520, 520, (u - 1.4) / 0.4, tag("غاز عادي", 0, 0, 1, OLIVE, 22)) + check(520, 620, (u - 1.8) / 0.4);
  s += qMark(110, 400, (u - 0.4) / 0.4, t, 0.7);
  return s;
});
// 18: الحجاب الحاجز بينزل، والبطن بتبرز
shot(18, camMove([320, 470, 1.25], [320, 520, 1.1]), function (u, d, t) {
  var k = ease((u - 1.0) / 1.6), s = paper() + manF(t, { xray: 1, full: 0.6, food: 0.4, gas: 0.15, dia: k, diaHi: 1, belly: 0.3 + 0.7 * ease((u - 2.8) / 1.2) });
  s += label(260, 418 + k * 30, 255, 250, "الحجاب الحاجز", ORANGE, ease((u - 0.4) / 0.6), 22);
  s += arrow(MX, 360 + k * 20, MX, 420 + k * 40, ORANGE, 6, ease((u - 1.0) / 0.5));
  s += bigArrow(450, 560, 560, 600, ease((u - 3.0) / 0.5)) + bigArrow(190, 560, 80, 600, ease((u - 3.0) / 0.5));
  return s;
});
// 19: كُل على مهلك، امضغ، قلل الفوار، اتمشى
shot(19, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = "";
  if (u < d * 0.55) { s += dining(t) + eater(t, u, { belly: 0.6 * (1 - ease(u / 3)), speed: 0.5 }) + table_(t); s += pbub(470, 360, (u - 0.6) / 0.4, tag("على مهلك", 0, 0, 1, OLIVE, 24)) + pbub(470, 450, (u - 1.4) / 0.4, tag("امضغ كويس", 0, 0, 1, OLIVE, 24)) + pbub(470, 540, (u - 2.0) / 0.4, tag("قلل الفوار", 0, 0, 1, ORANGE, 24)); }
  else {
    var w = u - d * 0.55, ph = Math.sin(w * 5), P = lerpPose(POSE.STAND, POSE.WALK, 0.5 + 0.5 * ph);
    s += paper() + R(0, 900, 640, 145, "#cfdcb0", 0) + line(0, 900, 640, 900, INK, 2.6);
    for (var i = 0; i < 4; i++) s += G(wrap(600 - w * 60 + i * 180, -60, 700), 840, 1, circle(0, -40, 46, "#9cc77e", true, 2.4) + R(-8, 0, 16, 60, WOODC, 2));
    s += person(300, 620, 3.3, P, { belly: 0.2 }) + pbub(320, 260, (w - 0.2) / 0.4, tag("اتمشى بعد الأكل", 0, 0, 1, OLIVE, 26));
  }
  return s;
});
// 20: علامات خطر: وجع، نزول وزن، دم ← دكتور
shot(20, camMove([320, 522, 1.0], [320, 522, 1.06]), function (u, d, t) {
  var s = paper() + op(0.3, manF(t, { belly: 0.3, sad: 1 }));
  s += painIco(150, 360, (u - 0.4) / 0.3, t) + scaleIco(320, 360, (u - 1.0) / 0.3, t) + pbub(490, 360, (u - 1.6) / 0.3, dropS(0, 0, 1.4, RED));
  s += T("وجع", 150, 450, 24, INK, 900) + T("وزن", 320, 450, 24, INK, 900) + T("دم", 490, 450, 24, INK, 900);
  s += doctorX(320, 680, (u - 2.2) / 0.4) + pbub(320, 800, (u - 2.6) / 0.3, tag("روح لدكتور", 0, 0, 1, RED, 26));
  return s;
});
// 21: رائد فضاء طافي في المحطة
shot(21, camMove([320, 560, 1.15], [320, 540, 1.0]), function (u, d, t) {
  var s = station(t) + astronaut(240, 640 + Math.sin(t * 1.1) * 14, 1.25, t, { rot: -12 + Math.sin(t * 0.7) * 8, pouch: true });
  s += pbub(320, 140, (u - 2.0) / 0.4, tag("مش عارف يكرّع!", 0, 0, 1, ORANGE, 26));
  return s;
});
// 22: على الأرض الهوا فوق، في الفضاء متلخبط، والتكريعة بتطلع بأكل
shot(22, camMove([320, 522, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = station(t);
  if (u < 2.8) s += G(0, 0, 1, stomCard(175, 560, (u - 0.1) / 0.4, t, false, "على الأرض")) + stomCard(465, 560, (u - 0.8) / 0.4, t, true, "في الفضاء");
  else s += astronaut(250, 640 + Math.sin(t * 1.1) * 14, 1.25, t, { rot: -10, burp: 1 }) + burpCloud(440, 330, (u - 3.0) / 0.4, t, true);
  return s;
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
