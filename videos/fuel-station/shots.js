// إزاي محطة البنزين بتشتغل: مشهد لكل سطر (0 لـ20)، ستايل السكتش مالي الشاشة (ورق كريمي، خط غامق، تظليل، ألوان هادية).
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var FUEL = "#e2a23a", FUELD = "#b97c1c", STEEL = "#c9c4b6", STEELD = "#9d978a", CANOPY = "#f4efe0", DISP = "#e6dcc4", RED = "#c4532c", GREEN = "#6b7d3c";
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIR = "#2f2a26", CARC = "#46698a", SOIL = "#e3d6bb", VAPOR = "#9a9384";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }).replace(/\./g, "٫").replace(/,/g, "٬"); }
function grp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function clip(shapeD, inner) { var id = "c" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + shapeD + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function capsule(x, y, w, h) { var r = h / 2; return "M" + f(x + r) + " " + f(y) + " H" + f(x + w - r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x + w - r) + " " + f(y + h) + " H" + f(x + r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x + r) + " " + f(y) + " Z"; }
function rectD(x, y, w, h) { return "M" + f(x) + " " + f(y) + " H" + f(x + w) + " V" + f(y + h) + " H" + f(x) + " Z"; }

// ── سايل بنزين: سطح متموّج من x0 لـx1 عند ys، وبيملى لحد yb ──
function liquid(x0, x1, ys, yb, t, col) {
  var d = "M" + f(x0) + " " + f(yb) + " L" + f(x0) + " " + f(ys);
  for (var x = x0; x <= x1 + 10; x += 16) d += " L" + f(x) + " " + f(ys + 3.5 * Math.sin(x * 0.045 + t * 3));
  d += " L" + f(x1 + 10) + " " + f(yb) + " Z";
  var s = '<path d="' + d + '" fill="' + (col || FUEL) + '"/><path d="' + d + '" fill="url(#hatch)"/>';
  for (var i = 0; i < 6; i++) { var bx = x0 + hash(i) * (x1 - x0), by = yb - ((t * 30 + hash(i + 4) * 200) % Math.max(10, yb - ys)); s += '<circle cx="' + f(bx) + '" cy="' + f(by) + '" r="3" fill="#f6d79a" opacity=".8"/>'; }
  return s;
}
// ── ماسورة: مسار d، w عرضها، p (0..1) لحد فين البنزين وصل، col لون اللي جواها ──
function pipe(d, w, t, p, col, speed) {
  var s = '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 5) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" stroke="#ddd5c2" stroke-width="' + f(w) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  p = clamp(p == null ? 1 : p);
  if (p > 0) {
    s += '<path d="' + d + '" pathLength="1" stroke="' + (col || FUEL) + '" stroke-width="' + f(w) + '" fill="none" stroke-linejoin="round" stroke-dasharray="' + f(p).replace(/\.0$/, "") + ' 2"/>';
    if (p > 0.98) s += '<path d="' + d + '" stroke="#fff3c8" stroke-width="' + f(w * 0.32) + '" fill="none" stroke-linecap="round" stroke-dasharray="8 20" stroke-dashoffset="' + f(-t * (speed || 70)) + '" opacity=".85"/>';
  }
  return s;
}
// ── خزان تحت الأرض (مقطع): x,y فوق شمال، w,h، level من 0 لـ1، o.double جدارين ──
function tankSec(x, y, w, h, level, t, o) {
  o = o || {}; var s = "";
  if (o.double) s += shape(capsule(x - 12, y - 12, w + 24, h + 24), STEELD, true, 2.6) + '<path d="' + capsule(x - 6, y - 6, w + 12, h + 12) + '" fill="#efe7d4" stroke="none"/>';
  s += shape(capsule(x, y, w, h), "#f1ebdc", false, 2.6);
  var ys = y + h * (1 - clamp(level));
  if (level > 0) s += clip(capsule(x, y, w, h), liquid(x - 10, x + w, ys, y + h + 10, t));
  s += '<path d="' + capsule(x, y, w, h) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 1; i < 4; i++) s += line(x + w * i / 4, y + 4, x + w * i / 4, y + h - 4, INK, 1, ' opacity=".25"');
  return s;
}
function soil(y) { return '<rect x="-600" y="' + f(y) + '" width="1840" height="1400" fill="' + SOIL + '"/><rect x="-600" y="' + f(y) + '" width="1840" height="1400" fill="url(#soilDots)"/>'; }
function slab(y) { return R(-600, y - 18, 1840, 18, "#cfc8b8", 2) + '<rect x="-600" y="' + f(y - 18) + '" width="1840" height="18" fill="url(#hatch)"/>'; }

