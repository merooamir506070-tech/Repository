// التشنج المهبلي (النسخة التانية): مشهد لكل سطر (0 لـ33)، على الورق الكريمي برسم وطريقة شرح جديدة.
// الشرح بالتشبيه: عضلات قاع الحوض = «حارس البوابة» guard() عند بوابة gate()، والسايل = «زيت المفصلة» hinge().
// التشريح من قدام: frontPelvis() (الرحم والأنابيب في النص، والعضلات على شكل قمع تحت). مشاهد كتير متقسمة كارتين: التشبيه فوق والتشريح تحت.
// العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522). الست رقم ٢ mama() في الأوضة.

var SKINP = "#f1d2bd", UTER = "#d98c86", UTERD = "#b86a66", CAV = "#9c4a4c", VAG = "#e7a3a6", VAGD = "#c97b80";
var MUS = "#c9584e", MUSR = "#a8262a", MUSOK = "#8fae6a", FLU = "#8cc4e0", DRY = "#d9b48f", HYM = "#f6cfcb", HOLE = "#7a3a3e";
var COATW = "#fbfaf2";
var STONE = "#d8cbb0", STONED = "#b9a988", DOOR = "#b98a54", DOORD = "#8f6638", UNIF = "#5b7fa6", UNIFD = "#46658a", HELM = "#9aa3ab", RUST = "#a8582e";

// ── كارت فيه رسمة مقصوصة جواه ──
function panel(x, y, w, h, inner, k, title, tcol) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z";
  var g = R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14) + clipD(d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#grid)" opacity=".5"/>' + inner) + R(x, y, w, h, "none", 2.6, 14);
  if (title) g += R(x + 14, y - 18, title.length * 15 + 30, 36, tcol || INK, 2, 18) + T(title, x + 29 + title.length * 7.5, y + 8, 22, "#fff", 800);
  var cx = x + w / 2, cy = y + h / 2; return G(cx, cy, k, G(-cx, -cy, 1, g));
}

