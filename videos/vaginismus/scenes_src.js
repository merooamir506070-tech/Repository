// التشنج المهبلي: مشهد لكل سطر (0 لـ33)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع جانبي للحوض vsec() (الوش ناحية الشمال) فيه عضلات قاع الحوض والسوائل، والست رقم ٢ mama() في الأوضة.

var SKINP = "#f1d2bd", UTER = "#d98c86", UTERD = "#b86a66", CAV = "#9c4a4c", VAG = "#e7a3a6", VAGD = "#c97b80", BLAD = "#f3e2a0", RECT = "#cfa184";
var MUS = "#c9584e", MUSR = "#a8262a", MUSOK = "#8fae6a", FLU = "#8cc4e0", DRY = "#d9b48f", HYM = "#f6cfcb", HOLE = "#7a3a3e", COATW = "#fbfaf2";

// ── قطاع الحوض من الجنب ──
// o.tight: شد العضلة (0 مرتاحة .. 1 تشنج)، o.mcol: لون العضلة، o.hl: "mus" | "org" | "vag" | "barth" | "hym"، o.fluid: سايل (0..1)
// o.dry: جفاف (0..1)، o.fric: احتكاك، o.pain: موجات وجع، o.infl: التهاب، o.breath: العضلة بتتنفس (طلوع ونزول)، o.labels
var VAGP = [[372, 602], [362, 668], [348, 736], [334, 796], [322, 842]];
var ENT = [322, 842];
function sling(tight, t, breath) {   // مسار العضلة: من عضمة العانة لعضمة الذيل، بتنزل تحت الأعضاء زي الشبكة
  var sag = 46 - 30 * tight + (breath ? 10 * Math.sin(t * 2) : 0), sh = tight > 0.6 ? Math.sin(t * 40) * 3 * tight : 0;
  return [[214, 724], [262, 790 + sag * 0.5 + sh], [322, 812 + sag * 0.7], [384, 812 + sag * 0.6 - sh], [432, 790]];
}
function vsec(t, o) {
  o = o || {}; var s = "", pulse = 0.55 + 0.45 * Math.sin(t * 4), tight = clamp(o.tight || 0);
  var BODY = "M130 170 C104 360 100 560 150 700 C180 790 250 852 320 862 C400 868 470 842 520 792 C582 720 592 560 562 400 L548 170 Z";
  s += shape(BODY, SKINP, false, 3);
  s += clipD(BODY, '<rect x="0" y="0" width="700" height="1000" fill="url(#hatch)" opacity=".18"/>' + line(100, 170, 600, 170, INK, 2.4, ' stroke-dasharray="10 8"'));
  for (var i = 0; i < 4; i++) s += op(0.55, '<path d="M' + (200 + i * 70) + ' 230 c30 -30 60 30 30 60 c-30 30 30 60 50 30" stroke="#d9b9a0" stroke-width="16" fill="none" stroke-linecap="round"/>');
  var SAC = [[505, 240], [512, 340], [508, 450], [494, 560], [476, 660], [454, 736], [432, 782]];
  for (var j = 0; j < SAC.length; j++) { var w = 30 - j * 2.6; s += G(SAC[j][0], SAC[j][1], 1, R(-w, -24, w * 2, 44, BONE, 2.2, 8), -10 + j * 9); }
  // عضلات قاع الحوض (ورا الأعضاء)
  var SL = sling(tight, t, o.breath), mc = o.mcol || (tight > 0.5 ? MUSR : MUS), mw = 26 + 16 * tight;
  s += '<path d="' + smooth(SL) + '" stroke="' + INK + '" stroke-width="' + f(mw + 5) + '" fill="none" stroke-linecap="round"/><path d="' + smooth(SL) + '" stroke="' + mc + '" stroke-width="' + f(mw) + '" fill="none" stroke-linecap="round"/>';
  for (var m = 0; m < 9; m++) { var a = along(SL, (m + 0.5) / 9); s += line(a[0] - 6, a[1] - mw * 0.35, a[0] + 6, a[1] + mw * 0.35, "#ffffff", 1.6, ' opacity=".45"'); }
  if (o.hl === "mus") s += op(0.4 + 0.6 * pulse, '<path d="' + smooth(SL) + '" stroke="' + ORANGE + '" stroke-width="' + f(mw + 18) + '" fill="none" stroke-linecap="round" opacity=".35"/>');
  if (tight > 0.6) for (var z = 0; z < 3; z++) { var zp = along(SL, 0.25 + z * 0.25); s += op(tight, '<path d="M' + f(zp[0] - 16) + ' ' + f(zp[1] + 34) + ' l8 10 l8 -10 l8 10 l8 -10" stroke="' + MUSR + '" stroke-width="3" fill="none"/>'); }
  // المستقيم
  s += tube([[446, 380], [436, 520], [420, 660], [406, 780], [398, 850]], 30, RECT);
  s += G(196, 694, 1, E(0, 0, 26, 48, BONE, 2.6) + '<ellipse cx="0" cy="0" rx="14" ry="34" fill="url(#hatch)" opacity=".5"/>', -18);
  s += tube([[262, 640], [262, 720], [258, 790], [254, 846]], 8, BLAD) + E(252, 600, 64, 52, BLAD, 2.6);
  s += '<path d="M380 452 C420 420 440 380 412 360" stroke="' + UTERD + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + E(430, 392, 22, 15, "#f0c9a8", 2);
  s += G(318, 498, 1, shape("M-90 -46 C-110 -100 -10 -120 40 -82 C80 -52 92 -6 74 30 C64 52 50 66 56 104 L34 110 C26 80 6 66 -20 52 C-60 34 -80 0 -90 -46 Z", UTER, true, 2.8)
    + shape("M-62 -50 C-50 -76 4 -82 30 -62 C50 -46 52 -18 40 6 C34 20 30 34 44 92 C26 60 0 44 -24 30 C-48 16 -66 -16 -62 -50 Z", CAV, false, 1.6));
  // المهبل: الجزء اللي تحت بيضيق مع الشد
  var dry = clamp(o.dry || 0), vc = dry > 0 ? mix(VAG, DRY, dry) : VAG, VP = VAGP.map(function (q, i) { return q; });
  s += tube(VP.slice(0, 3), 30, vc);
  var low = [VP[2], VP[3], VP[4]], wl = 30 - 22 * tight;
  s += tube(low, wl, vc) + '<path d="' + smooth(VP) + '" stroke="' + VAGD + '" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>';
  if (dry > 0.3) for (var c = 0; c < 4; c++) { var cp = along(VP, 0.15 + c * 0.2); s += op(dry, '<path d="M' + f(cp[0] - 10) + ' ' + f(cp[1]) + ' l6 -4 l5 6 l6 -5" stroke="#8a5a3a" stroke-width="2" fill="none"/>'); }
  // الغشاء: حلقة رقيقة على المدخل
  s += G(ENT[0] + 2, ENT[1] - 12, 1, E(0, 0, 17, 5, HYM, 2) + E(0, 0, 8, 2.2, HOLE, 0), -18);
  if (o.hl === "hym") s += '<circle cx="' + (ENT[0] + 2) + '" cy="' + (ENT[1] - 12) + '" r="' + f(24 + 8 * pulse) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>';
  // غدد بارثولين: حبتين صغيرين جنب الفتحة
  if (o.barth != null) { var bk = pop(o.barth); if (bk > 0) { s += G(300, 846, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -2, 3, "#fff", false, 0)) + G(344, 852, bk, E(0, 0, 13, 10, "#f3d9a8", 2.2) + circle(-3, -2, 3, "#fff", false, 0)); if (o.hl === "barth") s += circle(322, 850, 40 + 6 * pulse, "none", false, 3.4).replace('stroke="' + INK + '"', 'stroke="' + ORANGE + '"'); } }
  if (o.hl === "vag") s += op(0.5 + 0.5 * pulse, '<path d="' + smooth(VP) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>');
  if (o.hl === "org") s += op(0.4 + 0.4 * pulse, E(252, 600, 80, 66, "url(#glowO)", 0) + E(318, 490, 120, 100, "url(#glowO)", 0) + E(430, 600, 60, 160, "url(#glowO)", 0));
  // سايل مرطّب: نقط زرقا بتطلع من الجدار وتنزل لحد المدخل
  if (o.fluid > 0) { var fk = clamp(o.fluid); for (var d = 0; d < 7; d++) { var p = wrap(t * 0.35 + d / 7, 0, 1), q2 = along(VP, p), side = d % 2 ? 12 : -12; s += op(fk * Math.min(1, (1 - p) * 4), dropS(q2[0] + side * (1 - p), q2[1], 0.3, FLU)); } s += op(fk * 0.6, '<path d="' + smooth(VP) + '" stroke="' + FLU + '" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>'); }
  if (o.bfluid > 0) for (var e = 0; e < 4; e++) { var bp = wrap(t * 0.6 + e / 4, 0, 1); s += op(o.bfluid * (1 - bp), dropS(e % 2 ? 344 : 300, 846 - bp * 30, 0.24, FLU)); }
  // احتكاك: شرارات حمرا عند المدخل
  if (o.fric > 0) for (var r = 0; r < 5; r++) { var rp = along(VP, 0.55 + r * 0.1), fl = Math.abs(Math.sin(t * 9 + r)); s += op(o.fric * fl, star(rp[0] + (r % 2 ? 22 : -22), rp[1], 9, "#e0424b", t * 90)); }
  if (o.pain > 0) for (var q = 0; q < 3; q++) { var pp = (t * 0.8 + q / 3) % 1; s += op(o.pain * (1 - pp), '<circle cx="' + ENT[0] + '" cy="' + (ENT[1] - 40) + '" r="' + f(40 + pp * 160) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>'); }
  if (o.infl > 0) s += op(o.infl, circle(ENT[0] + 6, ENT[1] - 30, 30 + 8 * pulse, "url(#glowO)", false, 0) + circle(ENT[0] + 6, ENT[1] - 30, 16, "#e0424b", false, 0).replace("<circle", '<circle opacity=".55"'));
  return s;
}
function mix(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }

// قفل
function lock(x, y, s, closed, col) { var sh = closed ? 0 : -22; return G(x, y, s, '<path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-26 ' + f(-10 + sh) + ' L-26 -36 C-26 -70 26 -70 26 -36 L26 ' + f(-10 + (closed ? 0 : -30)) + '" stroke="' + STEEL + '" stroke-width="7" fill="none"/>' + R(-44, -14, 88, 72, col || "#f2c14e", 3, 10) + circle(0, 16, 8, INK, false, 0) + R(-3, 18, 6, 18, INK, 0)); }
// عين من الجنب بتغمض: k نسبة الغمضة
function eyeS(x, y, s, k) { var g = E(0, 0, 90, 56, "#fff", 3), face = E(0, 10, 150, 120, SKINB, 3) + '<path d="M-100 -80 C-50 -120 50 -120 100 -84" stroke="' + HAIRS + '" stroke-width="14" fill="none" stroke-linecap="round"/>'; g += circle(10, 0, 30, "#6a4a32", false, 2.6) + circle(10, 0, 13, INK, false, 0) + circle(18, -8, 6, "#fff", false, 0); var top = -56 + 112 * k; g = clipD("M-90 0 C-50 -60 50 -60 90 0 C50 60 -50 60 -90 0 Z", g + R(-100, -80, 200, 24 + 112 * k, SKINB, 0)) + '<path d="M-90 0 C-50 ' + f(-60 + 120 * k) + ' 50 ' + f(-60 + 120 * k) + ' 90 0" stroke="' + INK + '" stroke-width="4" fill="none"/><path d="M-90 0 C-50 60 50 60 90 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'; for (var i = 0; i < 5; i++) g += line(-50 + i * 25, -46 + 104 * k, -56 + i * 27, -64 + 104 * k, INK, 3); return G(x, y, s, face + g); }
// دماغ من الجنب
function brainS(x, y, s, t, col, glow) { var g = shape("M-110 10 C-130 -60 -70 -120 0 -116 C70 -120 130 -70 120 0 C116 40 80 60 40 56 C20 80 -20 80 -40 60 C-90 66 -104 40 -110 10 Z", col || "#f0c3c0", true, 3); g += '<path d="M-80 -30 c20 -20 40 10 60 -10 c20 -20 40 10 60 -6 M-70 20 c20 -16 40 6 60 -8 c20 -12 40 8 70 -4 M-20 -90 c10 20 -10 40 0 60" stroke="' + INK + '" stroke-width="2.4" fill="none" opacity=".6"/>' + R(10, 50, 26, 60, "#e9b7b3", 2.4, 10); if (glow) g = E(0, -20, 160, 130, "url(#glowO)", 0).replace("<ellipse", '<ellipse opacity="' + f(glow) + '"') + g; return G(x, y, s, g); }
// قلب تشريحي بسيط بينبض
function heartA(x, y, s, t) { var b = 1 + 0.08 * Math.max(0, Math.sin(t * 9)); return G(x, y, s * b, shape("M0 60 C-70 20 -80 -40 -40 -60 C-16 -72 0 -56 0 -40 C0 -56 16 -72 40 -60 C80 -40 70 20 0 60 Z", "#c8323a", true, 3) + '<path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="' + INK + '" stroke-width="10" fill="none"/><path d="M-10 -56 L-10 -90 M14 -54 C14 -80 40 -90 50 -80" stroke="#d96a5a" stroke-width="6" fill="none"/>'); }
// دراع بعضلة
function muscleArm(x, y, s, t, k) { var g = '<path d="M-100 40 L-20 40 L10 -60" stroke="' + INK + '" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-100 40 L-20 40 L10 -60" stroke="' + SKINB + '" stroke-width="38" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + E(-50, 22, 40, 26 + 6 * k, "#c9584e", 2.6) + circle(14, -74, 24, SKINB, false, 2.6); if (k > 0) g += E(-50, 22, 60, 44, "url(#glowO)", 0).replace("<ellipse", '<ellipse opacity="' + f(k * 0.6) + '"'); return G(x, y, s, g); }
// جرس إنذار
function siren(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var on = Math.sin(t * 12) > 0, g = shape("M-40 30 L-40 -10 C-40 -50 40 -50 40 -10 L40 30 Z", on ? "#e0424b" : "#a8262a", false, 3) + R(-56, 30, 112, 22, INK, 0, 4); for (var i = 0; i < 3; i++) g += op(on ? 1 : 0.3, line(-60 - i * 6, -30 - i * 20, -90 - i * 10, -46 - i * 26, ORANGE, 5) + line(60 + i * 6, -30 - i * 20, 90 + i * 10, -46 - i * 26, ORANGE, 5)); return G(x, y, s * k, g); }
// إصبع بيقول لأ
function finger(x, y, s, t) { return G(x, y, s, shape("M-26 60 L-26 -10 C-26 -24 -8 -24 -8 -10 L-8 -90 C-8 -110 14 -110 14 -90 L14 -10 C30 -16 40 -4 38 10 L40 60 Z", SKINB, false, 3), Math.sin(t * 7) * 18); }
// قلب مشروخ
function brokenHeart(x, y, s, t) { return G(x, y, s, heart(0, 0, 3, "#c8323a") + '<path d="M0 -40 L-12 -16 L10 4 L-6 30 L2 54" stroke="' + PAPER + '" stroke-width="7" fill="none"/>', Math.sin(t * 2) * 4); }
// ست صغيرة (أيقونة)
function womanIcon(x, y, s, col) { return G(x, y, s, circle(0, -30, 14, col, false, 2) + shape("M-20 20 L-14 -12 C-10 -18 10 -18 14 -12 L20 20 Z", col, false, 2)); }
// موسّع: أسطوانة بطرف مدوّر
function dilator(x, y, w, h, col) { return R(x - w / 2, y - h, w, h, col, 2.6, w / 2) + R(x - w / 2 - 6, y - 14, w + 12, 14, "#9aa0a6", 2.4, 4); }
// أنبوبة مرطب
function lubeTube(x, y, s, t) { return G(x, y, s, shape("M-50 -140 L50 -140 L40 110 L-40 110 Z", "#e8f2f7", true, 3) + R(-60, -160, 120, 24, "#5b8fb3", 2.6, 4) + R(-18, 110, 36, 34, "#5b8fb3", 2.6, 6) + T("مرطب", 0, -40, 26, INK, 900) + T("طبي", 0, 4, 26, BLUE, 800) + dropS(0, 66, 0.6, FLU), Math.sin(t * 2) * 3); }
// سرنجة
function syringe(x, y, s, rot, push) { push = push || 0; return G(x, y, s, R(-120, -16, 150, 32, "#eef4f7", 2.6, 4) + R(-110, -10, 90 - 60 * push, 20, "#b9a5d9", 0) + R(-150 + 40 * push, -6, 34, 12, STEEL, 2.2) + R(-160 + 40 * push, -22, 12, 44, STEEL, 2.2) + line(30, 0, 92, 0, INK, 3) + line(30, 0, 92, 0, STEEL, 1.6), rot || 0); }
// ورق قديم سيبيا
function oldPaper(x, y, w, h) { return R(x + 6, y + 8, w, h, INK, 0, 6) + R(x, y, w, h, "#e7d3a8", 3, 6) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".25"/>'; }
// دكتور فيكتوري (سيبيا): شنب وبدلة
function oldDoc(x, y, s, t) {
  var g = shape("M-150 260 C-150 140 -110 90 0 90 C110 90 150 140 150 260 Z", "#5a4a3a", true, 3) + shape("M-30 92 L0 170 L30 92 Z", "#f3ead6", false, 2.4) + shape("M-14 100 L14 100 L8 120 L-8 120 Z", INK, false, 0);
  var h = R(-22, 50, 44, 50, "#e9cfae", 2.4, 8) + E(0, 0, 64, 78, "#e9cfae", 2.8) + shape("M-64 -14 C-70 -76 64 -80 64 -14 C50 -50 -50 -50 -64 -14 Z", "#6a5a4a", false, 2.4);
  h += circle(-24, 2, 4.5, INK, false, 0) + circle(24, 2, 4.5, INK, false, 0) + shape("M-40 34 C-20 20 20 20 40 34 C24 40 -24 40 -40 34 Z", "#6a5a4a", false, 2) + shape("M-60 30 C-70 60 -60 110 -30 120 L30 120 C60 110 70 60 60 30 C40 70 -40 70 -60 30 Z", "#8a7a6a", false, 2);
  g += G(0, 0, 1, h, Math.sin(t * 2) * 2);
  return G(x, y, s, g);
}
// فقاعة غامقة (خوف)
function fearCloud(x, y, s, t, k) { if (k <= 0) return ""; var g = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.4; g += circle(Math.cos(a) * 50, Math.sin(a) * 34, 40, "#4a4250", false, 2.4); } g += circle(0, 0, 50, "#4a4250", false, 0) + T("خوف", 0, 12, 34, "#f8f2e4", 900); return G(x, y, s * k, g); }
var FLR = 900;
function roomV(t) { return paper() + R(-600, FLR, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FLR + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLR, 1240, FLR, INK, 3) + R(450, 240, 140, 180, "#dfe9ee", 2.6, 4) + line(520, 240, 520, 420, INK, 2) + line(450, 330, 590, 330, INK, 2) + R(440, 420, 160, 14, WOOD, 2); }

var SEC = [320, 560, 1.0];
// اسم جزء: نقطة على الجزء وخط لكارت فيه الاسم
function lab(px, py, lx, ly, text, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var e = clamp(k * 1.6); return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, lerp(px, lx, e), lerp(py, ly, e), INK, 2) + (k > 0.5 ? tag(text, lx, ly, (k - 0.5) / 0.3, col, sz || 24) : ""); }
// يحط القطاع بحيث نقطة (320, 700) فيه تيجي عند (x, y) بمقاس s
function SECAT(x, y, s, inner) { return G(x, y, s, '<g transform="translate(-320 -700)">' + inner + '</g>'); }

// 0: التشنج المهبلي… ليه في ستات جسمهم بيقفل لوحده أول ما يحاولوا يقربوا من العلاقة الزوجية؟
shot(0, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(230, FLR, 1.25, t, { stand: 1, worry: 1, hand: [40, -250] });
  var cl = u > 2.4;
  s += pbub(450, 620, (u - 1.6) / 0.4, lock(0, 0, 1.3, cl, cl ? ORANGE : "#f2c14e") + (cl ? op(1 - ease((u - 2.4) / 0.5), circle(0, 10, 90, "none", false, 4)) : ""));
  s += tag("التشنج المهبلي", 320, 200, (u - 0.2) / 0.4, ORANGE, 40);
  s += tag("بيقفل لوحده", 450, 790, (u - 2.6) / 0.4, BLUE, 28);
  return s;
});

// 1: طب إزاي الجسم بيقفل من غير ما صاحبته تقرر؟
shot(1, camMove([320, 540, 1.04], [320, 520, 1.1]), function (u, d, t) {
  var s = roomV(t) + mama(230, FLR, 1.25, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += qMark(450, 400, u / 0.4, t, 1.3);
  s += pbub(450, 640, (u - 0.6) / 0.4, lock(0, 0, 1.0, true, ORANGE));
  s += tag("من غير ما تقرر", 330, 200, (u - 0.9) / 0.4, ORANGE, 34);
  return s;
});

// 2: حوالين فتحة المهبل فيه عضلات اسمها عضلات قاع الحوض.
shot(2, camMove([320, 560, 1.0], [320, 680, 1.35]), function (u, d, t) {
  var s = paper() + vsec(t, { hl: u > 1.2 ? "mus" : null });
  s += lab(400, 836, 420, 1010, "عضلات قاع الحوض", OLIVE, ease((u - 1.2) / 0.6), 26);
  s += lab(ENT[0], ENT[1], 180, 930, "فتحة المهبل", BLUE, ease((u - 0.3) / 0.6), 24);
  return s;
});

// 3: العضلات دي شايلة المثانة والرحم والمستقيم زي الشبكة.
shot(3, camMove([320, 600, 1.15], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + vsec(t, { hl: "org", breath: 1 });
  s += lab(252, 600, 150, 420, "المثانة", OLIVE, ease((u - 0.5) / 0.5), 24) + lab(318, 470, 320, 300, "الرحم", OLIVE, ease((u - 0.9) / 0.5), 24) + lab(436, 560, 510, 420, "المستقيم", OLIVE, ease((u - 1.3) / 0.5), 24);
  s += tag("زي الشبكة", 320, 960, (u - 1.9) / 0.4, BLUE, 30);
  // أسهم بتشيل لفوق
  for (var i = 0; i < 3; i++) s += op(ease((u - 1.9) / 0.4), arrow(262 + i * 60, 870, 262 + i * 60, 830 - 6 * Math.sin(t * 3 + i), MUSOK, 5, 1));
  return s;
});

// 4: وفي الطبيعي بتشد وترتخي حسب ما الست عايزة.
shot(4, camMove([320, 700, 1.4], [320, 700, 1.45]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(u * 2.6), s = paper() + vsec(t, { tight: 0.45 * k, mcol: MUSOK });
  s += tag(k > 0.5 ? "بتشد" : "بترتخي", 320, 960, 1, OLIVE, 30);
  s += arrow(200, 900 - 30 * k, 200, 860 - 30 * k, OLIVE, 5, 1) + arrow(440, 860 - 30 * k, 440, 900 - 30 * k, OLIVE, 5, 1);
  s += check(520, 560, (u - 1.2) / 0.4);
  return s;
});

// 5: بس في التشنج المهبلي، العضلات دي بتشد لوحدها فجأة وبقوة.
shot(5, camMove([320, 700, 1.45], [322, 760, 1.7]), function (u, d, t) {
  var k = ease((u - 1.4) / 0.4), s = paper() + vsec(t, { tight: k });
  s += tag("فجأة وبقوة", 320, 520, (u - 1.6) / 0.4, ORANGE, 30);
  s += op(k, warnSign(470, 640, 0.9, t));
  return s;
});

// 6: وأول ما يحصل أي محاولة، الفتحة بتضيق وكأنها اتقفلت.
shot(6, camMove([322, 760, 1.5], [322, 770, 1.6]), function (u, d, t) {
  var s = paper() + vsec(t, { tight: 1, hl: "vag" });
  s += pbub(450, 700, (u - 1.6) / 0.4, lock(0, 0, 0.6, true, ORANGE));
  s += tag("اتقفلت", 250, 920, (u - 1.9) / 0.4, ORANGE, 26);
  return s;
});

// 7: بالظبط زي عينك لما حاجة تقرب منها… بتغمض من غير ما تفكر.
shot(7, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var bx = lerp(640, 470, ease((u - 0.4) / 1.4)), blink = u > 1.7 && u < 2.9 ? 1 : (u > 1.4 && u < 1.7 ? ease((u - 1.4) / 0.3) : (u >= 2.9 ? 1 - ease((u - 2.9) / 0.3) : 0));
  var s = paper() + eyeS(260, 520, 2.0, blink);
  s += circle(bx, 520, 40, "#f2c14e", true, 3) + op(ease((u - 0.4) / 0.4), line(bx + 40, 520, bx + 120, 520, INK, 3, ' stroke-dasharray="8 8"'));
  s += tag("بتغمض لوحدها", 320, 760, (u - 2.0) / 0.4, ORANGE, 32);
  return s;
});

// 8: يعني الست مش رافضة ومش بتمثل… ده رد فعل لا إرادي.
shot(8, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(200, FLR, 1.25, t, { stand: 1, hand: [40, -250] });
  s += pbub(450, 560, (u - 0.4) / 0.4, card(-110, -40, 220, 80) + T("رافضة", 0, 14, 32, INK, 900)) + crossMark(450, 560, 0.8, (u - 0.9) / 0.4);
  s += pbub(450, 690, (u - 1.3) / 0.4, card(-110, -40, 220, 80) + T("بتمثل", 0, 14, 32, INK, 900)) + crossMark(450, 690, 0.8, (u - 1.7) / 0.4);
  s += tag("لا إرادي", 450, 830, (u - 2.4) / 0.4, BLUE, 38);
  return s;
});

