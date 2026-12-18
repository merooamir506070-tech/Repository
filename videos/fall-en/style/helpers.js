/* ستايل السكتش («الرسم الهندسي»): ورق كريمي بمربعات، رسم مسطّح بخطوط رفيعة وتظليل مايل، وأسماء الأجزاء بخطوط إشارة.
   اللوحة (المشهد) عمودية: 640 عرض × 800 طول. كل دالة بترجع نص SVG. الشرح في API.md. */

// ── أدوات ────────────────────────────────────────────────
var LN = window.TIMING.lines;
function L(i) { return i >= LN.length ? window.TIMING.duration + 1.5 : LN[i].start; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function lerp(a, b, k) { return a + (b - a) * k; }
function pop(u) { if (u <= 0) return 0; if (u < 0.22) return 1.12 * ease(u / 0.22); if (u < 0.36) return lerp(1.12, 1, (u - 0.22) / 0.14); return 1; }
function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function f(n) { return (+n).toFixed(1); }
// الألوان: حبر، ورق، برتقالي (فعل أو خطر)، أزهر (مصطلح علمي)، زيتوني (اسم جزء)، رمادي فاتح، جلد، عضم
var INK = "#2a2622", PAPER = "#ede4cf", ORANGE = "#c4532c", BLUE = "#46698a", OLIVE = "#6b7d3c", PUTTY = "#cdc9bb", SKIN = "#d9a184", BONE = "#f4efe0", GREY = "#8a8070";
var CLIPN = 0;

// ── خلفيات ───────────────────────────────────────────────
function paper() { return '<rect x="-600" y="-600" width="1840" height="2000" fill="' + PAPER + '"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)"/>'; }
function dark(col) { return '<rect x="-600" y="-600" width="1840" height="2000" fill="' + (col || "#141414") + '"/>'; }   // لوحة "صورة" سودا

// ── أشكال أساسية ─────────────────────────────────────────
// مستطيل بخط: (x, y, w, h, لون, سُمك الخط, تدوير الحواف)
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
// شكل (مسار SVG) بلون + تظليل مايل فوقه
function shape(d, fill, hatched, sw) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"/>' + (hatched ? '<path d="' + d + '" fill="url(#hatch)"/>' : ""); }
function circle(x, y, r, fill, hatched, sw) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || 2) + '"/>' + (hatched ? '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#hatch)"/>' : ""); }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Inter, Noto Sans Arabic;fill:' + (col || INK) + '">' + text + '</text>'; }

