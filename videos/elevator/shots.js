// لو كابل المصعد اتقطع… هل المصعد هيقع؟ مشهد لكل سطر (0 لـ18)، بستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
var STILL = {};
var STEEL = "#8b8f96", ROPE = "#5e6268", FRAME = "#7b6f5f", SHAFT = "#d9cfb8", CABIN = "#efe6d0", SEPIA = "#e6d3ad", WOOD = "#a9773f", COAT = "#3d4a5c", HAT = "#26221f";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function outQ(x) { x = clamp(x); return 1 - (1 - x) * (1 - x); }
function hatchR(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>'; }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (1 + 0.04 * Math.sin(x + y)), inner); }
function qMark(x, y, k, t) { return bubble(x, y, k, circle(0, 0, 62, BONE, false, 3) + T("؟", 0, 34, 100, ORANGE, 900)); }

// ── حبل صلب: (x, من y0 لـy1)، hl يلونه برتقالي ──
function rope(x, y0, y1, w, col) { w = w || 5; return '<path d="M' + f(x) + ' ' + f(y0) + ' V' + f(y1) + '" stroke="' + INK + '" stroke-width="' + f(w + 2.4) + '"/><path d="M' + f(x) + ' ' + f(y0) + ' V' + f(y1) + '" stroke="' + (col || ROPE) + '" stroke-width="' + f(w) + '"/><path d="M' + f(x) + ' ' + f(y0) + ' V' + f(y1) + '" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 5" opacity=".35"/>'; }
// حزمة حبال فوق العربية: n حبال حوالين cx
function ropes(cx, y0, y1, n, o) {
  o = o || {}; var s = "", gap = o.gap || 11;
  for (var i = 0; i < n; i++) { var x = cx + (i - (n - 1) / 2) * gap; s += op(o.dim && i !== o.hl ? 0.25 : 1, rope(x, y0, y1, o.w || 4.5, i === o.hl ? ORANGE : null)); }
  return s;
}
// طرف حبل مقطوع (منكوش)
function frayed(x, y, dir) { var s = ""; for (var k = -2; k <= 2; k++) s += line(x + k * 1.6, y, x + k * 4, y + dir * (10 + Math.abs(k) * 3), ROPE, 1.6); return s; }

// ── البير: أدوار، حيطان، قضبان. off = إزاحة الأدوار (لما تزيد الأدوار بتنزل لتحت = المصعد طالع) ──
var FH = 300;
function shaft(off, o) {
  o = o || {}; var y0 = -700, y1 = 1800, s = '<rect x="-600" y="' + y0 + '" width="1840" height="' + (y1 - y0) + '" fill="' + WALL + '"/>';
  s += '<rect x="160" y="' + y0 + '" width="320" height="' + (y1 - y0) + '" fill="' + SHAFT + '"/>' + R(130, y0, 30, y1 - y0, CONC, 1.8) + hatchR(130, y0, 30, y1 - y0) + R(480, y0, 30, y1 - y0, CONC, 1.8) + hatchR(480, y0, 30, y1 - y0);
  var kA = Math.floor((y0 - off) / FH) - 1, kB = Math.ceil((y1 - off) / FH) + 1, base = o.floor0 == null ? 6 : o.floor0;
  for (var k = kA; k <= kB; k++) {
    var y = 200 + k * FH + off, n = base - k;
    s += R(-600, y, 760, 22, SLAB, 1.8) + hatchR(-600, y, 760, 22) + R(480, y, 760, 22, SLAB, 1.8) + hatchR(480, y, 760, 22);
    s += R(510, y - 200, 16, 200, "#a7adb3", 1.6) + R(-40, y - 210, 150, 120, "#e9dfc6", 1.4, 4);
    if (n >= 0) s += circle(70, y - 150, 26, BONE, false, 2) + T(ar(n), 70, y - 140, 28, INK, 800);
    s += line(160, y + 60, 197, y + 60, INK, 3) + line(443, y + 60, 480, y + 60, INK, 3);
  }
  s += R(197, y0, 10, y1 - y0, STEEL, 1.6) + R(433, y0, 10, y1 - y0, STEEL, 1.6);
  if (o.railMove != null) for (var j = 0; j < 40; j++) { var yy = wrap(j * 60 + o.railMove, y0, y1); s += line(199, yy, 205, yy, INK, 1, ' opacity=".35"') + line(435, yy, 441, yy, INK, 1, ' opacity=".35"'); }
  return s;
}

// ── ركاب حقيقيين (من قدام): زيزو، والست، وفكري، وست محجبة ──
var PASS = [
  { shirt: "#4f7aa0", pants: "#3d4a5c", hair: "short" },                                   // زيزو: شعر غامق قصير، قميص أزرق، بنطلون كحلي
  { dress: "#d4a23a", sleeve: "#4f7aa0", hair: "bun", ear: true },                          // الست: شعر مرفوع، فستان مسطردة بأكمام زرقا وحلق برتقالي
  { shirt: "#5b7fa3", pants: "#6b6458", hair: "messy", glasses: true, pencil: true },        // فكري: شعر منكوش، نضارة مدورة، قلم ورا ودنه
  { shirt: "#8a5a6a", pants: "#2f343c", hair: "hijab", skirt: "#4a4f5a" }                   // ست محجبة
];
function passenger(x, y, s, t, o) {
  var g = "", sk = SKIN, sw = Math.sin(t * 1.6 + x) * 2, blink = (t * 0.7 + hash(x)) % 3 < 0.08;
  // رجلين وجزمة
  if (o.dress) { g += line(-7, -46, -7, -6, INK, 8) + line(7, -46, 7, -6, INK, 8) + line(-7, -46, -7, -6, sk, 5.4) + line(7, -46, 7, -6, sk, 5.4); }
  else { g += R(-15, -88, 14, 84, o.skirt || o.pants, 1.8, 3) + R(1, -88, 14, 84, o.skirt || o.pants, 1.8, 3); if (o.skirt) g += shape("M-17 -92 L17 -92 L20 -6 L-20 -6 Z", o.skirt, true, 1.8); }
  g += '<ellipse cx="-9" cy="-3" rx="10" ry="5" fill="#1f1c1a"/><ellipse cx="9" cy="-3" rx="10" ry="5" fill="#1f1c1a"/>';
  // الجسم
  if (o.dress) g += shape("M-20 -150 C-24 -120 -22 -100 -16 -92 L-26 -44 L26 -44 L16 -92 C22 -100 24 -120 20 -150 C8 -156 -8 -156 -20 -150 Z", o.dress, true, 1.8);
  else g += shape("M-22 -150 C-24 -120 -20 -100 -17 -86 L17 -86 C20 -100 24 -120 22 -150 C8 -156 -8 -156 -22 -150 Z", o.shirt, true, 1.8) + R(-17, -90, 34, 5, "#2a2622", 0, 1);
  if (!o.dress && o.hair !== "hijab") g += '<path d="M-7 -153 L0 -142 L7 -153" stroke="' + INK + '" stroke-width="1.6" fill="#f1ece0"/>' + line(0, -142, 0, -96, INK, 1, ' opacity=".5"');
  // الدراعين
  var sl = o.sleeve || o.shirt || o.dress;
  [-1, 1].forEach(function (k) { var hx = k * (27 + Math.abs(sw) * 0.3), hy = -86 + (k > 0 ? sw : -sw) * 0.4; g += '<path d="M' + (k * 21) + ' -148 Q' + f(k * 30) + ' -120 ' + f(hx) + ' ' + f(hy - 6) + '" stroke="' + INK + '" stroke-width="12.5" fill="none" stroke-linecap="round"/><path d="M' + (k * 21) + ' -148 Q' + f(k * 30) + ' -120 ' + f(hx) + ' ' + f(hy - 6) + '" stroke="' + sl + '" stroke-width="9.5" fill="none" stroke-linecap="round"/>' + circle(hx, hy, 5.2, sk, false, 1.4); });
  // الرقبة والراس
  g += R(-5, -160, 10, 10, sk, 1.4);
  if (o.hair === "hijab") g += shape("M-18 -168 C-20 -196 20 -196 18 -168 C20 -156 14 -146 0 -144 C-14 -146 -20 -156 -18 -168 Z", "#c97a8a", true, 1.8);
  g += '<ellipse cx="0" cy="-174" rx="13" ry="15" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (o.hair !== "hijab") g += '<ellipse cx="-13" cy="-173" rx="3" ry="4.5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="13" cy="-173" rx="3" ry="4.5" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.2"/>';
  if (o.hair === "short") g += '<path d="M-13.5 -176 C-15 -192 15 -194 13.5 -176 C10 -184 -6 -186 -13.5 -176 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.2"/>';
  if (o.hair === "messy") g += '<path d="M-14 -175 L-17 -184 L-11 -186 L-12 -194 L-4 -190 L0 -197 L5 -190 L12 -194 L11 -186 L17 -184 L14 -175 C8 -184 -8 -184 -14 -175 Z" fill="#5a3d2b" stroke="' + INK + '" stroke-width="1.2"/>';
  if (o.hair === "bun") g += circle(0, -194, 7, "#2b211c", false, 1.2) + '<path d="M-13.5 -172 C-16 -194 16 -194 13.5 -172 C9 -184 -9 -184 -13.5 -172 Z" fill="#2b211c" stroke="' + INK + '" stroke-width="1.2"/>';
  if (o.hair === "hijab") g += '<path d="M-13 -178 C-12 -190 12 -190 13 -178" stroke="#c97a8a" stroke-width="5" fill="none"/>';
  // الوش
  g += line(-8, -180, -3, -181, INK, 1.4) + line(3, -181, 8, -180, INK, 1.4);
  g += blink ? line(-7.5, -175, -3.5, -175, INK, 1.4) + line(3.5, -175, 7.5, -175, INK, 1.4) : circle(-5.5, -175, 1.7, INK, false, 0) + circle(5.5, -175, 1.7, INK, false, 0);
  g += '<path d="M0 -173 L-1.5 -167 L1 -167" stroke="' + INK + '" stroke-width="1.1" fill="none"/><path d="M-4 -163 Q0 -161 4 -163" stroke="' + INK + '" stroke-width="1.3" fill="none"/>';
  if (o.glasses) g += circle(-5.5, -175, 4.5, "none", false, 1.3) + circle(5.5, -175, 4.5, "none", false, 1.3) + line(-1, -175, 1, -175, INK, 1.2);
  if (o.pencil) g += line(10, -186, 18, -168, "#e0a23a", 2.6);
  if (o.ear) g += circle(-13, -166, 2, ORANGE, false, 0.8) + circle(13, -166, 2, ORANGE, false, 0.8);
  return G(x, y, s, g);
}
// كابينة المصعد (cx نص، cy نص): o.ppl عدد الركاب، o.jaw (0..1) الفكوك، o.spark شرر، o.rope = لو فيه حبل الـgovernor
function cabin(cx, cy, t, o) {
  o = o || {}; var s = "";
  s += R(cx - 112, cy - 148, 224, 18, FRAME, 2, 2) + hatchR(cx - 112, cy - 148, 224, 18);
  s += R(cx - 112, cy - 148, 12, 300, FRAME, 1.8) + R(cx + 100, cy - 148, 12, 300, FRAME, 1.8);
  s += R(cx - 100, cy - 122, 200, 244, CABIN, 2.4, 4) + R(cx - 100, cy - 122, 200, 16, "#d8cdb3", 2, 2);
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy - 104) + '" rx="60" ry="9" fill="url(#glowW)" opacity="' + f(0.7 + 0.3 * Math.sin(t * 6)) + '"/>' + line(cx - 92, cy + 20, cx + 92, cy + 20, GREY, 3);
  var n = o.ppl == null ? 2 : o.ppl, sp = n > 3 ? 44 : 56;
  for (var i = 0; i < n; i++) { var px = cx + (i - (n - 1) / 2) * sp; s += passenger(px, cy + 118, 1.0, t, PASS[i % PASS.length]); }
  s += R(cx - 124, cy + 122, 248, 20, FRAME, 2, 2) + hatchR(cx - 124, cy + 122, 248, 20);
  // مساكات على القضبان (فوق وتحت)
  [cx - 118, cx + 118].forEach(function (rx) { s += R(rx - 12, cy - 146, 24, 14, "#6b7279", 1.4, 2) + R(rx - 12, cy + 126, 24, 14, "#6b7279", 1.4, 2); });
  // جهاز الأمان: صندوق حوالين كل قضيب وفيه فكين
  var j = clamp(o.jaw || 0);
  [cx - 118, cx + 118].forEach(function (rx) {
    s += R(rx - 22, cy + 142, 44, 40, "#6b7279", 2, 3) + hatchR(rx - 22, cy + 142, 44, 40);
    var up = 16 * j, inn = 7 * j;
    s += shape("M" + f(rx - 17 + inn) + " " + f(cy + 176 - up) + " L" + f(rx - 7 + inn * 0.3) + " " + f(cy + 148 - up) + " L" + f(rx - 7 + inn * 0.3) + " " + f(cy + 176 - up) + " Z", ORANGE, false, 1.6);
    s += shape("M" + f(rx + 17 - inn) + " " + f(cy + 176 - up) + " L" + f(rx + 7 - inn * 0.3) + " " + f(cy + 148 - up) + " L" + f(rx + 7 - inn * 0.3) + " " + f(cy + 176 - up) + " Z", ORANGE, false, 1.6);
    if (o.spark) for (var k = 0; k < 10; k++) { var a = hash(k + Math.floor(t * 20) * 13) * 3.14, L0 = 14 + hash(k * 3 + Math.floor(t * 20)) * 34 * o.spark; s += line(rx, cy + 150, rx + Math.cos(a) * L0 * (k % 2 ? 1 : -1), cy + 150 + Math.sin(a) * L0, k % 3 ? "#f0a23a" : "#ffd36a", 2.2); }
  });
  // الدراع اللي بيربط حبل الـgovernor بالفكوك
  if (o.lever != null) {
    var la = o.lever * 0.5, px0 = cx + 60, py0 = cy + 160, lx = px0 + Math.cos(-la) * 112, ly = py0 + Math.sin(-la) * 112;
    s += line(cx - 118, cy + 168 - 16 * j, cx + 118, cy + 168 - 16 * j, INK, 3) + line(px0, py0, lx, ly, INK, 8) + line(px0, py0, lx, ly, o.lever > 0.05 ? ORANGE : CRD, 5) + circle(px0, py0, 6, BONE, false, 2);
  }
  return s;
}
// بكرة (sheave) بتلف: a = زاوية بالدرجات
function sheave(x, y, r, a, col) {
  var s = circle(x, y, r + 6, col || "#9aa0a6", true, 2.4) + circle(x, y, r - 6, "#b7bcc1", false, 1.4);
  for (var i = 0; i < 4; i++) { var q = a * Math.PI / 180 + i * Math.PI / 2; s += line(x, y, x + Math.cos(q) * (r - 8), y + Math.sin(q) * (r - 8), INK, 5) + line(x, y, x + Math.cos(q) * (r - 8), y + Math.sin(q) * (r - 8), "#c9cdd1", 2.4); }
  return s + circle(x, y, r * 0.2, FRAME, false, 2);
}
function motor(x, y, t, on) { var s = R(x - 50, y - 40, 100, 80, OLIVE, 2.4, 8) + hatchR(x - 50, y - 40, 100, 80); for (var i = 0; i < 5; i++) s += line(x - 36 + i * 18, y - 30, x - 36 + i * 18, y + 30, INK, 1.4, ' opacity=".5"'); if (on) for (var k = 0; k < 3; k++) { var ph = (t * 1.5 + k / 3) % 1; s += op(1 - ph, '<path d="M' + f(x + 56 + ph * 30) + ' ' + f(y - 20) + ' q8 20 0 40" stroke="' + INK + '" stroke-width="2" fill="none"/>'); } return s; }
// الثقل الموازن: برواز وجواه بلوكات
function cwt(x, y, w, h, n) { w = w || 80; h = h || 200; n = n || 6; var s = R(x - w / 2 - 6, y - h / 2 - 16, w + 12, h + 32, FRAME, 2, 3); for (var i = 0; i < n; i++) s += R(x - w / 2, y - h / 2 + i * h / n, w, h / n, CONC, 1.6) + hatchR(x - w / 2, y - h / 2 + i * h / n, w, h / n); return s; }
// المنظومة كلها: بكرة فوق، عربية شمال، ثقل يمين. dy = حركة العربية لتحت
function system(t, dy, o) {
  o = o || {}; var s = paper(), sx = 320, sy = 150, r = 80, carX = 240, cwX = 400, carY = 600 + dy, cwY = 600 - dy;
  s += R(60, 40, 520, 230, "#e6dcc4", 2.4, 6) + R(60, 250, 520, 22, SLAB, 2) + hatchR(60, 250, 520, 22);
  s += R(150, 272, 340, 760, SHAFT, 2) + R(162, 272, 6, 760, STEEL, 1) + R(312, 272, 6, 760, STEEL, 1) + R(368, 272, 6, 760, STEEL, 1) + R(432, 272, 6, 760, STEEL, 1);
  s += line(sx, sy, 470, 150, INK, 9) + motor(500, 150, t, true);
  s += ropes(carX, sy, carY - 148 * 0.62, 4, { gap: 7, w: 3.5 }) + ropes(cwX, sy, cwY - 100, 4, { gap: 7, w: 3.5 });
  s += sheave(sx, sy, r, -dy * 0.72);
  s += G(carX, carY, 0.62, cabin(0, 0, t, { ppl: o.ppl == null ? 3 : o.ppl })) + cwt(cwX, cwY, 56, 180, 6);
  return s;
}