// ── الحوض من قدام ──
// o.tight (0 مرتاحة .. 1 تشنج)، o.mcol لون العضلة، o.hl: "mus" | "open" | "barth" | "hym"، o.fluid، o.dry، o.fric، o.pain، o.infl، o.breath، o.barth (ظهور الغدد 0..1)
function frontPelvis(x, y, s, t, o) {
  o = o || {}; var g = "", pulse = 0.55 + 0.45 * Math.sin(t * 4), tight = clamp(o.tight || 0), br = o.breath ? Math.sin(t * 2) * 8 : 0;
  // الجلد (وسط الجسم من قدام)
  var BODY = "M-230 -260 C-250 -120 -270 0 -250 100 C-230 190 -150 250 0 262 C150 250 230 190 250 100 C270 0 250 -120 230 -260 Z";
  g += shape(BODY, SKINP, false, 3) + clipD(BODY, '<rect x="-300" y="-300" width="600" height="600" fill="url(#hatch)" opacity=".15"/>');
  // عضم الحوض: الجناحين، والجزء اللي تحت، وقوس العانة
  var wing = "M-60 -60 C-120 -80 -200 -110 -215 -200 C-200 -150 -150 -120 -120 -100 C-150 -40 -160 40 -130 110 L-90 120 C-110 60 -100 -10 -60 -60 Z";
  g += shape(wing, BONE, true, 2.6) + '<g transform="scale(-1 1)">' + shape(wing, BONE, true, 2.6) + '</g>';
  g += shape("M-130 110 C-110 170 -60 196 -18 200 L-14 182 C-50 176 -84 156 -96 116 Z", BONE, false, 2.4) + '<g transform="scale(-1 1)">' + shape("M-130 110 C-110 170 -60 196 -18 200 L-14 182 C-50 176 -84 156 -96 116 Z", BONE, false, 2.4) + '</g>';
  // الرحم والأنابيب والمبايض
  g += '<path d="M-44 -150 C-90 -170 -120 -150 -140 -110 M44 -150 C90 -170 120 -150 140 -110" stroke="' + UTERD + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + E(-150, -96, 24, 16, "#f0c9a8", 2.2) + E(150, -96, 24, 16, "#f0c9a8", 2.2);
  g += shape("M-56 -170 C-60 -200 60 -200 56 -170 C54 -120 34 -86 16 -60 L-16 -60 C-34 -86 -54 -120 -56 -170 Z", UTER, true, 2.8) + shape("M-34 -164 C-30 -176 30 -176 34 -164 C28 -130 14 -100 4 -80 L-4 -80 C-14 -100 -28 -130 -34 -164 Z", CAV, false, 1.6);
  // المهبل: قناة من عنق الرحم لتحت، وبتضيق عند العضلة مع الشد
  var dry = clamp(o.dry || 0), vc = dry > 0 ? mix(VAG, DRY, dry) : VAG, vw = 30, nw = 30 - 20 * tight;
  g += shape("M-16 -62 L16 -62 L" + f(vw / 2 + 4) + " 60 L" + f(nw / 2 + 2) + " 150 L" + f(nw / 2) + " 196 L" + f(-nw / 2) + " 196 L" + f(-nw / 2 - 2) + " 150 L" + f(-vw / 2 - 4) + " 60 Z", vc, false, 2.6);
  g += line(0, -50, 0, 190, VAGD, 2.4, ' stroke-dasharray="2 7"');
  if (dry > 0.3) for (var c = 0; c < 5; c++) g += op(dry, '<path d="M' + (c % 2 ? 4 : -14) + ' ' + (-20 + c * 40) + ' l5 -4 l5 6 l5 -5" stroke="#8a5a3a" stroke-width="2" fill="none"/>');
  // عضلات قاع الحوض: قمع من الجنبين لحد الفتحة
  var mc = o.mcol || (tight > 0.5 ? MUSR : MUS), th = 26 + 16 * tight, drop = 40 - 26 * tight + br, shk = tight > 0.6 ? Math.sin(t * 40) * 2.5 * tight : 0;
  var L = [[-196, 70], [-120, 120 + drop * 0.5], [-50, 150 + drop * 0.6], [-nw / 2 - 6, 160 + drop * 0.5 + shk]], Rr = L.map(function (q) { return [-q[0], q[1]]; });
  [L, Rr].forEach(function (P) { g += '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="' + f(th + 5) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + mc + '" stroke-width="' + f(th) + '" fill="none" stroke-linecap="round"/>'; for (var m = 0; m < 6; m++) { var a = along(P, (m + 0.5) / 6); g += line(a[0] - 7, a[1] - th * 0.35, a[0] + 7, a[1] + th * 0.35, "#fff", 1.6, ' opacity=".45"'); } });
  if (o.hl === "mus") [L, Rr].forEach(function (P) { g += op(0.4 + 0.6 * pulse, '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="' + f(th + 20) + '" fill="none" stroke-linecap="round" opacity=".33"/>'); });
  if (tight > 0.6) for (var z = 0; z < 2; z++) g += op(tight, '<path d="M' + f(z ? 90 : -130) + ' ' + f(150 + drop) + ' l9 11 l9 -11 l9 11 l9 -11" stroke="' + MUSR + '" stroke-width="3" fill="none"/>');
  // الفتحة والغشاء
  g += E(0, 204, 22 - 10 * tight, 8, HOLE, 2.2);
  g += E(0, 198, 18, 5, HYM, 1.8) + E(0, 198, 8, 2.2, HOLE, 0);
  if (o.hl === "hym") g += circle(0, 198, 26 + 6 * pulse, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"');
  if (o.hl === "open") g += circle(0, 200, 34 + 6 * pulse, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"');
  // غدد بارثولين يمين وشمال الفتحة
  if (o.barth != null) { var bk = pop(o.barth); if (bk > 0) { g += G(-34, 196, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -3, 3, "#fff", false, 0)) + G(34, 196, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -3, 3, "#fff", false, 0)); if (o.hl === "barth") g += E(0, 198, 64 + 6 * pulse, 30 + 4 * pulse, "none", 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"'); } }
  if (o.bfluid > 0) for (var e = 0; e < 4; e++) { var bp = wrap(t * 0.6 + e / 4, 0, 1); g += op(o.bfluid * (1 - bp), dropS(e % 2 ? 30 : -30, 196 - bp * 26, 0.24, FLU)); }
  // سايل على الجدار
  if (o.fluid > 0) { var fk = clamp(o.fluid); for (var d = 0; d < 8; d++) { var p = wrap(t * 0.35 + d / 8, 0, 1), side = d % 2 ? 1 : -1; g += op(fk * Math.min(1, (1 - p) * 4), dropS(side * (14 - 4 * p), -40 + p * 230, 0.28, FLU)); } g += op(fk * 0.5, line(-12, -40, -8, 190, FLU, 5) + line(12, -40, 8, 190, FLU, 5)); }
  if (o.fric > 0) for (var r = 0; r < 5; r++) { var fl = Math.abs(Math.sin(t * 9 + r)); g += op(o.fric * fl, star(r % 2 ? 24 : -24, 40 + r * 30, 9, "#e0424b", t * 90)); }
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var pp = (t * 0.8 + q / 3) % 1; g += op(o.pain * (1 - pp), circle(0, 170, 40 + pp * 170, "none", false, 4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '" stroke-dasharray="14 10"')); }
  if (o.infl > 0) g += op(o.infl, circle(8, 176, 30 + 8 * pulse, "url(#glowO)", false, 0) + circle(8, 176, 15, "#e0424b", false, 0).replace("<circle", '<circle opacity=".55"'));
  return G(x, y, s, g);
}

// ── البوابة: حيطة حجر وبابين خشب. open 0 مقفولة .. 1 مفتوحة، o.lock قفل، o.shake رعشة ──
function gate(x, y, s, open, t, o) {
  o = o || {}; var g = "", sh = o.shake ? Math.sin(t * 50) * 3 : 0;
  g += R(-200, -230, 400, 260, STONE, 3, 4) + '<rect x="-200" y="-230" width="400" height="260" fill="url(#hatch)" opacity=".25"/>';
  var br = ""; for (var i = 0; i < 4; i++) for (var j = -1; j < 5; j++) br += R(-200 + j * 80 + (i % 2 ? 40 : 0), -230 + i * 65, 80, 65, "none", 1.2); g += clipD("M-200 -230 h400 v260 h-400 Z", br);
  g += shape("M-110 30 L-110 -110 C-110 -190 110 -190 110 -110 L110 30 Z", "#3b302a", false, 3);
  var w = 110 * (1 - 0.85 * clamp(open));
  g += shape("M-110 30 L-110 -110 C-110 -150 -70 -176 0 -180 L0 30 Z", DOOR, true, 2.6).replace("<path", '<path transform="translate(-110 0) scale(' + f(w / 110) + ' 1) translate(110 0) translate(' + f(sh) + ' 0)"');
  g += shape("M110 30 L110 -110 C110 -150 70 -176 0 -180 L0 30 Z", DOOR, true, 2.6).replace("<path", '<path transform="translate(110 0) scale(' + f(w / 110) + ' 1) translate(-110 0) translate(' + f(-sh) + ' 0)"');
  if (open < 0.05) g += line(0, -178, 0, 30, INK, 3) + R(-60, -70, 120, 16, DOORD, 2.4, 3);
  g += circle(-104, -120, 8, "#6c6c6c", false, 2) + circle(-104, 0, 8, "#6c6c6c", false, 2) + circle(104, -120, 8, "#6c6c6c", false, 2) + circle(104, 0, 8, "#6c6c6c", false, 2);
  if (o.lock) g += lock(0, -40, 0.75, true, ORANGE);
  return G(x, y, s, g);
}

// ── الحارس (من قدام): خوذة وبدلة زرقا وحربة. o.alarm مفزوع، o.relax قاعد بيشرب شاي، o.sleepy نعسان، o.smile، o.wave بيشاور ──
function guard(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.4) * 2, al = o.alarm ? 1 : 0;
  if (o.relax) {   // قاعد على كرسي صغير
    g += R(-44, -70, 88, 14, WOOD, 2.2, 3) + line(-36, -56, -40, 0, INK, 4) + line(36, -56, 40, 0, INK, 4);
    g += '<path d="M-20 -80 L-30 -40 L-40 0 M20 -80 L30 -40 L40 0" stroke="' + INK + '" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M-20 -80 L-30 -40 L-40 0 M20 -80 L30 -40 L40 0" stroke="' + UNIFD + '" stroke-width="14" stroke-linecap="round" fill="none"/>';
    b += 30;
  } else g += R(-28, -110, 22, 110, UNIFD, 2.4, 6) + R(6, -110, 22, 110, UNIFD, 2.4, 6) + E(-17, 0, 18, 7, INK, 0) + E(17, 0, 18, 7, INK, 0);
  var up = '<g transform="translate(0 ' + f(b) + ')">';
  up += R(-44, -210, 88, 110, UNIF, 2.6, 18) + '<rect x="-44" y="-210" width="88" height="110" rx="18" fill="url(#hatch)" opacity=".25"/>' + R(-44, -130, 88, 12, "#3b302a", 0) + circle(0, -124, 6, "#f2c14e", false, 1.6);
  // الحربة
  if (!o.relax && !o.sleepy) { var sx = al ? 0 : 60, rot = al ? -40 + Math.sin(t * 20) * 4 : 0; up += G(sx, -150, 1, line(0, -130, 0, 140, WOOD, 6) + shape("M-10 -130 L0 -164 L10 -130 Z", STEEL, false, 2), rot); }
  // الدراعات
  up += line(-44, -190, al ? -70 : -56, al ? -230 : -120, INK, 18) + line(-44, -190, al ? -70 : -56, al ? -230 : -120, UNIF, 12) + circle(al ? -70 : -56, al ? -234 : -116, 9, SKINB, false, 2);
  var rh = o.relax ? [40, -140] : (o.wave ? [70, -250 + Math.sin(t * 8) * 12] : (al ? [10, -170] : [60, -150]));
  up += line(44, -190, rh[0], rh[1], INK, 18) + line(44, -190, rh[0], rh[1], UNIF, 12) + circle(rh[0], rh[1], 9, SKINB, false, 2);
  if (o.relax) up += R(rh[0] - 2, rh[1] - 28, 26, 26, "#f8f2e4", 2.2, 4) + op(0.6, '<path d="M' + (rh[0] + 6) + ' ' + (rh[1] - 34) + ' q6 -10 0 -20 M' + (rh[0] + 16) + ' ' + (rh[1] - 34) + ' q6 -10 0 -20" stroke="' + GREY + '" stroke-width="2" fill="none"/>');
  // الراس والخوذة
  up += circle(0, -246, 40, SKINB, false, 2.6) + shape("M-46 -252 C-46 -310 46 -310 46 -252 Z", HELM, true, 2.6) + R(-50, -256, 100, 10, "#7d868e", 2, 4) + shape("M-6 -298 L0 -318 L6 -298 Z", ORANGE, false, 1.8);
  if (o.sleepy) up += '<path d="M-22 -240 q8 5 14 0 M8 -240 q8 5 14 0" stroke="' + INK + '" stroke-width="3" fill="none"/>' + E(0, -220, 7, 9, "#b8434f", 2) + zzz(40, -300, t, 1);
  else if (al) up += circle(-14, -244, 8, "#fff", false, 2) + circle(14, -244, 8, "#fff", false, 2) + circle(-14, -244, 3.5, INK, false, 0) + circle(14, -244, 3.5, INK, false, 0) + E(0, -218, 8, 10, "#b8434f", 2) + op(0.5 + 0.5 * Math.sin(t * 5), dropS(42, -262, 0.3, "#bfe0ef"));
  else up += circle(-14, -244, 4, INK, false, 0) + circle(14, -244, 4, INK, false, 0) + (o.smile || o.relax ? '<path d="M-14 -226 q14 12 28 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(-26, -230, 7, 4, BLUSH, 0) + E(26, -230, 7, 4, BLUSH, 0) : line(-10, -224, 10, -224, "#b8434f", 3));
  up += '</g>';
  return G(x, y, s, g + up);
}

// ── مفصلة باب قريبة: o.oil زيت (نقط بتنزل)، o.rust صدا، o.creak صوت تزييق، swing لفة الباب ──
function hinge(x, y, s, t, o) {
  o = o || {}; var g = "", sw = o.swing == null ? 0 : o.swing;
  g += R(-160, -170, 60, 340, STONE, 2.6, 4) + '<rect x="-160" y="-170" width="60" height="340" fill="url(#hatch)" opacity=".3"/>';
  g += G(-90, 0, 1, R(0, -160, 230 * (1 - 0.4 * Math.abs(sw)), 320, DOOR, 2.6, 4) + '<rect x="0" y="-160" width="' + f(230 * (1 - 0.4 * Math.abs(sw))) + '" height="320" fill="url(#hatch)" opacity=".3"/>');
  var hc = o.rust ? mix(STEEL, RUST, clamp(o.rust)) : STEEL;
  for (var i = 0; i < 2; i++) { var hy = -110 + i * 200; g += R(-110, hy - 40, 40, 80, hc, 2.6, 8) + line(-90, hy - 40, -90, hy + 40, INK, 2) + R(-80, hy - 14, 110, 28, hc, 2.4, 4) + circle(-10, hy, 5, INK, false, 0) + circle(16, hy, 5, INK, false, 0);
    if (o.rust > 0.3) for (var k = 0; k < 4; k++) g += op(o.rust, circle(-104 + (k % 2) * 22, hy - 26 + k * 16, 4, RUST, false, 0));
    if (o.oil > 0) for (var d = 0; d < 3; d++) { var p = wrap(t * 0.6 + d / 3, 0, 1); g += op(o.oil * (1 - p), dropS(-92, hy - 30 + p * 80, 0.3, "#d9b44a")); }
    if (o.creak > 0) for (var c = 0; c < 3; c++) { var cp = wrap(t * 1.2 + c / 3, 0, 1); g += op(o.creak * (1 - cp), '<path d="M' + f(-140 - cp * 60) + ' ' + f(hy - 20 - c * 10) + ' l-10 6 l10 6 l-10 6" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'); }
    if (o.spark > 0) g += op(o.spark * Math.abs(Math.sin(t * 11 + i)), star(-90, hy + (i ? -46 : 46), 12, "#f2c14e", t * 120));
  }
  return G(x, y, s, g);
}
// علبة زيت
function oilCan(x, y, s, t, tilt) { return G(x, y, s, shape("M-50 -40 L50 -40 L60 60 L-60 60 Z", "#c94f3c", true, 3) + R(-20, -70, 40, 30, "#c94f3c", 2.6, 6) + '<path d="M50 -20 L130 -70" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M50 -20 L130 -70" stroke="' + STEEL + '" stroke-width="7" stroke-linecap="round"/>' + '<path d="M-50 -10 C-100 -10 -100 50 -56 50" stroke="' + INK + '" stroke-width="8" fill="none"/>' + op(Math.abs(Math.sin(t * 2)), dropS(136, -50, 0.3, "#d9b44a")), tilt || 0); }
// شبكة متعلقة بين عمودين وشايلة ٣ أعضاء
function hammock(x, y, s, t) {
  var sg = 70 + 6 * Math.sin(t * 2), g = R(-230, -150, 20, 230, WOOD, 2.4, 4) + R(210, -150, 20, 230, WOOD, 2.4, 4);
  g += '<path d="M-210 -120 Q0 ' + f(-120 + sg * 2.4) + ' 210 -120" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-210 -120 Q0 ' + f(-120 + sg * 2.4) + ' 210 -120" stroke="' + MUS + '" stroke-width="24" fill="none" stroke-linecap="round"/>';
  for (var i = -4; i <= 4; i++) g += line(i * 44, -120 + sg * 1.2 * (1 - Math.pow(i / 4.8, 2)) - 2, i * 44 + 10, -120 + sg * 1.2 * (1 - Math.pow(i / 4.8, 2)) + 12, "#fff", 1.6, ' opacity=".5"');
  var by = -120 + sg * 1.2 - 14;
  g += E(-110, by - 40, 54, 44, "#f3e2a0", 2.6) + T("المثانة", -110, by - 32, 20, INK, 800);
  g += shape("M-50 " + f(by - 10) + " C-60 " + f(by - 110) + " 60 " + f(by - 110) + " 50 " + f(by - 10) + " Z", UTER, true, 2.6) + T("الرحم", 0, by - 44, 20, "#fff", 800);
  g += R(70, by - 120, 70, 112, "#cfa184", 2.6, 30) + T("المستقيم", 105, by - 60, 18, INK, 800);
  return G(x, y, s, g);
}
// رجل قاعدة من الجنب وشاكوش بيخبط تحت الركبة: kick 0..1
function kneeLeg(x, y, s, t, kick, hit) {
  var a = 10 + 40 * kick, g = R(-220, -60, 200, 50, "#cbb38c", 2.6, 20) + R(-240, -20, 260, 20, WOOD, 2.4, 4);
  g += G(-20, -35, 1, R(-14, 0, 48, 200, "#cbb38c", 2.6, 22) + E(10, 210, 40, 16, SKINB, 2.4), -a);
  g += circle(-20, -35, 20, "#cbb38c", false, 2.6);
  g += G(60, -10 - 30 * hit, 1, R(0, -8, 120, 16, WOOD, 2.2, 4) + R(-14, -22, 30, 44, "#c94f3c", 2.6, 8), -30 + 40 * hit);
  if (kick > 0.3) g += op(kick, '<path d="M90 120 q20 10 30 30 M100 90 q24 6 40 20" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>');
  return G(x, y, s, g);
}
// جسم ست من قدام (مبسّط، بطابع الست رقم ٢): قلب ودراعات ورجلين بتنوّر، والحوض بيطفي
function womanFront(x, y, s, t, o) {
  o = o || {}; var g = "", hk = o.heart || 0, mk = o.mus || 0, pk = o.pel == null ? 1 : o.pel;
  g += shape("M-40 -330 C-80 -330 -70 -280 -66 -250 L66 -250 C70 -280 80 -330 40 -330 Z", HAIRS, false, 2.4) + R(-16, -270, 32, 40, SKINB, 2.4) + E(0, -300, 44, 52, SKINB, 2.6) + shape("M-46 -310 C-50 -370 50 -370 46 -310 C30 -340 -30 -340 -46 -310 Z", HAIRS, false, 2.4);
  g += circle(-16, -300, 4, INK, false, 0) + circle(16, -300, 4, INK, false, 0) + line(-8, -276, 8, -276, "#b8434f", 3);
  g += shape("M-80 -230 L80 -230 L70 -40 L-70 -40 Z", BLOUSE, true, 2.6) + shape("M-70 -40 L70 -40 L60 230 L10 230 L0 20 L-10 230 L-60 230 Z", TROUS, true, 2.6);
  g += '<path d="M-80 -220 L-110 -60 L-104 40 M80 -220 L110 -60 L104 40" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M-80 -220 L-110 -60 L-104 40 M80 -220 L110 -60 L104 40" stroke="' + BLOUSE + '" stroke-width="24" stroke-linecap="round" fill="none"/>';
  if (mk > 0) g += op(mk * (0.6 + 0.4 * Math.sin(t * 5)), E(-104, -110, 30, 60, "url(#glowO)", 0) + E(104, -110, 30, 60, "url(#glowO)", 0) + E(-36, 120, 36, 80, "url(#glowO)", 0) + E(36, 120, 36, 80, "url(#glowO)", 0));
  if (hk > 0) g += op(hk, heartA(-10, -150, 0.5, t));
  g += op(0.25 + 0.75 * pk, circle(0, -10, 30, FLU, false, 2).replace("<circle", '<circle opacity=".8"')) + op(pk, dropS(0, -10, 0.4, FLU));
  return G(x, y, s, g);
}
// درج بموسّعات
function stairs(x, y, s, t, k) { var g = "", C = ["#cfe3d3", "#b8d9c0", "#a9cfe0", "#c9b8e2", "#f0c6cc"]; for (var i = 0; i < 5; i++) { var kk = pop((k - i * 0.18) / 0.2); g += R(-250 + i * 100, -i * 60, 100, 60 + i * 60, STONE, 2.4, 2); if (kk > 0) g += G(-200 + i * 100, -i * 60, kk, R(-10 - i * 3, -70 - i * 16, 20 + i * 6, 70 + i * 16, C[i], 2.4, 10 + i * 3)); } if (k > 1) g += G(260, -300, 1, line(0, 0, 0, -80, INK, 4) + shape("M0 -80 L50 -66 L0 -52 Z", OLIVE, false, 2), Math.sin(t * 3) * 4); return G(x, y, s, g); }
// شبكة ١٠٠ مربع
function waffle(x, y, s, n, k) { var g = ""; for (var i = 0; i < 100; i++) { var kk = clamp((k * 100 - i) / 6); if (kk <= 0) continue; g += R((i % 10) * 44, Math.floor(i / 10) * 44, 38, 38, i < n ? ORANGE : "#e3d8bf", 2, 6).replace("<rect", '<rect opacity="' + f(kk) + '"'); } return G(x - 220 * s, y - 220 * s, s, g); }
// ستات بيوشوشوا (فقاعات كلام)
function speech(text, x, y, k, col, flipT) { k = pop(k); if (k <= 0) return ""; var w = text.length * 26 + 50; return G(x, y, k, '<path d="M' + f(-w / 2) + ' -36 h' + w + ' v64 h' + f(-w / 2 + 30) + ' l' + (flipT ? 24 : -24) + ' 26 l4 -26 h' + f(-w / 2 - 34) + ' Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, 10, 36, col || ORANGE, 900)); }
function mix(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }
function lock(x, y, s, closed, col) { var sh = closed ? 0 : -22; return G(x, y, s, '<path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + STEEL + '" stroke-width="7" fill="none"/>' + R(-44, -14, 88, 72, col || "#f2c14e", 3, 10) + circle(0, 16, 8, INK, false, 0) + R(-3, 18, 6, 18, INK, 0)); }
function eyeS(x, y, s, k) { var g = E(0, 0, 90, 56, "#fff", 3), face = E(0, 10, 150, 120, SKINB, 3) + '<path d="M-100 -80 C-50 -120 50 -120 100 -84" stroke="' + HAIRS + '" stroke-width="14" fill="none" stroke-linecap="round"/>'; g += circle(10, 0, 30, "#6a4a32", false, 2.6) + circle(10, 0, 13, INK, false, 0) + circle(18, -8, 6, "#fff", false, 0); var top = -56 + 112 * k; g = clipD("M-90 0 C-50 -60 50 -60 90 0 C50 60 -50 60 -90 0 Z", g + R(-100, -80, 200, 24 + 112 * k, SKINB, 0)) + '<path d="M-90 0 C-50 ' + f(-60 + 120 * k) + ' 50 ' + f(-60 + 120 * k) + ' 90 0" stroke="' + INK + '" stroke-width="4" fill="none"/><path d="M-90 0 C-50 60 50 60 90 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'; for (var i = 0; i < 5; i++) g += line(-50 + i * 25, -46 + 104 * k, -56 + i * 27, -64 + 104 * k, INK, 3); return G(x, y, s, face + g); }
function brainS(x, y, s, t, col, glow) { var g = shape("M-110 10 C-130 -60 -70 -120 0 -116 C70 -120 130 -70 120 0 C116 40 80 60 40 56 C20 80 -20 80 -40 60 C-90 66 -104 40 -110 10 Z", col || "#f0c3c0", true, 3); g += '<path d="M-80 -30 c20 -20 40 10 60 -10 c20 -20 40 10 60 -6 M-70 20 c20 -16 40 6 60 -8 c20 -12 40 8 70 -4 M-20 -90 c10 20 -10 40 0 60" stroke="' + INK + '" stroke-width="2.4" fill="none" opacity=".6"/>' + R(10, 50, 26, 60, "#e9b7b3", 2.4, 10); if (glow) g = E(0, -20, 160, 130, "url(#glowO)", 0).replace("<ellipse", '<ellipse opacity="' + f(glow) + '"') + g; return G(x, y, s, g); }
function heartA(x, y, s, t) { var b = 1 + 0.08 * Math.max(0, Math.sin(t * 9)); return G(x, y, s * b, shape("M0 60 C-70 20 -80 -40 -40 -60 C-16 -72 0 -56 0 -40 C0 -56 16 -72 40 -60 C80 -40 70 20 0 60 Z", "#c8323a", true, 3) + '<path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="' + INK + '" stroke-width="10" fill="none"/><path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="#d96a5a" stroke-width="6" fill="none"/>'); }
function siren(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var on = Math.sin(t * 12) > 0, g = shape("M-40 30 L-40 -10 C-40 -50 40 -50 40 -10 L40 30 Z", on ? "#e0424b" : "#a8262a", false, 3) + R(-56, 30, 112, 22, INK, 0, 4); for (var i = 0; i < 3; i++) g += op(on ? 1 : 0.3, line(-60 - i * 6, -30 - i * 20, -90 - i * 10, -46 - i * 26, ORANGE, 5) + line(60 + i * 6, -30 - i * 20, 90 + i * 10, -46 - i * 26, ORANGE, 5)); return G(x, y, s * k, g); }
function finger(x, y, s, t) { return G(x, y, s, shape("M-26 60 L-26 -10 C-26 -24 -8 -24 -8 -10 L-8 -90 C-8 -110 14 -110 14 -90 L14 -10 C30 -16 40 -4 38 10 L40 60 Z", SKINB, false, 3), Math.sin(t * 7) * 18); }
function brokenHeart(x, y, s, t) { return G(x, y, s, heart(0, 0, 3, "#c8323a") + '<path d="M0 -40 L-12 -16 L10 4 L-6 30 L2 54" stroke="' + PAPER + '" stroke-width="7" fill="none"/>', Math.sin(t * 2) * 4); }
function lubeTube(x, y, s, t) { return G(x, y, s, shape("M-50 -140 L50 -140 L40 110 L-40 110 Z", "#e8f2f7", true, 3) + R(-60, -160, 120, 24, "#5b8fb3", 2.6, 4) + R(-18, 110, 36, 34, "#5b8fb3", 2.6, 6) + T("مرطب", 0, -40, 26, INK, 900) + T("طبي", 0, 4, 26, BLUE, 800) + dropS(0, 66, 0.6, FLU), Math.sin(t * 2) * 3); }
function syringe(x, y, s, rot, push) { push = push || 0; return G(x, y, s, R(-120, -16, 150, 32, "#eef4f7", 2.6, 4) + R(-110, -10, 90 - 60 * push, 20, "#b9a5d9", 0) + R(-150 + 40 * push, -6, 34, 12, STEEL, 2.2) + R(-160 + 40 * push, -22, 12, 44, STEEL, 2.2) + line(30, 0, 92, 0, INK, 3) + line(30, 0, 92, 0, STEEL, 1.6), rot || 0); }
function oldPaper(x, y, w, h) { return R(x + 6, y + 8, w, h, INK, 0, 6) + R(x, y, w, h, "#e7d3a8", 3, 6) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".25"/>'; }
function oldDoc(x, y, s, t) {
  var g = shape("M-150 260 C-150 140 -110 90 0 90 C110 90 150 140 150 260 Z", "#5a4a3a", true, 3) + shape("M-30 92 L0 170 L30 92 Z", "#f3ead6", false, 2.4) + shape("M-14 100 L14 100 L8 120 L-8 120 Z", INK, false, 0);
  var h = R(-22, 50, 44, 50, "#e9cfae", 2.4, 8) + E(0, 0, 64, 78, "#e9cfae", 2.8) + shape("M-64 -14 C-70 -76 64 -80 64 -14 C50 -50 -50 -50 -64 -14 Z", "#6a5a4a", false, 2.4);
  h += circle(-24, 2, 4.5, INK, false, 0) + circle(24, 2, 4.5, INK, false, 0) + shape("M-40 34 C-20 20 20 20 40 34 C24 40 -24 40 -40 34 Z", "#6a5a4a", false, 2) + shape("M-60 30 C-70 60 -60 110 -30 120 L30 120 C60 110 70 60 60 30 C40 70 -40 70 -60 30 Z", "#8a7a6a", false, 2);
  g += G(0, 0, 1, h, Math.sin(t * 2) * 2);
  return G(x, y, s, g);
}
function fearCloud(x, y, s, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.4; g += circle(Math.cos(a) * 50, Math.sin(a) * 34, 40, "#4a4250", false, 2.4); } g += circle(0, 0, 50, "#4a4250", false, 0) + T("خوف", 0, 12, 34, "#f8f2e4", 900); return G(x, y, s * k, g); }
var FLR = 900;
function roomV(t) { return paper() + R(-600, FLR, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FLR + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLR, 1240, FLR, INK, 3) + R(450, 240, 140, 180, "#dfe9ee", 2.6, 4) + line(520, 240, 520, 420, INK, 2) + line(450, 330, 590, 330, INK, 2) + R(440, 420, 160, 14, WOOD, 2); }
function lab(px, py, lx, ly, text, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var e = clamp(k * 1.6); return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, lerp(px, lx, e), lerp(py, ly, e), INK, 2) + (k > 0.5 ? tag(text, lx, ly, (k - 0.5) / 0.3, col, sz || 24) : ""); }
function scalpelS(x, y) { return G(x, y, 1, R(-90, -9, 110, 18, STEEL, 2.4, 6) + shape("M20 -9 L70 -9 C84 -4 84 6 70 9 L20 9 Z", "#e9eef2", false, 2.4)); }
shot(33, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});

// ══════════════ المشاهد ══════════════
var TOP = [40, 150, 560, 380], BOT = [40, 568, 560, 412];
function topP(inner, k, title, col) { return panel(TOP[0], TOP[1], TOP[2], TOP[3], inner, k, title, col); }
function botP(inner, k, title, col) { return panel(BOT[0], BOT[1], BOT[2], BOT[3], inner, k, title, col); }
var GT = [250, 500, 0.8], GD = [480, 510, 0.62];   // مكان البوابة والحارس جوه الكارت اللي فوق
var FP = [320, 770, 0.72];                          // مكان الحوض جوه الكارت اللي تحت
function fpB(t, o) { return frontPelvis(FP[0], FP[1], FP[2], t, o); }
var BIG = [320, 540, 1.3];                          // الحوض مالي الشاشة
function fpBig(t, o) { return frontPelvis(BIG[0], BIG[1], BIG[2], t, o); }
var OPEN_Y = BIG[1] + 200 * BIG[2];                 // مكان الفتحة في الحوض الكبير

// 0: التشنج المهبلي… ليه في ستات جسمهم بيقفل لوحده أول ما يحاولوا يقربوا من العلاقة الزوجية؟
shot(0, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var cl = clamp((u - 2.2) / 0.6), s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += pbub(450, 640, (u - 1.0) / 0.4, gate(0, 0, 0.62, 1 - ease(cl), t, { lock: cl >= 1 }));
  s += tag("التشنج المهبلي", 320, 210, (u - 0.2) / 0.4, ORANGE, 40) + tag("بيقفل لوحده", 450, 760, (u - 2.8) / 0.4, BLUE, 28);
  return s;
});

// 1: طب إزاي الجسم بيقفل من غير ما صاحبته تقرر؟
shot(1, camMove([320, 540, 1.02], [320, 530, 1.08]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [60, -300] });
  s += speech("افتح", 300, 260, (u - 0.2) / 0.3, OLIVE, true);
  s += pbub(450, 640, 1, gate(0, 0, 0.62, 0, t, { lock: 1 }));
  s += qMark(470, 400, (u - 0.8) / 0.4, t, 0.9);
  s += tag("من غير ما تقرر", 400, 790, (u - 1.2) / 0.4, ORANGE, 28);
  return s;
});

// 2: حوالين فتحة المهبل فيه عضلات اسمها عضلات قاع الحوض.
shot(2, camMove([320, 540, 1.0], [320, 640, 1.25]), function (u, d, t) {
  var s = paper() + fpBig(t, { hl: u > 1.2 ? "mus" : (u > 0.3 ? "open" : null) });
  s += lab(320, OPEN_Y + 6, 470, 950, "فتحة المهبل", BLUE, ease((u - 0.3) / 0.6), 24);
  s += lab(320 - 110 * 1.3, BIG[1] + 140 * 1.3, 180, 950, "عضلات قاع الحوض", OLIVE, ease((u - 1.2) / 0.6), 22);
  return s;
});

// 3: العضلات دي شايلة المثانة والرحم والمستقيم زي الشبكة.
shot(3, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(hammock(320, 420, 0.95, t), u / 0.4, "زي الشبكة", BLUE);
  s += botP(fpB(t, { breath: 1, hl: "mus" }), (u - 1.4) / 0.4, "قاع الحوض", OLIVE);
  return s;
});