// ── علامات الشرح ─────────────────────────────────────────
// اسم جزء بخط إشارة: نقطة على الجزء (px,py)، خط لـ(lx,ly)، والكلام بعده. k من 0 لـ1 بيرسمه (مثلاً ease((u - 0.5) / 0.8))
function label(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; col = col || INK; sz = (sz || 21) * 1.45;
  var ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), left = lx < px, tw = text.length * sz * 0.5, tx = lx + (left ? -8 : 8), ty = ly + sz * 0.35;
  if (!left && lx + tw > 630) { left = true; tx = lx; ty = ly - 10; } else if (left && lx - tw < 10) { left = false; tx = lx; ty = ly - 10; }
  var s = '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="4" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (k > 0.55) s += '<g opacity="' + f(clamp((k - 0.55) / 0.3)) + '">' + T(text, tx, ty, sz, col, 700, left ? "start" : "end") + '</g>';
  return s;
}
function callout(n, x, y, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><circle r="15" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(n, 0, 6, 16, INK, 700) + '</g>'; }   // دايرة برقم ① ② ③
function crossMark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (s || 1)) + ')"><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="' + ORANGE + '" stroke-width="13" stroke-linecap="round"/></g>'; }   // ✗ كبيرة لفكرة غلط
function ring(x, y, r, t, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var c = 2 * Math.PI * r; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + Math.sin(t * 4) * 2) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="' + f(c * k) + ' ' + f(c) + '" transform="rotate(-90 ' + f(x) + ' ' + f(y) + ')"/>'; }   // دايرة حمرا بتترسم حوالين حاجة
function numBox(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.62 + 24; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Inter, Noto Sans Arabic;fill:#fff;direction:ltr">' + text + '</text></g>'; }   // رقم في بوكس غامق
// موجة/شعاع متموّج من (x1,y1) لـ(x2,y2). p لحد فين اترسمت
function waveRay(x1, y1, x2, y2, t, col, a, wl, p, sw) {
  p = clamp(p == null ? 1 : p); if (p <= 0) return ""; var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, d = "";
  for (var s = 0; s <= len * p; s += 4) { var o = Math.sin(s / (wl || 22) * Math.PI * 2 - t * 9) * (a || 7); d += (s ? " L" : "M") + f(x1 + ux * s - uy * o) + " " + f(y1 + uy * s + ux * o); }
  return '<path d="' + d + '" stroke="' + (col || BLUE) + '" stroke-width="' + (sw || 3) + '" fill="none" stroke-linecap="round"/>';
}
function arrow(x1, y1, x2, y2, col, w, p) {
  p = clamp(p == null ? 1 : p); if (p <= 0) return ""; var xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), a = Math.atan2(ye - y1, xe - x1), h = (w || 3) * 3.2;
  return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(xe - Math.cos(a) * h * 0.6) + ' ' + f(ye - Math.sin(a) * h * 0.6) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/><path d="M' + f(xe) + ' ' + f(ye) + ' L' + f(xe - Math.cos(a - 0.45) * h) + ' ' + f(ye - Math.sin(a - 0.45) * h) + ' L' + f(xe - Math.cos(a + 0.45) * h) + ' ' + f(ye - Math.sin(a + 0.45) * h) + ' Z" fill="' + (col || INK) + '"/>';
}
function arrows(t, x1, y1, x2, y2, n, col, spread) {   // حزمة أسهم رفيعة ماشية (طاقة، هوا، حرارة)
  var s = "", dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len; n = n || 5; spread = spread || 60;
  for (var i = 0; i < n; i++) { var o = (i / (n - 1) - 0.5) * spread, u = ((t * 0.7 + hash(i)) % 1); s += arrow(x1 + nx * o, y1 + ny * o, x1 + nx * o + dx * (0.3 + 0.7 * u), y1 + ny * o + dy * (0.3 + 0.7 * u), col || ORANGE, 2, 1); }
  return s;
}
function dots(t, x, y, w, h, n, col, sp) {   // جزيئات صغيرة بتتحرك
  var s = ""; n = n || 30;
  for (var i = 0; i < n; i++) { var px = x + ((hash(i) * w + t * (sp || 20) * (hash(i + 3) - 0.3)) % w + w) % w, py = y + hash(i + 7) * h + Math.sin(t * 2 + i) * 5; s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(2.5 + hash(i + 2) * 2) + '" fill="' + (col || BLUE) + '"/>'; }
  return s;
}
// دايرة تكبير لتفصيلة: inner مرسوم حوالين (0,0)
function inset(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "in" + (++CLIPN); return '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ')"><clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="' + PAPER + '"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>'; }

