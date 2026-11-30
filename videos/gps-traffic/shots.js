// إزاي الـGPS بيعرف إن الطريق زحمة: مشهد لكل سطر (0 لـ20)، بنفس ستايل السكتش بتاع فيديو الحباية (ورق كريمي، خط غامق، تظليل، ألوان هادية)
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var GREEN = "#5f9a4a", AMBER = "#e0902e", RED = "#cc3b30", DRED = "#8e1f1a", ASPH = "#77716a", MAPBG = "#efeadb", BLOCK = "#e2dbc8",
    SCREEN = "#f4f1e6", BODYP = "#2f2c2a", SIG = "#4f86b8", PANEL = "#3f6a95", WOOD = "#b07a45", CARC = ["#c9623f", "#4f7aa0", "#e2b23a", "#6b7d3c", "#8a8070", "#d9d2c2"];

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

// ─────────────────────────── المشاهد ───────────────────────────
// 0: فاتح الخريطة والشارع أحمر
shot(0, camPush(320, 520, 0.95, 1.1), function (u, d, t) {
  var redK = ease((u - 0.8) / 1.2), col = mixC("#9a9488", RED, redK);
  var s = paper() + phone(330, 500, 1.35, mapView(t, col, redK > 0.9, bluDot(-60, 140, t)), -4 + Math.sin(t) * 1.5) + handHold(330, 500, 1.35);
  return s + label(330 + 20 * 1.35, 500 - 40 * 1.35, 560, 150, "زحمة", RED, ease((u - 1.8) / 0.7), 28);
});
// 1: عرف إزاي وهو ولا شاف الطريق؟
shot(1, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + phone(220, 560, 1.0, mapView(t, RED, true, bluDot(-60, 140, t)), Math.sin(t * 3) * 4);
  // عين مقفولة على الموبايل
  s += G(470, 620, 1.3 * pop(u / 0.8), circle(0, 10, 78, BONE, false, 3) + '<path d="M-56 0 Q0 34 56 0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + T("مش شايف", 0, 130, 26, INK, 800) + line(-40, 16, -48, 32, INK, 3) + line(0, 24, 0, 42, INK, 3) + line(40, 16, 48, 32, INK, 3));
  s += G(480, 360, pop((u - 0.6) / 0.8), circle(0, 0, 80, "#f6f0e2", false, 3) + T("؟", 0, 44, 120, ORANGE, 900), Math.sin(t * 2) * 6);
  // طريق بعيد فيه عربيات واقفة
  s += G(460, 760, 0.55, roadH(0, 150) + carsFlow(t, 0, 10, 80, 8));
  return s;
});
// 2: الـGPS نفسه مابيعرفش حاجة عن الزحمة
shot(2, camPush(320, 500, 1.0, 1.1), function (u, d, t) {
  var s = paper() + pin(320, 470 + Math.sin(t * 2) * 8, 3.2, BLUE) + T("GPS", 320, 560, 56, INK, 900);
  s += G(320, 760, 0.7, roadH(0, 150) + carsFlow(t, 0, 10, 80, 10) + trafficBar(110, RED, t));
  s += crossMark(320, 760, 1.8, (u - 1.2) / 0.6);
  return s + label(320, 360, 120, 200, "مكانك بس", BLUE, ease((u - 0.4) / 0.7), 24);
});
// 3: أكتر من تلاتين قمر صناعي
shot(3, camMove([320, 560, 1.15], [320, 500, 0.95]), function (u, d, t) {
  var s = dark("#1d2430"), R0 = 170, cx = 320, cy = 560;
  for (var i = 0; i < 40; i++) s += circle(hash(i) * 900 - 130, hash(i + 9) * 1200 - 100, 1.6, "#fff", false, 0);
  s += globe(cx, cy, R0, t);
  var n = 12, ph = { x: cx, y: cy - R0 };
  for (var k = 0; k < n; k++) { var a = k / n * 6.283 + t * 0.15 * (k % 2 ? 1 : -1), rr = 300 + (k % 3) * 40, sx = cx + Math.cos(a) * rr, sy = cy + Math.sin(a) * rr * 0.9; s += sat(sx, sy, 0.45, a * 57 + 90); if (sy < cy - 60) s += sigPulse(sx, sy, ph.x, ph.y, t + k * 0.3, ease((u - 0.6) / 0.6), "#8fc0ec"); }
  s += G(ph.x, ph.y - 10, 0.24, R(-114, -218, 228, 436, BODYP, 6, 30) + R(-100, -190, 200, 380, "#9fd2ff", 0, 12));
  return s + numBox("+" + ar(30) + " قمر", 320, 140, (u - 1.4) / 0.5, 26);
});
// 4: أربع أقمار على الأقل
shot(4, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var s = paper(), P = [[110, 190], [530, 180], [80, 820], [560, 840]], X = [320, 520];
  P.forEach(function (p, i) {
    var k = ease((u - 0.3 - i * 0.5) / 0.6); if (k <= 0) return;
    var r = Math.hypot(p[0] - X[0], p[1] - X[1]), w = 6 + 3 * Math.sin(t * 3 + i);
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(r * k) + '" fill="none" stroke="' + SIG + '" stroke-width="2.6" opacity=".7"/>' + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(r * k) + '" fill="none" stroke="' + SIG + '" stroke-width="' + f(w * 3) + '" opacity=".08"/>';
    s += sat(p[0], p[1], 0.6, (i - 1.5) * 20) + callout(String(i + 1), p[0] + 60, p[1] - 40, (u - 0.3 - i * 0.5) / 0.4);
  });
  var hit = ease((u - 2.4) / 0.5);
  s += op(hit, ring(X[0], X[1], 40, t, hit) + pin(X[0], X[1] + 20, 1.3, ORANGE));
  return s + numBox(ar(4) + " أقمار", 320, 120, (u - 1.0) / 0.5, 26);
});
// 5: السر في الموبايلات اللي جوه العربيات
shot(5, camPush(320, 520, 0.95, 1.1), function (u, d, t) {
  var s = paper() + roadH(380, 170) + carsFlow(t, 380, 12, 120, 70, ease((u - 1.0) / 0.4) > 0.5) + roadH(720, 170) + carsFlow(t, 720, 12, 120, -55, ease((u - 1.4) / 0.4) > 0.5, 40);
  return s + label(300, 380, 430, 200, "موبايل في كل عربية", SIG, ease((u - 1.2) / 0.7), 26);
});
// 6: كل موبايل بيبعت مكانه لجوجل من غير اسم
shot(6, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var s = paper() + roadH(820, 170) + carsFlow(t, 820, 10, 120, 60, true);
  s += server(320, 330, 1.1, t, true);
  for (var i = 0; i < 6; i++) { var x0 = 30 + i * 115; s += sigPulse(x0, 780, 320, 480, t + i * 0.27, ease((u - 0.5 - i * 0.15) / 0.5)); }
  // بطاقة من غير اسم
  var k = pop((u - 2.6) / 0.5);
  if (k > 0) s += G(520, 620, k, R(-80, -44, 160, 88, BONE, 2.6, 10) + circle(-44, -2, 18, PUTTY, false, 2) + R(-14, -16, 70, 10, PUTTY, 0, 4) + R(-14, 4, 50, 10, PUTTY, 0, 4) + line(-70, 36, 70, -36, RED, 5));
  return s + label(470, 640, 520, 520, "من غير اسم", RED, ease((u - 2.9) / 0.6), 22) + numBox("location", 130, 150, (u - 0.3) / 0.5, 22);
});
// 7: مية متر في عشر ثواني = ٣٦ كم/س
shot(7, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + roadH(520, 170), p = clamp((u - 0.4) / 3.0), x = lerp(60, 580, p);
  s += line(60, 640, 580, 640, INK, 3) + line(60, 625, 60, 655, INK, 3) + line(580, 625, 580, 655, INK, 3) + T(ar(100) + " متر", 320, 690, 30, INK, 800);
  s += '<path d="M60 ' + f(476) + ' H' + f(x) + '" stroke="' + SIG + '" stroke-width="4" stroke-dasharray="8 8"/>';
  s += carTop(x, 476, 0, BLUE, 1.3, true, t);
  var sec = Math.min(10, Math.floor(p * 10));
  s += clockS(160, 250, 70, p * 6.283) + T(ar(sec) + " ث", 160, 370, 34, ORANGE, 900);
  return s + numBox(ar(36) + " كم/س", 450, 260, (u - 3.6) / 0.5, 26);
});
// 8: بيجمع سرعات مئات الموبايلات
shot(8, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var s = paper() + roadH(700, 220), dd = "";
  for (var i = 0; i < 60; i++) { var x = ((hash(i) * 900 + t * (40 + hash(i + 3) * 40)) % 900) - 130, y = 610 + hash(i + 7) * 180; dd += circle(x, y, 6, SIG, false, 1.2); }
  s += dd;
  var k = ease((u - 1.2) / 1.2);
  for (var j = 0; j < 8; j++) { var x0 = 40 + j * 80; s += op(k, arrow(x0, 590, lerp(x0, 320, 0.7), 420, SIG, 2, clamp(k * 1.2))); }
  // عداد السرعة المتوسطة
  var g = pop((u - 1.6) / 0.6);
  if (g > 0) { var a = -1.2 + 0.6 * Math.sin(t * 1.5); s += G(320, 300, g, '<path d="M-110 30 A110 110 0 0 1 110 30" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M-96 26 A96 96 0 0 1 -40 -64" stroke="' + GREEN + '" stroke-width="12" fill="none"/><path d="M-40 -64 A96 96 0 0 1 40 -64" stroke="' + AMBER + '" stroke-width="12" fill="none"/><path d="M40 -64 A96 96 0 0 1 96 26" stroke="' + RED + '" stroke-width="12" fill="none"/>' + line(0, 20, Math.sin(a) * 80, 20 - Math.cos(a) * 80, INK, 5) + circle(0, 20, 8, INK, false, 0) + T("المتوسط", 0, 74, 26, INK, 800)); }
  return s + numBox("مئات", 520, 130, (u - 0.4) / 0.5, 24);
});
// 9-11: أخضر / برتقالي / أحمر
function trafficShot(col, n, gap, sp, word, tur) {
  return function (u, d, t) {
    var s = paper() + roadH(470, 190) + carsFlow(t, 470, n, gap, sp, true) + trafficBar(610, col, t);
    if (tur) s += turtle(lerp(-40, 200, clamp(u / d)), 470, 1.3, t);
    s += phone(320, 830, 0.55, mapView(t, col, true));
    return s + numBox(word, 320, 200, u / 0.5, 30);
  };
}
shot(9, camPush(320, 520, 1.0, 1.05), trafficShot(GREEN, 6, 220, 240, "أخضر"));
shot(10, camPush(320, 520, 1.0, 1.05), trafficShot(AMBER, 9, 140, 70, "برتقالي"));
shot(11, camPush(320, 520, 1.0, 1.08), trafficShot(RED, 14, 90, 6, "أحمر", true));
// 12: بيقارن بالأسابيع اللي فاتت
shot(12, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var s = paper() + clockS(320, 260, 90, t * 0.6, "نفس الساعة");
  s += bars(150, 760, [210, 230, 200, 220], u / 1.4 - 0.4, [RED, RED, AMBER, RED], ["أسبوع ١", "أسبوع ٢", "أسبوع ٣", "أسبوع ٤"]);
  return s + label(450, 560, 520, 470, "الأسابيع اللي فاتت", OLIVE, ease((u - 1.6) / 0.6), 22);
});
// 13: بيتوقع زحمة بكرة الساعة ٨ الصبح
shot(13, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper(), k = clamp((u - 0.4) / 2.2);
  s += G(170, 300, pop(u / 0.5), R(-90, -100, 180, 200, BONE, 3, 10) + R(-90, -100, 180, 50, ORANGE, 3, 10) + T("بكرة", 0, -64, 30, "#fff", 900) + T(ar(8) + " ص", 0, 50, 54, INK, 900));
  s += clockS(470, 300, 90, lerp(0, 6.283 * 0.67, k) + 0, "");
  var col = mixC(GREEN, RED, ease((u - 2.0) / 1.0));
  s += phone(320, 730, 0.7, mapView(t, col, true));
  return s + label(320 + 30, 690, 520, 620, "توقع", ORANGE, ease((u - 2.4) / 0.6), 24);
});
// 14: الناس بتبلّغ: حادثة، لجنة، شغل
shot(14, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper() + phone(320, 560, 1.3, mapView(t, AMBER, false));
  var P = [[220, 380, crashIcon(), "حادثة"], [430, 520, policeIcon(t), "لجنة"], [250, 720, coneIcon(), "شغل"]];
  P.forEach(function (p, i) { var k = pop((u - 0.6 - i * 0.7) / 0.5); if (k > 0) s += G(p[0], p[1] - 40 + Math.sin(t * 3 + i) * 4, k * 1.3, p[2]) + label(p[0], p[1] - 40, i === 1 ? 560 : 80, p[1] - 120, p[3], ORANGE, ease((u - 0.8 - i * 0.7) / 0.5), 22); });
  return s;
});
// 15: جوجل اشترى Waze سنة ٢٠١٣ بحوالي مليار دولار
shot(15, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var s = paper() + server(440, 520, 1.1, t);
  var m = ease((u - 1.5) / 1.6), ax = lerp(150, 440, m), ay = lerp(420, 470, m), sc = lerp(1, 0.4, m);
  s += G(ax, ay, sc, R(-70, -70, 140, 140, "#8fc8e8", 3, 30) + '<rect x="-70" y="-70" width="140" height="140" rx="30" fill="url(#hatch)"/>' + T("Waze", 0, 14, 34, INK, 900), (1 - m) * Math.sin(t * 3) * 6);
  for (var i = 0; i < 7; i++) { var p = (t * 0.5 + hash(i)) % 1; s += G(120 + hash(i + 2) * 420, lerp(980, 760, p), 1, R(-30, -14, 60, 28, "#a8c48a", 2, 3) + T("$", 0, 9, 20, INK, 900), hash(i) * 40 - 20 + t * 30 * (hash(i) - 0.5)); }
  return s + numBox(ar(2013), 160, 180, (u - 0.6) / 0.5, 26) + numBox("≈ مليار $", 450, 180, (u - 2.6) / 0.5, 26);
});
// 16: الوقت اللي هتوصل فيه بيتغير وإنت ماشي
shot(16, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var p = clamp(u / d) * 0.6, eta = Math.round(24 + 4 * Math.sin(t * 1.3) - p * 10);
  var path = [[-160, 230], [-90, 150], [-20, 40], [40, -100], [60, -160]], i = Math.min(3, Math.floor(p * 4)), q = p * 4 - i;
  var cx = lerp(path[i][0], path[i + 1][0], q), cy = lerp(path[i][1], path[i + 1][1], q);
  var s = paper() + phone(320, 560, 1.3, mapView(t, AMBER, false, bluDot(cx, cy, t) + pin(160, -270, 0.8, ORANGE)));
  return s + G(320, 150, pop(u / 0.5), R(-130, -50, 260, 100, BODYP, 3, 20) + T(ar(eta) + " دقيقة", 0, 16, 40, "#fff", 900)) + label(320 + cx * 1.3, 560 + cy * 1.3, 470, 900, "إنت", SIG, ease((u - 0.8) / 0.6), 22);
});
// 17: طريق تاني أسرع
shot(17, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var k = ease((u - 0.5) / 1.0), alt = "M-160 230 C-170 120 -150 20 -100 -60 S 60 -220 160 -280", extra = '<path d="' + alt + '" stroke="' + SIG + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="' + f(600 * (1 - k)) + '"/>';
  var s = paper() + phone(320, 560, 1.3, mapView(t, RED, true, extra + bluDot(-160, 230, t) + pin(160, -280, 0.8, ORANGE)));
  return s + label(320 - 140 * 1.3, 560 - 20 * 1.3, 90, 200, "أسرع", SIG, ease((u - 1.0) / 0.5), 28);
});
// 18: سايمون فيكرت و٩٩ موبايل في عربية صغيرة
shot(18, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var s = paper() + line(-600, 800, 1240, 800, INK, 3) + walker(200, 800, 1.25, t, 0) + wagon(410, 800, 1.5, t * 0, true);
  return s + numBox(ar(99) + " موبايل", 430, 330, (u - 3.0) / 0.5, 28) + numBox(ar(2020), 140, 180, (u - 0.2) / 0.5, 26);
});
// 19: ومشي بيها بالراحة في شوارع برلين الفاضية
shot(19, camPan(260, 380, 520, 1.0), function (u, d, t) {
  var s = paper() + bldg(-160, 760, 200, 520, "#e6d8bd") + bldg(60, 760, 160, 420, "#d9cdb2") + bldg(240, 760, 220, 560, "#e3d6bb") + bldg(480, 760, 180, 460, "#d6c7a8") + bldg(680, 760, 200, 500, "#e6d8bd");
  s += R(-600, 760, 1840, 300, ASPH, 0) + line(-600, 760, 1240, 760, INK, 3) + '<path d="M-600 900 H1240" stroke="#f4efe0" stroke-width="4" stroke-dasharray="30 26"/>';
  var x = 340 - u * 30;
  s += walker(x, 860, 0.9, t, 3) + wagon(x + 150, 860, 1.0, t, true);
  return s + label(360, 400, 300, 160, "برلين", OLIVE, ease((u - 0.4) / 0.5), 26) + T("فاضي!", 120, 990, 34, "#fff", 900);
});
// 20: الخريطة قلبت الشارع أحمر وبعّدت العربيات وهو فاضي
shot(20, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + MAPBG + '"/>';
  for (var i = -1; i < 7; i++) for (var j = -1; j < 9; j++) s += R(i * 130 + 20, j * 130 + 20, 100, 100, BLOCK, 1.2, 10);
  var k = clamp((u - 0.2) / 2.0), y0 = 540, xr = lerp(700, -40, k);
  s += '<path d="M700 ' + y0 + ' H' + f(xr) + '" stroke="' + RED + '" stroke-width="18" stroke-linecap="round"/>';
  s += bluDot(xr, y0, t, 10);
  // عربيات بتلف بعيد في الشوارع التانية
  var r = ease((u - 1.6) / 1.5);
  for (var c = 0; c < 4; c++) { var cx = 145 + c * 130, cy = lerp(y0 - 140, y0 - 280, r) - (t * 30 % 40); s += carTop(cx, cy, -90, CARC[c], 0.8); s += arrow(cx, y0 - 110, cx, y0 - 200, SIG, 3, r); }
  for (var e = 0; e < 3; e++) { var ex = 210 + e * 130, ey = lerp(y0 + 140, y0 + 280, r) + (t * 30 % 40); s += carTop(ex, ey, 90, CARC[e + 2], 0.8); }
  return s + G(320, 220, pop((u - 2.8) / 0.6), R(-170, -50, 340, 100, BONE, 3, 14) + T("الشارع فاضي!", 0, 16, 40, RED, 900)) + label(400, y0, 520, 820, "زحمة مزيفة", RED, ease((u - 1.2) / 0.6), 24);
});