// 4: وفي الطبيعي بتشد وترتخي حسب ما الست عايزة.
shot(4, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(u * 2.6), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.8, t) + guard(GD[0], GD[1], GD[2], t, { smile: 1, wave: 1 }), 1, "الحارس هادي", OLIVE);
  s += botP(fpB(t, { tight: 0.45 * k, mcol: MUSOK }) + tag(k > 0.5 ? "بتشد" : "بترتخي", 480, 640, 1, OLIVE, 24), 1);
  return s;
});

// 5: بس في التشنج المهبلي، العضلات دي بتشد لوحدها فجأة وبقوة.
shot(5, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = ease((u - 1.3) / 0.35), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k, t, { shake: k > 0.9 && u < 2.4 }) + guard(GD[0], GD[1], GD[2], t, { alarm: k > 0.2 }), 1, "الحارس اتخض", ORANGE);
  s += botP(fpB(t, { tight: k }) + op(k, warnSign(510, 650, 0.6, t)), 1);
  return s;
});

// 6: وأول ما يحصل أي محاولة، الفتحة بتضيق وكأنها اتقفلت.
shot(6, camMove([320, 640, 1.2], [320, 740, 1.55]), function (u, d, t) {
  var s = paper() + fpBig(t, { tight: 1, hl: "open" });
  s += pbub(470, OPEN_Y - 120, (u - 1.4) / 0.4, lock(0, 0, 0.7, true, ORANGE));
  s += tag("اتقفلت", 200, OPEN_Y - 90, (u - 1.7) / 0.4, ORANGE, 28);
  return s;
});