// 9: وهنا بييجي دور السوائل.
shot(9, camMove([320, 540, 1.0], [320, 530, 1.1]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 480, u / 0.4, dropS(0, 0, 3.2 + 0.1 * Math.sin(t * 4), FLU));
  for (var i = 0; i < 5; i++) { var p = wrap(t * 0.5 + i / 5, 0, 1); s += op(ease(u / 0.4) * (1 - p), dropS(180 + i * 70, 300 + p * 200, 0.5, FLU)); }
  s += tag("السوائل", 320, 720, (u - 0.4) / 0.4, BLUE, 40);
  return s;
});

// 10: في الطبيعي، لما الست تكون مرتاحة، جدار المهبل بيفرز سايل مرطّب.
shot(10, camMove([330, 650, 1.25], [340, 700, 1.4]), function (u, d, t) {
  var s = paper() + vsec(t, { fluid: ease((u - 1.0) / 0.8), mcol: MUSOK, breath: 1 });
  s += pbub(220, 400, (u - 0.1) / 0.4, card(-80, -40, 160, 80) + T("مرتاحة", 0, 14, 28, OLIVE, 900) + heart(60, -40, 0.6, OLIVE));
  s += lab(352, 720, 470, 520, "سايل مرطّب", BLUE, ease((u - 1.6) / 0.6), 24);
  return s;
});

