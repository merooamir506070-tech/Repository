// إزاي الـGPS بيعرف إن الطريق زحمة: مشهد لكل سطر (0 لـ20)، بنفس ستايل فيديو الرافعة البرجية (رسم من الجنب، أرض وعماير وعمال صغيرين، ألوان هادية)
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var GREEN = "#7a9a48", AMBER = "#d6a24a", RED = "#c8623f", DRED = "#8e1f1a", ASPH = "#77716a", MAPBG = "#efeadb", BLOCK = "#e2dbc8",
    SCREEN = "#f4f1e6", BODYP = "#2f2c2a", SIG = "#4f86b8", PANEL = "#3f6a95", WOOD = "#b07a45", CARC = ["#c8623f", "#5b7fa3", "#d6a24a", "#8a8070", "#9fb3c2", "#d9cdb2"];

function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + '">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" fill="none"' + (ex || "") + '/>'; }
function clipR(x, y, w, h, rx, inner) { var id = "cl" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function mixC(a, b, k) { var p = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, r = ""; for (var i = 0; i < 3; i++) { var v = Math.round(lerp(p(a, i), p(b, i), clamp(k))); r += (v < 16 ? "0" : "") + v.toString(16); } return "#" + r; }

// ── موبايل: الشاشة من -100 لـ100 عرض، ومن -190 لـ190 طول، وinner مرسوم بإحداثيات الشاشة ──
function phone(x, y, s, inner, rot) {
  var g = R(-114, -218, 228, 436, BODYP, 3, 30) + R(-100, -190, 200, 380, SCREEN, 1.6, 12) + clipR(-100, -190, 200, 380, 12, inner);
  g += R(-30, -208, 60, 8, "#4a4643", 0, 4) + '<path d="M-108 -150 V150" stroke="#fff" stroke-width="2" opacity=".15"/>';
  return G(x, y, s, g, rot);
}
// إيد ماسكة الموبايل من تحت
function handHold(x, y, s) {
  return G(x, y, s, shape("M-150 330 C-140 250 -130 200 -112 160 L-112 60 C-130 50 -140 70 -136 100 L-150 200 C-170 240 -180 290 -190 330 Z", SKIN, true) +
    shape("M112 40 C140 30 150 60 132 80 L116 90 Z", SKIN, false) + shape("M112 100 C142 92 150 120 132 138 L116 146 Z", SKIN, false) + shape("M112 156 C138 150 146 176 130 192 L116 198 Z", SKIN, false) +
    shape("M-40 330 C-30 260 60 230 112 210 L150 230 C160 280 150 320 140 330 Z", SKIN, true));
}
// خريطة: شوارع جانبية وطريق رئيسي لونه col، ومحتوى إضافي extra
var MAINP = "M-160 230 C-90 150 -60 120 -20 40 S 40 -100 60 -160 S 90 -250 160 -280";
function mapView(t, col, pulse, extra) {
  var s = '<rect x="-400" y="-400" width="800" height="800" fill="' + MAPBG + '"/>';
  for (var i = 0; i < 6; i++) for (var j = 0; j < 8; j++) s += R(-150 + i * 60 + (j % 2) * 8, -280 + j * 72, 44, 54, BLOCK, 0, 6);
  s += '<path d="M-200 -60 L200 -20 M-200 120 L200 150 M-40 -300 L-70 300 M100 -300 L120 300" stroke="#fff" stroke-width="14" fill="none"/><path d="M-200 -60 L200 -20 M-200 120 L200 150 M-40 -300 L-70 300 M100 -300 L120 300" stroke="#cfc6b0" stroke-width="1.2" fill="none"/>';
  s += '<path d="' + MAINP + '" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/>';
  var w = 12 + (pulse ? 3 * Math.sin(t * 6) : 0);
  s += '<path d="' + MAINP + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
  return s + (extra || "");
}
function pin(x, y, s, col) { return G(x, y, s || 1, '<path d="M0 0 C-22 -26 -24 -44 -18 -54 C-10 -68 10 -68 18 -54 C24 -44 22 -26 0 0 Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.2"/>' + circle(0, -44, 8, BONE, false, 1.6)); }
function bluDot(x, y, t, r) { var p = (t * 1.2) % 1; r = r || 9; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + p * 2.2)) + '" fill="' + SIG + '" opacity="' + f(0.4 * (1 - p)) + '"/>' + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + SIG + '" stroke="#fff" stroke-width="3"/>'; }