// 7: بالظبط زي عينك لما حاجة تقرب منها… بتغمض من غير ما تفكر.
shot(7, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var bx = lerp(640, 470, ease((u - 0.4) / 1.4)), blink = u > 1.7 && u < 2.9 ? 1 : (u > 1.4 && u < 1.7 ? ease((u - 1.4) / 0.3) : (u >= 2.9 ? 1 - ease((u - 2.9) / 0.3) : 0));
  var s = paper() + eyeS(280, 520, 1.5, blink);
  s += circle(bx, 520, 40, "#f2c14e", true, 3) + op(ease((u - 0.4) / 0.4), line(bx + 50, 520, bx + 130, 520, INK, 3, ' stroke-dasharray="8 8"'));
  s += tag("بتغمض لوحدها", 320, 800, (u - 2.0) / 0.4, ORANGE, 32);
  return s;
});

// 8: يعني الست مش رافضة ومش بتمثل… ده رد فعل لا إرادي.
shot(8, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var hit = u > 1.9 && u < 2.2 ? 1 : 0, kick = ease((u - 2.0) / 0.25) * (1 - ease((u - 2.6) / 0.6));
  var s = paper() + topP(T("رافضة", 200, 300, 40, INK, 900) + crossMark(200, 285, 0.9, (u - 0.5) / 0.3) + T("بتمثل", 440, 300, 40, INK, 900) + crossMark(440, 285, 0.9, (u - 1.1) / 0.3) + T("مش ده ولا ده", 320, 440, 30, GREY, 800), u / 0.4);
  s += botP(kneeLeg(330, 780, 0.95, t, kick, hit) + tag("لا إرادي", 470, 640, (u - 2.3) / 0.4, BLUE, 30), (u - 1.4) / 0.4, "زي الركبة", BLUE);
  return s;
});

