// فرامل ABS: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور من 7 لـ13 كلها على رسمة واحدة لنظام الفرامل (sys): عجلة بترس وحساس، كمبيوتر، صمامات، دواسة، ومواسير زيت.
var STILL = {};
var CARC = "#c4532c", CARD = "#8f3a1f", TIRE = "#34363a", RIM = "#b9bcc0", ROAD = "#8d887d", OIL = "#b8322a", WIRE = "#d9a62e", GLASSC = "#a9c3d3", FLOOR = "#e3d6bb", SHOE = "#2b2b2b", TROU = "#3d4a5c";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function shake(t, a) { return [Math.sin(t * 61) * a, Math.cos(t * 47) * a]; }

// ── العجلة (جانبي): r نص القطر، rot زاوية اللف بالدرجات ──
function wheel(x, y, r, rot, o) {
  o = o || {}; var s = circle(x, y, r, TIRE, false, 2.4) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.92) + '" fill="none" stroke="#55585d" stroke-width="' + f(r * 0.05) + '"/>';
  s += circle(x, y, r * 0.62, RIM, true, 2);
  var sp = "";
  for (var i = 0; i < 5; i++) { var a = (rot + i * 72) / 57.3; sp += '<path d="M' + f(x + Math.cos(a) * r * 0.14) + ' ' + f(y + Math.sin(a) * r * 0.14) + ' L' + f(x + Math.cos(a) * r * 0.55) + ' ' + f(y + Math.sin(a) * r * 0.55) + '" stroke="' + INK + '" stroke-width="' + f(r * 0.13) + '" stroke-linecap="round"/><path d="M' + f(x + Math.cos(a) * r * 0.14) + ' ' + f(y + Math.sin(a) * r * 0.14) + ' L' + f(x + Math.cos(a) * r * 0.55) + ' ' + f(y + Math.sin(a) * r * 0.55) + '" stroke="#dfe1e3" stroke-width="' + f(r * 0.08) + '" stroke-linecap="round"/>'; }
  s += sp + circle(x, y, r * 0.16, "#7b7f85", false, 2);
  var m = (rot / 57.3); s += '<circle cx="' + f(x + Math.cos(m) * r * 0.8) + '" cy="' + f(y + Math.sin(m) * r * 0.8) + '" r="' + f(r * 0.06) + '" fill="#f4efe0" opacity=".8"/>';   // علامة على الكاوتش عشان اللف يبان
  if (o.lock > 0) s += G(x, y - r * 1.05, pop(o.lock) * r / 50, R(-16, -6, 32, 26, ORANGE, 2.4, 4) + '<path d="M-10 -6 V-16 a10 10 0 0 1 20 0 V-6" stroke="' + INK + '" stroke-width="4" fill="none"/>');
  return s;
}
// ── عربية جانبي باصة يمين، الأرض عند yG. o.rot لف العجل، o.brake نور الفرامل، o.col اللون، o.tilt ميلة ──
function car(x, yG, s, o) {
  o = o || {}; var col = o.col || CARC, b = clamp(o.brake || 0), g = "";
  g += '<ellipse cx="0" cy="4" rx="170" ry="10" fill="' + INK + '" opacity=".18"/>';
  g += shape("M-152 -44 L-152 -80 Q-150 -94 -132 -97 L-86 -102 L-50 -142 Q-42 -150 -28 -150 L44 -150 Q58 -150 68 -141 L104 -104 L142 -97 Q158 -94 160 -78 L160 -48 Q160 -38 150 -38 L-144 -38 Q-152 -38 -152 -44 Z", col, true, 2.4);
  g += shape("M-74 -104 L-42 -140 L-6 -140 L-6 -104 Z", GLASSC, false, 2) + shape("M4 -104 L4 -140 L42 -140 Q52 -140 58 -132 L84 -104 Z", GLASSC, false, 2);
  g += '<path d="M10 -100 V-60 M-110 -70 H150" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
  // راس السواق (زيزو): شعر غامق قصير
  if (!o.empty) g += circle(30, -118, 12, SKIN, false, 1.6) + '<path d="M18 -120 Q20 -134 32 -133 Q44 -132 43 -118 Q38 -126 30 -124 Q24 -125 18 -120 Z" fill="#2b2b2b"/>';
  g += R(150, -88, 12, 14, "#fff3c8", 1.6, 3);
  if (b > 0) g += '<circle cx="-152" cy="-82" r="' + f(30 + b * 14) + '" fill="url(#glowO)" opacity="' + f(b) + '"/>';
  g += R(-158, -90, 12, 16, b > 0.3 ? "#ff3b2a" : "#8f2a20", 1.6, 3);
  g += circle(-92, -36, 42, INK, false, 0) + circle(98, -36, 42, INK, false, 0);
  g += wheel(-92, -36, 36, o.rot || 0, { lock: o.lock }) + wheel(98, -36, 36, o.rot || 0, { lock: o.lock });
  return '<g transform="translate(' + f(x) + ' ' + f(yG) + ') rotate(' + f(o.tilt || 0) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}
