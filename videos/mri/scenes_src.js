
// ══════════════════════════════════════════════════════════════════
// جهاز الرنين المغناطيسي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: قطاع جانبي للجهاز وزيزو نايم جواه mriSec() للسطور 0، 2–5، 10، 13، 16–21،
// وشبكة البروتونات protons() للسطور 8–9 و11–12 و14.
// ══════════════════════════════════════════════════════════════════
var HOUS = "#ece6d8", HOUSL = "#f6f1e6", HE = "#cfe6f2", COIL = "#d08a4a", GRADC = "#c5cc8f", RFC = "#9fc3e4", BOREC = "#f7f1e3",
    PROT = "#f0b49a", GREEN = "#4f8a5a", GOWN = "#8fb3c9", SEPIA = "#efe2c4";
var SX0 = 60, SX1 = 380, CY = 555, BH = 55, YT = 330, YB = 780, TABLE = 588;
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
function jit(t, a, s) { return Math.sin(t * 61 + (s || 0)) * a; }

// ══ زيزو نايم على ضهره (راسه شمال ورجليه يمين) ══
// x = مكان الراس، y = سطح السرير. o: {phones (سماعات)، smile}
function patient(x, y, t, o) {
  o = o || {}; var b = Math.sin(t * 1.8) * 2, g = "", hx = x, hy = y - 27;
  // رجلين
  g += R(x + 196, y - 38, 196, 34, PANTS, 2.4, 14) + line(x + 210, y - 22, x + 380, y - 22, INK, 1.2, ' opacity=".35"');
  g += shape("M" + f(x + 384) + " " + f(y - 6) + " C" + f(x + 382) + " " + f(y - 40) + " " + f(x + 392) + " " + f(y - 62) + " " + f(x + 404) + " " + f(y - 60) + " C" + f(x + 414) + " " + f(y - 58) + " " + f(x + 412) + " " + f(y - 30) + " " + f(x + 408) + " " + f(y - 6) + " Z", "#1e1e22", false, 2);
  // جسم (بيتنفس)
  g += shape("M" + f(x + 22) + " " + f(y - 6) + " L" + f(x + 22) + " " + f(y - 40 - b) + " C" + f(x + 60) + " " + f(y - 52 - b) + " " + f(x + 150) + " " + f(y - 52 - b) + " " + f(x + 204) + " " + f(y - 42) + " L" + f(x + 204) + " " + f(y - 6) + " Z", SHIRT, true, 2.4);
  // دراع على جنبه
  g += R(x + 44, y - 30, 130, 16, SHIRT, 2, 8) + E(x + 182, y - 22, 12, 9, SKINB, 1.8);
  // رقبة وراس
  g += R(x + 10, y - 34, 20, 22, SKINB, 2, 6) + circle(hx, hy, 25, SKINB, false, 2.4);
  g += '<path d="M' + f(hx - 25) + ' ' + f(hy + 2) + ' A25 25 0 0 0 ' + f(hx + 10) + ' ' + f(hy + 23) + ' L' + f(hx + 4) + ' ' + f(hy + 6) + ' C' + f(hx - 8) + ' ' + f(hy - 4) + ' ' + f(hx - 14) + ' ' + f(hy - 16) + ' ' + f(hx - 16) + ' ' + f(hy - 18) + ' Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M' + f(hx + 6) + ' ' + f(hy - 24) + ' q8 -8 6 2" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(hx + 12, hy - 12, 2.6, INK, false, 0);
  g += o.smile ? '<path d="M' + f(hx + 18) + ' ' + f(hy - 4) + ' q6 4 4 10" stroke="' + INK + '" stroke-width="2" fill="none"/>' : line(hx + 21, hy - 2, hx + 22, hy + 6, INK, 2);
  g += E(hx + 2, hy + 4, 5, 7, SKINB, 1.6);
  if (o.phones) { var k = pop(o.phones); if (k > 0) g += G(hx + 2, hy + 4, k, '<path d="M-28 6 A30 30 0 0 1 4 -30" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-28 6 A30 30 0 0 1 4 -30" stroke="#5a6a80" stroke-width="5" fill="none" stroke-linecap="round"/>' + E(0, 0, 13, 16, "#3a4458", 2.2) + E(0, 0, 6, 9, "#5a6a80", 1.2)); }
  return g;
}