// 9: وهنا بييجي دور السوائل.
shot(9, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper() + pbub(300, 480, u / 0.4, oilCan(0, 0, 1.6, t, -14));
  s += tag("السوائل", 320, 760, (u - 0.5) / 0.4, BLUE, 40);
  return s;
});

// 10: في الطبيعي، لما الست تكون مرتاحة، جدار المهبل بيفرز سايل مرطّب.
shot(10, camMove([320, 600, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var s = paper() + fpBig(t, { fluid: ease((u - 1.0) / 0.8), mcol: MUSOK, breath: 1 });
  s += tag("مرتاحة", 180, 250, (u - 0.1) / 0.4, OLIVE, 30) + heart(270, 230, 0.7, OLIVE).replace("<g", '<g opacity="' + f(ease(u / 0.4)) + '"');
  s += lab(320 + 14, BIG[1] + 60 * 1.3, 470, 470, "سايل مرطّب", BLUE, ease((u - 1.6) / 0.6), 24);
  return s;
});

// 11: وفيه غدتين صغيرين جنب الفتحة اسمهم غدد بارثولين بيساعدوا في الترطيب.
shot(11, camMove([320, 660, 1.3], [320, 780, 1.8]), function (u, d, t) {
  var s = paper() + fpBig(t, { fluid: 0.5, mcol: MUSOK, barth: (u - 0.4) / 0.4, hl: "barth", bfluid: ease((u - 2.0) / 0.5) });
  s += lab(320 - 34 * 1.3, OPEN_Y - 4, 250, OPEN_Y - 190, "غدد بارثولين", BLUE, ease((u - 1.0) / 0.6), 20);
  return s;
});

// 12: السايل ده بيقلل الاحتكاك وبيخلي العضلات ترتخي بسهولة.
shot(12, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var sw = Math.sin(u * 2.2), s = paper();
  s += topP(hinge(330, 340, 0.85, t, { oil: 1, swing: sw * 0.6 }) + oilCan(150, 230, 0.6, t, 30), 1, "زيت المفصلة", BLUE);
  s += botP(fpB(t, { fluid: 1, mcol: MUSOK, breath: 1 }) + tag("ترتخي", 480, 650, (u - 1.6) / 0.4, OLIVE, 26), (u - 0.6) / 0.4);
  return s;
});