// عربية من فوق باصة لفوق (ang بالدرجات، 0 = لفوق)، steer = زاوية العجل اللي قدام
function carTop(x, y, ang, steer, o) {
  o = o || {}; var col = o.col || CARC, g = "";
  var wh = function (wx, wy, a) { return G(wx, wy, 1, R(-9, -18, 18, 36, TIRE, 1.6, 4), a); };
  g += wh(-44, -62, steer) + wh(44, -62, steer) + wh(-44, 62, 0) + wh(44, 62, 0);
  g += shape("M-42 -96 Q-42 -112 -26 -114 L26 -114 Q42 -112 42 -96 L44 96 Q44 112 28 112 L-28 112 Q-44 112 -44 96 Z", col, true, 2.4);
  g += shape("M-34 -52 Q0 -64 34 -52 L30 -22 L-30 -22 Z", GLASSC, false, 2) + shape("M-30 50 L30 50 L34 74 Q0 82 -34 74 Z", GLASSC, false, 2) + R(-30, -20, 60, 68, shade(col, -0.15), 1.6, 6);
  if (o.brake) g += '<circle cx="-30" cy="114" r="20" fill="url(#glowO)" opacity="' + f(o.brake) + '"/><circle cx="30" cy="114" r="20" fill="url(#glowO)" opacity="' + f(o.brake) + '"/>';
  g += R(-38, 108, 14, 6, "#ff3b2a", 1.2, 2) + R(24, 108, 14, 6, "#ff3b2a", 1.2, 2) + R(-36, -118, 14, 6, "#fff3c8", 1.2, 2) + R(22, -118, 14, 6, "#fff3c8", 1.2, 2);
  return G(x, y, o.s || 1, g, ang);
}
function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); } return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
// طريق جانبي: الأسفلت من yG، والخطوط ماشية بـoff
function skyline(yG, off) {   // مباني وشجر ورا الطريق، ماشيين أبطأ (عمق)
  var s = "", o1 = ((off * 0.35) % 900 + 900) % 900;
  for (var i = -2; i < 6; i++) { var bx = -600 + i * 300 - o1 + 600, w = 110 + hash(i + 40) * 60, h = 150 + hash(i + 50) * 170; s += R(bx, yG - h, w, h, i % 2 ? "#d8cbb0" : "#cfc2a6", 2, 4) + '<rect x="' + f(bx) + '" y="' + f(yG - h) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>'; for (var r = 0; r < Math.floor(h / 46); r++) for (var c = 0; c < 3; c++) s += R(bx + 14 + c * (w - 28) / 3, yG - h + 18 + r * 46, 18, 22, "#a9c3d3", 1.2, 2); }
  var o2 = ((off * 0.6) % 600 + 600) % 600;
  for (var j = -2; j < 6; j++) { var tx = -600 + j * 220 - o2 + 600 + 150; s += R(tx - 6, yG - 70, 12, 70, "#8a6a4a", 1.6, 2) + circle(tx, yG - 100, 42, "#8a9a5a", true, 2); }
  return s;
}
function road(yG, off, o) {
  o = o || {}; var s = paper() + skyline(yG, off) + '<rect x="-600" y="' + yG + '" width="1840" height="900" fill="' + FLOOR + '"/><rect x="-600" y="' + yG + '" width="1840" height="140" fill="' + (o.col || ROAD) + '"/><rect x="-600" y="' + yG + '" width="1840" height="140" fill="url(#hatch)"/>';
  s += line(-600, yG, 1240, yG, INK, 3) + line(-600, yG + 140, 1240, yG + 140, INK, 2.4);
  var o2 = ((off % 120) + 120) % 120; for (var i = -6; i < 16; i++) s += R(-600 + i * 120 - o2 + 600 % 120, yG + 64, 60, 9, BONE, 1.2, 2);
  return s;
}
function speedLines(x, y, t, n, len) { var s = ""; for (var i = 0; i < n; i++) { var yy = y + (i - n / 2) * 22, L0 = len * (0.6 + hash(i + Math.floor(t * 10)) * 0.6), xx = x - hash(i * 7 + Math.floor(t * 10)) * 30; s += line(xx, yy, xx - L0, yy, INK, 2.2, ' opacity=".5"'); } return s; }
function box(x, yG, s) { return G(x, yG, s || 1, shape("M-38 0 L-38 -70 L38 -70 L38 0 Z", "#c9a46a", true, 2.4) + '<path d="M-38 -70 L-24 -84 L52 -84 L38 -70 M38 0 L52 -14 L52 -84" fill="#b48d55" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + line(-38, -50, 38, -50, "#8f6c3c", 6) + line(0, -70, 0, 0, "#8f6c3c", 6)); }
function skid(x1, x2, y, k) { return k <= 0 ? "" : '<path d="M' + f(x1) + ' ' + f(y) + ' L' + f(lerp(x1, x2, clamp(k))) + ' ' + f(y) + '" stroke="#1d1d1d" stroke-width="7" opacity=".75" stroke-linecap="round"/>'; }
function smoke(x, y, t, amt) { var s = ""; for (var k = 0; k < 6; k++) { var ph = (t * 1.3 + k / 6) % 1; s += '<circle cx="' + f(x - ph * 70 - k * 4) + '" cy="' + f(y - ph * 50) + '" r="' + f((8 + ph * 26) * amt) + '" fill="#c9c4b8" stroke="' + INK + '" stroke-width="1.2" opacity="' + f((1 - ph) * 0.8) + '"/>'; } return s; }
function bubbles(x, y, t, n) { var s = ""; for (var k = 0; k < n; k++) { var ph = (t * 0.7 + hash(k) ) % 1, bx = x + (hash(k + 3) - 0.5) * 160, by = y - ph * 110, r = 6 + hash(k + 9) * 12; s += op(1 - ph, '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="' + f(r) + '" fill="#e6f1f6" stroke="#6f93ab" stroke-width="1.6"/><circle cx="' + f(bx - r * 0.35) + '" cy="' + f(by - r * 0.35) + '" r="' + f(r * 0.25) + '" fill="#fff"/>'); } return s; }

// ── رسمة النظام (السطور 7–13) ──
var WX = 220, WY = 790;
function toneRing(x, y, r, rot, n) { var d = ""; n = n || 28; for (var i = 0; i < n; i++) { var a0 = (rot + i * 360 / n) / 57.3, a1 = a0 + (180 / n) / 57.3; d += "M" + f(x + Math.cos(a0) * r) + " " + f(y + Math.sin(a0) * r) + " L" + f(x + Math.cos(a0) * (r + 12)) + " " + f(y + Math.sin(a0) * (r + 12)) + " L" + f(x + Math.cos(a1) * (r + 12)) + " " + f(y + Math.sin(a1) * (r + 12)) + " L" + f(x + Math.cos(a1) * r) + " " + f(y + Math.sin(a1) * r) + " "; } return circle(x, y, r, "#9aa0a6", true, 2) + '<path d="' + d + '" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' + circle(x, y, r * 0.55, "#c9ccd0", false, 2); }
// p: ضغط الزيت 0..1، rot لف العجلة، o: blink (نبضات الحساس)، bars [4 سرعات]، warn، valve (0 مقفول، 1 مفتوح)، pedal (0..1)
var SYS_LINES = { brakeA: "M190 330 H330 V560 H396", brakeB: "M470 650 V700 H330 V720", wireS: "M392 790 H500 V430", wireV: "M520 430 V560" };
function pipe(d, p, t, dir) {
  var s = '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BONE + '" stroke-width="11" fill="none" stroke-linejoin="round"/>';
  s += '<path d="' + d + '" stroke="' + OIL + '" stroke-width="11" fill="none" stroke-linejoin="round" opacity="' + f(0.25 + 0.75 * clamp(p)) + '"/>';
  if (p > 0.05) s += '<path d="' + d + '" stroke="#ffd2c0" stroke-width="3" fill="none" stroke-dasharray="6 22" stroke-dashoffset="' + f(-(t * 60 * (dir || 1)) % 28) + '" opacity="' + f(clamp(p)) + '"/>';
  return s;
}
function wire(d, t, on) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + WIRE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>' + (on ? '<path d="' + d + '" stroke="#fff6c8" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="2 34" stroke-dashoffset="' + f(-(t * 150) % 36) + '"/>' : ""); }
function ecu(x, y, o, t) {   // الكمبيوتر: (x,y) فوق شمال، 200×190
  o = o || {}; var s = R(x + 6, y + 7, 200, 190, INK, 0, 12) + R(x, y, 200, 190, "#5d6b57", 2.6, 12) + '<rect x="' + x + '" y="' + y + '" width="200" height="190" rx="12" fill="url(#hatchW)" opacity=".4"/>';
  for (var i = 0; i < 7; i++) s += R(x - 8, y + 26 + i * 22, 10, 8, "#c9ccd0", 1.2, 1) + R(x + 198, y + 26 + i * 22, 10, 8, "#c9ccd0", 1.2, 1);
  s += R(x + 16, y + 16, 168, 128, "#1f2421", 2, 6);
  var bars = o.bars || [1, 1, 1, 1], nm = ["١", "٢", "٣", "٤"];
  for (var k = 0; k < 4; k++) { var h = 96 * clamp(bars[k]), bx = x + 30 + k * 40, red = o.warn && k === 2; s += R(bx, y + 132 - h, 24, h, red ? "#ff5a3a" : "#9fd16a", 1.4, 3) + T(nm[k], bx + 12, y + 168, 18, BONE, 700); }
  if (o.warn > 0) s += G(x + 170, y + 22, pop(o.warn) * 0.9, shape("M0 -26 L26 18 L-26 18 Z", "#ffcf3a", false, 2.4) + T("!", 0, 14, 30, INK, 900));
  return s;
}
function modulator(x, y, open, t, pump) {   // الصمامات: (x,y) فوق شمال، 180×100
  var s = R(x + 5, y + 6, 180, 100, INK, 0, 10) + R(x, y, 180, 100, "#a7adb3", 2.6, 10) + '<rect x="' + x + '" y="' + y + '" width="180" height="100" rx="10" fill="url(#hatch)"/>';
  s += R(x + 20, y + 24, 70, 54, BONE, 2, 6);   // جسم الصمام
  var py = lerp(0, -18, clamp(open));
  s += R(x + 40, y + 34 + py, 30, 34, ORANGE, 2, 4) + line(x + 55, y + 34 + py, x + 55, y + 6, INK, 4);
  s += '<path d="M' + (x + 20) + ' ' + (y + 66) + ' H' + (x + 90) + '" stroke="' + OIL + '" stroke-width="' + f(6 - 4 * clamp(open)) + '"/>';
  s += circle(x + 140, y + 50, 28, "#6e737a", true, 2.4) + G(x + 140, y + 50, 1, '<path d="M-16 0 H16 M0 -16 V16" stroke="' + INK + '" stroke-width="4"/>', (pump ? t * 600 : 0));
  return s;
}
function caliperAt(p) {   // مكان الكاليبر على الديسك
  var a = -58 / 57.3; return [WX + Math.cos(a) * 112, WY + Math.sin(a) * 112, -58 + 90];
}
function pedalSys(x, y, k) {   // الدواسة والطرمبة الرئيسية: k = قد إيه مدهوسة
  var a = lerp(-8, 14, clamp(k)), s = "";
  s += R(x + 40, y - 24, 130, 48, "#a7adb3", 2.4, 8) + '<rect x="' + (x + 40) + '" y="' + (y - 24) + '" width="130" height="48" rx="8" fill="url(#hatch)"/>' + R(x + 150, y - 40, 34, 22, "#e6d8bd", 2, 4);
  s += line(x + 6, y, x + 40 + 20 * clamp(k), y, "#6e737a", 6);
  s += G(x, y - 130, 1, line(0, 0, 0, 200, INK, 12) + line(0, 0, 0, 200, "#6e737a", 7) + R(-30, 196, 60, 22, "#3b3f46", 2, 5) + circle(0, 0, 9, INK, false, 0), a);
  return s;
}
function sys(t, o) {
  o = o || {}; var p = o.p == null ? 0.9 : o.p, rot = o.rot || 0, s = paper();
  s += pipe(SYS_LINES.brakeA, Math.max(o.pA == null ? p : o.pA, 0.0), t) + pipe(SYS_LINES.brakeB, p, t);
  s += wire(SYS_LINES.wireS, t, o.sig) + wire(SYS_LINES.wireV, t, o.sigV);
  s += pedalSys(30, 330, o.pedal == null ? 0.8 : o.pedal);
  s += ecu(420, 240, o, t) + modulator(396, 550, o.open || 0, t, o.pump);
  // العجلة مقطوعة: كاوتش، ديسك، ترس، كاليبر، حساس
  s += circle(WX, WY, 190, TIRE, false, 2.6) + circle(WX, WY, 168, "#4a4d52", false, 1.6) + circle(WX, WY, 140, "#d9d6cf", false, 2);
  s += circle(WX, WY, 124, "#b7b9bc", true, 2.2);
  for (var i = 0; i < 6; i++) { var a = (rot + i * 60) / 57.3; s += circle(WX + Math.cos(a) * 96, WY + Math.sin(a) * 96, 7, "#8a8f96", false, 1.4); }
  s += toneRing(WX, WY, 62, rot, 28) + circle(WX, WY, 16, "#6e737a", false, 2);
  var c = caliperAt(), gap = lerp(7, 0, clamp(p));
  s += G(c[0], c[1], 1, R(-34, -30, 68, 22, "#7a3a2a", 2, 4) + R(-28, -10 - gap, 56, 8, "#3b3f46", 1.4, 2) + R(-28, 6 + gap, 56, 8, "#3b3f46", 1.4, 2) + R(-34, 12, 68, 18, ORANGE, 2, 4), c[2]);
  // الحساس قدام الترس
  s += R(WX + 80, WY - 10, 112, 20, "#3b3f46", 2, 5) + R(WX + 76, WY - 7, 10, 14, ORANGE, 1.6, 2);
  if (o.sig) { var ph = (rot / (360 / 28)) % 1; s += '<circle cx="' + f(WX + 82) + '" cy="' + f(WY) + '" r="' + f(8 + 10 * ph) + '" fill="none" stroke="' + WIRE + '" stroke-width="3" opacity="' + f(1 - ph) + '"/>'; }
  return s;
}
// موجة مربعة ماشية (رسم بياني للنبض): freq نبضة في الثانية في الرسمة
function pulseGraph(x, y, w, h, t, freq, jitter, col) {
  var d = "", n = 140;
  for (var i = 0; i <= n; i++) { var xx = x + i / n * w, tt = t - (1 - i / n) * 2, v; if (jitter) { v = Math.sin(tt * 3.1) + Math.sin(tt * 1.7 + 1) * 0.8 > 0.3 ? 1 : 0; } else v = ((tt * freq) % 1) < 0.5 ? 1 : 0; d += (i ? " L" : "M") + f(xx) + " " + f(y + h - v * h); }
  return R(x - 10, y - 16, w + 20, h + 32, BONE, 2, 8) + '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
}
// رجل زيزو (بنطلون كحلي وجزمة سودا) من الركبة للدواسة. press 0..1
function leg(fx, fy) {   // (fx, fy) = نص الجزمة على الدواسة
  var kx = fx - 150, ky = fy - 190, s = "";
  s += '<path d="M' + f(kx - 220) + ' ' + f(ky - 60) + ' L' + f(kx) + ' ' + f(ky) + ' L' + f(fx - 14) + ' ' + f(fy - 30) + '" stroke="' + INK + '" stroke-width="70" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + f(kx - 220) + ' ' + f(ky - 60) + ' L' + f(kx) + ' ' + f(ky) + ' L' + f(fx - 14) + ' ' + f(fy - 30) + '" stroke="' + TROU + '" stroke-width="64" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  s += G(fx - 10, fy - 10, 1, shape("M-40 -30 Q-46 -6 -30 6 L60 22 Q78 22 76 6 Q70 -10 40 -18 L-10 -40 Z", SHOE, false, 2.4), 28);
  return s;
}
function pedalAng(press) { return lerp(-14, 10, clamp(press)); }
function padPos(x, y, press) { var a = pedalAng(press) / 57.3; return [x - Math.sin(a) * 260, y - 260 + Math.cos(a) * 260]; }
function pedalBig(x, y, press, t) { return G(x, y - 260, 1, line(0, 0, 0, 260, INK, 18) + line(0, 0, 0, 260, "#6e737a", 12) + R(-60, 252, 120, 34, "#3b3f46", 2.4, 8) + '<path d="M-50 264 H50 M-50 274 H50" stroke="#777" stroke-width="2"/>' + circle(0, 0, 12, INK, false, 0), pedalAng(press)); }
function plane(x, y, s, ang, rot, gear) {
  var g = shape("M-230 -10 Q-232 -34 -200 -38 L150 -40 Q215 -38 240 -12 Q246 0 230 8 L-200 14 Q-232 14 -230 -10 Z", BONE, false, 2.6);
  g += shape("M-200 -36 L-232 -120 L-196 -120 L-140 -40 Z", BLUE, true, 2.4) + shape("M-40 0 L40 0 L-30 70 L-74 70 Z", "#cfd4d8", true, 2.4);
  for (var i = 0; i < 9; i++) g += circle(-140 + i * 36, -18, 7, GLASSC, false, 1.4);
  g += shape("M200 -28 Q220 -26 232 -14 L196 -14 Z", GLASSC, false, 1.6) + line(-226, -2, 238, -2, BLUE, 4);
  if (gear) { g += line(140, 10, 140, 46, INK, 6) + line(-40, 12, -40, 50, INK, 6) + line(-10, 12, -10, 50, INK, 6) + wheel(140, 56, 14, rot) + wheel(-40, 58, 16, rot) + wheel(-8, 58, 16, rot); }
  return G(x, y, s, g, ang);
}
function runway(yG, off) { var s = paper() + '<rect x="-600" y="' + yG + '" width="1840" height="900" fill="' + FLOOR + '"/><rect x="-600" y="' + yG + '" width="1840" height="110" fill="#7b776e"/><rect x="-600" y="' + yG + '" width="1840" height="110" fill="url(#hatch)"/>' + line(-600, yG, 1240, yG, INK, 3); var o2 = ((off % 160) + 160) % 160; for (var i = -5; i < 13; i++) s += R(-600 + i * 160 - o2, yG + 48, 90, 10, BONE, 1.2, 2); return s; }
function oldSedan(x, yG, s, rot) {   // سيدان مربعة من السبعينات
  var g = '<ellipse cx="0" cy="4" rx="190" ry="10" fill="' + INK + '" opacity=".18"/>';
  g += shape("M-176 -40 L-176 -86 L-108 -92 L-76 -140 L58 -140 L96 -94 L170 -88 L176 -76 L176 -40 Z", "#d8cdb4", true, 2.4);
  g += shape("M-98 -96 L-70 -132 L-14 -132 L-14 -96 Z", GLASSC, false, 2) + shape("M-4 -96 L-4 -132 L52 -132 L84 -96 Z", GLASSC, false, 2);
  g += R(-176, -66, 352, 8, "#c9ccd0", 1.6, 2) + R(168, -84, 10, 16, "#fff3c8", 1.6, 2) + R(-180, -84, 10, 16, "#ff3b2a", 1.6, 2) + '<path d="M-4 -96 V-44" stroke="' + INK + '" stroke-width="1.6" opacity=".6"/>';
  g += circle(-110, -36, 42, INK, false, 0) + circle(112, -36, 42, INK, false, 0) + wheel(-110, -36, 36, rot) + wheel(112, -36, 36, rot);
  return G(x, yG, s || 1, g);
}

// ── السطر 0: عربية ماشية، كرتونة قدامها، فرامل جامد وتقف مستقيمة ──
var V0 = 420, B0 = 0.9, TB = 1.6;
function dist0(u) { if (u < B0) return V0 * u; var k = Math.min(u - B0, TB); return V0 * B0 + V0 * k - V0 * k * k / (2 * TB); }
shot(0, camMove([430, 580, 0.95], [330, 590, 1.45]), function (u, d, t) {
  var D = dist0(u), D1 = dist0(9), bx = 250 + (D1 + 230) - D, br = u > B0 ? 1 : 0, mv = u < B0 + TB;
  var s = road(640, D) + box(bx, 640) + (mv ? speedLines(90, 560, t, 4, 70) : "") + car(250, 640, 1, { rot: D / 36 * 57.3, brake: br, tilt: br && mv ? -1.6 * Math.sin(clamp((u - B0) / TB) * 3.14) : 0 });
  if (u > B0 && u < B0 + 0.5) s += tag("فرامل!", 250, 380, (u - B0) / 0.25, ORANGE);
  return s + qMark(250, 400, (u - 3.3) / 0.4, t);
});
// ── السطر 1: زووم على العجلة ──
shot(1, camMove([348, 560, 2.2], [348, 580, 2.6]), function (u, d, t) {
  var D = dist0(9), s = road(640, D) + box(250 + 230 + 160, 640) + car(250, 640, 1, { rot: D / 36 * 57.3 + u * 90 * Math.max(0.2, 1 - u / d), brake: 1 });
  s += ring(348, 604, 52, t, ease(u / 0.5));
  return s + qMark(440, 500, (u - 0.6) / 0.4, t) + op(ease((u - 0.9) / 0.3), crossMark(348, 604, 0.5, 1) );
});
// ── السطر 2: زمان: العجلة بتتقفل خالص ──
STILL[2] = 0;
shot(2, camMove([310, 580, 1.4], [320, 590, 1.5]), function (u, d, t) {
  var bk = 1.4, D = u < bk ? 380 * u : 380 * bk + 380 * Math.min(u - bk, 2.2) - 380 * Math.pow(Math.min(u - bk, 2.2), 2) / 4.4, rot = (u < bk ? D : 380 * bk) / 36 * 57.3;
  var s = road(640, D, { col: "#9a9080" }) + '<rect x="-600" y="-600" width="1840" height="2000" fill="#d9b77a" opacity=".12"/>';
  s += skid(250 - 92 - (D - 380 * bk), 250 - 92, 640, u > bk ? 1 : 0) + skid(250 + 98 - (D - 380 * bk), 250 + 98, 640, u > bk ? 1 : 0);
  s += car(250, 640, 1, { rot: rot, brake: u > bk - 0.3 ? 1 : 0, col: "#6b7d3c", lock: u > bk ? (u - bk) / 0.3 : 0 });
  if (u > bk) s += smoke(150, 630, t, 0.8) + smoke(345, 630, t + 0.3, 0.8);
  return s + tag("زمان", 470, 330, u / 0.4, OLIVE, 34) + label(348, 604, 300, 460, "مقفولة", ORANGE, ease((u - bk - 0.4) / 0.6));
});
// ── السطر 3: بتتزحلق كأنها على صابون ──
shot(3, camMove([300, 600, 1.4], [330, 600, 1.5]), function (u, d, t) {
  var D = 300 * u - 30 * u * u, rot0 = 2800;
  var s = road(640, D, { col: "#9a9080" }) + '<rect x="-600" y="-600" width="1840" height="2000" fill="#d9b77a" opacity=".12"/>';
  s += skid(-300, 158, 640, 1) + skid(-300, 348, 640, 1);
  s += bubbles(160, 640, t, 9) + bubbles(350, 640, t + 0.4, 9);
  s += car(250 + u * 20, 640, 1, { rot: rot0, brake: 1, col: "#6b7d3c", tilt: Math.sin(t * 2.4) * 2.2, lock: 1 });
  return s + smoke(150, 630, t, 0.6) + label(255, 648, 120, 800, "صابون", BLUE, ease((u - 2.2) / 0.6));
});
// ── السطر 4: من فوق: الدريكسيون لافف والعربية ماشية دوغري ──
shot(4, camMove([320, 560, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + '<rect x="160" y="-600" width="320" height="2000" fill="' + ROAD + '"/><rect x="160" y="-600" width="320" height="2000" fill="url(#hatch)"/>' + line(160, -600, 160, 1400, INK, 3) + line(480, -600, 480, 1400, INK, 3);
  var off = (u * 160) % 120; for (var i = -6; i < 14; i++) s += R(315, -600 + i * 120 + off, 10, 60, BONE, 1.2, 2);
  var cy = 760 - u * 70, st = 32 * ease((u - 0.5) / 0.6);
  s += box(320, 300, 1.1) + line(320, cy - 130, 320, 380, ORANGE, 4, ' stroke-dasharray="14 10"') + arrow(320, cy - 130, 320, 400, ORANGE, 4, 1);
  s += '<path d="M' + 320 + ' ' + f(cy - 130) + ' Q' + 380 + ' ' + f(cy - 260) + ' 470 ' + f(cy - 300) + '" stroke="' + OLIVE + '" stroke-width="4" fill="none" stroke-dasharray="6 10" opacity="' + f(ease((u - 0.8) / 0.4) * 0.8) + '"/>';
  s += carTop(320, cy, 0, st, { brake: 1, col: "#6b7d3c" });
  // الدريكسيون
  s += inset(520, 820, 90, G(0, 0, 1, circle(0, 0, 62, "none", false, 12) + '<circle r="62" fill="none" stroke="#3b3f46" stroke-width="8"/>' + line(-58, 0, 58, 0, "#3b3f46", 10) + line(0, 0, 0, 58, "#3b3f46", 10) + circle(0, 0, 16, ORANGE, false, 2), st * 3), (u - 0.3) / 0.4);
  return s + crossMark(470, cy - 300, 0.9, (u - 1.6) / 0.3) + tag("دوغري!", 320, 180, (u - 2.0) / 0.3, ORANGE);
});
// ── السطر 5: الكاوتش وهو بيلف بيمسك، وهو مقفول بيتزحلق ──
shot(5, camMove([320, 600, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, 720, 1840, 400, ROAD, 0) + '<rect x="-600" y="720" width="1840" height="400" fill="url(#hatch)"/>' + line(-600, 720, 1240, 720, INK, 3) + line(320, 300, 320, 1000, INK, 2, ' stroke-dasharray="8 8"');
  s += wheel(170, 600, 120, t * 140);
  for (var i = 0; i < 5; i++) { var xx = 170 - 40 + i * 20; s += line(xx, 722, xx - 8, 740, INK, 3); }   // مسكة
  s += arrow(110, 790, 230, 790, OLIVE, 5, 1);
  s += op(clamp((u - 0.3) / 0.4), '<g transform="translate(' + f(Math.sin(t * 30) * 2) + ' 0)">' + wheel(470, 600, 120, 0, { lock: 1 }) + '</g>' + smoke(430, 710, t, 1) + skid(320, 470, 724, 1));
  s += T("بيلف", 170, 400, 38, OLIVE, 800) + op(clamp((u - 0.3) / 0.4), T("مقفول", 470, 390, 38, ORANGE, 800));
  s += check(170, 880, (u - 1.4) / 0.4) + crossMark(470, 880, 0.8, (u - 2.0) / 0.3);
  return s + label(170, 720, 60, 960, "بيمسك", OLIVE, ease((u - 2.6) / 0.6)) + label(470, 722, 580, 960, "بيتزحلق", ORANGE, ease((u - 3.0) / 0.6));
});
// ── السطر 6: لمبة الـABS في التابلوه ──
shot(6, camMove([320, 520, 1.2], [320, 520, 1.32]), function (u, d, t) {
  var s = dark("#2a2b2e") + R(40, 300, 560, 420, "#3a3b3f", 2.6, 40) + '<rect x="40" y="300" width="560" height="420" rx="40" fill="url(#hatchW)" opacity=".2"/>';
  s += circle(200, 520, 130, "#1c1d20", false, 3);
  for (var i = 0; i <= 10; i++) { var a = (150 + i * 24) / 57.3; s += line(200 + Math.cos(a) * 104, 520 + Math.sin(a) * 104, 200 + Math.cos(a) * 122, 520 + Math.sin(a) * 122, BONE, i % 2 ? 2 : 4); }
  var na = (150 + 160 + Math.sin(t * 2) * 6) / 57.3; s += line(200, 520, 200 + Math.cos(na) * 100, 520 + Math.sin(na) * 100, ORANGE, 6) + circle(200, 520, 12, BONE, false, 2);
  var on = clamp((u - 0.3) / 0.3), pl = 0.7 + 0.3 * Math.sin(t * 9);
  s += '<circle cx="450" cy="520" r="' + f(110 * on) + '" fill="url(#glowO)" opacity="' + f(on * pl) + '"/>' + circle(450, 520, 70, on > 0 ? "#f39a3a" : "#4a3a2a", false, 4);
  s += '<circle cx="450" cy="520" r="52" fill="none" stroke="#1c1d20" stroke-width="6"/>' + T("ABS", 450, 536, 40, "#1c1d20", 900);
  return s;
});
// ── السطور 7–13: رسمة النظام ──
var RS = 300;   // سرعة لف العجلة (درجة/ثانية)
shot(7, camMove([290, 780, 1.55], [320, 780, 1.75]), function (u, d, t) {
  var s = sys(t, { rot: t * RS, p: 0.2, pedal: 0.2 });
  return s + label(WX + 40, WY - 66, 250, 590, "ترس مسنن", OLIVE, ease((u - 2.0) / 0.6)) + label(WX + 150, WY + 10, 260, 960, "حساس", OLIVE, ease((u - 0.9) / 0.6));
});
shot(8, camMove([330, 800, 1.8], [420, 620, 1.25]), function (u, d, t) {
  var s = sys(t, { rot: t * RS, p: 0.2, pedal: 0.2, sig: 1 });
  var n = Math.floor(t * RS / (360 / 28)); s += tag(ar(n % 1000), 300, 930, 1, BLUE, 30);
  return s + label(500, 640, 600, 600, "سرعة العجلة", BLUE, ease((u - 2.6) / 0.6));
});
shot(9, camMove([500, 470, 1.35], [520, 360, 1.75]), function (u, d, t) {
  var b = [0.8 + 0.03 * Math.sin(t * 3), 0.82 + 0.03 * Math.sin(t * 2.4 + 1), 0.79 + 0.03 * Math.sin(t * 2.7 + 2), 0.81 + 0.03 * Math.sin(t * 3.3)];
  var s = sys(t, { rot: t * RS, p: 0.25, pedal: 0.3, sig: 1, bars: b.map(function (v, k) { return v * ease((u - 0.3 - k * 0.25) / 0.4); }) });
  return s + tag("الكمبيوتر", 520, 190, (u - 0.4) / 0.3, OLIVE, 28);
});
shot(10, camMove([520, 360, 1.75], [500, 430, 1.5]), function (u, d, t) {
  var drop = ease((u - 0.6) / 0.8), b = [0.82, 0.8, lerp(0.8, 0.18, drop), 0.81];
  var s = sys(t, { rot: t * RS - drop * 0, p: 0.95, pedal: 0.95, sig: 1, bars: b, warn: (u - 1.4) / 0.4 });
  return s + tag("هتتقفل!", 460, 170, (u - 2.0) / 0.3, ORANGE);
});
// السطر 11: الصمام بيفتح والضغط بيقل
shot(11, camMove([470, 560, 1.7], [390, 660, 1.3]), function (u, d, t) {
  var op1 = ease((u - 0.8) / 0.5), s = sys(t, { rot: 0, p: lerp(0.95, 0.15, op1), pA: 0.95, pedal: 0.95, sigV: 1, open: op1, bars: [0.82, 0.8, 0.18, 0.81], warn: 1 });
  return s + label(470, 580, 600, 470, "صمام", OLIVE, ease((u - 0.5) / 0.6)) + label(380, 700, 250, 600, "ضغط أقل", BLUE, ease((u - 1.6) / 0.6));
});
// السطر 12: العجلة ترجع تلف، والضغط يرجع
shot(12, camMove([330, 680, 1.15], [320, 700, 1.25]), function (u, d, t) {
  var sp = ease(u / 1.2), back = ease((u - 1.8) / 0.6), rot = 300 * (u - 0.6 * (1 - sp)) * sp;
  var s = sys(t, { rot: rot, p: lerp(0.15, 0.9, back), pA: 0.95, pedal: 0.95, sig: 1, open: 1 - back, bars: [0.82, 0.8, lerp(0.18, 0.8, sp), 0.81], warn: 0 });
  return s + '<path d="M' + (WX - 150) + ' ' + (WY - 150) + ' A210 210 0 0 1 ' + (WX + 60) + ' ' + (WY - 205) + '" stroke="' + OLIVE + '" stroke-width="6" fill="none" opacity="' + f(sp) + '"/>' + arrow(WX + 30, WY - 209, WX + 64, WY - 204, OLIVE, 6, sp);
});
// السطر 13: يقفل ويفتح بسرعة: ١٥ مرة في الثانية
shot(13, camMove([340, 600, 1.0], [330, 580, 0.92]), function (u, d, t) {
  var c = ((t * 5) % 1) < 0.5 ? 1 : 0, s = sys(t, { rot: t * 200, p: c ? 0.9 : 0.3, pA: 0.95, pedal: 0.95, sig: 1, sigV: 1, open: 1 - c, pump: 1, bars: [0.82, 0.8, 0.7 + 0.1 * c, 0.81] });
  s += pulseGraph(70, 80, 300, 60, t, 5, false, ORANGE);
  return s + numBox("١٥ مرة / ثانية", 220, 210, (u - 1.6) / 0.4, 20);
});
// ── السطر 14: رجلك مستحيل تلحق، الـABS منتظم ──
shot(14, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + line(320, 120, 320, 940, INK, 3, ' stroke-dasharray="10 8"');
  var jp = (Math.sin(t * 3.1) + Math.sin(t * 1.7 + 1) * 0.8 > 0.3) ? 1 : 0;
  var pq = padPos(170, 600, jp); s += pedalBig(170, 600, jp, t) + G(pq[0] - 14, pq[1] - 14, 0.8, shape("M-40 -30 Q-46 -6 -30 6 L60 22 Q78 22 76 6 Q70 -10 40 -18 L-10 -40 Z", SHOE, false, 2.4), 28);
  s += pedalBig(480, 600, ((t * 5) % 1) < 0.5 ? 1 : 0.4, t) + modulator(390, 210, ((t * 5) % 1) < 0.5 ? 0 : 1, t, 1);
  s += pulseGraph(40, 700, 240, 70, t, 0, true, GREY) + pulseGraph(360, 700, 240, 70, t, 5, false, ORANGE);
  s += T("رجلك", 160, 160, 40, INK, 800) + T("ABS", 480, 160, 40, ORANGE, 900);
  return s + crossMark(160, 900, 0.9, (u - 1.4) / 0.3) + check(480, 900, (u - 1.8) / 0.3);
});
// ── السطر 15: الدواسة بترعش وطقطقة ──
shot(15, camMove([320, 560, 1.2], [320, 580, 1.4]), function (u, d, t) {
  var sh = shake(t, 4), s = paper() + R(-600, 860, 1840, 400, "#4a4d52", 0) + line(-600, 860, 1240, 860, INK, 3);
  var pp = padPos(380, 820, 0.9); s += G(sh[0], sh[1], 1, pedalBig(380, 820, 0.9, t) + leg(pp[0], pp[1]));
  for (var i = 0; i < 3; i++) s += '<path d="M' + (420 + i * 16) + ' ' + (690 + i * 26) + ' q12 -8 0 -16 q-12 -8 0 -16" stroke="' + INK + '" stroke-width="3" fill="none" opacity=".6"/>';
  var k1 = ((t * 2.2) % 1), k2 = ((t * 2.2 + 0.5) % 1);
  s += op(1 - k1, T("طق", 500, 600 - k1 * 40, 44, ORANGE, 900)) + op(1 - k2, T("طق", 140, 860 - k2 * 40 - 220, 40, ORANGE, 900));
  var pl = 0.7 + 0.3 * Math.sin(t * 9);
  return s + G(520, 300, 0.7, '<circle r="90" fill="url(#glowO)" opacity="' + f(pl) + '"/>' + circle(0, 0, 60, "#f39a3a", false, 4) + T("ABS", 0, 14, 36, "#1c1d20", 900), 0);
});
// ── السطر 16: فضل دايس جامد ──
shot(16, camMove([300, 600, 1.15], [300, 600, 1.25]), function (u, d, t) {
  var pr = ease(u / 0.6), s = paper() + R(-600, 860, 1840, 400, "#4a4d52", 0) + line(-600, 860, 1240, 860, INK, 3);
  var pp = padPos(380, 820, pr); s += pedalBig(380, 820, pr, t) + leg(pp[0], pp[1]);
  s += arrow(470, 440, 470, 620, ORANGE, 7, ease((u - 0.3) / 0.5)) + tag("دايس جامد", 470, 380, (u - 0.6) / 0.3, ORANGE, 30);
  s += G(110, 250, 1, arrow(0, 60, 0, -30, GREY, 6, 1) + crossMark(0, 10, 0.6, (u - 1.8) / 0.3));
  return s + check(500, 820, (u - 2.4) / 0.3);
});
// ── السطر 17: من فوق: تلف حوالين الكرتونة وتقف ──
function swerve(k) { var y = lerp(900, 230, k), x = 320 + 120 * Math.sin(clamp((k - 0.15) / 0.7) * Math.PI); return [x, y]; }
shot(17, camMove([320, 600, 0.95], [320, 520, 1.0]), function (u, d, t) {
  var s = paper() + '<rect x="120" y="-600" width="400" height="2000" fill="' + ROAD + '"/><rect x="120" y="-600" width="400" height="2000" fill="url(#hatch)"/>' + line(120, -600, 120, 1400, INK, 3) + line(520, -600, 520, 1400, INK, 3);
  s += box(320, 560, 1.1);
  var k = 1 - Math.pow(1 - clamp(u / 3.4), 2), p = swerve(k), p2 = swerve(Math.max(0, k - 0.02)), ang = Math.atan2(p[0] - p2[0], p2[1] - p[1]) * 57.3, trail = "";
  for (var i = 0; i <= 30; i++) { var q = swerve(k * i / 30); trail += (i ? " L" : "M") + f(q[0]) + " " + f(q[1]); }
  s += '<path d="' + trail + '" stroke="' + OLIVE + '" stroke-width="5" fill="none" stroke-dasharray="10 10"/>';
  s += carTop(p[0], p[1], k < 1 ? ang : 0, k < 1 ? ang * 0.8 : 0, { brake: 1, s: 0.8 });
  return s + check(450, 160, (u - 3.4) / 0.3);
});
// ── السطر 18: على الزلط المسافة بتطول ──
shot(18, camMove([290, 660, 1.3], [300, 660, 1.36]), function (u, d, t) {
  var s = paper(), k1 = 1 - Math.pow(1 - clamp(u / 1.8), 2), k2 = 1 - Math.pow(1 - clamp(u / 2.8), 2);
  s += R(-600, 400, 1840, 100, ROAD, 2) + '<rect x="-600" y="400" width="1840" height="100" fill="url(#hatch)"/>' + R(-600, 800, 1840, 100, "#cdbb94", 2);
  for (var i = 0; i < 80; i++) s += '<ellipse cx="' + f(-100 + hash(i) * 900) + '" cy="' + f(806 + hash(i + 40) * 88) + '" rx="' + f(4 + hash(i + 2) * 5) + '" ry="' + f(3 + hash(i + 5) * 3) + '" fill="#9a8a6a" stroke="' + INK + '" stroke-width="1"/>';
  var x1 = lerp(-40, 250, k1), x2 = lerp(-40, 470, k2);
  s += car(x1, 400, 0.62, { rot: k1 * 900, brake: 1, empty: 1 }) + car(x2, 800, 0.62, { rot: k2 * 1300, brake: 1, empty: 1 });
  if (k2 < 0.99) for (var j = 0; j < 6; j++) { var ph = (t * 3 + j / 6) % 1; s += circle(x2 - 60 - ph * 60, 790 - Math.sin(ph * 3.14) * 50, 4, "#9a8a6a", false, 1); }
  s += T("أسفلت", 470, 590, 34, INK, 800) + T("زلط", 470, 990, 34, OLIVE, 800);
  s += arrow(0, 540, x1 + 90, 540, BLUE, 5, 1) + arrow(0, 940, x2 + 90, 940, ORANGE, 5, 1);
  return s + tag("أطول!", 300, 1040, (u - 3.0) / 0.3, ORANGE);
});
// ── السطر 19: المفاجأة ──
shot(19, camMove([330, 560, 1.3], [340, 540, 1.4]), function (u, d, t) {
  var s = road(640, u * 300) + car(250 + u * 120, 640, 1, { rot: u * 600 }) + speedLines(110 + u * 120, 560, t, 4, 60);
  return s + qMark(450, 330, (u - 0.3) / 0.4, t) + tag("المفاجأة", 260, 330, (u - 0.6) / 0.3, ORANGE, 34);
});
// ── السطر 20: الطيارات في الخمسينات ──
shot(20, camMove([340, 560, 1.15], [330, 600, 1.3]), function (u, d, t) {
  var td = 2.2, k = clamp(u / td), y = lerp(330, 676, ease(k)), ang = lerp(-8, 0, ease(k)), off = u * 520;
  var s = runway(740, off) + plane(300, y, 0.95, ang, u > td ? t * 600 : 0, 1);
  if (u > td && u < td + 0.6) s += smoke(260, 730, t, 0.4);
  s += calPage(520, 220, "١٩٥٠s".replace("s", ""), (u - 0.3) / 0.4) + T("الخمسينات", 520, 340, 26, BLUE, 800);
  return s + ring(262, 732, 40, t, ease((u - td - 0.4) / 0.5)) + check(150, 880, (u - td - 1.6) / 0.3);
});
// ── السطر 21: أول عربية بكمبيوتر: ١٩٧٨ ──
shot(21, camMove([310, 560, 1.35], [310, 560, 1.45]), function (u, d, t) {
  var s = road(700, u * 160) + oldSedan(300, 700, 1, u * 300);
  s += calPage(320, 300, "١٩٧٨", (u - 1.0) / 0.4) + label(300, 640, 500, 520, "ABS", ORANGE, ease((u - 2.0) / 0.6), 26);
  return s + G(300, 644, 1, '<circle r="' + f(30 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity=".7"/>' + R(-14, -10, 28, 20, "#5d6b57", 1.6, 3));
});