// ── أشكال جاهزة ───────────────────────────────────────────
function figure(x, y, s, t, col) {   // شخص بشكل بسيط (من غير وش كرتوني)
  s = s || 1; col = col || PUTTY; var b = Math.sin(t * 2.4) * 1.5;
  return '<g transform="translate(' + f(x) + ' ' + f(y + b) + ') scale(' + s + ')">' + circle(0, -150, 24, SKIN) + shape("M-34 -118 C-40 -60 -36 -20 -30 0 H30 C36 -20 40 -60 34 -118 C20 -126 -20 -126 -34 -118 Z", col, true) + '</g>';
}
function lamp(x, y, t, on, s) { s = s || 1; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + (on ? '<circle cy="-10" r="' + f(60 + Math.sin(t * 5) * 4) + '" fill="url(#glowW)"/>' : "") + circle(0, -10, 26, on ? "#fff3c8" : BONE) + R(-12, 14, 24, 20, PUTTY, 2) + '</g>'; }
function gearS(x, y, r, t, sp, col, teeth) {
  teeth = teeth || 10; var a = t * (sp || 1) * 57.3, d = "";
  for (var i = 0; i < teeth * 2; i++) { var ang = i / (teeth * 2) * 6.283, rr = i % 2 ? r : r * 1.18; d += (i ? " L" : "M") + f(Math.cos(ang) * rr) + " " + f(Math.sin(ang) * rr); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')">' + shape(d + " Z", col || PUTTY, true) + circle(0, 0, r * 0.3, PAPER) + '</g>';
}
function sunS(x, y, r, t) { var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 2.2) + '" fill="url(#glowO)" opacity=".6"/>'; for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283 + t * 0.3; s += '<path d="M' + f(x + Math.cos(a) * r * 1.25) + ' ' + f(y + Math.sin(a) * r * 1.25) + ' L' + f(x + Math.cos(a) * r * 1.6) + ' ' + f(y + Math.sin(a) * r * 1.6) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>'; } return s + circle(x, y, r, "#f2c26a", true); }
function globe(x, y, r, t) { var off = (t * 10) % (r * 2), land = ""; for (var i = -1; i < 3; i++) { var cx = -r + i * r * 1.1 + off; land += '<path d="M' + f(cx) + ' ' + f(-r * 0.3) + ' c' + f(r * 0.2) + ' ' + f(-r * 0.3) + ' ' + f(r * 0.5) + ' ' + f(-r * 0.2) + ' ' + f(r * 0.45) + ' ' + f(r * 0.1) + ' c' + f(-r * 0.05) + ' ' + f(r * 0.4) + ' ' + f(-r * 0.4) + ' ' + f(r * 0.6) + ' ' + f(-r * 0.45) + ' ' + f(r * 0.2) + ' Z" fill="' + OLIVE + '"/>'; } var id = "gl" + (++CLIPN); return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="' + BLUE + '" opacity=".75"/><g clip-path="url(#' + id + ')">' + land + '<circle r="' + r + '" fill="url(#hatch)"/></g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>'; }

// ══ مكتبة الرافعة (بأسلوب المرجع: مقطع هندسي، ألوان هادية، خط غامق) ══════════
var CR = "#d6a24a", CRD = "#b07f2e", WALL = "#e6d8bd", SLAB = "#b9b2a4", CONC = "#c9c2b3", SHIRT = "#5b7fa3", PANTS = "#3b3f46", HAIR = "#2f2a26", TERRA = "#c8623f", SMOKE = "#8c867b";
// أعمدة حديد (مسار d) بشكل قضبان ليها حدود: خط غامق تحت ولون فوقه
function members(d, w, col) { w = w || 4; return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + (col || CR) + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
function seg(x1, y1, x2, y2) { return "M" + f(x1) + " " + f(y1) + " L" + f(x2) + " " + f(y2) + " "; }
// شبكة رأسية (قطعة صاري): من xL لـxR، ومن yT لـyB
function latV(xL, xR, yT, yB, step) { var d = seg(xL, yT, xL, yB) + seg(xR, yT, xR, yB), n = Math.max(1, Math.round((yB - yT) / (step || (xR - xL)))), h = (yB - yT) / n; for (var i = 0; i < n; i++) { d += seg(xL, yB - i * h, xR, yB - (i + 1) * h) + seg(xL, yB - (i + 1) * h, xR, yB - (i + 1) * h); } return d + seg(xL, yB, xR, yB); }
// شبكة أفقية (دراع): من x0 لـx1، الحافة الفوقانية yT والتحتانية yB
function latH(x0, x1, yT, yB, step) { var d = seg(x0, yT, x1, yT) + seg(x0, yB, x1, yB), n = Math.max(1, Math.round(Math.abs(x1 - x0) / (step || 26))), w = (x1 - x0) / n; for (var i = 0; i < n; i++) d += seg(x0 + i * w, yB, x0 + (i + 0.5) * w, yT) + seg(x0 + (i + 0.5) * w, yT, x0 + (i + 1) * w, yB); return d + seg(x1, yT, x1, yB); }
// قطعة صاري واحدة رجلها عند (x, yB) في النص
function mastSec(x, yB, w, h, col, glow) { w = w || 56; h = h || 70; var s = '<rect x="' + f(x - w / 2) + '" y="' + f(yB - h) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + (glow ? "#f3d9a0" : "#000") + '" opacity="' + (glow ? .55 : 0) + '"/>'; return s + members(latV(x - w / 2, x + w / 2, yB - h, yB, w), 3.6, col); }
function mast(x, yB, n, w, h, col) { var s = ""; for (var i = 0; i < n; i++) s += mastSec(x, yB - i * (h || 70), w, h, col); for (var j = 0; j <= n; j++) s += R(x - (w || 56) / 2 - 3, yB - j * (h || 70) - 2.5, (w || 56) + 6, 5, CRD, 1.4); return s; }
// الراس كلها فوق الصاري عند (x, y): o = {s: لفة الدراع (-1..1)، jib: طول الدراع الطويل، cj: طول الدراع القصير، tr: مكان العربية 0..1، hook: طول الحبل، load: رسم الحمل (دالة x,y)، cw: عدد البلوكات، parts: {ring, cab, cj, jib, apex} لإظهار جزء جزء}
function craneTop(x, y, o, t) {
  o = o || {}; var s1 = o.s == null ? 1 : o.s, JL = o.jib == null ? 330 : o.jib, CJ = o.cj == null ? 130 : o.cj, P = o.parts || { ring: 1, cab: 1, cj: 1, jib: 1, apex: 1, cw: 1 }, out = "";
  var yj = y - 18, yT = yj - 26;
  var g = function (inner) { return '<g transform="translate(' + f(x) + ' 0) scale(' + f(s1) + ' 1) translate(' + f(-x) + ' 0)">' + inner + '</g>'; };
  var back = "", front = "";
  if (P.apex) back += members(seg(x - 22, yT, x, yT - 96) + seg(x + 22, yT, x, yT - 96) + seg(x - 15, yT - 32, x + 15, yT - 32) + seg(x - 8, yT - 64, x + 8, yT - 64), 4);
  if (P.cj) {
    back += members(seg(x - 26, yj, x - 26 - CJ, yj) + seg(x - 26, yj - 10, x - 26 - CJ, yj - 10) + latH(x - 26, x - 26 - CJ, yj - 10, yj, 22), 3);
    for (var r = 0; r < 5; r++) back += '<path d="' + seg(x - 32 - r * CJ / 5, yj - 10, x - 32 - r * CJ / 5, yj - 22) + '" stroke="' + INK + '" stroke-width="1.3"/>';
    back += '<path d="' + seg(x - 30, yj - 22, x - 26 - CJ, yj - 22) + '" stroke="' + INK + '" stroke-width="1.3"/>';
    if (P.apex) back += '<path d="' + seg(x, yT - 96, x - 26 - CJ * 0.92, yj - 10) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  }
  if (P.cw && P.cj) { var n = o.cw == null ? 4 : o.cw; for (var b = 0; b < n; b++) back += R(x - 26 - CJ + 4 + b * 0, yj + 2 + b * 17, 40, 16, CONC, 1.6) + '<rect x="' + f(x - 22 - CJ) + '" y="' + f(yj + 2 + b * 17) + '" width="40" height="16" fill="url(#hatch)"/>'; }
  if (P.jib) {
    back += members(latH(x + 26, x + 26 + JL, yT + 4, yj, 26) + seg(x + 26 + JL, yT + 4, x + 26 + JL + 10, yj), 3.2);
    if (P.apex) back += '<path d="' + seg(x, yT - 96, x + 26 + JL * 0.62, yT + 4) + seg(x, yT - 96, x + 26 + JL * 0.3, yT + 4) + '" stroke="' + INK + '" stroke-width="1.6"/>';
    var tx = x + 26 + 20 + (JL - 40) * (o.tr == null ? 0.5 : o.tr), hl = o.hook == null ? 120 : o.hook;
    back += R(tx - 12, yj, 24, 9, "#7b6f5f", 1.4) + '<path d="M' + f(tx - 3) + ' ' + f(yj + 9) + ' V' + f(yj + hl) + ' M' + f(tx + 3) + ' ' + f(yj + 9) + ' V' + f(yj + hl) + '" stroke="' + INK + '" stroke-width="1.3"/>';
    back += R(tx - 9, yj + hl, 18, 14, TERRA, 1.6, 2) + '<path d="M' + f(tx) + ' ' + f(yj + hl + 14) + ' v8 a6 6 0 1 1 -8 4" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (o.load) front += o.load(tx, yj + hl + 30);
  }
  out += g(back);
  if (P.ring) out += R(x - 34, y - 16, 68, 16, "#7b6f5f", 1.8, 3) + '<rect x="' + f(x - 34) + '" y="' + f(y - 16) + '" width="68" height="16" fill="url(#hatch)"/>' + R(x - 30, y - 22, 60, 7, CRD, 1.6);
  if (P.cab) out += g(R(x + 20, y - 54, 40, 36, BONE, 1.8, 3) + R(x + 34, y - 49, 22, 18, "#9fb3c2", 1.4, 2) + '<path d="M' + f(x + 38) + ' ' + f(y - 47) + ' l6 14" stroke="#fff" stroke-width="2" opacity=".7"/>');
  return out + front;
}
// شدّة عمود حديد شايلة الحمل في الهوا (حمل على الخطاف)
function loadSec(w, h) { w = w || 56; h = h || 70; return function (x, y) { return mastSec(x, y + h, w || 56, h || 70) + '<path d="M' + f(x) + ' ' + f(y - 28) + ' L' + f(x - (w || 56) / 2 + 3) + ' ' + f(y) + ' M' + f(x) + ' ' + f(y - 28) + ' L' + f(x + (w || 56) / 2 - 3) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="1.3"/>'; }; }
// ── خلفيات المرجع ──
function ground(y, t) { return '<rect x="-600" y="' + y + '" width="1840" height="900" fill="#e3d6bb"/><rect x="-600" y="' + y + '" width="1840" height="900" fill="url(#soilDots)"/><path d="M-600 ' + y + ' H1240" stroke="' + INK + '" stroke-width="3"/>'; }
function nightBg(t) { var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#2e3440"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".12"/>'; for (var i = 0; i < 46; i++) { var tw = 0.3 + 0.6 * Math.abs(Math.sin(t * (0.7 + hash(i) * 1.6) + i)); s += '<circle cx="' + f(-200 + hash(i) * 1040) + '" cy="' + f(-150 + hash(i + 9) * 700) + '" r="' + f(1 + hash(i + 4) * 1.6) + '" fill="#efe6cf" opacity="' + tw.toFixed(2) + '"/>'; } return s + '<circle cx="520" cy="80" r="34" fill="#efe6cf" stroke="' + INK + '" stroke-width="2"/><circle cx="534" cy="70" r="30" fill="#2e3440"/>'; }
function nightGround(y) { return '<rect x="-600" y="' + y + '" width="1840" height="900" fill="#3f4450"/><path d="M-600 ' + y + ' H1240" stroke="#15171c" stroke-width="3"/>'; }
// عمارة بتتبني (مقطع): x شمال، yB الأرض، w عرض، n عدد الأدوار، fh ارتفاع الدور. lit لو عايز تنوّر الشبابيك (بالليل)
function building(x, yB, w, n, fh, t, o) {
  o = o || {}; fh = fh || 80; var s = "", night = o.night;
  for (var i = 0; i < n; i++) {
    var y = yB - (i + 1) * fh;
    s += R(x, y, w, fh, night ? "#525866" : WALL, 0);
    for (var wx = x + 22; wx < x + w - 40; wx += 64) { var on = night && hash(i * 7 + wx) > 0.55; s += R(wx, y + 18, 34, 36, on ? "#f0d58a" : (night ? "#3a3f4a" : "#d8cbb0"), 1.4, 1); }
    s += R(x, y, w, 10, SLAB, 1.8) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="10" fill="url(#hatchD)"/>';
    s += R(x, y + 10, 12, fh - 10, CONC, 1.6) + R(x + w - 12, y + 10, 12, fh - 10, CONC, 1.6);
  }
  if (o.top !== false) { var yt = yB - n * fh; for (var r = 0; r < 4; r++) s += '<path d="M' + f(x + 6 + r * (w - 12) / 3) + ' ' + f(yt) + ' v-30" stroke="' + (night ? "#888" : "#6d5d4e") + '" stroke-width="3"/>'; }
  return s + '<path d="M' + f(x) + ' ' + yB + ' V' + f(yB - n * fh) + ' M' + f(x + w) + ' ' + yB + ' V' + f(yB - n * fh) + '" stroke="' + INK + '" stroke-width="2.4"/>';
}
// عامل بأسلوب المرجع (واقف من الجنب أو من قدام): خوذة برتقالي، قميص أزرق
function worker(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2 + x) * 0.8, arm = o.arm || 0, sh = o.shirt || SHIRT;
  var g = '<g transform="translate(' + f(x) + ' ' + f(y + b) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">';
  g += '<path d="M-5 -2 V-34 M5 -2 V-34" stroke="' + INK + '" stroke-width="9.5" stroke-linecap="round"/><path d="M-5 -2 V-34 M5 -2 V-34" stroke="' + PANTS + '" stroke-width="6.5" stroke-linecap="round"/>';
  g += '<path d="M-9 -2 h8 M3 -2 h9" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  g += R(-10, -66, 20, 34, sh, 1.8, 5);
  var ax = Math.sin(arm) * 20, ay = -Math.cos(arm) * 20;
  g += '<path d="M6 -60 L' + f(6 + ax * 0.6) + ' ' + f(-60 - ay * -0.6 + 0) + ' L' + f(6 + ax) + ' ' + f(-60 - ay * -1) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M6 -60 L' + f(6 + ax) + ' ' + f(-60 + ay * -1 * -1) + '" stroke="' + sh + '" stroke-width="4" stroke-linecap="round"/>';
  g += circle(0, -77, 9, SKIN, false, 1.8) + '<path d="M-10 -78 a10 10 0 0 1 20 0 h3 v3 h-26 v-3 z" fill="' + (o.hat || "#e07b39") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return g + '</g>';
}
// رافعة متحركة على عربية: (x مكان العربية، y الأرض)، ang زاوية الدراع بالدرجات، len طوله. load دالة بترسم الحمل تحت السلك
function mobileCrane(x, y, ang, len, hook, t, load) {
  var s = "", a = ang * Math.PI / 180, px = x + 30, py = y - 66, tx = px + Math.cos(a) * len, ty = py - Math.sin(a) * len;
  s += R(x - 120, y - 52, 220, 24, "#c94f2e", 2, 3) + R(x + 100, y - 70, 52, 42, "#c94f2e", 2, 6) + R(x + 120, y - 64, 26, 18, "#9fb3c2", 1.4, 2);
  s += '<rect x="' + f(x - 120) + '" y="' + f(y - 52) + '" width="220" height="24" fill="url(#hatch)"/>';
  for (var w = 0; w < 4; w++) { var wx = x - 96 + w * 58 + (w > 2 ? 40 : 0), rot = (t * 0) % 360; s += circle(wx, y - 14, 14, "#3b3f46", false, 2) + circle(wx, y - 14, 5, CONC, false, 1.4); }
  s += members(seg(x - 130, y - 34, x - 150, y - 4) + seg(x + 150, y - 34, x + 170, y - 4), 4, "#7b6f5f") + R(x - 162, y - 6, 24, 6, INK, 0) + R(x + 158, y - 6, 24, 6, INK, 0);
  s += R(x - 4, y - 84, 70, 34, "#d9b56a", 2, 4);
  var nx = -Math.sin(a) * 9, ny = -Math.cos(a) * 9;
  s += '<path d="M' + f(px + nx) + ' ' + f(py + ny) + ' L' + f(tx + nx * 0.5) + ' ' + f(ty + ny * 0.5) + ' L' + f(tx - nx * 0.5) + ' ' + f(ty - ny * 0.5) + ' L' + f(px - nx) + ' ' + f(py - ny) + ' Z" fill="#c94f2e" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var k = 1; k < 5; k++) { var bx = lerp(px, tx, k / 5), by = lerp(py, ty, k / 5); s += '<path d="M' + f(bx + nx * (1 - k * 0.1)) + ' ' + f(by + ny * (1 - k * 0.1)) + ' L' + f(bx - nx * (1 - k * 0.1)) + ' ' + f(by - ny * (1 - k * 0.1)) + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  s += '<path d="M' + f(tx) + ' ' + f(ty) + ' V' + f(ty + hook) + '" stroke="' + INK + '" stroke-width="1.8"/>' + R(tx - 7, ty + hook, 14, 12, CR, 1.5, 2);
  if (load) s += load(tx, ty + hook + 26);
  return s;
}
// قاعدة خرسانة في الأرض (مقطع)
function footing(x, y, w, h, fill, t) { fill = fill == null ? 1 : fill; var s = R(x - w / 2, y, w, h, "#d9cdb2", 2) + '<rect x="' + f(x - w / 2) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#soilDots)"/>'; if (fill > 0) s += R(x - w / 2, y + h * (1 - fill), w, h * fill, CONC, 2) + '<rect x="' + f(x - w / 2) + '" y="' + f(y + h * (1 - fill)) + '" width="' + f(w) + '" height="' + f(h * fill) + '" fill="url(#hatch)"/>'; return s; }
function anchorBolt(x, yTop, h, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var y0 = yTop - 26 * k; return '<path d="M' + f(x) + ' ' + f(y0) + ' V' + f(y0 + h) + ' h14" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M' + f(x) + ' ' + f(y0) + ' V' + f(y0 + h) + ' h14" stroke="#8b8f96" stroke-width="5.5" fill="none" stroke-linecap="round"/>' + R(x - 9, y0 + 4, 18, 8, "#6e737a", 1.4, 1); }
// كبسولة زي اللي في المرجع: نص جوه إطار، active = غامقة
function pill(text, x, y, active, sz) { sz = (sz || 20) * 1.3; var w = text.length * sz * 0.55 + 30; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.7) + '" rx="' + f(sz * 0.85) + '" fill="' + (active ? INK : "#f6f0e2") + '" stroke="' + INK + '" stroke-width="2"/>' + T(text, x, y + sz * 0.35, sz, active ? "#f6f0e2" : INK, 700); }
// برواز التسلق حوالين الصاري ومكبس هيدروليك جنبه: ext من 0 لـ1 طول المكبس الخارج
function climbFrame(x, yB, w, h, ext, t) {
  w = w || 56; var W = w + 26, s = "";
  s += members(latV(x - W / 2, x + W / 2, yB - h, yB, W * 0.9), 4.2, TERRA);
  var cx = x + W / 2 + 14, cy0 = yB - 10, len = 70 + ext * 70;
  s += R(cx - 8, cy0 - 70, 16, 70, "#7b6f5f", 1.8, 3) + R(cx - 4, cy0 - len, 8, len - 66, "#c7ccd2", 1.6, 2) + R(cx - 10, cy0 - len - 6, 20, 8, INK, 0, 2);
  s += '<path d="M' + f(cx - 4) + ' ' + f(cy0 - 40) + ' q-14 10 -18 28" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  return s;
}
// سهم تخين بلون المرجع
function bigArrow(x1, y1, x2, y2, k) { return arrow(x1, y1, x2, y2, TERRA, 6, k); }
// خطوط ريح بتجري
function wind(t, x, y, w, h, n, col) { var s = ""; n = n || 6; for (var i = 0; i < n; i++) { var yy = y + hash(i) * h, L0 = 60 + hash(i + 3) * 60, xx = x + ((t * 160 + hash(i + 7) * w) % (w + L0)) - L0; s += '<path d="M' + f(xx) + ' ' + f(yy) + ' q' + f(L0 * 0.5) + ' -8 ' + f(L0) + ' 0 q14 4 8 -10" stroke="' + (col || "#9a9384") + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; } return s; }
// شقلباظ: lean من -1 لـ1
function seesaw(x, y, w, lean, t) { var a = lean * 12, s = shape("M" + f(x - 26) + " " + f(y + 48) + " L" + f(x) + " " + f(y) + " L" + f(x + 26) + " " + f(y + 48) + " Z", TERRA, true); return s + '<g transform="rotate(' + f(a) + ' ' + f(x) + ' ' + f(y) + ')">' + R(x - w / 2, y - 10, w, 10, CR, 2, 2) + '</g>'; }
// ورقة نتيجة: n الرقم اللي عليها
function calPage(x, y, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')">' + R(-70, -80, 140, 160, BONE, 2.4, 6) + R(-70, -80, 140, 40, TERRA, 2.4, 6) + '<circle cx="-36" cy="-80" r="6" fill="' + INK + '"/><circle cx="36" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 44, 48, INK, 900) + '</g>'; }
function concreteMixer(x, y, t) { var a = t * 90; return R(x - 90, y - 36, 180, 20, "#7b6f5f", 2, 3) + R(x + 60, y - 70, 50, 54, "#e6d8bd", 2, 6) + R(x + 74, y - 64, 26, 18, "#9fb3c2", 1.4, 2) + '<g transform="translate(' + f(x - 20) + ' ' + f(y - 74) + ') rotate(-12)"><ellipse rx="66" ry="36" fill="' + CONC + '" stroke="' + INK + '" stroke-width="2.2"/><g transform="rotate(' + f(a % 360) + ')"><path d="M-50 -10 L50 10 M-20 -30 L20 30" stroke="' + INK + '" stroke-width="2" opacity=".45"/></g></g>' + circle(x - 60, y - 14, 14, "#3b3f46", false, 2) + circle(x + 30, y - 14, 14, "#3b3f46", false, 2) + circle(x + 80, y - 14, 14, "#3b3f46", false, 2); }