// 13: لكن الخوف بيشغّل في الجسم وضع الطوارئ.
shot(13, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += fearCloud(410, 230, 0.75, t, pop((u - 0.2) / 0.4));
  s += pbub(450, 600, (u - 0.8) / 0.4, guard(0, 0, 0.7, t, { alarm: 1 })) + siren(560, 400, 0.7, t, (u - 1.0) / 0.4);
  s += tag("وضع الطوارئ", 430, 700, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});

// 14: والدم بيروح للقلب والعضلات الكبيرة، والترطيب بيقل أو يقف خالص.
shot(14, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var pel = 1 - ease((u - 2.8) / 1.6), s = paper() + womanFront(320, 720, 1.25, t, { heart: ease((u - 0.3) / 0.4), mus: ease((u - 1.2) / 0.5), pel: pel });
  s += tag("للقلب", 150, 380, (u - 0.5) / 0.4, BLUE, 28) + tag("والعضلات", 500, 520, (u - 1.3) / 0.4, BLUE, 26);
  s += tag("الترطيب بيقل", 320, 980, (u - 3.0) / 0.4, ORANGE, 28);
  return s;
});

// 15: فيحصل جفاف، والجفاف معناه احتكاك ووجع أكتر.
shot(15, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper();
  s += topP(hinge(330, 340, 0.85, t, { rust: ease(u / 0.8), creak: ease((u - 1.2) / 0.4), spark: ease((u - 1.4) / 0.4), swing: Math.sin(u * 4) * 0.15 }), 1, "مفصلة ناشفة", ORANGE);
  s += botP(fpB(t, { dry: ease(u / 0.8), fric: ease((u - 1.4) / 0.4), pain: ease((u - 2.2) / 0.4), tight: 0.4 }) + tag("جفاف", 150, 650, (u - 0.3) / 0.4, ORANGE, 24) + tag("وجع", 500, 650, (u - 2.2) / 0.4, ORANGE, 24), 1);
  return s;
});