// ── الـgovernor: بكرة وجواها أوزان بتفرد (open 0..1)، وسنّة بتقفل (lock) ──
function governor(x, y, r, a, open, lock) {
  var s = circle(x, y, r + 14, "#cfc6b2", false, 2.4);
  for (var i = 0; i < 18; i++) { var q = i / 18 * 6.283; s += '<path d="M' + f(x + Math.cos(q) * (r + 14)) + ' ' + f(y + Math.sin(q) * (r + 14)) + ' L' + f(x + Math.cos(q + 0.17) * (r + 3)) + ' ' + f(y + Math.sin(q + 0.17) * (r + 3)) + ' L' + f(x + Math.cos(q + 0.35) * (r + 14)) + ' ' + f(y + Math.sin(q + 0.35) * (r + 14)) + '" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  s += circle(x, y, r, BONE, false, 2.4) + circle(x, y, r - 10, "#e8e0cc", false, 1.4);
  var A = a * Math.PI / 180;
  for (var k = 0; k < 2; k++) {
    var b = A + k * Math.PI, sw = 0.25 + open * 0.75, len = r * (0.42 + 0.38 * sw), ex = x + Math.cos(b) * len, ey = y + Math.sin(b) * len, px = x + Math.cos(b + 1.2) * r * 0.25, py = y + Math.sin(b + 1.2) * r * 0.25;
    s += line(px, py, ex, ey, INK, 6) + line(px, py, ex, ey, FRAME, 3.6) + G(ex, ey, 1, shape("M-14 -9 H14 V9 H-14 Z", lock ? ORANGE : OLIVE, true, 1.8), (b * 57.3 + 90));
  }
  return s + circle(x, y, r * 0.14, FRAME, false, 2);
}
function dial(x, y, r, v, t) {   // عداد سرعة: v من 0 لـ1 (الأحمر بعد 0.75)
  var s = '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M' + f(x + Math.cos(Math.PI * 1.75) * r * 0.86) + ' ' + f(y + Math.sin(Math.PI * 1.75) * r * 0.86) + ' A' + f(r * 0.86) + ' ' + f(r * 0.86) + ' 0 0 1 ' + f(x + r * 0.86) + ' ' + f(y) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none"/>';
  for (var i = 0; i <= 8; i++) { var q = Math.PI + i / 8 * Math.PI; s += line(x + Math.cos(q) * r * 0.72, y + Math.sin(q) * r * 0.72, x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92, INK, 2); }
  var q2 = Math.PI + clamp(v) * Math.PI + Math.sin(t * 30) * 0.02;
  return s + line(x, y, x + Math.cos(q2) * r * 0.8, y + Math.sin(q2) * r * 0.8, INK, 4) + circle(x, y, 8, INK, false, 1);
}
// سوستة: من y (فوق) لـyB (تحت)
function spring(x, y, yB, w) { var d = "M" + f(x) + " " + f(y), n = 9, h = (yB - y) / n; for (var i = 0; i < n; i++) d += " L" + f(x + (i % 2 ? -w : w)) + " " + f(y + (i + 0.5) * h); d += " L" + f(x) + " " + f(yB); return R(x - w - 6, y - 8, w * 2 + 12, 8, FRAME, 1.6) + '<path d="' + d + '" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + STEEL + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>'; }
function oilBuffer(x, y, yB, k) { return R(x - 22, y + 50, 44, yB - y - 50, "#c9a24a", 2, 4) + hatchR(x - 22, y + 50, 44, yB - y - 50) + R(x - 9, y, 18, 60, "#c7ccd2", 1.8, 2) + R(x - 20, y - 8, 40, 10, FRAME, 1.6, 2) + op(k, '<rect x="' + f(x - 16) + '" y="' + f(yB - 26) + '" width="32" height="20" fill="' + "#7a5a20" + '" opacity=".5"/>'); }
// فرامل عربية (دسك وكاليبر)، a زاوية
function discBrake(a, clampK) { var s = circle(0, 0, 80, "#b7bcc1", true, 2.4); for (var i = 0; i < 5; i++) { var q = a * Math.PI / 180 + i * 1.2566; s += circle(Math.cos(q) * 54, Math.sin(q) * 54, 8, "#8b8f96", false, 1.4); } s += circle(0, 0, 26, FRAME, false, 2); return s + R(40 - clampK * 4, -46, 46, 92, ORANGE, 2.2, 10) + hatchR(40, -46, 46, 92); }

// ── ناس زمان ──
// شخص من الجنب: o.hat ("top" برنيطة عالية، "cap" كاب)، o.coat لون، o.arm زاوية الدراع (0 تحت، 3.1 فوق)، o.axe بلطة، o.beard دقن
function person(x, y, s, t, o) {
  o = o || {}; var b = o.still ? 0 : Math.sin(t * 2.2 + x) * 0.8, c = o.coat || COAT, g = "";
  g += '<path d="M-6 0 V-40 M6 0 V-40" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M-6 0 V-40 M6 0 V-40" stroke="#2f343c" stroke-width="7" stroke-linecap="round"/>';
  g += shape("M-15 -36 L-13 -88 C-12 -96 12 -96 13 -88 L16 -36 Z", c, true, 2);
  var arms = o.arms == null ? [o.arm || 0.15] : o.arms;
  arms.forEach(function (ang, i) { var sx = i ? -8 : 8, hx = sx + Math.sin(ang) * 34 * (i ? -1 : 1), hy = -84 + Math.cos(ang) * 34; g += line(sx, -84, hx, hy, INK, 9) + line(sx, -84, hx, hy, c, 6) + circle(hx, hy, 4.5, SKIN, false, 1.4);
    if (o.axe && !i) { var dx = Math.sin(ang), dy = Math.cos(ang); g += line(hx - dx * 6, hy - dy * 6, hx + dx * 40, hy + dy * 40, WOOD, 5) + G(hx + dx * 40, hy + dy * 40, 1, shape("M0 -4 L18 -14 L20 10 L0 4 Z", STEEL, false, 1.6), Math.atan2(dy, dx) * 57.3 - 90); } });
  g += circle(0, -106, 12, SKIN, false, 1.8);
  if (o.beard) g += shape("M-11 -104 C-10 -88 10 -88 11 -104 C6 -98 -6 -98 -11 -104 Z", "#5a3d2b", false, 1.4);
  if (o.hat === "top") g += R(-11, -140, 22, 26, HAT, 1.4, 2) + R(-17, -116, 34, 5, HAT, 1.2, 2);
  else if (o.hat === "cap") g += '<path d="M-12 -110 a12 11 0 0 1 24 0 h7 v3 h-31 z" fill="' + (o.capCol || "#6d5d4e") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  else g += '<path d="M-12 -108 a12 12 0 0 1 24 0 z" fill="' + HAIR + '"/>';
  return G(x, y + b, s, o.flip ? '<g transform="scale(-1 1)">' + g + '</g>' : g);
}
function crowd(x0, x1, y, t, cheer, n) { var s = "", cols = [COAT, "#6d5d4e", "#5b7fa3", "#7b6f5f", "#4a5a3c"]; n = n || 12; for (var i = 0; i < n; i++) { var x = x0 + (x1 - x0) * i / (n - 1) + (hash(i) - 0.5) * 20, jy = cheer ? -Math.abs(Math.sin(t * 7 + i)) * 10 * cheer : 0; s += person(x, y + (i % 2) * 26 + jy, 0.9 + hash(i + 4) * 0.2, t + i, { hat: i % 3 ? "top" : "cap", coat: cols[i % cols.length], arm: cheer ? 2.6 + Math.sin(t * 8 + i) * 0.3 : 0.15, arms: cheer && i % 2 ? [2.7, 2.7] : null }); } return s; }
// برج أوتيس (خشب) ومنصة مفتوحة عند py
function otisTower(py, t, o) {
  o = o || {}; var s = "", L = 210, Rr = 430;
  s += R(L - 16, 120, 16, 900, WOOD, 2) + hatchR(L - 16, 120, 16, 900) + R(Rr, 120, 16, 900, WOOD, 2) + hatchR(Rr, 120, 16, 900) + R(L - 30, 104, Rr - L + 60, 20, WOOD, 2.2, 2) + hatchR(L - 30, 104, Rr - L + 60, 20);
  for (var i = 0; i < 30; i++) { var y = 140 + i * 30; s += '<path d="M' + f(L) + ' ' + f(y) + ' l8 12 l-8 6 Z M' + f(Rr) + ' ' + f(y) + ' l-8 12 l8 6 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1"/>'; }
  if (!o.cut) s += rope(320, 96, py - 40, 5); else s += rope(320, 96, 96 + o.cutTop, 5) + frayed(320, 96 + o.cutTop, 1) + rope(320, py - 40 - o.cutBot, py - 40, 5) + frayed(320, py - 40 - o.cutBot, -1);
  s += sheave(320, 86, 20, t * 0) + '<path d="M260 ' + f(py - 40) + ' Q320 ' + f(py - 62 + (o.springK || 0) * 14) + ' 380 ' + f(py - 40) + '" stroke="' + INK + '" stroke-width="5" fill="none"/>';
  s += R(L + 2, py - 44, Rr - L - 4, 10, FRAME, 1.6, 2) + R(L - 6, py, Rr - L + 12, 16, WOOD, 2, 2) + hatchR(L - 6, py, Rr - L + 12, 16) + line(L + 4, py - 40, L + 4, py, INK, 3) + line(Rr - 4, py - 40, Rr - 4, py, INK, 3);
  s += '<path d="M' + f(L + 4) + ' ' + f(py - 34) + ' l-10 -14 M' + f(Rr - 4) + ' ' + f(py - 34) + ' l10 -14" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>';
  return s;
}
function hall() { var s = '<rect x="-600" y="-700" width="1840" height="2600" fill="' + SEPIA + '"/><rect x="-600" y="-700" width="1840" height="2600" fill="url(#grid)" opacity=".35"/>'; for (var i = -3; i < 6; i++) s += '<path d="M' + f(i * 180 - 60) + ' 420 V120 Q' + f(i * 180 + 30) + ' 20 ' + f(i * 180 + 120) + ' 120 V420" stroke="#9a8460" stroke-width="3" fill="none"/>'; return s + '<rect x="-600" y="900" width="1840" height="900" fill="#cdb58a"/>' + line(-600, 900, 1240, 900, INK, 2.6); }
function tower(x, yB, w, h, t, k, ph) { var hh = h * k; if (hh < 4) return ""; var s = R(x, yB - hh, w, hh, "#d8cbb0", 2) + hatchR(x, yB - hh, w, hh); for (var yy = yB - 30; yy > yB - hh + 10; yy -= 34) for (var xx = x + 12; xx < x + w - 20; xx += 30) s += R(xx, yy - 14, 14, 18, hash(xx * 3 + yy) > 0.7 ? "#f0d58a" : "#a9b6bf", 1, 1); var sx = x + w / 2 - 9; s += R(sx, yB - hh + 8, 18, hh - 8, SHAFT, 1.4); var cy = yB - 20 - ((Math.sin(t * 0.8 + ph) + 1) / 2) * (hh - 50); return s + R(sx + 2, cy - 18, 14, 20, ORANGE, 1.4, 2); }

// ════════════════ المشاهد ════════════════
// 0: لو كابل المصعد اتقطع… هل المصعد هيقع؟ (كابل واحد بيتنسل)
shot(0, camMove([320, 560, 1.0], [320, 470, 1.12]), function (u, d, t) {
  var cy = 620, s = shaft(t * 60) + cabin(320, cy, t, { ppl: 2 });
  var fr = ease((u - 0.9) / 0.8), sh = fr * Math.sin(t * 40) * 3;
  s += rope(320 + sh, -700, 300 - fr * 6, 9) + rope(320 + sh, 300 + fr * 10, cy - 148, 9);
  if (fr > 0) s += frayed(320 + sh, 300 - fr * 6, 1) + frayed(320 + sh, 300 + fr * 10, -1) + ring(320, 302, 46, t, fr);
  return s + qMark(500, 300, (u - 1.8) / 0.5, t);
});
// 1: المصعد مش متعلق في كابل واحد
shot(1, camMove([320, 420, 1.35], [320, 450, 1.2]), function (u, d, t) {
  var cy = 620, s = shaft(t * 30) + cabin(320, cy, t, { ppl: 2 }), k = ease((u - 1.3) / 0.9);
  if (k <= 0) s += rope(320, -700, cy - 148, 9); else s += ropes(320, -700, cy - 148, 6, { gap: 11 * k + 0.1 });
  return s + op(1 - k, crossMark(320, 360, 1.3, (u - 0.4) / 0.4));
});
// 2: من أربع لتمن حبال، وكل حبل لوحده يشيل المصعد مليان
shot(2, camMove([320, 480, 1.15], [320, 520, 1.0]), function (u, d, t) {
  var cy = 640, n = 4 + Math.min(4, Math.floor(clamp((u - 0.4) / 2.2) * 5)), hl = u > 3.4, s = shaft(t * 30) + cabin(320, cy, t, { ppl: hl ? 4 : 2 });
  s += ropes(320, -700, cy - 148, n, { gap: 11, hl: hl ? 0 : -1, dim: hl });
  s += numBox(ar(n) + " حبال", 320, 300, (u - 0.4) / 0.4, 26);
  if (hl) s += label(320 - 11 * (n - 1) / 2, 380, 120, 260, "حبل واحد", ORANGE, ease((u - 3.6) / 0.6), 20) + numBox("يشيله لوحده", 320, 920, (u - 4.2) / 0.4, 22);
  return s;
});
// 3: حبل واحد ماسك المصعد، والناس جواه بتزيد لحد عشر أضعاف
var SHIRTS = ["#4f7aa0", "#d4a23a", "#5b7fa3", "#8a5a6a", "#6b7d3c", "#c4532c", "#7b6f5f", "#3d4a5c", "#a35d3c", "#46698a"];
shot(3, camMove([320, 560, 1.3], [320, 540, 1.18]), function (u, d, t) {
  var cy = 620, g = clamp((u - 0.3) / 2.5), mult = 1 + Math.floor(g * 9 + 0.001), n = mult * 4, s = shaft(t * 20) + cabin(320, cy, t, { ppl: 0 });
  // الناس: الصف اللي قدام ٤، والباقي بيتزاحم وراهم في صفوف بتطلع لفوق
  var id = "cab" + (++CLIPN), crowdS = "";
  for (var k = n - 1; k >= 4; k--) {
    var r = 1 + Math.floor((k - 4) / 6), c = (k - 4) % 6, appear = pop(clamp((g * 36 - (k - 4)) / 2));
    if (appear <= 0) continue;
    var o = PASS[(k + r) % 4], q = {}; for (var key in o) q[key] = o[key];
    if (q.shirt) q.shirt = SHIRTS[(k * 3) % SHIRTS.length]; if (q.dress) q.dress = SHIRTS[(k * 7 + 1) % SHIRTS.length];
    var px = 320 - 80 + c * 32 + (r % 2 ? 16 : 0) + (hash(k) - 0.5) * 8, py = cy + 118 - r * 16;
    crowdS += op(0.55 + 0.45 * (1 - r / 7), passenger(px, py, (1 - r * 0.05) * appear, t + k, q));
  }
  for (var i = 0; i < 4; i++) crowdS += passenger(320 + (i - 1.5) * 44, cy + 118, 1, t, PASS[i]);
  s += '<clipPath id="' + id + '"><rect x="221" y="' + (cy - 106) + '" width="198" height="226"/></clipPath><g clip-path="url(#' + id + ')">' + crowdS + '</g>';
  // الحبل الواحد: بيتشد ويترعش شوية كل ما الحمل يزيد
  var sh = Math.sin(t * 35) * 1.2 * g;
  s += rope(320 + sh, -700, cy - 148, 7, ORANGE) + label(320, 360, 130, 300, "حبل واحد", ORANGE, ease((u - 0.2) / 0.5), 22);
  var pz = mult >= 10 ? 1 + 0.06 * Math.sin(t * 8) : 1;
  return s + op(ease((u - 0.3) / 0.3), T("الركاب", 320, 850, 28, INK, 800)) + G(320, 905, pz, numBox("×" + ar(mult), 0, 0, (u - 0.3) / 0.3, 32));
});
// 4: البكرة فوق، والثقل الموازن في الناحية التانية
shot(4, camMove([320, 300, 1.5], [320, 520, 1.12]), function (u, d, t) {
  var dy = 140 * Math.sin(t * 0.7), s = system(t, dy);
  s += label(320, 70, 150, 40, "بكرة", OLIVE, ease((u - 0.6) / 0.6), 22);
  return s + label(400, 600 - dy, 540, 820, "الثقل الموازن", OLIVE, ease((u - 2.6) / 0.6), 21);
});
// 5: الثقل وزنه قد المصعد + نص الحمولة، فالموتور بيشيل الفرق
shot(5, camMove([330, 600, 1.15], [360, 500, 1.2]), function (u, d, t) {
  var dy = 140 * Math.sin(t * 0.7), s = system(t, dy, { ppl: 2 });
  s += numBox("مصعد + ½ حمولة", 420, 900, (u - 0.5) / 0.4, 18) + arrow(420, 860, 400, 720 - dy, INK, 2.4, ease((u - 0.8) / 0.4));
  s += ring(500, 150, 70, t, ease((u - 3.2) / 0.6)) + label(500, 210, 470, 330, "الفرق بس", ORANGE, ease((u - 3.6) / 0.6), 22);
  return s;
});
// 6: نفترض المستحيل: الحبال كلها اتقطعت
shot(6, camMove([320, 470, 1.05], [320, 560, 1.0]), function (u, d, t) {
  var cutU = 1.2, fu = Math.max(0, u - cutU), fall = 90 * fu * fu, cy = 600 + Math.min(fall, 80), s = shaft(-fall * 2.5) + cabin(320 + (fu > 0 ? Math.sin(t * 50) * 2 : 0), cy, t, { ppl: 2 });
  if (u < cutU) s += ropes(320, -700, cy - 148, 6, { gap: 11 });
  else { var top = 260 - Math.min(160, fu * 400); s += ropes(320, -700, top, 6, { gap: 11 }) + ropes(320, cy - 148 - Math.max(30, 150 - fu * 60), cy - 148, 6, { gap: 11 }); for (var i = 0; i < 6; i++) s += frayed(320 + (i - 2.5) * 11, cy - 148 - Math.max(30, 150 - fu * 60), -1); for (var j = 0; j < 8; j++) { var yy = wrap(j * 120 - fall * 6, 0, 1000); s += op(clamp(fu * 3), line(560, yy, 560, yy + 70, GREY, 3) + line(80, yy + 40, 80, yy + 110, GREY, 3)); } }
  var flash = clamp(1 - Math.abs(u - cutU) / 0.15);
  if (flash > 0) s += '<path d="M240 260 L300 240 L280 280 L360 250 L340 290 L410 270" stroke="' + ORANGE + '" stroke-width="' + f(8 * flash) + '" fill="none"/>';
  return s + bubble(500, 330, (u - 1.6) / 0.4, circle(0, 0, 50, ORANGE, false, 3) + T("!", 0, 30, 84, "#fff", 900));
});
// 7: حارس مستخبي فوق في أوضة الماكينة: الـgovernor
shot(7, camMove([320, 420, 0.95], [430, 400, 1.5]), function (u, d, t) {
  var s = paper() + R(40, 180, 560, 360, "#e6dcc4", 2.6, 8) + R(40, 520, 560, 24, SLAB, 2) + hatchR(40, 520, 560, 24) + T("أوضة الماكينة", 320, 230, 26, GREY, 800);
  s += sheave(200, 420, 70, t * 80) + motor(200, 300, t, true) + line(160, 470, 160, 1100, ROPE, 6) + line(240, 470, 240, 1100, ROPE, 6);
  s += governor(440, 420, 46, t * 160, 0.2, false) + line(394, 420, 394, 1100, ROPE, 3) + line(486, 420, 486, 1100, ROPE, 3);
  var blink = Math.sin(t * 10) > 0;
  s += circle(530, 340, 9, blink ? "#e0503a" : "#7a2a20", false, 1.6) + (blink ? '<circle cx="530" cy="340" r="22" fill="url(#glowO)"/>' : "");
  s += ring(440, 420, 70, t, ease((u - 1.0) / 0.8));
  return s + op(ease((u - 1.6) / 0.5), T("governor", 440, 335, 30, BLUE, 800));
});
// 8: بكرة صغيرة متوصلة بالمصعد بحبل لوحدها، وبتلف بنفس سرعته
shot(8, camMove([340, 420, 1.15], [340, 560, 1.1]), function (u, d, t) {
  var mv = u * 70, cy = 520 + Math.sin(t * 0.6) * 20, s = paper() + R(150, 120, 440, 900, SHAFT, 2);
  s += governor(420, 170, 46, mv * 1.2, 0.2, false) + circle(420, 930, 32, "#b7bcc1", true, 2);
  var dash = ' stroke-dasharray="14 10" stroke-dashoffset="' + f(-mv) + '"';
  s += line(374, 170, 374, 930, ROPE, 4) + line(374, 170, 374, 930, "#fff", 2, dash) + line(466, 170, 466, 930, ROPE, 4) + line(466, 170, 466, 930, "#fff", 2, dash.replace("-", ""));
  s += G(250, cy, 0.6, cabin(0, 0, t, { ppl: 1 })) + line(320, cy + 50, 374, cy + 50, INK, 6) + circle(374, cy + 50, 6, ORANGE, false, 2);
  s += label(420, 120, 250, 250, "بكرة صغيرة", OLIVE, ease((u - 0.4) / 0.5), 20) + label(466, 600, 560, 470, "حبل لوحده", OLIVE, ease((u - 2.0) / 0.5), 18);
  var k = ease((u - 3.4) / 0.5);
  s += op(k, arrow(205, 760, 205, 860, BLUE, 4, 1) + arrow(520, 100, 540, 160, BLUE, 4, 1)) + numBox("نفس السرعة", 320, 860, (u - 3.6) / 0.4, 20);
  return s;
});
// 9: لما المصعد يسرع زيادة، الأوزان بتفرد والبكرة بتقفل
shot(9, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var L0 = 3.2, uu = Math.min(u, L0), a = 120 * uu + 70 * Math.pow(Math.max(0, uu - 1), 2), v = clamp(0.35 + Math.max(0, uu - 1) * 0.3), open = clamp((v - 0.35) / 0.55), lock = u >= L0;
  var s = paper() + governor(320, 420, 170, a, open, lock) + dial(320, 870, 120, v, t);
  if (lock) { s += ring(320, 420, 210, t, ease((u - L0) / 0.4)) + bubble(500, 220, (u - L0) / 0.3, R(-70, -34, 140, 60, ORANGE, 2.4, 10) + T("قفلت!", 0, 10, 30, "#fff", 900)); }
  return s + op(ease((u - 0.3) / 0.5), T("السرعة", 320, 935, 26, GREY, 800));
});
// 10: القفلة بتشد دراع تحت المصعد يطلّع فكوك صلب
shot(10, camMove([320, 520, 1.25], [320, 700, 1.5]), function (u, d, t) {
  var j = ease((u - 0.9) / 0.9), lv = ease((u - 0.3) / 0.7), cy = 470, s = shaft(0, { railMove: t * 120 * (1 - j * 0.6) }) + cabin(320, cy, t, { ppl: 2, jaw: j, lever: lv });
  s += line(492, -700, 492, cy + 160 - lv * 50, ROPE, 4) + line(492, cy + 160 - lv * 50, 432, cy + 160 - lv * 50, ROPE, 4);
  s += label(420, 630 - lv * 28, 470, 800, "دراع", OLIVE, ease((u - 0.4) / 0.5), 22);
  return s + label(202, 625, 120, 780, "فكوك صلب", ORANGE, ease((u - 1.3) / 0.5), 22);
});
// 11: الفكوك بتعض في القضبان، زي فرامل العربية
shot(11, camMove([230, 640, 1.5], [320, 560, 1.0]), function (u, d, t) {
  var stop = clamp(u / 4.0), sp = 1 - ease(stop), cy = 470, s = shaft(0, { railMove: t * 200 * sp }) + cabin(320, cy, t, { ppl: 2, jaw: 1, spark: sp > 0.05 ? sp : 0, lever: 1 });
  s += label(202, 655, 70, 820, "القضبان", OLIVE, ease((u - 0.4) / 0.5), 22);
  var k = (u - 2.4) / 0.5;
  s += inset(430, 320, 105, discBrake(t * 400 * sp, ease((u - 2.8) / 0.5)), k) + op(ease(k), T("فرامل عربية", 430, 465, 26, INK, 800));
  return s;
});
// 12: المصعد بيقف خلال كام متر بس
shot(12, camMove([320, 500, 0.88], [320, 520, 0.92]), function (u, d, t) {
  var k = outQ(u / 1.4), cy = 300 + 260 * k, s = shaft(0, { railMove: (1 - k) * t * 160 }) + cabin(320, cy, t, { ppl: 2, jaw: 1, spark: 1 - k, lever: 1 });
  s += line(580, 160, 580, 160 + 260 * k, BLUE, 4) + line(565, 160, 595, 160, BLUE, 4) + (k > 0.98 ? line(565, 420, 595, 420, BLUE, 4) : "");
  return s + numBox("كام متر", 320, 990, (u - 0.6) / 0.4, 24);
});
// 13: سوست ومخمدات زيت في قاع البير
shot(13, camMove([320, 600, 0.98], [320, 700, 1.1]), function (u, d, t) {
  var floor = 980, hit = 1.6, cyFree = 360 + 330 * outQ(u / hit), comp = u > hit ? 26 * Math.sin(Math.min(Math.PI, (u - hit) * 3)) * Math.exp(-(u - hit) * 1.2) + 8 : 0, cy = u < hit ? cyFree : 690 + comp;
  var s = shaft(0) + '<rect x="-600" y="' + floor + '" width="1840" height="900" fill="' + CONC + '"/>' + hatchR(-600, floor, 1840, 900) + line(-600, floor, 1240, floor, INK, 3);
  var top = cy + 182 + 6;
  s += spring(260, Math.max(top, 880), floor, 18) + oilBuffer(380, Math.max(top, 860), floor, clamp(comp / 20));
  s += cabin(320, cy, t, { ppl: 2 });
  s += label(260, 930, 130, 820, "سوست", OLIVE, ease((u - 0.6) / 0.5), 22) + label(380, 940, 560, 860, "مخمد زيت", OLIVE, ease((u - 1.8) / 0.5), 21);
  return s;
});
// 14: الفكرة عمرها أكتر من ١٧٠ سنة
shot(14, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var k = ease((u - 0.2) / 1.6), y = Math.round(2026 - 172 * k), s = paper() + op(k * 0.85, '<rect x="-600" y="-700" width="1840" height="2600" fill="' + SEPIA + '"/>');
  for (var i = 0; i < 3; i++) s += G(320 + (i - 1) * 8, 470 - i * 6, 1, R(-110, -120, 220, 240, BONE, 2, 8), (i - 1) * 4);
  s += calPage(320, 470, ar(y), 1) + numBox("+١٧٠ سنة", 320, 820, (u - 1.6) / 0.4, 30);
  s += G(320, 470 + 140, 1, '<path d="M-60 0 a60 60 0 1 0 60 -60" stroke="' + ORANGE + '" stroke-width="5" fill="none" transform="rotate(' + f(-t * 200) + ')"/>');
  return s;
});
// 15: سنة ١٨٥٤، أوتيس على مصعد مفتوح قدام الناس في نيويورك
shot(15, camMove([320, 760, 1.05], [330, 420, 1.3]), function (u, d, t) {
  var py = 440, s = hall() + otisTower(py, t) + person(320, py, 1.25, t, { hat: "top", beard: true, arm: 0.3 });
  s += crowd(-40, 680, 1000, t, 0, 12);
  s += numBox("نيويورك ١٨٥٤", 320, 150, (u - 0.6) / 0.4, 26);
  return s + label(335, py - 110, 470, 560, "إلايشا أوتيس", ORANGE, ease((u - 2.2) / 0.6), 22);
});
// 16: أمر مساعده يقطع الحبل الوحيد بالبلطة
STILL[16] = true;
shot(16, function () { return [350, 330, 1.3]; }, function (u, d, t) {   // كاميرا ثابتة والمساعد واقف مكانه، الدراع بس اللي بيتحرك
  var py = 440, hit = 2.0, sw = u < hit ? lerp(0.6, 3.0, ease((u - 0.3) / 1.2)) : lerp(3.0, 1.2, ease((u - hit) / 0.2)), cut = u > hit + 0.15;
  var s = hall() + otisTower(py, t, cut ? { cut: true, cutTop: 60 + Math.min(40, (u - hit) * 200), cutBot: 50 } : {}) + person(320, py, 1.25, t, { hat: "top", beard: true, arm: 0.3 });
  s += R(370, 300, 220, 14, WOOD, 2) + hatchR(370, 300, 220, 14) + person(410, 300, 1.15, 0, { hat: "cap", coat: "#6d5d4e", arm: sw, axe: true, flip: true, still: true });
  if (cut) s += ring(320, 160, 40, t, ease((u - hit) / 0.3)) + bubble(220, 170, (u - hit) / 0.2, '<path d="M-30 -30 L-6 -4 L-20 0 L20 30" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>');
  return s + crowd(-40, 680, 1000, t, 0, 12);
});
// 17: نزل كام سنتي ووقف: كله أمان يا سادة
shot(17, camMove([320, 420, 1.2], [320, 560, 0.98]), function (u, d, t) {
  var drop = 18 * outQ(u / 0.4), py = 440 + drop, s = hall() + otisTower(py, t, { cut: true, cutTop: 100, cutBot: 50, springK: 1 }) + person(320, py, 1.25, t, { hat: "top", beard: true, arms: [2.4 + Math.sin(t * 3) * 0.1, 2.4] });
  var tooth = '<rect x="-60" y="-80" width="120" height="160" fill="' + SEPIA + '"/>' + R(-20, -80, 40, 160, WOOD, 2) + hatchR(-20, -80, 40, 160);
  for (var i = 0; i < 5; i++) tooth += '<path d="M20 ' + f(-70 + i * 34) + ' l20 24 l-20 8 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="1.4"/>';
  tooth += R(30, -10, 40, 14, ORANGE, 2, 2);
  s += inset(500, 620, 85, tooth, (u - 0.6) / 0.4);
  s += bubble(440, 220, (u - 1.0) / 0.4, R(-150, -40, 300, 74, BONE, 2.4, 14) + '<path d="M-60 34 L-90 70 L-30 34" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(-58, 31, 30, 5, BONE, 0) + T("كله أمان يا سادة!", 0, 10, 30, INK, 900));
  return s + crowd(-40, 680, 1000, t, ease((u - 1.4) / 0.4), 12);
});
// 18: من ساعتها الناس بقت تطلع الأدوار العالية: ناطحات السحاب
shot(18, camMove([320, 700, 1.0], [320, 420, 0.9]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="960" width="1840" height="900" fill="#cdc4ae"/>' + line(-600, 960, 1240, 960, INK, 3), H = [380, 620, 820, 540, 700, 460], X = [-20, 90, 220, 360, 470, 590], W = [100, 120, 130, 100, 110, 90];
  for (var i = 0; i < H.length; i++) s += tower(X[i], 960, W[i], H[i], t, ease((u - 0.2 - i * 0.35) / 1.4), i);
  s += sunS(540, 60, 30, t);
  return s + numBox("ناطحات سحاب", 320, 1010, (u - 3.0) / 0.4, 24);
});