// ── عربية من فوق ──
function carTop(x, y, ang, col, s, dot, t) {
  var g = R(-30, -15, 60, 30, col, 2, 8) + '<rect x="-30" y="-15" width="60" height="30" rx="8" fill="url(#hatch)"/>' + R(6, -11, 12, 22, "#cfd8de", 1.4, 3) + R(-20, -11, 9, 22, "#cfd8de", 1.4, 3);
  if (dot) { var p = ((t || 0) * 1.3 + x * 0.01) % 1; g += '<circle r="' + f(7 + p * 16) + '" fill="none" stroke="' + SIG + '" stroke-width="2.4" opacity="' + f(1 - p) + '"/>' + circle(0, 0, 6, SIG, false, 1.6); }
  return G(x, y, s || 1, g, ang);
}
// طريق أفقي من فوق
function roadH(y, h) {
  h = h || 150;
  var s = R(-600, y - h / 2, 1840, h, ASPH, 0) + '<rect x="-600" y="' + f(y - h / 2) + '" width="1840" height="' + h + '" fill="url(#hatchW)" opacity=".4"/>';
  s += line(-600, y - h / 2, 1240, y - h / 2, INK, 3) + line(-600, y + h / 2, 1240, y + h / 2, INK, 3);
  s += '<path d="M-600 ' + f(y) + ' H1240" stroke="#f4efe0" stroke-width="4" stroke-dasharray="30 26"/>';
  return s;
}
// عربيات ماشية على الطريق: n عربية، المسافة بينهم gap، والسرعة sp بكسل/ثانية
function carsFlow(t, y, n, gap, sp, dot, off) {
  var s = "", W = n * gap;
  for (var i = 0; i < n; i++) { var lane = i % 2 ? 1 : -1, x = ((i * gap + t * sp + (off || 0)) % W + W) % W - 160 + (lane > 0 ? gap * 0.4 : 0); s += carTop(x, y + lane * 36, 0, CARC[i % CARC.length], 1, dot, t); }
  return s;
}
// خط الزحمة تحت الطريق (أخضر/برتقالي/أحمر)
function trafficBar(y, col, t) { return R(-600, y - 12, 1840, 24, col, 2.4) + '<rect x="-600" y="' + f(y - 12) + '" width="1840" height="24" fill="url(#hatch)"/>'; }

// ── قمر صناعي ──
function sat(x, y, s, rot) {
  var pnl = function (dx) { var g = R(dx, -16, 62, 32, PANEL, 2); for (var k = 1; k < 4; k++) g += line(dx + k * 15.5, -16, dx + k * 15.5, 16, "#9fb8cc", 1.2); return g + line(dx, 0, dx + 62, 0, "#9fb8cc", 1.2); };
  return G(x, y, s || 1, pnl(-98) + pnl(36) + line(-36, 0, 36, 0, INK, 3) + R(-24, -22, 48, 44, "#d6a24a", 2, 4) + '<rect x="-24" y="-22" width="48" height="44" fill="url(#hatch)"/>' + line(0, 22, 0, 38, INK, 2.4) + circle(0, 42, 6, BONE, false, 1.6), rot);
}
// نبضة إشارة نازلة من (x1,y1) لـ(x2,y2)
function sigPulse(x1, y1, x2, y2, t, k, col) {
  if (k <= 0) return ""; var s = '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || SIG) + '" stroke-width="2" stroke-dasharray="6 8" opacity="' + f(0.6 * k) + '"/>';
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += '<circle cx="' + f(lerp(x1, x2, p)) + '" cy="' + f(lerp(y1, y2, p)) + '" r="6" fill="' + (col || SIG) + '" opacity="' + f(k * (1 - p * 0.6)) + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return s;
}
// ── سيرفر جوجل ──
function server(x, y, s, t, hot) {
  var g = R(-90, -120, 180, 240, "#4a4643", 3, 10) + '<rect x="-90" y="-120" width="180" height="240" rx="10" fill="url(#hatchW)"/>';
  for (var i = 0; i < 4; i++) { g += R(-74, -104 + i * 54, 148, 40, "#5c5752", 1.6, 5); for (var j = 0; j < 3; j++) { var on = Math.sin(t * 8 + i * 2 + j * 3) > (hot ? -0.4 : 0.2); g += circle(46 + j * 12 - 12, -84 + i * 54, 4, on ? "#8fd16a" : "#2e2b29", false, 1); } g += R(-62, -90 + i * 54, 60, 10, "#3a3632", 0, 3); }
  return G(x, y, s || 1, g + T("جوجل", 0, 160, 30, INK, 800));
}
// ── سلحفاة من فوق ──
function turtle(x, y, s, t) {
  var w = Math.sin(t * 3) * 6, g = "";
  [[-26, -22], [26, -22], [-26, 22], [26, 22]].forEach(function (p, i) { g += E(p[0] * 1.2 + (i % 2 ? w : -w) * 0.4, p[1] * 1.3, 11, 8, "#9db07a", 1.8); });
  g += E(48 + w * 0.3, 0, 16, 12, "#9db07a", 2) + circle(56, -5, 2.4, INK, false, 0) + circle(56, 5, 2.4, INK, false, 0);
  g += E(0, 0, 44, 34, OLIVE, 2.4) + '<path d="M-24 -18 L0 -28 L24 -18 L24 18 L0 28 L-24 18 Z M0 -28 V28 M-24 0 H24" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  return G(x, y, s || 1, g);
}
function E(cx, cy, rx, ry, fill, sw) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || 2) + '"/>'; }
// ── ساعة ──
function clockS(x, y, r, a, txt) {
  var s = circle(x, y, r, BONE, false, 3);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.94, y + Math.sin(b) * r * 0.94, INK, i % 3 ? 1.6 : 3); }
  s += line(x, y, x + Math.sin(a) * r * 0.75, y - Math.cos(a) * r * 0.75, ORANGE, 4) + line(x, y, x + Math.sin(a / 12) * r * 0.5, y - Math.cos(a / 12) * r * 0.5, INK, 5) + circle(x, y, 5, INK, false, 0);
  return s + (txt ? T(txt, x, y + r + 40, 28, INK, 800) : "");
}
// ── أيقونات البلاغات ──
function crashIcon() { return circle(0, 0, 34, BONE, false, 2.6) + G(-8, 4, 0.55, carTop(0, 0, -20, ORANGE, 1)) + G(12, -4, 0.55, carTop(0, 0, 35, BLUE, 1)) + '<path d="M2 -14 l4 8 l8 -2 l-4 8 l8 4 l-10 2" stroke="' + RED + '" stroke-width="3" fill="none"/>'; }
function policeIcon(t) { var on = Math.sin(t * 10) > 0; return circle(0, 0, 34, BONE, false, 2.6) + R(-16, -6, 32, 20, BLUE, 2, 4) + R(-10, -14, 9, 8, on ? RED : "#7a3a35", 1.4, 2) + R(1, -14, 9, 8, on ? "#5a7aa8" : SIG, 1.4, 2) + T("لجنة", 0, 30, 13, INK, 800); }
function coneIcon() { return circle(0, 0, 34, BONE, false, 2.6) + shape("M-16 18 L0 -22 L16 18 Z", AMBER, false) + '<path d="M-10 4 H10 M-6 -6 H6" stroke="#fff" stroke-width="4"/>' + R(-20, 16, 40, 6, INK, 0, 2); }