// 11: وفيه غدتين صغيرين جنب الفتحة اسمهم غدد بارثولين بيساعدوا في الترطيب.
shot(11, camMove([330, 740, 1.4], [322, 790, 1.7]), function (u, d, t) {
  var s = paper() + vsec(t, { fluid: 0.6, barth: (u - 0.4) / 0.4, hl: "barth", bfluid: ease((u - 2.0) / 0.5), mcol: MUSOK });
  s += lab(300, 846, 250, 640, "غدد بارثولين", BLUE, ease((u - 1.0) / 0.6), 22);
  return s;
});

// 12: السايل ده بيقلل الاحتكاك وبيخلي العضلات ترتخي بسهولة.
shot(12, camMove([320, 720, 1.5], [320, 700, 1.4]), function (u, d, t) {
  var s = paper() + vsec(t, { fluid: 1, mcol: MUSOK, breath: 1 });
  s += pbub(440, 560, (u - 0.6) / 0.4, card(-90, -38, 180, 76) + T("احتكاك ↓", 0, 12, 26, BLUE, 900));
  s += tag("ترتخي", 200, 960, (u - 1.8) / 0.4, OLIVE, 28);
  return s;
});

// 13: لكن الخوف بيشغّل في الجسم وضع الطوارئ.
shot(13, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = roomV(t) + mama(200, FLR, 1.25, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += fearCloud(400, 230, 0.8, t, pop((u - 0.2) / 0.4));
  s += siren(450, 520, 1.1, t, (u - 1.0) / 0.4);
  s += tag("وضع الطوارئ", 450, 690, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});

// 14: والدم بيروح للقلب والعضلات الكبيرة، والترطيب بيقل أو يقف خالص.
shot(14, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), sw = ease((u - 2.6) / 0.5);
  s += op(1 - sw, heartA(200, 420, 1.1, t) + muscleArm(470, 440, 1.0, t, 1));
  for (var i = 0; i < 4; i++) { var p = wrap(t * 0.8 + i / 4, 0, 1); s += op((1 - sw) * ease(u / 0.4), circle(lerp(320, i % 2 ? 210 : 460, p), lerp(800, 440, p), 10, "#c8323a", false, 2)); }
  s += op(1 - sw, tag("للقلب والعضلات", 320, 640, (u - 0.6) / 0.4, BLUE, 30));
  s += op(sw, SECAT(320, 600, 1.4, vsec(t, { fluid: 1 - ease((u - 3.0) / 1.6) })));
  s += op(sw, tag("الترطيب بيقل", 320, 300, (u - 3.0) / 0.4, ORANGE, 30));
  return s;
});

