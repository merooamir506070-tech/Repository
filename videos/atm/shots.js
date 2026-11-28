// ماكينة الـATM — سكتش بشاشة كاملة. المشاهد اللي من جوه الماكينة مرسومة 3D (box3 / cyl3 / shell3 في style/helpers.js).
// العالم 640×1138. الكلام فوق لحد y≈230، فالرسم من y=260 لتحت.

function numBox(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var ar = /[\u0600-\u06FF]/.test(text), w = text.length * sz * (ar ? 0.56 : 0.62) + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="6" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:' + (ar ? "rtl" : "ltr") + ';unicode-bidi:plaintext">' + text + '</text></g>'; }
var LBL = 32;
var GOLD = "#d8b35a", STEEL = "#9a9c98", CASH = "#a9bd86", BODY = "#c9c3b3";

// ── أشكال مسطحة خاصة بالفيديو ──
function atmFront(cx, top, t, o) {
  o = o || {}; var s = "", blink = Math.sin(t * 5) > 0, MET = "#c3c8cc", MET2 = "#9aa1a7";
  // الحيطة اللي الماكينة متركبة فيها
  s += R(cx - 240, top - 70, 480, 880, "#d9cdb2", 2, 4);
  for (var r = 0; r < 22; r++) for (var c = 0; c < 6; c++) { var bx = cx - 240 + c * 80 + (r % 2 ? 40 : 0), by = top - 70 + r * 40; if (bx < cx + 240 && bx + 80 > cx - 240) s += '<rect x="' + f(Math.max(bx, cx - 240)) + '" y="' + f(by) + '" width="' + f(Math.min(80, cx + 240 - Math.max(bx, cx - 240))) + '" height="40" fill="none" stroke="#b8ab8e" stroke-width="1.2"/>'; }
  // المظلة واللافتة المنورة
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(top - 10) + '" rx="190" ry="40" fill="url(#glowW)" opacity="' + f(0.6 + 0.2 * Math.sin(t * 3)) + '"/>';
  s += shape("M" + (cx - 200) + " " + (top + 40) + " L" + (cx - 180) + " " + (top - 40) + " H" + (cx + 180) + " L" + (cx + 200) + " " + (top + 40) + " Z", BLUE, false, 2.4);
  s += R(cx - 120, top - 28, 240, 52, "#fff6d8", 2, 6) + T("ATM", cx + 30, top + 12, 36, BLUE, 900) + R(cx - 100, top - 16, 56, 34, ORANGE, 1.6, 5) + R(cx - 100, top - 8, 56, 7, INK, 0);
  // جسم الماكينة المعدن
  s += R(cx - 175, top + 40, 350, 680, MET, 2.6, 6) + R(cx + 140, top + 46, 30, 668, MET2, 0) + R(cx + 140, top + 46, 30, 668, "url(#hatch)", 0);
  // الكاميرا (قبة صغيرة فوق الشاشة)
  s += '<path d="M' + f(cx - 16) + ' ' + f(top + 104) + ' A16 16 0 0 1 ' + f(cx + 16) + ' ' + f(top + 104) + ' Z" fill="' + INK + '"/>' + '<circle cx="' + f(cx + 26) + '" cy="' + f(top + 96) + '" r="4" fill="' + (blink ? ORANGE : "#6a3a2a") + '"/>';
  // الشاشة بزراير على الجنبين
  s += R(cx - 150, top + 116, 300, 210, "#4a4f55", 2.2, 10) + R(cx - 112, top + 134, 224, 172, "#2e4a5e", 2, 3);
  for (var k = 0; k < 4; k++) { s += R(cx - 142, top + 146 + k * 40, 24, 22, BONE, 1.4, 3) + R(cx + 118, top + 146 + k * 40, 24, 22, BONE, 1.4, 3); s += '<path d="M' + f(cx - 112) + ' ' + f(top + 157 + k * 40) + ' h10 M' + f(cx + 102) + ' ' + f(top + 157 + k * 40) + ' h10" stroke="' + BONE + '" stroke-width="2" opacity=".5"/>'; }
  s += '<rect x="' + f(cx - 112) + '" y="' + f(top + 134 + ((t * 40) % 172)) + '" width="224" height="3" fill="#fff" opacity=".07"/>';
  s += o.screen != null ? o.screen : T("أهلاً بيك", cx, top + 210, 28, BONE, 800) + T("دخّل الكارت", cx, top + 252, 20, BONE, 700).replace("<text", '<text opacity="' + (blink ? .9 : .35) + '"');
  // الرف المايل
  s += shape("M" + (cx - 175) + " " + (top + 346) + " H" + (cx + 175) + " L" + (cx + 160) + " " + (top + 512) + " H" + (cx - 160) + " Z", "#d7dbde", false, 2.2);
  // لوحة الأرقام + زراير ملوّنة + غطا خصوصية
  s += R(cx - 152, top + 372, 190, 126, "#5d6064", 1.8, 6);
  for (var rr = 0; rr < 4; rr++) for (var cc = 0; cc < 3; cc++) s += R(cx - 144 + cc * 38, top + 380 + rr * 29, 32, 23, "#e9e6dc", 1.2, 3);
  var CK = ["#c4532c", "#e0b23c", "#6b9a3c"]; for (var q = 0; q < 3; q++) s += R(cx - 28, top + 380 + q * 39, 58, 31, CK[q], 1.2, 3);
  s += shape("M" + (cx - 160) + " " + (top + 364) + " H" + (cx + 46) + " L" + (cx + 40) + " " + (top + 352) + " H" + (cx - 154) + " Z", "#4a4f55", false, 1.6);
  // قارئ الكارت البارز بلمبة خضرا + كارت مرسوم فوقه
  var gl = Math.sin(t * 6) > 0;
  s += R(cx + 62, top + 372, 92, 18, ORANGE, 1.2, 3) + T("الكارت", cx + 108, top + 386, 14, BONE, 800);
  s += '<rect x="' + f(cx + 58) + '" y="' + f(top + 398) + '" width="100" height="48" rx="10" fill="' + (gl ? "#8fbf5a" : "#5d7a3a") + '" opacity=".55"/>' + R(cx + 64, top + 404, 88, 36, "#3d3a36", 2, 8) + '<rect x="' + f(cx + 74) + '" y="' + f(top + 418) + '" width="68" height="7" rx="3" fill="' + INK + '"/>';
  // فتحة الإيصال
  s += R(cx + 70, top + 462, 76, 22, "#8a8f94", 1.6, 4) + '<rect x="' + f(cx + 78) + '" y="' + f(top + 471) + '" width="60" height="4" fill="' + INK + '"/>';
  // فتحة الفلوس العريضة
  s += R(cx - 120, top + 536, 240, 40, "#6d685d", 2.2, 8) + '<rect x="' + f(cx - 104) + '" y="' + f(top + 550) + '" width="208" height="12" rx="4" fill="' + INK + '"/>' + T("الفلوس", cx, top + 600, 16, GREY, 800);
  s += R(cx - 175, top + 660, 350, 60, "#8a9096", 2.2, 0);
  return s;
}
function bill(x, y, w, h, rot, txt, col) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')">' + R(-w / 2, -h / 2, w, h, col || CASH, 1.8, 3) + '<ellipse rx="' + f(h * 0.28) + '" ry="' + f(h * 0.28) + '" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' + (txt ? T(txt, -w / 2 + 22, 6, 15, INK, 800) : "") + '</g>'; }
function cardFlat(x, y, s, rot, col) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + (s || 1) + ')">' + R(-85, -54, 170, 108, col || BLUE, 2, 10) + R(-62, -22, 36, 28, GOLD, 1.6, 5) + '<path d="M-62 -8 H-26 M-44 -22 V6" stroke="' + INK + '" stroke-width="1"/>' + '<rect x="-62" y="26" width="110" height="8" rx="3" fill="' + BONE + '" opacity=".7"/></g>'; }
function envelope(x, y, s, t) { s = s || 1; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ') rotate(' + f(Math.sin(t * 3) * 4) + ')">' + R(-50, -32, 100, 64, BONE, 2, 4) + '<path d="M-50 -32 L0 6 L50 -32" fill="none" stroke="' + INK + '" stroke-width="2"/>' + lock(26, 20, 0.7) + '</g>'; }
function bank(x, y, s, col, name, hi, t) {
  s = s || 1; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">';
  if (hi) g += '<circle cx="0" cy="-90" r="' + f(130 + Math.sin(t * 4) * 6) + '" fill="url(#glowO)" opacity=".5"/>';
  g += shape("M-100 -150 L0 -200 L100 -150 Z", col || PUTTY, true) + R(-100, -150, 200, 18, BONE, 2);
  for (var i = 0; i < 4; i++) g += R(-82 + i * 48, -132, 20, 112, BONE, 1.8);
  g += R(-110, -20, 220, 20, col || PUTTY, 2) + T(name, 0, 34, 24, hi ? ORANGE : INK, 800) + '</g>';
  return g;
}
function server(x, y, t) {
  var s = R(x - 90, y - 300, 180, 300, "#4a4f55", 2.4, 8);
  for (var i = 0; i < 6; i++) { s += R(x - 74, y - 284 + i * 46, 148, 34, "#2d3136", 1.4, 4); for (var j = 0; j < 3; j++) s += '<circle cx="' + f(x + 30 + j * 16) + '" cy="' + f(y - 267 + i * 46) + '" r="4" fill="' + (hash(i * 3 + j + Math.floor(t * 6)) > 0.5 ? "#8fbf5a" : "#3a4a30") + '"/>'; }
  return s;
}
function clockDial(x, y, r, t, sweep) { var a = sweep * 6.283 - 1.571; return circle(x, y, r, BONE, false, 2.4) + '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(a) * r * 0.8) + ' ' + f(y + Math.sin(a) * r * 0.8) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>' + '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + r * 0.8) + ' ' + f(y) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (sweep > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.8) + ' ' + f(y + Math.sin(a) * r * 0.8) + ' Z" fill="' + ORANGE + '" opacity=".15" transform="rotate(-90 ' + f(x) + ' ' + f(y) + ') rotate(90 ' + f(x) + ' ' + f(y) + ')"/>' + circle(x, y, 6, INK); }
function qmark(x, y, s, t, ph) { return '<g transform="translate(' + f(x) + ' ' + f(y + Math.sin(t * 3 + ph) * 10) + ') scale(' + f(s * (1 + 0.06 * Math.sin(t * 5 + ph))) + ')">' + circle(0, 0, 44, BONE, false, 2.4) + T("؟", 0, 24, 66, ORANGE, 900) + '</g>'; }
function cassetteFlat(x, y, den, k, t) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')">' + R(-60, -40, 120, 80, STEEL, 2, 6) + R(-46, -30, 92, 34, CASH, 1.4, 3) + R(-46, -26, 92, 34, CASH, 1.4, 3) + T(den, 0, 32, 22, INK, 900) + '</g>'; }

