// ماكينة حلاقة الشعر — سكتش بشاشة كاملة. مشاهد الشرح (الشفرات والموتور والمسافة) مرسومة 3D بـ box3 / cyl3 / shell3 (style/helpers.js).
// العالم 640×1138. الكلام فوق لحد y≈300 في العالم، فالرسم من y=330 لتحت.

function numBox(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var ar = /[؀-ۿ]/.test(text), w = text.length * sz * (ar ? 0.56 : 0.62) + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="6" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:' + (ar ? "rtl" : "ltr") + ';unicode-bidi:plaintext">' + text + '</text></g>'; }
var LBL = 32;
var STEEL = "#b3b8bb", STEEL2 = "#d9dcdd", BODYC = "#4f5a66", HAIR = "#2b2420", BRASS = "#c9a24a", COPPER = "#b8693a", SKINL = "#e3b49a";
var CAM = function () { return [320, 640, 1]; };
function sortDraw(items) { return items.sort(function (a, b) { return a.d - b.d; }).map(function (i) { return i.s; }).join(""); }
function seg3(a, b, col, w, op) { var p = P3(a[0], a[1], a[2]), q = P3(b[0], b[1], b[2]); return '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (op != null ? ' opacity="' + f(op) + '"' : "") + '/>'; }

// ── الشفرات 3D (الماكينة نايمة: السنان ناحية +z، الجسم ناحية -z) ──
var PITCH = 14.1, TW = 8;
function bottomBlade(y0, o) {
  o = o || {}; var xr = o.xr || [-122, 122], N = 17, s = box3(xr[0], y0, -20, xr[1] - xr[0], 6, 60, STEEL, { top: shade(STEEL, 0.2) });
  for (var i = 0; i < N; i++) {
    var x = -120 + i * PITCH + 3, hi = o.hi != null && i <= o.hi && i > o.hi - 3; if (x < xr[0] - 1 || x + TW > xr[1] + 1) continue;
    s += box3(x, y0, 40, TW, 6, 44, hi ? ORANGE : STEEL, { top: hi ? shade(ORANGE, 0.25) : shade(STEEL, 0.2) });
    var tp = P3(x + TW / 2, y0 + 6, 84); if (o.round) s += '<ellipse cx="' + f(tp[0]) + '" cy="' + f(tp[1]) + '" rx="' + f(TW * 0.5 * V3.s) + '" ry="' + f(TW * 0.5 * V3.s * V3.tilt) + '" fill="' + shade(STEEL, 0.2) + '" stroke="' + INK + '" stroke-width="1.4"/>';
  }
  if (!o.xr) { var a = P3(-80, y0 + 6, 10), b = P3(80, y0 + 6, 10); [a, b].forEach(function (p) { s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(7 * V3.s) + '" ry="' + f(7 * V3.s * V3.tilt) + '" fill="' + GREY + '" stroke="' + INK + '" stroke-width="1.4"/>'; }); }
  return s;
}
function topBlade(y0, off, o) {
  o = o || {}; var back = o.back == null ? 16 : o.back, col = o.col || STEEL2, xr = o.xr || [-999, 999], N = 13;
  var x0 = Math.max(-96 + off, xr[0]), x1 = Math.min(96 + off, xr[1]), s = box3(x0, y0, -6, x1 - x0, 5, 50, col, { top: shade(col, 0.15), alpha: o.alpha });
  for (var i = 0; i < N; i++) { var x = -92 + i * PITCH + 3 + off; if (x < xr[0] - 1 || x + TW > xr[1] + 1) continue; s += box3(x, y0, 44, TW, 5, 40 - back + 0.1, col, { top: shade(col, 0.15), alpha: o.alpha }); }
  return s;
}
function gapX(i) { return -120 + i * PITCH + 3 + TW + (PITCH - TW) / 2; }   // نص الفراغ بين سنة i والسنة اللي بعدها
// شعرة واقفة عند (x,z): من تحت لفوق، ولو cut بيقع الجزء اللي فوق الشفرة
function hair3(x, z, y0, y1, cutY, fall, t, w) {
  w = w || 2.6;
  if (fall == null) return seg3([x, y0, z], [x, y1, z], HAIR, w);
  var s = seg3([x, y0, z], [x, cutY, z], HAIR, w), k = clamp(fall);
  if (k < 1) s += '<g opacity="' + f(1 - k * k) + '">' + seg3([x + k * 20, cutY + 4 - k * 60, z + k * 30], [x + k * 30, y1 - k * 90, z + k * 50], HAIR, w) + '</g>';
  return s;
}
// جسم الماكينة 3D (صندوق بمقبض وزرار وسلك) + الشفرات في الآخر. o.lift: الشفرة اللي فوق بتترفع (فك)، o.osc: إزاحة الشفرة المتحركة
function clipper3(t, o) {
  o = o || {}; var s = "", lift = o.lift || 0;
  s += '<path d="M' + f(P3(0, -10, -400)[0]) + ' ' + f(P3(0, -10, -400)[1]) + ' q -40 120 -160 140" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  s += box3(-74, -46, -400, 148, 64, 330, BODYC, { hatch: true, top: shade(BODYC, 0.22) });
  s += box3(-86, -40, -70, 172, 54, 50, shade(BODYC, -0.1), { top: shade(BODYC, 0.12) });
  s += box3(-20, 18, -300, 40, 8, 60, ORANGE, { top: shade(ORANGE, 0.25) });   // زرار التشغيل
  var lp = P3(48, 18, -240); s += '<circle cx="' + f(lp[0]) + '" cy="' + f(lp[1]) + '" r="5" fill="' + (Math.sin(t * 5) > 0 ? "#8fbf5a" : "#4d6b30") + '" stroke="' + INK + '" stroke-width="1"/>';
  s += bottomBlade(14 + lift * 0.2, o);
  s += topBlade(20 + lift, o.osc || 0, o);
  return s;
}

// ── أشكال مسطحة ──
// ماكينة من الجنب (مسطحة) واقفة، الشفرة فوق. rot زاوية، vib هزة
function clipperFlat(x, y, s, rot, t, old) {
  var v = old ? 0 : Math.sin(t * 60) * 1.2, body = old ? "#8a7a62" : BODYC;
  var g = '<g transform="translate(' + f(x + v) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + (s || 1) + ')">';
  g += '<path d="M0 150 q 10 60 -40 90" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  g += shape("M-34 150 C-40 60 -46 -40 -44 -90 L44 -90 C46 -40 40 60 34 150 Z", body, true, 2.4);
  g += R(-50, -112, 100, 26, shade(body, -0.15), 2, 5);
  g += R(-46, -128, 92, 16, STEEL, 1.8, 2);
  for (var i = 0; i < 9; i++) g += R(-44 + i * 10, -140, 6, 14, STEEL, 1.2, 1);
  g += R(-38, -132, 76, 10, STEEL2, 1.4, 2);
  if (old) g += R(-10, -40, 20, 34, BRASS, 1.6, 4) + T("1919", 0, 70, 18, BONE, 800);
  else g += R(-8, -40, 16, 30, ORANGE, 1.6, 4) + '<circle cx="0" cy="8" r="4" fill="' + (Math.sin(t * 5) > 0 ? "#8fbf5a" : "#4d6b30") + '"/>';
  return g + '</g>';
}
// راس زيزو بروفايل (من فيديو الـATM)، وشه ناحية الشمال
function zizoHead(x, y, s, t, tilt, big) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(-(tilt || 0)) + ') scale(' + (s || 1) + ')">';
  g += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  g += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  if (big) {   // شعر كبير منكوش قبل الحلاقة
    var B = [[-20, -46, 13], [-6, -62, 17], [14, -74, 19], [36, -72, 18], [54, -58, 17], [64, -38, 15], [66, -16, 13], [60, 4, 11], [-12, -54, 13], [2, -40, 10], [24, -50, 14], [44, -44, 13]], hs = "";
    B.forEach(function (c, i) { var w = Math.sin(t * 2 + i) * 0.8; hs += '<circle cx="' + f(c[0] + w) + '" cy="' + f(c[1]) + '" r="' + c[2] + '" fill="#2b2b2b" stroke="' + INK + '" stroke-width="1.6"/>'; });
    B.forEach(function (c, i) { if (i % 2) hs += '<path d="M' + f(c[0] - 5) + ' ' + f(c[1] - 2) + ' q5 -6 10 0" stroke="#5a5048" stroke-width="1.4" fill="none"/>'; });
    g += hs + '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  }
  g += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/>' + '<path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
  return g + '</g>';
}
// شعر بيقع (حتت صغيرة)
function falling(t, x, y, w, h, n) { var s = ""; for (var i = 0; i < n; i++) { var k = (t * 0.6 + hash(i)) % 1, px = x + hash(i + 5) * w + Math.sin(t * 3 + i) * 8, py = y + k * h, a = (t * 200 + i * 40) % 360; s += '<path transform="translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(a) + ')" d="M-6 0 Q0 -3 6 0" stroke="' + HAIR + '" stroke-width="2.2" fill="none" opacity="' + f(1 - k * 0.7) + '"/>'; } return s; }
function comb2D(x, y, w, n, col) { var s = R(x - w / 2, y - 18, w, 22, col || PUTTY, 2, 4), p = w / n; for (var i = 0; i < n; i++) s += R(x - w / 2 + i * p + p * 0.25, y + 4, p * 0.5, 54, col || PUTTY, 1.4, 2); return s; }
function scissor(x, y, s, open, col) {
  var a = 8 + 22 * (open == null ? 1 : open), g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')">';
  g += '<g transform="rotate(' + f(-a) + ')">' + shape("M0 0 L70 -6 L72 0 L0 6 Z", col || STEEL, false, 1.6) + circle(-24, 0, 14, ORANGE, false, 2) + circle(-24, 0, 7, PAPER, false, 1.4) + '</g>';
  g += '<g transform="rotate(' + f(a) + ')">' + shape("M0 -6 L72 0 L70 6 L0 0 Z", col || STEEL, false, 1.6) + circle(-24, 0, 14, ORANGE, false, 2) + circle(-24, 0, 7, PAPER, false, 1.4) + '</g>';
  return g + circle(0, 0, 4, INK) + '</g>';
}
function qmark(x, y, s, t, ph) { return '<g transform="translate(' + f(x) + ' ' + f(y + Math.sin(t * 3 + ph) * 10) + ') scale(' + f(s * (1 + 0.06 * Math.sin(t * 5 + ph))) + ')">' + circle(0, 0, 44, BONE, false, 2.4) + T("؟", 0, 24, 66, ORANGE, 900) + '</g>'; }
function guardFlat(x, y, s, num, col) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (s || 1) + ')">';
  g += shape("M-60 0 H60 L52 -20 H-52 Z", col, false, 2);
  for (var i = 0; i < 9; i++) { var xx = -52 + i * 13; g += shape("M" + f(xx) + " -18 L" + f(xx + 6) + " -18 L" + f(xx + 4 + num * 2) + " " + f(-40 - num * 16) + " L" + f(xx + 1 + num * 2) + " " + f(-40 - num * 16) + " Z", col, false, 1.4); }
  return g + circle(0, 12, 15, BONE, false, 1.6) + T(String(num), 0, 19, 18, INK, 900) + '</g>';
}

// ════════════ المشاهد ════════════
// 0 الحلاق بيعدي الماكينة على راس زيزو، والشعر بيقع، والجلد سليم
shot(0, camPush(320, 660, 1.0, 1.08), function (u, d, t) {
  var s = paper();
  // كرسي الحلاق
  s += R(150, 980, 340, 40, "#6d685d", 2.2, 8) + R(300, 1020, 40, 90, STEEL, 2) + R(220, 1100, 200, 16, "#6d685d", 2, 6);
  s += R(440, 640, 60, 360, "#8a3b26", 2.4, 14) + '<rect x="440" y="640" width="60" height="360" fill="url(#hatch)"/>';
  // المريلة
  s += shape("M200 640 C230 600 400 600 440 640 L500 990 L140 990 Z", BONE, false, 2.4);
  for (var i = 0; i < 6; i++) s += '<path d="M' + (190 + i * 60) + ' 650 L' + (165 + i * 64) + ' 985" stroke="' + BLUE + '" stroke-width="5" opacity=".45"/>';
  // رجلين زيزو نازلين من على الكرسي (بنطلون كحلي وجزمة سودا)
  var sw = Math.sin(t * 1.6) * 3;
  s += '<path d="M250 980 L' + f(236 + sw) + ' 1112" stroke="' + INK + '" stroke-width="38" stroke-linecap="round"/><path d="M250 980 L' + f(236 + sw) + ' 1112" stroke="' + shade("#3d4a5c", -0.25) + '" stroke-width="34" stroke-linecap="round"/>';
  s += shape("M" + f(244 + sw) + " 1104 Q" + f(250 + sw) + " 1132 " + f(232 + sw) + " 1134 L" + f(196 + sw) + " 1134 Q" + f(182 + sw) + " 1124 " + f(204 + sw) + " 1112 Z", "#1e1e1e", false, 2);
  s += '<path d="M205 985 L' + f(196 - sw) + ' 1116" stroke="' + INK + '" stroke-width="38" stroke-linecap="round"/><path d="M205 985 L' + f(196 - sw) + ' 1116" stroke="#3d4a5c" stroke-width="34" stroke-linecap="round"/><path d="M205 985 L' + f(196 - sw) + ' 1116" stroke="url(#hatch)" stroke-width="34"/>';
  s += shape("M" + f(206 - sw) + " 1108 Q" + f(212 - sw) + " 1136 " + f(192 - sw) + " 1138 L" + f(154 - sw) + " 1138 Q" + f(140 - sw) + " 1128 " + f(164 - sw) + " 1116 Z", "#2b2b2b", false, 2);
  s += R(300, 590, 40, 50, SKIN, 1.8, 6);
  s += zizoHead(320, 560, 2.4, t, 6, true);
  // إيد الحلاق جاية من اليمين، والماكينة بتطلع على ضهر الراس
  var k = (Math.sin(u * 2.6) + 1) / 2, hx = lerp(500, 480, k), hy = lerp(600, 500, k);
  s += falling(t, 380, 520, 160, 460, 26);
  s += clipperFlat(hx - 10, hy - 10, 0.95, -38, t);
  var arm = 'M700 ' + f(hy + 220) + ' Q600 ' + f(hy + 160) + ' ' + f(hx + 20) + ' ' + f(hy + 20);
  s += '<path d="' + arm + '" fill="none" stroke="' + INK + '" stroke-width="46" stroke-linecap="round"/><path d="' + arm + '" fill="none" stroke="#8a9aa8" stroke-width="42" stroke-linecap="round"/>';
  s += circle(hx + 8, hy + 4, 30, SKIN, false, 2) + '<path d="M' + f(hx - 14) + ' ' + f(hy - 10) + ' q -10 14 0 30" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  s += numBox("آلاف الشعرات / ثانية", 320, 1080, (u - 1.2) / 0.5, 28);
  if (u > 3.2) s += tick(120, 520, 1.4 * pop((u - 3.2) / 0.5) || 0.01, OLIVE) + T("الجلد سليم", 120, 600, 26, OLIVE, 800);
  return s;
});
// 1 طب إزاي؟
shot(1, camPush(320, 640, 1.0, 1.06), function (u, d, t) {
  return paper() + clipperFlat(320, 760, 2.1, -6 + Math.sin(t * 2) * 4, t) + qmark(160, 440, 1.3 * pop(u / 0.3), t, 0) + qmark(490, 400, 1.0 * pop((u - 0.15) / 0.3), t, 2);
});
// 2 فك الماكينة: شفرتين فوق بعض (3D)
shot(2, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(270, 720, 1.12, 0.5 + 0.1 * Math.sin(t * 0.35), 0.62);
  var lift = 110 * ease((u - 0.3) / 1.0);
  var s = paper() + clipper3(t, { lift: lift });
  var a = P3(90, 25 + lift, 40), b = P3(118, 17, 70);
  s += label(a[0], a[1], 470, 420, "شفرة فوق", BLUE, ease((u - 1.1) / 0.6), LBL) + label(b[0], b[1], 470, 1040, "شفرة تحت", OLIVE, ease((u - 1.6) / 0.6), LBL);
  if (lift > 10) { var p = P3(-110, 22, 30), q = P3(-110, 20 + lift - 4, 30); s += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 6"/>'; }
  return s;
});
// 3 الشفرة الثابتة: سنان زي المشط (3D) + مشط حقيقي جنبها
shot(3, function (u, d) { return [320, 640, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(320, 600, 1.9, 0.35 + 0.1 * Math.sin(t * 0.4), 0.6);
  var s = paper() + bottomBlade(0, { hi: Math.floor(u * 7) % 20 });
  s += label(P3(122, 6, 0)[0], P3(122, 6, 0)[1], 540, 380, "ثابتة", OLIVE, ease((u - 0.2) / 0.6), LBL);
  var k = ease((u - 0.9) / 0.6); if (k > 0) s += '<g opacity="' + f(k) + '" transform="translate(0 ' + f((1 - k) * 40) + ')">' + comb2D(320, 900, 360, 16, "#d8b35a") + T("زي المشط", 320, 1060, 30, OLIVE, 800) + '</g>';
  return s;
});
// 4 الشفرة اللي فوق أصغر وبتتحرك يمين وشمال (3D)
shot(4, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(330, 690, 2.05, 0.3 + 0.06 * Math.sin(t * 0.4), 0.6);
  var off = 7 * Math.sin(t * 7), s = paper() + bottomBlade(0) + topBlade(6, off);
  var a = P3(80 + off, 11, 20);
  s += label(a[0], a[1], 540, 420, "أصغر", BLUE, ease((u - 0.3) / 0.6), LBL);
  var ak = ease((u - 1.2) / 0.5); if (ak > 0) { s += '<g opacity="' + f(ak) + '">' + arrow(320 + off * 2, 960, 480 + off * 2, 960, ORANGE, 6, 1) + arrow(320 + off * 2, 960, 160 + off * 2, 960, ORANGE, 6, 1) + '</g>' + T("يمين وشمال", 320, 1030, 30, ORANGE, 800); }
  return s;
});
// لقطة قريبة على 4 سنان: الكاميرا على الفراغ اللي جنب السنة 8
function closeView(s) { view3(0, 0, s || 4.2, 0.22, 0.62); var p = P3(gapX(8), 0, 62); V3.ox = 320 - p[0]; V3.oy = 720 - p[1]; }
var XR = [-120 + 6 * PITCH, -120 + 11 * PITCH];
// 5 شعرة بتدخل بين سنان المشط، والسنة اللي فوق جاية عليها (3D قريب)
shot(5, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  closeView(4.2);
  var ent = ease(u / 1.4), hz = lerp(130, 64, ent), off = u < 2.2 ? -7 : -7 + 7 * ease((u - 2.2) / 1.6);
  var hx = gapX(8);
  var s = paper() + bottomBlade(0, { xr: XR }) + topBlade(6, off, { xr: [XR[0] + 4, XR[1] - 4] }) + hair3(hx, hz, -40, 70, null, null, t, 9);
  var hp = P3(hx, 60, hz); s += label(hp[0], hp[1], 150, 420, "شعرة", ORANGE, ease((u - 0.4) / 0.6), LBL);
  var sp = P3(gapX(6) + 4, 6, 70); s += label(sp[0], sp[1], 130, 1040, "سنان المشط", OLIVE, ease((u - 0.9) / 0.6), 28);
  if (u > 2.2) { var tp = P3(gapX(7) + off, 11, 50); s += arrow(tp[0] - 60, tp[1] - 120, tp[0] + 40, tp[1] - 120, BLUE, 6, ease((u - 2.2) / 0.5)) + T("الشفرة اللي فوق", 470, tp[1] - 160, 28, BLUE, 800); }
  return s;
});
// 6 السنتين بيقفلوا على الشعرة زي المقص، فتتقطع (3D قريب + مقص)
shot(6, function (u, d) { return [320, 650, lerp(1.02, 1.08, u / d)]; }, function (u, d, t) {
  closeView(4.2);
  var close = ease(u / 0.9), off = lerp(0, 7, close), hx = gapX(8), fall = u > 1.0 ? (u - 1.0) / 1.4 : null;
  var s = paper() + bottomBlade(0, { xr: XR }) + topBlade(6, off, { xr: [XR[0] + 4, XR[1] - 4] }) + hair3(hx, 64, -40, 70, 9, fall, t, 9);
  if (u > 0.9 && u < 1.5) { var cp = P3(hx, 9, 64); s += '<circle cx="' + f(cp[0]) + '" cy="' + f(cp[1]) + '" r="' + f(30 + (u - 0.9) * 80) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(1 - (u - 0.9) / 0.6) + '"/>'; }
  s += inset(170, 1000, 90, scissor(-10, 0, 1.3, (Math.sin(t * 6) + 1) / 2), (u - 0.6) / 0.4);
  s += T("زي المقص", 420, 1010, 32, ORANGE, 800);
  return s;
});
// 7 الماكينة كلها مئات المقصات: الكاميرا بتبعد وشعر كتير بيتقطع مرة واحدة
shot(7, function (u, d) { return [320, 650, lerp(1.08, 1.0, ease(u / d))]; }, function (u, d, t) {
  view3(330, 680, 2.05, 0.3 + 0.06 * Math.sin(t * 0.4), 0.6);
  var off = 7 * Math.sin(t * 7), s = paper() + bottomBlade(0);
  for (var i = 0; i < 16; i++) { var ph = (t * 0.9 + hash(i)) % 1; s += hair3(gapX(i), 64, -60, 60, 9, ph < 0.5 ? null : (ph - 0.5) * 2.4, t, 3.5); }
  s += topBlade(6, off);
  for (var j = 0; j < 5; j++) { var kx = 110 + j * 105; s += scissor(kx, 1030, 0.55 * pop((u - 0.6 - j * 0.15) / 0.4), (Math.sin(t * 8 + j) + 1) / 2); }
  s += numBox("مئات المقصات", 320, 420, (u - 1.4) / 0.5, 30);
  return s;
});

// ── الموتور 3D (الماكينة بالعرض: الطول على x، والسنان ناحية +x، والشفرة بتتحرك على z) ──
function motorScene(t, o) {
  o = o || {}; var th = t * (o.w || 8), e = 12, pz = e * Math.cos(th), py = e * Math.sin(th), it = [];
  var s = o.noShell ? "" : shell3(-330, -60, -80, 400, 120, 160, BODYC);
  var spin = -th;
  it.push({ d: 1, s: cyl3(-300, -120, 0, 0, 48, "#8a8f94", spin) + cyl3(-250, -170, 0, 0, 49, COPPER, spin) });   // الموتور
  it.push({ d: 2, s: cyl3(-120, -60, 0, 0, 6, STEEL, spin) });   // العمود
  it.push({ d: 3, s: cyl3(-60, -46, 0, 0, 22, BRASS, spin) });   // القرص
  it.push({ d: 4, s: cyl3(-46, -26, py, pz, 6, ORANGE, spin) });   // البروز اللي برا السنتر
  if (o.fork !== false) {
    it.push({ d: 3.5, s: box3(-30, -40, pz - 16, 16, 80, 6, OLIVE) + box3(-30, -40, pz + 10, 16, 80, 6, OLIVE) + box3(-30, 40, pz - 16, 60, 8, 32, OLIVE) });
    it.push({ d: 5, s: box3(70, -36, -80, 70, 6, 160, STEEL, { top: shade(STEEL, 0.2) }) });
    var tb = ""; for (var i = 0; i < 11; i++) tb += box3(140, -36, -78 + i * PITCH + 3, 40, 6, TW, STEEL, { top: shade(STEEL, 0.2) });
    it.push({ d: 5.1, s: tb });
    var mb = box3(30, -30, -62 + pz, 100, 5, 124, STEEL2, { top: shade(STEEL2, 0.15) }); for (var j = 0; j < 9; j++) mb += box3(130, -30, -60 + pz + j * PITCH + 3, 30, 5, TW, STEEL2, { top: shade(STEEL2, 0.15) });
    it.push({ d: 6, s: mb + box3(26, -25, pz - 16, 8, 70, 32, OLIVE) });
  }
  return { s: s + sortDraw(it), pz: pz, py: py, th: th };
}
// 8 جوه الجسم موتور بيلف ستة آلاف لفة في الدقيقة
shot(8, function (u, d) { return [320, 650, lerp(1, 1.06, u / d)]; }, function (u, d, t) {
  view3(400, 720, 1.55, 0.5 + 0.06 * Math.sin(t * 0.4), 0.55);
  var m = motorScene(t, { w: 10 }), s = paper() + m.s, mp = P3(-210, 49, 0);
  s += label(mp[0], mp[1], 200, 420, "موتور", ORANGE, ease((u - 0.3) / 0.6), LBL);
  var n = Math.round(6000 * ease((u - 0.8) / 1.6));
  s += numBox(n + " لفة / دقيقة", 320, 1060, (u - 0.8) / 0.4, 32);
  for (var i = 0; i < 3; i++) { var a = t * 6 + i * 2.1, c = P3(-210, 0, 0); s += '<path d="M' + f(c[0] + Math.cos(a) * 90) + ' ' + f(c[1] + Math.sin(a) * 90) + ' A90 90 0 0 1 ' + f(c[0] + Math.cos(a + 0.8) * 90) + ' ' + f(c[1] + Math.sin(a + 0.8) * 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity=".7"/>'; }
  return s;
});
// 9 الشفرة محتاجة تروح وتيجي مش تلف (مسطح)
shot(9, CAM, function (u, d, t) {
  var s = paper(), a = t * 4, k1 = pop(u / 0.4), k2 = pop((u - 0.9) / 0.4);
  if (k1 > 0) { s += '<g transform="translate(320 520) scale(' + f(k1) + ')"><circle r="90" fill="none" stroke="' + INK + '" stroke-width="5" stroke-dasharray="20 12" transform="rotate(' + f(a * 57) + ')"/>' + arrow(90 * Math.cos(a), 90 * Math.sin(a), 90 * Math.cos(a + 0.4), 90 * Math.sin(a + 0.4), INK, 6, 1) + T("تلف", 0, 12, 34, INK, 800) + '</g>'; s += crossMark(320, 520, 2.2, (u - 0.6) / 0.4); }
  if (k2 > 0) { var x = 60 * Math.sin(t * 6); s += '<g transform="translate(320 880) scale(' + f(k2) + ')">' + arrow(0, 0, 150, 0, OLIVE, 8, 1) + arrow(0, 0, -150, 0, OLIVE, 8, 1) + R(-60 + x, -70, 120, 40, STEEL2, 2, 4) + T("تروح وتيجي", 0, 90, 34, OLIVE, 800) + '</g>' + tick(520, 800, 1.3 * pop((u - 1.4) / 0.4) || 0.01, OLIVE); }
  return s;
});
// 10 في آخر الموتور بروز صغير مش في السنتر (3D قريب)
shot(10, function (u, d) { return [320, 650, lerp(1, 1.08, u / d)]; }, function (u, d, t) {
  view3(400, 690, 2.4, 0.62 + 0.05 * Math.sin(t * 0.4), 0.45);
  var m = motorScene(t, { w: 3, fork: false, noShell: true }), s = paper() + m.s;
  var c = P3(-26, 0, 0), p = P3(-26, m.py, m.pz);
  s += '<path d="M' + f(c[0]) + ' ' + f(c[1]) + ' L' + f(p[0]) + ' ' + f(p[1]) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>' + circle(c[0], c[1], 5, BONE, false, 1.4);
  s += label(p[0], p[1], 560, 420, "بروز", ORANGE, ease((u - 0.4) / 0.6), LBL) + label(c[0], c[1], 560, 1020, "السنتر", BLUE, ease((u - 1.2) / 0.6), 28);
  s += ring(p[0], p[1], 32, t, ease((u - 1.8) / 0.6));
  return s;
});
// 11 البروز وهو بيلف بيزق الشفرة يمين وشمال: اللفة بتتحول لهزة (3D)
shot(11, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(340, 740, 1.5, 0.5 + 0.05 * Math.sin(t * 0.4), 0.55);
  var m = motorScene(t, { w: 3.2 }), s = paper() + m.s;
  var bp = P3(170, -25, m.pz);
  s += label(bp[0], bp[1], 560, 1010, "هزة", OLIVE, ease((u - 0.8) / 0.6), LBL);
  // رسم بياني صغير: اللفة → يمين وشمال
  var gs = '<rect x="-150" y="-60" width="300" height="120" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6" rx="6"/>', pts = "";
  for (var i = 0; i <= 60; i++) { var tt = t - (60 - i) * 0.03; pts += (i ? " L" : "M") + f(-140 + i * 4.6) + " " + f(40 * Math.cos(tt * 3.2)); }
  gs += '<path d="' + pts + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + circle(136, 40 * Math.cos(t * 3.2), 7, ORANGE);
  s += '<g transform="translate(320 420) scale(' + f(pop((u - 1.4) / 0.4)) + ')">' + gs + '</g>';
  return s;
});
// 12 الشفرة بتروح وتيجي حوالي مية مرة في الثانية (3D + ضبابية)
shot(12, function (u, d) { return [320, 650, lerp(1, 1.06, u / d)]; }, function (u, d, t) {
  view3(330, 720, 2.05, 0.3 + 0.06 * Math.sin(t * 0.4), 0.6);
  var s = paper() + bottomBlade(0), sp = ease(u / 1.2);
  for (var g = 0; g < 5; g++) { var off = 7 * Math.sin(t * (7 + 60 * sp) + g * 1.3); s += topBlade(6, off, { alpha: g === 4 ? 1 : 0.18 + 0.3 * (1 - sp) }); }
  var n = Math.round(100 * ease((u - 0.4) / 1.6));
  s += numBox(n + " مرة / ثانية", 320, 1040, (u - 0.4) / 0.4, 34);
  s += '<g opacity="' + f(sp) + '">' + arrows(t, 120, 430, 520, 430, 4, ORANGE, 40) + '</g>';
  return s;
});
// قطاع من الجنب (مسطح بعمق خفيف): z بتبقى على x (السنان ناحية الشمال)، وy لفوق
function sideCut(cx, cy, sc, t) {
  function X(z) { return cx - z * sc; } function Y(y) { return cy - y * sc; }
  function slab(z0, z1, y0, y1, col, rt) {
    var x0 = X(z1), x1 = X(z0), ya = Y(y1), yb = Y(y0), h = yb - ya, d = "M" + f(x0 + (rt ? h / 2 : 0)) + " " + f(ya) + " H" + f(x1) + " V" + f(yb) + " H" + f(x0 + (rt ? h / 2 : 0)) + (rt ? " A" + f(h / 2) + " " + f(h / 2) + " 0 0 1 " + f(x0 + h / 2) + " " + f(ya) : " V" + f(ya)) + " Z";
    var e = Math.min(14, sc * 1.6);
    return '<path d="' + d + '" transform="translate(' + f(e) + ' ' + f(-e) + ')" fill="' + shade(col, -0.25) + '" stroke="' + INK + '" stroke-width="1.6"/>' + shape(d, col, false, 2.2);
  }
  var s = R(-200, cy, 1200, 700, SKINL, 2.4) + '<rect x="-200" y="' + f(cy) + '" width="1200" height="700" fill="url(#hatch)"/>';
  for (var i = 0; i < 14; i++) { var hx = -40 + i * 55 + Math.sin(i * 3) * 10; s += '<path d="M' + f(hx) + ' ' + f(cy) + ' q 6 -40 ' + f(2 + Math.sin(t * 2 + i) * 4) + ' -90" stroke="' + HAIR + '" stroke-width="3" fill="none"/>'; }
  s += slab(-400, -20, -2, 40, BODYC, false);
  s += slab(-20, 84, 0, 6, STEEL, true);
  s += slab(-6, 68, 6, 11, STEEL2, true);
  for (var k = 0; k < 3; k++) { var gx = X(30) + Math.sin(t * 40 + k) * 4; s += '<path d="M' + f(gx - 30 + k * 30) + ' ' + f(Y(14)) + ' l10 -10" stroke="' + BLUE + '" stroke-width="2" opacity=".5"/>'; }
  return s;
}
// 13 ليه ما بتجرحش؟ الشفرة اللي بتتحرك متأخرة عن طرف الثابتة (3D من الجنب على الجلد)
function skinBlock(t) { var s = box3(-200, -70, -40, 400, 60, 260, SKINL, { top: shade(SKINL, 0.15) }); for (var i = 0; i < 9; i++) { var x = -170 + i * 40 + Math.sin(i) * 8; s += seg3([x, -10, 150 + hash(i) * 60], [x + 6, 60 + Math.sin(t * 2 + i) * 4, 150 + hash(i) * 60], HAIR, 2.4); } return s; }
shot(13, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  var off = 4 * Math.sin(t * 7), s = paper();
  if (u < 1.3) { s += qmark(320, 560, 1.3 * pop(u / 0.3), t, 0) + T("ليه ما بتجرحش؟", 320, 740, 38, ORANGE, 900); return s; }
  // 3D قريب: كام سنة نايمين على الجلد، والكاميرا بتلف حواليهم بالراحة
  var xr = [-120 + 5 * PITCH, -120 + 10 * PITCH], xm = (xr[0] + xr[1]) / 2;
  view3(0, 0, 5.4, 0.9 + 0.1 * Math.sin(t * 0.4), 0.5); var c = P3(xm, 0, 70); V3.ox = 320 - c[0]; V3.oy = 760 - c[1];
  s += box3(xr[0] - 70, -34, -40, xr[1] - xr[0] + 140, 34, 200, SKINL, { top: shade(SKINL, 0.12) });
  for (var i = 0; i < 6; i++) s += seg3([xr[0] - 30 + i * 28, 0, 118 + hash(i) * 30], [xr[0] - 26 + i * 28, 46 + Math.sin(t * 2 + i) * 3, 118 + hash(i) * 30], HAIR, 5);
  s += bottomBlade(0, { xr: xr }) + topBlade(6, off, { xr: [xr[0] + 4, xr[1] - 4], col: "#bcd0e0" });
  var xa = xr[1] - 6, a = P3(xa, 11, 84), b = P3(xa, 11, 68 + 0.1);
  var lb = P3(xr[0] + 30 + off, 11, 30), la = P3(xr[0] + 10, 6, 80);
  s += label(lb[0], lb[1], 170, 420, "الشفرة اللي بتتحرك", BLUE, ease((u - 1.6) / 0.6), 28);
  s += label(la[0], la[1], 240, 1010, "طرف الثابتة", OLIVE, ease((u - 2.1) / 0.6), 28);
  var k = ease((u - 2.6) / 0.6);
  if (k > 0) {
    var a2 = P3(xa, 40, 84), b2 = P3(xa, 40, 68);
    for (var q = 0; q < 17; q++) { var tx = -120 + q * PITCH + 3; if (tx < xr[0] - 1 || tx + TW > xr[1] + 1) continue; s += poly3([[tx, 6.1, 68], [tx + TW, 6.1, 68], [tx + TW, 6.1, 84], [tx, 6.1, 84]], ORANGE, 1.2, ' fill-opacity="' + f(k * (0.65 + 0.25 * Math.sin(t * 6))) + '"'); }
    s += '<g opacity="' + f(k) + '">' + seg3([xa, 6, 84], [xa, 40, 84], INK, 1.8) + seg3([xa, 11, 68], [xa, 40, 68], INK, 1.8)
      + arrow((a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2, a2[0], a2[1], ORANGE, 4, 1) + arrow((a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2, b2[0], b2[1], ORANGE, 4, 1)
      + label((a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2, 470, 380, "متأخرة", ORANGE, 1, 34) + '</g>';
  }
  s += T("الجلد", 320, 1090, 30, "#8a4a30", 800);
  return s;
});
// 14 المسافة أقل من مليمتر: السنان اللي بتقطع عمرها ما بتلمس الجلد (قطاع 3D قريب)
shot(14, function (u, d) { return [320, 650, lerp(1.0, 1.06, u / d)]; }, function (u, d, t) {
  var sc = 11, cx = 320 + 74 * sc, cy = 820, s = paper() + sideCut(cx, cy, sc, t);
  var ax = cx - 84 * sc, bx = cx - 68 * sc;
  s += '<path d="M' + f(ax) + ' ' + f(cy - 6 * sc) + ' V' + f(cy - 260) + ' M' + f(bx) + ' ' + f(cy - 11 * sc) + ' V' + f(cy - 260) + '" stroke="' + INK + '" stroke-width="1.8" stroke-dasharray="6 5"/>';
  s += arrow((ax + bx) / 2, cy - 230, ax, cy - 230, ORANGE, 4, 1) + arrow((ax + bx) / 2, cy - 230, bx, cy - 230, ORANGE, 4, 1);
  s += numBox("أقل من 1 مم", 320, 470, (u - 0.3) / 0.4, 32);
  var k = ease((u - 2.2) / 0.6); if (k > 0) s += '<g opacity="' + f(k) + '">' + tick(150, 1000, 1.0, OLIVE) + T("ما بتلمسش الجلد", 360, 1020, 30, OLIVE, 800) + '</g>';
  return s;
});
// 15 أطراف سنان المشط مدورة فبتتزحلق على الجلد (3D + مقارنة مسطحة)
shot(15, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(320 + 30 * Math.sin(t * 2), 660, 1.9, 0.35, 0.6);
  var s = paper() + bottomBlade(0, { round: true }) + topBlade(6, 7 * Math.sin(t * 7));
  s += label(P3(gapX(12) - 3, 6, 86)[0], P3(gapX(12) - 3, 6, 86)[1], 540, 420, "مدورة", OLIVE, ease((u - 0.3) / 0.6), LBL);
  var k = pop((u - 1.0) / 0.4);
  if (k > 0) {
    var g = '<g transform="translate(180 960) scale(' + f(k) + ')">' + R(-110, 40, 220, 40, SKINL, 2, 4) + shape("M-20 -60 V10 Q-20 40 0 40 Q20 40 20 10 V-60 Z", STEEL, false, 2) + '</g>';
    var h = '<g transform="translate(460 960) scale(' + f(k) + ')">' + R(-110, 40, 220, 40, SKINL, 2, 4) + shape("M-20 -60 V10 L0 44 L20 10 V-60 Z", STEEL, false, 2) + '</g>';
    s += g + h + tick(180, 880, 0.9 * k, OLIVE) + crossMark(460, 880, 0.8, (u - 1.6) / 0.4);
    var sx = 180 + 30 * Math.sin(t * 3); s += arrow(sx - 60, 1060, sx + 60, 1060, OLIVE, 4, 1) + T("بتتزحلق", 180, 1110, 26, OLIVE, 800) + T("بتخربش", 460, 1110, 26, ORANGE, 800);
  }
  return s;
});
// 16 الأمشاط البلاستيك بتتركب فوق الشفرة (مسطح: الماكينة وأمشاط بألوان بتنط)
shot(16, CAM, function (u, d, t) {
  var s = paper(), k = ease((u - 0.8) / 0.8);
  s += clipperFlat(320, 800, 1.9, 0, t);
  s += '<g transform="translate(0 ' + f(lerp(-220, 0, k)) + ')" opacity="' + f(clamp(k * 3)) + '">' + '<g transform="translate(320 548) scale(1.9)">' + shape("M-58 0 H58 L50 -14 H-50 Z", "#7a9ab8", false, 1.4) + (function () { var g = ""; for (var i = 0; i < 9; i++) { var xx = -48 + i * 12; g += shape("M" + xx + " -12 L" + (xx + 5) + " -12 L" + (xx + 8) + " -48 L" + (xx + 4) + " -48 Z", "#7a9ab8", false, 1.2); } return g; })() + '</g></g>';
  var C = ["#d8b35a", "#7a9ab8", "#c4532c", "#6b7d3c"];
  for (var i = 0; i < 4; i++) s += guardFlat(110 + i * 140, 1080 + Math.sin(t * 3 + i) * 6, 0.85 * pop((u - 0.2 - i * 0.15) / 0.4), i + 1, C[i]);
  s += label(320 + 110, 500, 560, 400, "مشط بلاستيك", BLUE, ease((u - 1.6) / 0.6), 30);
  return s;
});
// 17 نمرة 1 = 3 مم، نمرة 2 = 6 مم، وكل نمرة بتزود حوالي 3 (شعر بأطوال)
shot(17, CAM, function (u, d, t) {
  var s = paper(), rows = [["1", "3 مم", 3, "#d8b35a"], ["2", "6 مم", 6, "#7a9ab8"], ["3", "10 مم", 10, "#c4532c"]];
  rows.forEach(function (r, i) {
    var k = pop((u - 0.2 - i * 1.6) / 0.4); if (k <= 0) return;
    var y = 470 + i * 240, g = '<g transform="translate(320 ' + y + ') scale(' + f(k) + ')">';
    g += R(-260, 40, 520, 36, SKINL, 2, 6);
    for (var j = 0; j < 12; j++) { var x = -200 + j * 34, h = r[2] * 12 * (1 + 0.04 * Math.sin(t * 2 + j)); g += '<path d="M' + x + ' 40 Q' + f(x + 4) + ' ' + f(40 - h / 2) + ' ' + f(x + 2) + ' ' + f(40 - h) + '" stroke="' + HAIR + '" stroke-width="3.2" fill="none"/>'; }
    g += '<path d="M-220 ' + f(40 - r[2] * 12) + ' H200" stroke="' + r[3] + '" stroke-width="3" stroke-dasharray="8 6"/>';
    g += guardFlat(-200, -70, 1.0, +r[0], r[3]);
    g += numBox(r[1], 170, -20 - r[2] * 6, 1, 26);
    s += g + '</g>';
  });
  s += numBox("+3 مم كل نمرة", 320, 1120, (u - 4.6) / 0.4, 28);
  return s;
});
// تأثير فيلم قديم: بقع وخدوش ورعشة إضاءة
function oldFilm(t) {
  var s = '<rect x="-800" y="-800" width="2240" height="2800" fill="#3a2a10" opacity="' + f(0.06 + 0.05 * hash(Math.floor(t * 12))) + '"/>', fr = Math.floor(t * 12);
  for (var i = 0; i < 3; i++) { var x = 60 + hash(fr * 3 + i) * 520; s += '<path d="M' + f(x) + ' 0 L' + f(x + 6 * (hash(fr + i) - 0.5)) + ' 1138" stroke="#2a241c" stroke-width="' + f(0.8 + hash(fr + i * 7) * 1.4) + '" opacity=".35"/>'; }
  for (var j = 0; j < 4; j++) s += '<circle cx="' + f(hash(fr * 5 + j) * 640) + '" cy="' + f(hash(fr * 7 + j) * 1138) + '" r="' + f(1.5 + hash(fr + j * 3) * 3) + '" fill="#2a241c" opacity=".4"/>';
  return s;
}
function filmStrip(x, k) { var s = R(x - 40, -800, 80, 2800, "#1d1a16", 0); for (var i = -20; i < 40; i++) s += R(x - 26, i * 60 + (k * 300) % 60, 18, 30, "#d9c9a5", 0, 3) + R(x + 8, i * 60 + (k * 300) % 60, 18, 30, "#d9c9a5", 0, 3); return s; }
// ورقة براءة اختراع قديمة فيها رسمة الماكينة بتترسم
function patent(x, y, s, k, t) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ') rotate(' + f(-3 + Math.sin(t * 1.2) * 1.5) + ')">';
  g += R(-200, -270, 400, 540, "#efe3c4", 2.4, 4) + '<rect x="-200" y="-270" width="400" height="540" fill="url(#hatch)" opacity=".5"/>';
  g += T("PATENT", 0, -220, 34, INK, 900) + '<path d="M-150 -200 H150" stroke="' + INK + '" stroke-width="1.6"/>';
  for (var i = 0; i < 5; i++) g += '<path d="M-150 ' + (170 + i * 16) + ' H' + (60 + hash(i) * 90) + '" stroke="' + GREY + '" stroke-width="2.4" opacity=".6"/>';
  var L = 900, dash = 'stroke-dasharray="' + L + '" stroke-dashoffset="' + f(L * (1 - clamp(k))) + '"';
  g += '<path d="M-40 140 C-46 60 -52 -40 -50 -90 L50 -90 C52 -40 46 60 40 140 Z M-56 -90 H56 V-116 H-56 Z M-52 -116 V-140 H52 V-116 M-40 -140 V-156 M-28 -140 V-156 M-16 -140 V-156 M-4 -140 V-156 M8 -140 V-156 M20 -140 V-156 M32 -140 V-156" fill="none" stroke="' + BLUE + '" stroke-width="3" ' + dash + '/>';
  g += '<circle cx="0" cy="10" r="30" fill="none" stroke="' + BLUE + '" stroke-width="2.4" ' + dash + '/>' + '<path d="M-20 -10 q20 -14 40 0 M-20 10 q20 -14 40 0 M-20 30 q20 -14 40 0" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" opacity="' + f(clamp(k * 2 - 1)) + '"/>';
  if (k > 0.6) g += '<path d="M80 10 H150 M80 10 l-10 -6 M60 -60 H150" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(clamp((k - 0.6) * 3)) + '"/>' + T("ملف", 120, 0, 18, INK, 800).replace("<text", '<text opacity="' + f(clamp((k - 0.6) * 3)) + '"') + T("مغناطيس", 112, -70, 18, INK, 800).replace("<text", '<text opacity="' + f(clamp((k - 0.6) * 3)) + '"');
  return g + '</g>';
}
function stamp(x, y, text, k, rot) { k = clamp(k); if (k <= 0) return ""; var sc = k < 0.5 ? lerp(2.4, 0.95, k / 0.5) : lerp(0.95, 1, (k - 0.5) / 0.5); return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || -12) + ') scale(' + f(sc) + ')" opacity="' + f(Math.min(1, k * 3)) + '"><rect x="-120" y="-40" width="240" height="80" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>' + T(text, 0, 16, 44, ORANGE, 900).replace("Noto Sans Arabic", "Noto Sans Arabic;direction:ltr;unicode-bidi:plaintext") + '</g>'; }
// 18 أول ماكينة كهربا سنة 1919 على إيد ليو وال (لوحة غامقة قديمة)
// مونتاج بلقطات سريعة: «المفاجأة!» ← الماكينة القديمة بتشتغل بالكهربا ← النتيجة بتقلب لحد 1919 ← ورقة الاختراع وختم «Leo Wahl»
shot(18, function (u, d) {
  if (u < 1.0) return [320, 640, lerp(1.25, 1.0, ease(u / 0.5))];
  if (u < 2.5) return [320, 660, lerp(1.0, 1.12, (u - 1.0) / 1.5)];
  if (u < 3.7) return [320, 660, lerp(1.08, 1.0, ease((u - 2.5) / 0.4))];
  return [lerp(320, 330, (u - 3.7) / 2.3), lerp(640, 700, ease((u - 3.7) / 2.3)), lerp(0.95, 1.05, (u - 3.7) / 2.3)];
}, function (u, d, t) {
  var s = dark("#2a241c");
  if (u < 1.0) {   // المفاجأة: شريط فيلم بيجري وعلامة تعجب
    s += '<rect x="-800" y="-800" width="2240" height="2800" fill="#d9c9a5"/>' + filmStrip(60, t) + filmStrip(580, t + 0.3);
    var k = pop(u / 0.35); s += '<g transform="translate(320 640) scale(' + f(k) + ') rotate(' + f(Math.sin(t * 20) * 3 * (1 - clamp(u))) + ')">' + circle(0, 0, 130, ORANGE, false, 4) + T("!", 0, 70, 200, BONE, 900) + '</g>';
    for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283, r0 = 160 + 40 * clamp(u / 0.5); s += '<path d="M' + f(320 + Math.cos(a) * r0) + ' ' + f(640 + Math.sin(a) * r0) + ' L' + f(320 + Math.cos(a) * (r0 + 50)) + ' ' + f(640 + Math.sin(a) * (r0 + 50)) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>'; }
  } else if (u < 2.5) {   // أول ماكينة كهربا: القديمة بتشتغل وشرارات
    var v = u - 1.0;
    s += '<rect x="-800" y="-800" width="2240" height="2800" fill="#d9c9a5"/><rect x="-800" y="-800" width="2240" height="2800" fill="url(#grid)" opacity=".5"/>';
    s += '<circle cx="320" cy="700" r="' + f(230 + Math.sin(t * 9) * 12) + '" fill="url(#glowO)" opacity=".45"/>';
    s += clipperFlat(320 + Math.sin(t * 50) * 2.5, 760, 2.0, -6, t, true);
    for (var j = 0; j < 6; j++) { var ph = (t * 3 + hash(j)) % 1, a2 = -2.4 + hash(j + 4) * 1.6, bx = 320 + Math.cos(a2) * (150 + ph * 120), by = 500 + Math.sin(a2) * (150 + ph * 120); s += '<path d="M' + f(bx) + ' ' + f(by) + ' l12 -18 l-8 0 l12 -20" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linejoin="round" opacity="' + f(1 - ph) + '"/>'; }
    s += numBox("أول ماكينة كهربا", 320, 1060, v / 0.4, 34);
  } else if (u < 3.7) {   // النتيجة بتقلب السنين لحد 1919
    var w = u - 2.5, yr = Math.min(1919, 1880 + Math.floor(39 * ease(w / 0.7))), flip = (w * 14) % 1;
    s += '<rect x="-800" y="-800" width="2240" height="2800" fill="#c9b48a"/>';
    s += '<g transform="translate(320 680)">' + R(-200, -230, 400, 460, BONE, 3, 10) + R(-200, -230, 400, 90, ORANGE, 3, 10) + circle(-120, -230, 14, INK) + circle(120, -230, 14, INK) + "";
    if (yr < 1919) s += '<path d="M-200 -140 H200 V' + f(-140 + 370 * (1 - flip)) + ' H-200 Z" fill="' + shade(BONE, -0.08) + '" stroke="' + INK + '" stroke-width="2" opacity=".6"/>';
    s += T(String(yr), 0, 70, 130, yr >= 1919 ? ORANGE : INK, 900);
    s += '</g>';
    if (yr >= 1919) s += ring(320, 730, 170, t, ease((w - 0.7) / 0.4));
  } else {   // ورقة الاختراع: الرسمة بتترسم والختم بينزل
    var z = u - 3.7;
    s += '<rect x="-800" y="-800" width="2240" height="2800" fill="#3a3024"/><rect x="-800" y="-800" width="2240" height="2800" fill="url(#hatchW)"/>';
    s += patent(320, 700, 1.25, z / 1.2, t);
    s += stamp(400, 1010, "Leo Wahl", (z - 1.0) / 0.35, -10) + stamp(170, 770, "1919", (z - 0.3) / 0.35, 10);
    if (z > 0.6) s += numBox("أمريكي", 470, 1110, (z - 0.6) / 0.4, 30);
  }
  return s + oldFilm(t);
});
// 19 شركته لسه بتعمل ماكينات لحد النهارده: القديمة بتتحول لحديثة، والسنين بتعد
// مونتاج: السنين بتجري من 1919 للنهارده والماكينات بتتطور ← خط مصنع بيطلع ماكينات حديثة ← زيزو بشعر متظبط و«+100 سنة»
shot(19, function (u, d) {
  if (u < 1.3) return [lerp(250, 390, ease(u / 1.3)), 680, 1.0];
  if (u < 2.6) return [320, 680, lerp(1.1, 1.0, ease((u - 1.3) / 0.5))];
  return [320, 640, lerp(1.0, 1.06, (u - 2.6) / 2)];
}, function (u, d, t) {
  var s = paper();
  if (u < 1.3) {   // خط زمني: 3 ماكينات بتظهر ورا بعض والسنة بتعد
    var k = ease(u / 1.1), yr = Math.round(lerp(1919, 2026, k));
    s += arrow(-40, 980, 720, 980, INK, 5, 1);
    var Y = [["1919", 90, true], ["1960", 320, false], ["2026", 550, false]];
    Y.forEach(function (y, i) { var a = pop((u - i * 0.35) / 0.3); if (a <= 0) return; s += '<g transform="translate(' + y[1] + ' 0)"><g transform="translate(0 760) scale(' + f(a) + ')">' + clipperFlat(0, 0, 0.9 + i * 0.12, -4 + i * 4, t, y[2]) + '</g>' + circle(0, 980, 10, i === 2 ? ORANGE : INK) + T(y[0], 0, 1040, 28, INK, 800) + '</g>'; });
    s += numBox(String(yr), 320 + lerp(-70, 70, ease(u / 1.3)), 420, 1, 44);
  } else if (u < 2.6) {   // خط إنتاج: سير شغال عليه ماكينات حديثة
    var v = u - 1.3;
    s += R(-200, 880, 1040, 40, "#4a4f55", 2.4, 8);
    for (var g = 0; g < 7; g++) s += gearS(-60 + g * 140, 900, 16, t, 4, STEEL, 8);
    for (var c = 0; c < 6; c++) { var x = ((c * 170 + t * 200) % 1020) - 160; s += clipperFlat(x, 740, 0.8, 0, t); }
    s += R(380, 470, 180, 420, "#6d7075", 2.4, 6) + '<rect x="380" y="470" width="180" height="420" fill="url(#hatch)"/>' + R(400, 500, 140, 70, "#2e4a5e", 2, 4) + '<circle cx="520" cy="610" r="10" fill="' + (Math.sin(t * 8) > 0 ? "#8fbf5a" : "#4d6b30") + '" stroke="' + INK + '" stroke-width="1.4"/>' + T("✓", 470, 548, 40, "#8fbf5a", 900);
    s += numBox("لحد النهارده", 220, 1040, v / 0.4, 32);
  } else {   // زيزو بعد الحلاقة + «+100 سنة»
    var w = u - 2.6;
    s += '<circle cx="320" cy="640" r="' + f(260 + Math.sin(t * 3) * 10) + '" fill="url(#glowW)" opacity=".8"/>';
    s += shape("M200 900 C230 860 410 860 440 900 L470 1140 L170 1140 Z", "#4f7aa0", true, 2.4) + R(300, 820, 40, 60, SKIN, 1.8, 6) + zizoHead(320, 790, 2.4, t, 2);
    for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.8, r = 230, px = 320 + Math.cos(a) * r, py = 700 + Math.sin(a) * r * 0.7, sc = 0.6 + 0.4 * Math.sin(t * 6 + i); s += '<path transform="translate(' + f(px) + ' ' + f(py) + ') scale(' + f(sc) + ')" d="M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5 Z" fill="' + ORANGE + '"/>'; }
    s += clipperFlat(530, 1000, 0.9, 18, t);
    s += numBox("+100 سنة", 320, 420, w / 0.35, 44);
  }
  return s;
});