// 15: فيحصل جفاف، والجفاف معناه احتكاك ووجع أكتر.
shot(15, camMove([322, 740, 1.45], [322, 760, 1.6]), function (u, d, t) {
  var s = paper() + vsec(t, { dry: ease(u / 0.8), fric: ease((u - 1.4) / 0.4), pain: ease((u - 2.2) / 0.4), tight: 0.4 });
  s += tag("جفاف", 210, 520, (u - 0.3) / 0.4, ORANGE, 26) + tag("احتكاك ووجع", 400, 600, (u - 1.6) / 0.4, ORANGE, 24);
  return s;
});

// 16: والوجع بيخلي العضلات تشد أكتر.
shot(16, camMove([320, 730, 1.4], [322, 760, 1.6]), function (u, d, t) {
  var k = lerp(0.4, 1, ease((u - 0.6) / 1.2)), s = paper() + vsec(t, { dry: 1, pain: 1, tight: k });
  s += tag("بتشد أكتر", 320, 640, (u - 1.0) / 0.4, ORANGE, 26);
  return s;
});

// 17: وتدخل في دايرة: خوف، فجفاف وشد، فوجع، فخوف أكبر.
shot(17, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper(), cx = 320, cy = 540, r = 165, W = [["خوف", -90, ORANGE, 0.8], ["جفاف وشد", 0, BLUE, 1.5], ["وجع", 90, ORANGE, 2.3], ["خوف أكبر", 180, "#a8262a", 2.9]];
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="12 10" transform="rotate(' + f(t * 20) + ' ' + cx + ' ' + cy + ')"/>';
  for (var i = 0; i < 4; i++) { var a = W[i][1] * Math.PI / 180, a2 = (W[i][1] + 60) * Math.PI / 180; s += op(ease((u - W[i][3] - 0.3) / 0.4), arrow(cx + Math.cos(a + 0.4) * r, cy + Math.sin(a + 0.4) * r, cx + Math.cos(a2) * r, cy + Math.sin(a2) * r, ORANGE, 6, 1)); s += tag(W[i][0], cx + Math.cos(a) * r, cy + Math.sin(a) * r, (u - W[i][3]) / 0.4, W[i][2], 32); }
  s += op(ease((u - 0.4) / 0.4), circle(cx, cy, 34 + 4 * Math.sin(t * 5), "#e0424b", false, 3));
  return s;
});

