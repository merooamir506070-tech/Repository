// إزاي الطيارة بتطير وهي بالوزن ده: مشهد لكل سطر (0 لـ20)، بنفس ستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var SKY = "#dfe6e4", CLOUD = "#f7f3e8", RUNWAY = "#5d5f63", GRASS = "#c9c79a", BODYP = "#f1ece0", TAIL = "#46698a", ENG = "#b8b4aa", FLAME = "#f0a23a", RED = "#d0453a";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }

// ── السما والسحاب والأرض ──
function sky() { return '<rect x="-600" y="-600" width="1840" height="2400" fill="' + SKY + '"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".35"/>'; }
function cloud(x, y, s) { return G(x, y, s, '<path d="M-60 20 C-80 20 -84 -6 -62 -10 C-60 -34 -26 -40 -14 -22 C-4 -44 34 -42 40 -16 C62 -20 74 2 60 20 Z" fill="' + CLOUD + '" stroke="' + INK + '" stroke-width="2"/>'); }
function clouds(t, sp, y0, h, n) { var s = ""; n = n || 6; for (var i = 0; i < n; i++) { var x = wrap(hash(i) * 900 - t * sp * (0.6 + hash(i + 2) * 0.6), -200, 840); s += cloud(x, y0 + hash(i + 5) * h, 0.6 + hash(i + 9) * 0.7); } return s; }
// ممر: y خط الأرض، off إزاحة العلامات (للحركة)
function runway(y, off) {
  var s = '<rect x="-600" y="' + f(y) + '" width="1840" height="1200" fill="' + GRASS + '"/><rect x="-600" y="' + f(y) + '" width="1840" height="1200" fill="url(#soilDots)" opacity=".5"/>';
  s += R(-600, y + 10, 1840, 70, RUNWAY, 2.4);
  for (var i = -6; i < 14; i++) { var x = wrap(i * 110 - off, -600, 1240); s += '<rect x="' + f(x) + '" y="' + f(y + 42) + '" width="56" height="6" fill="#f4efe0"/>'; }
  for (var j = -6; j < 14; j++) { var lx = wrap(j * 150 - off * 0.6, -600, 1240); s += circle(lx, y + 92, 5, j % 2 ? "#f0d58a" : "#f4efe0", false, 1.2); }
  return s + line(-600, y, 1240, y, INK, 2.6);
}
// ── الطيارة من الجنب (منقارها يمين) ──
var FUS = "M-262 -30 C-238 -38 -200 -42 -150 -42 L180 -42 C232 -40 262 -18 264 2 C264 22 242 38 200 40 L-140 40 C-192 38 -236 10 -262 -30 Z";
function engSide(x, y, t, spin, thrust) {
  var s = "";
  if (thrust > 0) for (var k = 0; k < 4; k++) { var ph = (t * 3 + k * 0.25) % 1; s += op(thrust * (1 - ph), '<path d="M' + f(x - 34 - ph * 120) + ' ' + f(y - 6 + k * 4) + ' q-20 ' + f(Math.sin(t * 9 + k) * 6) + ' -40 0" stroke="#9a9384" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  s += '<path d="M' + f(x - 36) + ' ' + f(y - 12) + ' L' + f(x + 24) + ' ' + f(y - 14) + ' C' + f(x + 34) + ' ' + f(y - 14) + ' ' + f(x + 34) + ' ' + f(y + 14) + ' ' + f(x + 24) + ' ' + f(y + 14) + ' L' + f(x - 36) + ' ' + f(y + 10) + ' Z" fill="' + ENG + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + f(x - 36) + ' ' + f(y - 12) + ' L' + f(x + 24) + ' ' + f(y - 14) + ' L' + f(x + 24) + ' ' + f(y + 14) + ' L' + f(x - 36) + ' ' + f(y + 10) + ' Z" fill="url(#hatch)"/>';
  s += E(x + 27, y, 6, 13, "#3b3f46", 1.6);
  for (var b = 0; b < 3; b++) { var yy = Math.sin(t * spin + b * 2.1) * 11; s += line(x + 27, y, x + 27, y + yy, "#c7ccd2", 1.6); }
  return s + R(x - 44, y - 6, 10, 14, "#7b6f5f", 1.4, 2);
}
// o: {rot: ميل المنقار، gear: العجل، thrust: الدخان 0..1، spin: سرعة لف المروحة، tail: لون الديل}
function planeSide(x, y, s, t, o) {
  o = o || {}; var sp = o.spin == null ? 30 : o.spin, th = o.thrust == null ? 1 : o.thrust, g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(-(o.rot || 0)) + ') scale(' + f(s) + ')">';
  g += shape("M-40 6 L-130 -14 L-112 -20 L-10 -2 Z", PUTTY, true, 1.8);   // الجناح اللي ورا
  g += engSide(-70, 34, t, sp, th * 0.6);
  g += shape("M-194 -38 L-246 -156 L-212 -158 L-136 -40 Z", o.tail || TAIL, true, 2.2);
  g += shape(FUS, BODYP, false, 2.6);
  g += '<path d="M-150 24 L208 24" stroke="' + (o.tail || TAIL) + '" stroke-width="5"/>';
  for (var i = -140; i < 186; i += 15) { g += '<circle cx="' + i + '" cy="-22" r="3.1" fill="#4b5560"/>'; if (i < 176) g += '<circle cx="' + (i + 7) + '" cy="2" r="3.1" fill="#4b5560"/>'; }
  g += '<path d="M222 -22 L246 -20 L250 -10 L226 -11 Z" fill="#4b5560" stroke="' + INK + '" stroke-width="1.4"/>';
  g += line(-110, -40, -110, 38, INK, 1.2) + line(150, -40, 150, 38, INK, 1.2);
  g += shape("M-196 -16 L-268 -34 L-254 -10 L-190 0 Z", o.tail || TAIL, false, 1.8);
  if (o.gear !== false && o.gear) { g += line(120, 38, 120, 66, INK, 4) + circle(120, 70, 9, "#3b3f46", false, 1.6) + line(-30, 38, -30, 66, INK, 4) + circle(-38, 70, 10, "#3b3f46", false, 1.6) + circle(-20, 70, 10, "#3b3f46", false, 1.6); }
  g += shape("M60 14 L-70 52 L-48 58 L84 22 Z", "#d8d3c6", true, 2);   // الجناح اللي قدام
  if (o.flap) g += shape("M-62 55 L" + f(-62 - 8 * o.flap) + " " + f(55 + 18 * o.flap) + " L" + f(-40 - 8 * o.flap) + " " + f(60 + 18 * o.flap) + " L-44 59 Z", ORANGE, false, 1.6);
  g += engSide(10, 52, t + 0.3, sp, th);
  return g + '</g>';
}
// ── الطيارة من فوق (منقارها لفوق) ──
function planeTop(x, y, s, t, o) {
  o = o || {}; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  var W = "M-26 -40 L-300 120 L-300 146 L-26 78 Z", Wr = "M26 -40 L300 120 L300 146 L26 78 Z";
  g += shape(W, o.wing || "#d8d3c6", true, 2.2) + shape(Wr, o.wing || "#d8d3c6", true, 2.2);
  [[-110, 46], [-190, 92], [110, 46], [190, 92]].forEach(function (p) { g += R(p[0] - 10, p[1] - 44, 20, 50, ENG, 1.8, 8); });
  g += shape("M-22 210 L-120 262 L-120 280 L-18 262 Z", "#d8d3c6", true, 1.8) + shape("M22 210 L120 262 L120 280 L18 262 Z", "#d8d3c6", true, 1.8);
  g += shape("M0 -270 C24 -270 34 -230 34 -190 L34 230 C34 270 14 300 0 300 C-14 300 -34 270 -34 230 L-34 -190 C-34 -230 -24 -270 0 -270 Z", BODYP, false, 2.4);
  g += '<path d="M-16 -236 Q0 -246 16 -236 L14 -226 Q0 -232 -14 -226 Z" fill="#4b5560"/>';
  return g + line(0, 220, 0, 296, TAIL, 6) + '</g>';
}
// ── الطيارة من قدام (للأجنحة اللي بتتني) ──
function planeFront(x, y, s, t, bend) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">', b = bend || 0;
  ["-1", "1"].forEach(function (sg) { var k = +sg; g += '<path d="M' + (k * 40) + ' 20 Q' + (k * 160) + ' ' + f(30 - b * 10) + ' ' + (k * 280) + ' ' + f(36 - b * 70) + ' L' + (k * 280) + ' ' + f(46 - b * 70) + ' Q' + (k * 160) + ' ' + f(42 - b * 10) + ' ' + (k * 40) + ' 38 Z" fill="#d8d3c6" stroke="' + INK + '" stroke-width="2.2"/>'; g += circle(k * 100, 58 - b * 3, 20, ENG, false, 2) + circle(k * 100, 58 - b * 3, 12, "#3b3f46", false, 1.4) + circle(k * 180, 52 - b * 16, 18, ENG, false, 2) + circle(k * 180, 52 - b * 16, 11, "#3b3f46", false, 1.4); });
  g += '<path d="M-14 -50 L0 -140 L14 -50 Z" fill="' + TAIL + '" stroke="' + INK + '" stroke-width="2"/>';
  g += E(0, 0, 46, 56, BODYP, 2.6) + '<path d="M-24 -18 Q0 -30 24 -18 L20 -8 Q0 -16 -20 -8 Z" fill="#4b5560"/>' + circle(0, 22, 6, "#3b3f46", false, 1.2);
  return g + '</g>';
}
// ── مقطع الجناح (الحافة الأمامية شمال) ──
var FOIL = "M-150 0 C-150 -36 -70 -60 10 -54 C80 -48 126 -22 152 0 C110 8 40 14 -40 16 C-110 17 -150 12 -150 0 Z";
function foil(cx, cy, s, aoa, flap, k) {
  k = k == null ? 1 : k; var g = '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(aoa || 0) + ') scale(' + f(s) + ')">';
  if (flap) g += '<g transform="translate(' + f(140 + 40 * flap) + ' ' + f(6 + 10 * flap) + ') rotate(' + f(32 * flap) + ')">' + shape("M-4 -7 C20 -8 46 -4 70 2 C46 7 20 8 -4 6 Z", ORANGE, true, 2) + '</g>';
  var len = 900;
  g += '<path d="' + FOIL + '" fill="#d8d3c6" stroke="' + INK + '" stroke-width="3" stroke-dasharray="' + f(len * k) + ' ' + len + '"/>';
  if (k >= 1) g += '<path d="' + FOIL + '" fill="url(#hatch)"/>';
  return g + '</g>';
}
// خطوط الهوا حوالين الجناح (إحداثيات العالم): o = {vt سرعة فوق، vb سرعة تحت، p لحد فين اترسمت، down نزول الهوا ورا الجناح، lines خطوط، dots نقط، s مقاس}
function streamY(x, row, cx, s, down) {
  var lx = (x - cx) / s, y = row;
  if (row < 0) y += -58 * Math.exp(-Math.pow((lx + 10) / 150, 2)) * Math.min(1, 60 / Math.abs(row));
  else y += 14 * Math.exp(-Math.pow((lx + 20) / 150, 2)) * Math.min(1, 40 / row);
  if (lx > 120 && down) y += (lx - 120) * down * 0.45;
  return y * s;
}
function streams(cx, cy, t, o) {
  o = o || {}; var s = o.s || 1, out = "", rows = o.rows || [-74, -110, -150, -196, 40, 72, 108, 148], p = o.p == null ? 1 : o.p;
  rows.forEach(function (row, r) {
    var top = row < 0, P = [];
    if (o.lines !== false) { for (var x = cx - 360; x <= lerp(cx - 360, cx + 360, p); x += 12) P.push([x, cy + streamY(x, row, cx, s, o.down)]); if (P.length > 1) out += '<path d="' + poly(P) + '" stroke="' + (top ? BLUE : GREY) + '" stroke-width="' + (o.w || 1.6) + '" fill="none" opacity="' + f((o.op || 0.9) * 0.6) + '" stroke-dasharray="10 7" stroke-dashoffset="' + f(-t * (top ? o.vt || 60 : o.vb || 30)) + '"/>'; }
    if (o.dots !== false) for (var i = 0; i < 4; i++) { var dx = wrap(i * 180 + hash(r) * 180 + t * (top ? o.vt || 60 : o.vb || 30) * 2, cx - 360, cx + 360); if (dx > lerp(cx - 360, cx + 360, p)) continue; var yy0 = cy + streamY(dx, row, cx, s, o.down), rr = o.r || 5.5; out += op(o.op || 1, circle(dx, yy0, rr, top ? BLUE : "#a8a194", false, 1.2) + '<circle cx="' + f(dx - rr * 0.3) + '" cy="' + f(yy0 - rr * 0.3) + '" r="' + f(rr * 0.35) + '" fill="#fff" opacity=".7"/>'); }
  });
  return out;
}
function sign(x, y, plus, k, t) { k = pop(k); if (k <= 0) return ""; var b = 1 + 0.06 * Math.sin(t * 6 + x); return G(x, y, k * b, circle(0, 0, 20, plus ? "#f3d9c8" : "#dbe5ee", false, 2) + line(-10, 0, 10, 0, plus ? ORANGE : BLUE, 4.5) + (plus ? line(0, -10, 0, 10, ORANGE, 4.5) : "")); }
// ── عدادات ──
function gauge(x, y, r, val, max, unit, col) {
  var s = circle(x, y, r, BONE, false, 3) + circle(x, y, r - 6, "none", false, 1);
  for (var i = 0; i <= 10; i++) { var a = (-220 + i * 26) * Math.PI / 180; s += line(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), x + Math.cos(a) * (r - (i % 5 ? 16 : 24)), y + Math.sin(a) * (r - (i % 5 ? 16 : 24)), INK, i % 5 ? 1.6 : 3); }
  var a2 = (-220 + 260 * clamp(val / max)) * Math.PI / 180;
  s += line(x, y, x + Math.cos(a2) * (r - 20), y + Math.sin(a2) * (r - 20), col || ORANGE, 5) + circle(x, y, 7, INK, false, 1);
  return s + T(ar(Math.round(val)), x, y + r * 0.5, r * 0.36, INK, 900) + T(unit, x, y + r * 0.78, r * 0.2, GREY, 700);
}
function carS(x, y, s, col) { return G(x, y, s, '<path d="M-30 0 L-30 -12 L-18 -14 L-10 -26 L14 -26 L24 -14 L32 -12 L32 0 Z" fill="' + (col || BLUE) + '" stroke="' + INK + '" stroke-width="2"/><path d="M-6 -23 L10 -23 L17 -14 L-12 -14 Z" fill="#cfe0ea" stroke="' + INK + '" stroke-width="1.2"/>' + circle(-17, 0, 6, "#3b3f46", false, 1.4) + circle(19, 0, 6, "#3b3f46", false, 1.4)); }
function weight(x, y, s, txt) { return G(x, y, s, shape("M-60 -50 L60 -50 L80 50 L-80 50 Z", "#6b6f75", true, 2.6) + R(-20, -70, 40, 22, "#6b6f75", 2.4, 8) + T(txt, 0, 18, 34, "#f4efe0", 900)); }
function court(x, y, w, h, k) {   // ملعب باسكت من فوق
  k = pop(k); if (k <= 0) return ""; var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')">';
  g += R(-w / 2, -h / 2, w, h, "#d9a066", 2.4) + '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>';
  g += line(0, -h / 2, 0, h / 2, "#fff", 2) + '<circle r="' + f(h * 0.16) + '" fill="none" stroke="#fff" stroke-width="2"/>';
  [-1, 1].forEach(function (sg) { g += '<rect x="' + f(sg < 0 ? -w / 2 : w / 2 - w * 0.2) + '" y="' + f(-h * 0.17) + '" width="' + f(w * 0.2) + '" height="' + f(h * 0.34) + '" fill="#c4532c" opacity=".5" stroke="#fff" stroke-width="2"/>'; g += '<path d="M' + f(sg * w / 2) + ' ' + f(-h * 0.44) + ' A' + f(h * 0.44) + ' ' + f(h * 0.44) + ' 0 0 ' + (sg < 0 ? 1 : 0) + ' ' + f(sg * w / 2) + ' ' + f(h * 0.44) + '" fill="none" stroke="#fff" stroke-width="2"/>'; });
  return g + '</g>';
}
// المحرك من قدام: spin سرعة اللف
function engineFront(x, y, r, t, spin) {
  var s = circle(x, y, r * 1.12, ENG, true, 3) + circle(x, y, r, "#3b3f46", false, 2.4), a0 = t * spin;
  for (var i = 0; i < 22; i++) { var a = a0 + i / 22 * 6.283; s += '<path d="M' + f(x + Math.cos(a) * r * 0.24) + ' ' + f(y + Math.sin(a) * r * 0.24) + ' Q' + f(x + Math.cos(a + 0.25) * r * 0.6) + ' ' + f(y + Math.sin(a + 0.25) * r * 0.6) + ' ' + f(x + Math.cos(a + 0.12) * r * 0.97) + ' ' + f(y + Math.sin(a + 0.12) * r * 0.97) + '" stroke="#c7ccd2" stroke-width="' + f(r * 0.07) + '" fill="none"/>'; }
  s += circle(x, y, r * 0.24, "#d8d3c6", false, 2) + '<path d="M' + f(x - r * 0.05) + ' ' + f(y - r * 0.18) + ' q' + f(r * 0.12) + ' ' + f(r * 0.1) + ' 0 ' + f(r * 0.3) + '" stroke="' + INK + '" stroke-width="2.4" fill="none" transform="rotate(' + f(a0 * 57.3) + ' ' + f(x) + ' ' + f(y) + ')"/>';
  return s;
}
// قطاع المحرك (الهوا داخل من الشمال): k لحد أنهي مرحلة ظاهر (0..4)
function engineCut(x, y, s, t, st) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  g += shape("M-250 -150 C-200 -168 120 -160 220 -120 L220 -100 C120 -134 -190 -140 -240 -128 Z", ENG, true, 2.4);
  g += shape("M-250 150 C-200 168 120 160 220 120 L220 100 C120 134 -190 140 -240 128 Z", ENG, true, 2.4);
  // المروحة
  for (var b = 0; b < 8; b++) { var yy = -120 + b * 34 + Math.sin(t * 40 + b) * 6; g += line(-196, 0, -186, yy * 1.0, "#7d8187", 5); }
  g += E(-196, 0, 16, 34, "#d8d3c6", 2);
  // الضاغط: ريش بتقصر
  for (var c = 0; c < 7; c++) { var h = 70 - c * 6, cx0 = -130 + c * 26; g += line(cx0, -h, cx0, h, c % 2 ? "#8f969d" : "#6b7279", 6); }
  // غرفة الحريق
  var fl = 0.8 + 0.2 * Math.sin(t * 23);
  g += R(60, -40, 70, 80, "#e8dfc9", 2, 10) + op(st >= 2 ? 1 : 0.15, '<ellipse cx="95" cy="0" rx="' + f(46 * fl) + '" ry="' + f(30 * fl) + '" fill="url(#glowO)"/><path d="M68 0 C80 -24 96 -10 104 -26 C110 -8 126 -14 124 0 C122 16 104 22 96 12 C86 24 70 14 68 0 Z" fill="' + FLAME + '" stroke="' + ORANGE + '" stroke-width="2"/>');
  // التوربين
  for (var u = 0; u < 3; u++) g += line(150 + u * 20, -56 - u * 6, 150 + u * 20, 56 + u * 6, "#7a6f60", 6);
  // الهوا: نقط بتمشي جوه
  for (var i = 0; i < 46; i++) {
    var p = wrap(t * 0.32 + i / 46, 0, 1), px = lerp(-340, 330, p), row = (hash(i) - 0.5) * 2, w;
    if (px < -140) w = 120; else if (px < 60) w = lerp(110, 34, (px + 140) / 200); else if (px < 210) w = 34; else w = lerp(34, 80, (px - 210) / 120);
    var stg = px < -140 ? 0 : px < 60 ? 1 : px < 140 ? 2 : 3; if (stg > st) continue;
    var col = px < 60 ? BLUE : px < 140 ? FLAME : ORANGE;
    g += '<circle cx="' + f(px) + '" cy="' + f(row * w) + '" r="' + (stg >= 2 ? 6 : 5) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1"/>';
  }
  return g + '</g>';
}
// صخرة
function rock(x, y, s) { return G(x, y, s, shape("M-30 -20 L10 -34 L34 -8 L26 24 L-12 30 L-34 8 Z", "#8a8070", true, 2.4)); }
// عداد البنزين
function fuelGauge(x, y, r, lvl, t) {
  var s = '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i <= 4; i++) { var a = Math.PI + i / 4 * Math.PI; s += line(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), x + Math.cos(a) * (r - 22), y + Math.sin(a) * (r - 22), INK, 3); }
  s += T("E", x - r + 26, y - 10, 26, RED, 900) + T("F", x + r - 26, y - 10, 26, INK, 900);
  var a2 = Math.PI + lvl * Math.PI; s += line(x, y, x + Math.cos(a2) * (r - 16), y + Math.sin(a2) * (r - 16), ORANGE, 6) + circle(x, y, 8, INK, false, 1);
  return s + (lvl < 0.05 ? op(0.5 + 0.5 * Math.sin(t * 10), circle(x, y - r - 26, 14, RED, false, 2)) : "");
}

