// إزاي السد العالي بيولد كهربا؟ مشهد لكل سطر (0 لـ20)، بستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
var STILL = {};
var WATER = "#8fb3cf", WATERD = "#6a92b4", ROCK = "#c4a57c", ROCKD = "#a88a62", CU = "#c27a3a", STEEL = "#9aa0a6", SKY = "#dfe7e6", NIGHT = "#2c3442", GLOWY = "#f3d27a", LEAF = "#7f9a45";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function hatchR(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>'; }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (1 + 0.04 * Math.sin(x + y)), inner); }
function qMark(x, y, k) { return bubble(x, y, k, circle(0, 0, 62, BONE, false, 3) + T("؟", 0, 34, 100, ORANGE, 900)); }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// رقم في بوكس غامق (من اليمين للشمال عشان الكلام العربي)
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
// سهم بالراسين (قياس)
function dim(x1, y1, x2, y2, k) { if (k <= 0) return ""; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return arrow(mx, my, lerp(mx, x1, k), lerp(my, y1, k), INK, 2.4, 1) + arrow(mx, my, lerp(mx, x2, k), lerp(my, y2, k), INK, 2.4, 1); }

// ── مية ──
function wavePts(x0, x1, y, t, amp, wl) { var s = "", n = Math.max(6, Math.round((x1 - x0) / 14)); for (var i = 0; i <= n; i++) { var x = lerp(x0, x1, i / n); s += " L" + f(x) + " " + f(y + Math.sin(x / (wl || 40) + t * 2.2) * (amp == null ? 4 : amp)); } return s; }
function water(x0, x1, yTop, yBot, t, amp, col) {
  var d = "M" + f(x0) + " " + f(yBot) + wavePts(x0, x1, yTop, t, amp) + " L" + f(x1) + " " + f(yBot) + " Z", s = shape(d, col || WATER, false, 2);
  for (var i = 0; i < Math.max(2, (x1 - x0) / 90); i++) { var yy = lerp(yTop + 18, yBot - 10, hash(i + 4)), xx = wrap(x0 + hash(i) * (x1 - x0) + t * 22, x0 + 10, x1 - 40); if (yy < yBot - 6) s += line(xx, yy, xx + 26, yy, "#fff", 2, ' opacity=".55"'); }
  return s;
}
// خطوط سريان (مية بتجري) في اتجاه
function flow(t, x1, y1, x2, y2, n, spread, sp, col) { var s = "", dx = x2 - x1, dy = y2 - y1, L_ = Math.hypot(dx, dy), nx = -dy / L_, ny = dx / L_; for (var i = 0; i < n; i++) { var o = (hash(i + 9) - 0.5) * spread, p = wrap(hash(i) + t * (sp || 0.8), 0, 1), q = Math.min(1, p + 0.12); s += op(Math.sin(p * Math.PI) * 1.2, line(x1 + dx * p + nx * o, y1 + dy * p + ny * o, x1 + dx * q + nx * o, y1 + dy * q + ny * o, col || "#fff", 3)); } return s; }
// نقطة مية
function drop(x, y, s) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", WATER, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
// صاعقة كهربا
function bolt(x, y, s, col) { return G(x, y, s || 1, shape("M8 -40 L-18 6 L-2 6 L-10 40 L18 -8 L2 -8 Z", col || GLOWY, false, 2.4)); }
// نبضات كهربا ماشية على خط
function pulses(t, pts, n, sp, col) { var s = "", L_ = 0, seg = []; for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L_ += l; } for (var k = 0; k < n; k++) { var dd = wrap(k / n * L_ + t * (sp || 120), 0, L_), j = 0; while (j < seg.length - 1 && dd > seg[j]) { dd -= seg[j]; j++; } var p = dd / seg[j], x = lerp(pts[j][0], pts[j + 1][0], p), y = lerp(pts[j][1], pts[j + 1][1], p); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="10" fill="url(#glowO)"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + GLOWY + '" stroke="' + INK + '" stroke-width="1"/>'; } return s; }
function poly(pts, col, w) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(" L") + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" fill="none" stroke-linejoin="round"/>'; }

// المية جوه أنبوبة: خطوط بيضا ماشية على طول المسار (لحد نسبة p من طوله)
function pathLen(pts) { var L_ = 0; for (var i = 1; i < pts.length; i++) L_ += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L_; }
function along(pts, dd) { for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (dd <= l || i === pts.length - 1) { var p = clamp(dd / l); return [lerp(pts[i - 1][0], pts[i][0], p), lerp(pts[i - 1][1], pts[i][1], p), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; } dd -= l; } }
function tube(pts, w, col, p, ex) { return '<path d="M' + pts.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(" L") + '" pathLength="1" stroke-dasharray="' + f(clamp(p == null ? 1 : p)) + ' 2" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linejoin="round" stroke-linecap="butt"' + (ex || "") + '/>'; }
function flowPts(t, pts, n, sp, p, len) { var L_ = pathLen(pts), s = "", lim = L_ * (p == null ? 1 : p); for (var k = 0; k < n; k++) { var dd = wrap(k / n * L_ + t * (sp || 200), 0, L_); if (dd > lim - 14) continue; var a = along(pts, dd), l2 = len || 14; s += line(a[0], a[1], a[0] + Math.cos(a[2]) * l2, a[1] + Math.sin(a[2]) * l2, "#fff", 2.4, ' opacity=".85"'); } return s; }