// 18: وأغلب الأسباب بتبدأ من الدماغ، مش من المهبل.
shot(18, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper() + brainS(320, 330, 1.3, t, null, 0.6 + 0.4 * Math.sin(t * 4));
  s += lab(320, 300, 320, 160, "الدماغ", BLUE, ease((u - 0.6) / 0.5), 30);
  s += op(ease((u - 1.0) / 0.5), waveRay(330, 460, 330, 760, t, ORANGE, 12, 60, 1, 4));
  s += pbub(330, 840, (u - 1.6) / 0.4, card(-110, -40, 220, 80) + T("المهبل", 0, 14, 30, INK, 900)) + crossMark(330, 840, 0.6, (u - 2.0) / 0.4);
  return s;
});

// 19: كلام سمعته وهي صغيرة إن الليلة الأولى وجع ودم وعذاب.
shot(19, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(180, FLR, 1.2, t, { stand: 1, worry: 1, hand: [40, -250] });
  s += pbub(430, 380, (u - 0.2) / 0.4, '<path d="M-150 -110 C-170 -170 -60 -190 0 -160 C60 -200 170 -170 150 -100 C190 -60 160 40 100 40 C60 80 -60 80 -90 40 C-170 50 -190 -60 -150 -110 Z" fill="' + SEPIA + '" stroke="' + INK + '" stroke-width="3"/>' + circle(-150, 70, 14, SEPIA, false, 2.4) + circle(-180, 110, 8, SEPIA, false, 2));
  var W = [["وجع", -70, -90, 1.6], ["دم", 60, -100, 2.2], ["عذاب", 0, -20, 2.8]];
  for (var i = 0; i < 3; i++) s += pbub(430 + W[i][1] + Math.sin(t * 2 + i) * 6, 380 + W[i][2], (u - W[i][3]) / 0.3, T(W[i][0], 0, 12, 40, i === 1 ? "#a8262a" : ORANGE, 900));
  s += pbub(430, 600, (u - 0.6) / 0.4, T("كلام سمعته وهي صغيرة", 0, 0, 22, GREY, 800));
  return s;
});