// ══ جناح 3D (مقطع ممدود لجوه) والهوا بيعدي حواليه ══
var D3 = [150, -105];   // اتجاه العمق (لجوه الشاشة)
function foilPts(chord, th, m, n) {
  var U = [], Lw = [], p = 0.4; n = n || 36;
  for (var i = 0; i <= n; i++) {
    var x = (1 - Math.cos(Math.PI * i / n)) / 2, yt = 5 * th * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1015 * x * x * x * x) * chord;
    var yc = (x < p ? m / (p * p) * (2 * p * x - x * x) : m / ((1 - p) * (1 - p)) * ((1 - 2 * p) + 2 * p * x - x * x)) * chord, X = -chord / 2 + x * chord;
    U.push([X, -(yc + yt) + 8]); Lw.push([X, -(yc - yt) + 8]);
  }
  return U.concat(Lw.reverse().slice(1, -1));
}
var MAINF = foilPts(300, 0.16, 0.06), FLAPF = foilPts(80, 0.12, 0.02, 16);
function rotP(P, deg, s, tx, ty) { var a = deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); return P.map(function (q) { return [tx + (q[0] * c - q[1] * sn) * s, ty + (q[0] * sn + q[1] * c) * s]; }); }
function mixC(k) { var a = [112, 128, 144], b = [232, 237, 240]; k = clamp(k); return "rgb(" + a.map(function (v, i) { return Math.round(lerp(v, b[i], k)); }).join(",") + ")"; }
// يمد الشكل P (نقط على الشاشة) لجوه بالمتجه D: k من 0 لـ1 بيرسمه
function extrude(P, D, k, face) {
  k = k == null ? 1 : k; var n = P.length, cxm = 0, cym = 0, s = "", vis = [], i;
  P.forEach(function (q) { cxm += q[0] / n; cym += q[1] / n; });
  var Lx = -0.35, Ly = -0.94;
  for (i = 0; i < n; i++) {
    var a = P[i], b = P[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], nl = Math.hypot(ex, ey) || 1, nx = ey / nl, ny = -ex / nl;
    if (nx * ((a[0] + b[0]) / 2 - cxm) + ny * ((a[1] + b[1]) / 2 - cym) < 0) { nx = -nx; ny = -ny; }
    vis[i] = nx * D[0] + ny * D[1] > 0;
    if (!vis[i]) continue;
    var col = mixC(0.5 + 0.5 * (nx * Lx + ny * Ly));
    s += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + ' L' + f(b[0] + D[0]) + ' ' + f(b[1] + D[1]) + ' L' + f(a[0] + D[0]) + ' ' + f(a[1] + D[1]) + ' Z" fill="' + col + '" stroke="' + col + '" stroke-width="1.2"/>';
  }
  // ضلوع خفيفة على السطح، وحافة ورا، وخطوط الحدود
  [0.33, 0.66].forEach(function (z) { var d = ""; for (var j = 0; j < n; j++) if (vis[j]) { var a2 = P[j], b2 = P[(j + 1) % n]; d += 'M' + f(a2[0] + D[0] * z) + ' ' + f(a2[1] + D[1] * z) + ' L' + f(b2[0] + D[0] * z) + ' ' + f(b2[1] + D[1] * z) + ' '; } s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="1.2" opacity=".28" fill="none"/>'; });
  var back = ""; for (i = 0; i < n; i++) if (vis[i]) { var a3 = P[i], b3 = P[(i + 1) % n]; back += 'M' + f(a3[0] + D[0]) + ' ' + f(a3[1] + D[1]) + ' L' + f(b3[0] + D[0]) + ' ' + f(b3[1] + D[1]) + ' '; }
  s += '<path d="' + back + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  for (i = 0; i < n; i++) if (vis[i] !== vis[(i - 1 + n) % n]) s += line(P[i][0], P[i][1], P[i][0] + D[0], P[i][1] + D[1], INK, 2.4);
  var fd = poly(P) + " Z", len = 1400;
  return op(k, s) + '<path d="' + fd + '" fill="' + (face || "#93a7b8") + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round" stroke-dasharray="' + f(len * Math.max(k, 0.001)) + ' ' + len + '"/>' + op(k, '<path d="' + fd + '" fill="url(#hatch)"/>');
}
// الجناح 3D: (cx, cy) نص الجناح، s مقاس، aoa زاوية، fl الـflap من 0 لـ1
function frontC(cx, cy) { return [cx - D3[0] / 2, cy - D3[1] / 2]; }
function wpt(cx, cy, s, aoa, x, y, z) { var fc = frontC(cx, cy), q = rotP([[x, y]], aoa, s, fc[0], fc[1])[0]; z = z || 0; return [q[0] + D3[0] * z, q[1] + D3[1] * z]; }
function wing3d(cx, cy, s, aoa, k, fl) {
  var fc = frontC(cx, cy), out = "";
  if (fl != null) {
    var F = rotP(FLAPF.map(function (q) { return [q[0] + 40, q[1] - 8]; }), 32 * fl, 1, 0, 0).map(function (q) { return [q[0] + 118 + 18 * fl, q[1] + 8 + 10 * fl]; });
    out += extrude(rotP(F, aoa, s, fc[0], fc[1]), D3, k, "#e08a5c");
  }
  return out + extrude(rotP(MAINF, aoa, s, fc[0], fc[1]), D3, k);
}
// خطوط الهوا على طبقات في العمق: اللي ورا الجناح (back) واللي قدامه (front)
function streams3d(cx, cy, t, o) {
  o = o || {}; var back = "", front = "", Z = o.layers || [1.1, 0.5, -0.3];
  Z.forEach(function (z) {
    var lx = cx + (z - 0.5) * D3[0], ly = cy + (z - 0.5) * D3[1] - (o.s || 1) * 18, q = {};
    for (var k in o) q[k] = o[k];
    q.op = z > 0.8 ? 0.4 : z > 0 ? 0.65 : 0.95; q.r = z > 0.8 ? 4 : z > 0 ? 5.5 : 7.5; q.w = z > 0.8 ? 1.4 : z > 0 ? 1.9 : 2.6;
    q.rows = o.rows || (z < 0 ? [-80, -130, 50, 100] : [-75, -120, -170, 45, 85, 130]);
    var sv = streams(lx, ly, t + z * 0.37, q);
    if (z > 0) back += sv; else front += sv;
  });
  return { back: back, front: front };
}

// ════════════════ المشاهد ════════════════
// 0: الطيارة ٥٦٠ طن = أكتر من ٤٠٠ عربية
shot(0, camMove([320, 470, 0.98], [320, 520, 0.93]), function (u, d, t) {
  var s = sky() + clouds(t, 10, 40, 200, 5) + runway(560, t * 20) + planeSide(320, 470, 1.05, t, { gear: true, thrust: 0.3, spin: 8 });
  s += numBox("٥٦٠ طن", 320, 270, (u - 0.8) / 0.5, 30);
  var n = Math.floor(clamp((u - 3.0) / 4.0) * 60);
  for (var i = 0; i < n; i++) s += carS(70 + (i % 10) * 56, 710 + Math.floor(i / 10) * 42, 0.75, [BLUE, ORANGE, OLIVE, "#7b6f5f"][i % 4]);
  var cnt = Math.round(clamp((u - 3.0) / 4.0) * 400);
  if (u > 3) s += numBox(ar(cnt) + " عربية", 320, 990, 1, 26);
  return s;
});
// 1: طب إزاي حاجة بالتقل ده تفضل معلّقة في الهوا؟
shot(1, camPush(320, 470, 1.0, 1.12), function (u, d, t) {
  var b = Math.sin(t * 1.6) * 8, s = sky() + clouds(t, 60, 20, 900, 8);
  s += planeSide(320, 470 + b, 0.95, t, { rot: 2 });
  s += '<path d="M320 ' + f(540 + b) + ' V900" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 8"/>' + weight(320, 860, 0.9, "٥٦٠ طن");
  var k = pop((u - 0.6) / 0.6);
  if (k > 0) s += G(320, 260, k * (1 + 0.05 * Math.sin(t * 5)), circle(0, 0, 70, BONE, false, 3) + T("؟", 0, 34, 110, ORANGE, 900));
  return s;
});
// 2: السر كله في شكل الجناح
shot(2, camMove([320, 511, 1.0], [270, 560, 1.7]), function (u, d, t) {
  var s = sky() + clouds(t, 60, 20, 900, 8) + planeSide(320, 500, 1.0, t, { rot: 2 });
  s += ring(300, 548, 70, t, ease((u - 0.4) / 0.8));
  return s + label(300, 548, 160, 650, "الجناح", OLIVE, ease((u - 0.9) / 0.6), 22);
});
// 3: مقوّس من فوق، مسطّح من تحت، ومايل بزاوية (جناح 3D)
shot(3, camPush(330, 520, 1.0, 1.04), function (u, d, t) {
  var aoa = lerp(0, 8, ease((u - 3.0) / 1.0)), S = 1.3, st = streams3d(360, 520, t, { s: S, lines: false, vt: 30, vb: 30, layers: [1.1] });
  var s = paper() + st.back + wing3d(360, 520, S, aoa, ease(u / 1.2));
  var top = wpt(360, 520, S, aoa, -20, -38), bot = wpt(360, 520, S, aoa, 20, 12);
  s += label(top[0], top[1], 300, 250, "مقوّس", ORANGE, ease((u - 1.0) / 0.6), 26) + label(bot[0], bot[1], 330, 780, "مسطّح", BLUE, ease((u - 2.0) / 0.6), 26);
  if (u > 3.0) { var A = aoa * Math.PI / 180, te = wpt(360, 520, S, aoa, 150, 8), le = wpt(360, 520, S, aoa, -150, 8), R0 = 190;
    s += line(te[0] - 420, te[1], te[0] + 20, te[1], GREY, 2.4, ' stroke-dasharray="10 8"') + line(te[0] + 20 * Math.cos(A), te[1] + 20 * Math.sin(A), le[0] - 40 * Math.cos(A), le[1] - 40 * Math.sin(A), ORANGE, 2.6, ' stroke-dasharray="10 8"');
    s += '<path d="M' + f(te[0] - R0) + ' ' + f(te[1]) + ' A' + R0 + ' ' + R0 + ' 0 0 1 ' + f(te[0] - R0 * Math.cos(A)) + ' ' + f(te[1] - R0 * Math.sin(A)) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>' + op((u - 3.4) / 0.4, T("زاوية", te[0] - R0 - 20, te[1] + 50, 32, ORANGE, 800)); }
  return s;
});
// 4: الهوا بيتقسم نصين
shot(4, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var S = 1.4, st = streams3d(320, 520, t, { s: S, p: ease(u / 2.2), vt: 60, vb: 60 });
  var s = paper() + st.back + wing3d(320, 520, S, 6) + st.front;
  return s + label(170, 400, 240, 250, "نص فوق", BLUE, ease((u - 1.6) / 0.6), 24) + label(170, 640, 240, 820, "نص تحت", GREY, ease((u - 2.4) / 0.6), 24);
});
// 5: الهوا اللي فوق أسرع، وضغطه بيقل
shot(5, camPush(320, 500, 1.0, 1.07), function (u, d, t) {
  var S = 1.4, st = streams3d(320, 520, t, { s: S, vt: 150, vb: 55 }), s = paper() + st.back + wing3d(320, 520, S, 6);
  for (var i = 0; i < 4; i++) { var q = wpt(320, 520, S, 6, -110 + i * 75, -95, 0.5); s += sign(q[0], q[1], false, (u - 1.8 - i * 0.2) / 0.5, t); }
  s += st.front + numBox("أسرع", 320, 200, (u - 0.4) / 0.5, 24);
  return s + label(470, 380, 520, 260, "ضغط أقل", BLUE, ease((u - 2.4) / 0.6), 22);
});
// 6: الضغط تحت أعلى، والفرق بيزق الجناح لفوق
shot(6, camPush(320, 520, 1.0, 1.04), function (u, d, t) {
  var S = 1.4, lift = ease((u - 2.6) / 1.4) * 40, cy = 520 - lift, st = streams3d(320, cy, t, { s: S, vt: 150, vb: 55 }), s = paper() + st.back;
  for (var j = 0; j < 4; j++) { var q = wpt(320, cy, S, 6, -110 + j * 75, 70, 0.5); s += sign(q[0], q[1], true, (u - 0.4 - j * 0.2) / 0.5, t); }
  s += wing3d(320, cy, S, 6);
  for (var i = 0; i < 4; i++) { var p = wpt(320, cy, S, 6, -110 + i * 75, -95, 0.5); s += sign(p[0], p[1], false, 1, t); }
  for (var a = 0; a < 3; a++) { var b = wpt(320, cy, S, 6, -90 + a * 90, 20, 0.5); s += arrow(b[0], 820, b[0], lerp(820, b[1] + 30, ease((u - 2.2) / 0.8)), ORANGE, 7, ease((u - 2.2) / 0.3)); }
  return s + st.front + label(140, 660, 90, 900, "ضغط عالي", ORANGE, ease((u - 1.2) / 0.6), 22);
});
// 7: الجناح بيدفع الهوا لتحت، والهوا بيزق الطيارة لفوق
shot(7, camPush(300, 520, 1.0, 1.04), function (u, d, t) {
  var S = 1.3, dn = ease((u - 0.3) / 1.5) * 0.9, st = streams3d(280, 480, t, { s: S, vt: 120, vb: 60, down: dn }), s = paper() + st.back + wing3d(280, 480, S, 10);
  var te = wpt(280, 480, S, 10, 150, 0, 0.5);
  for (var i = 0; i < 4; i++) { var ph = (t * 0.8 + i / 4) % 1; s += op(dn, arrow(te[0] + 10 + i * 22, te[1] + 30 + ph * 40, te[0] + 50 + i * 22, te[1] + 150 + ph * 120, BLUE, 6, 1)); }
  var up = ease((u - 2.8) / 0.8), c = wpt(280, 480, S, 10, 0, 20, 0.5);
  s += st.front + arrow(c[0], 820, c[0], lerp(820, c[1] + 40, up), ORANGE, 10, up > 0 ? 1 : 0);
  return s + label(te[0] + 60, te[1] + 200, 560, 860, "الهوا لتحت", BLUE, ease((u - 1.2) / 0.6), 22) + label(c[0], 700, 110, 900, "رد الفعل لفوق", ORANGE, ease((u - 3.2) / 0.6), 22);
});
// 8: قوة الرفع، وكل ما السرعة تزيد الرفع بيزيد
shot(8, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var v = lerp(150, 900, ease((u - 1.8) / 2.2)), L = Math.pow(v / 900, 2), s = sky() + clouds(t, v * 0.25, 20, 900, 8);
  s += planeSide(320, 430, 0.85, t, { rot: 3 });
  s += arrow(300, 380, 300, 380 - 60 - L * 260, ORANGE, 10, ease((u - 0.2) / 0.6)) + op((u - 0.6) / 0.4, T("قوة الرفع", 430, 200, 34, ORANGE, 900));
  return s + gauge(320, 800, 130, v, 1000, "كم/س");
});
// 9: الطيارة بتجري على الممر ٣٠٠ كم/س وبعدين ترفع
shot(9, camMove([320, 520, 1.0], [320, 480, 1.0]), function (u, d, t) {
  var acc = clamp(u / (d - 1.6)), v = lerp(0, 300, acc), off = 80 * u * u, rot = ease((u - (d - 1.6)) / 1.0) * 9, lift = ease((u - (d - 1.0)) / 1.0) * 60;
  var s = sky() + clouds(t * (1 + acc * 3), 40, 20, 260, 5) + runway(600, off);
  s += planeSide(320, 538 - lift, 0.95, t, { gear: true, rot: rot, spin: 40 });
  if (acc > 0.3) for (var i = 0; i < 4; i++) s += op(acc, line(80 - i * 20, 440 + i * 30, 20 - i * 20 - acc * 60, 440 + i * 30, "#9a9384", 3));
  return s + gauge(320, 860, 110, v, 350, "كم/س");
});
// 10: المحركات، ٧٠ ألف رطل لكل محرك
shot(10, camPush(320, 470, 1.0, 1.1), function (u, d, t) {
  var s = paper() + engineFront(320, 460, 200, t, 7) + wind(t, -40, 160, 700, 600, 7, "#9a9384");
  return s + numBox("٧٠ ألف رطل", 320, 820, (u - 2.6) / 0.6, 28) + label(470, 300, 560, 160, "المحرك", OLIVE, ease((u - 0.6) / 0.6), 22);
});
// 11: بيشفط، يضغط، يحرق، يطلّع
shot(11, camPan(310, 340, 500, 1.0), function (u, d, t) {
  var st = u < 1.4 ? 0 : u < 2.4 ? 1 : u < 3.7 ? 2 : 3, s = paper() + engineCut(330, 500, 1.0, t, st);
  s += label(120, 420, 200, 230, "يشفط", BLUE, ease((u - 0.2) / 0.6), 22) + label(240, 440, 330, 300, "يضغط", BLUE, ease((u - 1.4) / 0.6), 22);
  s += label(420, 490, 480, 240, "يحرق", ORANGE, ease((u - 2.4) / 0.6), 22) + label(560, 530, 470, 760, "يطلّع", ORANGE, ease((u - 3.7) / 0.6), 22);
  return s;
});
// 12: مساحة الجناح ٨٤٥ م² = ٣ ملاعب باسكت
shot(12, camMove([320, 440, 0.95], [320, 520, 1.0]), function (u, d, t) {
  var g = ease((u - 0.4) / 0.6), s = paper() + planeTop(320, 360, 0.95, t, { wing: g > 0 ? "#e8c9a0" : "#d8d3c6" });
  s += numBox("٨٤٥ م²", 320, 560, (u - 1.0) / 0.5, 28);
  for (var i = 0; i < 3; i++) s += court(120 + i * 200, 780, 180, 98, (u - 2.6 - i * 0.4) / 0.5);
  return s + op((u - 4.0) / 0.4, T("× ٣", 320, 900, 50, ORANGE, 900));
});
// 13: كل متر مربع شايل ٦٦٠ كيلو
shot(13, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var drop = ease((u - 1.4) / 0.7), bend = drop * 10 + Math.sin(t * 6) * drop * 2, s = paper();
  s += shape("M-40 " + f(640 + bend) + " L680 " + f(640 - bend) + " L680 720 L-40 720 Z", "#d8d3c6", true, 2.6);
  s += R(250, 600 + bend * 0.2, 140, 40, ORANGE, 2.4, 0, ' opacity=".55"') + T("١ م²", 320, 690, 26, INK, 800);
  s += weight(320, lerp(160, 540, drop), 1.0, "٦٦٠ كجم");
  if (drop >= 1) s += arrows(t, 320, 760, 320, 660, 4, ORANGE, 120);
  return s;
});
// 14: الـflaps بتكبّر الجناح وتزوّد الرفع (جناح 3D)
shot(14, camMove([320, 420, 1.0], [320, 560, 1.0]), function (u, d, t) {
  var S = 1.2, fl = ease((u - 2.0) / 2.0), st = streams3d(290, 650, t, { s: S, vt: 70, vb: 35, down: fl * 0.8 }), s = paper() + st.back + wing3d(270, 650, S, 6, 1, fl);
  var c = wpt(270, 650, S, 6, 0, 20, 0.5), fp = wpt(270, 650, S, 6, 170 + 20 * fl, 20 + 24 * fl, 0.5);
  s += st.front + arrow(c[0], 900, c[0], 900 - 220 - fl * 160, ORANGE, 9, 1);
  s += G(320, 260, 0.55, planeSide(0, 0, 1, t, { rot: -4, gear: true, flap: fl }));
  return s + label(fp[0], fp[1], 520, 880, "flaps", ORANGE, ease((u - 2.6) / 0.6), 24);
});
// 15: على ارتفاع ١١ كم الهوا أخف ٤ مرات، والسرعة ٩٠٠
shot(15, camMove([320, 620, 1.0], [320, 430, 1.0]), function (u, d, t) {
  var h = ease(u / 2.6) * 11, s = sky() + '<rect x="-600" y="900" width="1840" height="600" fill="' + GRASS + '"/>' + line(-600, 900, 1240, 900, INK, 2.6);
  s += line(70, 880, 70, 110, INK, 3); for (var k = 0; k <= 11; k++) s += line(60, 880 - k * 70, 80, 880 - k * 70, INK, 2) + (k % 5 === 0 || k === 11 ? T(ar(k) + " كم", 92, 888 - k * 70, 22, INK, 700, "start") : "");
  s += planeSide(320, 880 - h * 70, 0.5, t, { rot: h < 10.5 ? 12 : 0 });
  var b1 = R(400, 700, 160, 160, BONE, 2.4) + dots(t, 404, 704, 152, 152, 40, BLUE, 12), b2 = R(400, 150, 160, 160, BONE, 2.4) + dots(t, 404, 154, 152, 152, 10, BLUE, 12);
  s += op((u - 2.4) / 0.6, b1 + b2 + T("فوق", 480, 140, 24, INK, 800) + T("تحت", 480, 890, 24, INK, 800));
  return s + numBox("٩٠٠ كم/س", 230, 260, (u - 4.2) / 0.5, 22);
});
// 16: الأجنحة بتتني لفوق لحد مترين
shot(16, camPush(320, 500, 0.95, 1.0), function (u, d, t) {
  var b = ease((u - 1.6) / 1.4) * (0.8 + 0.2 * Math.sin(t * 3)), s = sky() + clouds(t, 50, 20, 900, 7);
  s += line(-10, 552, 650, 552, GREY, 2, ' stroke-dasharray="10 8"');
  s += planeFront(320, 520, 0.95, t, b);
  if (b > 0.3) s += arrow(600, 552, 600, 552 - b * 66, ORANGE, 5, 1) + T("٢ متر", 540, 430, 32, ORANGE, 900);
  return s;
});
// 17: لو المحركات وقفت؟ الطيارة مش هتقع زي الحجر
shot(17, camPush(320, 480, 1.0, 1.04), function (u, d, t) {
  var off = clamp(u / 1.4), s = sky() + clouds(t, 30, 20, 900, 7) + planeSide(320, 400, 0.9, t, { thrust: 1 - off, spin: lerp(30, 2, off) });
  s += op(off > 0.6 ? 0.5 + 0.5 * Math.sin(t * 12) : 0, circle(560, 200, 26, RED, false, 3) + T("!", 560, 212, 36, "#fff", 900));
  var fall = ease((u - 1.8) / 1.2);
  s += rock(140, lerp(640, 960, fall), 1.4) + op(fall, arrow(140, 640, 140, 940, GREY, 3, 1)) + crossMark(140, 800, 1.4, (u - 2.8) / 0.5);
  return s;
});
// 18: بتقطع ١٥ كيلو لقدام مع كل كيلو بتنزله
shot(18, camMove([320, 500, 1.0], [320, 520, 1.0]), function (u, d, t) {
  var p = ease(u / (d - 0.5)), x0 = 40, y0 = 300, x1 = 600, y1 = 640, s = sky() + clouds(t, 20, 20, 240, 4) + '<rect x="-600" y="700" width="1840" height="600" fill="' + GRASS + '"/>' + line(-600, 700, 1240, 700, INK, 2.6);
  s += '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 10"/>';
  s += planeSide(lerp(x0, x1, p), lerp(y0, y1, p) - 20, 0.42, t, { rot: -6, thrust: 0, spin: 2 });
  var k = ease((u - 2.4) / 0.8);
  s += op(k, line(x0, y0, x0, y1, ORANGE, 5) + line(x0, y1, x1, y1, BLUE, 5) + T("١ كم", x0 + 20, (y0 + y1) / 2, 30, ORANGE, 900, "start") + T("١٥ كم", (x0 + x1) / 2, y1 + 50, 34, BLUE, 900));
  return s;
});
// 19: ١٩٨٣، طيارة كندية خلص منها الوقود
shot(19, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var s = paper() + calPage(170, 270, "١٩٨٣", (u - 0.3) / 0.5);
  s += planeSide(330, 600, 0.8, t, { tail: RED, thrust: 1 - ease((u - 3.4) / 1.0), spin: 20 });
  return s + fuelGauge(470, 330, 110, lerp(0.7, 0, ease((u - 2.2) / 1.6)), t);
});
// 20: نزل من غير محرك ١٧ دقيقة، وهبط بسلام
shot(20, camMove([320, 480, 1.0], [320, 520, 1.0]), function (u, d, t) {
  var land = ease((u - 1.0) / 3.0), y = lerp(260, 560, land), s = sky() + clouds(t, 20, 20, 240, 4) + runway(600, t * 30 * (1 - ease((u - 4.0) / 1.5)));
  s += planeSide(330, y - 22, 0.9, t, { tail: RED, thrust: 0, spin: 2, gear: land > 0.6, rot: lerp(-6, 0, land) });
  var m = Math.round(clamp(u / 4.0) * 17);
  s += numBox(ar(m) + " دقيقة", 320, 140, 1, 26);
  if (u > 5.0) for (var i = 0; i < 5; i++) s += figure(140 + i * 40 + (u - 5) * 20, 740, 0.4, t + i, [BLUE, ORANGE, OLIVE, PUTTY, BLUE][i]);
  return s + op((u - 5.0) / 0.5, numBox("✓ بسلام", 470, 820, 1, 22));
});