// ── السد في قطاع (نفس الرسمة من المشهد ٥ لـ١١ و١٨): بحيرة شمال عالية، والسد، ومحطة الكهربا، والمية الواطية يمين ──
// o.tunnel (0..1) النفق بيتحفر، o.gate (0..1) البوابة بتتفتح، o.fill (0..1) المية ماشية في النفق، o.spin زاوية التربينة، o.cut = المحطة من جوه
var LAKE_Y = 400, TAIL_Y = 640, BED = 700;
var TUN = [[95, 600], [118, 740], [200, 792], [380, 800], [400, 794]], DRAFT = [[440, 800], [490, 790], [515, 690]];
function section(t, o) {
  o = o || {};
  var s = '<rect x="-600" y="-600" width="1840" height="1300" fill="' + SKY + '"/>';
  s += R(-600, BED, 1840, 900, ROCK, 2) + hatchR(-600, BED, 1840, 900);
  for (var i = 0; i < 16; i++) s += circle(-200 + hash(i) * 1100, BED + 60 + hash(i + 2) * 300, 5 + hash(i + 5) * 9, ROCKD, false, 1.2);
  s += water(-600, 214, LAKE_Y, BED, t, 5);                       // البحيرة
  s += water(470, 1240, TAIL_Y, BED, t + 1, 3);                   // المية بعد السد
  // جسم السد (ردم بحجارة وقلب طين)
  s += shape("M140 " + BED + " L215 380 L245 380 L330 " + BED + " Z", "#d8cfbe", true, 2.4);
  s += shape("M200 " + BED + " L222 380 L238 380 L262 " + BED + " Z", "#a99474", false, 1.4);
  s += R(208, 368, 44, 14, SLAB, 1.8, 2);
  var cut = o.cut || 0;
  if (o.tunnel) {
    var tp = o.tunnel;
    s += tube(TUN, 34, INK, tp) + tube(TUN, 28, "#4e463f", tp);
    if (o.fill) s += tube(TUN, 22, WATER, o.fill) + flowPts(t, TUN, 14, 260, o.fill);
    // البوابة: برج بيطلع لسطح البحيرة وبوابة بتطلع لفوق
    if (tp > 0.05) { var g = o.gate || 0; s += R(76, 380, 8, 220, STEEL, 1.4) + R(84, 572 - g * 70, 24, 56, STEEL, 2, 2) + hatchR(84, 572 - g * 70, 24, 56); }
  }
  // محطة الكهربا (لو cut بتبان من جوه)
  s += R(360, 540, 120, 160, "#d8cbb0", 2.2) + op(1 - cut, hatchR(360, 540, 120, 160)) + R(352, 528, 136, 16, SLAB, 2, 2);
  if (!cut) for (var w = 0; w < 3; w++) s += R(374 + w * 34, 570, 22, 30, "#a9b6bf", 1.4, 2);
  if (cut) {
    s += op(cut, R(366, 548, 108, 148, PAPER, 1.4) + R(398, 704, 44, 120, "#6d655c", 1.6, 4));
    var sp = o.spin || 0, st = "";
    for (var y = 640; y < 790; y += 18) { var yy = wrap(y + sp * 0.6, 636, 790); st += line(414, yy, 426, yy - 8, "#fff", 1.6, ' opacity=".5"'); }
    s += op(cut, R(413, 630, 14, 150, "#8b8f96", 1.6) + clipR(413, 630, 14, 150, st));
    // المولد فوق
    s += op(cut, R(380, 590, 80, 46, "#b4b0a6", 2, 6) + '<ellipse cx="420" cy="590" rx="40" ry="9" fill="#cfcac0" stroke="' + INK + '" stroke-width="1.8"/>' + R(386, 600, 12, 28, CU, 1.2, 2) + R(402, 600, 12, 28, CU, 1.2, 2) + R(426, 600, 12, 28, CU, 1.2, 2) + R(442, 600, 12, 28, CU, 1.2, 2));
    // التربينة تحت + أنبوبة الخروج
    s += tube(DRAFT, 30, INK, 1) + tube(DRAFT, 24, "#4e463f", 1);
    if (o.fill >= 1) s += tube(DRAFT, 18, WATER, 1) + flowPts(t, DRAFT, 6, 120, 1);
    s += op(cut, circle(420, 795, 30, STEEL, true, 2.2) + runner(420, 795, 26, sp, 9));
  }
  return s;
}