// ── راجل ماشي (بروفايل، وشه ناحية الشمال) وإيده ورا ماسكة يد العربية ──
function walker(x, y, s, t, sp) {
  var ph = t * (sp || 4), a = Math.sin(ph) * 22, b = -a, SHT = "#7a8f63", TR = "#3d4a5c";
  var leg = function (ang, col) { return '<g transform="rotate(' + f(ang) + ' 0 -150)">' + shape("M-11 -150 L11 -150 L9 -12 L-9 -12 Z", col, true) + shape("M-10 -14 L-34 -6 L-34 2 L10 2 L10 -14 Z", INK, false) + '</g>'; };
  var g = '<ellipse cx="0" cy="2" rx="50" ry="7" fill="' + INK + '" opacity=".15"/>' + leg(b, "#2f3744") + leg(a, TR);
  g += shape("M-26 -300 Q0 -318 24 -298 Q32 -220 22 -150 L-24 -150 Q-34 -230 -26 -300 Z", SHT, true);
  g += R(-10, -330, 20, 34, SKIN, 1.8, 4);
  g += shape("M-30 -340 C-34 -372 -16 -392 6 -392 C30 -392 40 -372 36 -350 C34 -330 22 -318 2 -318 C-12 -318 -20 -322 -24 -328 L-34 -332 C-36 -336 -34 -338 -30 -340 Z", SKIN, false);
  g += shape("M-22 -366 C-20 -394 26 -400 38 -374 C42 -362 40 -350 34 -342 C30 -356 22 -362 14 -362 C0 -362 -8 -366 -22 -366 Z", "#2b2b2b", false);
  g += circle(-14, -352, 3, INK, false, 0) + '<path d="M-2 -350 C4 -348 4 -340 -2 -338" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  // الدراع ورا ماسك اليد
  g += '<path d="M10 -290 Q40 -240 70 -205" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M10 -290 Q40 -240 70 -205" stroke="' + SHT + '" stroke-width="20" stroke-linecap="round" fill="none"/>' + circle(74, -200, 11, SKIN, false, 1.6);
  return G(x, y + Math.abs(Math.sin(ph)) * -4, s || 1, g);
}
// عربية صغيرة بتتشد باليد، مليانة موبايلات (n موبايل ظاهر)
function wagon(x, y, s, t, glow) {
  var rot = -t * 160, g = "";
  g += line(-60, -150, -150, -200, INK, 6) + line(-60, -150, -150, -200, "#d0453a", 3.4) + circle(-152, -201, 7, INK, false, 0);
  // الموبايلات متكدسة
  for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) { var px = -50 + c * 20 + (r % 2) * 8, py = -140 - r * 22 - Math.abs(c - 2.5) * 2; g += R(px - 7, py - 14, 14, 26, BODYP, 1.2, 3) + R(px - 5, py - 11, 10, 18, glow ? "#9fd2ff" : "#5d6e80", 0, 2); }
  g += shape("M-70 -130 L90 -130 L80 -60 L-60 -60 Z", WOOD, true);
  g += line(-60, -100, 84, -100, INK, 1.4);
  var wheel = function (cx) { return G(cx, -40, 1, circle(0, 0, 24, "#3a3632", false, 2.4) + circle(0, 0, 9, BONE, false, 1.6) + line(-20, 0, 20, 0, "#c9c2b3", 2) + line(0, -20, 0, 20, "#c9c2b3", 2), rot); };
  g += wheel(-36) + wheel(56);
  return G(x, y, s || 1, g);
}
// مبنى بسيط من الجنب
function bldg(x, yB, w, h, col) {
  var s = R(x, yB - h, w, h, col, 2.4) + '<rect x="' + f(x) + '" y="' + f(yB - h) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>';
  for (var i = 0; i < Math.floor((h - 40) / 60); i++) for (var j = 0; j < Math.floor((w - 20) / 44); j++) s += R(x + 16 + j * 44, yB - h + 24 + i * 60, 24, 34, "#cfd8de", 1.6, 2);
  return s;
}
// رسم بياني بالأعمدة
function bars(x, y, vals, k, cols, labs) {
  var s = line(x - 20, y, x + vals.length * 90, y, INK, 3);
  vals.forEach(function (v, i) { var h = v * ease(k - i * 0.15); s += R(x + i * 90, y - h, 60, Math.max(0.1, h), cols[i], 2.2) + '<rect x="' + f(x + i * 90) + '" y="' + f(y - h) + '" width="60" height="' + f(Math.max(0.1, h)) + '" fill="url(#hatch)"/>' + T(labs[i], x + i * 90 + 30, y + 34, 20, INK, 700); });
  return s;
}