// 20: أو تربية خلت الموضوع عيب، أو تجربة مؤلمة قبل كده.
shot(20, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(190, 440, (u - 0.2) / 0.4, finger(0, 0, 1.6, t)) + tag("عيب", 190, 640, (u - 0.8) / 0.4, ORANGE, 34);
  s += pbub(450, 440, (u - 1.6) / 0.4, brokenHeart(0, 0, 1.2, t)) + tag("تجربة مؤلمة", 450, 640, (u - 2.0) / 0.4, ORANGE, 28);
  return s;
});

// 21: وأحيانًا السبب عضوي زي التهاب بيعمل وجع.
shot(21, camMove([322, 730, 1.4], [322, 760, 1.6]), function (u, d, t) {
  var s = paper() + vsec(t, { infl: ease((u - 0.6) / 0.5), pain: ease((u - 1.6) / 0.4) });
  s += lab(ENT[0] + 6, ENT[1] - 30, 430, 680, "التهاب", ORANGE, ease((u - 1.0) / 0.5), 22);
  return s;
});

// 22: ودراسات بتقول إنها بتصيب ما بين واحد وستة في المية من الستات.
shot(22, camMove([320, 540, 1.0], [320, 530, 1.04]), function (u, d, t) {
  var s = paper(), n = counter(u, 1.4, 2.4, 1, 6);
  for (var i = 0; i < 100; i++) { var cx = 95 + (i % 10) * 50, cy = 300 + Math.floor(i / 10) * 56, hl = i < n && u > 1.0; s += op(ease((u - i * 0.006) / 0.3), womanIcon(cx, cy, 0.8, hl ? ORANGE : PUTTY)); }
  s += numBox("من ١ لـ " + ar(n) + " في المية", 320, 200, (u - 1.0) / 0.4, 34);
  return s;
});