// ── التربينة (فرانسيس) من قدام: محور وريش متقوسة. a = زاوية بالدرجات ──
function runner(x, y, r, a, n) {
  n = n || 13; var s = circle(x, y, r, "#b9bec4", false, 2.4), hub = r * 0.3;
  for (var i = 0; i < n; i++) {
    var q = (a + i * 360 / n) * Math.PI / 180, q2 = q + 0.9;
    var x1 = x + Math.cos(q) * hub, y1 = y + Math.sin(q) * hub, x2 = x + Math.cos(q2) * r * 0.95, y2 = y + Math.sin(q2) * r * 0.95, cx = x + Math.cos(q + 0.2) * r * 0.75, cy = y + Math.sin(q + 0.2) * r * 0.75;
    s += '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f(cx) + ' ' + f(cy) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + INK + '" stroke-width="' + f(Math.max(3, r * 0.07)) + '" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f(cx) + ' ' + f(cy) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + STEEL + '" stroke-width="' + f(Math.max(1.5, r * 0.045)) + '" fill="none" stroke-linecap="round"/>';
  }
  return s + circle(x, y, hub, "#7d838a", true, 2.2) + circle(x, y, hub * 0.35, INK, false, 1);
}
// ── المولد من فوق: ملفات نحاس ثابتة حوالين مغناطيس بيلف. a زاوية ──
function genTop(x, y, R_, a, glow) {
  var s = circle(x, y, R_, "#b4b0a6", true, 2.6) + circle(x, y, R_ * 0.72, PAPER, false, 2);
  for (var i = 0; i < 18; i++) { var q = i * 20; s += G(x, y, 1, R(-14, -R_ * 0.92, 28, R_ * 0.2, CU, 1.6, 3) + (glow ? '<rect x="-14" y="' + f(-R_ * 0.92) + '" width="28" height="' + f(R_ * 0.2) + '" rx="3" fill="#ffd27a" opacity="' + f(0.25 + 0.35 * Math.max(0, Math.sin(a * Math.PI / 45 - i * 0.7))) + '"/>' : ""), q); }
  var rr = R_ * 0.64, p = "";
  for (var k = 0; k < 8; k++) { var a0 = (a + k * 45 - 21) * Math.PI / 180, a1 = (a + k * 45 + 21) * Math.PI / 180, am = (a + k * 45) * Math.PI / 180;
    p += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.cos(a0) * rr) + ' ' + f(y + Math.sin(a0) * rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 1 ' + f(x + Math.cos(a1) * rr) + ' ' + f(y + Math.sin(a1) * rr) + ' Z" fill="' + (k % 2 ? BLUE : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>';
    p += T(k % 2 ? "S" : "N", x + Math.cos(am) * rr * 0.72, y + Math.sin(am) * rr * 0.72 + 9, 26, "#fff", 900); }
  return s + p + circle(x, y, R_ * 0.16, "#7d838a", true, 2.2);
}
// برج ضغط عالي
function pylon(x, yB, h) {
  var w = h * 0.32, s = '<g stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linejoin="round">';
  s += '<path d="M' + f(x - w / 2) + ' ' + f(yB) + ' L' + f(x - 8) + ' ' + f(yB - h) + ' M' + f(x + w / 2) + ' ' + f(yB) + ' L' + f(x + 8) + ' ' + f(yB - h) + '"/>';
  for (var i = 0; i < 5; i++) { var y0 = yB - h * i / 5, y1 = yB - h * (i + 1) / 5, w0 = lerp(w / 2, 8, i / 5), w1 = lerp(w / 2, 8, (i + 1) / 5); s += '<path d="M' + f(x - w0) + ' ' + f(y0) + ' L' + f(x + w1) + ' ' + f(y1) + ' M' + f(x + w0) + ' ' + f(y0) + ' L' + f(x - w1) + ' ' + f(y1) + ' M' + f(x - w1) + ' ' + f(y1) + ' L' + f(x + w1) + ' ' + f(y1) + '"/>'; }
  s += '<path d="M' + f(x - w * 0.9) + ' ' + f(yB - h * 0.82) + ' H' + f(x + w * 0.9) + ' M' + f(x - w * 0.6) + ' ' + f(yB - h * 0.96) + ' H' + f(x + w * 0.6) + '"/></g>';
  return s;
}
function sag(x1, y1, x2, y2) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f((x1 + x2) / 2) + ' ' + f((y1 + y2) / 2 + 40) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
function sagPts(x1, y1, x2, y2) { var p = []; for (var i = 0; i <= 8; i++) { var k = i / 8, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 40; p.push([(1 - k) * (1 - k) * x1 + 2 * k * (1 - k) * mx + k * k * x2, (1 - k) * (1 - k) * y1 + 2 * k * (1 - k) * my + k * k * y2]); } return p; }
// بيت (lit = شبابيك منورة)
function house(x, yB, w, h, lit, t) {
  var s = R(x, yB - h, w, h, "#d9cbb0", 2) + hatchR(x, yB - h, w, h);
  for (var r = 0; r < Math.floor(h / 46); r++) for (var c = 0; c < Math.floor(w / 40); c++) { var on = lit && hash(r * 7 + c + x) < 0.85, fx = x + 12 + c * 40, fy = yB - h + 14 + r * 46; s += (on ? '<circle cx="' + f(fx + 9) + '" cy="' + f(fy + 12) + '" r="20" fill="url(#glowW)" opacity="' + f(0.6 + 0.3 * Math.sin(t * 3 + c + r)) + '"/>' : "") + R(fx, fy, 18, 24, on ? GLOWY : "#6f7780", 1.4, 1); }
  return s;
}
// خريطة مصر المبسطة والنيل
var EGYPT = "M110 300 Q270 262 425 290 L505 272 L472 405 L440 328 L468 440 L545 650 L110 650 Z";
var NILE = [[420, 650], [430, 600], [412, 540], [420, 470], [395, 400], [372, 345], [362, 310]];
function egypt(t, o) {
  o = o || {};
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#cfe0e6"/>' + shape(EGYPT, "#e8d9b5", true, 2.4);
  s += poly(NILE, BLUE, 9) + shape("M362 312 L330 280 L400 280 Z", "#a9c48a", false, 1.6) + poly(NILE, WATER, 5);
  return s;
}