// ── ستايل الرافعة: شارع من الجنب ──
var GY = 800;
function carSide(x, yB, col, t, sp, dot, s) {
  var rot = (t * (sp || 0) * 2.2) % 360, g = '<ellipse cx="0" cy="2" rx="62" ry="6" fill="' + INK + '" opacity=".15"/>';
  g += shape("M-62 -14 L-62 -38 Q-60 -46 -46 -48 L-30 -50 L-16 -72 Q-12 -76 -4 -76 L30 -76 Q38 -76 44 -68 L56 -50 Q66 -48 66 -38 L66 -14 Z", col, true);
  g += shape("M-22 -52 L-10 -70 L10 -70 L10 -52 Z", "#cfd8de", false, 1.6) + shape("M16 -52 L16 -70 L32 -70 Q36 -70 40 -64 L48 -52 Z", "#cfd8de", false, 1.6);
  g += circle(2, -60, 6, "#2b2b2b", false, 0);
  var wh = function (cx) { return G(cx, -14, 1, circle(0, 0, 14, "#2e2b29", false, 2) + circle(0, 0, 6, PUTTY, false, 1.4) + line(-11, 0, 11, 0, "#8a8070", 1.6) + line(0, -11, 0, 11, "#8a8070", 1.6), -rot); };
  g += wh(-38) + wh(42) + R(58, -40, 8, 8, "#f0d58a", 1.2, 2) + R(-62, -40, 6, 8, TERRA, 1.2, 2);
  if (dot) { var p = ((t || 0) * 1.2 + x * 0.013) % 1; g += '<circle cx="2" cy="-96" r="' + f(6 + p * 18) + '" fill="none" stroke="' + SIG + '" stroke-width="2.4" opacity="' + f(1 - p) + '"/>' + R(-4, -106, 12, 20, BODYP, 1.2, 3) + R(-2, -103, 8, 13, "#9fd2ff", 0, 1); }
  return G(x, yB, s || 1, g);
}
function streetBg(t, o) {
  o = o || {}; var s = paper();
  if (o.bld !== false) s += building(-120, GY - 40, 220, 4, 70, t, { top: false }) + building(130, GY - 40, 200, 5, 70, t, { top: false }) + building(360, GY - 40, 240, 3, 70, t, { top: false }) + building(630, GY - 40, 220, 4, 70, t, { top: false });
  s += R(-600, GY - 40, 1840, 40, "#d9cdb2", 1.8) + R(-600, GY, 1840, 70, ASPH, 0) + '<rect x="-600" y="' + GY + '" width="1840" height="70" fill="url(#hatchW)" opacity=".4"/>' + '<path d="M-600 ' + (GY + 36) + ' H1240" stroke="#f4efe0" stroke-width="4" stroke-dasharray="30 26"/>';
  return s + ground(GY + 70, t);
}
function carsRow(t, n, gap, sp, dot, y, s) { var out = "", W = n * gap; for (var i = 0; i < n; i++) { var x = ((i * gap + t * sp) % W + W) % W - 140; out += carSide(x, (y || GY + 30) - (i % 2) * 0, CARC[i % CARC.length], t, sp, dot, s); } return out; }
function trafficLine(col, y) { y = y || GY + 92; return R(-600, y - 9, 1840, 18, col, 2.2) + '<rect x="-600" y="' + f(y - 9) + '" width="1840" height="18" fill="url(#hatch)"/>'; }
function people(t, y) { var s = ""; for (var i = 0; i < 2; i++) { var x = ((t * 26 * (i % 2 ? 1 : -1) + i * 330) % 900 + 900) % 900 - 130; s += worker(x, y || GY - 40, 1.0, t * 3, { flip: i % 2 === 0, shirt: i ? TERRA : SHIRT, hat: i ? "#2b2b2b" : "#6d5d4e" }); } return s; }
function turtleSide(x, yB, s, t) { var w = Math.sin(t * 4) * 5, g = E(-24 + w, -6, 10, 6, "#9db07a", 1.6) + E(20 - w, -6, 10, 6, "#9db07a", 1.6) + E(44, -18, 14, 10, "#9db07a", 1.8) + circle(50, -21, 2.2, INK, false, 0) + shape("M-46 -10 Q-40 -56 0 -58 Q40 -56 44 -10 Z", OLIVE, true) + '<path d="M-26 -14 L-18 -44 M0 -12 V-56 M24 -14 L18 -44 M-40 -30 H40" stroke="' + INK + '" stroke-width="1.4" opacity=".5"/>'; return G(x, yB, s || 1, g); }
function dataCenter(x, yB, t) { var s = building(x, yB, 220, 4, 70, t, { top: false }) + R(x + 30, yB - 330, 160, 46, BODYP, 2.4, 6) + T("جوجل", x + 110, yB - 298, 30, "#fff", 900); for (var i = 0; i < 3; i++) s += '<path d="M' + f(x + 60 + i * 50) + ' ' + f(yB - 330) + ' v-30" stroke="' + INK + '" stroke-width="2.4"/>' + circle(x + 60 + i * 50, yB - 364, 5, Math.sin(t * 6 + i) > 0 ? "#8fd16a" : "#3a3632", false, 1.4); return s; }

