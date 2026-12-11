
// ══════════════ فيديو الطهارة ══════════════
var SKC = "#ebbd9d", SKCD = "#d9a07e", GLC = "#e6a3a0", GLCD = "#cf8784", FSC = "#f0a868", RINGC = "#bcd9ec", THREAD = "#b8483e", NERVE = "#e2902e", GERM = "#7aa35a", SHEETB = "#9fc0d4", SAND = "#dcc497", SANDD = "#b89a63", CARVE = "#8a6a3e", WALLC = "#e9dcc2", FLOORK = "#d8c4a0";

// ── الرسمة الطبية المشتركة (منظر جانبي مبسّط، رسم تعليمي). المحور أفقي، القاعدة شمال x = -240، والطرف يمين.
// o: fore (0..1 الجلدة موجودة)، hl (تلوين الجلدة)، slide (الجلدة بتتسحب يمين وهي بتختفي)، hypo (فتحة البول بتتحرك لتحت)،
// adh (التصاقات 0..1)، ring (الحلقة 0..1 داخلة)، tie (الخيط 0..1)، blood (سريان الدم)، block (الدم واقف عند الخيط 0..1)،
// cut (الجزء الزيادة طاير 0..1)، cutX مكان القص، nerves (أعصاب 0..1)، numb (التنميل 0..1)، germs، clean، stitch (غرز 0..1)، heal (احمرار الجرح)، line (خط الجرح)
var FS_D = "M0 -54 L60 -58 C130 -68 196 -46 212 -10 L212 10 C196 46 130 68 60 58 L0 54 Z";
var GL_D = "M48 -52 C112 -62 172 -40 182 0 C172 40 112 62 48 52 C56 20 56 -20 48 -52 Z";
function organ(x, y, s, t, o) {
  o = o || {}; var g = "", fore = o.fore == null ? 1 : o.fore;
  // جدار الجسم
  g += R(-330, -170, 90, 340, SKCD, 2.4, 10) + '<rect x="-330" y="-170" width="90" height="340" fill="url(#hatch)"/>';
  // الجسم (العود)
  g += shape("M-244 -50 L56 -50 L56 50 L-244 50 Z", SKC, false, 2.4) + line(-240, 0, 40, 0, SKCD, 1.6, ' stroke-dasharray="10 8" opacity=".7"');
  // الأعصاب على الضهر
  if (o.nerves > 0) {
    var nk = clamp(o.nerves), nm = clamp(o.numb || 0), col = nm > 0.5 ? "#9aa6ad" : NERVE;
    for (var j = 0; j < 2; j++) { var d = "M-330 " + f(-32 + j * 12); for (var i = 0; i <= 26; i++) { var xx = -330 + i * 19; d += " L" + f(xx) + " " + f(-32 + j * 12 + Math.sin(i * 0.9 + t * 3 * (1 - nm) + j) * 4); } g += op(nk, '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(4.5 - nm * 1.5) + '" fill="none" stroke-linecap="round"' + (nm > 0.5 ? ' stroke-dasharray="6 7"' : "") + '/>'); }
    // نبضات إحساس ماشية (بتقف مع التنميل)
    if (nm < 0.9) for (var q = 0; q < 4; q++) { var p = wrap(t * 0.5 + q / 4, 0, 1), px = lerp(170, -330, p); g += op(nk * (1 - nm), '<circle cx="' + f(px) + '" cy="-30" r="' + f(7 + 3 * Math.sin(t * 8)) + '" fill="url(#glowO)"/>' + circle(px, -30, 4, "#fff3c8", false, 1)); }
  }
  // الدم ماشي جوه
  if (o.blood > 0) { var bl = clamp(o.blood), stopX = lerp(240, 60, clamp(o.block || 0)); for (var b = 0; b < 9; b++) { var pb = wrap(t * 0.35 + b / 9, 0, 1), bx = lerp(-240, 200, pb), by = (b % 3 - 1) * 22; if (bx > stopX) continue; g += op(bl * 0.9, circle(bx, by, 6, BLOOD, false, 1.2)); } }
  // الراس
  g += shape(GL_D, GLC, false, 2.4) + '<path d="M60 -38 C100 -46 150 -34 166 -12" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>';
  // فتحة البول
  var hy = clamp(o.hypo || 0), mx = lerp(181, 110, hy), my = lerp(0, 52, hy);
  g += hy < 0.5 ? line(mx, my - 9, mx, my + 9, INK, 4) : line(mx - 10, my, mx + 10, my, INK, 4);
  if (o.meatus > 0) g += op(o.meatus, '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="' + f(20 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + (hy > 0.5 ? ORANGE : OLIVE) + '" stroke-width="4"/>');
  // خط الجرح بعد العملية
  if (o.line > 0) { var hl = clamp(o.heal == null ? 0 : o.heal); g += op(o.line, '<path d="M52 -50 C58 -20 58 20 52 50" stroke="' + (hl > 0 ? "rgb(" + Math.round(lerp(200, 190, 1 - hl)) + "," + Math.round(lerp(70, 140, 1 - hl)) + "," + Math.round(lerp(70, 120, 1 - hl)) + ")" : SKCD) + '" stroke-width="' + f(3 + 5 * hl) + '" fill="none" stroke-linecap="round"/>'); }
  // الالتصاقات
  if (o.adh > 0 && fore > 0) for (var a = 0; a < 9; a++) { if (a / 9 > o.adh) continue; var ax = 70 + a * 12, ay = -50 - (a % 2) * 2; g += line(ax, ay - 1, ax + 4, ay - 10, "#c06a5e", 2.4) + line(ax, -ay + 1, ax + 4, -ay + 10, "#c06a5e", 2.4); }
  // الجلدة
  if (fore > 0) {
    var sl = (1 - fore) * (o.slide ? 160 : 0), fc = o.hl ? FSC : SKC, cutX = o.cutX == null ? 62 : o.cutX, ck = clamp(o.cut || 0);
    var skin = shape(FS_D, fc, !!o.hl, 2.4) + op(0.35, '<path d="' + GL_D + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/>') + line(212, -10, 200, 0, INK, 2) + line(212, 10, 200, 0, INK, 2);
    if (o.hl) skin += op(0.35 + 0.25 * Math.sin(t * 5), '<path d="' + FS_D + '" fill="#fff3c8"/>');
    if (o.pale > 0) skin += op(o.pale * 0.6, '<path d="' + FS_D + '" fill="#cfcac0"/>');
    if (ck > 0) {   // القطعة الزيادة بعد الخيط بتطير لفوق
      g += clipD("M-10 -90 L" + f(cutX) + " -90 L" + f(cutX) + " 90 L-10 90 Z", skin);
      g += op(1 - ck, G(ck * 120, -ck * 160, 1, clipD("M" + f(cutX) + " -90 L260 -90 L260 90 L" + f(cutX) + " 90 Z", skin), ck * 40));
    } else g += op(fore, G(sl, 0, 1, skin));
  }
  // الحلقة البلاستيك
  if (o.ring > 0) { var rx = lerp(260, 58, ease(o.ring)) + (o.ringDrop ? 0 : 0), ry = (o.ringDrop || 0) * 260; g += op(1 - clamp((o.ringDrop || 0) * 1.4 - 0.4), G(rx, ry, 1, R(-9, -66, 22, 132, RINGC, 2.4, 6) + R(-9, -66, 22, 132, "#fff", 0, 6, ' opacity=".35"') + line(-2, -60, -2, 60, "#fff", 2.4), (o.ringDrop || 0) * 70)); }
  // الخيط
  if (o.tie > 0) { var tk = clamp(o.tie), tx = 64; g += '<path d="M' + tx + ' -64 L' + tx + ' ' + f(-64 + 128 * tk) + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M' + tx + ' -64 L' + tx + ' ' + f(-64 + 128 * tk) + '" stroke="' + THREAD + '" stroke-width="5.5" stroke-linecap="round"/>'; if (tk > 0.95) g += '<path d="M64 -66 q-14 -22 -30 -10 M64 -66 q14 -24 30 -8" stroke="' + THREAD + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>'; }
  // الغرز
  if (o.stitch > 0) for (var st = 0; st < 5; st++) { if (st / 5 >= o.stitch) continue; var sy = -40 + st * 20; g += line(44, sy - 7, 62, sy + 7, "#3d5f8a", 3.2) + line(44, sy + 7, 62, sy - 7, "#3d5f8a", 3.2); }
  // ميكروبات
  if (o.germs > 0) { var gk = clamp(o.germs) * (1 - clamp(o.clean || 0)); for (var m = 0; m < 7; m++) { var ga = m * 0.9 + t * 0.6, gx = 150 + Math.cos(ga) * (90 + 20 * hash(m)), gy = Math.sin(ga) * 95; if (gk <= 0.02) break; g += G(gx, gy, gk, germ(t + m)); } }
  // فازلين
  if (o.vas > 0) g += op(o.vas * 0.7, '<path d="' + GL_D + '" fill="#fff8d0" opacity=".6"/>' + circle(120, -30, 8, "#fff", false, 0) + circle(150, -18, 5, "#fff", false, 0));
  return G(x, y, s, g);
}
function germ(t) { var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += line(Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 22, Math.sin(a) * 22, GERM, 3); } return G(0, 0, 1, s + circle(0, 0, 15, "#a9c98a", false, 2.2) + circle(-4, -3, 3, INK, false, 0) + circle(5, -3, 3, INK, false, 0), Math.sin(t * 3) * 15); }
var OX = 360, OY = 540, OS = 1.05;   // مكان الرسمة الطبية المشتركة
function og(t, o) { return paper() + organ(OX, OY, OS, t, o); }
function wo(lx, ly) { return [OX + lx * OS, OY + ly * OS]; }   // نقطة من إحداثيات الرسمة للعالم
function lab(lx, ly, tx, ty, text, col, k) { var p = wo(lx, ly); return label(p[0], p[1], tx, ty, text, col, k, 26); }

// ── أدوات
function syringe(x, y, s, rot, push) { var p = clamp(push || 0); return G(x, y, s, R(-120, -16, 150, 32, "#eef6f8", 2.4, 4) + R(-114 + 140 * p * 0.6, -12, 130 - 140 * p * 0.6, 24, "#bfe0ee", 0, 3) + R(-124 - 70 + 84 * p, -6, 80, 12, "#cfd3d6", 2, 2) + R(-206 + 84 * p, -20, 12, 40, "#cfd3d6", 2, 3) + R(30, -6, 14, 12, "#cfd3d6", 2, 2) + line(44, 0, 104, 0, "#8b8f96", 3), rot || 0); }
function scissors(x, y, s, open, rot) { var a = 6 + 18 * clamp(open); return G(x, y, s, G(0, 0, 1, shape("M0 -4 L110 -10 L112 -2 L0 4 Z", "#cfd3d6", false, 2) + circle(-30, -18, 16, "none", false, 5), -a) + G(0, 0, 1, shape("M0 -4 L110 2 L108 10 L0 4 Z", "#b9bcc0", false, 2) + circle(-30, 18, 16, "none", false, 5), a) + circle(0, 0, 5, INK, false, 0), rot || 0); }
function scalpel(x, y, s, rot) { return G(x, y, s, R(-110, -8, 100, 16, "#8b8f96", 2, 4) + shape("M-10 -8 L60 -8 C80 -8 90 4 92 8 L-10 8 Z", "#e4e6e8", false, 2) + line(0, -2, 70, -2, "#fff", 2), rot || 0); }
function cotton(x, y, s, rot) { return G(x, y, s, line(-110, 0, 20, 0, "#e8e2d2", 8) + line(-110, 0, 20, 0, INK, 1, ' opacity=".3"') + E(36, 0, 26, 16, "#fff", 2.4) + E(36, 0, 26, 16, "#c9a04a", 0, ' opacity=".35"'), rot || 0); }
function spark(x, y, t, k) { if (k <= 0) return ""; var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(30 + 8 * Math.sin(t * 20)) + '" fill="url(#glowO)"/>'; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 4; s += line(x, y, x + Math.cos(a) * 26 * k, y + Math.sin(a) * 26 * k, "#f2c14e", 3); } return op(k, s); }
function pulseHeart(x, y, s, t) { var b = 1 + 0.08 * Math.max(0, Math.sin(t * 7)); return heart(x, y, s * b, "#7aa35a"); }
function clockW(x, y, r, mins, t) { var s = circle(x, y, r, "#f8f2e4", false, 4); for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; s += line(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, x + Math.cos(a) * r * 0.94, y + Math.sin(a) * r * 0.94, INK, i % 3 ? 2 : 4); }
  var am = mins / 60 * 6.283 - 1.5708; s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r * 0.85) + ' A' + f(r * 0.85) + ' ' + f(r * 0.85) + ' 0 ' + (mins > 30 ? 1 : 0) + ' 1 ' + f(x + Math.cos(am) * r * 0.85) + ' ' + f(y + Math.sin(am) * r * 0.85) + ' Z" fill="' + ORANGE + '" opacity=".25"/>';
  s += line(x, y, x + Math.cos(am) * r * 0.8, y + Math.sin(am) * r * 0.8, ORANGE, 6) + line(x, y, x + Math.cos(-1.5708 + 0.5) * r * 0.5, y + Math.sin(-1.5708 + 0.5) * r * 0.5, INK, 8) + circle(x, y, 8, INK, false, 0); return s; }