// لمبة حقيقية متعلقة: دواية، وقلاووظ، وإزازة كمترية، وفتلة منورة (x,y = أول الدواية من فوق)
function bulb(x, y, t, sc) {
  var fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.3), s = "";
  s += '<circle cx="0" cy="175" r="' + f(170 * fl) + '" fill="url(#glowW)"/>';
  for (var i = 0; i < 10; i++) { var q = (i / 10) * Math.PI * 2 + 0.3, r0 = 105 + 6 * Math.sin(t * 4 + i), r1 = r0 + 26 + 10 * Math.sin(t * 5 + i * 2); s += op(0.7 * fl, line(Math.cos(q) * r0, 175 + Math.sin(q) * r0, Math.cos(q) * r1, 175 + Math.sin(q) * r1, "#e0a93a", 4)); }
  s += R(-24, 0, 48, 46, "#4a4440", 2.4, 6) + R(-24, 0, 48, 46, "url(#hatchW)", 0, 6);
  s += shape("M-20 46 H20 L19 84 Q0 92 -19 84 Z", "#b9bec4", false, 2.2);
  for (var k = 0; k < 4; k++) s += '<path d="M-21 ' + f(52 + k * 8) + ' Q0 ' + f(60 + k * 8) + ' 21 ' + f(52 + k * 8) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  var glass = "M-18 86 C-18 110 -72 122 -72 176 A72 72 0 0 0 72 176 C72 122 18 110 18 86 Z";
  s += '<path d="' + glass + '" fill="#fff4cc" opacity=".92" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<circle cx="0" cy="160" r="' + f(46 * fl) + '" fill="url(#glowO)" opacity=".55"/>';
  s += line(-8, 90, -22, 156, INK, 2) + line(8, 90, 22, 156, INK, 2) + line(0, 90, 0, 128, INK, 1.6);
  var c = "M-22 156"; for (var j = 0; j < 8; j++) c += " Q" + f(-22 + j * 5.5 + 2.75) + " " + f(j % 2 ? 166 : 146) + " " + f(-22 + (j + 1) * 5.5) + " 156";
  s += '<path d="' + c + '" stroke="#fff1a8" stroke-width="7" fill="none" opacity="' + f(0.8 * fl) + '"/><path d="' + c + '" stroke="' + ORANGE + '" stroke-width="2.6" fill="none"/>';
  s += '<path d="M-48 150 Q-52 186 -30 214" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
  return G(x, y, sc || 1, s);
}

