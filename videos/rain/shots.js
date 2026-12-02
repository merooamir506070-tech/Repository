// إزاي تسوق تحت المطر بأمان؟ مشهد لكل سطر (0 لـ23)، بستايل السكتش (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// رسمات متكررة: الطريق من فوق (road + carTop)، الكاوتش من الجنب (tireSect)، الزجاج من جوه (cockpit)، وزيزو قاعد ورا الدريكسيون (seat).
var STILL = {};
var WATER = "#a9c6d3", WATERD = "#86aabd", ASPH = "#5b5753", GRASS = "#9aa86a", GRAVEL = "#c9bfa8", STEEL = "#8b8f96", TYRE = "#2f2d2b", RED = "#b8332a", ZCAR = "#4f7aa0", OCAR = "#b9b2a2", SHIRT = "#4f7aa0", GLASS = "#c9d6dc";
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function outQ(x) { x = clamp(x); return 1 - (1 - x) * (1 - x); }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function hatchR(x, y, w, h, p) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#' + (p || "hatch") + ')"/>'; }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function qMark(x, y, k, s) { return bubble(x, y, k, G(0, 0, s || 1, circle(0, 0, 56, BONE, false, 3) + T("؟", 0, 30, 90, ORANGE, 900))); }
function tag(x, y, k, text, col, w) { w = w || text.length * 15 + 40; return bubble(x, y, k, R(-w / 2, -30, w, 56, col || BONE, 2.4, 12) + T(text, 0, 10, 26, col && col !== BONE ? "#fff" : INK, 900)); }
function check(x, y, k) { return bubble(x, y, k, circle(0, 0, 30, OLIVE, false, 2.4) + '<path d="M-14 0 L-4 11 L15 -11" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function clip(id, d, inner) { return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function cloud(x, y, s, col) { return G(x, y, s, '<path d="M-60 0 C-62 -26 -30 -34 -18 -20 C-10 -46 30 -44 34 -18 C52 -28 72 -8 60 0 Z" fill="' + (col || "#a7adb0") + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-60 0 C-62 -26 -30 -34 -18 -20 C-10 -46 30 -44 34 -18 C52 -28 72 -8 60 0 Z" fill="url(#hatch)"/>'); }

// ── مطر: خطوط مايلة نازلة على العالم كله. k = كتافته (0..1+) ──
function rain(t, k, x0, x1, y0, y1) {
  if (k <= 0) return ""; x0 = x0 == null ? -300 : x0; x1 = x1 == null ? 940 : x1; y0 = y0 == null ? -400 : y0; y1 = y1 == null ? 1450 : y1;
  var s = "", n = Math.round(90 * k), H = y1 - y0;
  for (var i = 0; i < n; i++) { var x = x0 + hash(i) * (x1 - x0), y = y0 + wrap(hash(i + 50) * H + t * (900 + hash(i + 3) * 300), 0, H); s += line(x, y, x - 9, y + 34, BLUE, 2.2, ' opacity="' + f(0.35 + hash(i + 7) * 0.35) + '"'); }
  return s;
}
// دواير المطر على الأرض (من فوق)
function ripples(t, k, x0, x1, y0, y1) {
  var s = "", n = Math.round(45 * k);
  for (var i = 0; i < n; i++) { var p = (t * 1.1 + hash(i + 20)) % 1, x = x0 + hash(i + 31) * (x1 - x0), y = y0 + hash(i + 62) * (y1 - y0); s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(4 + p * 16) + '" ry="' + f(3 + p * 11) + '" fill="none" stroke="#e9eef0" stroke-width="1.6" opacity="' + f(0.8 * (1 - p)) + '"/>'; }
  return s;
}

// ══ الطريق من فوق: حارتين (150..490)، والعربيات طالعة لفوق ══════════
var RL = 150, RR = 490, LANE_L = 235, LANE_R = 405;
// o: v (سرعة الخطوط بكسل/ثانية)، wet (المطر)، puddle {x,y,r}، shoulder (ركنة جنب الطريق)
function road(t, o) {
  o = o || {}; var v = o.v == null ? 220 : o.v, off = wrap(o.off != null ? o.off : t * v, 0, 100), wet = o.wet == null ? 1 : o.wet;
  var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="' + GRASS + '"/>' + hatchR(-600, -600, 1840, 2300);
  s += '<rect x="' + (RL - 50) + '" y="-600" width="50" height="2300" fill="' + GRAVEL + '"/><rect x="' + RR + '" y="-600" width="' + (o.shoulderW || 50) + '" height="2300" fill="' + GRAVEL + '"/>';
  s += '<rect x="' + RL + '" y="-600" width="' + (RR - RL) + '" height="2300" fill="' + ASPH + '"/><rect x="' + RL + '" y="-600" width="' + (RR - RL) + '" height="2300" fill="url(#aggr)" opacity=".5"/>';
  s += line(RL, -600, RL, 1700, INK, 2.4) + line(RR, -600, RR, 1700, INK, 2.4) + line(RL + 8, -600, RL + 8, 1700, "#f1ead6", 4) + line(RR - 8, -600, RR - 8, 1700, "#f1ead6", 4);
  for (var y = -600; y < 1700; y += 100) s += '<rect x="317" y="' + f(y + off) + '" width="6" height="50" fill="#f1ead6"/>';
  if (wet > 0) {   // لمعة الأسفلت المبلول
    for (var i = 0; i < 10; i++) { var yy = wrap(hash(i + 90) * 1500 + off * 1, -300, 1300); s += line(RL + 20 + hash(i) * 280, yy, RL + 50 + hash(i) * 280, yy + 50, "#cfd8dc", 3, ' opacity="' + f(0.25 * wet) + '"'); }
    s += ripples(t, wet, RL - 40, RR + 40, -300, 1350);
  }
  if (o.puddle) s += puddleTop(o.puddle.x, o.puddle.y + (o.puddle.move ? off : 0), o.puddle.r, t);
  return s;
}
function puddleTop(x, y, r, t) {
  var d = "M" + f(x - r) + " " + f(y);
  for (var a = 0; a <= 6.3; a += 0.35) { var rr = r * (1 + 0.12 * Math.sin(a * 3 + 1)), ry = 0.62; d += " L" + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr * ry); }
  return shape(d + " Z", WATER, false, 2) + ripples(t, 0.25, x - r * 0.7, x + r * 0.7, y - r * 0.3, y + r * 0.3) + '<path d="M' + f(x - r * 0.5) + ' ' + f(y - r * 0.2) + ' q' + f(r * 0.3) + ' -8 ' + f(r * 0.6) + ' 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>';
}
// عربية من فوق مرسومة حوالين (0,0) وقدامها لفوق. o: brake، beam (0..1)، hazard، blink (إشارة: -1 شمال، 1 يمين)، rot
function carTop(x, y, col, t, o) {
  o = o || {}; var s = "", on = Math.sin(t * 10) > 0;
  if (o.beam > 0) s += op(o.beam, '<path d="M-30 -74 L-95 -' + f(74 + 300) + ' L35 -' + f(74 + 300) + ' Z" fill="url(#beamUp)"/><path d="M30 -74 L-35 -' + f(74 + 300) + ' L95 -' + f(74 + 300) + ' Z" fill="url(#beamUp)"/>');
  s += '<ellipse cx="4" cy="6" rx="48" ry="82" fill="' + INK + '" opacity=".22"/>';
  [[-46, -58], [36, -58], [-46, 28], [36, 28]].forEach(function (w) { s += R(w[0], w[1], 10, 30, TYRE, 1.4, 3); });
  s += R(-40, -76, 80, 152, col, 2.2, 24) + '<rect x="-40" y="-76" width="80" height="152" rx="24" fill="url(#hatch)"/>';
  s += shape("M-32 -40 Q0 -50 32 -40 L28 -14 L-28 -14 Z", GLASS, false, 1.8) + R(-29, -12, 58, 48, col, 1.6, 6) + shape("M-28 40 L28 40 L32 58 Q0 64 -32 58 Z", GLASS, false, 1.8);
  s += '<ellipse cx="-24" cy="-72" rx="9" ry="4" fill="#fff3c8" stroke="' + INK + '" stroke-width="1.2"/><ellipse cx="24" cy="-72" rx="9" ry="4" fill="#fff3c8" stroke="' + INK + '" stroke-width="1.2"/>';
  s += R(-34, 70, 16, 6, RED, 1.2, 2) + R(18, 70, 16, 6, RED, 1.2, 2);
  if (o.brake) { var g = 0.75 + 0.25 * Math.sin(t * 14); s += '<circle cx="-26" cy="78" r="' + f(30 * g) + '" fill="url(#glowR)"/><circle cx="26" cy="78" r="' + f(30 * g) + '" fill="url(#glowR)"/>'; }
  var amb = function (sx) { return [[-36 * sx, -70], [36 * sx, -70], [-36 * sx, 70], [36 * sx, 70]]; };
  if ((o.hazard && on)) [[-36, -70], [36, -70], [-36, 70], [36, 70]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="url(#glowA)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#ffb020" stroke="' + INK + '" stroke-width="1"/>'; });
  if (o.blink && on) [[36 * o.blink, -70], [36 * o.blink, 70]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="url(#glowA)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#ffb020" stroke="' + INK + '" stroke-width="1"/>'; });
  return G(x, y, o.s || 1, s, o.rot || 0);
}
// خط مسافة بين نقطتين (سهم بوشين) ومعاه كلام
function span(x, y1, y2, col, k, text) {
  if (k <= 0) return ""; var ye = lerp(y1, y2, clamp(k)), s = line(x, y1, x, ye, col, 4) + line(x - 14, y1, x + 14, y1, col, 4);
  if (k >= 1) s += line(x - 14, y2, x + 14, y2, col, 4);
  return s + (text && k > 0.6 ? op((k - 0.6) / 0.4, T(text, x + 22, (y1 + y2) / 2 + 8, 26, col, 900, "start")) : "");
}

// ══ الكاوتش من الجنب (قطاع): العربية ماشية ناحية الشمال ══════════
// o: film (0..1 سُمك طبقة المية)، grip (0..1 أسهم المسكة)، lift (0..1 الكاوتش راكب على المية)، spin (سرعة اللف)
function tireSect(t, o) {
  o = o || {}; var cx = 330, R0 = 215, gy = 770, film = (o.film || 0) * 26, lift = ease(o.lift || 0) * 46, cy = gy - R0 + 4 - film * (o.lift ? 1 : 0.2) - lift, sp = o.spin == null ? 2.2 : o.spin;
  var s = paper() + rain(t, 0.6, -300, 940, -400, gy);
  // الأسفلت ماشي ناحية اليمين (العربية رايحة شمال)
  var off = wrap(t * 260, 0, 26);
  s += '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="' + ASPH + '"/><g transform="translate(' + f(off) + ' 0)"><rect x="-630" y="' + gy + '" width="1900" height="900" fill="url(#aggr)"/></g>' + line(-600, gy, 1240, gy, INK, 2.6);
  if (film > 0) {
    var d = "M-600 " + f(gy - film);
    for (var x = -600; x <= 1240; x += 12) d += " L" + x + " " + f(gy - film + Math.sin(x / 30 + t * 5) * 2);
    s += '<path d="' + d + ' L1240 ' + gy + ' L-600 ' + gy + ' Z" fill="' + WATER + '" opacity=".9"/><path d="' + d + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  }
  if (lift > 0) {   // إسفين مية بيدخل تحت الكاوتش ويرفعه + موجة قدامه
    s += '<path d="M' + f(cx - 260) + ' ' + f(gy - film) + ' Q' + f(cx - 180) + ' ' + f(gy - film - lift * 1.6) + ' ' + f(cx - 120) + ' ' + f(cy + R0 - 30) + ' L' + f(cx + 120) + ' ' + f(cy + R0 - 10) + ' L' + f(cx + 200) + ' ' + f(gy - film) + ' L' + f(cx + 200) + ' ' + gy + ' L' + f(cx - 260) + ' ' + gy + ' Z" fill="' + WATERD + '" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var j = 0; j < 4; j++) { var q = (t * 1.6 + j / 4) % 1; s += arrow(cx - 240 + q * 200, gy - film / 2 - 4, cx - 200 + q * 200, gy - film / 2 - 4 - q * 10, "#fff", 2, 1); }
  }
  // الكاوتش: بلوكات الداسات بتلف
  var a0 = -t * sp, tread = "";
  for (var i = 0; i < 40; i++) { var a = a0 + i / 40 * 6.283, a2 = a + 6.283 / 40 * 0.62; tread += '<path d="M' + f(cx + Math.cos(a) * (R0 - 22)) + ' ' + f(cy + Math.sin(a) * (R0 - 22)) + ' L' + f(cx + Math.cos(a) * R0) + ' ' + f(cy + Math.sin(a) * R0) + ' L' + f(cx + Math.cos(a2) * R0) + ' ' + f(cy + Math.sin(a2) * R0) + ' L' + f(cx + Math.cos(a2) * (R0 - 22)) + ' ' + f(cy + Math.sin(a2) * (R0 - 22)) + ' Z" fill="#3d3a37" stroke="' + INK + '" stroke-width="1"/>'; }
  s += circle(cx, cy, R0 - 20, TYRE, false, 2.4) + tread + circle(cx, cy, R0 * 0.7, "#3a3735", false, 2) + '<circle cx="' + cx + '" cy="' + f(cy) + '" r="' + f(R0 * 0.7) + '" fill="url(#hatchW)"/>';
  s += circle(cx, cy, R0 * 0.52, STEEL, true, 2);
  for (var k = 0; k < 5; k++) { var b = a0 + k / 5 * 6.283; s += '<path d="M' + f(cx + Math.cos(b) * 22) + ' ' + f(cy + Math.sin(b) * 22) + ' L' + f(cx + Math.cos(b) * R0 * 0.48) + ' ' + f(cy + Math.sin(b) * R0 * 0.48) + '" stroke="#6c7076" stroke-width="18" stroke-linecap="round"/>'; }
  s += circle(cx, cy, 24, "#6c7076", false, 2) + circle(cx, cy, 8, INK, false, 1);
  // أسهم المسكة بين الكاوتش والأرض
  var gn = Math.round((o.grip == null ? 1 : o.grip) * 6);
  for (var m = 0; m < gn; m++) { var gx = cx - 75 + m * 30; s += arrow(gx, gy + 34, gx, gy + 6, ORANGE, 3, 1) + arrow(gx, gy - 40 - film, gx, gy - 12 - film, ORANGE, 3, 1); }
  // رشاش من ورا الكاوتش
  if (film > 0) for (var p = 0; p < 16; p++) { var q2 = (t * 1.4 + hash(p)) % 1, px = cx + 120 + q2 * 260, py = gy - film - Math.sin(q2 * 3.1) * (90 + hash(p + 4) * 80); s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(3 + hash(p + 9) * 4) + '" fill="' + WATERD + '" opacity="' + f(1 - q2) + '"/>'; }
  return s;
}

// ══ الزجاج من جوه العربية ══════════════════════════════
// o: brake (فرامل العربية اللي قدام)، fog (0..1 الزجاج مغطي)، heavy (مطر جامد)، wipe (المساحات)، ahead (مسافة العربية اللي قدام 0 بعيدة..1 قريبة)
function cockpit(t, o) {
  o = o || {}; var WS = "M70 170 L570 170 L620 650 L20 650 Z", id = "ws" + (++CLIPN), hz = 410;
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#3a3633"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatchW)"/>';
  var in_ = '<rect x="0" y="150" width="640" height="520" fill="url(#skyR)"/>' + cloud(wrap(120 + t * 10, -100, 760), 230, 1.4) + cloud(wrap(470 + t * 7, -100, 760), 280, 1.1);
  in_ += '<path d="M0 ' + hz + ' L640 ' + hz + ' L640 680 L0 680 Z" fill="' + GRASS + '"/>' + shape("M296 " + hz + " L344 " + hz + " L640 650 L0 650 Z", ASPH, false, 1.6);
  for (var k = 0; k < 7; k++) { var p = ((k / 7) + t * 0.55) % 1, y = hz + p * p * 240, w = 2 + p * 10, h = 4 + p * p * 40; in_ += '<rect x="' + f(320 - w / 2) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#f1ead6" opacity="' + f(0.4 + p) + '"/>'; }
  var cs = lerp(0.42, 0.95, ease(o.ahead || 0)), cy = lerp(450, 520, ease(o.ahead || 0));   // العربية اللي قدام من ورا
  var car = R(-90, -70, 180, 100, OCAR, 2, 16) + '<rect x="-90" y="-70" width="180" height="100" rx="16" fill="url(#hatch)"/>' + R(-66, -110, 132, 46, OCAR, 2, 14) + R(-56, -102, 112, 32, "#6f7f86", 1.4, 8) + R(-80, -40, 36, 16, RED, 1.4, 3) + R(44, -40, 36, 16, RED, 1.4, 3) + R(-28, -6, 56, 18, BONE, 1.2, 3) + R(-86, 28, 30, 18, TYRE, 1.2, 4) + R(56, 28, 30, 18, TYRE, 1.2, 4);
  if (o.brake) { var g = 0.7 + 0.3 * Math.sin(t * 16); car += '<circle cx="-62" cy="-32" r="' + f(70 * g) + '" fill="url(#glowR)"/><circle cx="62" cy="-32" r="' + f(70 * g) + '" fill="url(#glowR)"/><rect x="-80" y="-40" width="36" height="16" fill="#ff5a3a"/><rect x="44" y="-40" width="36" height="16" fill="#ff5a3a"/>'; }
  in_ += G(320, cy, cs, car) + rain(t, o.heavy ? 2.2 : 1, 0, 640, 150, 680);
  // نقط على الزجاج
  for (var i = 0; i < 46; i++) { var dx = 70 + hash(i + 200) * 520, dy = 180 + hash(i + 300) * 450, life = (t * 0.8 + hash(i + 400)) % 1; in_ += '<ellipse cx="' + f(dx) + '" cy="' + f(dy + life * 14) + '" rx="' + f(4 + hash(i) * 4) + '" ry="' + f(6 + hash(i) * 5) + '" fill="#e8f0f2" stroke="#7d9aa6" stroke-width="1" opacity="' + f(0.85 * (1 - life * 0.6)) + '"/>'; }
  if (o.fog > 0) in_ += '<rect x="0" y="150" width="640" height="520" fill="#dfe5e6" opacity="' + f(o.fog * 0.88) + '"/>' + op(o.fog, rain(t + 3, 1.4, 0, 640, 150, 680));
  // المساحات
  if (o.wipe !== false) { var sw = 0.5 - 0.5 * Math.cos(t * (o.wipeSp || 3.4)), th = (-8 - 150 * sw) * Math.PI / 180; [[190, 650, 300], [430, 650, 280]].forEach(function (w) { in_ += line(w[0], w[1], w[0] + Math.cos(th) * w[2], w[1] + Math.sin(th) * w[2], INK, 7) + line(w[0] + Math.cos(th) * 40, w[1] + Math.sin(th) * 40, w[0] + Math.cos(th) * w[2], w[1] + Math.sin(th) * w[2], "#1d1b19", 4); }); }
  s += clip(id, WS, in_) + '<path d="' + WS + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  // التابلوه والدريكسيون
  s += '<path d="M-600 650 L20 650 Q320 610 620 650 L1240 650 L1240 1800 L-600 1800 Z" fill="#4a4541" stroke="' + INK + '" stroke-width="3"/><path d="M-600 650 L20 650 Q320 610 620 650 L1240 650 L1240 1800 L-600 1800 Z" fill="url(#hatchW)"/>';
  s += R(200, 690, 240, 90, "#2f2c29", 2, 30) + circle(270, 735, 34, "#1f1d1b", false, 2) + circle(370, 735, 34, "#1f1d1b", false, 2) + line(270, 735, 270 - 22, 735 - 18, ORANGE, 3) + line(370, 735, 370 + 20, 735 - 20, ORANGE, 3);
  var st = o.steer || 0;
  s += G(320, 960, 1, '<circle r="200" fill="none" stroke="' + INK + '" stroke-width="40"/><circle r="200" fill="none" stroke="#2b2826" stroke-width="34"/><path d="M-196 10 L-60 30 M196 10 L60 30 M0 60 L0 196" stroke="#2b2826" stroke-width="30" stroke-linecap="round"/>' + circle(0, 20, 62, "#2b2826", false, 3) + circle(0, 20, 22, "#4a4541", false, 2), st);
  return s;
}

// ══ زيزو قاعد ورا الدريكسيون (من الجنب، وشه ناحية الشمال) ══════════
// o: shock (0..1 مخضوض)، finger (0..1 بيرفع صباعه)، shake (هز الراس بلأ)، wet (المطر بره)، glance
function seat(t, o) {
  o = o || {}; var s = paper(), id = "win" + (++CLIPN), WD = "M60 180 L520 180 Q560 180 560 220 L560 560 L40 560 L40 200 Q40 180 60 180 Z";
  s += clip(id, WD, '<rect x="0" y="150" width="600" height="450" fill="url(#skyR)"/>' + G(0, 0, 1, '<path d="M-200 470 L900 470 L900 600 L-200 600 Z" fill="' + GRASS + '"/>') + cloud(wrap(100 - t * 60, -100, 700), 260, 1.3) + cloud(wrap(400 - t * 60, -100, 700), 320, 1) + rain(t, o.heavy ? 2 : 1.1, 0, 600, 150, 600));
  s += '<path d="' + WD + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  s += '<path d="M-600 560 L1240 560 L1240 1800 L-600 1800 Z" fill="#d7ccb4" stroke="' + INK + '" stroke-width="2.4"/><path d="M-600 560 L1240 560 L1240 1800 L-600 1800 Z" fill="url(#hatch)"/>';
  // الكرسي
  s += shape("M420 480 Q470 460 500 490 L540 940 Q520 980 470 970 L400 960 Z", "#6a6460", true) + shape("M390 420 Q430 380 470 410 L478 480 L410 490 Z", "#6a6460", true);
  // التابلوه والدريكسيون (من الجنب)
  s += shape("M-600 660 L80 640 Q130 650 140 700 L130 760 L-600 780 Z", "#4a4541", false) + '<path d="M-600 660 L80 640 Q130 650 140 700 L130 760 L-600 780 Z" fill="url(#hatchW)"/>';
  s += line(40, 760, 150, 690, "#2b2826", 18) + G(170, 670, 1, '<ellipse rx="26" ry="128" fill="none" stroke="' + INK + '" stroke-width="22"/><ellipse rx="26" ry="128" fill="none" stroke="#2b2826" stroke-width="16"/>', -22);
  // زيزو
  var br = Math.sin(t * 1.8) * 1.5, x = 400, y = 960, sh = o.shake ? Math.sin(t * 12) * 9 * o.shake : 0, shk = o.shock || 0, fg = o.finger || 0;
  var z = "";
  if (o.legs) {   // جسمه كامل: الرجلين قاعدين، والرجل اللي قدام داسة على الفرامل
    var TR = "#3d4a5c", pr = 0.5 + 0.5 * Math.sin(t * 3), ky = -24, ax = -236, ay = 168 + pr * 6;
    z += shape("M-60 -40 L80 -40 L110 40 L-60 40 Z", "#6a6460", true);   // قاعدة الكرسي
    z += '<path d="M-10 -30 L-190 ' + ky + ' L' + ax + ' ' + f(ay) + '" fill="none" stroke="' + INK + '" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -30 L-190 ' + ky + ' L' + ax + ' ' + f(ay) + '" fill="none" stroke="' + TR + '" stroke-width="45" stroke-linecap="round" stroke-linejoin="round"/>';
    z += G(ax, ay, 1, shape("M10 -14 L-62 -4 Q-80 8 -66 22 L18 22 Q26 4 10 -14 Z", "#2b2b2b", false, 2.2), -8);   // الجزمة على الدواسة
    z += G(ax - 30, ay + 22, 1, line(30, -240, 10, 0, "#5f6368", 10) + R(-44, 0, 84, 22, ORANGE, 2.4, 6), -8);   // دواسة الفرامل تحت الجزمة
  }
  z += shape("M-62 " + f(-360 + br) + " Q0 " + f(-385 + br) + " 52 " + f(-350 + br) + " Q76 -200 60 0 L-58 0 Q-82 -190 -62 " + f(-360 + br) + " Z", SHIRT, true);
  z += R(-15, -405 + br, 28, 50, SKIN, 1.8, 4);
  var eye = lerp(3.6, 6, shk), brow = lerp(-32, -44, shk);
  z += '<g transform="translate(0 ' + f(-410 + br) + ') rotate(' + f(-6 + sh) + ') scale(1.35)">' + shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  z += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  z += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/><circle cx="-8" cy="-20" r="' + f(eye) + '" fill="' + INK + '"/><path d="M-16 ' + f(brow) + ' Q-8 ' + f(brow - 4) + ' 0 ' + f(brow + 1) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
  z += shk > 0.3 ? '<ellipse cx="-13" cy="11" rx="4" ry="' + f(2 + 4 * shk) + '" fill="' + INK + '"/>' : '<path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
  z += '</g>';
  // الدراع اللي ماسكة الدريكسيون
  var hx = -228, hy = -330, arm = 'M-30 ' + f(-330 + br) + ' Q-110 -230 ' + hx + ' ' + hy;
  z += '<path d="' + arm + '" fill="none" stroke="' + INK + '" stroke-width="34" stroke-linecap="round"/><path d="' + arm + '" fill="none" stroke="' + SHIRT + '" stroke-width="30" stroke-linecap="round"/>' + circle(hx, hy, 15, SKIN, false, 1.6);
  if (fg > 0) {   // الدراع التانية طالعة وصباعه بيتهز «لأ»
    var ax = lerp(-40, -120, ease(fg)), ay = lerp(-250, -520, ease(fg)), arm2 = 'M0 ' + f(-320 + br) + ' Q' + f(ax + 60) + ' ' + f(ay + 120) + ' ' + f(ax) + ' ' + f(ay);
    z += '<path d="' + arm2 + '" fill="none" stroke="' + INK + '" stroke-width="32" stroke-linecap="round"/><path d="' + arm2 + '" fill="none" stroke="' + shade(SHIRT) + '" stroke-width="28" stroke-linecap="round"/>';
    z += G(ax, ay, 1, circle(0, 0, 15, SKIN, false, 1.6) + '<path d="M0 -8 L0 -44" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M0 -8 L0 -44" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>', Math.sin(t * 11) * 16 * ease(fg));
  }
  return s + G(x, y, 1, z);
}
function shade(c) { return c === SHIRT ? "#43698b" : c; }

// ══ عربية من الجنب (وشها ناحية الشمال)، مرسومة حوالين (0,0) والعجل على y=0 ══════════
function carSide(x, y, t, o) {
  o = o || {}; var sp = o.spin == null ? 4 : o.spin, s = "", on = Math.sin(t * 10) > 0;
  if (o.beam > 0) s += op(o.beam, '<path d="M-190 -72 L-560 -150 L-560 30 Z" fill="url(#beamL)"/>');
  s += '<ellipse cx="0" cy="4" rx="200" ry="12" fill="' + INK + '" opacity=".2"/>';
  var body = "M-195 -40 L-195 -78 Q-190 -100 -150 -104 L-90 -110 L-42 -165 Q-32 -176 8 -176 L108 -176 Q140 -173 160 -140 L186 -106 Q198 -98 198 -80 L198 -40 Q198 -24 182 -24 L-180 -24 Q-195 -24 -195 -40 Z";
  s += shape(body, o.col || ZCAR, true, 2.4);
  s += shape("M-80 -112 L-36 -160 L22 -160 L22 -112 Z", GLASS, false, 1.8) + shape("M34 -112 L34 -160 L104 -160 Q126 -158 140 -134 L150 -112 Z", GLASS, false, 1.8);
  if (o.driver) {   // زيزو ورا الدريكسيون، باين من الشباك القدامي
    var br = Math.sin(t * 1.8) * 0.8, hd = '<g transform="translate(0 ' + f(-128 + br) + ') scale(0.52)">' + shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false, 2.6) + shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false, 2.6) + '<circle cx="-8" cy="-20" r="4.4" fill="' + INK + '"/><path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/></g>';
    var inner = shape("M-22 -96 Q-4 -108 22 -104 L30 -80 L-30 -80 Z", SHIRT, true, 1.6) + R(-5, -114 + br, 10, 14, SKIN, 1.2, 2) + hd + '<path d="M-14 -100 Q-36 -104 -50 -116" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M-14 -100 Q-36 -104 -50 -116" stroke="' + SHIRT + '" stroke-width="6" stroke-linecap="round" fill="none"/>' + G(-56, -118, 1, '<ellipse rx="4" ry="16" fill="none" stroke="#2b2826" stroke-width="4"/>', -20) + circle(-50, -116, 3.4, SKIN, false, 1);
    s += clip("dw" + (++CLIPN), "M-80 -112 L-36 -160 L22 -160 L22 -112 Z", inner) + '<path d="M-80 -112 L-36 -160 L22 -160 L22 -112 Z" fill="#dfe8ec" opacity=".25" stroke="' + INK + '" stroke-width="1.8"/>';
  }
  s += line(28, -110, 28, -40, INK, 1.6) + line(-90, -70, -60, -70, INK, 2.4) + line(50, -70, 80, -70, INK, 2.4);
  s += '<ellipse cx="-188" cy="-72" rx="8" ry="12" fill="#fff3c8" stroke="' + INK + '" stroke-width="1.4"/>' + R(188, -86, 10, 22, RED, 1.4, 3);
  if (o.hazard && on) s += '<circle cx="-190" cy="-58" r="30" fill="url(#glowA)"/><circle cx="194" cy="-58" r="30" fill="url(#glowA)"/>';
  if (o.wiper) { var a = (0.5 - 0.5 * Math.cos(t * 3.4)) * 0.9; s += line(-74, -112, -74 + Math.cos(-1.1 - a) * 46, -112 + Math.sin(-1.1 - a) * 46, INK, 4); }
  [-120, 128].forEach(function (wx) {
    s += circle(wx, -38, 40, TYRE, false, 2.4) + circle(wx, -38, 22, STEEL, true, 1.8);
    for (var k = 0; k < 5; k++) { var b = -t * sp + k / 5 * 6.283; s += line(wx + Math.cos(b) * 6, -38 + Math.sin(b) * 6, wx + Math.cos(b) * 20, -38 + Math.sin(b) * 20, "#5f6368", 4); }
  });
  return G(x, y, o.s || 1, s);
}

// عداد سرعة: v من 0 لـ160
function speedo(x, y, r, v, t) {
  var s = circle(x, y, r, "#2f2c29", false, 3) + circle(x, y, r - 14, BONE, false, 2);
  for (var k = 0; k <= 16; k++) { var a = (-225 + k / 16 * 270) * Math.PI / 180, big = k % 2 === 0; s += line(x + Math.cos(a) * (r - 18), y + Math.sin(a) * (r - 18), x + Math.cos(a) * (r - (big ? 44 : 32)), y + Math.sin(a) * (r - (big ? 44 : 32)), INK, big ? 4 : 2); if (big && k % 4 === 0) s += T(ar(k * 10), x + Math.cos(a) * (r - 74), y + Math.sin(a) * (r - 74) + 10, 26, INK, 800); }
  var na = (-225 + clamp(v / 160) * 270 + Math.sin(t * 13) * 0.8) * Math.PI / 180;
  s += '<path d="M' + f(x - Math.cos(na) * 20) + ' ' + f(y - Math.sin(na) * 20) + ' L' + f(x + Math.cos(na) * (r - 40)) + ' ' + f(y + Math.sin(na) * (r - 40)) + '" stroke="' + ORANGE + '" stroke-width="8" stroke-linecap="round"/>' + circle(x, y, 16, INK, false, 2);
  return s + T(ar(Math.round(v)), x, y + r * 0.55, 44, INK, 900) + T("كم/س", x, y + r * 0.55 + 34, 20, GREY, 700);
}
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
// دواسة مع رجل: press 0..1
function pedal(x, y, press, col, text) {
  var p = press * 30;
  var s = line(x, y - 120, x, y - 30 + p * 0.3, "#5f6368", 10) + G(x, y + p * 0.4, 1, R(-55, -40, 110, 70, col || "#3a3735", 2.4, 10) + '<rect x="-55" y="-40" width="110" height="70" rx="10" fill="url(#hatchW)"/>', p * 0.5);
  s += G(x + 20, y - 70 + p * 0.6, 1, shape("M-30 -260 L40 -260 L46 -40 Q60 -10 130 -6 Q160 -2 160 20 L160 40 L-40 40 Q-50 0 -36 -40 Z", "#2b2b2b", false, 2.4) + '<rect x="-36" y="-300" width="80" height="60" fill="' + "#3d4a5c" + '" stroke="' + INK + '" stroke-width="2"/>');
  return s + (text ? T(text, x, y + 110, 30, INK, 900) : "");
}
// كارت صغير بإطار
function card(x, y, w, h, k, inner, id) {
  k = pop(k); if (k <= 0) return ""; id = id || "cd" + (++CLIPN);
  return G(x, y, k, '<rect x="' + f(-w / 2 + 6) + '" y="' + f(-h / 2 + 6) + '" width="' + w + '" height="' + h + '" rx="16" fill="' + INK + '"/>' + clip(id, "M" + f(-w / 2) + " " + f(-h / 2) + " h" + w + " v" + h + " h-" + w + " Z", inner) + R(-w / 2, -h / 2, w, h, "none", 3, 16));
}

// ══════════════════ المشاهد ══════════════════
// 0: من بره: العربية ماشية على الطريق والمطر نازل فوقها من السحاب
shot(0, camMove([320, 600, 0.9], [330, 680, 1.32]), function (u, d, t) {
  var off = wrap(t * 300, 0, 120), gy = 780, s = paper();
  var fl = Math.max(0, Math.sin(t * 1.3) > 0.97 ? 1 : 0);   // برق خفيف
  s += '<rect x="-600" y="-600" width="1840" height="' + (600 + gy) + '" fill="url(#skyR)" opacity=".55"/>' + op(fl * 0.5, '<rect x="-600" y="-600" width="1840" height="' + (600 + gy) + '" fill="#fff"/>');
  s += '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="' + ASPH + '"/>' + line(-600, gy, 1240, gy, INK, 2.4);
  for (var x = -600; x < 1300; x += 120) s += '<rect x="' + f(x + off) + '" y="' + (gy + 70) + '" width="60" height="8" fill="#f1ead6"/>';
  s += ripples(t, 0.7, -300, 940, gy + 10, gy + 200);
  s += cloud(wrap(180 + t * 12, -200, 840), 200, 2.2, "#8f979b") + cloud(wrap(470 + t * 9, -200, 840), 250, 1.7, "#7f878b") + cloud(wrap(-40 + t * 10, -200, 840), 270, 1.5, "#9aa1a4");
  s += rain(t, 1.6, -300, 940, 220, gy);
  s += carSide(330, gy + 6, t, { s: 1.15, spin: 7, beam: 1, wiper: true, driver: true });
  // نقط بتخبط في سقف العربية وتطرطش
  for (var i = 0; i < 8; i++) { var q = (t * 1.5 + hash(i + 70)) % 1, px = 330 + (hash(i + 80) - 0.5) * 260, py = gy + 6 - 1.15 * (i % 2 ? 176 : 110); s += '<circle cx="' + f(px - q * 10) + '" cy="' + f(py - q * 18 + q * q * 30) + '" r="' + f(3 * (1 - q) + 1) + '" fill="' + WATERD + '" opacity="' + f(1 - q) + '"/><circle cx="' + f(px + q * 10) + '" cy="' + f(py - q * 14 + q * q * 26) + '" r="' + f(2.5 * (1 - q) + 1) + '" fill="' + WATERD + '" opacity="' + f(1 - q) + '"/>'; }
  return s;
});
// 1: الطريق من فوق، العربيات ماشية في المطر (بتطلع لفوق)، وآخر المشهد بيوصل لنفس أماكن مشهد 2
shot(1, camMove([380, 780, 1.45], [330, 560, 1.0]), function (u, d, t) {
  var k = clamp(u / d), dy = 280 * (1 - k);
  return road(t, { v: 140 }) + carTop(LANE_L, wrap(1150 - u * 420, -200, 1300), "#a3603f", t, { beam: 0.6 }) + carTop(LANE_R, 330 + dy, OCAR, t, {}) + carTop(LANE_R, 720 + dy, ZCAR, t, {}) + tag(LANE_R, 720 + dy + 120, (u - 0.3) / 0.4, "إنت", ORANGE, 90) + rain(t, 0.5);
});
// 2: العربية اللي قدام فرملت فجأة
shot(2, camMove([360, 560, 1.0], [405, 420, 1.6]), function (u, d, t) {
  var br = u > 0.5;
  return road(t, { v: lerp(260, 180, clamp(u - 0.5)) }) + carTop(LANE_L, 1150 - (u + L(2) - L(1)) * 420, "#a3603f", t, { beam: 0.6 }) + carTop(LANE_R, 330, OCAR, t, { brake: br }) + carTop(LANE_R, 720, ZCAR, t, {}) + (br ? ring(LANE_R, 410, 60, t, ease((u - 0.6) / 0.5)) : "") + rain(t, 0.5);
});
// 3: زيزو داس فرامل بس العربية بتتزحلق
shot(3, camMove([405, 560, 1.4], [405, 480, 1.15]), function (u, d, t) {
  var k = outQ((u - 0.2) / 2.4), y = lerp(720, 450, k), v = 180 * (1 - k);
  var s = road(0, { off: 180 * 2 + 140 * k, wet: 1 }) + ripples(t, 0.6, RL, RR, 0, 1045);
  // أثر الزحلقة
  s += op(k * 2, '<path d="M' + (LANE_R - 30) + ' ' + f(y + 60) + ' L' + (LANE_R - 30) + ' 900 M' + (LANE_R + 30) + ' ' + f(y + 60) + ' L' + (LANE_R + 30) + ' 900" stroke="#d9a62a" stroke-width="10" stroke-dasharray="14 10" opacity=".8"/>');
  s += carTop(LANE_R, 330, OCAR, t, { brake: true }) + carTop(LANE_R + Math.sin(t * 9) * 4 * (1 - k), y, ZCAR, t, { brake: true, rot: Math.sin(t * 7) * 3 * (1 - k) });
  s += span(LANE_R - 110, y - 76, 900, ORANGE, ease((u - 0.8) / 0.8), "");
  return s + tag(200, 230, (u - 1.4) / 0.4, "مش بتقف!", ORANGE) + rain(t, 0.5);
});
// 4: زيزو مخضوض: إيه اللي حصل؟
shot(4, camMove([330, 560, 1.0], [360, 520, 1.15]), function (u, d, t) { return seat(t, { shock: ease(u / 0.3) }) + qMark(470, 310, u / 0.3, 1.1); });
// 5: الكاوتش: طبقة مية بين الكاوتش والأسفلت، والمسكة بتقل
shot(5, camMove([330, 620, 1.0], [330, 720, 1.35]), function (u, d, t) {
  var fl = ease((u - 0.3) / 1.4);
  return tireSect(t, { film: fl, grip: 1 - 0.65 * fl }) + label(330, 600, 560, 360, "الكاوتش", OLIVE, ease((u - 0.2) / 0.6), 20) + label(150, 860, 90, 960, "الأسفلت", OLIVE, ease((u - 0.6) / 0.6), 20) + label(560, 760, 560, 940, "مية", BLUE, ease((u - 1.4) / 0.6), 20) + numBox("مسكة أقل", 330, 230, (u - 2.6) / 0.4, 14);
});
// 6: القاعدة ١: قلل سرعتك تدريجي، وماتفرملش فجأة
shot(6, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var v = lerp(100, 55, ease((u - 0.5) / 2.6));
  return paper() + rain(t, 0.35) + tag(320, 120, u / 0.4, "قاعدة ١", ORANGE) + speedo(320, 400, 190, v, t) + G(320, 800, 0.5, pedal(0, 120, 0.5 + 0.25 * Math.sin(t * 2), "#3a3735", "")) + tag(320, 960, (u - 2.6) / 0.4, "بالراحة", OLIVE);
});
// 7: بس كده؟ لأ، لسه!
shot(7, camMove([340, 520, 1.1], [330, 540, 1.0]), function (u, d, t) { return seat(t, { finger: ease(u / 0.5) }) + tag(470, 300, (u - 0.6) / 0.4, "لأ، لسه!", ORANGE); });
// 8: قبل ما تتحرك: الكاوتش، الفرامل، المساحات
shot(8, camMove([320, 620, 1.2], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + rain(t, 0.4) + '<rect x="-600" y="760" width="1840" height="900" fill="' + ASPH + '"/>' + line(-600, 760, 1240, 760, INK, 2.4) + carSide(320, 760, t, { spin: 0, wiper: u > 4.5, s: 1.35 });
  var A = 1.2, B = 3.4, C = 5.2;
  s += ring(320 - 162, 708, 66, t, ease((u - A) / 0.6)) + label(320 - 162, 708, 110, 520, "الكاوتش", OLIVE, ease((u - A) / 0.6), 20) + check(220, 860, (u - A - 0.8) / 0.4);
  s += inset(470, 450, 95, circle(0, 0, 70, STEEL, true, 2) + R(-80, -26, 46, 52, ORANGE, 2, 8) + circle(0, 0, 18, INK, false, 1), (u - B) / 0.5) + label(320 + 173, 708, 470, 545, "", OLIVE, ease((u - B) / 0.5), 20) + T("الفرامل", 470, 335, 28, OLIVE, 900) + check(560, 520, (u - B - 0.8) / 0.4);
  s += ring(320 - 100, 610, 46, t, ease((u - C) / 0.6)) + label(320 - 100, 610, 110, 380, "المساحات", OLIVE, ease((u - C) / 0.6), 20) + check(90, 470, (u - C - 0.6) / 0.4);
  return s;
});
// 9: لو مش شايف الطريق مش هتعرف تتصرف: الزجاج مغطي وبعدين المساحة تمسح
shot(9, camMove([320, 440, 1.2], [320, 470, 1.15]), function (u, d, t) {
  var fog = 1 - ease((u - 1.8) / 0.8);
  return cockpit(t, { fog: fog, wipe: u > 1.6, brake: true, ahead: 0.6 }) + op(fog, crossMark(320, 380, 1.4, (u - 0.4) / 0.4));
});
// 10: المطر بدأ وإنت في نص الطريق: سحابة جاية والمطر يبتدي
shot(10, camMove([320, 600, 1.15], [320, 560, 0.95]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), off = wrap(t * 300, 0, 120), s = paper();
  for (var x = -600; x < 1300; x += 120) s += line(x - off, 760, x - off + 60, 760, "#f1ead6", 6);
  s += '<rect x="-600" y="764" width="1840" height="900" fill="' + ASPH + '"/>' + line(-600, 764, 1240, 764, INK, 2.4);
  for (var x2 = -600; x2 < 1300; x2 += 120) s += '<rect x="' + f(x2 + off) + '" y="840" width="60" height="8" fill="#f1ead6"/>';
  s += G(lerp(-200, 330, k), 230, 1.9, cloud(0, 0, 1, "#8f979b")) + G(lerp(900, 470, k), 290, 1.3, cloud(0, 0, 1, "#8f979b"));
  s += rain(t, k * 1.1, -300, 940, 260, 760) + carSide(320, 800, t, { s: 1.15, spin: 7 });
  return s;
});
// 11: شغّل النور الواطي وزوّد المسافة
shot(11, camMove([405, 560, 1.15], [405, 560, 1.0]), function (u, d, t) {
  var bm = ease((u - 0.3) / 0.6), gap = ease((u - 1.8) / 1.6), y2 = lerp(620, 820, gap);
  return road(t, { v: 200 }) + carTop(LANE_R, 300, OCAR, t, { beam: 0.7 }) + carTop(LANE_R, y2, ZCAR, t, { beam: bm }) + label(LANE_R + 30, y2 - 74, 600, y2 - 160, "النور الواطي", OLIVE, ease((u - 0.6) / 0.6), 18) + span(LANE_R - 120, 376, y2 - 76, BLUE, ease((u - 2.4) / 0.6), "") + op(ease((u - 2.8) / 0.4), T("المسافة", 120, lerp(376, y2 - 76, 0.5), 26, BLUE, 900)) + rain(t, 0.4);
});
// 12: ليه؟
shot(12, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) { return road(t, { v: 200 }) + carTop(LANE_R, 820, ZCAR, t, { beam: 1 }) + carTop(LANE_R, 300, OCAR, t, {}) + rain(t, 0.4) + qMark(320, 520, u / 0.25, 1.6); });
// 13: الطريق المبلول محتاج مسافة أطول عشان العربية تقف
shot(13, camMove([320, 560, 1.0], [320, 520, 1.0]), function (u, d, t) {
  var k = outQ(u / 1.6), k2 = outQ(u / 2.8), s = paper();
  // حارة ناشفة شمال وحارة مبلولة يمين
  s += R(80, -200, 200, 1400, "#6a6560", 2.4) + R(360, -200, 200, 1400, ASPH, 2.4) + ripples(t, 0.5, 360, 560, -200, 1200) + line(80, 860, 560, 860, "#f1ead6", 6);
  s += span(50, 860, lerp(860, 600, k), OLIVE, k > 0 ? 1 : 0) + span(590, 860, lerp(860, 330, k2), ORANGE, k2 > 0 ? 1 : 0);
  s += carTop(180, lerp(940, 600 - 76 + 76, k) - 76 + 76, OCAR, t, { brake: true }) + carTop(460, lerp(940, 330, k2), ZCAR, t, { brake: true });
  s += tag(180, 1000, (u - 0.6) / 0.4, "ناشف", OLIVE) + tag(460, 1000, (u - 1.0) / 0.4, "مبلول", BLUE) + numBox("×٢", 590, 250, (u - 2.8) / 0.4, 16);
  return s + rain(t, 0.35);
});
// 14: بلاش تغيّر الحارة فجأة، أو تلف الدريكسيون بعنف، أو تدوس بنزين جامد
shot(14, camMove([320, 522, 1.0], [320, 522, 1.0]), function (u, d, t) {
  var s = paper() + rain(t, 0.35), w = 540, h = 270;
  var c1 = G(0, 0, 0.5, road(t, { v: 300 }) , 0) ;
  var sx = Math.sin(clamp((u - 0.2) / 1.0) * Math.PI) * 170;
  s += card(320, 210, w, h, (u - 0.05) / 0.4, G(-160, -261, 0.5, road(t, { v: 300 }) + carTop(LANE_R - sx, 520, ZCAR, t, { rot: -Math.cos(clamp((u - 0.2) / 1.0) * Math.PI) * 0 - sx / 8 })) + T("الحارة", 170, -90, 30, INK, 900)) + crossMark(250, 300, 0.8, (u - 1.0) / 0.3);
  var rot = Math.sin(t * 9) * 120 * clamp((u - 1.3) / 0.3);
  s += card(320, 522, w, h, (u - 1.1) / 0.4, '<rect x="-300" y="-150" width="600" height="300" fill="#4a4541"/>' + G(0, 40, 0.55, '<circle r="200" fill="none" stroke="#2b2826" stroke-width="34"/><path d="M-196 10 L-60 30 M196 10 L60 30 M0 60 L0 196" stroke="#2b2826" stroke-width="30" stroke-linecap="round"/>' + circle(0, 20, 62, "#2b2826", false, 3), rot) + T("بعنف", 190, -90, 30, "#fff", 900)) + crossMark(250, 612, 0.8, (u - 2.1) / 0.3);
  var pr = clamp((u - 2.5) / 0.15);
  s += card(320, 834, w, h, (u - 2.2) / 0.4, paper() + G(-60, 40, 0.6, pedal(0, 0, pr, "#3a3735", "")) + G(150, 10, 0.45, speedo(0, 0, 200, lerp(60, 140, pr), t)) + T("بنزين جامد", -170, -90, 28, INK, 900)) + crossMark(250, 924, 0.8, (u - 3.0) / 0.3);
  return s;
});
// 15: خلي كل حركة هادية وتدريجية: الدريكسيون بيلف بالراحة والعربية ماشية في خط ناعم
shot(15, camMove([320, 600, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = road(t, { v: 180 }), path = "M" + LANE_R + " 1100";
  for (var y = 1100; y >= -300; y -= 20) path += " L" + f(320 + 85 * Math.cos((y + t * 180) / 260)) + " " + y;
  s += '<path d="' + path + '" stroke="' + OLIVE + '" stroke-width="5" fill="none" stroke-dasharray="12 10" opacity=".9"/>';
  var cy = 640, cx = 320 + 85 * Math.cos((cy + t * 180) / 260), slope = -85 * Math.sin((cy + t * 180) / 260) / 260;
  s += carTop(cx, cy, ZCAR, t, { beam: 1, rot: Math.atan(slope) * 57.3 });
  s += inset(150, 220, 110, '<rect x="-120" y="-120" width="240" height="240" fill="#4a4541"/>' + G(0, 30, 0.45, '<circle r="200" fill="none" stroke="#2b2826" stroke-width="34"/><path d="M-196 10 L-60 30 M196 10 L60 30 M0 60 L0 196" stroke="#2b2826" stroke-width="30" stroke-linecap="round"/>' + circle(0, 20, 62, "#2b2826", false, 3), Math.atan(slope) * 57.3 * 3), (u - 0.3) / 0.4);
  return s + tag(470, 230, (u - 0.9) / 0.4, "بالراحة", OLIVE) + rain(t, 0.4);
});
// 16: بس استنى… فيه خطر أكبر: بركة مية قدام
shot(16, camMove([380, 700, 1.0], [405, 380, 1.7]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(t * 6);
  return road(t, { v: 0, off: 40 }) + puddleTop(LANE_R, 380, 120, t) + carTop(LANE_R, 820, ZCAR, t, { beam: 1 }) + bubble(LANE_R, 250, (u - 0.5) / 0.4, G(0, 0, 1 + 0.06 * k, shape("M0 -56 L56 40 L-56 40 Z", "#f2c26a", false, 3) + T("!", 0, 30, 60, INK, 900))) + rain(t, 0.4);
});
// 17: مياه متجمعة قدامك، ماتفتكرش إنك تعديها عادي: تحت المية حفرة (العربية جاية من اليمين ووشها للشمال، والبركة قدامها)
shot(17, camMove([400, 600, 0.9], [380, 650, 0.96]), function (u, d, t) {
  var gy = 720, s = paper() + rain(t, 0.6, -300, 940, -400, gy), cx = lerp(820, 520, outQ(u / 3.6));
  s += '<path d="M-600 ' + gy + ' L70 ' + gy + ' L100 ' + (gy + 30) + ' Q160 ' + (gy + 150) + ' 240 ' + (gy + 30) + ' L260 ' + gy + ' L1240 ' + gy + ' L1240 1800 L-600 1800 Z" fill="' + ASPH + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-600 ' + gy + ' L1240 ' + gy + ' L1240 1800 L-600 1800 Z" fill="url(#aggr)" opacity=".4"/>';
  var d = "M0 " + gy;
  for (var x = 0; x <= 340; x += 10) d += " L" + x + " " + f(gy - 8 + Math.sin(x / 18 + t * 4) * 2);
  s += '<path d="' + d + ' L340 ' + gy + ' L260 ' + gy + ' L240 ' + (gy + 30) + ' Q160 ' + (gy + 150) + ' 100 ' + (gy + 30) + ' L70 ' + gy + ' Z" fill="' + WATER + '" opacity=".92"/><path d="' + d + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  s += op(ease((u - 1.0) / 0.6), '<path d="M100 ' + (gy + 30) + ' Q160 ' + (gy + 150) + ' 240 ' + (gy + 30) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="10 8"/>') + label(170, gy + 100, 360, gy + 230, "حفرة", ORANGE, ease((u - 1.2) / 0.6), 22);
  s += carSide(cx, gy, t, { s: 0.85, spin: 3 * (1 - outQ(u / 3.6)) + 0.3, beam: 1, col: ZCAR });
  s += tag(200, 300, (u - 2.4) / 0.4, "مش عادي!", ORANGE);
  return s;
});
// 18: المية بتخلي الكاوتش يفقد تماسكه، والعربية تنزلق
shot(18, camMove([330, 720, 1.25], [330, 540, 0.95]), function (u, d, t) {
  var lf = ease((u - 0.3) / 2.2);
  var s = tireSect(t, { film: 1, grip: 1 - lf, lift: lf, spin: 3.4 }) + label(140, 760, 80, 950, "مية", BLUE, ease((u - 0.8) / 0.6), 20);
  var sp = clamp((u - 3.2) / 3.0);
  s += inset(470, 250, 140, G(-405, -520, 0.6, road(t, { v: 200 }) + carTop(LANE_R, 520, ZCAR, t, { rot: sp * 300, brake: true }) + ripples(t, 1, 100, 560, 200, 900)), (u - 3.0) / 0.5);
  return s + tag(170, 250, (u - 4.4) / 0.4, "ينزلق!", ORANGE);
});
// 19: ابعد عن تجمعات المية، وماتدخلش طريق مغمور أو مية جارية
shot(19, camMove([320, 600, 1.0], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + rain(t, 0.4), k = clamp(u / 2.1);
  // فوق: من فوق، العربية بتلف حوالين البركة
  var cy = lerp(1000, 560, k), cx = LANE_R - 150 * Math.sin(clamp((cy - 520) / 480) * Math.PI) * 1;
  s += card(320, 260, 560, 400, u / 0.4, G(-320, -560, 1, road(t, { v: 160 }) + puddleTop(LANE_R, 620, 90, t) + carTop(LANE_R - 165 * Math.sin(clamp((1000 - cy) / 440) * Math.PI), cy, ZCAR, t, { beam: 1, s: 0.9 })) + T("ابعد", 200, -150, 34, OLIVE, 900));
  // تحت: طريق مغمور بمية جارية
  var flow = "", gy = 0;
  for (var i = 0; i < 9; i++) { var q = (t * 0.8 + i / 9) % 1; flow += arrow(-260 + q * 480, -20 + (i % 3) * 30, -200 + q * 480, -20 + (i % 3) * 30, "#fff", 3, 1); }
  var low = '<rect x="-300" y="-200" width="600" height="400" fill="url(#skyR)"/>' + rain(t, 1, -300, 300, -200, 200) + '<rect x="-300" y="40" width="600" height="200" fill="' + ASPH + '"/>' + '<path d="M-300 -50 Q0 -62 300 -50 L300 200 L-300 200 Z" fill="' + WATERD + '" opacity=".9" stroke="' + INK + '" stroke-width="2"/>' + flow + carSide(-180, 48, t, { s: 0.55, spin: 0, col: ZCAR });
  s += card(320, 790, 560, 400, (u - 1.8) / 0.4, low + T("مية جارية", 150, -150, 32, BLUE, 900)) + crossMark(320, 800, 1.2, (u - 2.6) / 0.3);
  return s;
});
// 20: المطر شديد لدرجة إنك مش شايف الطريق
shot(20, camMove([320, 480, 1.0], [320, 420, 1.3]), function (u, d, t) { return cockpit(t, { heavy: true, fog: ease((u - 0.2) / 1.2) * 0.95, wipeSp: 5, ahead: 0.3 }); });
// 21: ماتكملش بالعافية!
shot(21, camMove([320, 690, 0.8], [320, 700, 0.84]), function (u, d, t) {
  return seat(t, { shake: 1, heavy: true, legs: true }) + label(140, 1150, 330, 1230, "الفرامل", OLIVE, ease((u - 0.3) / 0.5), 22) + bubble(470, 300, u / 0.3, '<path d="M-29 -70 L29 -70 L70 -29 L70 29 L29 70 L-29 70 L-70 29 L-70 -29 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T("قف", 0, 16, 46, "#fff", 900));
});
// 22: هدّي بهدوء، واطلع على جنب في مكان آمن، واستنى لحد ما الرؤية تتحسن
shot(22, camMove([420, 600, 1.0], [470, 560, 1.05]), function (u, d, t) {
  var a = ease((u - 0.3) / 2.6), v = 220 * (1 - a), off = 220 * (u < 2.9 ? u - (u * u) / (2 * 2.9) : 1.45);
  var s = road(t, { off: off * 1, wet: lerp(1, 0.3, ease((u - 3) / 2)), shoulderW: 140 });
  s += carTop(lerp(LANE_R, 555, ease((u - 0.8) / 2.0)), lerp(700, 560, a), ZCAR, t, { hazard: u > 2.6, blink: u > 0.6 && u < 2.6 ? 1 : 0, rot: 12 * Math.sin(clamp((u - 0.8) / 2.0) * Math.PI) });
  s += label(555, 600, 590, 900, "مكان آمن", OLIVE, ease((u - 2.8) / 0.6), 20);
  return s + rain(t, lerp(1, 0.15, ease((u - 3.0) / 2.2)));
});
// 23: الفلاشر وإنت ماشي غلط، النور الواطي صح، والفلاشر للوقوف الطارئ صح
shot(23, camMove([320, 522, 1.0], [320, 522, 1.0]), function (u, d, t) {
  var s = paper() + rain(t, 0.35), w = 300, h = 470, A = 0.3, B = 3.3, C = 6.2;
  // ١: ماشي بالفلاشر بس (✗)
  s += card(170, 300, w, h, (u - A) / 0.4, G(-405, -520, 0.9, road(t, { v: 260 }) + carTop(LANE_R, 580, ZCAR, t, { hazard: true })) + T("فلاشر وإنت ماشي", 0, -185, 25, "#fff", 900)) + crossMark(170, 470, 0.9, (u - A - 1.0) / 0.3);
  // ٢: ماشي بالنور الواطي (✓)
  s += card(470, 300, w, h, (u - B) / 0.4, G(-405, -520, 0.9, road(t, { v: 260 }) + carTop(LANE_R, 640, ZCAR, t, { beam: 1 })) + T("النور الواطي", 0, -185, 30, "#fff", 900)) + check(470, 480, (u - B - 0.8) / 0.4);
  // ٣: واقف على جنب في طوارئ والفلاشر شغال (✓)
  s += card(320, 800, 560, 400, (u - C) / 0.4, G(-460, -520, 0.9, road(t, { v: 0, off: 30, shoulderW: 140 }) + carTop(555, 520, ZCAR, t, { hazard: true }) + carTop(LANE_R, wrap(900 - t * 400, -200, 1300), OCAR, t, { beam: 1 })) + T("وقوف طارئ", -150, -150, 34, "#fff", 900)) + check(530, 880, (u - C - 0.8) / 0.4);
  return s;
});
