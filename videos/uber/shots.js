// أوبر بيشتغل إزاي: مشهد لكل سطر (0 لـ20) بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// السطور 3–10 و13 كلها على رسمة واحدة: خريطة مدينة من فوق (city) فيها الخلايا السداسية والعربيات.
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


// ══ أوبر: مكتبة الرسم ══════════════════════════════════════════
var UBLK = "#1f1f1f", PIN = "#3d6fb0", SHIRTZ = "#4f7aa0", STREET = "#d9d3c4", BLOCK = "#cfc2a6", PARK = "#a9b77a", RED = "#c23b2a", MONEY = "#9bb37a";
function star(x, y, r, fill, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? " L" : "M") + f(Math.cos(a) * rr) + " " + f(Math.sin(a) * rr); } return G(x, y, k, shape(d + " Z", fill || "#e9b53a", false, 2.2)); }
function stars(x, y, n, r, gap, kfill) { var s = ""; for (var i = 0; i < 5; i++) { var fill = i < n ? "#e9b53a" : "#e6dfcd"; s += star(x + (i - 2) * gap, y, r, fill, 1); } return s; }
// الموبايل: inner مرسوم جوه الشاشة (من -80 لـ80 عرض، ومن -158 لـ158 طول)
function phone(x, y, s, inner, rot) {
  var id = "ph" + (++CLIPN);
  var g = R(-88, -172, 184, 352, INK, 0, 28) + R(-92, -176, 184, 352, "#2b2b2b", 2.6, 28);
  g += '<clipPath id="' + id + '"><rect x="-80" y="-158" width="160" height="316" rx="14"/></clipPath><rect x="-80" y="-158" width="160" height="316" rx="14" fill="#f4efe0"/>';
  g += '<g clip-path="url(#' + id + ')">' + (inner || "") + '</g>' + R(-22, -170, 44, 7, "#111", 0, 4);
  return G(x, y, s, g, rot);
}
function bluePin(x, y, t, s) { s = s || 1; var ph = (t * 0.9) % 1; return G(x, y, s, '<circle r="' + f(16 + ph * 44) + '" fill="' + PIN + '" opacity="' + f(0.35 * (1 - ph)) + '"/>' + circle(0, 0, 15, "#fff", false, 2.4) + circle(0, 0, 9, PIN, false, 0)); }
// خريطة صغيرة جوه شاشة الموبايل
function miniMap(t, o) {
  o = o || {}; var s = '<rect x="-90" y="-170" width="180" height="340" fill="#e8e0cc"/>';
  for (var i = -2; i <= 2; i++) s += R(-90, i * 64 - 6, 180, 12, "#fbf7ec", 0) + R(i * 54 - 6, -170, 12, 340, "#fbf7ec", 0);
  s += R(-80, -150, 40, 40, PARK, 1, 6) + R(30, 70, 46, 40, PARK, 1, 6);
  var n = o.n == null ? 5 : o.n;
  for (var k = 0; k < n; k++) { var ph = (t * 0.25 + k * 0.23) % 1, v = k % 2, c = [-108, -54, 54, 108, 0][k] || 54, p = -150 + ph * 300; s += v ? G(c, p, 0.12, carTop(0, 0, 180, 0, { col: UBLK })) : G(p, (k - 2) * 64, 0.12, carTop(0, 0, 90, 0, { col: UBLK })); }
  if (o.route) s += o.route;
  s += bluePin(0, 10, t, 0.8);
  return s;
}
// زيزو من الجنب (قميص أزرق وبنطلون كحلي)، رجله على yF، بيبص يمين وماسك موبايل
function zizo(x, yF, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.2, g = "";
  g += '<path d="M-4 -92 L-12 -4 M6 -92 L12 -4" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M-4 -92 L-12 -4 M6 -92 L12 -4" stroke="' + TROU + '" stroke-width="15" stroke-linecap="round"/>';
  g += shape("M-26 2 Q-28 -10 -12 -10 L-2 -10 Q4 -4 0 4 Z", SHOE, false, 1.6) + shape("M0 2 Q-2 -10 12 -10 L24 -8 Q32 -2 28 4 Z", SHOE, false, 1.6);
  g += shape("M-20 -166 Q-24 -120 -16 -90 L20 -90 Q26 -124 20 -166 Q0 -176 -20 -166 Z", SHIRTZ, true, 2.2) + R(-18, -96, 38, 7, INK, 0, 2);
  g += R(-6, -186, 14, 18, SKIN, 1.8, 3);
  g += circle(2, -206, 23, SKIN, false, 2) + '<path d="M-22 -204 Q-24 -232 2 -232 Q24 -232 24 -214 Q14 -222 2 -220 Q-8 -216 -12 -204 Z" fill="#2b2b2b"/>' + '<path d="M24 -206 Q31 -201 25 -197" stroke="' + INK + '" stroke-width="1.8" fill="none"/>' + circle(15, -209, 2.4, INK, false, 0) + line(11, -216, 19, -216, INK, 2);
  if (o.wave) { var a = Math.sin(t * 9) * 18; g += G(14, -160, 1, '<path d="M0 0 L22 -40 L30 -80" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 0 L22 -40 L30 -80" stroke="' + SHIRTZ + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + circle(30, -86, 8, SKIN, false, 1.6), a); }
  else { g += '<path d="M6 -160 L16 -118 L40 -138" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -160 L16 -118 L40 -138" stroke="' + SHIRTZ + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + circle(42, -140, 7, SKIN, false, 1.6);
    if (!o.noPhone) g += R(38, -166, 13, 26, "#2b2b2b", 1.6, 3) + R(40, -163, 9, 19, o.lit ? "#bfe0ff" : "#4a5a6a", 0, 2); }
  return '<g transform="translate(' + f(x) + ' ' + f(yF + b) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function satellite(x, y, t, s) { var g = ""; for (var i = 0; i < 2; i++) { var sx = i ? 40 : -150; g += R(sx, -22, 110, 44, "#46698a", 2.2, 3); for (var j = 1; j < 4; j++) g += line(sx + j * 27.5, -22, sx + j * 27.5, 22, "#9fb8cc", 1.4); g += line(sx, 0, sx + 110, 0, "#9fb8cc", 1.4); } g += line(-40, 0, 40, 0, INK, 4) + R(-34, -36, 68, 72, "#d6a24a", 2.4, 6) + '<rect x="-34" y="-36" width="68" height="72" rx="6" fill="url(#hatch)"/>' + shape("M-18 36 Q0 70 18 36 Z", BONE, false, 2) + line(0, 50, 0, 64, INK, 2); return G(x, y + Math.sin(t * 1.3) * 6, s || 1, g, Math.sin(t * 0.8) * 5); }
function server(x, y, t, s, n) { n = n || 3; var g = ""; for (var r = 0; r < n; r++) { var rx = (r - (n - 1) / 2) * 92; g += R(rx - 40, -170, 80, 210, "#3b3f46", 2.4, 6); for (var k = 0; k < 7; k++) { g += R(rx - 32, -160 + k * 28, 64, 20, "#55595f", 1.4, 3); var on = hash(r * 9 + k + Math.floor(t * 6)) > 0.45; g += circle(rx + 22, -150 + k * 28, 3.4, on ? "#9fd16a" : "#2a2d31", false, 0) + circle(rx + 12, -150 + k * 28, 3.4, hash(r + k * 3 + Math.floor(t * 4)) > 0.6 ? ORANGE : "#2a2d31", false, 0); } } return G(x, y, s || 1, g); }
function uberLogo(x, y, s, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; txt = txt || "Uber"; var w = txt.length * 30 + 40; return G(x, y, s * k, R(-w / 2 + 5, -36, w, 72, INK, 0, 12) + R(-w / 2, -42, w, 72, UBLK, 2, 12) + '<text x="0" y="8" text-anchor="middle" font-family="Noto Sans Arabic, sans-serif" font-weight="800" font-size="44" fill="#fff" direction="ltr">' + txt + '</text>'); }
function clockIcon(x, y, r, t, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = t * 3, b = t * 0.25; return G(x, y, k, circle(0, 0, r, BONE, false, 3) + line(0, 0, Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8, ORANGE, 3.4) + line(0, 0, Math.sin(b) * r * 0.55, -Math.cos(b) * r * 0.55, INK, 4.4) + circle(0, 0, 4, INK, false, 0)); }
function person(x, y, s, col) { return G(x, y, s || 1, circle(0, -38, 9, SKIN, false, 1.6) + shape("M-12 -26 Q0 -32 12 -26 L14 0 L-14 0 Z", col || ORANGE, false, 1.6)); }
function rain(t, x, y, w, h, n) { var s = ""; for (var i = 0; i < n; i++) { var ph = (t * 1.6 + hash(i)) % 1, rx = x + hash(i + 7) * w, ry = y + ph * h; s += line(rx, ry, rx - 6, ry + 18, BLUE, 2.6, ' opacity=".75"'); } return s; }
function cloud(x, y, s, col) { return G(x, y, s || 1, shape("M-90 20 Q-110 20 -108 -4 Q-104 -30 -74 -26 Q-66 -62 -26 -60 Q6 -84 40 -56 Q84 -62 90 -22 Q116 -16 110 10 Q106 22 90 22 Z", col || "#b9bfc6", true, 2.4)); }
function snow(t, n) { var s = ""; for (var i = 0; i < n; i++) { var ph = (t * 0.12 + hash(i)) % 1, sx = -80 + hash(i + 3) * 800 + Math.sin(t * 1.4 + i) * 14, sy = -100 + ph * 1250; s += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(2.4 + hash(i + 11) * 3.2) + '" fill="#fff" opacity=".9"/>'; } return s; }
function eiffel(x, yB, s) { var g = shape("M-120 0 Q-60 -150 -26 -300 L-14 -520 L14 -520 L26 -300 Q60 -150 120 0 L80 0 Q40 -70 0 -80 Q-40 -70 -80 0 Z", "#7b6a52", true, 2.6); g += R(-56, -170, 112, 16, "#6a5a44", 2, 2) + R(-34, -330, 68, 12, "#6a5a44", 2, 2) + line(0, -520, 0, -580, INK, 4); for (var i = 0; i < 7; i++) g += '<path d="M' + f(-50 + i * 4) + ' ' + f(-160 - i * 24) + ' L' + f(50 - i * 4) + ' ' + f(-184 - i * 24) + ' M' + f(50 - i * 4) + ' ' + f(-160 - i * 24) + ' L' + f(-50 + i * 4) + ' ' + f(-184 - i * 24) + '" stroke="' + INK + '" stroke-width="1.4" opacity=".6"/>'; return G(x, yB, s || 1, g); }
function streetLamp(x, yB, t) { return R(x - 5, yB - 260, 10, 260, "#3b3f46", 2, 3) + '<path d="M' + x + ' ' + (yB - 256) + ' q30 -20 50 0" stroke="' + INK + '" stroke-width="7" fill="none"/>' + '<circle cx="' + (x + 50) + '" cy="' + (yB - 236) + '" r="' + f(70 + Math.sin(t * 4) * 4) + '" fill="url(#glowW)" opacity=".8"/>' + R(x + 38, yB - 252, 24, 22, "#fff3c8", 2, 4); }
function taxiSide(x, yG, s, rot) { return '<g>' + car(x, yG, s, { col: "#e9b53a", rot: rot, empty: 1 }) + G(x + 10 * s, yG - 160 * s, s, R(-34, -10, 68, 22, "#fff3c8", 2, 4) + T("TAXI", 0, 7, 16, INK, 900)) + '</g>'; }
function personCoat(x, yF, s, t, col, wave) { var b = Math.sin(t * 2 + x) * 1.2, g = '<path d="M-6 -80 L-10 -4 M6 -80 L10 -4" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/><path d="M-6 -80 L-10 -4 M6 -80 L10 -4" stroke="#33363c" stroke-width="11" stroke-linecap="round"/>';
  g += shape("M-26 -160 Q-30 -110 -24 -70 L24 -70 Q30 -110 26 -160 Q0 -172 -26 -160 Z", col, true, 2.2) + circle(0, -186, 22, SKIN, false, 2) + '<path d="M-22 -190 Q-20 -212 0 -212 Q20 -212 22 -190 Q12 -200 0 -198 Q-12 -200 -22 -190 Z" fill="#3a3028"/>' + R(-20, -170, 40, 10, "#8a4a3a", 1.6, 4);
  if (wave) { var a = Math.sin(t * 8) * 16; g += G(18, -150, 1, '<path d="M0 0 L26 -36 L30 -76" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 0 L26 -36 L30 -76" stroke="' + col + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + circle(30, -82, 8, SKIN, false, 1.6), a); }
  return '<g transform="translate(' + f(x) + ' ' + f(yF + b) + ') scale(' + f(s) + ')">' + g + '</g>'; }

// ══ المدينة من فوق (السطور 3–10 و13 على نفس الرسمة) ═══════════════
var SX = [-310, -140, 30, 200, 370, 540, 710, 880], SY = [-240, -70, 100, 270, 440, 610, 780, 950, 1120, 1290], UX = 370, UY = 525;
var MC = [{ v: 1, c: 30, a: -240, b: 1290, sp: 0.05, ph: 0.1 }, { v: 1, c: 540, a: -240, b: 1290, sp: 0.04, ph: 0.6 }, { v: 0, c: 270, a: -310, b: 880, sp: 0.05, ph: 0.3 }, { v: 0, c: 950, a: -310, b: 880, sp: 0.045, ph: 0.8 }, { v: 1, c: 710, a: -240, b: 1290, sp: 0.035, ph: 0.45 }, { v: 0, c: -70, a: -310, b: 880, sp: 0.04, ph: 0.2 }, { v: 1, c: -140, a: -240, b: 1290, sp: 0.05, ph: 0.7 }, { v: 0, c: 1120, a: -310, b: 880, sp: 0.04, ph: 0.5 }, { v: 1, c: 200, a: -240, b: 1290, sp: 0.03, ph: 0.9 }];
function mcPos(m, t) { var k = (t * m.sp + m.ph) % 1, tri = k < 0.5 ? k * 2 : 2 - k * 2, p = lerp(m.a, m.b, tri), fw = k < 0.5; return m.v ? [m.c + (fw ? 10 : -10), p, fw ? 180 : 0] : [p, m.c + (fw ? -10 : 10), fw ? 90 : -90]; }
function cityBase() {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#e8e0cc"/>';
  for (var i = 0; i < SX.length - 1; i++) for (var j = 0; j < SY.length - 1; j++) {
    var x0 = SX[i] + 26, y0 = SY[j] + 26, w = SX[i + 1] - SX[i] - 52, h = SY[j + 1] - SY[j] - 52;
    if ((i * 7 + j * 3) % 9 === 4) { s += R(x0, y0, w, h, PARK, 2, 10); for (var q = 0; q < 4; q++) s += circle(x0 + 26 + (q % 2) * (w - 52), y0 + 26 + Math.floor(q / 2) * (h - 52), 15, "#7d8f4f", true, 1.6); continue; }
    s += R(x0, y0, w / 2 - 4, h / 2 - 4, hash(i * 13 + j) > 0.5 ? BLOCK : "#d8cbb0", 1.8, 4) + R(x0 + w / 2 + 4, y0, w / 2 - 4, h / 2 - 4, hash(i + j * 5) > 0.5 ? "#d8cbb0" : BLOCK, 1.8, 4) + R(x0, y0 + h / 2 + 4, w, h / 2 - 4, hash(i * 3 + j * 11) > 0.5 ? BLOCK : "#d2c4a8", 1.8, 4);
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="url(#hatch)" opacity=".7"/>';
  }
  for (var a = 0; a < SX.length; a++) s += R(SX[a] - 22, -600, 44, 2200, STREET, 0) + line(SX[a], -600, SX[a], 1600, "#fbf7ec", 2, ' stroke-dasharray="14 12"');
  for (var b = 0; b < SY.length; b++) s += R(-600, SY[b] - 22, 1840, 44, STREET, 0) + line(-600, SY[b], 1240, SY[b], "#fbf7ec", 2, ' stroke-dasharray="14 12"');
  return s;
}
function mapCarsSvg(t, o) { o = o || {}; var s = ""; MC.forEach(function (m, k) { var p = mcPos(m, t); if (o.ping) { var ph = (t * 0.9 + hash(k + 2)) % 1; s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(14 + ph * 60) + '" fill="none" stroke="' + OLIVE + '" stroke-width="3" opacity="' + f((1 - ph) * o.ping) + '"/>'; } s += carTop(p[0], p[1], p[2], 0, { col: UBLK, s: 0.36 }); }); return s; }
// خلايا سداسية
var HR = 92;
function hexPath(cx, cy, r) { var d = ""; for (var i = 0; i < 6; i++) { var a = (60 * i - 30) / 57.3; d += (i ? " L" : "M") + f(cx + Math.cos(a) * r) + " " + f(cy + Math.sin(a) * r); } return d + " Z"; }
function hexCenters() { var out = [], w = HR * Math.sqrt(3); for (var r = -4; r < 13; r++) for (var c = -4; c < 8; c++) out.push([UX + (c + (r & 1 ? 0.5 : 0)) * w, UY + r * HR * 1.5, r, c]); return out; }
function hexGrid(k, t, fillFn) { var s = ""; hexCenters().forEach(function (h) { var d = Math.hypot(h[0] - UX, h[1] - UY), kk = clamp(k * 1400 / 1 - d) / 1; kk = clamp((k * 1300 - d) / 160); if (kk <= 0) return; var fl = fillFn ? fillFn(h, t) : null; s += '<path d="' + hexPath(h[0], h[1], HR * (0.6 + 0.4 * ease(kk))) + '" fill="' + (fl || ORANGE) + '" fill-opacity="' + f(fl ? 0.38 * kk : 0.06 * kk) + '" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(kk) + '"/>'; }); return s; }
// الكابتن A قريب بس في زحمة، B أبعد والطريق فاضي، C الكابتن اللي بعده
var CA = [200, 440, 90], CB = [370, 860, 0], CC = [710, 610, -90];
function jam(t, k) { if (k <= 0) return ""; var s = line(222, 440, 348, 440, RED, 30, ' opacity="' + f(0.45 * k) + '"'); for (var i = 0; i < 3; i++) s += carTop(240 + i * 44 + Math.sin(t * 3 + i) * 1.5, 440 + (i % 2 ? -10 : 10), 90, 0, { col: "#8a8f96", s: 0.3 }); return op(k, s); }
function city(t, o) {
  o = o || {}; var s = cityBase();
  if (o.hex) s += hexGrid(o.hex, t, o.hexFill);
  s += mapCarsSvg(t, { ping: o.ping });
  if (o.jam) s += jam(t, o.jam);
  if (o.special) { s += carTop(CA[0], CA[1], CA[2], 0, { col: UBLK, s: 0.4 }) + carTop(CB[0], CB[1], CB[2], 0, { col: UBLK, s: 0.4 }); if (!o.hideC) s += carTop(CC[0], CC[1], CC[2], 0, { col: UBLK, s: 0.4 }); }
  if (o.extra) s += o.extra;
  if (o.pin !== 0) s += bluePin(UX, UY, t, 1.3);
  return s;
}
function counterBadge(x, y, kind, n, k) { k = pop(k); if (k <= 0) return ""; var ic = kind === "p" ? person(-26, 14, 0.62, ORANGE) : carTop(-26, 0, 0, 0, { col: UBLK, s: 0.16 }); return G(x, y, k, R(-50, -22, 100, 44, BONE, 2, 22) + ic + T(ar(n), 18, 12, 30, kind === "p" ? ORANGE : OLIVE, 900)); }
// كارت طلب على شاشة الكابتن
function reqScreen(t, timer, state) {
  var s = '<rect x="-90" y="-170" width="180" height="340" fill="#e8e0cc"/>' + R(-90, -60, 180, 230, "#fbf7ec", 0) + T("طلب جديد", 0, -24, 22, INK, 800) + line(-60, -6, 60, -6, PUTTY, 2);
  s += bluePin(-40, 30, t, 0.6) + T("٣ كم", 28, 38, 20, BLUE, 800);
  var a = clamp(timer), arc = 2 * Math.PI * 30;
  s += '<circle cx="0" cy="-110" r="30" fill="#fbf7ec" stroke="' + PUTTY + '" stroke-width="7"/><circle cx="0" cy="-110" r="30" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="' + f(arc * a) + ' ' + f(arc) + '" transform="rotate(-90 0 -110)"/>' + T(ar(Math.ceil(a * 15)), 0, -101, 24, INK, 900);
  s += R(-74, 84, 68, 44, state === "no" ? RED : "#f1d6cc", 2, 10) + T("رفض", -40, 113, 18, state === "no" ? "#fff" : RED, 800);
  s += R(6, 84, 68, 44, state === "yes" ? OLIVE : "#dfe6cf", 2, 10) + T("قبول", 40, 113, 18, state === "yes" ? "#fff" : OLIVE, 800);
  return s;
}
function finger(x, y, s) { return G(x, y, s || 1, shape("M-14 0 Q-16 -30 -12 -60 Q-6 -74 4 -60 L8 -10 Q30 -16 36 6 L40 50 L-20 50 Q-30 20 -14 0 Z", SKIN, false, 2), -20); }
function receiptRow(y, icon, text, k, col) { k = clamp(k); if (k <= 0) return ""; return op(k, G(-40 * (1 - ease(k)), 0, 1, R(110, y - 44, 420, 88, BONE, 2.2, 14) + icon + T(text, 380, y + 12, 34, col || INK, 800))); }
function doorIcon(x, y) { return R(x - 30, y - 38, 60, 76, "#c9a46a", 2.2, 4) + '<rect x="' + (x - 30) + '" y="' + (y - 38) + '" width="60" height="76" fill="url(#hatch)"/>' + circle(x + 16, y + 2, 4, INK, false, 0); }
function roadIcon(x, y) { return shape("M" + (x - 36) + " " + (y + 38) + " L" + (x - 12) + " " + (y - 38) + " L" + (x + 12) + " " + (y - 38) + " L" + (x + 36) + " " + (y + 38) + " Z", ROAD, true, 2.2) + line(x, y - 30, x, y - 14, BONE, 4) + line(x, y - 2, x, y + 18, BONE, 4); }
function stadium(x, y, s, t) { var g = '<ellipse cx="0" cy="0" rx="190" ry="70" fill="#9aa0a6" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="0" cy="-10" rx="150" ry="46" fill="' + PARK + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-190 0 V40 Q0 110 190 40 V0" fill="#8a8f96" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M-190 0 V40 Q0 110 190 40 V0" fill="url(#hatch)"/>'; for (var i = 0; i < 4; i++) { var lx = -170 + i * 113; g += line(lx, -10, lx, -130, INK, 4) + R(lx - 18, -146, 36, 18, "#fff3c8", 1.6, 3) + '<circle cx="' + lx + '" cy="-137" r="' + f(30 + Math.sin(t * 5 + i) * 3) + '" fill="url(#glowW)"/>'; } return G(x, y, s || 1, g); }
function lockIcon(x, y, k, s) { k = clamp(k); return G(x, y, s || 1, '<path d="M-22 -4 V-26 a22 22 0 0 1 44 0 V' + f(-4 - 22 * (1 - k)) + '" stroke="' + INK + '" stroke-width="9" fill="none"/>' + R(-34, -6, 68, 54, k > 0.95 ? RED : "#d6a24a", 2.4, 8) + circle(0, 16, 7, INK, false, 0) + R(-3, 18, 6, 14, INK, 0, 2)); }

// ══ المشاهد ══════════════════════════════════════════════════
function streetBg(yG, t) { return road(yG, t * 6) ; }
// ── السطر 0: زيزو ماسك الموبايل، والخريطة فيها عربيات حوالين النقطة الزرقا، وبعدين السعر ──
shot(0, camMove([320, 560, 1.0], [330, 500, 1.1]), function (u, d, t) {
  var k = clamp(u / 2.2), cx = lerp(-460, 230, 1 - (1 - k) * (1 - k)), rot = (cx + 460) / (36 * 1.9) * 57.3;
  var s = road(780, 0) + zizo(560, 780, 1.2, t, { lit: 1, flip: 1 }) + car(cx, 905, 1.9, { rot: rot, empty: 1, col: "#6b7d3c", brake: k >= 1 ? 1 : 0 }) + (k < 1 ? speedLines(cx - 300, 800, t, 4, 70) : "");
  s += op(ease((u - 0.2) / 0.4), line(505, 610, 395, 500, INK, 2, ' stroke-dasharray="6 6"'));
  s += phone(300, 330, 1.05 * pop((u - 0.2) / 0.5), miniMap(t, { n: 5 }));
  return s + tag("السعر؟", 300, 95, (u - 2.4) / 0.3, ORANGE, 34) + qMark(530, 300, (u - 2.8) / 0.4, t);
});
// ── السطر 1: أوبر معندهاش ولا عربية ──
shot(1, camMove([320, 520, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + R(-600, 700, 1840, 600, FLOOR, 0) + line(-600, 700, 1240, 700, INK, 3);
  s += R(150, 220, 340, 480, "#cfc2a6", 2.6, 6) + '<rect x="150" y="220" width="340" height="480" fill="url(#hatch)"/>';
  for (var r = 0; r < 5; r++) for (var c = 0; c < 4; c++) s += R(176 + c * 78, 300 + r * 70, 52, 44, GLASSC, 1.6, 3);
  s += uberLogo(320, 250, 0.9, "Uber", 1) + R(270, 620, 100, 80, "#8a6a4a", 2.2, 4);
  // الجراج فاضي
  s += R(-40, 740, 720, 220, "#b9b2a4", 2.4, 0); for (var i = 0; i < 6; i++) s += line(-20 + i * 130, 760, -20 + i * 130, 940, BONE, 5);
  s += op(ease((u - 0.6) / 0.4), crossMark(320, 850, 1.1, 1)) + numBox("٠ عربية", 320, 1000, (u - 1.2) / 0.3, 24);
  return s + clockIcon(80, 200, 46, t, (u - 0.3) / 0.4) + qMark(560, 180, (u - 2.6) / 0.4, t);
});
// ── السطر 2: الـGPS بيبعت مكانك للسيرفرات ──
shot(2, camMove([320, 560, 1.05], [320, 520, 0.98]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 600, FLOOR, 0) + line(-600, 900, 1240, 900, INK, 3);
  s += phone(150, 720, 0.8, miniMap(t, { n: 3 }));
  s += satellite(330, 230, t, 0.95) + server(500, 900, t, 0.85, 2);
  s += waveRay(160, 570, 300, 290, t, BLUE, 7, 26, ease((u - 0.5) / 0.7), 3.4) + waveRay(350, 290, 490, 740, t, OLIVE, 7, 26, ease((u - 1.6) / 0.7), 3.4);
  s += label(150, 600, 60, 470, "GPS", BLUE, ease((u - 0.8) / 0.6), 26) + label(500, 760, 520, 660, "سيرفرات أوبر", OLIVE, ease((u - 2.6) / 0.6), 22);
  return s;
});
// ── السطر 3: كل كابتن بيبعت مكانه ──
shot(3, camMove([320, 500, 1.0], [330, 520, 0.82]), function (u, d, t) {
  var s = city(t, { ping: ease(u / 0.6) });
  return s + clockIcon(140, 140, 44, t * 4, (u - 2.0) / 0.4) + tag("كل كام ثانية", 360, 140, (u - 2.4) / 0.3, BLUE, 28);
});
// ── السطر 4: الخريطة بتتقسم خلايا سداسية ──
shot(4, camMove([330, 520, 0.82], [360, 520, 0.95]), function (u, d, t) {
  var k = ease((u - 0.3) / 2.4), s = city(t, { hex: k });
  s += inset(470, 170, 110, G(0, 0, 1, (function () { var g = ""; for (var i = 0; i < 7; i++) { var a = (60 * i) / 57.3, cx = i ? Math.cos(a) * 52 : 0, cy = i ? Math.sin(a) * 52 : 0; g += shape(hexPath(cx, cy, 30), "#e9b53a", true, 2.2); } return g; })(), Math.sin(t) * 8), (u - 3.0) / 0.4);
  return s + label(UX + 120, UY - 80, 560, 420, "خلية", ORANGE, ease((u - 1.6) / 0.6), 26);
});
// ── السطر 5: كل خلية بتعد الطلبات والعربيات ──
shot(5, camMove([360, 520, 0.95], [UX, UY, 1.6]), function (u, d, t) {
  var w = HR * Math.sqrt(3), s = city(t, { hex: 1 });
  s += counterBadge(UX, UY - 50, "p", 4, (u - 0.8) / 0.3) + counterBadge(UX, UY + 50, "c", 2, (u - 2.2) / 0.3);
  s += counterBadge(UX + w, UY - 40, "p", 1, (u - 1.0) / 0.3) + counterBadge(UX + w, UY + 50, "c", 3, (u - 2.4) / 0.3);
  s += counterBadge(UX - w, UY - 40, "p", 2, (u - 1.2) / 0.3) + counterBadge(UX - w, UY + 50, "c", 1, (u - 2.6) / 0.3);
  return s;
});
// ── السطر 6: تدوس اطلب، والسيستم يدور حواليك ──
shot(6, camMove([UX, UY + 40, 1.1], [UX, UY + 60, 0.95]), function (u, d, t) {
  var pr = u > 0.6 && u < 0.9, s = city(t, { special: 1 });
  for (var i = 0; i < 3; i++) { var ph = clamp(((u - 1.0) * 0.8 + i / 3) % 1); if (u > 1.0) s += '<circle cx="' + UX + '" cy="' + UY + '" r="' + f(30 + ph * 420) + '" fill="none" stroke="' + PIN + '" stroke-width="4" opacity="' + f((1 - ph) * 0.8) + '"/>'; }
  [CA, CB, CC].forEach(function (c, k) { s += ring(c[0], c[1], 40, t, ease((u - 1.8 - k * 0.3) / 0.4)); });
  var scr = miniMap(t, { n: 3 }) + R(-60, 110, 120, 40, pr ? "#000" : UBLK, 2, 10) + T("اطلب", 0, 138, 22, "#fff", 800);
  s += phone(UX + 160, UY - 300, 0.72, scr) + finger(UX + 180, UY - 180 + (pr ? -10 : 10) - 40 * (1 - clamp(u / 0.6)), 0.9);
  return s;
});
// ── السطر 7: مش الأقرب بالمسافة، الأسرع ──
shot(7, camMove([300, 640, 1.2], [310, 640, 1.3]), function (u, d, t) {
  var s = city(t, { special: 1, hideC: 1, jam: ease((u - 1.2) / 0.5) });
  s += line(CA[0], CA[1], UX, UY, INK, 3, ' stroke-dasharray="8 8" opacity="' + f(ease(u / 0.5)) + '"');
  s += tag("الأقرب", CA[0] - 40, CA[1] - 80, (u - 0.4) / 0.3, INK, 24);
  var g = ease((u - 2.2) / 0.8); s += '<path d="M' + CB[0] + ' ' + CB[1] + ' L' + UX + ' ' + f(lerp(CB[1], UY + 30, g)) + '" stroke="' + OLIVE + '" stroke-width="10" stroke-linecap="round" opacity=".8"/>';
  s += numBox("٩ دقايق", CA[0] - 30, CA[1] + 90, (u - 1.6) / 0.3, 18) + numBox("٣ دقايق", CB[0] + 130, CB[1] - 40, (u - 2.8) / 0.3, 18);
  return s + crossMark(CA[0], CA[1], 0.55, (u - 3.4) / 0.3) + check(CB[0] - 100, CB[1] - 60, (u - 3.8) / 0.3, 0.8);
});
// ── السطر 8: الطلب عند الكابتن وقدامه ثواني ──
shot(8, camMove([320, 520, 1.0], [320, 500, 1.12]), function (u, d, t) {
  var s = city(t, { special: 1, pin: 0 }) + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + PAPER + '" opacity=".72"/>';
  s += phone(320, 520, 1.6, reqScreen(t, 1 - u / 6.5, null), Math.sin(t * 1.2) * 1.5);
  s += op(ease((u - 3.4) / 0.4), label(380, 700, 560, 880, "يقبل", OLIVE, 1, 22)) + op(ease((u - 3.8) / 0.4), label(255, 700, 70, 880, "يرفض", ORANGE, 1, 22));
  return s + label(320, 340, 560, 190, "ثواني", BLUE, ease((u - 1.4) / 0.6), 22);
});
// ── السطر 9: رفض، فالطلب يروح للي بعده ──
shot(9, camMove([540, 660, 1.2], [560, 640, 1.28]), function (u, d, t) {
  var s = city(t, { special: 1 }), k = ease((u - 0.7) / 0.9);
  s += crossMark(CB[0], CB[1], 0.6, u / 0.25);
  var mx = lerp(CB[0], CC[0], k), my = lerp(CB[1], CC[1], k) - Math.sin(k * Math.PI) * 160;
  s += '<path d="M' + CB[0] + ' ' + CB[1] + ' Q' + f((CB[0] + CC[0]) / 2) + ' ' + f((CB[1] + CC[1]) / 2 - 320) + ' ' + CC[0] + ' ' + CC[1] + '" stroke="' + OLIVE + '" stroke-width="4" fill="none" stroke-dasharray="10 10" opacity="' + f(k) + '"/>';
  s += G(mx, my - 40, 1, R(-46, -24, 92, 48, BONE, 2.2, 10) + T("طلب", 0, 9, 22, INK, 800));
  return s + ring(CC[0], CC[1], 44, t, ease((u - 1.5) / 0.4));
});
// ── السطر 10: قبل، والعربية بتتحرك ناحيتك ──
function cRoute(k) { var a = [CC[0], CC[1]], b = [UX, CC[1]], c = [UX, UY + 34], L1 = Math.abs(a[0] - b[0]), L2 = Math.abs(b[1] - c[1]), dd = k * (L1 + L2); if (dd < L1) return [a[0] - dd, a[1], -90]; return [UX, b[1] - (dd - L1), 0]; }
shot(10, camMove([520, 600, 1.15], [430, 560, 1.25]), function (u, d, t) {
  var k = ease(clamp((u - 0.3) / 2.8)), p = cRoute(k), s = city(t, { special: 1, hideC: 1 });
  s += '<path d="M' + CC[0] + ' ' + CC[1] + ' H' + UX + ' V' + (UY + 34) + '" stroke="' + PIN + '" stroke-width="8" fill="none" stroke-dasharray="14 10" opacity=".75"/>';
  s += carTop(p[0], p[1], p[2], 0, { col: UBLK, s: 0.44 }) + check(CC[0], CC[1] - 90, u / 0.3, 0.7);
  return s;
});
// ── السطر 11: السعر: فتح باب + كيلو + دقيقة ──
shot(11, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + R(80, 130, 480, 720, "#fbf7ec", 2.6, 18) + T("الأجرة", 320, 200, 40, INK, 900) + line(130, 230, 510, 230, PUTTY, 3);
  s += receiptRow(320, doorIcon(170, 320), "فتح الباب", (u - 0.6) / 0.4, OLIVE);
  s += receiptRow(470, roadIcon(170, 470), "كل كيلو", (u - 2.2) / 0.4, BLUE);
  s += receiptRow(620, clockIcon(170, 620, 36, t, 1), "كل دقيقة", (u - 3.4) / 0.4, BLUE);
  s += op(ease((u - 4.0) / 0.3), line(130, 700, 510, 700, INK, 3) + T("=", 470, 780, 50, ORANGE, 900));
  // عداد ماشي تحت
  var km = (t * 0.7) % 10; s += R(-600, 900, 1840, 90, ROAD, 2) + car(140 + ((u * 120) % 500), 960, 0.42, { rot: u * 600, empty: 1, col: UBLK });
  return s + numBox(ar(km.toFixed(1)) + " كم", 470, 1010, 1, 16);
});
// ── السطر 12: مطر وماتش، طلبات كتير، السعر بيعلى ──
shot(12, camMove([320, 520, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var s = paper() + cloud(170, 170, 1, "#a9b0b8") + rain(t, 70, 210, 220, 260, 26) + stadium(450, 330, 0.78, t);
  for (var i = 0; i < 14; i++) s += op(ease((u - 0.4 - i * 0.1) / 0.3), person(70 + (i % 7) * 46, 600 + Math.floor(i / 7) * 70, 1, ORANGE));
  s += carTop(450, 640, 90, 0, { col: UBLK, s: 0.34 }) + carTop(540, 640, 90, 0, { col: UBLK, s: 0.34 });
  s += T("طلبات", 210, 760, 30, ORANGE, 800) + T("عربيات", 500, 760, 30, OLIVE, 800);
  var k = ease((u - 2.6) / 1.0); s += R(140, 820, 360, 50, BONE, 2.2, 25) + R(140, 820, 360 * lerp(0.3, 0.95, k), 50, ORANGE, 2.2, 25) + T("السعر", 320, 900, 24, INK, 800);
  return s + bigUp(560, 900, k) + numBox("×٢", 560, 980, (u - 3.6) / 0.3, 20);
});
function bigUp(x, y, k) { return k <= 0 ? "" : arrow(x, y + 30, x, y + 30 - 110 * k, ORANGE, 10, 1); }
// ── السطر 13: surge: الكابتنات بتروح للخلية الحمرا ──
shot(13, camMove([UX, UY, 0.9], [UX, UY, 1.0]), function (u, d, t) {
  var w = HR * Math.sqrt(3), pl = 0.5 + 0.5 * Math.sin(t * 5);
  var s = city(t, { hex: 1, pin: 0, hexFill: function (h) { return Math.hypot(h[0] - UX, h[1] - UY) < 10 ? RED : null; } });
  s += '<path d="' + hexPath(UX, UY, HR) + '" fill="' + RED + '" opacity="' + f(0.25 + 0.3 * pl) + '"/>';
  for (var i = 0; i < 6; i++) { var a = (60 * i) / 57.3, sx = UX + Math.cos(a) * w * 1.9, sy = UY + Math.sin(a) * w * 1.9, k = ease(clamp((u - 0.8 - i * 0.25) / 2.2)), x = lerp(sx, UX + Math.cos(a) * 46, k), y = lerp(sy, UY + Math.sin(a) * 46, k); s += arrow(sx, sy, UX + Math.cos(a) * 70, UY + Math.sin(a) * 70, OLIVE, 3, k * 0.9) + carTop(x, y, Math.atan2(UX - sx, -(UY - sy)) * 57.3, 0, { col: UBLK, s: 0.4 }); }
  return s + tag("surge", UX, UY - 230, (u - 0.2) / 0.3, RED, 32);
});
// ── السطر 14: أوبر بتاخد ربع الأجرة ──
shot(14, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.4) / 0.8), cx = 300, cy = 500, r = 170;
  s += circle(cx, cy, r, MONEY, true, 2.6) + T("الأجرة", cx - 50, cy + 70, 38, INK, 900);
  var dx = 120 * k, dy = -120 * k, wedge = "M" + f(cx + dx) + " " + f(cy + dy) + " L" + f(cx + dx) + " " + f(cy - r + dy) + " A" + r + " " + r + " 0 0 1 " + f(cx + r + dx) + " " + f(cy + dy) + " Z";
  s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + ' Z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6" opacity="' + f(k) + '"/>';
  s += shape(wedge, "#e9b53a", true, 2.6) + uberLogo(500, 170, 0.8, "Uber", (u - 1.8) / 0.3);
  return s + numBox("حوالي ٢٥٪", 470, 330, (u - 2.4) / 0.3, 18) + label(200, 600, 120, 820, "للكابتن", OLIVE, ease((u - 3.0) / 0.6), 24);
});
// ── السطر 15: تقييم من الناحيتين ──
shot(15, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper();
  var a = Math.min(5, Math.floor((u - 0.4) / 0.2) + 1), b = Math.min(5, Math.floor((u - 2.2) / 0.2) + 1);
  s += phone(170, 540, 1.3, '<rect x="-90" y="-170" width="180" height="340" fill="#fbf7ec"/>' + T("قيّم الكابتن", 0, -60, 24, INK, 800) + (u > 0.4 ? G(0, 0, 0.55, stars(0, 0, a, 22, 50)) : G(0, 0, 0.55, stars(0, 0, 0, 22, 50))));
  s += phone(470, 540, 1.3, '<rect x="-90" y="-170" width="180" height="340" fill="#fbf7ec"/>' + T("قيّم الراكب", 0, -60, 24, INK, 800) + G(0, 0, 0.55, stars(0, 0, u > 2.2 ? b : 0, 22, 50)));
  s += T("إنت", 170, 260, 36, BLUE, 800) + T("الكابتن", 470, 260, 36, OLIVE, 800);
  return s + arrow(250, 830, 390, 830, OLIVE, 7, ease((u - 0.3) / 0.4)) + arrow(390, 900, 250, 900, ORANGE, 7, ease((u - 2.0) / 0.4));
});
// ── السطر 16: تقييمه يقل، والحساب يتقفل ──
shot(16, camMove([320, 520, 1.05], [320, 520, 1.15]), function (u, d, t) {
  var n = Math.max(1, 5 - Math.floor(u / 0.4)), rate = Math.max(3.1, 4.9 - u * 0.9);
  var s = paper() + card(110, 260, 420, 460) + circle(320, 360, 56, PUTTY, true, 2.4) + circle(320, 345, 22, SKIN, false, 2) + T("الكابتن", 320, 460, 30, INK, 800);
  s += G(320, 530, 0.7, stars(0, 0, n, 24, 54)) + T(ar(rate.toFixed(1)), 320, 620, 44, n < 3 ? RED : INK, 900);
  s += arrow(560, 380, 560, 560, RED, 7, ease(u / 0.6));
  return s + op(ease((u - 2.0) / 0.3), '<rect x="110" y="260" width="420" height="460" rx="14" fill="' + INK + '" opacity=".35"/>' + lockIcon(320, 470, (u - 2.2) / 0.5, 2.2)) + tag("الحساب اتقفل", 320, 820, (u - 2.8) / 0.3, RED, 28);
});
// ── السطر 17: ٣٠ مليون مرة في اليوم ──
shot(17, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = paper() + globe(320, 480, 220, t);
  for (var i = 0; i < 26; i++) { var a = hash(i) * 6.283, rr = Math.sqrt(hash(i + 50)) * 190, ph = (t * 1.2 + hash(i + 9)) % 1; s += '<circle cx="' + f(320 + Math.cos(a) * rr) + '" cy="' + f(480 + Math.sin(a) * rr) + '" r="' + f(4 + ph * 18) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - ph) + '"/>' + circle(320 + Math.cos(a) * rr, 480 + Math.sin(a) * rr, 4.5, ORANGE, false, 1.2); }
  var n = Math.floor(30 * ease(clamp((u - 0.6) / 2.4)));
  return s + numBox("+" + ar(n) + " مليون", 320, 840, (u - 0.5) / 0.3, 26) + T("في اليوم", 320, 930, 30, BLUE, 800);
});
// ── السطر 18: باريس، ليلة تلج، ٢٠٠٨ ──
shot(18, camMove([300, 540, 1.1], [320, 560, 1.0]), function (u, d, t) {
  var s = dark("#1f2a3a") + '<circle cx="520" cy="160" r="46" fill="#f4efe0" opacity=".9"/>' + eiffel(400, 820, 1.1) + R(-600, 820, 1840, 600, "#e9edf0", 2.4) + '<rect x="-600" y="820" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>';
  s += streetLamp(120, 830, t) + snow(t, 70);
  return s + calPage(170, 220, "٢٠٠٨", (u - 1.6) / 0.4) + tag("باريس", 400, 960, (u - 0.6) / 0.3, OLIVE, 30);
});
// ── السطر 19: مالقوش تاكسي، والفكرة: عربية بزرار ──
shot(19, camMove([320, 560, 1.0], [330, 520, 1.08]), function (u, d, t) {
  var s = dark("#1f2a3a") + R(-600, 760, 1840, 160, "#5a5f66", 2.4) + R(-600, 920, 1840, 600, "#e9edf0", 2.4);
  var tx = lerp(-260, 1000, clamp((u - 0.2) / 2.4));
  s += taxiSide(tx, 880, 0.8, u * 700) + streetLamp(560, 760, t);
  s += personCoat(130, 1000, 1.25, t, "#6b5a7a", u < 2.6) + personCoat(260, 1000, 1.25, t + 1, "#7a4a3a", u < 2.6);
  s += snow(t, 60) + op(u > 1.6 && u < 2.8 ? 1 : 0, crossMark(400, 700, 0.8, 1));
  s += lamp(200, 470, t, u > 3.0, pop((u - 3.0) / 0.3) * 1.3);
  var k = pop((u - 4.0) / 0.4); s += k > 0 ? phone(470, 420, 0.8 * k, '<rect x="-90" y="-170" width="180" height="340" fill="#fbf7ec"/>' + circle(0, 10, 54, UBLK, false, 2.4) + '<circle cx="0" cy="10" r="' + f(54 + ((t * 1.5) % 1) * 30) + '" fill="none" stroke="' + UBLK + '" stroke-width="3" opacity="' + f(1 - (t * 1.5) % 1) + '"/>' + carTop(0, 10, 0, 0, { col: "#fff", s: 0.28 })) : "";
  return s;
});
// ── السطر 20: UberCab، وCab اتشالت بعد اعتراض التاكسي ──
shot(20, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), fall = ease(clamp((u - 3.6) / 1.2));
  s += G(320, 360, 1.2, R(-200, -54, 400, 108, UBLK, 2.4, 16) + '<text x="-24" y="18" text-anchor="end" font-family="Noto Sans Arabic, sans-serif" font-weight="800" font-size="56" fill="#fff" direction="ltr">Uber</text>' +
    '<g transform="translate(' + f(fall * 40) + ' ' + f(fall * 520) + ') rotate(' + f(fall * 50) + ' 70 0)"><text x="-14" y="18" text-anchor="start" font-family="Noto Sans Arabic, sans-serif" font-weight="800" font-size="56" fill="' + (u > 3.0 ? "#ff9a7a" : "#fff") + '" direction="ltr">Cab</text>' + (u > 3.0 ? line(-14, 0, -14 + 120 * ease((u - 3.0) / 0.4), 0, RED, 7) : "") + '</g>');
  s += calPage(130, 610, "٢٠١٠", (u - 1.0) / 0.4);
  var k = ease((u - 1.8) / 0.4); s += op(k, G(450, 640, 1, R(-110, -80, 220, 170, BONE, 2.4, 6) + T("اعتراض", 0, -30, 26, INK, 800) + line(-80, 0, 80, 0, PUTTY, 3) + line(-80, 24, 60, 24, PUTTY, 3) + G(30, 50, pop((u - 2.4) / 0.25), circle(0, 0, 36, "none", false, 3) + T("TAXI", 0, 6, 18, RED, 900), -14)));
  return s + tag("سان فرانسيسكو", 320, 860, (u - 2.0) / 0.3, OLIVE, 26) + check(520, 360, (u - 5.0) / 0.3, 0.8);
});