// 23: والغشاء ملوش ذنب، ده غشاء رقيق ومش هو اللي بيقفل.
shot(23, camMove([322, 760, 1.5], [322, 780, 1.7]), function (u, d, t) {
  var s = paper() + vsec(t, { hl: "hym", tight: 0.8 });
  s += lab(ENT[0] + 2, ENT[1] - 12, 430, 640, "الغشاء", OLIVE, ease((u - 0.3) / 0.5), 24);
  s += tag("رقيق", 220, 560, (u - 1.4) / 0.4, OLIVE, 26) + tag("مش هو اللي بيقفل", 320, 1000, (u - 2.2) / 0.4, ORANGE, 24);
  return s;
});

// 24: والخبر الحلو إن أغلب الحالات بتتعالج تمامًا.
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var s = roomV(t) + mama(200, FLR, 1.25, t, { stand: 1, smile: 1, hand: [40, -250] });
  s += check(460, 420, (u - 0.6) / 0.4).replace(/<g /, '<g ') + sparkle(460, 420, t, ease((u - 0.8) / 0.4), 6, 110);
  s += tag("بتتعالج", 460, 600, (u - 1.4) / 0.4, OLIVE, 34);
  return s;
});

// 25: العلاج بيبدأ بالفهم، وجلسات نفسية تفك الخوف.
shot(25, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = roomV(t) + mama(170, FLR, 1.15, t, { stand: 1, hand: [40, -250] }) + doctorF(470, 600, 0.95, t, { nod: 1 });
  var br = ease((u - 1.8) / 0.6);
  s += op(1 - br, fearCloud(200, 230, 0.9, t, pop((u - 0.2) / 0.4)));
  if (br > 0 && br < 1) for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - br, circle(200 + Math.cos(a) * 90 * br, 230 + Math.sin(a) * 70 * br, 16, "#4a4250", false, 2)); }
  s += tag("فهم", 200, 230, (u - 2.2) / 0.4, OLIVE, 32) + tag("جلسات نفسية", 470, 260, (u - 1.0) / 0.4, BLUE, 26);
  return s;
});