// ── 3D ──
function sortDraw(items) { return items.sort(function (a, b) { return a.d - b.d; }).map(function (i) { return i.s; }).join(""); }
function readerScene(u, t, cardZ, pins) {
  var s = shell3(-130, 0, -120, 260, 110, 230, "#b9b4a6");
  // كارت
  s += box3(-85, 12, cardZ, 170, 5, 110, BLUE, { top: shade(BLUE, 0.15) });
  s += box3(-62, 17, cardZ + 14, 34, 2, 26, GOLD, { top: GOLD });
  // دبابيس التلامس فوق الشريحة
  var py = 17 + 2 + (1 - pins) * 30;
  for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) s += box3(-58 + i * 10, py, -92 + 14 + 3 + j * 12, 5, 50, 5, "#c79a3c");
  s += box3(-70, py + 50, -92, 50, 12, 50, "#5a6a4a");   // بوردة صغيرة
  s += box3(-130, 92, 100, 260, 18, 12, "#a8a294") + box3(-130, 0, 100, 260, 8, 12, "#a8a294");   // برواز الفتحة من قدام
  return s;
}
function beltScene(t, opt) {
  opt = opt || {}; var it = [], Z0 = -280, Z1 = 280;
  it.push({ d: -9999, s: box3(-90, -14, Z0, 180, 10, Z1 - Z0, "#5d5a52", { top: "#6f6b62" }) });
  for (var i = 0; i < 8; i++) { var zz = Z0 + ((i * 70 + t * 160) % (Z1 - Z0)); it.push({ d: -9998, s: poly3([[-90, -4, zz], [90, -4, zz], [90, -4, zz + 4], [-90, -4, zz + 4]], INK, 0, ' opacity=".35"') }); }
  (opt.rollers || [-170, 0, 170]).forEach(function (rz) { it.push({ d: depth3(0, 0, rz) + 2, s: cyl3(-100, 100, 22, rz, 18, "#3d3a36", -t * 6) }); });
  (opt.notes || []).forEach(function (n) { it.push({ d: depth3(n.x || 0, 0, n.z + 40), s: note3((n.x || 0) - 70, n.y == null ? -3 : n.y, n.z, 140, 66, n.col) + (n.col2 ? note3((n.x || 0) - 70, (n.y == null ? -3 : n.y) + 2, n.z, 140, 66, n.col2) : "") }); });
  (opt.extra || []).forEach(function (e) { it.push(e); });
  return sortDraw(it);
}

