// الرافعة البرجية إزاي بتتركب: مشهد لكل سطر (0 لـ21). العالم 640×922، الأرض عند GY.
var GY = 820, MX = 410, SEC = 70, MW = 56;
function slab(x) { return R(x - 60, GY - 14, 120, 14, CONC, 2) + '<rect x="' + f(x - 60) + '" y="' + f(GY - 14) + '" width="120" height="14" fill="url(#hatch)"/>'; }
function siteBg(t) { return paper() + ground(GY, t); }
function walkers(t, y) { var s = ""; for (var i = 0; i < 3; i++) { var x = ((t * 28 * (i % 2 ? 1 : -1) + i * 260) % 900 + 900) % 900 - 130; s += worker(x, y || GY, 1.05, t * 3, { flip: i % 2 === 0, shirt: i === 1 ? TERRA : SHIRT }); } return s; }
function slew(t, a, sp) { return Math.cos(Math.sin(t * (sp || 0.45)) * (a || 0.6)); }
// رافعة كاملة: n قطع صاري، والراس فوقها (gap فراغ زيادة بين الصاري والراس)
function tower(x, n, t, o, gap) { var top = GY - 14 - n * SEC - (gap || 0); return mast(x, GY - 14, n, MW, SEC) + craneTop(x, top, o, t); }