// 26: وعلاج طبيعي لقاع الحوض يعلّم العضلة إزاي ترتاح.
shot(26, camMove([320, 700, 1.4], [320, 720, 1.5]), function (u, d, t) {
  var k = lerp(1, 0, ease((u - 0.4) / 2)), s = paper() + vsec(t, { tight: k, mcol: k < 0.5 ? MUSOK : null, breath: k < 0.3, hl: "mus" });
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op((1 - k) * (1 - p), '<path d="M' + f(200 + p * 30) + ' ' + f(980 - p * 40) + ' q40 -20 80 0 t80 0 t80 0" stroke="' + BLUE + '" stroke-width="4" fill="none"/>'); }
  s += tag("علاج طبيعي", 320, 520, (u - 0.3) / 0.4, BLUE, 28) + tag("ترتاح", 420, 640, (u - 2.2) / 0.4, OLIVE, 26);
  return s;
});

// 27: وموسّعات بمقاسات صغيرة بتكبر خطوة خطوة مع الوقت.
shot(27, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + line(60, 720, 580, 720, INK, 3);
  for (var i = 0; i < 5; i++) { var k = pop((u - 0.3 - i * 0.45) / 0.35); if (k <= 0) continue; var w = 34 + i * 12, h = 160 + i * 50, x = 110 + i * 105; s += G(x, 720, k, dilator(0, 0, w, h, ["#cfe3d3", "#b8d9c0", "#a9cfe0", "#c9b8e2", "#f0c6cc"][i])) + check(x, 790, (u - 0.6 - i * 0.45) / 0.3).replace(/scale\(([\d.]+)\)/, function (m, a) { return "scale(" + (a * 0.5) + ")"; }); }
  s += tag("خطوة خطوة", 320, 300, (u - 2.4) / 0.4, OLIVE, 32);
  return s;
});

// 28: وكمان مرطب طبي بيعوّض نقص السوائل ويقلل الوجع.
shot(28, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var s = paper() + pbub(200, 500, u / 0.4, lubeTube(0, 0, 1.3, t));
  s += op(ease((u - 1.0) / 0.4), SECAT(440, 540, 0.72, vsec(t, { fluid: 1, mcol: MUSOK })));
  s += tag("بيعوّض السوائل", 320, 860, (u - 1.4) / 0.4, BLUE, 28);
  return s;
});

// 29: وفي الحالات الصعبة ممكن حقن بوتوكس ترخّي العضلة.
shot(29, camMove([320, 740, 1.5], [320, 760, 1.6]), function (u, d, t) {
  var inj = ease((u - 0.8) / 0.5), k = lerp(1, 0.1, ease((u - 1.4) / 1.0)), s = paper() + vsec(t, { tight: k, mcol: k < 0.5 ? MUSOK : null });
  s += op(ease(u / 0.3), syringe(lerp(200, 230, inj), 900, 0.9, -30, ease((u - 1.2) / 0.5)));
  s += tag("بوتوكس", 230, 600, (u - 0.4) / 0.4, BLUE, 26) + tag("بترتخي", 420, 640, (u - 1.8) / 0.4, OLIVE, 26);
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
shot(32, camMove([320, 540, 1.0], [320, 530, 1.04]), function (u, d, t) {
  var sw = ease((u - 2.4) / 0.5), s = paper();
  s += op(1 - sw, oldPaper(120, 300, 400, 420) + G(320, 510, 2.4, scalpelS(0, 0), -20 + Math.sin(t * 3) * 4) + crossMark(320, 510, 1.1, (u - 1.2) / 0.4));
  s += op(sw, SECAT(320, 620, 1.3, vsec(t, { mcol: MUSOK, breath: 1 })) + heart(220, 950 + Math.sin(t * 3) * 5, 1.4, OLIVE) + tag("تتطمن", 380, 950, (u - 3.0) / 0.4, OLIVE, 34));
  return s;
});
function scalpelS(x, y) { return G(x, y, 1, R(-90, -9, 110, 18, STEEL, 2.4, 6) + shape("M20 -9 L70 -9 C84 -4 84 6 70 9 L20 9 Z", "#e9eef2", false, 2.4)); }

// 33: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، وعلامة لايك بتنط، والإيد بتدوس «متابعة»
shot(33, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