// ════════ المشاهد ════════
// 0 كل ما تحط الكارت ... الفلوس بتطلعلك في ثواني
shot(0, camPush(320, 590, 0.94, 1.0), function (u, d, t) {
  var s = paper() + atmFront(320, 290, t);
  var k = ease(u / 1.3), cx = lerp(560, 422, k), cy = lerp(900, 650, k);
  if (u < 1.6) s += '<g opacity="' + f(1 - clamp((u - 1.3) / 0.3)) + '">' + cardFlat(cx, cy, 0.62, lerp(-30, -90, k)) + hand(cx + 40, cy + 70, 0.9, lerp(-20, -70, k)) + '</g>';
  for (var i = 0; i < 4; i++) { var kb = ease((u - 1.8 - i * 0.18) / 0.7); if (kb > 0) s += bill(320 + (i - 1.5) * 24, 846 + kb * (110 + i * 16) + Math.sin(t * 6 + i) * 3, 170, 78, (i - 1.5) * 7 + Math.sin(t * 4 + i) * 3, "200"); }
  s += '<rect x="196" y="826" width="248" height="30" fill="#c3c8cc"/>' + R(200, 826, 240, 40, "#6d685d", 2.2, 8) + '<rect x="216" y="840" width="208" height="12" rx="4" fill="' + INK + '"/>';
  s += numBox("ثواني", 140, 1060, (u - 2.2) / 0.4, 26) + arrows(t, 500, 1000, 560, 1080, 3, ORANGE, 40);
  return s;
});
// 1 إزاي الماكينة عرفت إن ده أنت، وإن في حسابك فلوس؟
shot(1, camPush(320, 560, 1.15, 1.3), function (u, d, t) {
  var scr = figure(250, 530, 0.42, t, PUTTY) + T("الرصيد: ؟؟؟", 360, 255 + 290 - 40, 24, BONE, 800) + '<rect x="300" y="' + (290 + 160) + '" width="120" height="6" rx="3" fill="' + BONE + '" opacity="' + (Math.sin(t * 5) > 0 ? .8 : .2) + '"/>';
  var s = paper() + atmFront(320, 290, t, { screen: scr });
  s += qmark(150, 360, pop(u / 0.5), t, 0) + qmark(500, 420, pop((u - 0.9) / 0.5), t, 2);
  s += ring(320, 510, 150, t, ease((u - 0.3) / 1));
  return s;
});
// 2 أول ما الكارت يدخل، الماكينة بتقرا الشريحة الدهبية (3D)
shot(2, function () { return [320, 640, 1]; }, function (u, d, t) {
  view3(320, 720, 2.0, 0.5 + 0.12 * Math.sin(t * 0.5), 0.5);
  var z = lerp(170, -92, ease(u / 1.4)), pins = ease((u - 1.5) / 0.4);
  var s = paper() + readerScene(u, t, z, pins);
  if (pins > 0.9) for (var i = 0; i < 6; i++) { var q = P3(-45, 120 + ((t * 120 + i * 30) % 160), -70); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4" fill="' + ORANGE + '"/>'; }
  var c = P3(-45, 19, z + 27);
  s += label(c[0], c[1], 110, 1000, "الشريحة الدهبية", ORANGE, ease((u - 1.6) / 0.7), LBL);
  s += T("قارئ الكارت", 430, 1070, 32, GREY, 800);
  return s;
});
// 3 الشريحة كمبيوتر صغير، كود جديد كل عملية، النسخة ماتشتغلش (3D)
shot(3, function (u, d) { return [320, 640, lerp(1, 1.06, u / d)]; }, function (u, d, t) {
  view3(320, 560, 2.4, 0.6 + 0.25 * Math.sin(t * 0.45), 0.55);
  var s = paper();
  s += box3(-70, -16, -60, 140, 16, 120, "#5a5f5a");
  s += box3(-60, 0, -50, 120, 6, 100, GOLD, { top: GOLD });
  var pads = [[-60, -50, 40, 32], [-14, -50, 28, 32], [20, -50, 40, 32], [-60, -12, 40, 24], [20, -12, 40, 24], [-60, 18, 40, 32], [-14, 18, 28, 32], [20, 18, 40, 32]];
  pads.forEach(function (p, i) { s += poly3([[p[0] + 3, 6.2, p[1] + 3], [p[0] + p[2] - 3, 6.2, p[1] + 3], [p[0] + p[2] - 3, 6.2, p[1] + p[3] - 3], [p[0] + 3, 6.2, p[1] + p[3] - 3]], i === Math.floor(t * 4) % 8 ? "#f2d58a" : shade(GOLD, 0.12), 1); });
  s += box3(-14, 6, -12, 28, 3, 24, "#3d3a36");
  var c = P3(0, 9, 0);
  s += label(c[0], c[1], 470, 380, "كمبيوتر صغير", OLIVE, ease((u - 0.4) / 0.7), LBL);
  var code = ""; for (var i = 0; i < 8; i++) { code += "0123456789ABCDEF"[Math.floor(hash(i + Math.floor(t * 1.6) * 9) * 16)]; if (i === 3) code += "-"; }
  s += numBox(code, 320, 820, (u - 1.2) / 0.4, 34);
  s += T("كود جديد كل عملية", 320, 885, 24, BLUE, 800);
  if (u > 3.6) s += cardFlat(320, 1010, 0.7, -6 + Math.sin(t * 3) * 3, "#9a9c98") + T("نسخة", 345, 1022, 24, INK, 900) + crossMark(320, 1010, 1.6, (u - 4) / 0.4);
  return s;
});
// 4 لوحة الأرقام بتشفّر الرقم السري في نفس اللحظة (3D)
shot(4, function () { return [320, 640, 1]; }, function (u, d, t) {
  view3(320, 760, 1.55, 0.45 + 0.1 * Math.sin(t * 0.5), 0.6);
  var s = paper() + box3(-130, -24, -175, 260, 24, 350, "#8a8474");
  var keys = [], seq = [1, 7, 4, 9], pressed = Math.floor(u / 0.55);
  for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
    var n = r * 3 + c, x = -112 + c * 78, z = -160 + r * 80, down = false;
    for (var q = 0; q < Math.min(4, pressed + 1); q++) if (seq[q] === n && u - q * 0.55 < 0.35 && u - q * 0.55 > 0) down = true;
    var lbl = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "✱", "0", "#"][n], h = down ? 6 : 18, cc = P3(x + 33, h, z + 33);
    keys.push({ d: depth3(x + 33, 0, z + 33), s: box3(x, 0, z, 66, h, 66, down ? ORANGE : BONE, { top: down ? ORANGE : "#fbf7ea" }) + '<text x="' + f(cc[0]) + '" y="' + f(cc[1] + 8) + '" text-anchor="middle" style="font:800 24px Noto Sans Arabic;fill:' + INK + '">' + lbl + '</text>' });
  }
  s += sortDraw(keys);
  var stars = ""; for (var i = 0; i < Math.min(4, pressed + 1); i++) stars += "✱ ";
  s += R(170, 300, 300, 80, INK, 2, 10) + T(stars, 320, 356, 40, BONE, 900);
  s += lock(320, 470, 1.6 * pop((u - 2.3) / 0.4)) + T("مشفّر", 320, 540, 26, ORANGE, 900).replace("<text", u > 2.5 ? "<text" : "<text opacity=\"0\"");
  var p = P3(-112, 18, 80);
  s += label(p[0], p[1], 90, 1060, "لوحة الأرقام", OLIVE, ease((u - 0.6) / 0.7), LBL);
  return s;
});
// 5 الرقم السري عمره ما بيمشي في السلك مكشوف
shot(5, camPush(320, 640, 1, 1.08), function (u, d, t) {
  var s = paper();
  s += R(60, 760, 150, 190, "#8a8474", 2.2, 10); for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) s += R(74 + c * 44, 774 + r * 42, 36, 34, BONE, 1.4, 4);
  s += '<path d="M210 850 C330 850 330 640 590 640" fill="none" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/><path d="M210 850 C330 850 330 640 590 640" fill="none" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>';
  for (var i = 0; i < 3; i++) { var k = ((t * 0.35 + i / 3) % 1), x = lerp(210, 590, k), y = k < 0.5 ? lerp(850, 745, ease(k * 2)) : lerp(745, 640, ease((k - 0.5) * 2)); s += lock(x, y - 4, 1.1); }
  s += '<g transform="translate(320 400)">' + R(-130, -50, 260, 100, BONE, 2.4, 12) + T("1 7 4 9", 0, 18, 46, INK, 900) + '</g>' + crossMark(320, 400, 1.8, (u - 0.8) / 0.4);
  s += T("اللي ماشي في السلك", 320, 1060, 28, GREY, 800) + numBox("#k9$Q2", 470, 560, (u - 1.3) / 0.4, 30);
  return s;
});
// 6 الماكينة بتبعت رسالة مشفرة (الكارت والمبلغ) لشبكة بتربط البنوك
shot(6, camPush(320, 640, 1, 1.06), function (u, d, t) {
  var s = paper(), N = [[420, 330], [560, 420], [470, 520], [330, 470], [580, 600], [380, 620], [520, 300]], E = [[0, 1], [0, 3], [1, 2], [2, 3], [2, 4], [1, 4], [3, 5], [5, 2], [0, 6], [6, 1]];
  var kn = ease((u - 0.6) / 0.8);
  E.forEach(function (e, i) { s += '<path d="M' + N[e[0]].join(" ") + ' L' + N[e[1]].join(" ") + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '" opacity="' + f(kn) + '"/>'; });
  N.forEach(function (n, i) { var sc = 0.24 * pop((u - 0.6 - i * 0.08) / 0.4); s += '<g opacity="' + f(kn) + '">' + circle(n[0], n[1], 34 + 3 * Math.sin(t * 4 + i), i === 2 ? "#f1d3c2" : "#d5dfe8", false, 2) + (sc > 0 ? bank(n[0], n[1] + 20, sc, i === 2 ? "#e8b89a" : "#c9d3dc", "", false, t) : "") + '</g>'; });
  s += '<g transform="translate(160 980) scale(.42) translate(-320 -700)">' + atmFront(320, 290, t) + '</g>';
  var k = ease((u - 1.2) / 2), ex = lerp(170, 470, k), ey = lerp(860, 520, k) - Math.sin(k * 3.14) * 80;
  s += '<path d="M170 860 Q260 700 470 520" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 9" opacity=".6"/>' + envelope(ex, ey, 1.1, t);
  s += '<g opacity="' + f(clamp((u - 0.2) / 0.4)) + '">' + R(300, 760, 280, 130, BONE, 2, 10) + cardFlat(370, 825, 0.42, 0) + T("+", 440, 838, 34, INK, 900) + T("1500 ج", 515, 838, 28, INK, 900) + '</g>';
  s += label(560, 420, 590, 270, "شبكة", BLUE, ease((u - 1) / 0.6), LBL);
  return s;
});
// 7 الشبكة بتوصّل الرسالة للبنك بتاعك حتى لو الماكينة تبع بنك تاني
shot(7, camPan(300, 340, 660, 1.0), function (u, d, t) {
  var s = paper();
  s += bank(150, 560, 0.85, PUTTY, "بنك الماكينة", false, t) + bank(490, 1000, 0.9, "#d9c9a0", "بنكك", u > 2.4, t);
  s += '<g transform="translate(150 900) scale(.32) translate(-320 -700)">' + atmFront(320, 290, t) + '</g>';
  s += circle(360, 760, 26 + 3 * Math.sin(t * 4), BLUE, false, 2) + T("شبكة", 360, 720, 22, BLUE, 800);
  s += '<path d="M150 860 Q250 800 360 760 Q470 720 490 830" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '"/>';
  var k = ease(u / 2.4), a = k < 0.5 ? k * 2 : (k - 0.5) * 2, ex, ey;
  if (k < 0.5) { ex = lerp(150, 360, a); ey = lerp(860, 760, a) - Math.sin(a * 3.14) * 30; } else { ex = lerp(360, 490, a); ey = lerp(760, 830, a) - Math.sin(a * 3.14) * 50; }
  s += envelope(ex, ey, 0.9, t) + ring(490, 900, 150, t, ease((u - 2.5) / 0.8));
  return s;
});
// 8 البنك بيتأكد من الرقم السري والرصيد، ويرد موافق أو مرفوض
shot(8, camPush(320, 640, 1, 1.06), function (u, d, t) {
  var s = paper() + server(170, 900, t) + T("البنك", 170, 950, 26, GREY, 800);
  s += R(300, 320, 300, 230, BONE, 2.2, 10);
  s += T("الرقم السري", 560, 400, 28, INK, 800, "start") + T("الرصيد", 560, 490, 28, INK, 800, "start");
  if (u > 0.6) s += tick(350, 390, pop((u - 0.6) / 0.4));
  if (u > 1.5) s += tick(350, 480, pop((u - 1.5) / 0.4));
  var k = pop((u - 2.6) / 0.4);
  s += '<g transform="translate(460 720) rotate(-6) scale(' + f(k) + ')">' + R(-130, -50, 260, 100, "none", 6, 12).replace('stroke="' + INK + '"', 'stroke="' + OLIVE + '"') + T("موافق ✓", 0, 18, 44, OLIVE, 900) + '</g>';
  s += '<g opacity="' + f(0.4 * clamp((u - 2.9) / 0.4)) + '">' + T("مرفوض", 460, 890, 38, GREY, 900) + '<path d="M370 878 H550" stroke="' + GREY + '" stroke-width="5"/></g>';
  for (var i = 0; i < 3; i++) { var kk = ((t * 0.8 + i / 3) % 1); s += '<circle cx="' + f(lerp(260, 300, kk)) + '" cy="' + f(lerp(700, 440, kk)) + '" r="5" fill="' + BLUE + '" opacity="' + f(1 - kk) + '"/>'; }
  return s;
});
// 9 الرحلة رايح جاي في أقل من تلات ثواني
shot(9, camPush(320, 640, 1, 1.05), function (u, d, t) {
  var s = paper();
  s += '<g transform="translate(130 900) scale(.36) translate(-320 -700)">' + atmFront(320, 290, t) + '</g>' + bank(520, 920, 0.7, "#d9c9a0", "بنكك", false, t);
  s += '<path d="M190 760 Q330 600 470 760" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 8"/>' + '<path d="M470 800 Q330 960 190 800" fill="none" stroke="' + OLIVE + '" stroke-width="3" stroke-dasharray="8 8"/>';
  var ph = (u * 0.9) % 1, go = ph < 0.5, a = go ? ph * 2 : (ph - 0.5) * 2, x = go ? lerp(190, 470, a) : lerp(470, 190, a), y = go ? 760 - Math.sin(a * 3.14) * 120 : 800 + Math.sin(a * 3.14) * 120;
  s += circle(x, y, 14, go ? ORANGE : OLIVE, false, 2);
  var sec = Math.min(2.9, u * 0.9);
  s += clockDial(320, 430, 100, t, sec / 3) + numBox(sec.toFixed(1) + " ث", 320, 590, 1, 30);
  s += numBox("< 3 ثواني", 320, 1060, (u - 3) / 0.4, 30);
  return s;
});
// 10 أول ما الموافقة توصل، بيبدأ الشغل الميكانيكي (3D الماكينة من جوه)
shot(10, function (u, d) { return [320, 660, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(320, 960, 1.2, 0.55 + 0.2 * Math.sin(t * 0.35), 0.35);
  var s = paper() + shell3(-170, 0, -130, 340, 560, 260, BODY);
  s += box3(-150, 0, -110, 300, 230, 200, "#5d6064", { hatch: true });        // الخزنة تحت
  s += box3(-140, 330, -110, 150, 90, 140, "#8a8474");                        // قارئ الكارت
  s += box3(20, 300, -110, 130, 160, 60, "#4a4f55");                          // كمبيوتر الماكينة
  var g1 = P3(-40, 270, 0), g2 = P3(40, 270, 0), on = ease((u - 0.4) / 0.6);
  s += gearS(g1[0], g1[1], 44, t * on, 2.4, ORANGE) + gearS(g2[0] + 62, g2[1] - 8, 30, t * on, -3.4, OLIVE, 8);
  s += box3(-170, 560, -130, 340, 30, 260, BLUE, { top: shade(BLUE, 0.2) });   // السقف
  s += '<g transform="translate(320 330) scale(' + f(pop(u / 0.4)) + ')">' + circle(0, 0, 54, BONE, false, 3) + tick(0, 2, 1.2) + '</g>';
  var sp = P3(150, 120, 90);
  s += label(sp[0], sp[1], 560, 1060, "الخزنة", OLIVE, ease((u - 1.2) / 0.6), LBL);
  return s;
});
// 11 تحت الشاشة خزنة حديد تقيلة، جواها كاسيتات (3D)
shot(11, function () { return [320, 640, 1]; }, function (u, d, t) {
  view3(330, 900, 1.25, 0.5 + 0.12 * Math.sin(t * 0.4), 0.42);
  var s = paper();
  s += box3(-150, 400, -120, 300, 140, 60, "#4a4f55") + '<g>' + poly3([[-120, 420, -59], [120, 420, -59], [120, 520, -59], [-120, 520, -59]], "#2e4a5e", 1.5) + '</g>';   // الشاشة فوق
  s += shell3(-160, 0, -130, 320, 380, 260, "#6d7075");
  for (var i = 0; i < 4; i++) { var y = 20 + i * 88, slide = i === 1 ? 18 * Math.sin(t * 2) : 0; s += box3(-130, y, -110 + slide, 260, 72, 210, STEEL, { top: "#b7b9b5" }) + box3(-40, y + 26, 100 + slide, 80, 18, 8, "#3d3a36"); }
  s += box3(-160, 380, -130, 320, 24, 260, "#55585c") + box3(-160, -20, -130, 320, 20, 260, "#55585c");
  var ang = lerp(0, 1.9, ease(u / 1.2)), hx = 160, hz = 130, W = 320, dx = -Math.cos(ang) * W, dz = Math.sin(ang) * W;
  s += poly3([[hx, -20, hz], [hx + dx, -20, hz + dz], [hx + dx, 404, hz + dz], [hx, 404, hz]], "#7b7e82", 2.2) + poly3([[hx, -20, hz], [hx + dx, -20, hz + dz], [hx + dx, 404, hz + dz], [hx, 404, hz]], "url(#hatch)", 0);
  var wc = P3(hx + dx * 0.75, 190, hz + dz * 0.75); s += circle(wc[0], wc[1], 26, "#c9c3b3", false, 2.4) + '<path d="M' + f(wc[0] - 20) + ' ' + f(wc[1]) + ' H' + f(wc[0] + 20) + '" stroke="' + INK + '" stroke-width="4" transform="rotate(' + f(t * 40) + ' ' + f(wc[0]) + ' ' + f(wc[1]) + ')"/>';
  var sp = P3(-160, 300, 130), cp = P3(130, 140, 100);
  s += label(sp[0], sp[1], 80, 1060, "خزنة حديد", OLIVE, ease((u - 0.6) / 0.6), LBL) + label(cp[0], cp[1], 560, 330, "كاسيتات", ORANGE, ease((u - 2.4) / 0.6), LBL);
  return s;
});
// 12 كل كاسيت فيه فئة واحدة، وممكن يشيل حوالي ألفين ورقة (3D)
shot(12, function () { return [320, 640, 1]; }, function (u, d, t) {
  view3(320, 800, 1.5, 0.6 + 0.15 * Math.sin(t * 0.45), 0.6);
  var out = lerp(-120, 40, ease(u / 1)), s = paper();
  s += box3(-140, -10, -200, 280, 10, 420, "#a8a294");
  s += shell3(-110, 0, out - 110, 220, 120, 200, STEEL);
  var n = Math.min(14, Math.floor(u * 6) + 4);
  for (var i = 0; i < n; i++) s += note3(-96, 6 + i * 6, out - 100, 192, 180, i % 2 ? CASH : shade(CASH, -0.08));
  var top = P3(-40, 8 + n * 6, out - 10); s += T("200", top[0], top[1] + 10, 34, INK, 900);
  s += box3(-110, 0, out + 90, 220, 120, 10, shade(STEEL, -0.05)) + box3(-30, 40, out + 100, 60, 18, 8, "#3d3a36");
  var cp = P3(110, 100, out); s += label(cp[0], cp[1], 560, 380, "فئة واحدة", OLIVE, ease((u - 0.9) / 0.6), LBL);
  var cnt = Math.min(2000, Math.round(ease((u - 1.6) / 1.6) * 2000));
  s += numBox("≈ " + cnt + " ورقة", 320, 1050, (u - 1.6) / 0.4, 32);
  return s;
});
// 13 الماكينة بتحسب أنهي فئات تطلّعها بأقل عدد ورق
shot(13, camPush(320, 640, 1, 1.05), function (u, d, t) {
  var s = paper() + R(150, 290, 340, 90, INK, 2, 12) + T("المبلغ: 1700 ج", 320, 350, 36, BONE, 900);
  var den = ["200", "100", "50", "20"], cnt = [8, 1, 0, 0];
  den.forEach(function (dn, i) {
    var x = 110 + i * 140, y = 520, act = cnt[i] > 0;
    s += '<g opacity="' + (act || u < 1 ? 1 : 0.4) + '">' + cassetteFlat(x, y, dn, 1, t) + '</g>';
    var kk = ease((u - 0.8 - i * 0.3) / 0.5); if (kk > 0) s += T("× " + cnt[i], x, 620, 30, act ? ORANGE : GREY, 900);
  });
  var made = Math.floor(clamp((u - 1.6) / 2) * 9);
  for (var j = 0; j < made; j++) { var dn2 = j < 8 ? "200" : "100", kb = ease((u - 1.6 - j * 0.22) / 0.4); s += bill(lerp(j < 8 ? 110 : 250, 320, kb), lerp(560, 860 - j * 10, kb), 170, 78, Math.sin(j) * 6 + Math.sin(t * 3 + j) * 2, dn2, j < 8 ? CASH : "#c7b07a"); }
  s += numBox("9 ورقات بس", 320, 1060, (u - 3.6) / 0.4, 30);
  return s;
});
// 14 عجلات من الكاوتش بتسحب الورق واحدة واحدة على سير (3D من جوه الماكينة: كاسيت، عجلة سحب فوق الرزمة، سير لحد فتحة الفلوس)
shot(14, function (u, d) { return [320, 650, lerp(1, 1.06, u / d)]; }, function (u, d, t) {
  view3(320, 700, 1.6, 0.4 + 0.08 * Math.sin(t * 0.4), 0.6);
  var s = paper() + shell3(-170, -10, -235, 340, 250, 480, BODY);
  var it = [];
  // الكاسيت ورزمة الفلوس جواه
  it.push({ d: -300, s: shell3(-110, 0, -200, 220, 90, 190, STEEL) });
  var stack = ""; for (var i = 0; i < 12; i++) stack += note3(-90, 6 + i * 5.5, -190, 180, 160, i % 2 ? CASH : shade(CASH, -0.08));
  it.push({ d: -290, s: stack });
  it.push({ d: -100, s: box3(-110, 0, -12, 220, 90, 8, shade(STEEL, -0.05)) + box3(-110, 0, -200, 8, 90, 190, STEEL) });
  // عجلة السحب الكاوتش فوق الرزمة
  it.push({ d: -60, s: cyl3(-95, 95, 92, -70, 4, STEEL, 0) + cyl3(-70, -36, 92, -70, 22, "#3d3a36", -t * 7) + cyl3(36, 70, 92, -70, 22, "#3d3a36", -t * 7) + box3(-104, 84, -76, 16, 30, 12, "#6d7075") + box3(88, 84, -76, 16, 30, 12, "#6d7075") });
  // السير لحد فتحة الفلوس
  it.push({ d: -40, s: box3(-90, 100, -20, 180, 8, 220, "#5d5a52", { top: "#6f6b62" }) });
  for (var k = 0; k < 7; k++) { var zz = -20 + ((k * 32 + t * 90) % 220); it.push({ d: -39, s: poly3([[-90, 108.5, zz], [90, 108.5, zz], [90, 108.5, zz + 3], [-90, 108.5, zz + 3]], INK, 0, ' opacity=".35"') }); }
  // الورق ماشي واحدة واحدة
  for (var n = 0; n < 3; n++) {
    var p = (t * 0.45 + n / 3) % 1, zN, yN;
    if (p < 0.35) { var q = ease(p / 0.35); zN = lerp(-190, -40, q); yN = lerp(72, 110, q); } else { zN = lerp(-40, 200, (p - 0.35) / 0.65); yN = 110; }
    if (zN < 190) it.push({ d: depth3(0, 0, zN + 60) + 0.5, s: note3(-75, yN, zN, 150, 70) });
  }
  // عجلات الكاوتش على السير (فوق وتحت)
  [40, 140].forEach(function (rz) { it.push({ d: depth3(0, 0, rz) + 3, s: cyl3(-95, 95, 130, rz, 3, STEEL, 0) + cyl3(-66, -40, 130, rz, 14, "#3d3a36", -t * 7) + cyl3(40, 66, 130, rz, 14, "#3d3a36", -t * 7) }); it.push({ d: -38, s: cyl3(-95, 95, 88, rz, 10, "#3d3a36", t * 7) }); });
  // فتحة الفلوس في الوش
  it.push({ d: 9999, s: box3(-110, 96, 220, 220, 8, 12, "#8a8f94") + box3(-110, 124, 220, 220, 8, 12, "#8a8f94") });
  s += sortDraw(it);
  var rp = P3(70, 104, -70), bp = P3(-90, 104, 100), op = P3(0, 116, 226);
  s += label(rp[0], rp[1], 560, 330, "عجلات كاوتش", ORANGE, ease((u - 0.2) / 0.6), LBL) + label(bp[0], bp[1], 170, 1010, "سير", OLIVE, ease((u - 1.6) / 0.6), LBL) + label(op[0], op[1], 520, 1070, "لفتحة الفلوس", BLUE, ease((u - 2.2) / 0.6), 28);
  return s;
});
// الماكينة من جوه (نفس منظر مشهد 14): كاسيت + عجلات سحب + سير لحد فتحة الفلوس. o.notes = ورق إضافي، o.flow = الورق العادي ماشي، o.extra = حاجات تانية، o.wide = مساحة لدرج الرفض
function noteFlow(p) { if (p < 0.35) { var q = ease(p / 0.35); return { z: lerp(-190, -40, q), y: lerp(72, 110, q) }; } return { z: lerp(-40, 200, (p - 0.35) / 0.65), y: 110 }; }
function mech(t, o) {
  o = o || {}; var it = [], s = shell3(-170, -10, -235, o.wide ? 440 : 340, 250, 480, BODY);
  it.push({ d: -300, s: shell3(-110, 0, -200, 220, 90, 190, STEEL) });
  var stack = ""; for (var i = 0; i < 12; i++) stack += note3(-90, 6 + i * 5.5, -190, 180, 160, i % 2 ? CASH : shade(CASH, -0.08));
  it.push({ d: -290, s: stack });
  it.push({ d: -100, s: box3(-110, 0, -12, 220, 90, 8, shade(STEEL, -0.05)) + box3(-110, 0, -200, 8, 90, 190, STEEL) });
  it.push({ d: -60, s: cyl3(-95, 95, 92, -70, 4, STEEL, 0) + cyl3(-70, -36, 92, -70, 22, "#3d3a36", -t * 7) + cyl3(36, 70, 92, -70, 22, "#3d3a36", -t * 7) + box3(-104, 84, -76, 16, 30, 12, "#6d7075") + box3(88, 84, -76, 16, 30, 12, "#6d7075") });
  it.push({ d: -40, s: box3(-90, 100, -20, 180, 8, 220, "#5d5a52", { top: "#6f6b62" }) });
  for (var k = 0; k < 7; k++) { var zz = -20 + ((k * 32 + t * 90) % 220); it.push({ d: -39, s: poly3([[-90, 108.5, zz], [90, 108.5, zz], [90, 108.5, zz + 3], [-90, 108.5, zz + 3]], INK, 0, ' opacity=".35"') }); }
  if (o.flow !== false) for (var n = 0; n < 3; n++) { var q2 = noteFlow((t * 0.45 + n / 3) % 1); if (q2.z < 190) it.push({ d: depth3(0, 0, q2.z + 60) + 0.5, s: note3(-75, q2.y, q2.z, 150, 70) }); }
  (o.notes || []).forEach(function (nt) { it.push({ d: depth3(nt.x || 0, 0, nt.z + 60) + 0.6, s: note3((nt.x || 0) - 75, nt.y, nt.z, 150, 70, nt.col) + (nt.col2 ? note3((nt.x || 0) - 75, nt.y + 3, nt.z + 4, 150, 70, nt.col2) : "") }); });
  (o.rollers || [0, 170]).forEach(function (rz) { it.push({ d: depth3(0, 0, rz) + 3, s: cyl3(-95, 95, 130, rz, 3, STEEL, 0) + cyl3(-66, -40, 130, rz, 14, "#3d3a36", -t * 7) + cyl3(40, 66, 130, rz, 14, "#3d3a36", -t * 7) }); it.push({ d: -38, s: cyl3(-95, 95, 88, rz, 10, "#3d3a36", t * 7) }); });
  it.push({ d: 9999, s: box3(-110, 96, 220, 220, 8, 12, "#8a8f94") + box3(-110, 124, 220, 220, 8, 12, "#8a8f94") });
  (o.extra || []).forEach(function (e) { it.push(e); });
  return s + sortDraw(it);
}
// 15 حساس بيقيس سُمك كل ورقة، ولو ورقتين لزقوا بيحس بيهم (3D من جوه الماكينة)
shot(15, function (u, d) { return [320, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(320, 700, 1.6, 0.4 + 0.08 * Math.sin(t * 0.4), 0.6);
  var dbl = u > 2.2, k = ease((u - 2.2) / 1.6), zD = lerp(-190, 40, k), yD = zD < -40 ? lerp(72, 110, clamp((zD + 190) / 150)) : 110;
  var alarm = dbl && zD > 20;
  var sensor = { d: depth3(0, 0, 85) + 4, s: box3(-100, 150, 70, 200, 34, 30, alarm ? ORANGE : "#4a4f55", { top: alarm ? shade(ORANGE, 0.25) : "#6d7075" }) + box3(-100, 112, 70, 12, 38, 30, "#4a4f55") + box3(88, 112, 70, 12, 38, 30, "#4a4f55") };
  var beam = ""; for (var b2 = -1; b2 <= 1; b2++) { var p1 = P3(b2 * 40, 150, 85), p2 = P3(b2 * 40, 112, 85); beam += '<path d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + '" stroke="' + (alarm ? "#ff5a2a" : ORANGE) + '" stroke-width="' + f(3 + 1.5 * Math.sin(t * 20 + b2)) + '" opacity=".9"/>'; }
  var s = paper() + mech(t, { flow: !dbl, rollers: [0, 170], notes: dbl ? [{ z: zD, y: yD, col: "#d8a06a", col2: ORANGE }] : [], extra: [sensor, { d: depth3(0, 0, 85) + 4.1, s: beam }] });
  var sp = P3(100, 167, 85);
  s += label(sp[0], sp[1], 170, 330, "حساس", BLUE, ease((u - 0.3) / 0.6), LBL);
  s += numBox(alarm ? "السُمك: 0.2 مم ✗" : "السُمك: 0.1 مم ✓", 320, 1040, 1, 30);
  if (alarm) s += numBox("ورقتين!", 470, 930, (u - 3.4) / 0.4, 30);
  return s;
});
// 16 الورقة المشكوك فيها بتروح على درج الرفض (3D من جوه الماكينة)
shot(16, function (u, d) { return [340, 650, lerp(1, 1.05, u / d)]; }, function (u, d, t) {
  view3(300, 700, 1.4, 0.4 + 0.08 * Math.sin(t * 0.4), 0.6);
  var k = clamp((u - 0.3) / 3.4), zR, yR, xR;
  if (k < 0.7) { var q = noteFlow(k / 0.7 * 0.7); zR = q.z; yR = q.y; xR = 0; } else { var a = (k - 0.7) / 0.3; zR = lerp(80, 110, a); a = ease(a); xR = lerp(0, 175, a); yR = lerp(110, 30, a * a); }
  var gateOpen = k > 0.6 ? ease((k - 0.6) / 0.1) : 0;
  var bin = { d: depth3(175, 0, 40), s: shell3(110, 0, 40, 150, 70, 150, "#7a7466") + note3(125, 4, 70, 120, 60, "#d8a06a") + note3(130, 8, 95, 120, 60, "#cfa77a") + (k >= 0.99 ? note3(110, 14, 80, 150, 70, "#e07a4a") : "") };
  var binF = { d: depth3(175, 0, 200) + 1, s: box3(110, 0, 190, 150, 50, 8, "#8a8474", { alpha: 0.9 }) + box3(250, 0, 40, 8, 50, 150, "#8a8474") };
  var gate = { d: depth3(90, 0, 100) + 2, s: poly3([[92, 104, 70], [92 + 40 * gateOpen, 104 + 10, 70 + 30 * gateOpen], [92 + 40 * gateOpen, 104 + 10, 140], [92, 104, 140]], ORANGE, 1.6) };
  var notes = k > 0.02 && k < 0.99 ? [{ z: zR, y: yR, x: xR, col: "#e07a4a" }] : [];
  var s = paper() + mech(t, { wide: true, rollers: [0, 170], notes: notes, extra: [bin, binF, gate] });
  var bp = P3(185, 50, 200);
  s += label(bp[0], bp[1], 520, 1050, "درج الرفض", ORANGE, ease((u - 1.8) / 0.6), LBL);
  if (k > 0.05 && k < 0.98) { var np = P3(xR, yR + 30, zR + 35); s += '<g transform="translate(' + f(np[0]) + ' ' + f(np[1] - 30) + ') scale(' + f(0.9 + 0.1 * Math.sin(t * 8)) + ')">' + circle(0, 0, 22, ORANGE, false, 2) + T("!", 0, 10, 30, BONE, 900) + '</g>'; }
  return s;
});
// راجل واقف بالجنب (بروفايل)، وشه ناحية الشمال، ماسك موبايل. look: 0 باصص في الموبايل، 1 رافع راسه
function manSide(x, y, t, look, press) {
  var br = Math.sin(t * 1.8) * 1.5, SH = "#4f7aa0", TR = "#3d4a5c", s = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">';
  s += '<ellipse cx="0" cy="4" rx="70" ry="9" fill="' + INK + '" opacity=".15"/>';
  // الرجل اللي ورا + الدراع اللي ورا
  s += shape("M-2 -290 L30 -290 L28 -22 L4 -22 Z", shade(TR, -0.25)) + shape("M-6 -24 Q-14 -6 -26 -2 L24 -2 L26 -24 Z", "#2b2b2b");
  s += '<path d="M14 ' + f(-500 + br) + ' Q34 -420 22 -340" fill="none" stroke="' + shade(SH, -0.3) + '" stroke-width="26" stroke-linecap="round"/>' + circle(22, -332, 12, shade(SKIN, -0.15), false, 1.6);
  // الرجل اللي قدام
  s += shape("M-26 -290 L6 -290 L2 -22 L-24 -22 Z", TR, true) + shape("M-30 -24 Q-44 -6 -58 -2 L6 -2 L4 -24 Z", INK);
  // الجسم (قميص)
  s += shape("M-34 " + f(-512 + br) + " Q4 " + f(-530 + br) + " 36 " + f(-506 + br) + " Q48 -420 32 -282 L-30 -282 Q-44 -400 -34 " + f(-512 + br) + " Z", SH, true);
  s += R(-36, -296, 70, 16, "#2b2b2b", 1.6, 3);   // حزام
  // الرقبة والراس
  var tilt = lerp(22, 2, look);
  s += R(-10, -548 + br, 22, 40, SKIN, 1.8, 4);
  s += '<g transform="translate(0 ' + f(-552 + br) + ') rotate(' + f(-tilt) + ')">';
  s += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);   // وش بروفايل بمناخير
  s += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);   // شعر
  s += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/>' + '<path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
  s += '</g>';
  // الدراع اللي قدام: يا إما ماسك الموبايل قدام وشه، يا إما بيدوس على لوحة الأرقام (press)
  if (press) {
    var px = -150, py = -455 + Math.max(0, Math.sin(t * 7)) * 6, path = 'M-6 ' + f(-500 + br) + ' Q-40 -430 -90 -440 Q' + f(px + 30) + ' ' + f(py - 6) + ' ' + f(px + 12) + ' ' + f(py);
    s += '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + SH + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>';
    s += circle(px + 4, py, 12, SKIN, false, 1.6) + '<path d="M' + f(px - 6) + ' ' + f(py + 2) + ' l-12 8" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(px - 6) + ' ' + f(py + 2) + ' l-12 8" stroke="' + SKIN + '" stroke-width="4.5" stroke-linecap="round"/>';
  } else {
  var hy = lerp(-560, -470, look);
  s += '<path d="M-6 ' + f(-500 + br) + ' Q-20 -420 -10 -400 Q-30 ' + f(hy + 60) + ' -56 ' + f(hy + 10) + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<path d="M-6 ' + f(-500 + br) + ' Q-20 -420 -10 -400 Q-30 ' + f(hy + 60) + ' -56 ' + f(hy + 10) + '" fill="none" stroke="' + SH + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<g transform="translate(-62 ' + f(hy) + ') rotate(-18)">' + R(-9, -26, 18, 46, INK, 1.4, 4) + '<rect x="-6" y="-22" width="12" height="36" rx="2" fill="#9fc7e0" opacity="' + f(0.7 + 0.3 * Math.sin(t * 6)) + '"/></g>' + circle(-58, hy + 14, 12, SKIN, false, 1.6);
  }
  return s + '</g>';
}
// ماكينة ATM من الجنب (متركبة في الحيطة على الشمال)
function atmSide(t, cashL, shut) {
  var MET = "#c3c8cc", s = "";
  s += R(-200, 1070, 1040, 200, "#d6ccb4", 2, 0) + '<path d="M-200 1070 H840" stroke="' + INK + '" stroke-width="2.4"/>';
  s += R(-200, 200, 290, 870, "#d9cdb2", 2, 0);
  for (var r = 0; r < 22; r++) for (var c = 0; c < 4; c++) { var bx = -200 + c * 80 + (r % 2 ? 40 : 0); s += '<rect x="' + f(Math.max(-200, bx)) + '" y="' + f(200 + r * 40) + '" width="' + f(Math.min(80, 90 - Math.max(-200, bx))) + '" height="40" fill="none" stroke="#b8ab8e" stroke-width="1.2"/>'; }
  s += shape("M90 300 L330 334 L330 352 L90 350 Z", BLUE, false, 2.2);   // المظلة
  s += shape("M90 352 H272 L272 600 L332 642 L332 682 L286 690 L286 1040 L90 1040 Z", MET, false, 2.4);
  s += '<path d="M120 360 V1030" stroke="#9aa1a7" stroke-width="10" opacity=".5"/>' + shape("M90 352 H272 L272 600 L332 642 L332 682 L286 690 L286 1040 L90 1040 Z", "url(#hatch)", false, 0);
  for (var v = 0; v < 6; v++) s += R(150, 880 + v * 16, 90, 6, "#9aa1a7", 1, 3);
  s += '<path d="M90 580 H272 M90 720 H286" stroke="' + INK + '" stroke-width="1.4"/>' + R(110, 400, 120, 60, "#d7dbde", 1.4, 4) + T("ATM", 170, 440, 26, BLUE, 900);
  s += R(318, 318, 14, 36, "#fff6d8", 1.6, 2);
  s += shape("M266 384 L292 390 L284 562 L266 560 Z", "#4a4f55", false, 1.8);   // الشاشة من الجنب
  for (var k = 0; k < 4; k++) s += R(272 + k * 13, 598 + k * 9, 11, 7, "#e9e6dc", 1, 2);   // زراير على الرف
  s += R(318, 612, 20, 24, "#3d3a36", 1.6, 3) + '<circle cx="340" cy="624" r="4" fill="' + (Math.sin(t * 6) > 0 ? "#8fbf5a" : "#4d6b30") + '"/>';   // قارئ الكارت
  s += R(278, 748, 12, 54, INK, 1.4, 2);   // فتحة الفلوس
  if (cashL > 1) {
    s += R(286, 752, cashL, 46, CASH, 2, 2);
    for (var i = 1; i < 9; i++) s += '<path d="M286 ' + f(752 + i * 5) + ' H' + f(286 + cashL) + '" stroke="' + INK + '" stroke-width=".8" opacity=".55"/>';
    if (cashL > 50) s += T("200", 286 + cashL / 2, 782, 20, INK, 900);
  }
  if (shut > 0) s += R(283, 750, 8, 50 * shut, "#9aa1a7", 1.2, 2);
  return s;
}
// 17 لو نسيت الفلوس 30 ثانية، الماكينة بتسحبها جوه تاني (تصوير من الجنب، والراجل واقف قدام الماكينة مشغول بالموبايل)
shot(17, camMove([330, 690, 1.0], [330, 700, 1.06]), function (u, d, t) {
  var back = ease((u - 3.3) / 1.0), shut = ease((u - 4.2) / 0.5), sec = Math.max(0, 30 - Math.floor(clamp(u / 3.3) * 30));
  var s = paper() + atmSide(t, 120 * (1 - back), shut) + manSide(490, 1070, t, ease((u - 4.3) / 0.5));
  var scr = R(-62, -46, 124, 92, "#2e4a5e", 2, 4) + (back < 0.05
    ? T("خد فلوسك", 0, -14, 17, BONE, 800) + T(String(sec), 0, 32, 40, sec <= 5 ? ORANGE : BONE, 900)
    : T("الفلوس", 0, -6, 18, BONE, 800) + T("اتسحبت", 0, 22, 18, BONE, 800));
  s += '<path d="M238 450 L272 470" stroke="' + INK + '" stroke-width="1.6"/>' + inset(160, 440, 78, '<rect x="-90" y="-90" width="180" height="180" fill="#4a4f55"/>' + scr, u / 0.4);
  if (back > 0.05 && back < 1) s += arrow(420, 728, 310, 728, ORANGE, 6, 1);
  return s;
});
// 18 كاميرا صغيرة فوق الشاشة بتصوّر كل عملية (تصوير من الجنب: الراجل واقف قدام الماكينة بيدوس الرقم السري، والكاميرا فوق الشاشة بتصوّره)
shot(18, camMove([330, 690, 1.0], [330, 680, 1.05]), function (u, d, t) {
  var s = paper() + atmSide(t, 0, 0);
  // الكاميرا فوق الشاشة + لمبة التسجيل
  s += '<path d="M268 372 L296 366 L300 384 L270 386 Z" fill="' + INK + '"/>' + '<path d="M296 368 A12 12 0 0 1 300 386" fill="#2e4a5e" stroke="' + INK + '" stroke-width="1.5"/>' + '<circle cx="282" cy="364" r="4" fill="' + (Math.sin(t * 6) > 0 ? ORANGE : "#6a3a2a") + '"/>';
  // مجال رؤية الكاميرا ناحية الراجل
  var kc = ease(u / 0.6);
  s += '<path d="M300 378 L' + f(lerp(300, 640, kc)) + ' ' + f(lerp(378, 300, kc)) + ' L' + f(lerp(300, 640, kc)) + ' ' + f(lerp(378, 800, kc)) + ' Z" fill="url(#cone)" opacity="' + f(0.55 + 0.15 * Math.sin(t * 3)) + '"/>';
  s += manSide(450, 1070, t, 0.55, true);
  // إطار الكاميرا حوالين وش الراجل
  var fk = ease((u - 0.7) / 0.4);
  if (fk > 0) s += '<g opacity="' + f(fk) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"><path d="M390 450 v-22 h22 M488 428 h22 v22 M510 556 v22 h-22 M412 578 h-22 v-22"/></g>';
  // شاشة التسجيل: اللي الكاميرا شايفاه
  var mon = '<rect x="-90" y="-90" width="180" height="180" fill="#1d2a33"/>' + '<g transform="translate(0 70) scale(.55)">' + figure(0, 0, 1, t, "#4f7aa0") + '</g>' + '<path d="M-40 -46 v-12 h12 M28 -58 h12 v12 M40 30 v12 h-12 M-28 42 h-12 v-12" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'
    + '<circle cx="-46" cy="-66" r="6" fill="' + (Math.sin(t * 5) > 0 ? ORANGE : "#6a3a2a") + '"/>' + T("REC", -14, -60, 16, ORANGE, 900);
  s += '<path d="M238 410 L272 380" stroke="' + INK + '" stroke-width="1.6"/>' + inset(160, 440, 82, mon, (u - 0.3) / 0.4);
  s += label(300, 372, 520, 300, "كاميرا", OLIVE, ease((u - 0.2) / 0.6), LBL);
  return s;
});