// 0: برج بيتبني والرافعة فوقه وأعلى منه
shot(0, camMove([360, 610, 1.0], [400, 380, 1.02]), function (u, d, t) {
  return siteBg(t) + building(30, GY, 280, 7, 72, t) + slab(MX) + tower(MX, 9, t, { s: slew(t), tr: 0.35 + 0.25 * Math.sin(t * 0.5), hook: 170, load: loadSec() }) + walkers(t);
});
// 1: طب إزاي ركّبوها؟ القطع متفككة وطايرة
shot(1, camPush(320, 470, 1.0, 1.12), function (u, d, t) {
  var b = function (i) { return Math.sin(t * 1.6 + i) * 10; }, k = ease(u / 0.8), s = paper();
  s += '<g opacity="' + f(k) + '">' + mastSec(160, 420 + b(1), MW, SEC) + mastSec(470, 640 + b(2), MW, SEC) + mastSec(250, 700 + b(3), MW, SEC);
  s += '<g transform="rotate(-8 300 260)">' + members(latH(180, 460, 250 + b(4), 276 + b(4), 26), 3.2) + '</g>';
  s += R(420, 330 + b(5), 50, 44, BONE, 2, 4) + R(436, 337 + b(5), 28, 22, "#9fb3c2", 1.4, 2);
  for (var i = 0; i < 3; i++) s += R(110 + i * 8, 560 + i * 22 + b(6), 56, 20, CONC, 1.8) + '<rect x="' + f(110 + i * 8) + '" y="' + f(560 + i * 22 + b(6)) + '" width="56" height="20" fill="url(#hatch)"/>';
  s += '</g>';
  return s + '<g transform="translate(320 480) scale(' + f(pop(u - 0.4)) + ')">' + circle(0, 0, 62, "#f6f0e2", false, 3) + T("؟", 0, 34, 96, TERRA, 900) + '</g>';
});
// 2: البداية تحت الأرض: قاعدة خرسانة بتتصب
shot(2, camMove([320, 420, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var gy = 420, fill = ease((u - 0.4) / (d - 0.6));
  var s = paper() + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="#e3d6bb"/><rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#soilDots)"/>';
  s += '<path d="M-600 ' + gy + ' H160 L190 ' + (gy + 30) + ' V' + (gy + 230) + ' H450 V' + (gy + 30) + ' L480 ' + gy + ' H1240" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  s += footing(320, gy + 120, 260, 110, fill, t);
  s += concreteMixer(560, gy, t) + '<path d="M' + f(500) + ' ' + f(gy - 50) + ' L430 ' + f(gy + 20) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M500 ' + f(gy - 50) + ' L430 ' + f(gy + 20) + '" stroke="#7b6f5f" stroke-width="6" stroke-linecap="round"/>';
  for (var i = 0; i < 6; i++) { var p = ((t * 1.4 + i / 6) % 1); s += circle(lerp(430, 360, p), lerp(gy + 20, gy + 120 + 110 * (1 - fill), p), 6, CONC, false, 1.4); }
  s += worker(110, gy, 1.1, t, { arm: 1.2 });
  return s + label(260, gy + 200, 170, gy + 300, "قاعدة خرسانة", TERRA, ease((u - 0.8) / 0.8), 24);
});
// 3: مسامير حديد بتتدفن جوه الخرسانة
shot(3, camPush(320, 520, 1.05, 1.18), function (u, d, t) {
  var gy = 420, s = paper() + '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="#e3d6bb"/><rect x="-600" y="' + gy + '" width="1840" height="900" fill="url(#soilDots)"/><path d="M-600 ' + gy + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += footing(320, gy + 40, 300, 200, 1, t);
  for (var i = 0; i < 4; i++) { var k = ease((u - 0.3 - i * 0.45) / 0.5), x = 220 + i * 62; s += '<g transform="translate(0 ' + f((1 - k) * -260) + ')" opacity="' + f(clamp(k * 3)) + '">' + anchorBolt(x, gy + 40 - 12, 150, 1) + '</g>'; }
  s += label(220, gy + 80, 110, gy - 120, "مسامير حديد", TERRA, ease((u - 1.4) / 0.8), 24);
  return s + inset(500, 220, 90, '<rect x="-120" y="-10" width="240" height="140" fill="' + CONC + '"/><rect x="-120" y="-10" width="240" height="140" fill="url(#hatch)"/><path d="M-120 -10 H120" stroke="' + INK + '" stroke-width="2"/>' + anchorBolt(-10, 4, 120, 1) + arrow(-10, -80, -10, -40, TERRA, 4, ease((u - 1) / 0.6)), (u - 1.6) / 0.5);
});
// 4: الخرسانة نشفت، والرافعة المتحركة داخلة الموقع
shot(4, camPan(260, 380, 640, 1.08), function (u, d, t) {
  var x = lerp(-260, 140, ease(u / (d * 0.75))), s = siteBg(t) + slab(MX);
  for (var i = 0; i < 4; i++) s += anchorBolt(MX - 36 + i * 24, GY - 14, 40, 1);
  s += mobileCrane(x, GY, 58, 330, 60, t);
  s += worker(560, GY, 1.1, t, { arm: 2.4 });
  return s + label(x + 60, GY - 90, x + 250, GY - 220, "رافعة متحركة", TERRA, ease((u - 1.2) / 0.8), 24);
});
// 5: قطعة الصاري: مكعب حديد شبكي طوله حوالي ستة متر
shot(5, camPush(320, 470, 1.0, 1.1), function (u, d, t) {
  var s = paper() + '<g transform="translate(320 470) scale(2.6) translate(-320 -470)">' + mastSec(320, 540, MW, SEC, CR, Math.sin(t * 3) > 0.3) + '</g>';
  var k = ease((u - 1.2) / 1.2);
  s += '<path d="M440 ' + f(652 - 182 * k) + ' V652 M425 652 H455 M425 ' + f(652 - 182 * k * 2 / 2 - 0) + ' H455" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M440 470 V' + f(470 - 182 * k) + ' M425 ' + f(470 - 182 * k) + ' H455" stroke="' + INK + '" stroke-width="2"/>';
  s += numBox("≈ ٦ متر", 530, 478, (u - 2.2) / 0.5, 24);
  return s + label(250, 360, 120, 230, "قطعة صاري", TERRA, ease((u - 0.4) / 0.8), 26);
});
// 6: الرافعة المتحركة بتحط القطع فوق بعض، والعمال بيربطوها بمسامير
shot(6, camMove([330, 560, 1.05], [360, 520, 1.15]), function (u, d, t) {
  var k = ease((u - 0.3) / (d * 0.55)), hook = lerp(40, 236, k), s = siteBg(t) + slab(MX) + mast(MX, GY - 14, 2, MW, SEC);
  s += mobileCrane(140, GY, 66, 320, hook, t, loadSec());
  var yTop = GY - 14 - 2 * SEC;
  s += worker(MX - 70, yTop + 2, 0.9, t, { arm: 1.6 }) + R(MX - 120, yTop, 90, 5, "#7b6f5f", 1.4);
  if (k > 0.95) s += ring(MX - 26, yTop - 2, 16, t, ease((u - d * 0.7) / 0.4));
  return s + label(MX - 28, yTop, 520, yTop - 150, "مسامير", TERRA, ease((u - d * 0.6) / 0.6), 24);
});
// 7: الراس اللي بتلف وكابينة السواق
shot(7, camMove([400, 520, 1.15], [420, 520, 1.3]), function (u, d, t) {
  var n = 4, top = GY - 14 - n * SEC, k = ease((u - 0.2) / (d * 0.5)), off = (1 - k) * -150;
  var s = siteBg(t) + slab(MX) + mast(MX, GY - 14, n, MW, SEC) + mobileCrane(80, GY, 70, 380, 50 + k * 30, t);
  s += '<g transform="translate(0 ' + f(off) + ')">' + craneTop(MX, top, { parts: { ring: 1, cab: 1 } }, t) + '</g>';
  s += '<path d="M' + f(MX) + ' ' + f(top - 22 + off) + ' L' + f(80 + 30 + Math.cos(1.22) * 380) + ' ' + f(GY - 66 - Math.sin(1.22) * 380 + 50 + k * 30) + '" stroke="' + INK + '" stroke-width="1.4" opacity=".6"/>';
  s += label(MX - 30, top - 8, 230, top - 130, "الراس اللي بتلف", TERRA, ease((u - d * 0.5) / 0.6), 22);
  return s + label(MX + 50, top - 40, 560, top - 160, "الكابينة", TERRA, ease((u - d * 0.65) / 0.6), 22);
});
// 8: الدراع القصير ورا وعليه بلوكات خرسانة (عشرين طن)
shot(8, camMove([380, 480, 1.25], [330, 500, 1.35]), function (u, d, t) {
  var n = 4, top = GY - 14 - n * SEC, cw = Math.min(4, Math.floor(clamp((u - 0.8) / (d * 0.6)) * 4.99));
  var s = siteBg(t) + slab(MX) + mast(MX, GY - 14, n, MW, SEC) + craneTop(MX, top, { cw: cw, parts: { ring: 1, cab: 1, cj: 1, cw: 1 } }, t);
  if (cw < 4) { var dy = ((u * 1.6) % 1); s += R(MX - 26 - 130 + 4, lerp(top - 220, top - 18 + 2 + cw * 17, ease(dy)), 40, 16, CONC, 1.6); }
  s += label(MX - 120, top - 18, 170, top - 170, "الدراع القصير", TERRA, ease((u - 0.3) / 0.6), 22);
  return s + numBox("٢٠ طن", 210, top + 130, (u - d * 0.6) / 0.5, 24);
});
// 9: الدراع الطويل قدام، ممكن يوصل ستين متر
shot(9, camMove([420, 470, 1.0], [520, 470, 0.92]), function (u, d, t) {
  var n = 4, top = GY - 14 - n * SEC, JL = lerp(40, 360, ease((u - 0.2) / (d * 0.6)));
  var s = siteBg(t) + slab(MX) + mast(MX, GY - 14, n, MW, SEC) + craneTop(MX, top, { jib: JL, tr: 0.2, hook: 60 }, t);
  var k = ease((u - d * 0.6) / 0.6), x0 = MX + 26, x1 = MX + 26 + 360;
  if (k > 0) s += '<path d="M' + f(x0) + ' ' + f(top - 150) + ' H' + f(lerp(x0, x1, k)) + ' M' + f(x0) + ' ' + f(top - 162) + ' v24 M' + f(lerp(x0, x1, k)) + ' ' + f(top - 162) + ' v24" stroke="' + INK + '" stroke-width="2"/>';
  return s + numBox("٦٠ متر", (x0 + x1) / 2, top - 182, (u - d * 0.75) / 0.5, 24);
});
// 10: البلوكات بتوازن الحمل زي الشقلباظ
shot(10, camPush(320, 470, 1.0, 1.08), function (u, d, t) {
  var lean = 0.6 * Math.sin(t * 2.2) * (1 - ease(u / (d * 0.7))), s = paper() + ground(700, t), a = lean * 12 * Math.PI / 180;
  s += seesaw(320, 652, 460, lean, t);
  var yl = 642 - Math.tan(a) * -190, yr = 642 - Math.tan(a) * 190;
  for (var i = 0; i < 3; i++) s += '<g transform="rotate(' + f(lean * 12) + ' 320 652)">' + R(110, 620 - i * 22, 70, 20, CONC, 1.8) + '<rect x="110" y="' + f(620 - i * 22) + '" width="70" height="20" fill="url(#hatch)"/></g>';
  s += '<g transform="rotate(' + f(lean * 12) + ' 320 652)">' + mastSec(500, 642, 50, 62) + '</g>';
  s += T("البلوكات", 145, 520, 22, INK, 800) + T("الحمل", 500, 520, 22, INK, 800);
  s += '<g opacity=".35" transform="translate(0 -40)">' + craneTop(320, 300, { jib: 260, cj: 140, tr: 0.7, hook: 60 }, t) + '</g>';
  return s + arrow(145, 360, 145, 440, TERRA, 4, ease((u - 0.6) / 0.5)) + arrow(500, 360, 500, 440, TERRA, 4, ease((u - 0.9) / 0.5));
});
// 11: كل ده في يومين أو تلاتة
shot(11, camPush(320, 470, 1.0, 1.1), function (u, d, t) {
  var s = siteBg(t) + '<g opacity=".55">' + slab(MX + 60) + tower(MX + 60, 4, t, { s: slew(t, 0.4), tr: 0.5, hook: 120 }) + '</g>';
  var page = Math.min(2, Math.floor(u / (d / 3))), nums = ["١", "٢", "٣"];
  s += calPage(200, 400, "يوم " + nums[page], (u - page * d / 3) / 0.4);
  return s;
});
// 12: العمارة بتطلع لفوق... والرافعة هتطول إزاي؟
shot(12, camMove([330, 560, 1.0], [360, 400, 1.0]), function (u, d, t) {
  var fl = 3 + Math.floor(ease(u / (d * 0.8)) * 5.99), s = siteBg(t) + building(30, GY, 280, fl, 72, t) + slab(MX) + tower(MX, 6, t, { s: slew(t, 0.5), tr: 0.3, hook: 90 });
  return s + '<g transform="translate(330 120) scale(' + f(pop(u - d * 0.6)) + ')">' + pill("هتطول إزاي؟", 0, 0, true, 26) + '</g>';
});
// 13: المفاجأة: الرافعة بتركّب نفسها بنفسها
shot(13, camPush(MX + 60, 330, 1.05, 1.25), function (u, d, t) {
  var top = GY - 14 - 6 * SEC, s = siteBg(t) + building(30, GY, 280, 7, 72, t) + slab(MX) + tower(MX, 6, t, { s: 1, tr: 0.12, hook: 70, load: loadSec() });
  s += ring(MX, top - 40, 120, t, ease((u - 0.3) / 0.8));
  return s + '<g transform="translate(' + f(MX + 40) + ' 110) scale(' + f(pop(u - 0.8)) + ')">' + pill("بنفسها!", 0, 0, true, 28) + '</g>';
});
// 14: برواز التسلق ومكبس هيدروليك
shot(14, camMove([MX, 400, 1.6], [MX + 20, 380, 1.9]), function (u, d, t) {
  var n = 6, top = GY - 14 - n * SEC, s = siteBg(t) + slab(MX) + mast(MX, GY - 14, n, MW, SEC);
  s += climbFrame(MX, top + SEC, MW, SEC + 50, 0.15 + 0.08 * Math.sin(t * 3), t) + craneTop(MX, top - 50, { jib: 330, tr: 0.2, hook: 60 }, t) + mast(MX, top, 0, MW, SEC);
  s += mastSec(MX, top, MW, 50);
  s += label(MX - 40, top + 30, MX - 190, top + 120, "برواز التسلق", TERRA, ease((u - 0.4) / 0.7), 20);
  return s + label(MX + 56, top + 20, MX + 200, top + 150, "مكبس هيدروليك", TERRA, ease((u - 1.6) / 0.7), 20);
});
// الحالة المشتركة لمشاهد التسلق
function climbScene(t, gap, ext, o) { var n = 6, top = GY - 14 - n * SEC; return slab(MX) + mast(MX, GY - 14, n, MW, SEC) + climbFrame(MX, top + SEC, MW, SEC + 50, ext, t) + mastSec(MX, top, MW, 50) + craneTop(MX, top - 50 - gap, o, t); }
// 15: بتشيل قطعة جديدة بالخطاف عشان تبقى متوازنة
shot(15, camMove([MX + 80, 420, 1.2], [MX + 60, 380, 1.3]), function (u, d, t) {
  var top = GY - 14 - 6 * SEC - 50, k = ease((u - 0.3) / (d * 0.6)), hook = lerp(GY - top + 0, 180, k);
  var s = siteBg(t) + building(-160, GY, 280, 7, 72, t) + climbScene(t, 0, 0.1, { tr: 0.18, hook: hook - 30, load: loadSec() });
  s += '<g transform="translate(' + f(MX - 150) + ' 130) scale(' + f(pop(u - d * 0.65)) + ')">' + seesaw(0, 0, 150, 0, t) + '</g>';
  return s + label(MX - 140, 140, MX - 170, 260, "متوازنة", TERRA, ease((u - d * 0.7) / 0.5), 22);
});
// 16: المكبس بيزق الراس ستة متر ويفضل فراغ
shot(16, camMove([MX, 360, 1.5], [MX, 320, 1.55]), function (u, d, t) {
  var k = ease((u - 0.3) / (d * 0.6)), gap = SEC * k, top = GY - 14 - 6 * SEC - 50;
  var s = siteBg(t) + climbScene(t, gap, 0.1 + 0.9 * k, { tr: 0.18, hook: 150, load: loadSec() });
  if (k > 0.2) s += '<rect x="' + f(MX - MW / 2 - 4) + '" y="' + f(top - gap) + '" width="' + f(MW + 8) + '" height="' + f(gap) + '" fill="#f3d9a0" opacity=".5" stroke="' + TERRA + '" stroke-width="2.4" stroke-dasharray="7 5"/>';
  s += arrow(MX + 120, top + 40, MX + 120, top - 60, TERRA, 5, ease((u - 0.2) / 0.6));
  s += label(MX - 30, top - gap / 2, MX - 170, top - 20, "فراغ", TERRA, ease((u - d * 0.7) / 0.5), 24);
  return s + numBox("٦ متر", MX + 170, top - 100, (u - d * 0.55) / 0.5, 20);
});
// 17: بتزحلق القطعة الجديدة في الفراغ، والعمال بيربطوها
shot(17, camMove([MX + 40, 330, 1.5], [MX, 320, 1.6]), function (u, d, t) {
  var gap = SEC, top = GY - 14 - 6 * SEC - 50, k = ease((u - 0.2) / (d * 0.5)), sx = lerp(MX + 150, MX, k);
  var s = siteBg(t) + climbScene(t, gap, 1, { tr: lerp(0.35, 0.06, k), hook: 30 });
  s += mastSec(sx, top, MW, SEC, CR, k > 0.95 && Math.sin(t * 6) > 0) + R(sx - MW / 2 - 6, top - 6, MW + 12, 6, CRD, 1.4);
  s += worker(MX - 70, top + 10, 0.85, t, { arm: 1.4 + 0.3 * Math.sin(t * 6) }) + R(MX - 110, top + 10, 70, 5, "#7b6f5f", 1.4);
  return s + label(sx + 20, top - 20, MX + 40, top + 240, "قطعة جديدة", TERRA, ease((u - 0.3) / 0.6), 18);
});
// 18: تكرار: قطعة ورا قطعة لحد الطول المطلوب
shot(18, function (u, d) { var k = ease(u / d); return [MX - 20, lerp(500, 380, k), lerp(1.0, 0.72, k)]; }, function (u, d, t) {
  var n = 6 + Math.floor(ease(u / (d * 0.85)) * 4.99), fl = 7 + Math.floor(ease(u / (d * 0.85)) * 3.99);
  var s = siteBg(t) + building(30, GY, 280, fl, 72, t) + slab(MX) + tower(MX, n, t, { tr: 0.15, hook: 40 });
  var yt = GY - 14 - n * SEC; s += '<rect x="' + f(MX - MW / 2 - 2) + '" y="' + f(yt) + '" width="' + f(MW + 4) + '" height="' + SEC + '" fill="#f3d9a0" opacity="' + f(0.6 * (0.5 + 0.5 * Math.sin(t * 8))) + '"/>';
  return s + T("+" + (n - 6), MX + 90, yt + 46, 30, TERRA, 900);
});
// 19: بيربطوها في العمارة بدراعات حديد
shot(19, camMove([300, 280, 0.8], [330, 330, 0.95]), function (u, d, t) {
  var n = 10, s = siteBg(t) + building(30, GY, 320, 10, 72, t) + slab(MX + 20) + tower(MX + 20, n, t, { s: slew(t, 0.5), tr: 0.4, hook: 120 });
  for (var i = 0; i < 3; i++) { var y = GY - 14 - (3 + i * 3) * SEC, k = ease((u - 0.4 - i * 0.6) / 0.5); if (k > 0) s += members(seg(350, y + 10, lerp(350, MX + 20 - MW / 2, k), y + 10) + seg(350, y + 50, lerp(350, MX + 20 - MW / 2, k), y + 10 - 0), 4, TERRA); }
  return s + label(372, GY - 14 - 6 * SEC + 10, 445, GY - 14 - 4 * SEC, "دراعات حديد", TERRA, ease((u - 1.8) / 0.7), 26);
});
// 20: بالليل الدراع بيلف براحته زي ديك الريح
shot(20, camMove([360, 300, 0.85], [380, 280, 0.95]), function (u, d, t) {
  var n = 10, s1 = Math.cos(t * 0.9), top = GY - 14 - n * SEC;
  var s = nightBg(t) + nightGround(GY) + building(30, GY, 320, 10, 72, t, { night: 1 }) + slab(MX + 20) + tower(MX + 20, n, t, { s: s1, tr: 0.1, hook: 30 });
  if (Math.sin(t * 5) > 0) s += '<circle cx="' + (MX + 20) + '" cy="' + f(top - 18 - 26 - 96) + '" r="16" fill="url(#glowO)"/><circle cx="' + (MX + 20) + '" cy="' + f(top - 18 - 26 - 96) + '" r="6" fill="#e0452c"/>';
  s += wind(t, -100, top - 240, 800, 260, 7, "#a9b0bd");
  return s + '<g transform="translate(150 ' + f(top - 120) + ') scale(' + f(pop(u - 1.2)) + ')">' + pill("ديك الريح", 0, 0, false, 26) + '</g>';
});
// 21: لما المبنى يخلص، بتنزل بالعكس قطعة قطعة
shot(21, function (u, d) { var k = ease(u / d); return [MX, lerp(300, 520, k), lerp(0.8, 1.0, k)]; }, function (u, d, t) {
  var n = 10 - Math.floor(ease(u / (d * 0.85)) * 5.99), ph = (u * 1.3) % 1;
  var s = siteBg(t) + building(30, GY, 280, 10, 72, t, { top: false }) + R(30, GY - 10 * 72 - 30, 280, 30, WALL, 2) + slab(MX) + tower(MX, n, t, { tr: lerp(0.06, 0.4, ph), hook: lerp(30, 250, ph), load: loadSec() });
  return s + bigArrow(MX + 130, GY - 14 - n * SEC - 40, MX + 130, GY - 14 - n * SEC + 120, ease((u - 0.4) / 0.6));
});