// 16: والوجع بيخلي العضلات تشد أكتر.
shot(16, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = lerp(0.4, 1, ease((u - 0.6) / 1.2)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 0, t, { lock: k > 0.8, shake: 1 }) + guard(GD[0], GD[1], GD[2], t, { alarm: 1 }), 1, "الحارس بيشد أكتر", ORANGE);
  s += botP(fpB(t, { dry: 1, pain: 1, tight: k }), 1);
  return s;
});

// 17: وتدخل في دايرة: خوف، فجفاف وشد، فوجع، فخوف أكبر.
shot(17, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), cx = 320, cy = 560, r = 175, A = [-90, 0, 90, 180], at = [0.7, 1.5, 2.3, 2.9];
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="12 10" transform="rotate(' + f(t * 20) + ' ' + cx + ' ' + cy + ')"/>';
  var IC = [fearCloud(0, 0, 0.6, t, 1), G(0, 0, 1, dropS(-22, 0, 0.7, DRY) + crossMark(-22, 0, 0.5, 1) + circle(30, 0, 22, MUSR, false, 2.4)), G(0, 0, 1, star(0, 0, 40, "#e0424b", t * 60)), fearCloud(0, 0, 0.85, t, 1)];
  var NM = ["خوف", "جفاف وشد", "وجع", "خوف أكبر"];
  for (var i = 0; i < 4; i++) { var a = A[i] * Math.PI / 180, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; s += pbub(x, y, (u - at[i]) / 0.35, circle(0, 0, 62, "#f8f2e4", false, 3) + IC[i]); s += op(ease((u - at[i] - 0.1) / 0.3), T(NM[i], x, y + 90, 26, i === 1 ? BLUE : ORANGE, 900)); var a2 = (A[i] + 50) * Math.PI / 180, a1 = (A[i] + 26) * Math.PI / 180; s += op(ease((u - at[i] - 0.3) / 0.3), arrow(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cx + Math.cos(a2) * r, cy + Math.sin(a2) * r, ORANGE, 6, 1)); }
  return s;
});

// 18: وأغلب الأسباب بتبدأ من الدماغ، مش من المهبل.
shot(18, camMove([320, 540, 1.0], [320, 530, 1.04]), function (u, d, t) {
  var s = paper() + brainS(320, 300, 1.1, t, null, 0.6 + 0.4 * Math.sin(t * 4)) + tag("الدماغ", 150, 220, (u - 0.4) / 0.4, BLUE, 30);
  s += op(ease((u - 0.8) / 0.5), waveRay(330, 400, 400, 640, t, ORANGE, 10, 50, 1, 4)) + op(ease((u - 0.8) / 0.5), T("أوامر", 450, 520, 26, ORANGE, 900));
  s += gate(250, 900, 0.62, 0, t, { lock: 1 }) + guard(450, 900, 0.62, t, { alarm: 1 });
  s += tag("مش من المهبل", 320, 980, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});

// 19: كلام سمعته وهي صغيرة إن الليلة الأولى وجع ودم وعذاب.
shot(19, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + G(150, 0, 1, mama(0, FLR, 0.7, t, { stand: 1, worry: 1, hand: [40, -250] }));
  s += T("وهي صغيرة", 150, 940, 24, GREY, 800);
  s += speech("وجع", 420, 330, (u - 1.4) / 0.3, ORANGE) + speech("دم", 330, 480, (u - 2.0) / 0.3, "#a8262a", true) + speech("عذاب", 470, 620, (u - 2.6) / 0.3, ORANGE);
  return s;
});

// 20: أو تربية خلت الموضوع عيب، أو تجربة مؤلمة قبل كده.
shot(20, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(finger(320, 380, 1.5, t) + tag("عيب", 470, 300, (u - 0.6) / 0.4, ORANGE, 34), u / 0.4);
  s += botP(brokenHeart(320, 760, 1.4, t) + tag("تجربة مؤلمة", 320, 920, (u - 2.0) / 0.4, ORANGE, 28), (u - 1.5) / 0.4);
  return s;
});

// 21: وأحيانًا السبب عضوي زي التهاب بيعمل وجع.
shot(21, camMove([320, 640, 1.2], [320, 740, 1.5]), function (u, d, t) {
  var s = paper() + fpBig(t, { infl: ease((u - 0.6) / 0.5), pain: ease((u - 1.6) / 0.4) });
  s += lab(330, OPEN_Y - 30, 470, OPEN_Y - 160, "التهاب", ORANGE, ease((u - 1.0) / 0.5), 22);
  return s;
});