// ══ قطاع الجهاز (رسمة واحدة) ══
// o: {solid (0..1 الغطا من بره)، field (خطوط المجال)، hi ('coil'|'he'|'grad'|'rf'|'gradT'|'gradB')، frost، on (لمبة)، shake،
//     rf (موجة راديو داخلة)، recv (ملف الراس)، sig (إشارة في السلك)، slice، noise، phones، px (زيزو داخل)، smile}
function layer(top, d0, d1, fill, hatched, ex) { var y0 = top ? CY - BH - d1 : CY + BH + d0, h = d1 - d0; return R(SX0, y0, SX1 - SX0, h, fill, 1.8, 6, ex); }
function halfSec(top, t, o) {
  var s = "", hi = o.hi || "", pul = 0.55 + 0.45 * Math.sin(t * 6);
  var y0 = top ? YT : CY + BH, h = YB - CY - BH;
  s += R(SX0, y0, SX1 - SX0, h, HOUS, 2.6, 26) + R(SX0, y0, SX1 - SX0, h, "url(#hatch)", 0, 26);
  // خزان الهيليوم والملفات النحاس جواه
  s += layer(top, 44, 140, HE, false);
  if (hi === "he" || o.frost) s += op(o.frost || pul, '<rect x="' + (SX0 + 4) + '" y="' + f(top ? CY - BH - 136 : CY + BH + 48) + '" width="' + (SX1 - SX0 - 8) + '" height="88" fill="url(#glowW)"/>');
  for (var i = 0; i < 5; i++) {
    var cx = SX0 + 30 + i * 58, cy0 = top ? CY - BH - 124 : CY + BH + 62, g = R(cx, cy0, 44, 62, COIL, 2, 4);
    for (var k = 1; k < 7; k++) g += line(cx + k * 6.3, cy0 + 3, cx + k * 6.3, cy0 + 59, "#8a5628", 1.2);
    s += g;
  }
  if (hi === "coil") s += op(pul, R(SX0 + 24, top ? CY - BH - 130 : CY + BH + 56, 288, 74, "none", 4, 6, ' stroke="' + ORANGE + '"'));
  // فقاعات الهيليوم
  if (o.frost) for (var j = 0; j < 10; j++) { var p = (t * 0.5 + hash(j)) % 1, bx = SX0 + 16 + hash(j + 4) * 290, by = top ? CY - BH - 50 - p * 84 : CY + BH + 136 - p * 84; s += op(o.frost * (1 - p), circle(bx, by, 3 + hash(j + 2) * 3, "#fff", false, 1)); }
  // ملفات الـgradient وملف الراديو
  var gOn = hi === "grad" || (hi === "gradT" && top) || (hi === "gradB" && !top);
  s += layer(top, 20, 44, gOn ? "#e3e89a" : GRADC, false) + (gOn ? op(pul, layer(top, 20, 44, "none", false, ' stroke="' + ORANGE + '" stroke-width="4"')) : "");
  for (var m = 0; m < 14; m++) s += line(SX0 + 12 + m * 22, top ? CY - BH - 40 : CY + BH + 24, SX0 + 22 + m * 22, top ? CY - BH - 24 : CY + BH + 40, "#7d8450", 1.4);
  s += layer(top, 6, 20, hi === "rf" ? "#bfe0ff" : RFC, false) + (hi === "rf" ? op(pul, layer(top, 6, 20, "none", false, ' stroke="' + ORANGE + '" stroke-width="4"')) : "");
  s += layer(top, 0, 6, PUTTY, false);
  return s;
}
function mriSec(t, o) {
  o = o || {}; var s = "", sh = o.shake ? o.shake : 0;
  // القاعدة والسرير
  s += R(110, YB - 6, 220, 46, GREY, 2.4, 8) + R(430, 612, 170, 196, HOUS, 2.4, 10) + R(430, 612, 170, 196, "url(#hatch)", 0, 10) + R(150, YB + 36, 460, 10, INK, 0, 4);
  // جوه الأنبوبة
  s += R(SX0, CY - BH, SX1 - SX0, BH * 2, BOREC, 0);
  // خطوط المجال جوه الأنبوبة
  var fk = o.field || 0;
  if (fk > 0) for (var r = 0; r < 4; r++) { var yy = CY - 40 + r * 26; for (var q = 0; q < 6; q++) { var xx = SX1 - ((t * 70 + q * 56 + r * 20) % 336); s += op(fk * 0.8, arrow(xx + 22, yy, xx - 10, yy, BLUE, 2.4)); } }
  if (fk > 0) { var loops = ["M60 520 C-60 430 -40 230 220 230 C480 230 500 430 380 520", "M60 590 C-60 680 -40 880 220 880 C480 880 500 680 380 590"]; loops.forEach(function (d, i) { s += op(fk * 0.7, '<path d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="2.6" stroke-dasharray="14 10" stroke-dashoffset="' + f((i ? 1 : -1) * t * 40) + '"/>'); }); }
  // زيزو على السرير
  var px = o.px || 0, pat = R(150 + px, TABLE, 480, 16, "#d8d0c0", 2.2, 6) + patient(200 + px, TABLE, t, { phones: o.phones, smile: o.smile });
  var solid = clamp(o.solid || 0);
  if (solid < 1) s += pat;
  // ملف الراس (الاستقبال)
  if (o.recv) { var rk = clamp(o.recv), gl = 0.6 + 0.4 * Math.sin(t * 7); s += op(rk, '<ellipse cx="200" cy="560" rx="46" ry="40" fill="url(#glowW)" opacity="' + f(gl) + '"/>' + '<path d="M156 586 C150 536 172 516 200 516 C228 516 250 536 244 586" fill="none" stroke="' + INK + '" stroke-width="7"/><path d="M156 586 C150 536 172 516 200 516 C228 516 250 536 244 586" fill="none" stroke="' + RFC + '" stroke-width="4"/>' + line(176, 520, 172, 586, INK, 3) + line(224, 520, 228, 586, INK, 3) + line(200, 516, 200, 530, INK, 3)); }
  // الشرايح
  if (o.slice) { var sx = 170 + (Math.floor(t * 3) % 8) * 46; s += op(o.slice, R(sx, CY - BH + 8, 14, BH * 2 - 16, ORANGE, 0, 3, ' opacity=".45"') + line(sx + 7, CY - BH + 4, sx + 7, CY + BH - 4, ORANGE, 2.4)); }
  // نصين الجهاز
  s += '<g transform="translate(' + f(sh ? jit(t, 3 * sh) : 0) + ' ' + f(sh ? jit(t, 2 * sh, 2) : 0) + ')">' + halfSec(true, t, o) + '</g>';
  s += '<g transform="translate(' + f(sh ? jit(t, 3 * sh, 5) : 0) + ' ' + f(sh ? jit(t, 2 * sh, 7) : 0) + ')">' + halfSec(false, t, o) + '</g>';
  // موجة الراديو من الملف للجسم
  if (o.rf) for (var w = 0; w < 5; w++) { var wx = 140 + w * 34; s += waveRay(wx, CY - BH - 4, wx + 12, CY - 30, t + w, ORANGE, 5, 12, o.rf, 2.6) + waveRay(wx, CY + BH + 4, wx + 12, CY + 26, t + w, ORANGE, 5, 12, o.rf, 2.6); }
  // الشكل من بره (الغطا)
  if (solid > 0) {
    var cov = R(SX0, YT, SX1 - SX0, YB - YT, HOUS, 2.8, 30) + R(SX0, YT, SX1 - SX0, YB - YT, "url(#hatch)", 0, 30) + R(SX0, CY - 16, SX1 - SX0, 30, "#7aa7d0", 1.6, 0) + T("MRI", 200, 450, 44, "#7aa7d0", 900);
    cov += E(SX1, CY, 36, 225, HOUSL, 2.8) + E(SX1, CY, 18, 58, "#4a433c", 2.4);
    s += op(solid, cov);
    if (solid >= 1) s += clipD("M" + (SX1 - 12) + " 0 H900 V1100 H" + (SX1 - 12) + " Z", pat);
  }
  // لمبة شغال
  if (o.on) { var lk = pop(o.on), bl = 0.7 + 0.3 * Math.sin(t * 5); if (lk > 0) s += G(220, YT - 34, lk, '<circle r="40" fill="url(#glowW)" opacity="' + f(bl) + '"/>' + R(-50, -22, 100, 44, INK, 0, 10) + circle(-26, 0, 11, GLOWG, false, 1.6) + T("ON", 14, 11, 28, GLOWG, 900)); }
  // الصوت العالي
  if (o.noise) for (var n = 0; n < 3; n++) { var p = (t * 1.6 + n / 3) % 1, rr = 60 + p * 200; s += op(o.noise * (1 - p), '<path d="M' + f(SX1 + 40 + rr * 0.5) + ' ' + f(CY - rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 1 ' + f(SX1 + 40 + rr * 0.5) + ' ' + f(CY - rr * 0.2) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 -170)"/>' + '<path d="M' + f(SX0 - 30 - rr * 0.4) + ' ' + f(CY - rr * 0.8) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 0 ' + f(SX0 - 30 - rr * 0.4) + ' ' + f(CY) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 -60)"/>'); }
  return s;
}

// ══ شبكة البروتونات (رسمة واحدة) ══
// o: {align (0 عشوائي → 1 طابور لفوق)، tilt (ميلان لليمين)، emit (إشارات طالعة)، rows (سرعات مختلفة لكل صف: [k0,k1,k2])، field (سهم المغناطيس)}
var PCOLS = 4, PROWS = 3;
function proton(x, y, ang, t, i, s) {
  s = s || 1; var spin = (t * 4 + i) % 6.283, ex = Math.cos(spin) * 22, g = "";
  g += circle(0, 0, 27, PROT, false, 2.4) + circle(-8, -9, 7, "#fff", false, 0) + T("+", 0, 9, 26, "#a0442a", 900);
  g += '<ellipse cx="0" cy="0" rx="34" ry="9" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>' + circle(ex, Math.sin(spin) * 9, 4, INK, false, 0);
  var ax = arrow(0, 40, 0, -54, ORANGE, 4) + T("N", 0, -60, 16, ORANGE, 900);
  return G(x, y, s, '<g transform="rotate(' + f(ang * 57.3 + 90) + ')">' + ax + g + '</g>');
}
function protons(t, o) {
  o = o || {}; var s = paper(), al = clamp(o.align || 0), tl = clamp(o.tilt || 0);
  if (o.field) s += op(o.field, arrow(70, 860, 70, 280, BLUE, 8) + T("المغناطيس", 70, 900, 26, BLUE, 900));
  for (var r = 0; r < PROWS; r++) for (var c = 0; c < PCOLS; c++) {
    var i = r * PCOLS + c, x = 190 + c * 118, y = 330 + r * 210, rnd = hash(i * 3 + 1) * 6.283 + Math.sin(t * 0.8 + i) * 0.6;
    var up = -Math.PI / 2 + Math.sin(t * 6 + i) * 0.12, a = lerp(rnd, up, al), tk = o.rows ? clamp(1 - o.rows[r]) * tl : tl;
    a = lerp(a, 0 + Math.sin(t * 6 + i) * 0.1, tk);
    s += proton(x, y, a, t, i, 0.95);
    var em = o.rows ? clamp(o.rows[r]) * (o.rows[r] < 1 ? 1 : 0.3) : (o.emit || 0);
    if (em > 0) for (var w = 0; w < 2; w++) { var p = (t * 1.4 + w / 2 + i * 0.13) % 1, rr = 34 + p * 50; s += op(em * (1 - p), '<path d="M' + f(x + rr * 0.7) + ' ' + f(y - rr * 0.7) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 1 ' + f(x + rr * 0.7) + ' ' + f(y + rr * 0.7) + '" stroke="' + OLIVE + '" stroke-width="3.4" fill="none"/>'); }
  }
  return s;
}

// شاشة كمبيوتر
function monitor(x, y, w, h, inner, s) { return G(x, y, s || 1, R(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, "#3a3a40", 2.6, 12) + clipD("M" + (-w / 2) + " " + (-h / 2) + " h" + w + " v" + h + " h" + (-w) + " Z", R(-w / 2, -h / 2, w, h, "#111") + inner) + R(-w / 2, -h / 2, w, h, "none", 1.6) + R(-14, h / 2 + 14, 28, 36, "#3a3a40", 2) + R(-60, h / 2 + 48, 120, 12, "#3a3a40", 2, 6)); }
// صورة رنين للراس من الجنب بدرجات الرمادي. p = لحد فين اتبنت (من فوق لتحت)
function brainImg(s, p) {
  var g = '<g transform="scale(' + f(s) + ')">';
  g += E(0, -10, 112, 120, "#e8e8e8", 0) + E(0, -10, 100, 108, "#222", 0) + E(4, -16, 92, 96, "#8a8a8a", 0);
  g += '<path d="M-80 -30 q20 -30 40 -6 q18 -30 40 -4 q20 -26 40 0 M-84 10 q22 -20 44 2 q20 -22 42 0 q22 -20 42 4 M-60 50 q20 -16 40 0 q20 -16 40 0" stroke="#c9c9c9" stroke-width="5" fill="none"/>';
  g += E(-10, 0, 30, 9, "#d8d8d8", 0) + E(48, 64, 34, 22, "#6f6f6f", 0) + '<path d="M40 70 q10 -10 22 0 q-8 8 -22 0" stroke="#bbb" stroke-width="3" fill="none"/>';
  g += R(4, 70, 22, 80, "#9a9a9a", 0, 8) + E(-60, 40, 20, 26, "#f4f4f4", 0);
  g += '</g>';
  var h = 290 * s * clamp(p == null ? 1 : p), y0 = -135 * s;
  return clipD("M" + f(-120 * s) + " " + f(y0) + " H" + f(120 * s) + " V" + f(y0 + h) + " H" + f(-120 * s) + " Z", g) + (p < 1 ? line(-110 * s, y0 + h, 110 * s, y0 + h, GLOWG, 3) : "");
}
// رمز الإشعاع
function radSym(x, y, s) {
  var g = circle(0, 0, 54, FIREY, false, 3);
  for (var i = 0; i < 3; i++) { var a0 = (i * 120 - 30) / 57.3, a1 = (i * 120 + 30) / 57.3; g += '<path d="M' + f(Math.cos(a0) * 12) + ' ' + f(Math.sin(a0) * 12) + ' L' + f(Math.cos(a0) * 44) + ' ' + f(Math.sin(a0) * 44) + ' A44 44 0 0 1 ' + f(Math.cos(a1) * 44) + ' ' + f(Math.sin(a1) * 44) + ' L' + f(Math.cos(a1) * 12) + ' ' + f(Math.sin(a1) * 12) + ' A12 12 0 0 0 ' + f(Math.cos(a0) * 12) + ' ' + f(Math.sin(a0) * 12) + ' Z" fill="' + INK + '"/>'; }
  return G(x, y, s || 1, g + circle(0, 0, 8, INK, false, 0));
}
// جسم إنسان من قدام بيتملى مية
var BODYD = "M-30 -255 L30 -255 L40 -240 L95 -225 C110 -220 115 -205 115 -190 L120 -60 C121 -48 104 -46 102 -58 L92 -180 L80 -180 L78 -40 L70 140 C69 152 50 152 48 140 L30 -20 L-30 -20 L-48 140 C-50 152 -69 152 -70 140 L-78 -40 L-80 -180 L-92 -180 L-102 -58 C-104 -46 -121 -48 -120 -60 L-115 -190 C-115 -205 -110 -220 -95 -225 L-40 -240 Z M-38 -295 A38 38 0 1 0 38 -295 A38 38 0 1 0 -38 -295 Z";
function bodyWater(x, y, s, lv, t) {
  var top = 152 - lv * 485, d = "M-140 " + f(top);
  for (var k = 0; k <= 14; k++) d += " L" + f(-140 + k * 20) + " " + f(top + Math.sin(t * 4 + k * 0.9) * 5);
  d += " L140 200 L-140 200 Z";
  return G(x, y, s, '<path d="' + BODYD + '" fill="' + BONE + '"/>' + clipD(BODYD, '<path d="' + d + '" fill="#7fb6e0"/><path d="' + d + '" fill="url(#hatch)" opacity=".4"/>') + '<path d="' + BODYD + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
}
// نقطة مية
function drop(x, y, s) { return G(x, y, s, shape("M0 -90 C30 -40 60 0 60 30 C60 66 32 90 0 90 C-32 90 -60 66 -60 30 C-60 0 -30 -40 0 -90 Z", "#9cc8ea", false, 3) + '<path d="M-30 30 C-30 10 -18 -6 -10 -16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'); }
// جزيء مية
function water(t) { var a = Math.sin(t * 2) * 6; return G(0, 0, 1, '<g transform="rotate(' + f(a) + ')">' + line(0, 0, -62, 46, INK, 7) + line(0, 0, 62, 46, INK, 7) + circle(0, 0, 46, "#e0695a", false, 3) + T("O", 0, 14, 38, "#fff", 900) + circle(-66, 50, 28, "#f8f8f8", false, 3) + T("H", -66, 61, 30, INK, 900) + circle(66, 50, 28, "#f8f8f8", false, 3) + T("H", 66, 61, 30, INK, 900) + '</g>'); }
// ساعة بتلف
function clock(x, y, s, t) { var a = t * 3; return G(x, y, s, circle(0, 0, 60, BONE, false, 3) + line(0, 0, Math.cos(a) * 44, Math.sin(a) * 44, ORANGE, 5) + line(0, 0, Math.cos(a / 12) * 30, Math.sin(a / 12) * 30, INK, 6) + circle(0, 0, 6, INK, false, 0)); }
// عداد الصوت
function gauge(x, y, v, s) { var a = Math.PI * (1 - clamp(v)), g = '<path d="M-90 0 A90 90 0 0 1 90 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/><path d="M30 -84 A90 90 0 0 1 90 0 L66 0 A66 66 0 0 0 22 -62 Z" fill="' + ORANGE + '" opacity=".75"/>'; g += line(0, 0, Math.cos(a) * 78, -Math.sin(a) * 78, INK, 5) + circle(0, 0, 9, INK, false, 0); return G(x, y, s || 1, g); }
function note(x, y, s, col) { return G(x, y, s, circle(0, 0, 10, col || INK, false, 0) + line(9, 0, 9, -40, col || INK, 4) + line(9, -40, 24, -32, col || INK, 4)); }
// أنبوبة أكسجين وكرسي متحرك ومفتاح ومقص
function oxy(x, y, s, rot) { return G(x, y, s, R(-30, -90, 60, 170, GREEN, 2.6, 26) + R(-30, -90, 60, 170, "url(#hatch)", 0, 26) + R(-30, -90, 60, 40, "#f4f4f4", 2, 20) + R(-10, -116, 20, 28, GREY, 2, 4) + R(-24, -124, 48, 12, GREY, 2, 4) + T("O₂", 0, 20, 28, "#fff", 900), rot); }
function wheelchair(x, y, s, rot) { var g = circle(0, 40, 62, "none", false, 5); for (var i = 0; i < 6; i++) g += line(0, 40, Math.cos(i) * 58, 40 + Math.sin(i) * 58, INK, 1.6); g += circle(0, 40, 8, INK, false, 0) + circle(80, 90, 14, "#555", false, 2) + line(-30, -20, 70, -20, INK, 7) + line(-30, -20, -40, -100, INK, 7) + line(-40, -100, -60, -100, INK, 7) + line(70, -20, 80, 76, INK, 5) + R(-34, -30, 104, 14, "#3d6ea8", 2, 4) + R(-44, -96, 16, 70, "#3d6ea8", 2, 4); return G(x, y, s, g, rot); }
function keyI(x, y, s, rot) { return G(x, y, s, circle(-30, 0, 20, "#d9b23a", false, 2.4) + circle(-30, 0, 8, PAPER, false, 2) + R(-12, -6, 60, 12, "#d9b23a", 2.2, 3) + R(36, 6, 8, 12, "#d9b23a", 2, 1) + R(22, 6, 8, 10, "#d9b23a", 2, 1), rot); }
function scissors(x, y, s, rot) { return G(x, y, s, line(-10, -8, 50, 10, GREY, 8) + line(-10, 8, 50, -10, GREY, 8) + circle(-24, -14, 13, "none", false, 5) + circle(-24, 14, 13, "none", false, 5) + circle(0, 0, 3, INK, false, 0), rot); }
// يطير ناحية الجهاز: p من 0 لـ1 (بيسرع)، وبعدين بيلزق
function fly(x0, y0, x1, y1, p) { var k = clamp(p) * clamp(p) * clamp(p); return [lerp(x0, x1, k), lerp(y0, y1, k)]; }

// 0: إزاي جهاز الرنين بيصور جوه جسمك من غير ولا شعاع أشعة؟
shot(0, camMove([330, 560, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, px: 160 * (1 - ease(u / 2.6)) });
  s += pbub(470, 250, (u - 0.6) / 0.4, monitor(0, 0, 160, 116, G(0, 4, 1, brainImg(0.38, 1))));
  s += pbub(140, 230, (u - 1.5) / 0.4, radSym(0, 0, 0.9)) + crossMark(140, 230, 1.2, (u - 2.0) / 0.4);
  return s;
});
// 1: طب إزاي مغناطيس يقدر يشوف المخ والغضاريف والأعصاب؟
shot(1, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var tile = function (i, inner, lbl, col) { var x = 140 + i * 180, k = (u - 0.3 - i * 0.6) / 0.4; return pbub(x, 470, k, R(-78, -100, 156, 200, "#111", 2.4, 8) + inner) + op(ease(k), T(lbl, x, 620, 32, col, 900)); };
  var spine = ""; for (var j = 0; j < 5; j++) spine += R(-26, -84 + j * 34, 52, 24, "#bdbdbd", 0, 6) + R(-22, -60 + j * 34, 44, 8, "#f2f2f2", 0, 4);
  var nerve = '<path d="M-60 80 C-20 40 0 -10 20 -80 M0 -10 C20 -10 40 -30 60 -40 M-14 20 C10 30 30 50 50 70" stroke="#f2d64e" stroke-width="5" fill="none"/>';
  var s = paper() + tile(0, G(0, 10, 1, brainImg(0.62, 1)), "المخ", ORANGE) + tile(1, spine + op(0.6 + 0.4 * Math.sin(t * 5), R(-22, -60 + 2 * 34, 44, 8, ORANGE, 0, 4)), "الغضاريف", BLUE) + tile(2, nerve, "الأعصاب", OLIVE);
  return s + qMark(320, 820, (u - 1.9) / 0.4, t, 1.1) + op(ease((u - 0.1) / 0.4), G(320, 250, 1, '<path d="M-60 -40 C-60 -80 60 -80 60 -40 L60 30 L30 30 L30 -30 C30 -50 -30 -50 -30 -30 L-30 30 L-60 30 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + R(-62, 30, 34, 26, BONE, 2.4) + R(28, 30, 34, 26, BONE, 2.4), Math.sin(t * 3) * 6));
});
// 2: الجهاز ده في الأصل مغناطيس عملاق على شكل أنبوبة
shot(2, camMove([300, 560, 1.25], [320, 580, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1 - ease((u - 0.3) / 0.9), hi: u > 1.4 ? "coil" : "" });
  return s + label(250, 395, 470, 260, "مغناطيس عملاق", ORANGE, ease((u - 1.4) / 0.7)) + label(120, 555, 120, 920, "أنبوبة", BLUE, ease((u - 2.2) / 0.6));
});
// 3: قوته من ١٫٥ لـ٣ تسلا، أقوى من مغناطيس الأرض بأكتر من ٣٠ ألف مرة
shot(3, camMove([320, 560, 1.05], [320, 540, 0.98]), function (u, d, t) {
  var s = paper() + mriSec(t, { field: ease(u / 0.8) });
  s += nb("١٫٥ – ٣ تسلا", 320, 170, (u - 0.4) / 0.4, 24);
  s += pbub(520, 920, (u - 2.4) / 0.4, globe(0, 0, 52, t)) + pbub(330, 930, (u - 2.8) / 0.4, T("×" + fmt(counter(u, 2.8, 4.6, 1, 30000)), 0, 0, 44, ORANGE, 900));
  return s;
});
// 4: سلك ملفوف ومتبرد بالهيليوم السائل لحد سالب ٢٦٩ درجة
shot(4, camMove([230, 460, 1.45], [220, 470, 1.7]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: u < 1.6 ? "coil" : "he", frost: ease((u - 1.4) / 0.8) });
  s += label(130, 400, 110, 240, "سلك ملفوف", ORANGE, ease((u - 0.3) / 0.6)) + label(320, 455, 300, 310, "هيليوم سائل", BLUE, ease((u - 1.6) / 0.6));
  return s + nb("سالب ٢٦٩ درجة", 220, 670, (u - 3.0) / 0.4, 20);
});
// 5: شغال ٢٤ ساعة ومش بيتقفل أبدًا
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  return paper() + mriSec(t, { field: 1, on: (u - 0.2) / 0.4 }) + pbub(530, 250, (u - 0.6) / 0.4, clock(0, 0, 0.9, t * 3)) + tag("٢٤ ساعة", 530, 370, (u - 0.9) / 0.4, ORANGE, 26) + tag("مش بيتقفل", 500, 930, (u - 2.0) / 0.4, BLUE, 26);
});
// 6: جسمك حوالي ٦٠٪ منه مية
shot(6, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  return paper() + bodyWater(300, 640, 1.2, 0.6 * ease((u - 0.2) / 1.4), t) + nb(ar(Math.round(60 * ease((u - 0.2) / 1.4))) + "٪", 520, 520, (u - 0.3) / 0.3, 26);
});
// 7: كل نقطة مية فيها هيدروجين، وكل ذرة فيها بروتون بيلف زي مغناطيس صغير
shot(7, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + drop(130, 300, 0.9 + 0.03 * Math.sin(t * 3)) + op(ease((u - 0.4) / 0.3), line(170, 290, 330, 330, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(430, 330, 150, water(t), (u - 0.4) / 0.4) + label(370, 380, 230, 520, "هيدروجين", BLUE, ease((u - 1.3) / 0.6));
  s += op(ease((u - 2.6) / 0.3), line(500, 380, 380, 640, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(320, 790, 150, proton(0, 0, -Math.PI / 2 + Math.sin(t * 5) * 0.15, t, 0, 2.2), (u - 2.6) / 0.4);
  return s + label(300, 780, 110, 980, "بروتون", ORANGE, ease((u - 3.2) / 0.6)) + label(330, 690, 560, 1000, "مغناطيس صغير", ORANGE, ease((u - 4.6) / 0.6));
});
// 8: في العادي البروتونات اتجاهاتها عشوائية
shot(8, camMove([320, 540, 1.05], [320, 540, 1.0]), function (u, d, t) {
  return protons(t, { align: 0 }) + tag("عشوائي", 320, 960, (u - 1.0) / 0.4, ORANGE, 28);
});
// 9: المغناطيس الكبير بيخليها تقف في اتجاهه زي عساكر في طابور
shot(9, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  return protons(t, { align: ease((u - 1.4) / 1.6), field: ease((u - 0.6) / 0.6) }) + tag("طابور", 360, 960, (u - 3.4) / 0.4, OLIVE, 28);
});
// 10: الجهاز يبعت موجة راديو قصيرة على نفس سرعة لفتها
shot(10, camMove([260, 560, 1.2], [230, 560, 1.55]), function (u, d, t) {
  var s = paper() + mriSec(t, { field: 0.5, hi: "rf", rf: ease((u - 0.8) / 0.8) });
  return s + label(300, CY - BH - 13, 290, 300, "ملف الراديو", BLUE, ease((u - 0.4) / 0.6)) + tag("موجة راديو", 240, 830, (u - 1.2) / 0.4, ORANGE, 26);
});
// 11: الموجة بتزق البروتونات وتميلها
shot(11, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var p = ease((u - 0.3) / 1.4), s = protons(t, { align: 1, tilt: p });
  for (var r = 0; r < 3; r++) s += waveRay(-40, 300 + r * 210, lerp(-40, 700, clamp((u - 0.1) / 1.0)), 300 + r * 210, t + r, ORANGE, 9, 30, 1, 3.4);
  return s;
});
// 12: البروتونات ترجع مكانها، وهي راجعة بتطلع إشارة راديو ضعيفة
shot(12, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var p = ease((u - 0.4) / 2.2);
  return protons(t, { align: 1, tilt: 1 - p, emit: ease((u - 1.6) / 0.6) }) + tag("إشارة راديو", 320, 960, (u - 2.0) / 0.4, OLIVE, 28);
});
// 13: ملفات استقبال حوالين جسمك بتلقط الإشارة
shot(13, camMove([260, 600, 1.15], [320, 640, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { recv: ease((u - 0.3) / 0.5) });
  var P = [[244, 560], [300, 560], [300, 596], [560, 596], [560, 820], [500, 840]];
  s += R(380, 830, 120, 90, "#3a3a40", 2.4, 8) + R(392, 842, 96, 66, "#111", 1.4, 4) + op(ease((u - 1.4) / 0.4), G(440, 875, 1, brainImg(0.18, clamp((u - 1.4) / 1.2))));
  s += cableD(P, "#2c2c30") + op(ease((u - 0.8) / 0.4), flowDots(P, t, 6, OLIVE, 0.6));
  return s + label(200, 516, 150, 300, "ملف استقبال", BLUE, ease((u - 0.6) / 0.6));
});
// 14: الدهون والمية والعضم مش بيرجعوا بنفس السرعة
shot(14, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var sp = [1.1, 0.32, 0.6], rows = sp.map(function (v) { return ease((u - 0.3) * v); });
  var s = protons(t, { align: 1, tilt: 1, rows: rows });
  var nm = ["الدهون", "المية", "العضم"], cl = [ORANGE, BLUE, OLIVE];
  for (var r = 0; r < 3; r++) s += op(ease((u - 0.2 - r * 0.4) / 0.4), R(160, 398 + r * 210, 320, 12, BONE, 1.6, 6) + R(160, 398 + r * 210, 320 * rows[r], 12, cl[r], 0, 6) + T(nm[r], 540, 410 + r * 210, 24, cl[r], 900));
  return s;
});
// 15: الكمبيوتر بيحول فرق السرعة لدرجات رمادي، فتطلع صورة
shot(15, camMove([320, 520, 1.0], [320, 510, 1.08]), function (u, d, t) {
  var s = paper() + monitor(320, 460, 400, 330, G(0, 10, 1, brainImg(1.2, clamp((u - 0.3) / 3.2))));
  var sw = [["دهون", "#eeeeee"], ["مية", "#777777"], ["عضم", "#111111"]];
  for (var i = 0; i < 3; i++) s += pbub(160 + i * 160, 820, (u - 1.0 - i * 0.4) / 0.4, R(-40, -40, 80, 60, sw[i][1], 2.4, 6) + T(sw[i][0], 0, 56, 26, INK, 800));
  return s;
});
// 16: طب والصوت العالي ده جاي منين؟
shot(16, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  return paper() + mriSec(t, { noise: ease(u / 0.4), shake: 0.6 }) + qMark(520, 250, (u - 0.5) / 0.4, t);
});
// 17: ملفات تانية بتشتغل وتقف بسرعة عشان تحدد كل شريحة
shot(17, camMove([240, 560, 1.15], [260, 560, 1.4]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: Math.floor(t * 6) % 2 ? "gradT" : "gradB", slice: ease((u - 1.8) / 0.4) });
  return s + label(300, CY - BH - 32, 260, 290, "ملفات التحديد", OLIVE, ease((u - 0.3) / 0.6)) + tag("شريحة", 300, 800, (u - 2.4) / 0.4, ORANGE, 26);
});
// 18: الملفات بتتهز فتعمل صوت لحد ١١٠ ديسيبل، زي حفلة روك
shot(18, camMove([320, 560, 1.0], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: "grad", shake: 1.4, noise: ease((u - 0.6) / 0.4) });
  s += pbub(470, 230, (u - 1.4) / 0.4, gauge(0, 0, 0.92 * ease((u - 1.6) / 1.4) + Math.sin(t * 20) * 0.02, 0.9)) + nb(ar(counter(u, 1.6, 3.0, 0, 110)) + " ديسيبل", 470, 290, (u - 1.6) / 0.4, 20);
  for (var i = 0; i < 3; i++) s += op(ease((u - 4.2) / 0.4), note(170 + i * 70, 220 - Math.abs(Math.sin(t * 4 + i)) * 30, 1, ORANGE));
  return s + tag("حفلة روك", 230, 300, (u - 4.4) / 0.4, ORANGE, 24);
});
// 19: عشان كده بيدوك سماعات أو سدادات ودن
shot(19, camMove([240, 540, 1.6], [210, 545, 2.1]), function (u, d, t) {
  var s = paper() + mriSec(t, { phones: (u - 0.3) / 0.4, noise: 0.4 });
  var plug = G(0, 0, 1, '<path d="M-26 -12 C-30 -24 26 -24 26 -12 L22 18 C20 26 -20 26 -22 18 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2.4"/>');
  return s + tag("سماعات", 210, 330, (u - 0.5) / 0.4, BLUE, 20) + pbub(120, 760, (u - 1.2) / 0.4, plug) + tag("سدادات ودن", 250, 760, (u - 1.3) / 0.4, ORANGE, 18);
});
// 20: المغناطيس مش بيتقفل، فأي حتة حديد بتتحول لقذيفة
shot(20, camMove([360, 560, 1.0], [330, 560, 1.06]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, field: 0.6, on: 1 });
  var it = [[keyI, 640, 300, 1.4], [scissors, 680, 760, 2.0], [keyI, 700, 520, 2.6]];
  it.forEach(function (o, i) { var p = clamp((u - o[3]) / 0.7), q = fly(o[1], o[2], SX1 + 14, CY - 30 + i * 30, p); s += o[0](q[0], q[1], 1.2, p < 1 ? t * 300 : -10); if (p >= 1) s += sparkle(q[0], q[1], t, 0.8, 4, 30); });
  return s + tag("قذيفة!", 520, 220, (u - 2.0) / 0.4, ORANGE, 30);
});
// 21: أنبوبة أكسجين أو كرسي متحرك ممكن يطيروا ويلزقوا فيه
shot(21, camMove([380, 560, 0.95], [360, 560, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, field: 0.6, on: 1 });
  var p1 = clamp((u - 0.4) / 0.8), q1 = fly(700, 300, SX1 + 40, 470, p1), p2 = clamp((u - 2.2) / 0.9), q2 = fly(760, 860, SX1 + 70, 650, p2);
  s += oxy(q1[0], q1[1], 1.0, p1 < 1 ? lerp(40, -70, p1) : -70 + jit(t, 1)) + wheelchair(q2[0], q2[1], 0.9, p2 < 1 ? lerp(-30, 10, p2) : 10 + jit(t, 1, 3));
  if (p1 >= 1) s += sparkle(SX1 + 20, 470, t, 0.8, 5, 50); if (p2 >= 1) s += sparkle(SX1 + 30, 650, t, 0.8, 5, 60);
  return s + tag("أنبوبة أكسجين", 470, 200, (u - 0.6) / 0.4, GREEN, 24) + tag("كرسي متحرك", 470, 960, (u - 2.4) / 0.4, BLUE, 24);
});
// 22: اسمه الأصلي كان الرنين المغناطيسي النووي
shot(22, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2000, SEPIA, 0, 0, ' opacity=".55"');
  s += pbub(320, 330, (u - 0.2) / 0.4, card(-260, -110, 520, 220, "#f4e7c8") + T("الرنين المغناطيسي", 0, -20, 44, INK, 900) + T("النووي", 0, 60, 52, ORANGE, 900));
  s += pbub(320, 600, (u - 1.0) / 0.4, T("NMR", 0, 0, 110, BLUE, 900) + T("Nuclear Magnetic Resonance", 0, 60, 24, GREY, 700));
  return s;
});
// 23: شالوا كلمة النووي عشان الناس كانت بتخاف منها، مع إن مفيش أي إشعاع
shot(23, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2000, SEPIA, 0, 0, ' opacity="' + f(0.55 * (1 - ease((u - 3) / 1))) + '"');
  var fall = ease((u - 0.8) / 1.0);
  s += card(-260 + 320, -110 + 330, 520, 220, "#f4e7c8") + T("الرنين المغناطيسي", 320, 310, 44, INK, 900);
  s += G(320, 390 + fall * 700, 1, T("النووي", 0, 0, 52, ORANGE, 900) + op(ease((u - 0.3) / 0.4), line(-90, -14, 90, -14, "#c0392b", 7)), fall * 70);
  s += op(1 - ease((u - 1.2) / 0.4), T("NMR", 320, 600, 110, BLUE, 900)) + op(ease((u - 1.4) / 0.4), T("MRI", 320, 600, 110, BLUE, 900));
  s += pbub(320, 800, (u - 3.4) / 0.4, R(-150, -46, 300, 92, BONE, 2.6, 46) + radSym(-100, 0, 0.6) + T("صفر إشعاع", 30, 12, 34, OLIVE, 900)) + check(500, 800, (u - 3.9) / 0.4, 0.8);
  return s;
});