// ── البيبي ملفوف (للشيل): وشه لليمين
function bundle(x, y, s, t, o) { o = o || {}; var g = shape("M-70 10 C-80 -40 -20 -62 40 -50 C80 -40 90 0 70 30 C40 60 -50 56 -70 10 Z", "#f4e4b8", true, 2.4) + '<path d="M-30 -44 C-10 0 20 20 60 34" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".5"/>';
  g += circle(54, -48, 36, SKINB, false, 2.4) + '<path d="M26 -72 C40 -92 76 -90 88 -66 C70 -76 50 -76 30 -64 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.4"/>' + circle(40, -50, 8, SKINB, false, 1.6);
  g += o.awake ? circle(72, -54, 3.6, INK, false, 0) : '<path d="M66 -54 q6 5 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += circle(74, -38, 6, BLUSH, false, 0) + (o.cry ? E(84, -32, 5, 6 + 2 * Math.sin(t * 9), "#6a2a22", 1.4) : '<path d="M80 -34 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  return G(x, y, s, g, Math.sin(t * 1.6) * 2); }
// البيبي نايم على ضهره (راسه شمال، رجليه يمين)، وبطانية مغطياه لحد صدره، ودراع صغير فوق البطانية. الأصل = نص السطح اللي نايم عليه
function babyLie(x, y, s, t, o) { o = o || {}; var br = Math.sin(t * 3) * 1.5, g = "", bl = o.sheet || SHEETB;
  // مخدة صغيرة تحت الراس
  g += E(-92, -10, 52, 12, "#f8f2e4", 2.2);
  // الجسم (أوفرول) تحت البطانية
  g += shape("M-66 -2 C-70 -44 -40 " + f(-58 - br) + " -10 " + f(-56 - br) + " L20 -52 L20 -2 Z", ONES, true, 2.2);
  // البطانية: من الصدر للرجلين، وفيها بروز الركب
  g += shape("M-30 -2 C-34 " + f(-50 - br) + " -10 " + f(-58 - br) + " 20 -56 C50 -54 60 -74 86 -72 C112 -70 120 -48 118 -24 C118 -12 116 -2 112 -2 Z", bl, true, 2.4) + '<path d="M-20 ' + f(-52 - br) + ' C10 -58 40 -50 60 -66" stroke="#fff" stroke-width="2.4" fill="none" opacity=".55"/>' + line(-30, -2, -26, -44, INK, 1.6, ' opacity=".5"');
  // الراس
  g += circle(-92, -40, 34, SKINB, false, 2.4) + '<path d="M-124 -48 C-122 -76 -86 -84 -68 -64 C-86 -72 -104 -68 -124 -48 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.4"/>' + circle(-96, -22, 7, SKINB, false, 1.6);
  g += o.awake ? circle(-80, -48, 3.6, INK, false, 0) : '<path d="M-86 -48 q6 4 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += circle(-70, -36, 5, BLUSH, false, 0) + '<path d="M-74 -26 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + circle(-60, -42, 3, SKINB, false, 1.4);
  // دراع فوق البطانية بيتحرك شوية
  var hx = -14 + 6 * Math.sin(t * 2.4), hy = -74 + 4 * Math.cos(t * 2.4);
  g += '<path d="M-48 -44 Q-36 -70 ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-48 -44 Q-36 -70 ' + f(hx) + ' ' + f(hy) + '" stroke="' + ONES + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + circle(hx, hy, 8, SKINB, false, 1.8);
  if (o.mask) g += E(-68, -30, 18, 14, "#cfe6ee", 2, ' opacity=".9"');
  return G(x, y, s, g); }
// ولد أكبر نايم (منظر جنب، متغطي)
function boyLie(x, y, s, t) { var g = shape("M-60 -50 C0 -62 200 -64 250 -44 C270 -30 268 0 250 6 L-60 6 Z", SHEETB, true, 2.4);
  g += circle(-110, -40, 46, SKINB, false, 2.4) + '<path d="M-154 -50 C-150 -92 -86 -104 -66 -70 C-90 -82 -120 -78 -154 -50 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M-110 -58 q8 5 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  g += E(-82, -30, 24, 20, "#cfe6ee", 2.2, ' opacity=".92"') + '<path d="M-60 -30 C-20 -10 -20 40 -60 70" stroke="#9fb8c4" stroke-width="9" fill="none"/>';
  return G(x, y, s, g); }
function opTable(x, y, w) { return R(x - w / 2, y, w, 22, "#cfd3d6", 2.4, 6) + R(x - 14, y + 22, 28, 150, "#9aa0a6", 2.2) + R(x - 90, y + 170, 180, 16, "#8b8f96", 2.2, 6); }
function monitor(x, y, t) { var s = R(x - 80, y - 60, 160, 110, SCREEN, 3, 10), d = "M" + f(x - 70) + " " + f(y); for (var i = 0; i <= 28; i++) { var xx = x - 70 + i * 5, ph = wrap(i / 28 - t * 0.6, 0, 1), yy = y + (ph > 0.46 && ph < 0.5 ? -34 : ph > 0.5 && ph < 0.54 ? 22 : 0); d += " L" + f(xx) + " " + f(yy); } return s + '<path d="' + d + '" stroke="' + ECG + '" stroke-width="3" fill="none"/>' + R(x - 6, y + 50, 12, 60, "#8b8f96", 2); }
function clinic(t, fl) { fl = fl || 860; return paper() + R(-600, -600, 1840, 600 + fl, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + fl) + '" fill="url(#grid)" opacity=".5"/>' + R(-600, fl, 1840, 700, FLOORK, 0) + '<rect x="-600" y="' + fl + '" width="1840" height="700" fill="url(#hatch)"/>' + line(-600, fl, 1240, fl, INK, 3); }
function crossSign(x, y, t, txt) { var b = 0.6 + 0.4 * Math.abs(Math.sin(t * 3)); return R(x - 110, y - 46, 220, 92, "#f8f2e4", 3, 10) + G(x - 64, y, 1, '<circle r="' + f(34 * b) + '" fill="url(#glowW)"/>' + R(-10, -26, 20, 52, "#4caf6a", 2, 3) + R(-26, -10, 52, 20, "#4caf6a", 2, 3)) + T(txt || "عيادة", x + 30, y + 12, 32, INK, 900); }
function door(x, y) { return R(x - 80, y - 300, 160, 300, "#b98a54", 3, 4) + R(x - 62, y - 280, 124, 120, "none", 2, 3, ' stroke="#8a6a3e"') + R(x - 62, y - 140, 124, 120, "none", 2, 3, ' stroke="#8a6a3e"') + circle(x + 56, y - 150, 7, "#d9a43a", false, 1.6); }
function changeTable(x, y) { return R(x - 170, y, 340, 28, WOOD, 2.6, 4) + R(x - 160, y + 28, 18, 200, "#8a6a3e", 2) + R(x + 142, y + 28, 18, 200, "#8a6a3e", 2) + R(x - 150, y + 120, 300, 14, "#8a6a3e", 2); }
function tubeV(x, y, s, rot) { return G(x, y, s, shape("M-60 -22 L40 -26 L60 -12 L60 12 L40 26 L-60 22 Z", "#e8eef0", false, 2.4) + R(60, -10, 22, 20, "#46698a", 2, 3) + T("فازلين", -8, 10, 22, "#46698a", 900), rot || 0); }
function gauze(x, y, s) { var g = circle(0, 0, 42, "#fbfaf2", false, 2.4) + circle(0, 0, 14, "#e8e2d2", false, 2); for (var i = 0; i < 4; i++) g += '<circle r="' + (20 + i * 5) + '" fill="none" stroke="' + PUTTY + '" stroke-width="1.4"/>'; return G(x, y, s, g + shape("M30 -30 L110 -10 L104 30 L36 20 Z", "#fbfaf2", false, 2.2)); }
function diaper(x, y, s) { return G(x, y, s, shape("M-60 -30 L60 -30 L48 10 C30 36 -30 36 -48 10 Z", "#ffffff", false, 2.6) + R(-60, -36, 120, 14, "#9fd0e8", 2, 4) + circle(0, 0, 8, "#f2c14e", false, 1.4)); }
function alertIcon(x, y, k, t, kind) { k = pop(k); if (k <= 0) return ""; var b = 0.75 + 0.25 * Math.abs(Math.sin(t * 6)), g = circle(0, 0, 58, "#fbe4dd", false, 3.4) + '<circle r="58" fill="none" stroke="#d9483e" stroke-width="' + f(4 + 4 * b) + '" opacity="' + f(b) + '"/>';
  if (kind == 0) g += dropS(0, 6, 1.15, BLOOD); else if (kind == 1) g += circle(0, 0, 26, "#f0a08e", false, 2.4) + arrow(-30, 0, -50, 0, "#d9483e", 4, 1) + arrow(30, 0, 50, 0, "#d9483e", 4, 1) + arrow(0, -30, 0, -48, "#d9483e", 4, 1); else g += diaper(0, 4, 0.6) + T("✗", 34, -22, 30, "#d9483e", 900);
  return G(x, y, k, g); }
function ambulance(x, y, s, t) { var b = Math.sin(t * 10) > 0; return G(x, y, s, R(-110, -70, 220, 90, "#fff", 2.6, 10) + R(40, -70, 70, 50, "#9fd0e8", 2, 6) + R(-90, -40, 90, 14, "#d9483e", 0, 2) + R(-52, -60, 14, 54, "#d9483e", 0, 2) + R(-60, -86, 30, 16, b ? "#4f8fe0" : "#d9483e", 2, 4) + circle(-60, 20, 20, "#3b3f46", false, 2.4) + circle(60, 20, 20, "#3b3f46", false, 2.4) + T("١٢٣", 60, -30, 22, INK, 900)); }
function scroll(x, y, s, k, t) { var w = 380 * ease(k); var g = R(-w / 2, -150, w, 300, "#e9d4a4", 2.6, 4) + '<rect x="' + f(-w / 2) + '" y="-150" width="' + f(w) + '" height="300" fill="url(#hatch)" opacity=".6"/>'; for (var i = 0; i < 5; i++) if (w > 100) g += line(-w / 2 + 40, -90 + i * 40, w / 2 - 40 - (i % 2) * 60, -90 + i * 40, "#8a6a3e", 3, ' stroke-dasharray="14 10" opacity=".6"');
  g += R(-w / 2 - 26, -170, 26, 340, "#c9a46a", 2.6, 13) + R(w / 2, -170, 26, 340, "#c9a46a", 2.6, 13); return G(x, y, s, g); }
// نقش فرعوني محفور: كاهن قاعد قدام شاب واقف (رسم مبسّط)
function egyStand(x, y, s) { var g = shape("M-18 -260 L18 -260 L22 -140 L-22 -140 Z", SAND, false, 3) + circle(0, -290, 26, SAND, false, 3) + shape("M-26 -300 C-20 -330 24 -330 28 -300 L28 -270 L-30 -264 Z", SANDD, false, 2.6) + shape("M-26 -140 L26 -140 L34 -80 L-34 -80 Z", "#efe2c2", false, 3) + line(-10, -80, -14, 0, CARVE, 12) + line(10, -80, 14, 0, CARVE, 12) + line(-18, -240, -40, -150, CARVE, 9) + line(18, -240, 40, -170, CARVE, 9) + circle(14, -296, 3, CARVE, false, 0); return G(x, y, s, '<g style="filter:url(#soft2)" opacity=".35" transform="translate(4 4)">' + g + '</g>' + g); }
function egyKneel(x, y, s) { var g = shape("M-20 -170 L16 -170 L22 -70 L-24 -70 Z", SAND, false, 3) + circle(0, -198, 24, SAND, false, 3) + shape("M-24 -206 C-18 -234 22 -232 24 -206 Z", SANDD, false, 2.6) + shape("M-26 -70 L26 -70 L60 -40 L60 0 L-30 0 Z", "#efe2c2", false, 3) + line(18, -150, 70, -120, CARVE, 9) + line(-14, -150, 46, -104, CARVE, 9) + circle(10, -204, 3, CARVE, false, 0); return G(x, y, s, '<g opacity=".35" transform="translate(4 4)">' + g + '</g>' + g); }
function glyphs(x, y, t) { var s = "", D = ["M-16 0 C-8 -14 8 -14 16 0 C8 14 -8 14 -16 0 Z M-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0", "M0 -6 a10 12 0 1 1 0.1 0 M0 6 L0 26 M-14 10 L14 10", "M-16 14 L0 -16 L16 14 Z", "M-18 10 C-10 -12 10 -12 18 10 Z M-18 16 L18 16"]; for (var c = 0; c < 3; c++) { s += line(x + c * 70 - 35, y - 10, x + c * 70 - 35, y + 300, CARVE, 2, ' opacity=".6"'); for (var r = 0; r < 4; r++) s += '<path transform="translate(' + f(x + c * 70) + ' ' + f(y + 30 + r * 70) + ')" d="' + D[(c + r) % 4] + '" fill="none" stroke="' + CARVE + '" stroke-width="3.4" stroke-linecap="round"/>'; } return s; }
function tombWall(t) { var s = R(-600, -600, 1840, 2200, SAND, 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".7"/>'; for (var i = 0; i < 8; i++) s += line(-600, 80 + i * 130, 1240, 80 + i * 130, SANDD, 2, ' opacity=".5"'); var fl = 0.7 + 0.3 * Math.sin(t * 9) * Math.sin(t * 3.3); return s + '<circle cx="320" cy="560" r="' + f(520 * fl) + '" fill="url(#glowO)" opacity=".28"/>'; }


// ── نقش فرعوني بأسلوب الدولة القديمة: حجر جيري، نقش بارز بألوان باهتة، شخصيات بالقانون المصري (الوش جنب، والكتاف من قدام)
var LIME = "#e6d8b8", LIMED = "#c9b58c", RELIEF = "#7a5a34", EGSK = "#b0602f", EGSKD = "#8c4522", WIG = "#2a2420", LINEN = "#f3ecd9", COLB = "#4f8a8b", COLG = "#7fa36a";
function rp(d, fill, sw) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + RELIEF + '" stroke-width="' + (sw || 2.6) + '" stroke-linejoin="round"/>'; }
function limb(x1, y1, x2, y2, w) { var d = "M" + f(x1) + " " + f(y1) + " L" + f(x2) + " " + f(y2); return '<path d="' + d + '" stroke="' + RELIEF + '" stroke-width="' + f(w + 5) + '" stroke-linecap="round"/><path d="' + d + '" stroke="' + EGSK + '" stroke-width="' + f(w) + '" stroke-linecap="round"/>'; }
// شخصية وشها لليمين، رجليها عند y = 0. o.kneel قاعد على ركبه، o.arms [[إيد قدام], [إيد ورا]]، o.young شعر قصير، o.bald راس محلوقة
function egyFig(x, y, s, o) {
  o = o || {}; var g = "", dy = o.kneel ? 110 : 0;
  if (o.kneel) {
    g += rp("M-30 -30 L40 -30 L44 0 L-40 0 Z", LINEN) + limb(30, -40, 74, -22, 22) + limb(74, -22, 70, -2, 18) + rp("M-46 -4 L-10 -4 L-10 0 L-50 0 Z", EGSK, 2);
  } else {
    g += limb(-6, -170, -34, -12, 22) + limb(10, -170, 38, -12, 22) + rp("M-52 -10 L-20 -10 L-18 0 L-56 0 Z", EGSK, 2) + rp("M24 -10 L64 -8 L66 0 L22 0 Z", EGSK, 2);
  }
  var ky = -200 + dy;
  g += rp("M-26 " + f(ky) + " L26 " + f(ky) + " L36 " + f(ky + 80) + " L-30 " + f(ky + 80) + " Z", LINEN) + '<path d="M6 ' + f(ky + 4) + ' L30 ' + f(ky + 78) + '" stroke="' + RELIEF + '" stroke-width="1.6" opacity=".6"/>' + R(-27, ky - 6, 54, 10, LINEN, 2.2);
  g += rp("M-22 " + f(ky - 2) + " L22 " + f(ky - 2) + " L44 " + f(ky - 92) + " L-44 " + f(ky - 92) + " Z", EGSK);
  // الطوق العريض
  g += '<path d="M-40 ' + f(ky - 88) + ' Q0 ' + f(ky - 50) + ' 40 ' + f(ky - 88) + '" stroke="' + COLB + '" stroke-width="7" fill="none"/><path d="M-36 ' + f(ky - 80) + ' Q0 ' + f(ky - 44) + ' 36 ' + f(ky - 80) + '" stroke="' + COLG + '" stroke-width="5" fill="none"/>';
  // الدراعات
  var A = o.arms || [[50, -230], [40, -220]];
  g += limb(36, ky - 84, A[0][0], A[0][1] + dy, 15) + limb(-36, ky - 84, A[1][0], A[1][1] + dy, 15);
  // الرقبة والراس (بروفايل)
  var hy = ky - 120;
  g += rp("M-8 " + f(ky - 92) + " L10 " + f(ky - 92) + " L10 " + f(hy + 12) + " L-8 " + f(hy + 12) + " Z", EGSK, 2);
  g += rp("M-20 " + f(hy - 14) + " C-20 " + f(hy - 40) + " 16 " + f(hy - 42) + " 22 " + f(hy - 18) + " L32 " + f(hy - 2) + " L24 " + f(hy + 2) + " L24 " + f(hy + 10) + " C18 " + f(hy + 20) + " 2 " + f(hy + 22) + " -8 " + f(hy + 14) + " C-20 " + f(hy + 8) + " -22 " + f(hy - 2) + " -20 " + f(hy - 14) + " Z", EGSK);
  if (!o.bald) g += rp(o.young ? "M-22 " + f(hy - 10) + " C-24 " + f(hy - 44) + " 18 " + f(hy - 48) + " 22 " + f(hy - 22) + " L4 " + f(hy - 24) + " L2 " + f(hy + 4) + " L-22 " + f(hy + 4) + " Z" : "M-30 " + f(hy + 18) + " C-34 " + f(hy - 48) + " 20 " + f(hy - 50) + " 22 " + f(hy - 20) + " L6 " + f(hy - 20) + " L4 " + f(hy + 18) + " Z", WIG, 2);
  g += '<path d="M8 ' + f(hy - 12) + ' Q14 ' + f(hy - 18) + ' 20 ' + f(hy - 12) + ' Q14 ' + f(hy - 8) + ' 8 ' + f(hy - 12) + ' Z" fill="#fff" stroke="' + WIG + '" stroke-width="2"/>' + circle(15, hy - 12, 2.4, WIG, false, 0) + line(20, hy - 12, 27, hy - 10, WIG, 2) + line(8, hy - 20, 22, hy - 21, WIG, 2.2);
  return G(x, y, s, '<g transform="translate(3 4)" opacity=".28">' + g.replace(/fill="[^"]+"/g, 'fill="' + RELIEF + '"') + '</g>' + g);
}
// عمود هيروغليفي: رموز مرسومة (بومة، ورقة بوص، مية، رغيف، دراع، عين، عنخ)
var GLY = [
  "M-12 14 C-16 -4 -12 -16 0 -16 C12 -16 16 -4 12 14 Z M-6 -8 a3 3 0 1 0 0.1 0 M6 -8 a3 3 0 1 0 0.1 0 M-4 14 L-8 20 M4 14 L8 20",
  "M-2 18 C-8 0 -6 -12 4 -20 C6 -10 4 4 -2 18 Z",
  "M-18 -4 L-12 4 L-6 -4 L0 4 L6 -4 L12 4 L18 -4",
  "M-16 8 C-16 -10 16 -10 16 8 Z",
  "M-20 6 L8 6 L8 -6 L18 -6 L18 2 L12 2 L12 10 L-20 10 Z",
  "M-16 0 C-8 -10 8 -10 16 0 C8 8 -8 8 -16 0 Z M-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M-2 6 L-6 18",
  "M0 -8 a7 9 0 1 1 0.1 0 M0 10 L0 22 M-10 10 L10 10"];
function glyphCol(x, y, seed) { var s = line(x - 30, y - 10, x - 30, y + 330, RELIEF, 2, ' opacity=".55"') + line(x + 30, y - 10, x + 30, y + 330, RELIEF, 2, ' opacity=".55"'); for (var r = 0; r < 6; r++) { var k = (seed * 3 + r * 2) % GLY.length; s += '<path transform="translate(' + f(x) + ' ' + f(y + 20 + r * 52) + ') scale(1.15)" d="' + GLY[k] + '" fill="' + ((r + seed) % 3 == 0 ? COLB : "none") + '" fill-opacity=".55" stroke="' + RELIEF + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'; } return s; }
function reliefWall(t) {
  var s = R(-600, -600, 1840, 2200, LIME, 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".45"/>';
  for (var i = 0; i < 5; i++) s += line(-600, 40 + i * 230, 1240, 40 + i * 230, LIMED, 2, ' opacity=".6"') + line(80 + (i % 2) * 260, 40 + i * 230, 80 + (i % 2) * 260, 270 + i * 230, LIMED, 2, ' opacity=".5"');
  // إفريز فوق وخط الأرض
  for (var j = 0; j < 16; j++) s += R(20 + j * 38, 100, 30, 44, [COLB, "#c8623f", COLG][j % 3], 2, 3, ' opacity=".7"');
  s += R(20, 150, 600, 6, RELIEF, 0) + R(20, 806, 600, 10, RELIEF, 0) + R(20, 816, 600, 18, "#c8623f", 0, 0, ' opacity=".5"');
  // شقوق وتآكل في الحجر
  s += '<path d="M560 160 L540 240 L556 300 L530 380" stroke="' + LIMED + '" stroke-width="2.4" fill="none"/><path d="M40 600 L70 640 L60 700" stroke="' + LIMED + '" stroke-width="2.4" fill="none"/>';
  var fl = 0.7 + 0.3 * Math.sin(t * 9) * Math.sin(t * 3.3);
  return s + '<circle cx="320" cy="520" r="' + f(560 * fl) + '" fill="url(#glowO)" opacity=".22"/>';
}

// ── بردية حقيقية الشكل: ألياف بالطول والعرض، حروف مقطّعة، لفّتين على الجناب، كتابة هيراطيقي بالحبر الأسود وأول كلمة بالأحمر، ورسمة عين حورس
var PAPY = "#e4cf98", PAPYD = "#c9ad6e", PINK = "#2b2219", PRED = "#a8382a";
function papyrus(x, y, s, k, t) {
  k = ease(k); if (k <= 0) return ""; var W = 470, H = 330, w = W * k, g = "";
  // الحافة المقطّعة
  var P = [], n = 26, i; for (i = 0; i <= n; i++) P.push([-w / 2 + w * i / n, -H / 2 + (hash(i) - 0.5) * 8]); for (i = 0; i <= 18; i++) P.push([w / 2 + (hash(i + 40) - 0.5) * 6, -H / 2 + H * i / 18]); for (i = n; i >= 0; i--) P.push([-w / 2 + w * i / n, H / 2 + (hash(i + 70) - 0.5) * 10]); for (i = 18; i >= 0; i--) P.push([-w / 2 + (hash(i + 99) - 0.5) * 6, -H / 2 + H * i / 18]);
  var D = poly(P) + " Z", in_ = "";
  in_ += '<rect x="-300" y="-200" width="600" height="400" fill="' + PAPY + '"/>';
  for (i = 0; i < 40; i++) in_ += line(-300, -170 + i * 8.6, 300, -170 + i * 8.6 + (hash(i) - 0.5) * 3, PAPYD, 1 + hash(i + 3) * 1.4, ' opacity="' + f(0.35 + hash(i + 5) * 0.35) + '"');
  for (i = 0; i < 30; i++) in_ += line(-250 + i * 17, -170, -250 + i * 17 + (hash(i + 8) - 0.5) * 4, 170, PAPYD, 1, ' opacity=".25"');
  // فواصل الأوراق المتلزقة
  in_ += line(-80, -170, -80, 170, "#b89a5c", 2.2, ' opacity=".55"') + line(90, -170, 90, 170, "#b89a5c", 2.2, ' opacity=".55"');
  // بقع وتآكل
  in_ += E(150, 110, 30, 16, "#b8975a", 0, ' opacity=".35"') + E(-170, -120, 20, 12, "#b8975a", 0, ' opacity=".3"');
  // رسمة عين حورس شمال
  in_ += G(-160, -40, 1.1, '<path d="M-50 0 C-30 -26 30 -26 50 0 C30 18 -30 18 -50 0 Z" fill="none" stroke="' + PINK + '" stroke-width="4"/>' + circle(0, -2, 11, PINK, false, 0) + '<path d="M-50 -16 C-20 -40 30 -38 56 -22" stroke="' + PINK + '" stroke-width="5" fill="none"/><path d="M50 0 L80 0" stroke="' + PINK + '" stroke-width="4"/><path d="M-4 14 L-12 48 M-12 48 C-18 60 -34 60 -36 50" stroke="' + PINK + '" stroke-width="4" fill="none"/><path d="M14 14 C26 34 44 40 56 36 L52 52" stroke="' + PINK + '" stroke-width="4" fill="none"/>');
  in_ += R(-218, 60, 116, 4, PRED, 0) + R(-218, 70, 116, 2, PINK, 0);
  // سطور الكتابة (هيراطيقي): خطوط مقطّعة بحبر، أول كلمة في كل فقرة بالأحمر
  for (var r = 0; r < 9; r++) { var yy = -130 + r * 32, xx = -80 + 10; var j = 0; while (xx < 200 && j < 14) { var lw = 10 + hash(r * 13 + j) * 22, col = (r % 4 == 0 && j < 2) ? PRED : PINK, h2 = hash(r * 7 + j * 3);
      in_ += '<path d="M' + f(xx) + ' ' + f(yy) + ' q' + f(lw * 0.3) + ' ' + f(-8 - h2 * 6) + ' ' + f(lw * 0.6) + ' 0 t' + f(lw * 0.4) + ' ' + f(h2 * 6 - 2) + '" stroke="' + col + '" stroke-width="' + f(3 + h2 * 1.4) + '" fill="none" stroke-linecap="round"/>';
      if (h2 > 0.7) in_ += circle(xx + lw + 4, yy - 2, 2.4, col, false, 0);
      xx += lw + 8; j++; } }
  g += '<g transform="translate(4 8)" opacity=".3"><path d="' + D + '" fill="#000"/></g>';
  g += clipD(D, G(-W / 2 + w / 2 - w / 2 + (w - W) / 2 + W / 2 - w / 2, 0, 1, "") + G(0, 0, 1, '<g transform="translate(' + f((w - W) / 2 * 0) + ' 0)">' + in_ + '</g>')) + '<path d="' + D + '" fill="none" stroke="#9b7d45" stroke-width="2"/>';
  // اللفّتين على الجناب
  var roll = function (rx) { var r0 = R(rx - 18, -H / 2 - 12, 36, H + 24, PAPYD, 2.4, 18) + '<rect x="' + f(rx - 18) + '" y="' + f(-H / 2 - 12) + '" width="36" height="' + f(H + 24) + '" rx="18" fill="url(#hatch)"/>'; for (var q = 0; q < 3; q++) r0 += E(rx, -H / 2 - 4, 16 - q * 5, 6 - q * 1.6, q ? PAPY : PAPYD, 1.4); return r0; };
  g += roll(-w / 2 - 10) + roll(w / 2 + 10);
  return G(x, y, s, g);
}
// ══════════════ المشاهد ══════════════
// واجهة عيادة كبيرة: مبنى بشبابيك، لافتة كبيرة بصليب أخضر بينوّر، تندة، وباب إزاز عالي
function clinicFront(t) {
  var s = R(250, 60, 460, 840, "#efe6d2", 3) + '<rect x="250" y="60" width="460" height="840" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 2; i++) s += R(300 + i * 190, 110, 120, 110, "#bcd9ec", 2.6, 4) + line(360 + i * 190, 110, 360 + i * 190, 220, INK, 2) + line(300 + i * 190, 165, 420 + i * 190, 165, INK, 2);
  var b = 0.6 + 0.4 * Math.abs(Math.sin(t * 3));
  s += R(270, 250, 360, 120, "#f8f2e4", 3.4, 10) + G(330, 310, 1, '<circle r="' + f(50 * b) + '" fill="url(#glowW)"/>' + R(-13, -36, 26, 72, "#4caf6a", 2.4, 4) + R(-36, -13, 72, 26, "#4caf6a", 2.4, 4)) + T("عيادة", 500, 330, 54, INK, 900);
  var aw = ""; for (var j = 0; j < 8; j++) aw += shape("M" + (270 + j * 45) + " 400 L" + (315 + j * 45) + " 400 L" + (315 + j * 45) + " 440 Q" + (292 + j * 45) + " 458 " + (270 + j * 45) + " 440 Z", j % 2 ? "#f8f2e4" : "#4caf6a", false, 2);
  s += aw;
  s += R(330, 470, 260, 430, "#8a6a3e", 3, 4) + R(342, 482, 113, 418, "#cfe6ee", 2.4) + R(465, 482, 113, 418, "#cfe6ee", 2.4) + line(360, 520, 400, 480, "#fff", 4, ' opacity=".6"') + line(484, 520, 524, 480, "#fff", 4, ' opacity=".6"') + R(440, 640, 8, 60, "#d9a43a", 1.6, 3) + R(472, 640, 8, 60, "#d9a43a", 1.6, 3);
  s += R(310, 890, 300, 16, "#b9b2a4", 2.4);
  return s;
}
// 0: الست رقم ١ شايلة البيبي قدام عيادة كبيرة، واللافتة بتنور، وعلامة استفهام
shot(0, camMove([330, 540, 1.08], [330, 560, 1.0]), function (u, d, t) {
  var s = clinic(t, 900) + clinicFront(t);
  s += mom(150, 900, 0.85, t, { hand: [90, -340] }) + bundle(150 + 100 * 0.85, 900 - 360 * 0.85, 0.72, t);
  return s + qMark(130, 260, (u - 0.5) / 0.4, t, 0.8);
});
// 1: البيبي نايم قريب، وسؤال «من غير وجع؟»
shot(1, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + '<circle cx="320" cy="580" r="' + f(260 + 10 * Math.sin(t * 2)) + '" fill="url(#glowW)"/>' + bundle(300, 640, 2.3, t) + zzz(470, 380, t, 1);
  return s + qMark(150, 300, (u - 0.3) / 0.4, t, 0.9) + tag("من غير وجع؟", 320, 880, (u - 1.2) / 0.4, ORANGE, 34);
});
// 2: الرسمة الطبية: الراس والجلدة اللي متغطية بيها (القُلفة)
shot(2, camMove([300, 540, 0.95], [330, 540, 1.05]), function (u, d, t) {
  var hl = u > 2.0;
  return og(t, { hl: hl }) + lab(120, -30, 470, 300, "الراس", BLUE, ease((u - 0.6) / 0.7)) + lab(160, 56, 470, 790, "القُلفة", ORANGE, ease((u - 2.0) / 0.7)) + tag("رسم توضيحي", 150, 250, (u - 0.2) / 0.4, GREY, 22);
});
// 3: الجلدة بتتشال، والراس بتفضل مكشوفة
shot(3, camMove([330, 540, 1.05], [340, 540, 1.12]), function (u, d, t) {
  var k = 1 - ease((u - 0.5) / 1.6);
  return og(t, { fore: k, hl: true, slide: true }) + lab(120, -30, 470, 320, "مكشوفة", OLIVE, ease((u - 2.0) / 0.6)) + check(500, 800, (u - 2.3) / 0.4);
});
// 4: الأسابيع الأولى: نتيجة بتتقلب وقلب أخضر بينبض
shot(4, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var wk = u < 1.6 ? "أسبوع ١" : "أسبوع ٢";
  var s = paper() + calPage(200, 400, wk, (u - 0.2) / 0.4) + bundle(430, 720, 1.5, t) + pulseHeart(470, 380, 2.4, t);
  return s + tag("صحته كويسة", 450, 900, (u - 3.0) / 0.4, OLIVE, 30);
});
// 5: العيادة: الست رقم ١ قلقانة، وفكري بيكشف على البيبي المتغطي
var TBY = 640;
function examRoom(t, u, o) { o = o || {}; var s = clinic(t, 860) + crossSign(320, 150, t) + fikri(400, 460, 1, t, { hand: o.hand == null ? 0.6 : o.hand, hx: -40, hy: 150 });
  s += R(150, TBY, 400, 30, "#f8f2e4", 2.6, 8) + R(170, TBY + 30, 20, 190, "#9aa0a6", 2) + R(510, TBY + 30, 20, 190, "#9aa0a6", 2) + babyLie(360, TBY, 1.3, t, { awake: o.awake });
  s += mom(90, 860, 1.0, t, { hand: [44, -380] });
  if (o.worry) s += op(o.worry, '<path d="M78 ' + f(860 - 540) + ' q8 -10 16 0" stroke="' + INK + '" stroke-width="3" fill="none"/>') + op(o.worry, T("؟", 150, 290, 50, ORANGE, 900));
  return s; }
shot(5, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  return examRoom(t, u, { worry: ease((u - 0.3) / 0.5) }) + tag("فتحة البول", 320, 960, (u - 2.0) / 0.4, OLIVE, 32);
});
// 6: لو الفتحة في مكان غلط: علامة ✗ والطهارة تتأجل
shot(6, camMove([330, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var h = ease((u - 0.6) / 1.0);
  var s = og(t, { hypo: h, meatus: 1, fore: 1 - ease((u - 0.2) / 0.5), slide: true }) + lab(110, 52, 260, 820, "مكان غلط", ORANGE, ease((u - 1.6) / 0.5));
  s += crossMark(520, 300, 1.2, (u - 2.0) / 0.4) + tag("تتأجل", 160, 300, (u - 4.0) / 0.4, ORANGE, 40);
  return s + op(ease((u - 4.0) / 0.4), clockW(160, 160, 70, 40 + 20 * Math.sin(t), t));
});
// 7: تنضيف بمطهر: قطنة بتمسح والميكروبات بتختفي
shot(7, camMove([380, 540, 1.1], [400, 540, 1.2]), function (u, d, t) {
  var c = ease((u - 0.8) / 2.0), p = wo(150 + 40 * Math.sin(t * 5), -30 + 50 * Math.sin(t * 2.6));
  return og(t, { germs: 1, clean: c }) + cotton(p[0] + 80, p[1] - 60, 1.1, -30) + tag("مطهر", 420, 300, (u - 0.6) / 0.4, BLUE, 34) + sparkle(470, 540, t, c, 5, 120);
});
// 8: البنج الموضعي: حقنة عند أول العضو، والأعصاب بتهدى وتتنّمل
shot(8, camMove([200, 520, 1.15], [300, 540, 1.0]), function (u, d, t) {
  var push = ease((u - 0.8) / 1.0), numb = ease((u - 2.0) / 1.6), p = wo(-220, -60);
  var s = og(t, { nerves: 1, numb: numb });
  s += syringe(p[0] - 10, p[1] - 130, 0.9, 60, push);
  s += lab(-120, -34, 200, 300, "الأعصاب", NERVE, ease((u - 0.4) / 0.6)) + tag("بنج موضعي", 330, 860, (u - 1.0) / 0.4, BLUE, 32);
  return s + zzz(470, 420, t, numb);
});
// 9: ولد أكبر: بنج كلي ونوم خالص، وجهاز القلب شغال
shot(9, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = clinic(t, 900) + monitor(500, 300, t) + opTable(300, 640, 460) + boyLie(260, 640, 1.0, t) + zzz(170, 470, t, 1);
  return s + tag("بنج كلي", 320, 880, (u - 1.4) / 0.4, BLUE, 34);
});
// 10: الجلدة لازقة في الراس، والدكتور بيفصلها بأداة رفيعة
shot(10, camMove([400, 520, 1.25], [420, 520, 1.4]), function (u, d, t) {
  var a = 1 - ease((u - 1.6) / 2.6), p = wo(lerp(200, 90, ease((u - 1.6) / 2.6)) + 6 * Math.sin(t * 6), -48);
  var s = og(t, { adh: Math.max(0.05, a), xr: 1 });
  s += G(p[0], p[1], 1, line(0, 0, 200, -80, "#8b8f96", 6) + line(0, 0, 200, -80, "#e4e6e8", 3));
  return s + lab(120, -52, 520, 300, "لازقة", ORANGE, ease((u - 0.4) / 0.6)) + tag("بالراحة", 400, 820, (u - 3.0) / 0.4, OLIVE, 32);
});
// 11: أكتر من طريقة: الحلقة البلاستيك والجراحة
shot(11, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var hi = u > 1.4, s = paper();
  s += pbub(450, 520, (u - 0.2) / 0.4, card(-130, -170, 260, 340, hi ? "#fff3c8" : "#f8f2e4") + G(0, -30, 1.1, R(-12, -70, 26, 140, RINGC, 2.6, 8) + line(-4, -60, -4, 60, "#fff", 2.4)) + T("الحلقة", 0, 130, 34, INK, 900));
  s += pbub(190, 520, (u - 0.5) / 0.4, card(-130, -170, 260, 340, "#f8f2e4") + scissors(-20, -30, 0.9, 0.5 + 0.4 * Math.sin(t * 4), -20) + T("جراحة", 0, 130, 34, INK, 900));
  return s + (hi ? sparkle(450, 520, t, ease((u - 1.4) / 0.4), 6, 170) + ring(450, 520, 190, t, ease((u - 1.4) / 0.6)) : "");
});
// 12: الحلقة بتدخل تحت الجلدة فوق الراس
shot(12, camMove([380, 540, 1.1], [360, 540, 1.15]), function (u, d, t) {
  return og(t, { ring: ease((u - 0.3) / 1.8), xr: 1 }) + lab(58, -66, 380, 300, "الحلقة", BLUE, ease((u - 1.6) / 0.6));
});
// 13: الخيط بيتربط فوقها، والدم بيبطّل يوصل للجلدة اللي برّه
shot(13, camMove([360, 540, 1.15], [380, 540, 1.2]), function (u, d, t) {
  var tie = ease((u - 0.2) / 1.2), blk = ease((u - 1.8) / 1.0);
  var s = og(t, { ring: 1, tie: tie, blood: 1, block: blk, pale: ease((u - 2.6) / 1.4) });
  s += lab(64, 64, 330, 820, "خيط مشدود", THREAD, ease((u - 0.8) / 0.6));
  var p = wo(64, 0); s += crossMark(p[0] + 60, p[1] - 200, 0.7, (u - 2.4) / 0.4);
  return s;
});
// 14: القص، والحلقة بتقع بعد خمس لتمن أيام
shot(14, camMove([380, 540, 1.15], [320, 560, 1.0]), function (u, d, t) {
  var cut = ease((u - 0.8) / 0.9), days = clamp((u - 2.2) / 1.8), dn = Math.max(1, Math.min(8, Math.round(1 + days * 7)));
  var p = wo(66, -80), s = og(t, { ring: 1, tie: 1, cut: cut, fore: u > 3.6 ? 0 : 1, line: u > 3.6 ? 1 : 0, heal: 0.3, ringDrop: ease((u - 3.4) / 0.8) });
  if (u < 2.0) s += scissors(p[0] + 30, p[1] - 30, 1.0, u < 0.8 ? 0.8 + 0.2 * Math.sin(t * 8) : 1 - cut, 80);
  s += op(ease((u - 2.0) / 0.3), nb("يوم " + ar(dn), 320, 230, 1, 28));
  return s;
});
// 15: الطريقة الجراحية: مقص ومشرط
shot(15, camMove([340, 540, 1.05], [360, 540, 1.12]), function (u, d, t) {
  var cut = ease((u - 1.6) / 1.0), p = wo(56, -60);
  var s = og(t, { cutX: 54, cut: cut, line: cut > 0.5 ? 1 : 0, heal: 0.9 });
  s += scissors(p[0] + 20, p[1] - 70, 0.9, 0.6 + 0.3 * Math.sin(t * 6), 80) + scalpel(150, 260, 1.0, -15) + sparkle(160, 260, t, 0.8, 3, 60);
  return s + tag("جراحة", 470, 830, (u - 0.4) / 0.4, ORANGE, 32);
});
// 16: الكيّ والغرز اللي بتدوب
shot(16, camMove([360, 540, 1.2], [370, 540, 1.3]), function (u, d, t) {
  var st = ease((u - 1.4) / 1.6), p = wo(54, -20 + 30 * Math.sin(t * 2));
  var s = og(t, { fore: 0, line: 1, heal: 0.9, stitch: st }) + (u < 1.6 ? spark(p[0], p[1], t, 1) + G(p[0], p[1], 1, line(0, 0, 160, -140, "#8b8f96", 8) + line(0, 0, 30, -26, "#d9483e", 4)) : "");
  return s + lab(54, 30, 330, 820, "خيوط بتدوب", BLUE, ease((u - 2.0) / 0.6));
});
// 17: من ربع ساعة لنص ساعة
shot(17, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var m = lerp(0, 30, ease((u - 0.2) / 1.6));
  return paper() + clockW(320, 480, 200, m, t) + nb(ar(15) + " – " + ar(30) + " دقيقة", 320, 830, (u - 0.6) / 0.4, 26);
});
// 18: في البيت: الست رقم ١ بتحط فازلين وشاش
shot(18, camMove([320, 560, 1.0], [330, 560, 1.05]), function (u, d, t) {
  var s = clinic(t, 900) + changeTable(410, 680) + babyLie(420, 680, 1.3, t, { sheet: "#f4e4b8", awake: 1 }) + mom(150, 900, 1.05, t, { hand: [190, -300], smile: 1 });
  s += pbub(470, 260, (u - 0.3) / 0.4, tubeV(0, 0, 1.1, -10)) + pbub(220, 230, (u - 0.9) / 0.4, gauze(0, 0, 0.9)) + pbub(470, 440, (u - 1.6) / 0.4, diaper(0, 0, 1.0) + crossMark(0, 0, 0.6, (u - 2.0) / 0.4));
  return s;
});
// 19: الجرح بيلمّ في أسبوع لعشر أيام
shot(19, camMove([340, 540, 1.1], [330, 540, 1.05]), function (u, d, t) {
  var h = 1 - ease((u - 0.4) / 1.8);
  return og(t, { fore: 0, line: 1, heal: h, vas: 0.4 }) + calPage(470, 270, ar(7) + "–" + ar(10), (u - 0.2) / 0.4) + sparkle(400, 540, t, 1 - h, 5, 130) + lab(54, 40, 220, 820, "بيلمّ", OLIVE, ease((u - 1.4) / 0.6));
});
// 20: علامات الخطر: نزيف، ورم، مفيش بيبي ← للدكتور فورًا
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = clinic(t, 900) + changeTable(400, 700) + babyLie(410, 700, 1.3, t, { sheet: "#f4e4b8", awake: 1 }) + mom(150, 900, 1.05, t, { hand: [44, -380] });
  s += '<path d="M140 ' + f(900 - 560) + ' q10 -12 20 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  s += alertIcon(140, 150, (u - 0.3) / 0.4, t, 0) + alertIcon(320, 150, (u - 1.4) / 0.4, t, 1) + alertIcon(500, 150, (u - 2.4) / 0.4, t, 2);
  if (u > 3.6) s += pbub(470, 420, (u - 3.6) / 0.4, ambulance(0, 0, 1.0, t));
  return s;
});
// 21: أقدم العمليات: لفّة بردي بتتفرد وعلامة استفهام
shot(21, camMove([320, 540, 1.1], [320, 540, 1.0]), function (u, d, t) {
  return tombWall(t) + papyrus(320, 560, 1.1, (u - 0.2) / 1.4, t) + qMark(320, 230, (u - 1.4) / 0.4, t, 1.0);
});
// 22: مقبرة عنخ ما حور في سقارة: نقش لكاهن بيعمل طهارة لشاب
shot(22, camMove([320, 560, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var s = reliefWall(t);
  // سطر هيروغليفي فوق كل شخصية
  s += glyphCol(150, 170, 0) + glyphCol(215, 170, 1) + glyphCol(470, 170, 2) + glyphCol(535, 170, 3);
  // المساعد ورا الشاب ماسك دراعاته، والشاب واقف، والكاهن قاعد قدامه
  s += egyFig(150, 800, 1.0, { arms: [[70, -255], [62, -240]], wig: 1 });
  s += egyFig(235, 800, 1.0, { arms: [[-45, -250], [-36, -238]], young: 1 });
  s += flip(380, egyFig(380, 800, 1.0, { kneel: 1, arms: [[118, -285], [104, -268]], wig: 1, bald: 1 }));
  s += op(0.35 + 0.25 * Math.sin(t * 3), '<circle cx="330" cy="560" r="230" fill="url(#glowO)" opacity=".35"/>');
  s += tag("سقارة", 160, 940, (u - 0.6) / 0.4, CARVE, 34) + nb("+" + ar(4000) + " سنة", 450, 950, (u - 2.0) / 0.4, 24);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، واللايك، والدوسة على «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.2, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
