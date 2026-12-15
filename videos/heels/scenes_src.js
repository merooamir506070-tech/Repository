// تشقق الكعبين: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع الكعب المشترك heelSec() بيحكي الطبقات والطوب الميت والدهون والشرخ والعلاج، والرجل من الجنب footS().
var RED = "#c8383a", WATER = "#8fc3df", WATERD = "#5d9ec4", FATC = "#f3d47c", FATD = "#d9b553", DERM = "#efb6a4", LIVE = "#e99a88", BRICK = "#e3c69c", BRICKDRY = "#efe4c8", WOOD = "#9a6a3e", SEPIA = "#e2cfa6", STEEL = "#b9bcc0", VAS = "#f4efd9", WAX = "#c9a85a", FLOORT = "#e6d6b6";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ كف إيد مفتوح من قدام (الصوابع لفوق): الرسم بخط بره بس من غير خطوط جوه عند الوصلات ══
function palmHand(x, y, s) {
  var F = [[-33, -26, -8, 66], [-11, -30, -2, 78], [11, -29, 3, 74], [31, -24, 9, 58]], parts = [];
  F.forEach(function (q) { parts.push('<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"><rect x="-10.5" y="' + (-q[3]) + '" width="21" height="' + (q[3] + 14) + '" rx="10.5"/></g>'); });
  parts.push('<g transform="translate(-40 34) rotate(-52)"><rect x="-11" y="-58" width="22" height="66" rx="11"/></g>');
  parts.push('<path d="M-44 -30 Q-46 60 -20 78 L22 78 Q46 60 44 -28 Q0 -40 -44 -30 Z"/>');
  parts.push('<rect x="-26" y="70" width="52" height="40" rx="6"/>');
  var all = parts.join("");
  var g = '<g fill="' + INK + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round">' + all + '</g><g fill="' + SKINB + '">' + all + '</g>';
  g += '<path d="M-30 20 Q0 34 34 10 M-36 44 Q-10 30 10 54" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';   // خطوط الكف
  [[-33, -26, -8, 66], [-11, -30, -2, 78], [11, -29, 3, 74], [31, -24, 9, 58]].forEach(function (q) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"><path d="M-6 ' + f(-q[3] * 0.5) + ' h12" stroke="' + SKINS + '" stroke-width="2" stroke-linecap="round"/></g>'; });
  return G(x, y, s, g);
}
// ══ رجل مثنية من الجنب عند الركبة (شورت، ركبة، ساق، قدم) ══
function bentLeg(x, y, s) {
  var leg = '<path d="M-110 -50 L34 -50 L40 78" stroke="CC" stroke-width="WW" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var g = leg.replace("CC", INK).replace("WW", "52") + leg.replace("CC", SKINB).replace("WW", "46");
  g += '<path d="M40 82 C40 100 46 106 92 104 C102 104 104 92 94 89 C78 86 64 80 62 70 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';   // القدم
  g += '<path d="M-120 -80 L-6 -80 L-6 -20 L-120 -20 Z" fill="#4f7aa0" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M-120 -80 L-6 -80 L-6 -20 L-120 -20 Z" fill="url(#hatch)"/>';   // الشورت
  g += '<path d="M52 -70 C66 -62 68 -40 56 -30" stroke="' + INK + '" stroke-width="2" fill="none"/>' + E(50, -50, 10, 14, "none", 1.4, ' opacity=".45"');   // صابونة الركبة
  g += '<path d="M26 -20 C30 0 32 30 30 60" stroke="' + SKINS + '" stroke-width="4" fill="none" opacity=".5"/>';
  return G(x, y, s, g);
}
// ══ شبكة شقوق (أرض عطشانة) جوه مستطيل، k بيرسمها ══
function crackNet(x, y, w, h, k, col, sw) {
  if (k <= 0) return ""; var s = "", n = 5, m = 4, P = [];
  for (var i = 0; i <= n; i++) { P[i] = []; for (var j = 0; j <= m; j++) P[i][j] = [x + w * i / n + (i % n ? (hash(i * 7 + j) - 0.5) * w / n * 0.6 : 0), y + h * j / m + (j % m ? (hash(i + j * 11) - 0.5) * h / m * 0.6 : 0)]; }
  var segs = [];
  for (var a = 0; a <= n; a++) for (var b = 0; b <= m; b++) { if (a < n) segs.push([P[a][b], P[a + 1][b]]); if (b < m) segs.push([P[a][b], P[a][b + 1]]); }
  segs.forEach(function (q, i) { var kk = clamp(k * 1.6 - hash(i + 40) * 0.6); if (kk <= 0) return; var mx = (q[0][0] + q[1][0]) / 2 + (hash(i) - 0.5) * 10, my = (q[0][1] + q[1][1]) / 2 + (hash(i + 3) - 0.5) * 10, ex = lerp(q[0][0], q[1][0], kk), ey = lerp(q[0][1], q[1][1], kk); s += '<path d="M' + f(q[0][0]) + ' ' + f(q[0][1]) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + (col || INK) + '" stroke-width="' + (sw || 4) + '" fill="none" stroke-linecap="round"/>'; });
  return s;
}

// ══ الرجل من الجنب: الكعب على الشمال والصوابع لليمين. (x, y) = تحت الكعب من ورا ══
// o: cracks (0..1)، red (الشقوق بتنزف)، dry (قشر أبيض)، shine (فازلين بيلمع)، sock (0..1 الشراب داخل)، wet (نقط ميه)
var FOOT = "M30 -300 C32 -236 46 -186 42 -152 C38 -120 12 -100 2 -72 C-6 -46 -4 -14 12 -4 C26 4 70 4 96 2 C130 -6 190 -12 232 -4 C256 0 272 3 300 3 L352 3 C368 3 380 -4 378 -14 C376 -24 366 -31 348 -31 C324 -33 300 -37 270 -47 C236 -59 196 -77 160 -105 C138 -123 120 -152 116 -192 L112 -300 Z";
// خط حافة الكعب (ورا وتحت) اللي الشقوق بتطلع منه
var HEELRIM = [[34, -150], [18, -118], [4, -86], [-2, -56], [0, -28], [12, -6], [34, 2], [62, 3], [92, 2]];
function footS(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", id = "ft" + (++CLIPN);
  g += '<path d="' + FOOT + '" fill="' + SKINB + '"/>';
  g += '<clipPath id="' + id + '"><path d="' + FOOT + '"/></clipPath><g clip-path="url(#' + id + ')">';
  g += '<path d="M-20 -14 C40 -2 110 -6 160 -18 C200 -24 240 -14 300 -8 L400 -10 L400 20 L-20 20 Z" fill="' + SKINS + '" opacity=".55"/>';   // ضل بطن الرجل
  g += '<path d="M-10 -60 C10 -30 30 -10 70 -6 L40 20 L-20 20 Z" fill="' + SKINS + '" opacity=".35"/>';   // تدوير الكعب
  g += '<path d="M44 -300 C52 -230 62 -180 56 -150" stroke="' + SKINS + '" stroke-width="10" fill="none" opacity=".6"/>';   // وتر أكيليس
  var dry = o.dry || 0, cr = o.cracks || 0;
  if (dry > 0 || cr > 0) g += op(Math.max(dry, cr * 0.8), '<path d="' + smooth(HEELRIM) + '" stroke="#f1e2bf" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + smooth(HEELRIM) + '" stroke="#e8d3a6" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>');   // جلد ميت أصفر ناشف على الحافة
  if (dry > 0) for (var q = 0; q < 8; q++) { var pt = along(HEELRIM, 0.08 + q * 0.11); g += op(dry, '<path d="M' + f(pt[0] + 4) + ' ' + f(pt[1] - 6) + ' q6 -5 11 1" stroke="#b9a37a" stroke-width="1.6" fill="none"/>'); }
  if (cr > 0) for (var i = 0; i < 9; i++) {   // شقوق رفيعة طالعة من الحافة لجوه
    var kk = clamp(cr * 1.6 - hash(i + 31) * 0.6); if (kk <= 0) continue;
    var a = along(HEELRIM, 0.3 + i * 0.075), b = along(HEELRIM, 0.3 + i * 0.075 + 0.02), nx = b[1] - a[1], ny = -(b[0] - a[0]), nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
    var L_ = (14 + hash(i) * 14) * kk, P = [[a[0] - nx * 3, a[1] - ny * 3]];
    for (var j = 1; j <= 3; j++) P.push([a[0] + nx * L_ * j / 3 + (hash(i * 3 + j) - 0.5) * 7, a[1] + ny * L_ * j / 3 + (hash(i * 5 + j) - 0.5) * 7]);
    var d = poly(P); g += '<path d="' + d + '" stroke="#5a3626" stroke-width="' + f(2.4 + 2.2 * kk) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kk > 0.6) { var m = P[2]; g += '<path d="M' + f(m[0]) + ' ' + f(m[1]) + ' l' + f(nx * 8 + ny * 8) + ' ' + f(ny * 8 - nx * 8) + '" stroke="#6b4632" stroke-width="1.4" fill="none" stroke-linecap="round"/>'; }
    if (o.red) g += '<path d="' + d + '" stroke="' + RED + '" stroke-width="1.2" fill="none" opacity="' + f(o.red) + '"/>';
  }
  if (o.shine) g += op(o.shine, E(60, -40, 90, 50, "#fffbe8", 0, ' opacity=".55"') + '<path d="M20 -70 q30 -20 70 -10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + f(0.6 + 0.3 * Math.sin(t * 4)) + '"/>');
  if (o.wet) for (var w = 0; w < 6; w++) { var p = (t * 0.5 + hash(w)) % 1; g += op(o.wet * (1 - p), circle(30 + hash(w + 2) * 260, -90 + hash(w + 5) * 70 + p * 30, 5, WATER, false, 1.2)); }
  g += '</g>';
  g += '<path d="' + FOOT + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
  g += E(76, -138, 15, 12, "none", 1.6, ' opacity=".45"');   // عضمة الكاحل
  g += '<path d="M120 -186 C130 -150 150 -122 176 -100" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".3"/>';   // وش الرجل
  // الصوابع: صباع كبير بضفر، وتلات خطوط للصوابع الصغيرة
  g += '<path d="M318 -33 C320 -20 318 -8 312 2" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".55"/><path d="M296 -38 C300 -26 298 -12 292 2" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".35"/>';
  g += '<path d="M352 -30 C364 -31 372 -26 374 -18 C366 -16 356 -18 350 -22 Z" fill="#f6dcd0" stroke="' + INK + '" stroke-width="1.5"/>';
  g += '<path d="M342 -2 q10 3 22 0" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".4"/>';
  if (o.sock) { var sk = clamp(o.sock), id2 = "sk" + (++CLIPN); g += '<clipPath id="' + id2 + '"><path d="' + FOOT + '" transform="translate(-4 -2) scale(1.03)"/></clipPath><g clip-path="url(#' + id2 + ')"><g transform="translate(' + f(lerp(420, 0, sk)) + ' 0)"><rect x="-20" y="-200" width="420" height="220" fill="#f2f0ea"/><rect x="-20" y="-200" width="420" height="220" fill="url(#hatch)" opacity=".4"/><rect x="-20" y="-200" width="160" height="26" fill="#cfd8de"/>' + line(-20, -174, 140, -174, INK, 2) + '</g></g>' + op(sk > 0.9 ? 1 : 0, '<path d="' + FOOT + '" transform="translate(-4 -2) scale(1.03)" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ قطاع الكعب: عضمة فوق، وسادة دهون، أدمة فيها غدد عرق، بشرة حية، وطبقة الطوب الميت تحت (السطح بيلمس الأرض عند y=790) ══
var HX0 = 80, HX1 = 560, YB = 790, YC = 712, YL = 690, YD = 590, YF = 370, YT = 250;
// o: t، dry، press (وسادة بتتفرش)، crack (عمق الشرخ 0..1)، blood، water (ميه داخلة)، urea (الطوب بيدوب)، seal (طبقة فازلين)، sweat، ground، glowC (الطبقة الميتة منورة)، thick (مسطرة)
function heelSec(o) {
  o = o || {}; var t = o.t || 0, g = "", id = "hs" + (++CLIPN), pr = clamp(o.press || 0), sx = 1 + 0.16 * pr, sy = 1 - 0.07 * pr;
  var clip = "M" + HX0 + " 262 Q140 242 200 258 T320 256 T440 254 T560 260 L560 " + YB + " L" + HX0 + " " + YB + " Z";
  var inner = "";
  // العضمة
  inner += '<rect x="0" y="200" width="640" height="' + (YF - 200) + '" fill="' + BONE + '"/>';
  for (var i = 0; i < 40; i++) inner += circle(HX0 + hash(i) * 480, 270 + hash(i + 9) * 90, 3 + hash(i + 4) * 5, "#e2d8bf", false, 1);
  inner += line(0, YF, 640, YF, INK, 2.2);
  // وسادة الدهون: فصوص صفرا بينها حواجز
  inner += '<rect x="0" y="' + YF + '" width="640" height="' + (YD - YF) + '" fill="#f7e7b6"/>';
  for (var r = 0; r < 5; r++) for (var c = 0; c < 12; c++) { var cx = HX0 - 10 + c * 44 + (r % 2) * 22, cy = YF + 24 + r * 42; inner += E(cx, cy, 20, 18, FATC, 1.4) + circle(cx - 6, cy - 6, 4, "#fbecb8", false, 0); }
  inner += line(0, YD, 640, YD, INK, 2.2);
  // الأدمة
  inner += '<rect x="0" y="' + YD + '" width="640" height="' + (YL - YD) + '" fill="' + DERM + '"/><rect x="0" y="' + YD + '" width="640" height="' + (YL - YD) + '" fill="url(#hatch)" opacity=".35"/>';
  for (var q = 0; q < 10; q++) { var qx = HX0 + 20 + q * 50; inner += '<path d="M' + qx + ' ' + (YL + 2) + ' q8 -24 16 0" stroke="' + RED + '" stroke-width="2.4" fill="none"/>'; }   // شعيرات دموية
  [170, 330, 480].forEach(function (gx, k) {   // غدد العرق: كلكيعة وماسورة لحد السطح
    inner += '<path d="M' + gx + ' 630 c-14 -10 -14 14 0 4 c14 -10 14 14 0 4 c-14 -10 -14 14 0 4 c14 -10 14 14 0 4" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
    inner += '<path d="M' + gx + ' 646 C' + (gx + 8) + ' 680 ' + (gx - 8) + ' 720 ' + gx + ' ' + YB + '" stroke="' + WATERD + '" stroke-width="2" fill="none" stroke-dasharray="4 3"/>';
    if (o.sweat) { var p = (t * 0.5 + k / 3) % 1; inner += op(o.sweat, circle(gx + Math.sin(p * 6) * 4, lerp(646, YB, p), 4.5, WATER, false, 1)); }
  });
  // بشرة حية
  inner += '<rect x="0" y="' + YL + '" width="640" height="' + (YC - YL) + '" fill="' + LIVE + '"/>' + line(0, YL, 640, YL, INK, 1.6) + line(0, YC, 640, YC, INK, 1.8);
  // الطبقة الميتة: طوب
  var dry = clamp(o.dry || 0), wt = clamp(o.water || 0), ur = clamp(o.urea || 0), rows = 5, rh = (YB - YC) / rows;
  for (var rr = 0; rr < rows; rr++) {
    var yy = YC + rr * rh, off = (rr % 2) * 22, outer = rr >= 3, fade = outer ? 1 - ur * (rr === 4 ? 1 : 0.6) : 1;
    var col = wt > 0 ? "#dfd3b8" : (dry > 0.5 ? BRICKDRY : BRICK);
    for (var bx = -40; bx < 640; bx += 44) { var bb = R(bx + off, yy, 44, rh, col, 1.3, 2); inner += fade < 1 ? op(fade, bb) : bb; }
  }
  if (o.glowC) inner += op(o.glowC * (0.35 + 0.15 * Math.sin(t * 5)), '<rect x="0" y="' + YC + '" width="640" height="' + (YB - YC) + '" fill="' + ORANGE + '"/>');
  if (dry > 0) for (var fl = 0; fl < 9; fl++) { var fx = HX0 + 20 + fl * 52; inner += op(dry, '<path d="M' + fx + ' ' + (YB - 4) + ' l10 -10 l12 6" stroke="#b9a882" stroke-width="2" fill="none"/>'); }
  // ميه داخلة من تحت لجوه الطوب
  if (wt > 0) for (var wd = 0; wd < 16; wd++) { var pw = (t * 0.45 + hash(wd)) % 1, wy = lerp(YB + 50, YC + 8, pw * (o.seal ? 1 : 1)); inner += op(wt * Math.sin(pw * Math.PI), dropS(HX0 + 15 + hash(wd + 3) * 450, wy, 0.32, WATER)); }
  if (ur > 0) for (var ud = 0; ud < 12; ud++) { var pu = (t * 0.6 + hash(ud + 20)) % 1; inner += op(ur * (1 - pu), circle(HX0 + hash(ud + 7) * 470, YB - 10 + pu * 40, 3, "#d8c9a6", false, 0.8)); }
  // الشرخ
  var cr = clamp(o.crack || 0);
  if (cr > 0) {
    var D = 190 * cr, W = 56 * cr, cxx = 320, d = "M" + f(cxx - W / 2) + " " + YB + " L" + f(cxx - 8 * cr) + " " + f(YB - D * 0.45) + " L" + f(cxx - 2) + " " + f(YB - D * 0.8) + " L" + cxx + " " + f(YB - D) + " L" + f(cxx + 4) + " " + f(YB - D * 0.72) + " L" + f(cxx + 9 * cr) + " " + f(YB - D * 0.4) + " L" + f(cxx + W / 2) + " " + YB + " Z";
    inner += '<path d="' + d + '" fill="' + (o.ground ? FLOORT : PAPER) + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (o.blood) { inner += op(o.blood, '<path d="M' + f(cxx - 4) + ' ' + f(YB - D * 0.85) + ' L' + cxx + ' ' + f(YB - D) + ' L' + f(cxx + 4) + ' ' + f(YB - D * 0.75) + ' L' + f(cxx + 8) + ' ' + f(YB - D * 0.45) + ' L' + f(cxx - 8) + ' ' + f(YB - D * 0.45) + ' Z" fill="' + RED + '"/>'); var pb = (t * 0.7) % 1; inner += op(o.blood * (1 - pb), dropS(cxx, YB - D * 0.4 + pb * 90, 0.4, RED)); }
    [[-60, 0.6], [70, 0.5], [-150, 0.4], [150, 0.45]].forEach(function (q, k) { var dd = (YB - YC) * q[1] * clamp(cr * 1.4 - 0.2 * k); if (dd > 0) inner += '<path d="M' + (cxx + q[0]) + ' ' + YB + ' l-4 ' + f(-dd * 0.5) + ' l3 ' + f(-dd * 0.5) + '" stroke="' + INK + '" stroke-width="2.2" fill="none"/>'; });
  }
  g += '<clipPath id="' + id + '"><path d="' + clip + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><path d="' + clip + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // فازلين: طبقة بتلمع على السطح
  if (o.seal) g += op(o.seal, R(HX0 - 6, YB, HX1 - HX0 + 12, 18, VAS, 2.4, 8) + '<path d="M120 ' + (YB + 6) + ' H' + f(220 + 200 * (0.5 + 0.5 * Math.sin(t * 2))) + '" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
  var out = '<g transform="translate(320 ' + YB + ') scale(' + f(sx) + ' ' + f(sy) + ') translate(-320 -' + YB + ')">' + g + '</g>';
  if (o.ground) out = R(-600, YB + (o.seal ? 18 : 0), 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + (YB + (o.seal ? 18 : 0)) + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, YB + (o.seal ? 18 : 0), 1240, YB + (o.seal ? 18 : 0), INK, 3) + out;
  return out;
}
function secLabels(u, a) {   // أسماء الطبقات على اليمين
  a = a || 0; return label(500, 310, 600, 210, "عضم", GREY, ease((u - a) / 0.5), 24) + label(520, 480, 610, 470, "دهون", OLIVE, ease((u - a - 0.3) / 0.5), 24) + label(520, 640, 610, 640, "أدمة", ORANGE, ease((u - a - 0.6) / 0.5), 24);
}
function ruler(x, y0, y1, k, text) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y0, k); return line(x, y1, x, ym, INK, 3) + line(x - 10, y1, x + 10, y1, INK, 3) + (k > 0.95 ? line(x - 10, y0, x + 10, y0, INK, 3) : "") + (text ? T(text, x - 16, (y0 + y1) / 2 + 8, 22, ORANGE, 900, "end") : ""); }

// ══ جلد الدراع: بشرة رفيعة وشعرة وغدة دهنية بتطلع زيت ══
function armSkin(x, y, s, t, k) {
  var g = R(-150, -90, 300, 200, DERM, 2.6, 6) + R(-150, -90, 300, 16, LIVE, 2, 0) + R(-150, -90, 300, 6, BRICK, 1.4, 0);
  g += '<path d="M10 120 L10 -40 Q10 -70 24 -130" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 120 L10 -40 Q10 -70 24 -130" stroke="#5a4030" stroke-width="2.6" fill="none"/>';
  g += E(10, 30, 16, 60, "none", 2) + E(48, -10, 30, 22, FATC, 2.4) + T("غدة دهنية", 100, -46, 18, INK, 800);
  for (var i = 0; i < 5; i++) { var p = (t * 0.5 + i / 5) % 1; g += op(k * (1 - p * 0.5), circle(lerp(30, 14, p), lerp(-14, -100, p), 5, "#f2c14e", false, 1.2)); }
  g += op(k * (0.5 + 0.3 * Math.sin(t * 4)), E(0, -92, 110, 8, "#f2c14e", 0, ' opacity=".7"'));
  return G(x, y, s, g);
}
// ══ أدوات ══
function slipper(x, y, s) { return G(x, y, s, shape("M-10 -6 C-14 -18 0 -22 40 -20 L330 -16 C360 -14 370 0 350 8 L0 10 C-10 10 -12 2 -10 -6 Z", "#5d9a8a", true, 2.4) + '<path d="M230 -18 C240 -70 290 -72 310 -16" stroke="' + INK + '" stroke-width="16" fill="none"/><path d="M230 -18 C240 -70 290 -72 310 -16" stroke="#e08a3c" stroke-width="11" fill="none"/>'); }
function scaleW(x, y, s, k, t) { var a = lerp(-60, 40, clamp(k)) + Math.sin(t * 6) * 3 * clamp(k); return G(x, y, s, R(-90, -30, 180, 60, "#e9e6de", 2.6, 16) + circle(0, -4, 22, "#fff", false, 2) + line(0, -4, Math.cos((a - 90) * Math.PI / 180) * 18, -4 + Math.sin((a - 90) * Math.PI / 180) * 18, RED, 3)); }
function showerH(x, y, s, t, k) {
  var g = '<path d="M-200 -120 L-40 -120 Q0 -120 0 -80 L0 -60" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-200 -120 L-40 -120 Q0 -120 0 -80 L0 -60" stroke="' + STEEL + '" stroke-width="7" fill="none"/>' + shape("M-50 -60 L50 -60 L36 -36 L-36 -36 Z", STEEL, false, 2.4);
  for (var i = 0; i < 9; i++) { var xx = -32 + i * 8, p = (t * 1.6 + hash(i)) % 1; g += line(xx, -34 + p * 180, xx * 1.4, -34 + p * 180 + 26, WATERD, 3); }
  for (var j = 0; j < 4; j++) { var q = (t * 0.35 + j / 4) % 1; g += op(k * (1 - q), '<path d="M' + f(-80 + j * 50) + ' ' + f(-60 - q * 120) + ' q-14 -20 0 -40 q14 -20 0 -40" stroke="#bbb" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
function gluco(x, y, s, t, k) { var b = 0.6 + 0.4 * Math.sin(t * 5); return G(x, y, s, R(-60, -100, 120, 200, "#5b6b78", 2.8, 22) + R(-44, -82, 88, 70, "#cfe6d0", 2, 6) + op(b, T("٢٠٠", 0, -32, 34, INK, 900)) + T("mg/dL", 0, -16, 12, INK, 700) + circle(0, 40, 18, "#8a99a5", false, 2) + R(-8, 100, 16, 50, "#f4efe0", 2, 2)); }
function thyroid(x, y, s, t, k) { var g = R(-40, -140, 80, 280, SKINB, 0, 30) + '<path d="M-4 -140 L-4 140 M4 -140 L4 140" stroke="#e8b9a3" stroke-width="10"/>'; g += shape("M0 10 C-20 -6 -30 -60 -58 -64 C-90 -66 -96 0 -70 40 C-50 66 -20 50 0 30 C20 50 50 66 70 40 C96 0 90 -66 58 -64 C30 -60 20 -6 0 10 Z", "#d77a73", true, 2.6); return G(x, y, s, g) + zzz(x + 70 * s, y - 70 * s, t, k, BLUE); }
function basin(x, y, s, t, inner) {
  var g = inner || "";
  g += '<path d="M-260 -150 L260 -150 L230 40 Q226 60 206 60 L-206 60 Q-226 60 -230 40 Z" fill="' + WATER + '" opacity=".25" stroke="' + INK + '" stroke-width="3"/>';
  var wv = "M-255 -120"; for (var xx = -255; xx <= 255; xx += 15) wv += " L" + xx + " " + f(-120 + Math.sin(xx / 25 + t * 3) * 4); g += '<path d="' + wv + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
  g += R(-270, -162, 540, 16, "#c96f4a", 2.6, 8);
  for (var j = 0; j < 4; j++) { var q = (t * 0.35 + j / 4) % 1; g += op(1 - q, '<path d="M' + f(-150 + j * 100) + ' ' + f(-170 - q * 110) + ' q-14 -20 0 -40 q14 -20 0 -40" stroke="#c4b9a6" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
function pumice(x, y, s) { var g = shape("M-60 -20 C-56 -44 40 -48 60 -22 C70 0 50 26 0 26 C-50 26 -66 4 -60 -20 Z", "#a9a49a", false, 2.6); for (var i = 0; i < 14; i++) g += circle(-46 + hash(i) * 92, -26 + hash(i + 5) * 44, 2.5 + hash(i + 9) * 3, "#7d786f", false, 0); return G(x, y, s, g); }
function razor(x, y, s, rot) { var g = R(-80, -36, 160, 72, "#d4d7da", 2.6, 6) + '<rect x="-80" y="-36" width="160" height="72" rx="6" fill="url(#hatch)" opacity=".5"/>' + line(-74, -30, 74, -30, "#fff", 3) + line(-74, 30, 74, 30, "#fff", 3) + R(-46, -7, 92, 14, PAPER, 2, 7) + circle(-58, 0, 9, PAPER, false, 2) + circle(58, 0, 9, PAPER, false, 2); return G(x, y, s, g, rot); }
function scissors(x, y, s, rot) { return G(x, y, s, '<path d="M-6 0 L-30 -150 M6 0 L30 -150" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/><path d="M-6 0 L-30 -150 M6 0 L30 -150" stroke="' + STEEL + '" stroke-width="8" stroke-linecap="round"/>' + circle(-26, 40, 26, "none", false, 0) + '<circle cx="-26" cy="40" r="24" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="-26" cy="40" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="7"/><circle cx="26" cy="40" r="24" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="26" cy="40" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>' + circle(0, 2, 6, INK, false, 0), rot); }
function creamTube(x, y, s, t, k, text) { var sq = clamp(k); return G(x, y, s, shape("M-50 -120 L50 -120 L60 160 L-60 160 Z", "#f6f3ea", true, 2.8) + R(-62, 154, 124, 18, "#4f7aa0", 2.4, 3) + R(-22, -160, 44, 40, "#4f7aa0", 2.4, 6) + T(text || "UREA", 0, 40, 28, BLUE, 900) + T("٢٠٪", 0, 84, 30, ORANGE, 900) + (sq > 0 ? E(0, -172 - sq * 24, 16, 10 + sq * 16, "#fffdf6", 2) : "")); }
function towel(x, y, s, t) { var w = Math.sin(t * 3) * 6; return G(x, y, s, shape("M-120 -60 L120 -60 L" + f(126 + w) + " 60 L" + f(-114 + w) + " 60 Z", "#f6f3ea", false, 2.6) + R(-120, -40, 246, 14, "#6f9f94", 0) + R(-120, 34, 246, 14, "#6f9f94", 0)); }
function jar(x, y, s, t, text) { return G(x, y, s, R(-70, -60, 140, 120, "#f4efd9", 2.8, 18) + R(-76, -84, 152, 34, "#4f7aa0", 2.6, 6) + R(-70, -20, 140, 46, "#fff", 2, 0) + T(text || "فازلين", 0, 12, 26, BLUE, 900) + '<path d="M-50 -40 v70" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>'); }
function moonWin(x, y, t) { return R(x - 90, y - 110, 180, 220, "#26324a", 3, 6) + circle(x + 30, y - 40, 30, "#f4e7b0", false, 2) + circle(x + 44, y - 50, 26, "#26324a", false, 0) + star(x - 40, y + 10, 6 + Math.sin(t * 4), "#f4e7b0") + star(x + 20, y + 60, 5, "#f4e7b0") + line(x, y - 110, x, y + 110, INK, 3) + line(x - 90, y, x + 90, y, INK, 3); }
function derrick(x, y, s, t) {
  var g = '<path d="M-90 0 L-20 -420 L20 -420 L90 0" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M-90 0 L-20 -420 L20 -420 L90 0" stroke="' + WOOD + '" stroke-width="7" fill="none"/>';
  for (var i = 1; i < 6; i++) { var yy = -i * 70, w = lerp(90, 20, i / 6); g += line(-w, yy, w, yy, INK, 6) + line(-w, yy, w, yy, WOOD, 3) + line(-w, yy, lerp(90, 20, (i - 1) / 6), yy + 70, INK, 3); }
  g += R(-30, -460, 60, 40, "#b98a5a", 2.4) + R(-140, -60, 80, 60, "#b98a5a", 2.4, 4) + line(0, -420, 0, -60 + 30 * Math.sin(t * 3), INK, 3);
  return G(x, y, s, g);
}
function pipeW(x, y, s, t, k) { var g = R(-260, -26, 520, 52, "#7c7468", 3, 10) + '<rect x="-260" y="-26" width="520" height="52" fill="url(#hatch)"/>'; for (var i = 0; i < 6; i++) { var bx = -200 + i * 80; g += shape("M" + (bx - 26) + " -24 C" + (bx - 24) + " -46 " + (bx + 24) + " -46 " + (bx + 26) + " -24 L" + (bx + 18) + " " + f(20 + 10 * Math.sin(t * 2 + i)) + " C" + (bx + 10) + " " + f(40 + 10 * Math.sin(t * 2 + i)) + " " + (bx - 10) + " " + f(40 + 10 * Math.sin(t * 2 + i)) + " " + (bx - 18) + " 20 Z", WAX, false, 2.2); } return G(x, y, s, g); }
function spoon(x, y, s, rot) { return G(x, y, s, line(0, 0, 0, 160, INK, 12) + line(0, 0, 0, 160, STEEL, 7) + E(0, -20, 30, 42, STEEL, 2.6) + E(0, -24, 20, 26, VAS, 1.6), rot); }
function doctorF(x, y, s, t) { return person(x, y, s, lerpPose(POSE.STAND, POSE.STAND, 0), { who: "fikri", coat: 1, flip: 1 }); }
function oldMan(x, y, s, P, o) { var h = HAIRC; HAIRC = "#c9c5bc"; var r = person(x, y, s, P, o); HAIRC = h; return r; }


// ══ الرجل مفتوحة من الكعب: طبقات الجلد ماشية مع بطن الرجل، وجوه الكعب دهون وعضمة ══
// o: t، glow (الطبقة الميتة منورة)، dry، sweat، noOil (دايرة مكان الغدة الدهنية)، press (الوسادة بتتفرش)، cracks، ground
var SOLE = [[40, -160], [26, -128], [10, -96], [0, -64], [-2, -34], [8, -10], [30, 1], [62, 3], [96, 2], [130, -5], [190, -11], [232, -4], [270, 2], [300, 3], [350, 3]];
var CUTW = "M-30 -172 L172 -172 L218 30 L-30 30 Z";
function solePt(fr, off) { var a = along(SOLE, fr), b = along(SOLE, Math.min(1, fr + 0.01)), nx = b[1] - a[1], ny = -(b[0] - a[0]), nl = Math.hypot(nx, ny) || 1; return [a[0] + nx / nl * off, a[1] + ny / nl * off]; }
var CALC = "M30 -150 C64 -162 116 -132 150 -102 C162 -90 152 -74 130 -74 C104 -74 86 -64 68 -54 C48 -44 26 -48 18 -68 C10 -92 14 -136 30 -150 Z";
var FATP = "M10 -76 C18 -48 44 -42 68 -54 C86 -64 110 -74 140 -72 L190 -60 L190 20 L-20 20 Z";
function heelFoot(x, y, s, o) {
  o = o || {}; var t = o.t || 0, pr = clamp(o.press || 0), dry = clamp(o.dry || 0), id = "hf" + (++CLIPN), id2 = "hw" + (++CLIPN), id3 = "fp" + (++CLIPN);
  var C = 8, Lv = 2, Dm = 8, sd = smooth(SOLE), inner = "";
  inner += '<rect x="-60" y="-320" width="340" height="360" fill="#f0bfa8"/><rect x="-60" y="-320" width="340" height="360" fill="url(#hatch)" opacity=".3"/>';
  // وسادة الدهون: فصوص صفرا، بتتفرش للجناب مع الضغط
  var fat = '<path d="' + FATP + '" fill="#f7e3a6"/>';
  for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) fat += E(-4 + c * 20 + (r % 2) * 10, -66 + r * 17, 9.5, 8, FATC, 1);
  inner += '<clipPath id="' + id3 + '"><path d="' + FATP + '"/></clipPath><g transform="translate(60 0) scale(' + f(1 + 0.22 * pr) + ' ' + f(1 - 0.12 * pr) + ') translate(-60 0)"><g clip-path="url(#' + id3 + ')">' + fat + '</g></g>';
  inner += G(0, 7 * pr, 1, shape(CALC, BONE, false, 2.4) + '<path d="M40 -120 C70 -126 104 -110 126 -96 M34 -96 C60 -100 88 -90 104 -80" stroke="#d9cfb3" stroke-width="3" fill="none"/>');
  // طبقات الجلد على بطن الرجل
  var cc = dry > 0.5 ? BRICKDRY : BRICK;
  inner += '<path d="' + sd + '" stroke="' + INK + '" stroke-width="' + (2 * (C + Lv + Dm) + 2) + '" fill="none"/><path d="' + sd + '" stroke="' + DERM + '" stroke-width="' + (2 * (C + Lv + Dm)) + '" fill="none"/>';
  inner += '<path d="' + sd + '" stroke="' + LIVE + '" stroke-width="' + (2 * (C + Lv)) + '" fill="none"/>';
  inner += '<pattern id="brk' + id + '" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="8" height="4" fill="' + cc + '"/><path d="M0 0 H8 M0 2 H8 M0 0 V2 M4 2 V4" stroke="' + INK + '" stroke-width=".5" opacity=".55"/></pattern>';
  inner += '<path d="' + sd + '" stroke="' + INK + '" stroke-width="' + (2 * C + 1.2) + '" fill="none"/><path d="' + sd + '" stroke="url(#brk' + id + ')" stroke-width="' + (2 * C) + '" fill="none"/>';
  if (o.glow) inner += op(o.glow * (0.4 + 0.2 * Math.sin(t * 5)), '<path d="' + sd + '" stroke="' + ORANGE + '" stroke-width="' + (2 * C) + '" fill="none"/>');
  if (o.urea) inner += op(o.urea * 0.85, '<path d="' + sd + '" stroke="#efd2b8" stroke-width="' + (2 * C) + '" fill="none"/>');   // الطبقة الميتة بقت طرية
  if (o.water) for (var wd = 0; wd < 10; wd++) { var pw = (t * 0.5 + hash(wd + 50)) % 1, fr = 0.22 + hash(wd + 60) * 0.5, q = solePt(fr, lerp(-14, C * 0.8, pw)); inner += op(o.water * Math.sin(pw * Math.PI), circle(q[0], q[1], 2.6, WATER, false, 0.8)); }
  [0.3, 0.42, 0.54].forEach(function (fr, k) { var g0 = solePt(fr, C + Lv + Dm * 0.6); inner += '<path d="M' + f(g0[0] - 4) + ' ' + f(g0[1]) + ' c2 -5 6 5 8 0" stroke="' + WATERD + '" stroke-width="1.8" fill="none"/>'; if (o.sweat) { var pp = (t * 0.6 + k / 3) % 1, g1 = solePt(fr, (C + Lv + Dm * 0.6) * (1 - pp)); inner += op(o.sweat, circle(g1[0], g1[1], 2.4, WATER, false, 0.8)); } });
  if (o.noOil) { var gp = solePt(0.36, C + Lv + Dm * 0.5); inner += op(o.noOil, '<circle cx="' + f(gp[0]) + '" cy="' + f(gp[1]) + '" r="9" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="3 3"/>'); }
  // الشرخ: شق على شكل V من بطن الكعب لجوه
  var cr = clamp(o.crack || 0);
  if (cr > 0) { var fr0 = 0.4, w = 0.018 * cr, A = solePt(fr0 - w, -2), B = solePt(fr0 + w, -2), M1 = solePt(fr0 - w * 0.3, 10 * cr), M2 = solePt(fr0 + w * 0.2, 12 * cr), TIP = solePt(fr0, (C + Lv + Dm * 0.8) * cr);
    inner += '<path d="M' + f(A[0]) + ' ' + f(A[1]) + ' L' + f(M1[0]) + ' ' + f(M1[1]) + ' L' + f(TIP[0]) + ' ' + f(TIP[1]) + ' L' + f(M2[0]) + ' ' + f(M2[1]) + ' L' + f(B[0]) + ' ' + f(B[1]) + ' Z" fill="' + (o.ground ? FLOORT : PAPER) + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    if (o.blood) inner += op(o.blood, '<path d="M' + f(M1[0]) + ' ' + f(M1[1]) + ' L' + f(TIP[0]) + ' ' + f(TIP[1]) + ' L' + f(M2[0]) + ' ' + f(M2[1]) + ' Z" fill="' + RED + '"/>'); }
  var g = footS(0, 0, 1, { t: t, dry: dry, cracks: o.cracks || 0 });
  g += '<clipPath id="' + id + '"><path d="' + FOOT + '"/></clipPath><clipPath id="' + id2 + '"><path d="' + CUTW + '"/></clipPath>';
  g += '<g clip-path="url(#' + id + ')"><g clip-path="url(#' + id2 + ')">' + inner + '</g><path d="M-30 -172 L172 -172 L218 30" stroke="' + INK + '" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/></g>';
  g += '<path d="' + FOOT + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  if (o.water) for (var wo = 0; wo < 8; wo++) { var pq = (t * 0.5 + hash(wo + 70)) % 1, fo = 0.24 + hash(wo + 80) * 0.45, qo = solePt(fo, lerp(-30, -4, pq)); g += op(o.water * (1 - pq) * 0.9, dropS(qo[0], qo[1], 0.12, WATER)); }
  if (o.urea) for (var uf = 0; uf < 8; uf++) { var pu = (t * 0.6 + hash(uf + 90)) % 1, fu = 0.25 + hash(uf + 95) * 0.45, qu = solePt(fu, -2 - pu * 26); g += op(o.urea * (1 - pu), R(qu[0] - 2.5, qu[1] - 1.5, 5, 3, BRICK, 0.6, 1)); }
  var out = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
  if (o.ground) out = R(-600, y + 3 * s, 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + f(y + 3 * s) + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, y + 3 * s, 1240, y + 3 * s, INK, 3) + out;
  return out;
}
function hp(x, y, s, lx, ly) { return [x + lx * s, y + ly * s]; }   // نقطة جوه الرجل الكبيرة

// ══ رجل حافية في شبشب مفتوح من ورا (بدل الجزمة في person) ══
function slipperR(p, a) {
  var g = R(-10, 5, 40, 3.4, "#5d9a8a", 1.2, 1.5) + '<path d="M-6 -5 C2 -8 10 -6 16 -3 C24 -2 29 1 28 5 L-7 5 C-9 1 -8 -3 -6 -5 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  g += '<path d="M10 5 C11 -6 22 -6 24 5" stroke="' + INK + '" stroke-width="4.6" fill="none"/><path d="M10 5 C11 -6 22 -6 24 5" stroke="#e08a3c" stroke-width="3" fill="none"/>';
  return G(p[0], p[1], 1, g, a);
}
function inSlippers(fn) { var old = shoeR; shoeR = slipperR; var r = fn(); shoeR = old; return r; }
// ══ راجل وزنه زيادة من الجنب (وشه لليمين)، رجليه تخان زي جسمه. (x, y) = تحت رجليه ══
var PANTF = "#4a4f5a", PANTFD = "#3a3e48", SHIRTF = "#c0703f", SHIRTFD = "#a35c31";
function fatMan(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2) * 1.5, g = "";
  var leg = function (x0, col) { return '<path d="M' + x0 + ' -170 L' + (x0 + 2) + ' -14" stroke="' + INK + '" stroke-width="54" stroke-linecap="round"/><path d="M' + x0 + ' -170 L' + (x0 + 2) + ' -14" stroke="' + col + '" stroke-width="48" stroke-linecap="round"/>'; };
  g += leg(-6, PANTFD) + E(14, -6, 34, 12, "#2a2622", 2) + leg(12, PANTF) + E(34, -4, 36, 13, "#2a2622", 2);
  var body = "";
  body += shape("M-44 -150 C-60 -210 -52 -280 -14 -300 L32 -300 C62 -286 72 -258 78 -222 C100 -184 98 -140 64 -122 C30 -106 -24 -110 -42 -130 Z", SHIRTF, true, 2.6);   // جسم وكرش
  body += '<path d="M60 -128 C40 -116 0 -116 -30 -126" stroke="' + SHIRTFD + '" stroke-width="3" fill="none"/>' + R(-42, -150, 104, 14, "#2a2622", 1.6, 4);
  body += '<path d="M6 -288 C2 -240 8 -200 22 -170" stroke="' + INK + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M6 -288 C2 -240 8 -200 22 -170" stroke="' + SHIRTFD + '" stroke-width="28" fill="none" stroke-linecap="round"/>' + circle(24, -164, 14, SKINB, false, 2);   // الدراع
  body += R(-12, -320, 34, 26, SKINB, 2, 8);   // رقبة قصيرة
  body += circle(6, -352, 40, SKINB, false, 2.6) + '<path d="M18 -318 C30 -312 44 -318 44 -330" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';   // راس ودقن مزدوجة
  body += '<path d="M-32 -362 C-36 -400 20 -408 44 -376 C30 -384 10 -386 0 -378 C-10 -372 -20 -360 -32 -362 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -350, 9, SKINB, false, 1.6) + circle(26, -358, 4, INK, false, 0) + line(18, -372, 34, -370, INK, 3) + '<path d="M44 -352 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + line(28, -332, 40, -334, INK, 2.4);
  body += op(0.8, dropS(36, -380 + ((t * 0.6) % 1) * 30, 0.22, WATER));   // عرق
  g += '<g transform="translate(0 ' + f(b) + ')">' + body + '</g>';
  return G(x, y, s, g);
}
// ══════════════ المشاهد ══════════════
var FX = 150, FY = 880, FS = 1.25;   // مكان الرجل الكبيرة
// 0: كعب متشقق زي الأرض العطشانة
shot(0, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + card(70, 170, 500, 300, "#e5c896") + '<rect x="70" y="170" width="500" height="300" fill="url(#hatch)" opacity=".4"/>' + crackNet(70, 170, 500, 300, ease((u - 0.2) / 1.6), "#6b4a2a", 5) + sunS(520, 200, 30, t);
  s += footS(110, 900, 1.15, { t: t, cracks: ease((u - 0.8) / 1.4), dry: 0.8 }) + ring(150, 860, 85, t, ease((u - 1.6) / 0.6));
  return s;
});
// 1: ليه الكعب بالذات مش الإيد ولا الركبة
shot(1, camMove([320, 580, 1.0], [320, 570, 1.04]), function (u, d, t) {
  var s = paper();
  s += pbub(160, 330, (u - 0.1) / 0.4, card(-100, -120, 200, 240, "#f8f2e4") + palmHand(0, 0, 1.05)) + pbub(160, 480, (u - 0.4) / 0.4, tag("الإيد", 0, 0, 1, OLIVE, 24));
  s += pbub(480, 330, (u - 0.7) / 0.4, card(-100, -120, 200, 240, "#f8f2e4") + bentLeg(22, 0, 0.78)) + pbub(480, 480, (u - 1.0) / 0.4, tag("الركبة", 0, 0, 1, OLIVE, 24));
  s += footS(120, 930, 1.0, { t: t, cracks: 0.9, dry: 0.7 }) + ring(160, 895, 75, t, ease((u - 1.4) / 0.6)) + qMark(520, 720, (u - 1.8) / 0.4, t, 0.8);
  return s;
});
// 2: أتخن طبقة خارجية في الجسم: الرجل مفتوحة من الكعب
var BX = 40, BY = 900, BS = 1.6;
shot(2, camMove([320, 640, 1.0], [300, 680, 1.08]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, glow: ease((u - 1.4) / 0.5) }), b = hp(BX, BY, BS, 80, -110), fa = hp(BX, BY, BS, 70, -40), sk = hp(BX, BY, BS, 96, -4);
  s += label(b[0], b[1], 340, 470, "عضمة الكعب", GREY, ease((u - 0.5) / 0.5), 26) + label(fa[0], fa[1], 340, 560, "دهون", OLIVE, ease((u - 0.8) / 0.5), 26) + label(sk[0], sk[1], 300, 1000, "أتخن طبقة جلد", ORANGE, ease((u - 1.4) / 0.6), 30);
  return s;
});
// 3: خلايا ميتة متراصة زي الطوب (الكاميرا بتقرب على بطن الكعب)
shot(3, camMove([300, 700, 1.0], [160, 840, 2.2]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, glow: 0.4 + 0.4 * Math.sin(t * 2) }), p = hp(BX, BY, BS, 62, -6);
  s += label(p[0], p[1], 50, 990, "خلايا ميتة", OLIVE, ease((u - 1.4) / 0.5), 16) + pbub(240, 1040, (u - 2.0) / 0.4, G(0, 0, 0.5, card(-80, -40, 160, 80, "#f8f2e4") + R(-60, -24, 40, 18, BRICK, 1.6, 2) + R(-16, -24, 40, 18, BRICK, 1.6, 2) + R(-38, -2, 40, 18, BRICK, 1.6, 2) + R(6, -2, 40, 18, BRICK, 1.6, 2)) + T("زي الطوب", 0, 46, 14, ORANGE, 900));
  return s;
});
// 4: الدراع فيه غدة دهنية، بطن الرجل مفيهاش
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + pbub(320, 330, (u - 0.1) / 0.4, armSkin(0, 0, 1.2, t, 1)) + tag("جلد الدراع", 320, 170, (u - 0.3) / 0.4, BLUE, 26);
  var X4 = 60, Y4 = 980, S4 = 1.3, g = hp(X4, Y4, S4, solePt(0.4, 21)[0], solePt(0.4, 21)[1]);
  s += heelFoot(X4, Y4, S4, { t: t, noOil: ease((u - 1.8) / 0.4) }) + tag("بطن الرجل", 450, 640, (u - 1.2) / 0.4, ORANGE, 26);
  s += crossMark(g[0], g[1], 0.8, (u - 2.2) / 0.4) + nb("صفر غدد دهنية", 430, 760, (u - 2.6) / 0.4, 22);
  return s;
});
// 5: مفيش زيت طبيعي يرطّبه (العرق بس)
shot(5, camMove([300, 700, 1.0], [260, 760, 1.15]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, sweat: 1 }), p = (u * 0.6) % 1, h = hp(BX, BY, BS, 30, 8);
  s += op(1 - p, dropS(h[0] + 30, lerp(420, h[1] - 30, p), 0.8, "#f2c14e")) + crossMark(h[0] + 30, 450, 0.8, (u - 1.2) / 0.4) + tag("مفيش زيت", 420, 470, (u - 1.0) / 0.4, ORANGE, 28);
  var gl = hp(BX, BY, BS, solePt(0.45, 23)[0], solePt(0.45, 23)[1]); s += label(gl[0], gl[1], 300, 1010, "غدد عرق بس", BLUE, ease((u - 1.6) / 0.5), 24);
  return s;
});
// 6: الجلد ينشف: تخين وناشف ومش بيتمط
shot(6, camMove([300, 700, 1.0], [220, 800, 1.3]), function (u, d, t) {
  var dk = ease((u - 0.2) / 1.0), tug = Math.abs(Math.sin(u * 2.4)), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: dk, cracks: dk * tug * 0.5 });
  var a = hp(BX, BY, BS, 40, 14), b = hp(BX, BY, BS, 140, 6);
  s += arrow(a[0] + 20, a[1] + 26, a[0] - 70 - 14 * tug, a[1] + 26, ORANGE, 6, ease((u - 1.2) / 0.4)) + arrow(b[0] - 20, a[1] + 26, b[0] + 70 + 14 * tug, a[1] + 26, ORANGE, 6, ease((u - 1.2) / 0.4));
  s += tag("ناشف", 360, 620, (u - 0.6) / 0.4, ORANGE, 24) + tag("مش بيتمط", 360, 700, (u - 1.8) / 0.4, ORANGE, 24);
  return s;
});
// 7: شخص ماشي، ومع كل خطوة وزن جسمه بيضغط على وسادة الدهون في كعبه
function swapLegs(P) { var o = {}; for (var k in P) o[k] = P[k]; o.th1 = P.th2; o.th2 = P.th1; o.sh1 = P.sh2; o.sh2 = P.sh1; o.ua1 = P.ua2; o.ua2 = P.ua1; o.fa1 = P.fa2; o.fa2 = P.fa1; return o; }
shot(7, camMove([320, 560, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var ph = (u * 0.9) % 1, k = 0.5 - 0.5 * Math.cos(ph * 6.283), P = lerpPose(POSE.WALK, swapLegs(POSE.WALK), k), S1 = 1.9, wy = 400;
  var step = Math.max(0, Math.cos(ph * 6.283));   // اللحظة اللي الكعب نازل فيها على الأرض
  var s = paper() + line(-600, wy + 92 * S1, 1240, wy + 92 * S1, INK, 3) + person(150, wy, S1, P, { who: "zizo" });
  s += G(370, 230 + 14 * step, 0.8, shape("M-50 -70 L50 -70 L50 0 L90 0 L0 80 L-90 0 L-50 0 Z", ORANGE, true, 3)) + nb("وزن جسمك", 370, 150, (u - 0.4) / 0.4, 22);
  var X7 = 70, Y7 = 960, S7 = 1.3;
  var hz = jw(150, wy, S1, P, "A2"); s += op(ease((u - 0.6) / 0.4), '<circle cx="' + f(hz[0]) + '" cy="' + f(hz[1]) + '" r="22" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>' + line(hz[0], hz[1] + 22, X7 + 50 * S7, Y7 - 175 * S7, ORANGE, 2.4, ' stroke-dasharray="6 6"'));
  s += heelFoot(X7, Y7, S7, { t: t, press: step * 0.9, ground: 1 }) + G(X7 + 60 * S7, Y7 - 210 * S7 - 24 * step, 0.7, shape("M-30 -60 L30 -60 L30 0 L56 0 L0 56 L-56 0 L-30 0 Z", ORANGE, false, 2.6));
  var fp = hp(X7, Y7, S7, 70, -40); s += label(fp[0], fp[1], 360, 720, "وسادة دهون", OLIVE, ease((u - 1.4) / 0.6), 26);
  return s;
});
// 8: الوسادة بتتفرش للجناب، والجلد اللي حواليها بيتشد
shot(8, camMove([300, 700, 1.0], [240, 780, 1.2]), function (u, d, t) {
  var pr = ease((u - 0.2) / 1.0), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: 1, ground: 1, press: pr });
  s += G(BX + 70 * BS, BY - 200 * BS + 14 * pr, 0.6, shape("M-50 -70 L50 -70 L50 0 L90 0 L0 80 L-90 0 L-50 0 Z", ORANGE, true, 3));
  var f0 = hp(BX, BY, BS, 60, -30); s += arrow(f0[0] - 20, f0[1], f0[0] - 110, f0[1], OLIVE, 6, ease((u - 0.8) / 0.4)) + arrow(f0[0] + 40, f0[1], f0[0] + 150, f0[1], OLIVE, 6, ease((u - 0.8) / 0.4));
  var s0 = hp(BX, BY, BS, 60, 3); s += arrows(t, s0[0], s0[1] + 24, s0[0] - 120, s0[1] + 24, 3, ORANGE, 14) + arrows(t, s0[0] + 30, s0[1] + 24, s0[0] + 200, s0[1] + 24, 3, ORANGE, 14);
  s += tag("بتتفرش", 420, 560, (u - 0.9) / 0.4, OLIVE, 26) + tag("الجلد بيتشد", 330, 1010, (u - 1.6) / 0.4, ORANGE, 24);
  return s;
});
// 9: الجلد الناشف ما بيستحملش الشد… فبيتشرخ
shot(9, camMove([240, 780, 1.2], [150, 860, 2.0]), function (u, d, t) {
  var pr = 0.8 + 0.2 * Math.sin(t * 3), cr = ease((u - 1.0) / 0.8), s = paper() + heelFoot(BX, BY, BS, { t: t, dry: 1, ground: 1, press: pr, crack: cr });
  var s0 = hp(BX, BY, BS, 60, 3); s += arrows(t, s0[0] - 10, s0[1] + 18, s0[0] - 90, s0[1] + 18, 2, ORANGE, 10) + arrows(t, s0[0] + 30, s0[1] + 18, s0[0] + 120, s0[1] + 18, 2, ORANGE, 10);
  var c0 = hp(BX, BY, BS, solePt(0.4, 10)[0], solePt(0.4, 10)[1]); s += takWord(c0[0] + 80, c0[1] + 70, (u - 1.6) / 0.4, 0.45);
  return s;
});
function takWord(x, y, k, s) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * (s || 1), shape("M-80 -50 L-40 -40 L-20 -70 L10 -42 L50 -62 L52 -26 L90 -10 L56 12 L70 50 L28 36 L6 66 L-14 36 L-56 50 L-46 14 L-88 0 L-52 -18 Z", "#ffd23f", false, 3) + T("شَرخ!", 0, 14, 34, INK, 900), -8); }
// 10: الشبشب المفتوح، الوقوف طويل، المشي حافي
shot(10, camMove([320, 580, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 300, (u - 0.2) / 0.4, card(-260, -130, 520, 240, "#f8f2e4") + slipper(-150, 60, 0.85) + footS(-140, 44, 0.8, { t: t, cracks: 0.5 }) + T("الشبشب المفتوح", 120, -80, 26, ORANGE, 900));
  var S1 = 2.2, P = lerpPose(POSE.STAND, POSE.STAND, 0);
  s += op(ease((u - 1.8) / 0.4), inSlippers(function () { return person(150, 900 - 96 * S1, S1, P, { who: "zizo" }); }) + card(240, 560, 150, 150, "#f8f2e4") + clockC(315, 635, 58, (u * 0.25) % 1, t, BLUE) + tag("وقوف طويل", 160, 960, 1, BLUE, 22));
  s += op(ease((u - 3.4) / 0.4), card(420, 760, 190, 200, "#f8f2e4") + footS(440, 930, 0.45, { t: t, cracks: 0.6 }) + T("حافي", 515, 800, 26, ORANGE, 900));
  s += line(-600, 900, 410, 900, INK, 3);
  return s;
});
// 11: الوزن الزيادة والميه السخنة اللي بتشيل الزيوت
shot(11, camMove([320, 560, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var s = paper() + line(-600, 682, 320, 682, INK, 3);
  s += pbub(170, 642, (u - 0.1) / 0.4, scaleW(0, 0, 1.35, ease((u - 0.4) / 1.0), t)) + op(ease((u - 0.1) / 0.4), fatMan(150, 600, 1.1, t));
  s += nb("١٢٠ كجم", 170, 760, (u - 0.8) / 0.4, 24) + tag("الوزن الزيادة", 420, 220, (u - 0.3) / 0.4, OLIVE, 26);
  s += pbub(460, 680, (u - 1.4) / 0.4, G(0, 0, 0.8, card(-160, -260, 320, 460, "#f8f2e4") + showerH(10, -110, 1, t, 1) + footS(-100, 170, 0.5, { t: t, wet: 1 })));
  for (var i = 0; i < 5; i++) { var p = (t * 0.5 + i / 5) % 1; s += op(ease((u - 2.4) / 0.4) * (1 - p), dropS(420 + i * 22, 860 + p * 100, 0.35, "#f2c14e")); }
  s += tag("ميه سخنة", 460, 430, (u - 1.8) / 0.4, RED, 26) + tag("الزيوت بتمشي", 440, 1010, (u - 2.6) / 0.4, ORANGE, 24);
  return s;
});
// 12: السكر أو الغدة الدرقية الكسلانة
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + pbub(170, 520, (u - 0.8) / 0.4, gluco(0, 0, 1.3, t)) + tag("السكر", 170, 820, (u - 1.2) / 0.4, ORANGE, 30);
  s += pbub(470, 500, (u - 2.0) / 0.4, thyroid(0, 0, 1.2, t, 1)) + tag("الغدة الدرقية", 470, 820, (u - 2.4) / 0.4, BLUE, 26);
  s += qMark(320, 230, (u - 0.1) / 0.4, t, 0.7);
  return s;
});
// 13: نقع الرجل في ميه دافية ربع ساعة
function bareR(p, a) { return G(p[0], p[1], 1, '<path d="M-7 -6 C1 -9 10 -7 16 -3 C24 -2 29 1 28 5 L-8 5 C-10 1 -9 -3 -7 -6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>', a); }
function sofa(x, y, s) {   // كنبة من الجنب: (x, y) = قدام المقعدة فوق
  var C1 = "#9b6b8e", C2 = "#7f5574", g = "";
  g += R(-250, -230, 60, 290, C2, 2.6, 16) + '<rect x="-250" y="-230" width="60" height="290" fill="url(#hatch)"/>';   // الضهر
  g += R(-240, 10, 250, 60, C2, 2.6, 10) + R(-232, -22, 236, 44, C1, 2.6, 14) + '<rect x="-232" y="-22" width="236" height="44" fill="url(#hatch)" opacity=".6"/>';   // المقعدة
  g += R(-220, 70, 16, 24, WOOD, 2, 3) + R(-20, 70, 16, 24, WOOD, 2, 3);
  return G(x, y, s, g);
}
// 13: راجل قاعد على كنبة وحاطط رجليه في طشت ميه دافية ربع ساعة
shot(13, camMove([320, 600, 1.05], [330, 620, 1.12]), function (u, d, t) {
  var S1 = 2.4, PX = 250, PY = 640, P = lerpPose(POSE.SIT, POSE.SIT, 0); P.hd = 6;
  var dip = ease((u - 0.2) / 0.9); P.sh1 = lerp(40, 72, dip); P.sh2 = lerp(46, 78, dip); P.th1 = lerp(-24, -12, dip); P.th2 = lerp(-18, -6, dip); P.ua1 = 66; P.fa1 = 6; P.ua2 = 74; P.fa2 = 12;
  var FLY = 760, s = paper() + R(-600, FLY, 1840, 600, FLOORT, 0) + '<rect x="-600" y="' + FLY + '" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>' + line(-600, FLY, 1240, FLY, INK, 3);
  s += sofa(PX + 40, PY + 24, 1.0);
  var old = shoeR; shoeR = bareR; s += person(PX, PY, S1, P, { who: "zizo" }); shoeR = old;
  [["K2", "A2"], ["K1", "A1"]].forEach(function (q) { var k = jw(PX, PY, S1, P, q[0]), a_ = jw(PX, PY, S1, P, q[1]), m = [lerp(k[0], a_[0], 0.25), lerp(k[1], a_[1], 0.25)]; s += '<path d="' + taperPath(m, a_, 11 * S1, 8.5 * S1) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(m[0] - 7 * S1, m[1] - 4 * S1, 14 * S1, 7 * S1, PANTS, 2, 6); });
  [["A2", P.sh2], ["A1", P.sh1]].forEach(function (q) { var a_ = jw(PX, PY, S1, P, q[0]); s += G(a_[0], a_[1], S1, bareR([0, 0], q[1] - 90)); });
  s += basin(430, FLY - 32, 0.52, t, "");
  s += card(430, 200, 170, 170, "#f8f2e4") + clockC(515, 285, 66, ease((u - 1.0) / 2.0) * 0.25, t, BLUE) + nb("١٥ دقيقة", 260, 285, (u - 1.2) / 0.4, 26) + tag("ميه دافية", 430, 870, (u - 0.8) / 0.4, BLUE, 26);
  return s;
});
// 14: حجر الخفاف بالراحة، من غير ما توصل للجلد الأحمر
shot(14, camMove([300, 640, 1.1], [280, 680, 1.25]), function (u, d, t) {
  var rub = Math.sin(t * 5) * 30, s = paper() + footS(FX, FY, FS, { t: t, dry: 1 - ease((u - 0.5) / 3.0), cracks: 0.3 });
  s += pumice(FX + 50 + rub, FY - 60, 0.95);
  for (var i = 0; i < 10; i++) { var p = (t * 0.8 + hash(i)) % 1; s += op(1 - p, circle(FX + 20 + hash(i + 3) * 90, FY + 10 + p * 70, 3, "#e4d7b9", false, 1)); }
  s += label(FX + 80, FY - 60, 430, 470, "حجر الخفاف", OLIVE, ease((u - 0.6) / 0.6), 28) + tag("بالراحة", 460, 600, (u - 2.0) / 0.4, BLUE, 28);
  return s;
});
// 15: اوعى تقطع بموس أو مقص
shot(15, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + footS(FX - 10, 960, 0.9, { t: t, cracks: 0.4, dry: 0.5 });
  s += pbub(200, 450, (u - 0.1) / 0.4, razor(0, 0, 1.2, -20)) + pbub(450, 450, (u - 0.5) / 0.4, scissors(0, 0, 1.1, 20));
  s += crossMark(200, 450, 1.8, (u - 1.0) / 0.4) + crossMark(450, 450, 1.8, (u - 1.2) / 0.4) + warnSign(320, 230, 1.1, t) + tag("ممكن يلتهب", 450, 760, (u - 1.8) / 0.4, RED, 26);
  return s;
});
// 16: نشّف وحط كريم فيه يوريا
shot(16, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var tw = ease(u / 0.5) * (1 - ease((u - 1.2) / 0.4)), s = paper() + footS(FX, FY, FS, { t: t, wet: 1 - ease((u - 0.8) / 0.6), shine: ease((u - 2.0) / 0.6) * 0.6 });
  s += op(tw, towel(FX + 140 + Math.sin(t * 6) * 30, FY - 120, 0.9, t));
  s += pbub(450, 440, (u - 1.4) / 0.4, creamTube(0, 0, 1.0, t, (u - 1.8) / 0.6)) + label(450, 480, 150, 300, "يوريا", BLUE, ease((u - 2.0) / 0.5), 32);
  return s;
});
// 17: اليوريا بتشد الميه جوه وبتدوّب الطبقة الميتة
shot(17, camMove([300, 700, 1.0], [190, 830, 1.8]), function (u, d, t) {
  var s = paper() + heelFoot(BX, BY, BS, { t: t, water: ease((u - 0.2) / 0.5), urea: ease((u - 1.6) / 1.4) });
  s += tag("بتشد الميه", 150, 640, (u - 0.4) / 0.4, BLUE, 18) + tag("بتدوّب الميت", 220, 1000, (u - 1.6) / 0.4, ORANGE, 18);
  return s;
});
// 18: فازلين فوق الكريم، وشراب قطن وإنت نايم
shot(18, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + moonWin(480, 270, t) + pbub(160, 300, (u - 0.1) / 0.4, jar(0, 0, 1.0, t));
  s += footS(FX, FY, FS, { t: t, shine: ease((u - 0.3) / 0.5), sock: ease((u - 1.6) / 1.0) }) + tag("شراب قطن", 470, 560, (u - 1.8) / 0.4, BLUE, 26) + zzz(500, 440, t, ease((u - 2.4) / 0.4));
  return s;
});
// 19: شقوق عميقة بتنزف، أو سكر = دكتور
shot(19, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var X9 = 40, Y9 = 760, S9 = 1.05, bl = ease((u - 0.4) / 0.5), s = paper() + heelFoot(X9, Y9, S9, { t: t, crack: 1, blood: bl, dry: 1 });
  var c9 = hp(X9, Y9, S9, solePt(0.4, 0)[0], solePt(0.4, 0)[1]), pb = (t * 0.7) % 1; s += op(bl * (1 - pb), dropS(c9[0], c9[1] + 10 + pb * 60, 0.35, RED)) + op(bl, E(c9[0] + 6, Y9 + 60, 18, 5, RED, 1.4));
  s += tag("عميقة وبتنزف", 230, 300, (u - 0.6) / 0.4, RED, 24) + pbub(150, 920, (u - 1.6) / 0.4, gluco(0, 0, 0.7, t)) + tag("سكر", 150, 1020, (u - 1.9) / 0.4, ORANGE, 22);
  var S1 = 2.3; s += op(ease((u - 2.4) / 0.4), doctorF(540, 1000 - 96 * S1, S1, t)) + tag("دكتور", 530, 500, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 20: الفازلين اتكتشف سنة ١٨٥٩ في آبار البترول
shot(20, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".55"/>' + R(-600, 880, 1840, 600, "#cdb48a", 0) + line(-600, 880, 1240, 880, INK, 3);
  s += derrick(220, 880, 1.15, t) + nb("١٨٥٩", 470, 260, (u - 0.6) / 0.4, 34) + pbub(470, 720, (u - 1.6) / 0.5, jar(0, 0, 1.1, t)) + sparkle(470, 720, t, ease((u - 2.0) / 0.4), 5, 120);
  return s;
});
// 21: العمال بيمسحوا شمع لزج من على المواسير ويحطوه على جروحهم
shot(21, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".55"/>' + pipeW(320, 330, 1.0, t, 1);
  var wipe = ease((u - 0.4) / 1.0); s += hand(lerp(480, 160, wipe), 380, 0.9, 200) + label(240, 310, 140, 200, "شمع لزج", OLIVE, ease((u - 0.6) / 0.5), 26);
  s += pbub(320, 760, (u - 1.8) / 0.4, card(-200, -150, 400, 300, "#f8f2e4") + hand(-40, 70, 1.6, -90) + line(-40, -40, 40, -10, RED, 5) + op(ease((u - 2.6) / 0.5), E(0, -26, 54, 18, WAX, 2, ' opacity=".85"')) + T("جرح", 120, -100, 26, RED, 900));
  return s;
});
// 22: الكيميائي كان بياكل منه معلقة كل يوم… وعاش ٩٦ سنة
shot(22, camMove([320, 600, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var S1 = 2.6, PX = 200, PY = 920 - 96 * S1, P0 = lerpPose(POSE.STAND, POSE.STAND, 0);
  var C = jw(PX, PY, S1, P0, "C"), M = [C[0] + 13 * S1, C[1] + 7 * S1];   // مكان البق
  var cyc = (u * 0.55) % 1, k = 0.5 - 0.5 * Math.cos(cyc * 6.283);   // 1 = المعلقة عند البق
  var JR = [330, 720], tip = [lerp(JR[0] - 6, M[0] + 2, k), lerp(JR[1] - 40, M[1], k)], rot = lerp(180, -38, k);
  var r = rot * Math.PI / 180, hx = tip[0] - Math.sin(r) * 50, hy = tip[1] + Math.cos(r) * 50;   // الإيد ماسكة نص اليد
  var P = reach(PX, PY, S1, lerpPose(POSE.STAND, POSE.STAND, 0), false, hx, hy, 1); P.hd = lerp(4, -4, k);
  var s = paper() + R(-600, 920, 1840, 600, FLOORT, 0) + line(-600, 920, 1240, 920, INK, 3);
  s += R(270, 760, 130, 16, WOOD, 2.4, 3) + R(282, 776, 12, 144, WOOD, 2, 2) + R(376, 776, 12, 144, WOOD, 2, 2) + jar(JR[0], JR[1] - 4, 0.7, t);   // ترابيزة صغيرة والبرطمان
  s += oldMan(PX, PY, S1, P, { who: "zizo", coat: 1, mouth: k > 0.8 ? 1 : 0 });
  s += spoon(tip[0], tip[1], 0.32, rot);
  s += tag("معلقة كل يوم", 470, 250, (u - 0.8) / 0.4, ORANGE, 26) + nb(ar(counter(u, 2.6, 4.6, 0, 96)) + " سنة", 470, 400, (u - 2.6) / 0.4, 34);
  return s;
});
function reach(x, y, s, P, flip, tx, ty, arm) {
  var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