// 22: ودراسات بتقول إنها بتصيب ما بين واحد وستة في المية من الستات.
shot(22, camMove([320, 560, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var n = counter(u, 1.4, 2.4, 1, 6), s = paper() + waffle(320, 600, 1.05, u > 1.0 ? n : 0, ease(u / 1.0));
  s += numBox("من ١ لـ " + ar(n) + " في المية", 320, 230, (u - 1.0) / 0.4, 34);
  return s;
});

// 23: والغشاء ملوش ذنب، ده غشاء رقيق ومش هو اللي بيقفل.
shot(23, camMove([320, 660, 1.3], [320, 760, 1.65]), function (u, d, t) {
  var s = paper() + fpBig(t, { hl: "hym", tight: 0.9 });
  s += lab(320, OPEN_Y - 3, 460, OPEN_Y - 150, "الغشاء", OLIVE, ease((u - 0.3) / 0.5), 22);
  s += tag("رقيق", 190, OPEN_Y - 150, (u - 1.4) / 0.4, OLIVE, 24) + tag("مش هو اللي بيقفل", 320, OPEN_Y + 110, (u - 2.2) / 0.4, ORANGE, 24);
  return s;
});

// 24: والخبر الحلو إن أغلب الحالات بتتعالج تمامًا.
shot(24, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.2, t, { stand: 1, smile: 1, hand: [40, -250] });
  s += pbub(450, 700, (u - 0.6) / 0.4, guard(0, 0, 0.7, t, { relax: 1 }));
  s += check(450, 330, (u - 1.0) / 0.4) + sparkle(450, 330, t, ease((u - 1.2) / 0.4), 6, 100);
  s += tag("بتتعالج", 450, 770, (u - 1.6) / 0.4, OLIVE, 32);
  return s;
});

// 25: العلاج بيبدأ بالفهم، وجلسات نفسية تفك الخوف.
shot(25, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.15, t, { stand: 1, hand: [40, -250] }) + doctorF(470, 600, 0.95, t, { nod: 1 }), br = ease((u - 1.8) / 0.6);
  s += op(1 - br, fearCloud(200, 230, 0.9, t, pop((u - 0.2) / 0.4)));
  if (br > 0 && br < 1) for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - br, circle(200 + Math.cos(a) * 90 * br, 230 + Math.sin(a) * 70 * br, 16, "#4a4250", false, 2)); }
  s += tag("فهم", 200, 230, (u - 2.2) / 0.4, OLIVE, 32) + tag("جلسات نفسية", 470, 300, (u - 1.0) / 0.4, BLUE, 26);
  return s;
});

// 26: وعلاج طبيعي لقاع الحوض يعلّم العضلة إزاي ترتاح.
shot(26, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var k = lerp(1, 0, ease((u - 0.4) / 2)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.9, t) + guard(GD[0], GD[1], GD[2], t, k > 0.5 ? { alarm: 1 } : { smile: 1 }), 1, "الحارس بيتعلم يهدى", OLIVE);
  s += botP(fpB(t, { tight: k, mcol: k < 0.5 ? MUSOK : null, breath: k < 0.3 }) + tag("علاج طبيعي", 470, 640, (u - 0.3) / 0.4, BLUE, 22), 1);
  return s;
});

// 27: وموسّعات بمقاسات صغيرة بتكبر خطوة خطوة مع الوقت.
shot(27, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var s = paper() + stairs(300, 860, 1.0, t, u / 2.4);
  s += tag("خطوة خطوة", 320, 260, (u - 1.6) / 0.4, OLIVE, 34) + tag("موسّعات", 200, 400, (u - 0.3) / 0.4, BLUE, 28);
  return s;
});

// 28: وكمان مرطب طبي بيعوّض نقص السوائل ويقلل الوجع.
shot(28, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(lubeTube(200, 340, 0.95, t) + hinge(470, 340, 0.6, t, { oil: 1, swing: Math.sin(u * 2) * 0.4 }), u / 0.4, "مرطب = زيت", BLUE);
  s += botP(fpB(t, { fluid: 1, mcol: MUSOK }) + tag("وجع أقل", 480, 650, (u - 1.6) / 0.4, OLIVE, 24), (u - 0.8) / 0.4);
  return s;
});

// 29: وفي الحالات الصعبة ممكن حقن بوتوكس ترخّي العضلة.
shot(29, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var inj = ease((u - 0.8) / 0.5), k = lerp(1, 0.1, ease((u - 1.4) / 1.0)), s = paper();
  s += topP(gate(GT[0], GT[1], GT[2], 1 - k * 0.9, t) + guard(GD[0], GD[1], GD[2], t, k > 0.5 ? { alarm: 1 } : { sleepy: 1 }), 1, "الحارس نعس", BLUE);
  s += botP(fpB(t, { tight: k, mcol: k < 0.5 ? MUSOK : null }) + op(ease(u / 0.3), syringe(lerp(150, 175, inj), 900, 0.7, -35, ease((u - 1.2) / 0.5))) + tag("بوتوكس", 480, 650, (u - 0.4) / 0.4, BLUE, 24), 1);
  return s;
});

// 30: والأهم إن الزوج يكون صبور وجنبها، مش ضاغط عليها.
shot(30, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(220, FLR, 1.2, t, { stand: 1, smile: 1, hand: [70, -240] }) + flip(410, zizo(410, FLR, 1.15, t, { smile: 1, hand: [60, -170] }));
  s += op(ease((u - 0.6) / 0.4), heart(330, 330 + Math.sin(t * 3) * 6, 1.2, "#e0424b"));
  s += tag("صبور", 330, 220, (u - 0.8) / 0.4, OLIVE, 32) + pbub(470, 960, (u - 2.0) / 0.4, card(-100, -36, 200, 72) + T("ضاغط", 0, 12, 28, INK, 900)) + crossMark(470, 960, 0.6, (u - 2.4) / 0.4);
  return s;
});

// 31: أول دكتور سمّى المرض ده كان سنة ألف تمنمية واحد وستين.
shot(31, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + oldPaper(70, 200, 500, 700) + op(0.9, oldDoc(320, 470, 1.15, t));
  s += numBox(ar(counter(u, 0.8, 2.0, 1800, 1861)), 320, 820, (u - 0.6) / 0.4, 46);
  s += T("Vaginismus", 320, 290, 34, "#5a4a3a", 800);
  return s;
});

// 32: وكان علاجه وقتها إنه يقطع بالمشرط… مع إن العضلة كانت محتاجة بس تتطمن.
shot(32, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var s = paper() + topP(oldPaper(60, 160, 520, 360) + G(320, 340, 2.2, scalpelS(0, 0), -20 + Math.sin(t * 3) * 4) + crossMark(320, 340, 1.1, (u - 1.2) / 0.4), u / 0.4, "زمان", "#5a4a3a");
  s += botP(gate(GT[0], 900, GT[2], 0.9, t) + guard(GD[0], 910, GD[2], t, { smile: 1 }) + heart(GD[0] + 50, 640 + Math.sin(t * 3) * 5, 0.9, OLIVE), (u - 2.4) / 0.4, "تتطمن", OLIVE);
  return s;
});