// ── المحطة فوق الأرض ──
function canopy(y, t) {
  var s = R(-120, y - 40, 880, 50, CANOPY, 2.6) + R(-120, y + 2, 880, 12, RED, 2) + R(80, y + 14, 22, 600, STEEL, 2) + R(540, y + 14, 22, 600, STEEL, 2);
  for (var i = 0; i < 4; i++) s += '<circle cx="' + f(140 + i * 120) + '" cy="' + f(y + 20) + '" r="' + f(7 + Math.sin(t * 3 + i) * 0.6) + '" fill="#fff3c8" stroke="' + INK + '" stroke-width="1.4"/>';
  return s;
}
// مكنة البنزين: x نصها، yB الأرض. o.L اللترات، o.M الفلوس، o.hose (false لو المسدس متشال)
function dispenser(x, yB, s, t, o) {
  o = o || {}; var g = "";
  g += R(-70, -300, 140, 300, DISP, 2.6, 8) + '<rect x="-70" y="-300" width="140" height="300" rx="8" fill="url(#hatch)" opacity=".7"/>';
  g += R(-80, -320, 160, 28, RED, 2.4, 6) + T("بنزين ٩٢", 0, -300, 17, "#fff", 800);
  g += R(-54, -270, 108, 84, "#2b3138", 2, 6);
  g += T(ar((o.M == null ? 0 : o.M).toFixed(2)), 44, -240, 22, "#ffd27a", 800, "start") + T(ar((o.L == null ? 0 : o.L).toFixed(2)), 44, -204, 22, "#9fe0a0", 800, "start");
  g += T("ج", -46, -240, 13, "#ffd27a", 700, "end") + T("لتر", -46, -204, 13, "#9fe0a0", 700, "end");
  g += R(-40, -170, 80, 50, "#d8cfb8", 1.6, 4); for (var i = 0; i < 6; i++) g += circle(-24 + (i % 3) * 24, -156 + Math.floor(i / 3) * 22, 6, "#f4efe0", false, 1.2);
  g += R(-80, -6, 160, 12, "#9d978a", 2, 3);
  if (o.holster !== false) g += R(56, -150, 22, 46, "#3b3f46", 1.8, 4);
  return G(x, yB, s, g);
}
// مسدس البنزين: ماسك عند (x,y)، rot زاوية البوز (0 = يمين)، s مقاس
function nozzleBody(col) {
  var g = shape("M-30 -16 L28 -16 L40 -8 L96 -2 L96 6 L40 8 L28 16 L-6 16 L-14 40 L-34 40 L-30 16 Z", col || "#2f3a44", false, 2);
  return g + shape("M-22 18 C-16 30 4 32 12 18", "none", false, 1.8) + R(-26, -22, 52, 8, "#5b6670", 1.4, 3);
}
function nozzle(x, y, s, rot, col) { return G(x, y, s, nozzleBody(col), rot); }
// مسدس داخل فتحة التانك: البوز عند (fx,fy) نازل شمال تحت. بيرجع {svg, gx, gy (الماسك), hx, hy (مكان الخرطوم)}
function nozzleIn(fx, fy, s) {
  var ox = fx + 96 * s * Math.cos(0.35), oy = fy - 96 * s * Math.sin(0.35);
  return { svg: '<g transform="translate(' + f(ox) + ' ' + f(oy) + ') scale(' + f(-s) + ' ' + f(s) + ') rotate(20)">' + nozzleBody() + '</g>', gx: ox, gy: oy + 6 * s, hx: ox + 30 * s, hy: oy - 8 * s };
}
// خرطوم من (x1,y1) لـ(x2,y2) مترهل
function hose(x1, y1, x2, y2, sag, w) { var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + (sag == null ? 80 : sag); var d = "M" + f(x1) + " " + f(y1) + " Q" + f(mx) + " " + f(my) + " " + f(x2) + " " + f(y2); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f((w || 9) + 4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#3b3f46" stroke-width="' + (w || 9) + '" fill="none" stroke-linecap="round"/>'; }
// عربية ملاكي من الجنب، بوزها شمال. x نصها، yB الأرض. فتحة البنزين عند (x+118, yB-92)*s
function car(x, yB, s, t, col, spin) {
  var a = (spin || 0) * 57, g = "";
  g += shape("M-190 -40 C-190 -70 -170 -80 -120 -84 L-80 -130 C-60 -150 40 -152 70 -132 L120 -86 C170 -84 192 -70 192 -40 L192 -14 L-190 -14 Z", col || CARC, true, 2.6);
  g += shape("M-70 -124 L-34 -124 L-34 -88 L-104 -88 Z", "#cfdbe0", false, 1.8) + shape("M-22 -124 L54 -124 L96 -88 L-22 -88 Z", "#cfdbe0", false, 1.8);
  g += line(-30, -84, -30, -20, INK, 1.4) + line(66, -84, 66, -20, INK, 1.4) + R(-12, -70, 16, 5, INK, 1, 2);
  g += R(108, -100, 22, 18, "#3b3f46", 1.6, 3) + R(-190, -50, 14, 12, "#f6e3a0", 1.4, 2) + R(180, -56, 12, 14, RED, 1.4, 2);
  [-112, 112].forEach(function (wx) { g += circle(wx, -14, 32, "#2f3338", false, 2.4) + circle(wx, -14, 15, STEEL, false, 1.6); for (var k = 0; k < 3; k++) { var an = a * 0.0174 + k * 2.09; g += line(wx, -14, wx + Math.cos(an) * 14, -14 + Math.sin(an) * 14, INK, 1.6); } });
  return G(x, yB, s, g);
}
// زيزو من الجنب (وشه يمين): قميص أزرق، بنطلون كحلي، شعر قصير غامق. y الرجلين. o.arm زاوية الدراع (درجات، 0 لتحت)، o.flip يبص شمال، o.walk
function zizo(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.2, w = o.walk ? Math.sin(t * 8) * 14 : 0, g = "";
  g += '<g transform="rotate(' + f(w) + ' 0 -150)">' + shape("M-14 -150 L-10 -10 L8 -10 L12 -150 Z", PANTS, true, 2) + shape("M-14 -12 L22 -12 C30 -12 30 0 22 0 L-14 0 Z", "#1f1f22", false, 1.8) + '</g>';
  g += '<g transform="rotate(' + f(-w) + ' 0 -150)">' + shape("M-12 -150 L-8 -10 L12 -10 L14 -150 Z", PANTS, true, 2) + shape("M-10 -12 L26 -12 C34 -12 34 0 26 0 L-10 0 Z", "#1f1f22", false, 1.8) + '</g>';
  g += R(-20, -160, 40, 12, "#1f1f22", 1.6, 2);
  g += shape("M-22 -158 L-26 -258 C-24 -276 24 -278 26 -258 L22 -158 Z", SHIRT, true, 2.2);
  g += shape("M-6 -280 L8 -280 L8 -268 L-6 -268 Z", SKIN, false, 1.6);
  g += shape("M-20 -296 C-22 -330 24 -336 30 -306 L34 -298 L30 -294 L32 -284 C30 -274 20 -270 8 -272 L-4 -274 C-16 -276 -20 -284 -20 -296 Z", SKIN, false, 2);
  g += shape("M-22 -296 C-28 -330 10 -344 30 -318 C24 -322 10 -320 4 -314 C0 -306 -8 -300 -14 -294 Z", HAIR, false, 1.6);
  g += circle(18, -302, 2.4, INK, false, 0.5) + line(12, -310, 24, -311, INK, 2.2) + circle(-6, -296, 6, SKIN, false, 1.4);
  g += '<g transform="rotate(' + f(-(o.arm || 0)) + ' 0 -252)">' + shape("M-10 -258 L10 -258 L10 -170 L-10 -170 Z", SHIRT, true, 2) + circle(0, -166, 9, SKIN, false, 1.6) + (o.hand || "") + '</g>';
  return G(x, y + b, s * (o.flip ? -1 : 1), g).replace('scale(' + f(s * (o.flip ? -1 : 1)) + ')', 'scale(' + f(o.flip ? -s : s) + ' ' + f(s) + ')');
}
// تانكر نقل البنزين من الجنب، بوزه يمين. x نصه، yB الأرض. lv مستوى الحمولة 0..1
function tanker(x, yB, s, t, lv) {
  var g = shape("M110 -150 L190 -150 C214 -150 226 -128 230 -100 L232 -30 L110 -30 Z", RED, true, 2.6) + shape("M138 -140 L190 -140 C204 -140 212 -126 214 -104 L138 -104 Z", "#cfdbe0", false, 1.8);
  g += R(-240, -40, 480, 16, "#5b5f66", 2);
  var tk = capsule(-240, -176, 340, 132);
  g += shape(tk, "#ece6d6", false, 2.6) + clip(tk, liquid(-250, 100, -176 + 132 * (1 - clamp(lv == null ? 0.8 : lv)), -40, t)) + '<path d="' + tk + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += op(0.85, R(-200, -136, 260, 40, "none", 0) ) + T("بنزين", -70, -108, 26, INK, 900) + line(-240, -110, 100, -110, INK, 1, ' opacity="0"');
  [-180, -120, 170].forEach(function (wx) { g += circle(wx, -20, 22, "#2f3338", false, 2.2) + circle(wx, -20, 9, STEEL, false, 1.4); });
  return G(x, yB, s, g);
}
// قطرة
function drop(x, y, r, col) { return '<path d="M' + f(x) + ' ' + f(y - r * 1.8) + ' C' + f(x + r * 0.6) + ' ' + f(y - r * 0.6) + ' ' + f(x + r) + ' ' + f(y) + ' ' + f(x) + ' ' + f(y + r) + ' C' + f(x - r) + ' ' + f(y) + ' ' + f(x - r * 0.6) + ' ' + f(y - r * 0.6) + ' ' + f(x) + ' ' + f(y - r * 1.8) + ' Z" fill="' + (col || FUEL) + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
// لمبة إنذار
function alarm(x, y, on, t) { var bl = on && Math.sin(t * 14) > 0; return (bl ? '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="46" fill="url(#glowO)"/>' : "") + R(x - 20, y - 6, 40, 26, "#3b3f46", 2, 4) + circle(x, y - 8, 16, bl ? "#ff5a3a" : "#e8b8a8", false, 2); }
// سحابة أبخرة
function vapor(t, x, y, w, h, n, k) { var s = ""; for (var i = 0; i < (n || 14); i++) { var ph = (t * 0.5 + hash(i)) % 1, px = x + hash(i + 3) * w + Math.sin(t * 2 + i) * 8, py = y + h - ph * h; s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(6 + hash(i + 5) * 10) + '" fill="' + VAPOR + '" opacity="' + f((k == null ? 1 : k) * 0.45 * Math.sin(ph * Math.PI)) + '"/>'; } return s; }
// شرارة كهربا
function spark(x, y, sz, t, k) { k = clamp(k); if (k <= 0) return ""; var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(sz * 1.6) + '" fill="url(#glowW)" opacity="' + f(k) + '"/>'; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + Math.floor(t * 12) * 0.7, r1 = sz * 0.3, r2 = sz * (0.8 + hash(i + Math.floor(t * 12)) * 0.6); s += '<path d="M' + f(x + Math.cos(a) * r1) + ' ' + f(y + Math.sin(a) * r1) + ' L' + f(x + Math.cos(a + 0.25) * (r1 + r2) / 2) + ' ' + f(y + Math.sin(a + 0.25) * (r1 + r2) / 2) + ' L' + f(x + Math.cos(a) * r2) + ' ' + f(y + Math.sin(a) * r2) + '" stroke="' + (i % 2 ? "#5aa0e0" : "#ffd27a") + '" stroke-width="3" fill="none" stroke-linecap="round" opacity="' + f(k) + '"/>'; } return s; }
// شاشة كبيرة
function bigScreen(x, y, w, h, rows) {
  var s = R(x - w / 2 - 14, y - 14, w + 28, h + 28, DISP, 2.6, 10) + R(x - w / 2, y, w, h, "#2b3138", 2.4, 8), rh = h / rows.length;
  rows.forEach(function (r, i) { var yy = y + rh * i; if (i) s += line(x - w / 2 + 10, yy, x + w / 2 - 10, yy, "#4a525c", 1.4); s += T(r[0], x + w / 2 - 20, yy + rh * 0.62, 26, r[2], 700, "start") + T(r[1], x - w / 2 + 24, yy + rh * 0.66, 50, r[2], 800, "end"); });
  return s;
}
// عدّاد سرعة (ساعة)
function gauge(x, y, r, v, max, unit, col) {
  var s = '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i <= 8; i++) { var a = Math.PI + i / 8 * Math.PI; s += line(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95, INK, 2); }
  var an = Math.PI + clamp(v / max) * Math.PI;
  return s + line(x, y, x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78, col || RED, 5) + circle(x, y, 8, INK, false, 1) + T(ar(Math.round(v)), x, y - r * 0.32, 40, INK, 900) + T(unit, x, y + 40, 22, GREY, 700);
}
// طلمبة باوزر القديمة (دولاب خشب وذراع)
function bowser(x, yB, s, t) {
  var g = R(-80, -330, 160, 330, "#a7744a", 2.6, 6) + '<rect x="-80" y="-330" width="160" height="330" rx="6" fill="url(#hatch)"/>';
  for (var i = 0; i < 5; i++) g += line(-80, -300 + i * 62, 80, -300 + i * 62, "#7a5232", 1.6);
  g += R(-50, -250, 100, 70, "#efe2c2", 2, 4) + T("BOWSER", 0, -206, 18, INK, 900) + R(-96, -350, 192, 26, "#7a5232", 2.4, 4);
  var a = Math.sin(t * 2.4) * 30;
  g += '<g transform="rotate(' + f(a) + ' 80 -150)">' + line(80, -150, 150, -150, INK, 6) + circle(150, -150, 9, "#3b3f46", false, 1.6) + '</g>' + circle(80, -150, 10, STEEL, false, 2);
  g += hose(-80, -120, -150, -40, 60, 8) + nozzle(-160, -40, 0.6, 100, "#5a4632");
  return G(x, yB, s, g);
}

// ══ المشاهد ══════════════════════════════════════════════
var GY = 760;   // الأرض في مشاهد المحطة
// المسدس جوه فتحة العربية (العربية عند cx، مقاس cs)
var DX = 540;   // مكان المكنة
function fueling(cx, cs, t, o) {
  o = o || {}; var fx = cx + 118 * cs, fy = GY - 92 * cs, n = nozzleIn(fx + 4, fy + 4, 0.9);
  var s = car(cx, GY, cs, t, CARC) + hose(DX - 70, GY - 190, n.hx, n.hy, 140) + n.svg;
  if (o.zizo !== false) { var th = 0.3, zs = (GY - n.gy) / (252 - 86 * Math.cos(th)), sx = n.gx + 86 * zs * Math.sin(th);
    s += zizo(sx, GY, zs, t, { flip: true, arm: -th * 57.3, hand: o.hand }); }
  return s;
}
function station(t, o) {
  o = o || {};
  return paper() + canopy(140, t) + '<rect x="-600" y="' + GY + '" width="1840" height="600" fill="#d9d2c2"/><rect x="-600" y="' + GY + '" width="1840" height="600" fill="url(#hatch)"/>' + line(-600, GY, 1240, GY, INK, 3) + R(400, GY - 4, 160, 10, "#bdb6a6", 2, 3) + dispenser(DX, GY, 1, t, o);
}

// 0: العامل بيحط المسدس، والتانك بيتملى في ثواني
shot(0, camMove([330, 520, 0.96], [360, 520, 1.04]), function (u, d, t) {
  var L = Math.max(0, u - 0.8) * 1.6, s = station(t, { L: L, M: L * 19.25 }) + fueling(170, 1.2, t);
  // عدّاد التانك جوه دايرة تكبير
  var lv = clamp(0.15 + (u - 0.8) / 4);
  var inner = R(-60, -40, 120, 80, "#2b3138", 2, 10) + '<path d="M-44 20 A50 50 0 0 1 44 20" stroke="#6b7480" stroke-width="5" fill="none"/>' + line(0, 26, Math.cos(Math.PI + lv * Math.PI) * 42, 26 + Math.sin(Math.PI + lv * Math.PI) * 42, "#ff8a3a", 4) + T("E", -46, 36, 16, "#9fe0a0", 800) + T("F", 46, 36, 16, "#9fe0a0", 800);
  s += inset(170, 380, 74, inner, (u - 1.2) / 0.5);
  return s + label(320, GY - 130, 300, 260, "المسدس", OLIVE, ease((u - 0.6) / 0.6), 22);
});
// 1: ثلاث أسئلة: البنزين جاي منين؟ المكنة بتعد إزاي؟ المسدس بيفصل إزاي؟
shot(1, camMove([360, 520, 1.04], [320, 560, 0.9]), function (u, d, t) {
  var s = station(t, { L: 24.5, M: 24.5 * 19.25 }) + fueling(170, 1.2, t);
  s += soil(GY + 40) + line(-600, GY + 40, 1240, GY + 40, INK, 2);
  function q(x, y, k) { k = pop(k); return k > 0 ? G(x, y, k * (1 + 0.05 * Math.sin(t * 5 + x)), circle(0, 0, 42, BONE, false, 3) + T("؟", 0, 22, 66, ORANGE, 900)) : ""; }
  s += q(320, 880, (u - 0.3) / 0.5) + arrow(320, 930, 320, 1000, ORANGE, 4, ease((u - 0.6) / 0.4));
  s += q(DX, 360, (u - 1.6) / 0.5) + q(330, 520, (u - 3.0) / 0.5);
  return s;
});
// 2: تحت الأرض خزانات حديد ضخمة مدفونة
shot(2, camMove([320, 440, 0.82], [320, 620, 0.82]), function (u, d, t) {
  var gy = 420, s = paper() + soil(gy) + line(-600, gy, 1240, gy, INK, 3);
  s += G(320, gy, 0.42, canopy(-620, t) + dispenser(-260, 0, 1, t, { L: 0, M: 0 }) + dispenser(260, 0, 1, t, { L: 0, M: 0 }) + car(20, 0, 1, t, ORANGE));
  s += slab(gy + 20);
  var k = ease(u / 1.4);
  for (var i = 0; i < 3; i++) { var yy = 600 + i * 170 + (1 - ease((u - i * 0.3) / 1.0)) * 60; s += op(ease((u - i * 0.3) / 0.8), tankSec(60, yy, 520, 130, 0.6 + i * 0.1, t + i)); }
  return s + label(320, 665, 470, 520, "خزانات", OLIVE, ease((u - 1.4) / 0.6), 24) + op(k, "");
});
// 3: الخزان الواحد بيشيل حوالي تلاتين ألف لتر
shot(3, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var lv = clamp(u / (d - 0.6)), s = paper() + soil(260) + line(-600, 260, 1240, 260, INK, 3);
  s += tankSec(40, 420, 560, 260, lv * 0.92, t);
  s += pipe("M520 430 V230", 22, t, lv > 0.05 ? 1 : 0) + R(500, 214, 40, 16, STEEL, 2, 3);
  var n = Math.round(lv * 30) * 1000;
  return s + numBox(ar(grp(n)) + " لتر", 320, 800, (u - 0.2) / 0.5, 34);
});
// 4: الخزان بجدارين، ولو فيه تسريب الحساس اللي بينهم يضرب إنذار
shot(4, camMove([340, 480, 1.0], [380, 520, 1.1]), function (u, d, t) {
  var s = paper() + soil(140) + tankSec(-40, 300, 640, 320, 0.7, t, { double: true });
  // شرخ صغير في الجدار الجوّاني والنقطة بتنزل في الفراغ بين الجدارين لحد الحساس
  s += op((u - 1.4) / 0.4, '<path d="M420 612 l8 6 -6 6 8 6" stroke="' + INK + '" stroke-width="2.4" fill="none"/>');
  var dp = clamp((u - 1.8) / 1.4);
  if (dp > 0 && dp < 1) s += drop(lerp(428, 480, dp), 627, 6);
  if (dp >= 1) s += E(480, 628, 16, 3.5, FUEL, 1.2);
  s += R(486, 621, 30, 11, GREEN, 1.4, 3);
  s += alarm(540, 200, u > 3.3, t) + (u > 3.3 ? line(500, 621, 540, 220, ORANGE, 2, ' stroke-dasharray="6 6"') : "");
  s += label(470, 288, 560, 210, "جدار برّاني", INK, ease((u - 0.3) / 0.6), 20) + label(300, 300, 360, 400, "جدار جوّاني", BLUE, ease((u - 0.8) / 0.6), 20);
  return s + label(500, 630, 330, 780, "حساس", GREEN, ease((u - 2.6) / 0.6), 22);
});
// 5: التانكر بيفضي حمولته بالجاذبية في ماسورة في الأرض
function unload(u, t, vap) {
  var gy = 460, s = paper() + soil(gy) + line(-600, gy, 1240, gy, INK, 3);
  var lv = 0.85 - clamp(u / 10) * 0.25;
  s += tanker(300, gy, 0.95, t, lv);
  s += tankSec(70, 700, 500, 180, 0.35 + clamp(u / 10) * 0.25, t);
  s += pipe("M200 " + (gy - 20) + " C200 " + (gy + 60) + " 500 " + (gy - 80) + " 500 " + (gy + 10) + " V710", 18, t, ease((u - 0.3) / 1.4), FUEL, 90);
  if (vap) s += pipe("M140 710 V" + (gy + 6) + " C140 " + (gy - 80) + " 80 " + (gy - 140) + " 110 " + (gy - 165), 14, t, ease((u - 0.3) / 1.2), "#b9b3a6", -60);
  return s;
}
shot(5, camPush(320, 560, 0.95, 1.0), function (u, d, t) {
  var s = unload(u, t, false);
  for (var i = 0; i < 3; i++) { var ph = (t * 0.8 + i / 3) % 1; s += op(ease((u - 1.4) / 0.4), arrow(440, 480 + ph * 160, 440, 530 + ph * 160, ORANGE, 5, 1)); }
  return s + label(440, 600, 300, 600, "الجاذبية", ORANGE, ease((u - 1.6) / 0.6), 24) + label(500, 470, 600, 410, "ماسورة", OLIVE, ease((u - 3.0) / 0.6), 20);
});
// 6: الأبخرة بترجع في خرطوم تاني للتانكر بدل ما تطلع في الهوا
shot(6, camPush(320, 540, 0.95, 1.0), function (u, d, t) {
  var s = unload(u + 5, t, true);
  // أبخرة جوه الخزان فوق البنزين
  s += vapor(t, 120, 715, 380, 40, 10, 1);
  for (var i = 0; i < 4; i++) { var ph = (t * 0.6 + i / 4) % 1, y = lerp(700, 300, ph); s += op(Math.sin(ph * Math.PI), circle(y > 470 ? 140 : lerp(140, 110, (470 - y) / 170), y, 6, VAPOR, false, 1)); }
  var k = ease((u - 3.4) / 0.6);
  s += op(k, G(560, 220, 1, '<path d="M-60 20 C-80 20 -84 -6 -62 -10 C-60 -34 -26 -40 -14 -22 C-4 -44 34 -42 40 -16 C62 -20 74 2 60 20 Z" fill="#d7d2c6" stroke="' + INK + '" stroke-width="2"/>')) + crossMark(560, 215, 0.8, (u - 3.8) / 0.4);
  return s + label(140, 560, 260, 600, "خرطوم الأبخرة", BLUE, ease((u - 1.0) / 0.6), 20);
});
// 7: طلمبة غاطسة جوه الخزان بتزق البنزين لفوق في مواسير لحد المكنة
shot(7, camMove([320, 560, 0.9], [330, 520, 0.98]), function (u, d, t) {
  var gy = 360, s = paper() + R(-600, -600, 1840, gy + 600, "#efe7d4", 0) + soil(gy) + line(-600, gy, 1240, gy, INK, 3);
  s += dispenser(500, gy, 0.75, t, { L: 0, M: 0 });
  s += tankSec(40, 640, 420, 220, 0.6, t);
  var on = ease((u - 0.6) / 1.8);
  s += pipe("M150 830 V480 H500 V" + (gy - 6), 18, t, on, FUEL, 90);
  s += R(130, 800, 40, 60, "#5b6670", 2, 6);
  s += inset(330, 900 - 60, 90, gearS(0, 0, 50, t * 2, 4, STEEL, 8) + circle(0, 0, 10, INK, false, 1), (u - 1.0) / 0.5);
  s += line(170, 830, 250, 850, INK, 1.2, ' stroke-dasharray="4 4"');
  return s + label(150, 820, 60, 960, "طلمبة غاطسة", ORANGE, ease((u - 0.8) / 0.6), 20) + label(320, 480, 300, 420, "مواسير", OLIVE, ease((u - 2.4) / 0.6), 20);
});
// 8: فلتر بيمسك التراب والمية
shot(8, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper();
  s += pipe("M-100 420 H200", 40, t, 1, "#c2903c", 60) + pipe("M440 620 H760", 40, t, 1, FUEL, 60);
  s += R(200, 300, 240, 440, "#e0d8c4", 2.6, 40) + '<rect x="200" y="300" width="240" height="440" rx="40" fill="url(#hatch)"/>';
  s += R(230, 340, 180, 360, "#efe7d4", 2, 14);
  for (var i = 0; i < 9; i++) s += line(250 + i * 18, 350, 250 + i * 18, 690, GREY, 2);
  for (var j = 0; j < 14; j++) { var ph = (t * 0.5 + hash(j)) % 1, x = lerp(80, 245, Math.min(1, ph * 1.4)), y = 400 + hash(j + 2) * 40 + (ph > 0.7 ? (ph - 0.7) * 600 * hash(j + 5) : 0); s += j % 2 ? drop(x, Math.min(y, 690), 6, "#7fa6c4") : circle(x, Math.min(y, 690), 5, "#7b5d3a", false, 1); }
  return s + label(320, 340, 320, 230, "فلتر", OLIVE, ease((u - 0.3) / 0.5), 26) + label(150, 410, 120, 820, "تراب ومية", "#7b5d3a", ease((u - 1.2) / 0.5), 20);
});
// 9: العداد: مكابس بتتملى وتفضى بكمية ثابتة كل لفة
shot(9, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var s = paper(), a = t * 3.2, cx = 320, cy = 560;
  s += R(110, 330, 420, 460, "#e0d8c4", 2.6, 20) + '<rect x="110" y="330" width="420" height="460" rx="20" fill="url(#hatch)"/>';
  var cyl = [[cx - 120, cy - 110, 0], [cx + 120, cy - 110, Math.PI / 2], [cx - 120, cy + 110, Math.PI], [cx + 120, cy + 110, 3 * Math.PI / 2]];
  cyl.forEach(function (c, i) {
    var p = 0.5 + 0.5 * Math.sin(a + c[2]);
    s += R(c[0] - 46, c[1] - 70, 92, 140, "#f4efe0", 2.4, 6) + '<rect x="' + f(c[0] - 44) + '" y="' + f(c[1] + 68 - p * 110) + '" width="88" height="' + f(p * 110) + '" fill="' + FUEL + '"/>';
    s += R(c[0] - 44, c[1] - 70 + (1 - p) * 0 + 0, 88, 20, STEELD, 2, 3).replace('y="' + f(c[1] - 70) + '"', 'y="' + f(c[1] + 52 - p * 110) + '"');
  });
  s += circle(cx, cy, 34, STEEL, false, 2.4) + line(cx, cy, cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, INK, 5) + circle(cx, cy, 6, INK, false, 1);
  s += arrows(t, 0, 560, 100, 560, 3, FUEL, 40) + arrows(t, 540, 560, 640, 560, 3, FUEL, 40);
  return s + label(cx - 120, cy - 150, 140, 250, "مكابس", OLIVE, ease((u - 0.8) / 0.6), 24) + label(cx, cy, 420, 900, "كمية ثابتة كل لفة", ORANGE, ease((u - 2.6) / 0.6), 22);
});
// 10: الـpulser بيبعت نبضة كهربا مع كل لفة للكمبيوتر
shot(10, camMove([320, 600, 1.0], [320, 480, 1.0]), function (u, d, t) {
  var s = paper(), a = t * 3.2, cx = 320, cy = 760;
  s += R(150, 680, 340, 200, "#e0d8c4", 2.6, 16) + T("العداد", 320, 860, 22, GREY, 700);
  s += line(cx, cy - 10, cx, 620, INK, 6);
  var wh = ""; for (var i = 0; i < 12; i++) { var an = a + i / 12 * 6.283; wh += R(-5, -64, 10, 16, INK, 0, 2).replace("<rect", '<rect transform="rotate(' + f(an * 57.3) + ')"'); }
  s += G(cx, 580, 1, circle(0, 0, 60, STEEL, false, 2.4) + wh + circle(0, 0, 10, INK, false, 1));
  s += R(400, 548, 60, 64, "#3b3f46", 2, 6) + circle(410, 580, 6, Math.sin(a * 12 / 6.283 * 6.283) > 0.6 ? "#ffd27a" : "#6b7480", false, 1);
  s += R(170, 140, 300, 150, "#2b3138", 2.6, 12) + T("كمبيوتر", 320, 230, 34, "#9fe0a0", 800);
  s += '<path d="M460 580 H540 V215 H470" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  for (var k = 0; k < 3; k++) { var ph = (t * 1.2 + k / 3) % 1, L1 = 80, L2 = 365, L3 = 70, tot = L1 + L2 + L3, dd = ph * tot, px, py; if (dd < L1) { px = 460 + dd; py = 580; } else if (dd < L1 + L2) { px = 540; py = 580 - (dd - L1); } else { px = 540 - (dd - L1 - L2); py = 215; } s += op(ease((u - 0.8) / 0.4), '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="12" fill="url(#glowO)"/>' + circle(px, py, 6, "#ffd27a", false, 1.2)); }
  return s + label(430, 560, 560, 470, "pulser", BLUE, ease((u - 1.0) / 0.6), 22) + label(540, 400, 600, 340, "نبضة", ORANGE, ease((u - 2.0) / 0.6), 20);
});
// 11: الكمبيوتر بيعد النبضات ويحوّلها لترات ويضربها في السعر
shot(11, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var L = Math.max(0, u - 0.5) * 3.1, P = 19.25, s = paper();
  s += bigScreen(320, 280, 440, 420, [["لتر", ar(L.toFixed(2)), "#9fe0a0"], ["سعر اللتر", ar(P.toFixed(2)), "#c9c4b6"], ["جنيه", ar((L * P).toFixed(2)), "#ffd27a"]]);
  s += op(ease((u - 1.6) / 0.5), T("×", 62, 470, 60, ORANGE, 900)) + op(ease((u - 2.6) / 0.5), T("=", 62, 610, 60, ORANGE, 900));
  for (var i = 0; i < 5; i++) { var ph = (t * 1.5 + i / 5) % 1; s += op(Math.sin(ph * Math.PI), circle(320 + (hash(i) - 0.5) * 300, lerp(980, 740, ph), 6, "#ffd27a", false, 1)); }
  return s + T("نبضات", 320, 930, 22, GREY, 700);
});
// 12: البنزين بيخرج من المسدس بحوالي ٤٠ لتر في الدقيقة
shot(12, camPush(300, 540, 1.0, 1.05), function (u, d, t) {
  var s = paper() + car(230, 560, 1.3, t, CARC) + '<rect x="-600" y="560" width="1840" height="600" fill="#d9d2c2"/>' + line(-600, 560, 1240, 560, INK, 3);
  var fx = 230 + 118 * 1.3 + 4, fy = 560 - 92 * 1.3 + 4, n = nozzleIn(fx, fy, 1.2);
  s += hose(n.hx, n.hy, 700, 120, 40, 12) + n.svg;
  s += inset(470, 250, 80, R(-80, -80, 160, 160, "#f6f1e4", 0) + liquid(-80, 80, 20 - ((t * 25) % 50), 90, t) + (function () { var q = ""; for (var i = 0; i < 6; i++) { var ph = (t * 2 + i / 6) % 1; q += circle(-30 + i * 4, -60 + ph * 90, 5, FUEL, false, 1); } return q; })(), (u - 0.4) / 0.5);
  var v = 40 * ease((u - 0.3) / 1.4);
  return s + gauge(320, 840, 150, v, 60, "لتر في الدقيقة", ORANGE);
});
// قطاع في بوز المسدس داخل رقبة التانك: o.level (y مستوى البنزين)، o.air هوا داخل، o.suck شفط
var HX = 170, HY = 690;   // مكان الفتحة الصغيرة
function spoutSec(u, t, o) {
  o = o || {}; var s = paper();
  // رقبة التانك (مايلة) والتانك تحتها
  s += R(40, 520, 280, 500, "#e9e1cc", 2.6, 10) + '<rect x="40" y="520" width="280" height="500" fill="url(#hatch)"/>' + R(60, 520, 240, 500, "#f6f1e4", 0);
  if (o.level != null) s += clip(rectD(60, 520, 240, 500), liquid(60, 300, o.level, 1030, t));
  // البوز: ماسورة جاية من فوق يمين ونازلة جوه الرقبة
  var sp = "M560 150 L560 230 L210 470 L170 700";
  s += '<path d="' + sp + '" stroke="' + INK + '" stroke-width="64" fill="none" stroke-linejoin="round"/><path d="' + sp + '" stroke="' + STEEL + '" stroke-width="56" fill="none" stroke-linejoin="round"/><path d="' + sp + '" stroke="' + INK + '" stroke-width="36" fill="none" stroke-linejoin="round"/><path d="' + sp + '" stroke="' + (o.flow === false ? "#f6f1e4" : FUEL) + '" stroke-width="32" fill="none" stroke-linejoin="round"/>';
  if (o.flow !== false) s += '<path d="' + sp + '" stroke="#fff3c8" stroke-width="8" fill="none" stroke-dasharray="10 22" stroke-dashoffset="' + f(-t * 90) + '"/>';
  // الأنبوبة الرفيعة جنب الجدار (من الفتحة لفوق)
  var tb = "M" + (HX + 30) + " " + (HY - 4) + " L" + (HX + 64) + " 486 L586 254 L586 120";
  s += '<path d="' + tb + '" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="' + tb + '" stroke="#dfe9ee" stroke-width="7" fill="none" stroke-linejoin="round"/>';
  s += circle(HX + 30, HY - 4, 9, o.covered ? FUEL : "#dfe9ee", false, 2);
  // البنزين نازل من البوز
  if (o.flow !== false) for (var i = 0; i < 6; i++) { var ph = (t * 1.8 + i / 6) % 1; s += circle(170 + Math.sin(i) * 10, 720 + ph * 200, 5, FUEL, false, 1); }
  // نقط الهوا ماشية في الأنبوبة
  if (o.air) { var P = [[HX + 30, HY - 4], [HX + 64, 486], [586, 254], [586, 120]]; for (var k = 0; k < 7; k++) { var q = (t * 0.7 + k / 7) % 1, seg = Math.min(2, Math.floor(q * 3)), w = q * 3 - seg, a = P[seg], b = P[seg + 1]; s += op(o.air, circle(lerp(a[0], b[0], w), lerp(a[1], b[1], w), 4.5, BLUE, false, 1)); } }
  return s;
}
// 13: فتحة صغيرة في طرف المسدس + أنبوبة رفيعة بتسحب هوا
shot(13, camMove([330, 520, 0.95], [300, 600, 1.15]), function (u, d, t) {
  var s = spoutSec(u, t, { level: 960, air: ease((u - 2.0) / 0.5) });
  s += arrows(t, HX - 60, HY - 50, HX + 20, HY - 8, 3, BLUE, 30).split(ORANGE).join(BLUE);
  return s + ring(HX + 30, HY - 4, 26, t, ease((u - 0.6) / 0.6)) + label(HX + 30, HY - 4, 360, 780, "فتحة صغيرة", ORANGE, ease((u - 0.9) / 0.6), 22) + label(586, 200, 470, 110, "أنبوبة رفيعة", BLUE, ease((u - 1.8) / 0.6), 20);
});
// 14: البنزين يعلى ويغطي الفتحة، فالهوا يتقطع ويحصل شفط
shot(14, camPush(300, 600, 1.12, 1.18), function (u, d, t) {
  var lv = lerp(960, 640, ease((u - 0.2) / 2.2)), cov = lv < HY + 6;
  var s = spoutSec(u, t, { level: lv, air: cov ? 0 : 1, covered: cov });
  if (cov) { var k = ease((u - 2.8) / 0.5); for (var i = 0; i < 4; i++) { var a = i / 4 * 6.283 + 0.4; s += op(k, arrow(HX + 30 + Math.cos(a) * 70, HY - 4 + Math.sin(a) * 70, HX + 30 + Math.cos(a) * 28, HY - 4 + Math.sin(a) * 28, ORANGE, 4, 1)); } }
  return s + label(300, lv + 10, 400, 860, "البنزين بيعلى", FUELD, ease((u - 0.6) / 0.6), 20) + (cov ? label(586, 200, 470, 110, "شفط!", ORANGE, ease((u - 3.0) / 0.5), 26) : "");
});
// 15: الشفط بيسحب الغشا، فالصمام يقفل لوحده
shot(15, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper(), k = ease((u - 1.2) / 0.5), cl = u > 2.6;
  // جسم المسدس (قطاع)
  s += shape("M60 360 L520 360 L580 420 L580 620 L520 680 L60 680 Z", "#5b6670", false, 3) + '<path d="M60 360 L520 360 L580 420 L580 620 L520 680 L60 680 Z" fill="url(#hatchW)"/>';
  s += R(90, 390, 460, 260, "#efe7d4", 2.4, 14);
  // أوضة الغشا فوق
  s += R(200, 400, 240, 90, "#dfe9ee", 2, 8);
  var bul = k * 36;
  s += '<path d="M200 470 Q320 ' + f(470 - bul) + ' 440 470" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>';
  // ساق من الغشا للماسك
  var ry = 470 - bul * 0.5;
  s += line(320, ry, 320, 540, INK, 6);
  // الصمام تحت: بيتقفل
  var vy = cl ? 600 : 560 + ease((u - 2.0) / 0.4) * 40;
  s += pipe("M-100 610 H90", 34, t, cl ? 0.999 : 1, FUEL, 80) + pipe("M550 610 H760", 34, t, cl ? 0 : 1, FUEL, 80);
  s += R(270, 590, 100, 40, cl ? "#f6f1e4" : FUEL, 2);
  s += R(300, vy - 30, 40, 30, STEELD, 2, 4) + line(320, 540, 320, vy - 30, INK, 4);
  if (!cl) for (var i = 0; i < 4; i++) { var ph = (t * 2 + i / 4) % 1; s += circle(100 + ph * 440, 610, 5, "#fff3c8", false, 0.8); }
  s += arrow(320, 330, 320, 300 - bul, BLUE, 4, k);
  s += op(cl ? pop((u - 2.6) / 0.3) : 0, T("كليك!", 470, 760, 40, ORANGE, 900));
  return s + label(260, 466, 120, 250, "غشا", ORANGE, ease((u - 0.4) / 0.6), 24) + label(320, vy - 14, 140, 860, "صمام", OLIVE, ease((u - 1.8) / 0.6), 24);
});
// 16: السواق اتحرك والمسدس في العربية: الوصلة بتتفك وتقفل من الناحيتين
shot(16, camMove([330, 520, 0.95], [260, 520, 0.95]), function (u, d, t) {
  var mv = Math.max(0, u - 0.8), br = u > 2.7, cx = 170 - (br ? 60 + (u - 2.7) * 90 : mv * mv * 30), s = station(t, { L: 31.2, M: 31.2 * 19.25 });
  s += car(cx, GY, 1.2, t, CARC, -mv * 2);
  var n = nozzleIn(cx + 118 * 1.2 + 4, GY - 92 * 1.2 + 4, 0.9), bx = DX - 110, by = GY - 120;
  s += n.svg + hose(DX - 70, GY - 190, bx, by, 20);
  if (!br) s += hose(bx, by, n.hx, n.hy, Math.max(0, 70 - mv * 50)) + R(bx - 16, by - 12, 32, 24, ORANGE, 2, 4) + op(mv > 1.2 ? 1 : 0, ring(bx, by, 40, t, 1));
  else { var g = ease((u - 2.7) / 0.4);
    s += R(bx - 4, by - 12, 18, 24, ORANGE, 2, 4) + circle(bx + 5, by, 6, RED, false, 1.4);
    var tx = n.hx + 70, ty = GY - 20;
    s += hose(n.hx, n.hy, tx, ty, 10) + R(tx - 9, ty - 12, 18, 24, ORANGE, 2, 4) + circle(tx, ty, 6, RED, false, 1.4);
    s += op(pop((u - 2.8) / 0.3), T("✓", bx, by - 50, 46, GREEN, 900)) + op(g, T("✓", tx, ty - 40, 40, GREEN, 900)); }
  return s + label(bx, by, 380, 330, "وصلة بتتفك", ORANGE, ease((u - 1.6) / 0.6), 22);
});
// 17: عوّامة جوه الخزان بتقيس المستوى، وبتقول للمحطة تطلب عربية
shot(17, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var gy = 300, s = paper() + soil(gy) + line(-600, gy, 1240, gy, INK, 3);
  var lv = lerp(0.75, 0.15, ease((u - 0.3) / 3.0)), x = 60, y = 520, w = 520, h = 280, ys = y + h * (1 - lv);
  s += tankSec(x, y, w, h, lv, t);
  s += R(316, gy - 10, 8, y + h - gy + 4, STEEL, 2);
  s += R(296, ys - 16 + Math.sin(t * 3) * 3, 48, 22, ORANGE, 2, 8);
  s += R(160, 120, 160, 120, "#efe7d4", 2.4, 6) + R(160, 100, 160, 26, RED, 2, 4) + T("المكتب", 240, 200, 26, INK, 800);
  for (var i = 0; i < 3; i++) { var r = 20 + ((t * 40 + i * 30) % 90); s += '<path d="M' + f(320 + r * 0.7) + ' ' + f(gy - 20 - r * 0.7) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(320 + r) + ' ' + f(gy - 20) + '" stroke="' + BLUE + '" stroke-width="3" fill="none" opacity="' + f(1 - r / 110) + '"/>'; }
  var lo = lv < 0.25, k = pop((u - 3.3) / 0.4);
  if (lo && k > 0) s += G(460, 150, k, R(-100, -40, 200, 70, BONE, 2.4, 12) + T("اطلب تانكر!", 0, 6, 24, ORANGE, 900));
  s += numBox(ar(Math.round(lv * 100)) + "٪", 520, 440, (u - 0.4) / 0.4, 22);
  return s + label(320, ys - 5, 120, 440, "حساس عايم", ORANGE, ease((u - 0.8) / 0.6), 22);
});
// 18: الخطر مش الموبايل، الخطر الكهربا الساكنة
shot(18, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = station(t, { L: 12.4, M: 12.4 * 19.25 }) + fueling(150, 1.2, t);
  var pk = pop((u - 0.4) / 0.5);
  if (pk > 0) s += G(170, 330, pk, R(-40, -70, 80, 140, "#2f3338", 2.4, 12) + R(-32, -56, 64, 104, "#9fc4dc", 1.2, 4) + circle(0, 58, 5, "#6b7480", false, 1));
  s += crossMark(170, 330, 1.0, (u - 1.2) / 0.4);
  var k = ease((u - 2.6) / 0.4), zx = 150 + 118 * 1.2 + 4 + 96 * 0.9 * Math.cos(0.35);
  s += spark(zx, GY - 130, 44, t, k) + spark(zx + 14, GY - 60, 26, t + 0.3, k * 0.8);
  return s + label(zx, GY - 130, 420, 300, "كهربا ساكنة", BLUE, ease((u - 3.0) / 0.6), 22);
});
// 19: ما تركبش وتنزل وإنت بتمون: شرارة ممكن تولّع الأبخرة
shot(19, camMove([300, 520, 1.0], [260, 560, 1.15]), function (u, d, t) {
  var s = station(t, { L: 18.0, M: 18.0 * 19.25 }) + fueling(100, 1.2, t, { zizo: false });
  var inCar = u > 0.8 && u < 2.0, zx = u < 2.4 ? lerp(420, 150, ease(u / 0.8)) : lerp(150, 300, ease((u - 2.4) / 0.8));
  if (!inCar) s += zizo(zx, GY, 1.0, t, { flip: u > 2.4, walk: (u < 0.8 || (u > 2.4 && u < 3.2)), arm: u > 3.2 ? -70 : 0 });
  else s += op(0.6, T("…", 120, GY - 140, 40, INK, 900));
  s += vapor(t, 230, GY - 160, 120, 90, 16, 1);
  var k = u > 3.6 ? 1 : 0;
  s += spark(286, GY - 100, 36, t, k);
  if (u > 3.9) s += ring(286, GY - 100, 70, t, ease((u - 3.9) / 0.6)) + '<circle cx="286" cy="' + (GY - 100) + '" r="' + f(70 + Math.sin(t * 20) * 6) + '" fill="url(#glowO)" opacity=".7"/>';
  return s + label(270, GY - 150, 130, 420, "الأبخرة", GREY, ease((u - 0.6) / 0.6), 22);
});
// 20: أول طلمبة لتوزيع الوقود: سيلفانس باوزر سنة ١٨٨٥
shot(20, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="#c9a979" opacity="' + f(0.35 * ease(u / 1.5)) + '"/>';
  s += R(-600, 780, 1840, 400, "#cdb58c", 0) + line(-600, 780, 1240, 780, INK, 3);
  s += bowser(330, 780, 1.25, t);
  s += numBox(ar(1885), 320, 180, (u - 2.8) / 0.5, 36);
  return s + label(330, 520, 150, 300, "باوزر", ORANGE, ease((u - 1.4) / 0.6), 26);
});