// ════════════════ المشاهد ════════════════
// 0: لمبة الأوضة، والسلك طالع من الشباك لحد السد في أسوان
shot(0, camMove([250, 500, 1.35], [320, 520, 1.0]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2000, "#e9dcc2", 0) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/>';
  s += R(-600, 860, 1840, 600, "#b99c74", 2) + hatchR(-600, 860, 1840, 600);
  // الشباك وبرة: النيل والسد
  var win = '<rect x="360" y="260" width="240" height="320" fill="' + SKY + '"/>' + water(360, 600, 470, 600, t, 3) + R(372, 440, 216, 24, "#d8cfbe", 1.6) + hatchR(372, 440, 216, 24) + shape("M360 470 L360 440 L380 430 L380 470 Z", ROCK, false, 1) + sunS(540, 320, 22, t);
  s += clipR(360, 260, 240, 320, win) + R(350, 250, 260, 340, "none", 10) + R(350, 250, 260, 340, "none", 3) + line(480, 250, 480, 590, INK, 4);
  // السلك من السقف للشباك ونبضات ماشية للمبة
  var wire = [[470, 455], [470, 230], [470, 150], [200, 150], [200, 300]];
  s += poly(wire, INK, 3.4) + pulses(t, wire, 4, 150);
  s += bulb(200, 300, t, 1.15);
  s += label(470, 452, 520, 700, "أسوان", ORANGE, ease((u - 1.6) / 0.8));
  return s;
});
// 1: نقطة مية بتنزل وتتحول لشرارة
shot(1, camPush(320, 520, 1.05, 1.15), function (u, d, t) {
  var s = paper(), p = wrap(u, 0, 1.1) / 1.1, y = lerp(250, 560, Math.min(1, p * 1.5)), hit = p > 0.66;
  if (!hit) s += drop(320, y, 2.4);
  else { var k = (p - 0.66) / 0.34; s += '<circle cx="320" cy="560" r="' + f(120 * k) + '" fill="url(#glowO)" opacity="' + f(1 - k) + '"/>' + bolt(320, 560, 2 + k * 1.2); }
  s += water(140, 500, 640, 720, t, 3);
  return s + qMark(470, 330, (u - 0.6) / 0.5);
});
// 2: السد من قدام: طوله أربعة كيلو وارتفاعه ١١١ متر، والعربيات ماشية فوقه
shot(2, camMove([320, 520, 0.95], [320, 560, 1.05]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SKY + '"/>';
  s += water(-600, 1240, 455, 520, t, 3, WATERD);        // البحيرة ورا
  s += shape("M-600 430 L60 430 L70 760 L-600 760 Z", ROCK, true) + shape("M580 430 L1240 420 L1240 760 L570 760 Z", ROCK, true);
  var k = ease(u / 1.4), wall = R(70, 470, 500 * k, 180, "#d8cfbe", 2.4) + hatchR(70, 470, 500 * k, 180);
  s += wall + R(70, 460, 500 * k, 14, SLAB, 1.8);
  for (var i = 0; i < 4; i++) { var cx = wrap(70 + hash(i) * 500 + t * (i % 2 ? 60 : -60), 80, 540); if (cx < 70 + 500 * k - 30) s += R(cx, 448, 26, 12, [ORANGE, BLUE, OLIVE, "#d4a23a"][i], 1.4, 3); }
  s += water(240, 400, 650, 1000, t, 2) + flow(t, 320, 660, 320, 980, 6, 120, 0.6);
  s += shape("M70 650 L240 650 L240 1000 L-600 1000 L-600 760 L70 760 Z", ROCK, true) + shape("M570 650 L400 650 L400 1000 L1240 1000 L1240 760 L570 760 Z", ROCK, true);
  s += dim(70, 400, 570, 400, ease((u - 1.2) / 0.8)) + nb("≈ " + ar(4) + " كم", 320, 360, (u - 1.6) / 0.4, 20);
  s += dim(125, 474, 125, 646, ease((u - 2.8) / 0.7)) + nb(ar(111) + " م", 205, 560, (u - 3.2) / 0.4, 18);
  return s;
});
// 3: خريطة: ورا السد اتكونت بحيرة ناصر وطولها حوالي ٥٠٠ كيلو
shot(3, camMove([420, 640, 1.7], [400, 560, 1.15]), function (u, d, t) {
  var s = egypt(t), k = ease((u - 0.3) / 2.4);
  // البحيرة بتتملي من السد لجنوب
  var len = 290 * k, lk = "M418 590 C440 " + f(600 + len * 0.3) + " 470 " + f(600 + len * 0.6) + " 450 " + f(600 + len) + " C430 " + f(600 + len * 0.7) + " 395 " + f(600 + len * 0.4) + " 412 590 Z";
  if (k > 0.02) s += shape(lk, WATER, false, 2) + '<path d="' + lk + '" fill="url(#hatchW)"/>';
  s += R(402, 584, 34, 9, INK, 0, 2) + label(410, 588, 220, 560, "السد", INK, ease((u - 0.2) / 0.6));
  s += label(450, 600 + len * 0.6, 520, 780, "بحيرة ناصر", BLUE, ease((u - 1.2) / 0.8));
  s += dim(560, 590, 560, 890, ease((u - 2.4) / 0.6)) + nb("≈ " + ar(500) + " كم", 470, 950, (u - 2.8) / 0.4, 18);
  return s;
});
// 4: البحيرة شايلة أكتر من ١٦٠ مليار متر مكعب
shot(4, camPush(320, 540, 1.0, 1.1), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SKY + '"/>' + water(-600, 1240, 520, 1400, t, 7);
  for (var i = 0; i < 5; i++) { var x = 80 + i * 120, y = 640 + (i % 2) * 120; s += G(x, y + Math.sin(t * 2 + i) * 6, 1, R(-38, -38, 76, 76, "#b8d0e2", 2, 4) + '<path d="M-38 -38 l14 -14 h76 l-14 14 M38 -38 l14 -14 v76 l-14 14" stroke="' + INK + '" stroke-width="2" fill="#a2bfd6"/>' ); }
  var n = Math.round(160 * ease((u - 0.3) / 2.2));
  s += nb("أكتر من " + ar(n) + " مليار م³", 320, 360, (u - 0.2) / 0.4, 24);
  return s;
});
// 5: فرق المستوى: البحيرة عالية والمية بعد السد واطية (≈ ٧٠ متر)
shot(5, camMove([320, 560, 1.15], [320, 560, 1.0]), function (u, d, t) {
  var s = section(t), k = ease((u - 0.8) / 0.8);
  s += op(k, line(214, LAKE_Y, 620, LAKE_Y, INK, 2, ' stroke-dasharray="8 7"')) + dim(585, LAKE_Y + 4, 585, TAIL_Y - 4, ease((u - 1.4) / 0.7));
  s += nb("≈ " + ar(70) + " م", 560, 340, (u - 2.0) / 0.4, 18) + label(60, LAKE_Y + 60, 60, 300, "عالية", BLUE, ease((u - 0.3) / 0.8)) + label(560, TAIL_Y + 30, 560, 860, "واطية", BLUE, ease((u - 0.8) / 0.8));
  return s;
});
// 6: الفرق ده هو السر: المية اللي فوق بتضغط عايزة تنزل
shot(6, camPush(250, 560, 1.0, 1.15), function (u, d, t) {
  var s = section(t);
  for (var i = 0; i < 4; i++) s += arrow(30, 450 + i * 60, 30 + 120 + 15 * Math.sin(t * 5 + i), 470 + i * 60 + 30, ORANGE, 5, ease((u - 0.3 - i * 0.15) / 0.5));
  s += ring(237, 540, 130, t, ease((u - 0.9) / 0.8)) + bubble(110, 300, (u - 1.4) / 0.4, R(-70, -30, 140, 60, ORANGE, 2, 10) + T("السر!", 0, 12, 30, "#fff", 900));
  return s;
});
// 7: نفس الرسمة: النفق بيتحفر في الصخر جنب السد، وتكبير فيه الست أنفاق (قطر ≈ ١٥ متر)
shot(7, camMove([300, 600, 1.05], [280, 640, 1.15]), function (u, d, t) {
  var s = section(t, { tunnel: ease((u - 0.2) / 1.6) });
  s += label(290, 800, 320, 930, "نفق", OLIVE, ease((u - 1.0) / 0.8));
  var tun = R(-200, -200, 400, 400, ROCK, 0) + '<rect x="-200" y="-200" width="400" height="400" fill="url(#hatchD)"/>';
  for (var j = 0; j < 6; j++) { var x = -70 + (j % 3) * 70, y = j < 3 ? -34 : 40, k = pop((u - 1.6 - j * 0.25) / 0.35); if (k <= 0) continue; var c = circle(0, 0, 28, "#3b342e", false, 2.4); for (var r = 1; r < 4; r++) c += '<circle r="' + f(28 * (1 - wrap(r / 4 + t * 0.4, 0, 1))) + '" fill="none" stroke="#6a5e52" stroke-width="1.6"/>'; tun += G(x, y, k, c) + G(x, y - 40, 0.75, callout(ar(j + 1), 0, 0, (u - 1.7 - j * 0.25) / 0.3)); }
  s += inset(430, 360, 115, tun, (u - 1.3) / 0.4);
  if (u > 1.3) s += line(300, 790, 380, 450, INK, 1.6, ' stroke-dasharray="5 5"');
  s += dim(332, 445, 388, 445, ease((u - 3.4) / 0.6)) + nb("≈ " + ar(15) + " م", 360, 520, (u - 3.8) / 0.4, 14);
  return s;
});
// 8: البوابة بتتفتح والمية بتنزل في النفق بسرعة (الكاميرا ماشية مع المية)
shot(8, camMove([140, 620, 1.6], [300, 740, 1.4]), function (u, d, t) {
  var g = ease((u - 0.2) / 1.0), fl = ease((u - 0.7) / 2.4), s = section(t, { tunnel: 1, gate: g, fill: fl });
  s += label(96, 520 - g * 70, 200, 440, "البوابة", OLIVE, ease((u - 0.2) / 0.7), 15);
  if (fl > 0.05) { var a = along(TUN, pathLen(TUN) * fl); s += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="26" fill="url(#glowW)"/>' + arrows(t, a[0] - 70, a[1] - 40, a[0] - 10, a[1] - 6, 3, ORANGE, 30); }
  return s;
});
// 9: في آخر النفق التربينة (تحت المحطة)، وتكبير ليها من قدام: ريش متقوسة
shot(9, camMove([380, 760, 1.5], [420, 740, 2.0]), function (u, d, t) {
  var a = t * 40, s = section(t, { tunnel: 1, gate: 1, fill: 1, cut: ease(u / 0.8), spin: a });
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + circle(0, 0, 92, "#cfcac0", true, 2.4) + runner(0, 0, 80, a);
  s += inset(420, 600, 100, inner, (u - 0.8) / 0.4) + op(ease((u - 0.8) / 0.4), line(420, 700, 420, 770, INK, 1.4, ' stroke-dasharray="4 4"'));
  s += label(420, 795, 470, 900, "تربينة", OLIVE, ease((u - 0.5) / 0.8), 12) + label(455, 565, 392, 505, "ريش متقوسة", ORANGE, ease((u - 2.0) / 0.8), 11);
  return s;
});
// 10: المية بتخبط في الريش فالتربينة تلف ≈ ١٠٠ لفة في الدقيقة
shot(10, camMove([420, 740, 2.0], [420, 740, 2.1]), function (u, d, t) {
  var sp = lerp(40, 260, ease(u / 1.5)), a = t * sp, s = section(t, { tunnel: 1, gate: 1, fill: 1, cut: 1, spin: a });
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="' + PAPER + '"/>' + circle(0, 0, 92, "#cfcac0", true, 2.4) + runner(0, 0, 80, a);
  for (var i = 0; i < 6; i++) { var q = i * 60 * Math.PI / 180 + t * 0.4; inner += arrow(Math.cos(q) * 118, Math.sin(q) * 118, Math.cos(q + 0.55) * 84, Math.sin(q + 0.55) * 84, BLUE, 3.4, 1); }
  for (var k = 0; k < 3; k++) { var a0 = t * 3 + k * 2.1; inner += op(0.55, '<path d="M' + f(Math.cos(a0) * 60) + ' ' + f(Math.sin(a0) * 60) + ' A60 60 0 0 1 ' + f(Math.cos(a0 + 0.9) * 60) + ' ' + f(Math.sin(a0 + 0.9) * 60) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); }
  s += inset(420, 600, 100, inner, 1) + line(420, 700, 420, 770, INK, 1.4, ' stroke-dasharray="4 4"');
  s += nb(ar(100) + " لفة / دقيقة", 420, 870, (u - 1.6) / 0.4, 12);
  return s;
});
// 11: التربينة متوصلة بعمود حديد طالع لفوق لحد المولد (الكاميرا طالعة مع العمود)
shot(11, camMove([420, 780, 2.1], [420, 640, 2.0]), function (u, d, t) {
  var a = t * 260, s = section(t, { tunnel: 1, gate: 1, fill: 1, cut: 1, spin: a });
  s += ring(420, 613, 52, t, ease((u - 2.0) / 0.7));
  s += label(413, 720, 372, 690, "عمود حديد", OLIVE, ease((u - 0.5) / 0.8), 10) + label(460, 600, 500, 540, "المولد", ORANGE, ease((u - 2.0) / 0.8), 13);
  return s;
});
// 12: جوه المولد: مغناطيس بيلف جوه لفات نحاس
shot(12, camPush(320, 540, 1.15, 1.0), function (u, d, t) {
  var s = paper() + genTop(320, 540, 250, t * 60, false);
  s += label(320 + 70, 540 - 90, 430, 110, "مغناطيس", ORANGE, ease((u - 0.8) / 0.8)) + label(320 - 205, 540 + 90, 90, 900, "سلك نحاس", OLIVE, ease((u - 2.4) / 0.8));
  return s;
});
// 13: المغناطيس بيعدي جنب النحاس فالإلكترونات بتجري = تيار
shot(13, camPush(320, 540, 1.0, 1.1), function (u, d, t) {
  var s = paper(), mx = 320 + Math.sin(t * 2.6) * 200;
  for (var i = 0; i < 4; i++) { var y = 400 + i * 50; s += line(40, y, 600, y, INK, 18) + line(40, y, 600, y, CU, 13) + line(40, y - 3, 600, y - 3, "#e9a96a", 3); }
  s += G(mx, 690, 1, R(-90, -40, 90, 80, ORANGE, 2.4, 4) + R(0, -40, 90, 80, BLUE, 2.4, 4) + T("N", -45, 14, 36, "#fff", 900) + T("S", 45, 14, 36, "#fff", 900)) + arrows(t, mx - 60, 760, mx + 60, 760, 2, GREY, 10);
  var e = ease((u - 0.6) / 0.6);
  for (var j = 0; j < 4; j++) for (var k = 0; k < 9; k++) { var x = wrap(600 - k * 64 - t * 140 - j * 20, 40, 600); s += op(e, circle(x, 400 + j * 50, 6, "#ffe9a8", false, 1.4) + T("−", x, 405 + j * 50, 12, INK, 900)); }
  s += label(500, 400, 560, 250, "إلكترونات", BLUE, ease((u - 1.2) / 0.8)) + arrow(600, 470, 30, 470, ORANGE, 0, 0);
  s += op(ease((u - 3.4) / 0.5), arrow(560, 300, 120, 300, ORANGE, 6, 1) + T("تيار", 340, 280, 30, ORANGE, 900));
  return s;
});
// 14: في المحطة ١٢ مولد، كل واحد ١٧٥ ميجاوات
shot(14, camMove([320, 520, 1.05], [320, 560, 0.98]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2000, "#e2d6bd", 0) + R(-600, 700, 1840, 800, "#cbbd9f", 2) + hatchR(-600, 700, 1840, 800);
  for (var i = 0; i < 12; i++) {
    var row = Math.floor(i / 4), col = i % 4, x = 100 + col * 145 + row * 0, y = 450 + row * 150, on = u > 0.4 + i * 0.22;
    s += (on ? '<circle cx="' + f(x) + '" cy="' + f(y - 10) + '" r="' + f(70 + Math.sin(t * 5 + i) * 5) + '" fill="url(#glowW)"/>' : "") + '<ellipse cx="' + f(x) + '" cy="' + f(y + 30) + '" rx="56" ry="18" fill="#b4b0a6" stroke="' + INK + '" stroke-width="2"/>' + R(x - 56, y - 30, 112, 60, "#b4b0a6", 2) + hatchR(x - 56, y - 30, 112, 60) + '<ellipse cx="' + f(x) + '" cy="' + f(y - 30) + '" rx="56" ry="18" fill="' + (on ? GLOWY : "#cfcac0") + '" stroke="' + INK + '" stroke-width="2"/>' + T(ar(i + 1), x, y + 18, 22, INK, 800);
  }
  s += nb(ar(175) + " ميجاوات", 320, 260, (u - 2.4) / 0.4, 22) + T("لكل مولد", 320, 320, 24, GREY, 700);
  return s;
});
// 15: كلهم مع بعض ≈ ٢١٠٠ ميجاوات
shot(15, camPush(320, 540, 1.0, 1.12), function (u, d, t) {
  var s = paper(), k = ease((u - 0.3) / 1.6);
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2 + t * 0.4, r = lerp(250, 30, k); s += op(1 - k * 0.9, bolt(320 + Math.cos(a) * r, 560 + Math.sin(a) * r, 0.9)); }
  s += '<circle cx="320" cy="560" r="' + f(60 + 120 * k + Math.sin(t * 5) * 6) + '" fill="url(#glowO)" opacity="' + f(k) + '"/>';
  s += T(ar(12) + " × " + ar(175), 320, 330, 34, INK, 800) + nb("≈ " + ar(2100) + " ميجاوات", 320, 800, (u - 1.6) / 0.4, 26) + bubble(320, 560, (u - 1.7) / 0.4, bolt(0, 0, 2.2));
  return s;
});
// 16: الكهربا بتطلع من المولد بحوالي ١٦ ألف فولت
shot(16, camMove([300, 540, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + genTop(170, 560, 150, t * 60, true);
  var w = [[290, 560], [420, 560], [420, 420], [700, 420]];
  s += poly(w, INK, 9) + poly(w, CU, 5) + pulses(t, w, 5, 220);
  s += nb("≈ " + ar(16) + " ألف فولت", 450, 700, (u - 0.8) / 0.4, 22) + label(420, 480, 560, 860, "كابل", OLIVE, ease((u - 0.4) / 0.8));
  return s;
});
// 17: محولات بتعليه لـ٥٠٠ ألف فولت ويسافر في الأسلاك للقاهرة
shot(17, camPan(300, 1180, 540, 1.0), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="2600" height="2000" fill="' + SKY + '"/>' + R(-600, 780, 2600, 800, "#d6c49c", 2) + hatchR(-600, 780, 2600, 800);
  // المحول
  s += R(80, 560, 170, 220, "#9aa58a", 2.6, 6) + hatchR(80, 560, 170, 220);
  for (var i = 0; i < 7; i++) s += R(62, 580 + i * 26, 18, 16, "#7d8770", 1.4) + R(250, 580 + i * 26, 18, 16, "#7d8770", 1.4);
  for (var j = 0; j < 3; j++) s += R(100 + j * 50, 520, 22, 40, BONE, 1.8, 4);
  // الأبراج والأسلاك
  var xs = [400, 640, 880, 1120, 1360], top = 380, pts = [[165, 520]];
  for (var k = 0; k < xs.length; k++) s += pylon(xs[k], 780, 420);
  for (k = 0; k < xs.length; k++) { var x0 = k ? xs[k - 1] : 165, y0 = k ? top + 25 : 520; s += sag(x0, y0, xs[k], top + 25); pts = pts.concat(sagPts(x0, y0, xs[k], top + 25).slice(1)); }
  s += sag(1360, top + 25, 1520, 560); pts = pts.concat(sagPts(1360, top + 25, 1520, 560).slice(1));
  s += pulses(t, pts, 8, 260);
  // القاهرة
  for (var b = 0; b < 5; b++) s += house(1480 + b * 70, 780, 64, 140 + hash(b) * 160, true, t);
  s += label(1600, 640, 1640, 300, "القاهرة", ORANGE, ease((u - 5.0) / 0.8)) + label(165, 600, 160, 900, "محول", OLIVE, ease((u - 0.3) / 0.8));
  var cx = lerp(300, 1180, ease(u / d));
  s += nb(ar(500) + " ألف فولت", cx, 220, (u - 1.0) / 0.4, 22);
  return s;
});
// 18: المية بتطلع من تحت التربينة وتكمل في النيل
shot(18, camMove([440, 740, 1.6], [560, 690, 1.25]), function (u, d, t) {
  var s = section(t, { tunnel: 1, gate: 1, fill: 1, cut: 1, spin: t * 200 });
  s += flow(t, 520, TAIL_Y + 30, 1100, TAIL_Y + 30, 10, 40, 0.5) + arrows(t, 540, 610, 800, 610, 3, BLUE, 30);
  s += label(420, 795, 360, 920, "التربينة", OLIVE, ease((u - 0.4) / 0.8), 14) + label(700, TAIL_Y + 25, 680, 520, "النيل", BLUE, ease((u - 1.6) / 0.8), 16);
  return s;
});
// 19: نفس المية بتنور البيوت وبعدين بتروي الأرض
shot(19, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1110" fill="' + NIGHT + '"/>', k = ease((u - 0.2) / 1.2);
  for (var i = 0; i < 20; i++) s += circle(-40 + hash(i) * 720, 120 + hash(i + 1) * 180, 2 + Math.sin(t * 3 + i), "#fff", false, 0);
  for (var b = 0; b < 5; b++) s += house(30 + b * 120, 505, 100, 110 + hash(b + 3) * 100, u > 0.3 + b * 0.25, t);
  // الغيط
  var g = ease((u - 1.8) / 1.4);
  s += R(-600, 510, 1840, 1000, "#e8d9b5", 2.4) + R(-600, 640, 1840, 500, "#b99c74", 2) + hatchR(-600, 640, 1840, 500);
  s += water(-600, 1240, 600, 650, t, 2) + flow(t, -40, 625, 680, 625, 8, 18, 0.5);
  for (var p = 0; p < 9; p++) for (var r = 0; r < 3; r++) { var x = 40 + p * 70 + r * 20, y = 720 + r * 90, h = 50 * g * (0.7 + 0.3 * hash(p + r)), sw = Math.sin(t * 2 + p) * 5; if (h > 2) s += '<path d="M' + f(x) + ' ' + f(y) + ' Q' + f(x + sw) + ' ' + f(y - h / 2) + ' ' + f(x + sw * 1.6) + ' ' + f(y - h) + '" stroke="' + INK + '" stroke-width="4.4" fill="none"/><path d="M' + f(x) + ' ' + f(y) + ' Q' + f(x + sw) + ' ' + f(y - h / 2) + ' ' + f(x + sw * 1.6) + ' ' + f(y - h) + '" stroke="' + LEAF + '" stroke-width="2.4" fill="none"/>' + shape("M" + f(x + sw) + " " + f(y - h * 0.6) + " q14 -10 22 -2 q-10 8 -22 2 Z", LEAF, false, 1.4); }
  s += line(-600, 510, 1240, 510, INK, 3) + bubble(540, 160, (u - 0.4) / 0.4, lamp(0, 10, t, true, 0.9)) + bubble(560, 980, (u - 2.0) / 0.4, drop(0, 0, 1.2));
  return s;
});
// 20: في السبعينات المحطة كانت بتطلع ≈ نص كهربا مصر
shot(20, camMove([330, 470, 1.15], [320, 560, 0.95]), function (u, d, t) {
  var s = egypt(t), k = ease((u - 1.4) / 1.6);
  s += pill("السبعينات", 300, 210, true, 22);
  s += R(402, 584, 34, 9, INK, 0, 2) + '<circle cx="419" cy="588" r="' + f(36 + Math.sin(t * 5) * 5) + '" fill="url(#glowO)"/>' + pulses(t, NILE.slice(1).map(function (p) { return [p[0], p[1]]; }), 4, 140);
  // دايرة النسبة
  var cx = 320, cy = 820, r = 120, a1 = -Math.PI / 2 + Math.PI * k;
  s += circle(cx, cy, r, BONE, false, 3);
  if (k > 0.01) s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(cx + Math.cos(a1) * r) + ' ' + f(cy + Math.sin(a1) * r) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += nb("≈ " + ar(50) + "٪", cx, cy + 180, (u - 2.8) / 0.4, 22) + T("من كهربا مصر", cx, cy + 238, 22, INK, 800);
  return s;
});