// ─────────────────────────── المشاهد ───────────────────────────
// 0: إنت في العربية في الشارع، والخريطة على الموبايل الشارع أحمر
shot(0, camMove([330, 640, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var redK = ease((u - 0.6) / 1.2), col = mixC("#9a9488", RED, redK);
  var s = streetBg(t) + carsRow(t, 8, 150, 4, false) + people(t);
  return s + inset(330, 360, 190, phone(0, 30, 0.85, mapView(t, col, redK > 0.9, bluDot(-60, 140, t))), u / 0.6) + label(380, 320, 580, 140, "أحمر", RED, ease((u - 2.0) / 0.6), 26);
});
// 1: عرف منين وهو ولا شاف الطريق؟
shot(1, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var s = streetBg(t) + carsRow(t, 8, 150, 4, false);
  s += G(200, 400, pop(u / 0.6), phone(0, 0, 0.55, mapView(t, RED, true)), Math.sin(t * 3) * 4);
  return s + '<g transform="translate(440 380) scale(' + f(pop(u - 0.4)) + ')">' + circle(0, 0, 62, "#f6f0e2", false, 3) + T("؟", 0, 34, 96, TERRA, 900) + '</g>';
});
// 2: الـGPS مابيعرفش حاجة عن الزحمة
shot(2, camPush(320, 560, 1.0, 1.08), function (u, d, t) {
  var s = streetBg(t) + carsRow(t, 8, 150, 4, false) + sat(320, 180 + Math.sin(t * 1.4) * 8, 0.8, Math.sin(t) * 6) + sigPulse(320, 220, 320, 690, t, 1);
  s += pin(320, 700, 1.2, BLUE) + T("GPS", 410, 250, 40, INK, 900);
  return s + crossMark(320, 560, 1.6, (u - 1.2) / 0.6) + label(320, 660, 110, 300, "مكانك بس", BLUE, ease((u - 0.5) / 0.6), 24);
});
// 3: أكتر من تلاتين قمر صناعي
shot(3, camMove([320, 560, 1.12], [320, 500, 0.96]), function (u, d, t) {
  var s = paper(), cx = 320, cy = 1180, R0 = 560;
  s += circle(cx, cy, R0, "#e3d6bb", false, 3) + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="url(#soilDots)"/>';
  for (var b = 0; b < 5; b++) s += building(120 + b * 90, 640 + Math.abs(b - 2) * 10, 60, 2 + (b % 3), 40, t, { top: false });
  s += carSide(320, 628, BLUE, t, 0, true, 0.8);
  for (var k = 0; k < 10; k++) { var a = -2.9 + k * 0.2 + Math.sin(t * 0.2 + k) * 0.03, rr = 820 + (k % 3) * 40, sx = cx + Math.cos(a) * rr, sy = cy + Math.sin(a) * rr; s += sat(sx, sy, 0.42, a * 57 + 90); s += sigPulse(sx, sy + 20, 322, 548, t + k * 0.3, ease((u - 0.6 - k * 0.08) / 0.5)); }
  return s + numBox("+" + ar(30) + " قمر", 320, 140, (u - 1.6) / 0.5, 26);
});
// 4: أربع أقمار على الأقل
shot(4, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var s = streetBg(t, { bld: false }) + carSide(320, GY + 30, BLUE, t, 0, false), P = [[100, 170], [540, 150], [40, 520], [600, 470]], X = [322, 720];
  P.forEach(function (p, i) {
    var k = ease((u - 0.3 - i * 0.45) / 0.6); if (k <= 0) return;
    var r = Math.hypot(p[0] - X[0], p[1] - X[1]);
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(r * k) + '" fill="none" stroke="' + SIG + '" stroke-width="2.4" stroke-dasharray="8 6" opacity=".75"/>';
    s += sat(p[0], p[1], 0.6, (i - 1.5) * 20) + callout(String(i + 1), p[0] + 54, p[1] - 44, (u - 0.3 - i * 0.45) / 0.4);
  });
  var hit = ease((u - 2.3) / 0.5);
  return s + op(hit, ring(X[0], X[1], 46, t, hit) + pin(X[0], X[1] - 30, 1.2, ORANGE)) + numBox(ar(4) + " أقمار", 320, 330, (u - 1.0) / 0.5, 26);
});
// 5: السر في الموبايلات اللي جوه العربيات
shot(5, camPush(320, 640, 1.0, 1.1), function (u, d, t) {
  var s = streetBg(t) + carsRow(t, 7, 160, 50, ease((u - 0.8) / 0.4) > 0.5) + people(t);
  return s + label(300, 720, 420, 300, "موبايل في كل عربية", SIG, ease((u - 1.2) / 0.7), 24);
});
// 6: كل موبايل بيبعت مكانه لجوجل من غير اسم
shot(6, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var s = streetBg(t, { bld: false }) + dataCenter(380, GY - 40, t) + carsRow(t, 6, 170, 50, true);
  for (var i = 0; i < 4; i++) { var x0 = 40 + i * 110; s += sigPulse(x0, 700, 490, 420, t + i * 0.27, ease((u - 0.5 - i * 0.15) / 0.5)); }
  var k = pop((u - 2.6) / 0.5);
  if (k > 0) s += G(170, 330, k, R(-80, -44, 160, 88, BONE, 2.6, 10) + circle(-44, -2, 18, PUTTY, false, 2) + R(-14, -16, 70, 10, PUTTY, 0, 4) + R(-14, 4, 50, 10, PUTTY, 0, 4) + line(-70, 36, 70, -36, TERRA, 5));
  return s + label(170, 380, 120, 470, "من غير اسم", TERRA, ease((u - 2.9) / 0.6), 22) + numBox("location", 170, 170, (u - 0.3) / 0.5, 22);
});
// 7: مية متر في عشر ثواني = ٣٦ كم/س
shot(7, camPush(320, 600, 1.0, 1.05), function (u, d, t) {
  var p = clamp((u - 0.4) / 3.0), x = lerp(60, 560, p), s = streetBg(t, { bld: false });
  s += line(60, 650, 560, 650, INK, 3) + line(60, 636, 60, 664, INK, 3) + line(560, 636, 560, 664, INK, 3) + T(ar(100) + " متر", 310, 630, 28, INK, 800);
  s += carSide(x, GY + 30, BLUE, t, 120, true);
  s += clockS(160, 360, 70, p * 6.283) + T(ar(Math.min(10, Math.floor(p * 10))) + " ث", 160, 480, 34, TERRA, 900);
  return s + numBox(ar(36) + " كم/س", 450, 360, (u - 3.6) / 0.5, 26);
});
// 8: بيجمع سرعات مئات الموبايلات
shot(8, camPush(320, 600, 1.0, 1.06), function (u, d, t) {
  var s = streetBg(t) + carsRow(t, 12, 95, 45, true, GY + 30, 0.6);
  var k = ease((u - 1.0) / 1.0);
  for (var j = 0; j < 7; j++) { var x0 = 30 + j * 95; s += op(k, arrow(x0, 700, lerp(x0, 320, 0.75), 410, SIG, 2, clamp(k * 1.2))); }
  var g = pop((u - 1.6) / 0.6);
  if (g > 0) { var a = -0.9 + 0.5 * Math.sin(t * 1.5); s += G(320, 320, g, '<path d="M-110 30 A110 110 0 0 1 110 30" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M-96 26 A96 96 0 0 1 -40 -64" stroke="' + GREEN + '" stroke-width="12" fill="none"/><path d="M-40 -64 A96 96 0 0 1 40 -64" stroke="' + AMBER + '" stroke-width="12" fill="none"/><path d="M40 -64 A96 96 0 0 1 96 26" stroke="' + RED + '" stroke-width="12" fill="none"/>' + line(0, 20, Math.sin(a) * 80, 20 - Math.cos(a) * 80, INK, 5) + circle(0, 20, 8, INK, false, 0) + T("المتوسط", 0, 74, 26, INK, 800)); }
  return s + numBox("مئات", 520, 150, (u - 0.4) / 0.5, 24);
});
// 9-11: أخضر / برتقالي / أحمر
function trafficShot(col, n, gap, sp, word, tur) {
  return function (u, d, t) {
    var s = streetBg(t) + carsRow(t, n, gap, sp, true) + trafficLine(col) + people(t);
    if (tur) s += turtleSide(lerp(-60, 240, clamp(u / d)), GY + 66, 1.1, t);
    s += inset(470, 330, 120, mapView(t, col, true), u / 0.5);
    return s + numBox(word, 170, 260, u / 0.5, 30);
  };
}
shot(9, camPush(320, 560, 1.0, 1.05), trafficShot(GREEN, 4, 300, 220, "أخضر"));
shot(10, camPush(320, 560, 1.0, 1.05), trafficShot(AMBER, 6, 180, 70, "برتقالي"));
shot(11, camPush(320, 560, 1.0, 1.08), trafficShot(RED, 9, 128, 5, "أحمر", true));
// 12: بيقارن بالأسابيع اللي فاتت
shot(12, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var s = paper() + clockS(320, 250, 90, t * 0.6, "نفس الساعة");
  s += bars(150, 760, [210, 230, 200, 220], u / 1.4 - 0.4, [RED, RED, AMBER, RED], ["أسبوع ١", "أسبوع ٢", "أسبوع ٣", "أسبوع ٤"]);
  return s + label(450, 560, 520, 470, "الأسابيع اللي فاتت", OLIVE, ease((u - 1.6) / 0.6), 22);
});
// 13: بيتوقع زحمة بكرة الساعة ٨ الصبح
shot(13, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var jam = ease((u - 2.0) / 1.2), s = streetBg(t) + carsRow(t, Math.round(lerp(4, 9, jam)), lerp(300, 128, jam), lerp(200, 6, jam), false) + trafficLine(mixC(GREEN, RED, jam));
  s += calPage(170, 330, ar(8) + " ص", u / 0.5) + T("بكرة", 170, 270, 26, "#fff", 900).replace('<text', '<text opacity="' + f(clamp(u / 0.4)) + '"');
  s += clockS(460, 330, 90, lerp(0, 6.283 * 0.67, clamp((u - 0.4) / 2.0)));
  return s + label(320, 760, 560, 560, "توقع", TERRA, ease((u - 2.4) / 0.6), 24);
});
// 14: الناس بتبلّغ: حادثة، لجنة، شغل
shot(14, camPan(300, 340, 600, 1.0), function (u, d, t) {
  var s = streetBg(t);
  s += carSide(80, GY + 30, CARC[0], t, 0, false) + carSide(170, GY + 30, CARC[1], t, 0, false, 1) + '<path d="M126 700 l8 -14 l8 12 l10 -14 l4 16" stroke="' + TERRA + '" stroke-width="4" fill="none"/>';
  s += carSide(330, GY + 30, "#e8e2d4", t, 0, false) + R(318, 708, 26, 10, Math.sin(t * 10) > 0 ? TERRA : SIG, 1.4, 3) + worker(390, GY + 30, 1.1, t, { shirt: "#3d4a5c", hat: "#2b2b2b", arm: 1.4 });
  for (var c = 0; c < 3; c++) s += shape("M" + (470 + c * 40) + " " + (GY + 30) + " l14 -40 l14 40 Z", AMBER, false) + '<path d="M' + (476 + c * 40) + ' ' + (GY + 12) + ' h16" stroke="#fff" stroke-width="4"/>';
  s += worker(580, GY + 30, 1.1, t * 2, { arm: 2.2 });
  var P = [[125, 560, crashIcon(), "حادثة"], [350, 560, policeIcon(t), "لجنة"], [530, 560, coneIcon(), "شغل"]];
  P.forEach(function (p, i) { var k = pop((u - 0.5 - i * 0.7) / 0.5); if (k > 0) s += G(p[0], p[1] - 170 + Math.sin(t * 3 + i) * 5, k * 1.7, p[2]) + line(p[0], p[1] - 110, p[0], p[1] + 60, INK, 1.6, ' stroke-dasharray="6 6"') + T(p[3], p[0], p[1] - 250, 34, TERRA, 900); });
  return s;
});
// 15: جوجل اشترى Waze سنة ٢٠١٣ بحوالي مليار دولار
shot(15, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var s = streetBg(t, { bld: false }) + dataCenter(300, GY - 40, t);
  var m = ease((u - 1.5) / 1.6), ax = lerp(150, 410, m), ay = lerp(420, 470, m), sc = lerp(1, 0.35, m);
  s += G(ax, ay, sc, R(-70, -70, 140, 140, "#9fc0d6", 3, 30) + '<rect x="-70" y="-70" width="140" height="140" rx="30" fill="url(#hatch)"/>' + T("Waze", 0, 14, 34, INK, 900), (1 - m) * Math.sin(t * 3) * 6);
  for (var i = 0; i < 6; i++) { var p = (t * 0.45 + hash(i)) % 1; s += G(40 + hash(i + 2) * 220, lerp(GY - 50, 560, p), 1, R(-30, -14, 60, 28, "#a8c48a", 2, 3) + T("$", 0, 9, 20, INK, 900), hash(i) * 40 - 20); }
  return s + numBox(ar(2013), 160, 180, (u - 0.6) / 0.5, 26) + numBox("≈ مليار $", 450, 180, (u - 2.6) / 0.5, 26);
});
// 16: الوقت اللي هتوصل فيه بيتغير وإنت ماشي
shot(16, camMove([260, 600, 1.0], [400, 600, 1.0]), function (u, d, t) {
  var eta = Math.round(24 + 3 * Math.sin(t * 1.3) - clamp(u / d) * 6), cx = lerp(120, 560, clamp(u / d));
  var s = streetBg(t) + carsRow(t, 6, 190, 60, false) + carSide(cx, GY + 30, BLUE, t, 120, true, 1.1);
  return s + G(cx, 480, pop(u / 0.5), R(-110, -44, 220, 88, BODYP, 3, 18) + T(ar(eta) + " دقيقة", 0, 14, 36, "#fff", 900) + '<path d="M-10 44 L0 60 L10 44" fill="' + BODYP + '"/>') + label(cx, GY - 60, cx + 80, 360, "إنت", SIG, 0, 22);
});
// 17: طريق تاني أسرع
shot(17, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var k = ease((u - 0.4) / 1.0), alt = "M-160 230 C-170 120 -150 20 -100 -60 S 60 -220 160 -280";
  var s = streetBg(t) + carsRow(t, 9, 128, 5, false) + trafficLine(RED);
  s += inset(320, 360, 200, mapView(t, RED, true, '<path d="' + alt + '" stroke="' + SIG + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="' + f(600 * (1 - k)) + '"/>' + bluDot(-160, 230, t) + pin(160, -280, 0.8, ORANGE)), u / 0.5);
  return s + label(200, 340, 70, 120, "أسرع", SIG, ease((u - 1.0) / 0.5), 28);
});
// عربية ملاكي سايمون سايقها، والموبايلات متكدسة على الكنبة اللي ورا وبتنور
function phoneCar(x, yB, s, t, sp, glow) {
  var g = carSide(0, 0, "#9fb3c2", t, sp, false);
  g += clipR(-24, -72, 36, 22, 2, (function () { var p = ""; for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) p += R(-24 + c * 6.4, -56 - r * 7, 5.4, 9, BODYP, 0.6, 1) + R(-23.4 + c * 6.4, -55 - r * 7, 4.2, 6, glow ? "#9fd2ff" : "#5d6e80", 0, 1); return p; })());
  g += circle(30, -60, 7, SKIN, false, 1.4) + '<path d="M24 -64 a7 7 0 0 1 13 -1 l-2 4 z" fill="#2b2b2b"/>' + line(40, -56, 46, -52, INK, 2);
  if (glow) for (var i = 0; i < 4; i++) { var p = (t * 0.8 + i / 4) % 1; g += '<circle cx="' + f(-6 + (i - 1.5) * 10) + '" cy="' + f(-80 - p * 50) + '" r="' + f(2 + p * 3) + '" fill="none" stroke="' + SIG + '" stroke-width="1.4" opacity="' + f(1 - p) + '"/>'; }
  return G(x, yB, s || 1, g);
}
// 18: سايمون فيكرت و٩٩ موبايل في عربيته
shot(18, camPush(320, 600, 1.0, 1.1), function (u, d, t) {
  var s = streetBg(t, { bld: false }) + phoneCar(330, GY + 30, 2.6, t, 0, true), n = 9;
  // موبايلات طايرة لجوه العربية
  for (var i = 0; i < n; i++) { var p = ((u * 0.6 + i / n) % 1), k = clamp((u - 0.3) / 0.5) * (u < d - 0.6 ? 1 : 0); s += op(k * (1 - p * 0.6), G(lerp(80 + hash(i) * 120, 300, ease(p)), lerp(360 + hash(i + 3) * 120, 640, ease(p)), lerp(1, 0.4, p), R(-10, -18, 20, 36, BODYP, 1.4, 4) + R(-7, -14, 14, 26, "#9fd2ff", 0, 2), p * 200)); }
  s += worker(110, GY - 40, 1.0, t, { shirt: "#7a8f63", hat: "#2b2b2b", arm: 2.0 });
  return s + numBox(ar(99) + " موبايل", 430, 330, (u - 3.0) / 0.5, 28) + numBox(ar(2020), 140, 180, (u - 0.2) / 0.5, 26) + label(330 - 6 * 2.6, GY + 30 - 60 * 2.6, 560, 470, "سايمون سايق", OLIVE, ease((u - 1.0) / 0.6), 22);
});
// 19: ومشي بيها بالراحة في شوارع برلين الفاضية
shot(19, camPan(260, 380, 560, 1.0), function (u, d, t) {
  var x = 140 + u * 26, s = streetBg(t);
  s += phoneCar(x, GY + 30, 1.5, t, 26, true);
  return s + label(250, 420, 300, 160, "برلين", OLIVE, ease((u - 0.4) / 0.5), 26) + T("فاضي!", 520, 940, 34, TERRA, 900);
});
// 20: الخريطة قلبت الشارع أحمر وبعّدت العربيات وهو فاضي
shot(20, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var k = clamp((u - 0.2) / 2.0), xr = lerp(140, -140, k), x = 220 + u * 20, r = ease((u - 1.6) / 1.5);
  var s = streetBg(t) + phoneCar(x, GY + 30, 1.5, t, 20, true);
  var inner = '<rect x="-300" y="-300" width="600" height="600" fill="' + MAPBG + '"/>';
  for (var i = -3; i < 3; i++) for (var j = -3; j < 3; j++) inner += R(i * 90 + 10, j * 90 + 10, 70, 70, BLOCK, 1.2, 8);
  inner += '<path d="M-200 0 H' + f(-xr) + '" stroke="' + RED + '" stroke-width="16" stroke-linecap="round"/>' + bluDot(-xr, 0, t, 9);
  for (var c = 0; c < 3; c++) { var cx = -90 + c * 90; inner += carTop(cx, lerp(-60, -150, r), -90, CARC[c], 0.6) + carTop(cx + 45, lerp(60, 150, r), 90, CARC[c + 3], 0.6); }
  s += inset(320, 340, 210, inner, u / 0.5);
  s += carSide(lerp(-60, -260, r), GY + 30, CARC[0], t, -40, false) + carSide(lerp(700, 900, r), GY + 30, CARC[1], t, 40, false);
  return s + G(320, 600, pop((u - 2.8) / 0.6), R(-170, -42, 340, 84, BONE, 3, 14) + T("الشارع فاضي!", 0, 14, 38, TERRA, 900));
});
