// سماعات الحرم من غير صدى: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 0–1 على صحن الحرم (haram). السطور 5–19 على رسمة واحدة: قطاع جانبي في رواق الحرم من الإمام لآخر الصفوف (hall). السطور 20–22: المُبلّغين زمان (old).
var STILL = {};
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6",
    SKY = "#cfe0ea", NIGHT = "#1d2a3e", MARBLE = "#f8f6ef", MARBLED = "#e6e1d4", KAABA = "#1f1e22", GOLD = "#d4a640",
    ASPH = "#3b3b3f", WATER = "#6fa6d6", WATERD = "#3f78ad", FIRE = "#ff8a3a", FIREY = "#ffd23a", COOL = "#8fc3e8",
    IHR = "#fbfaf5", STONE = "#e8dcc4", STONED = "#cdbd9c", SEA = "#a9c9df", LAND = "#e2d3ad", HELMET = "#f0c230", FSHIRT = "#7fa7c9";
var SY = 520, SH_ = 230;   // وش البلاطة في القطاع وسُمكها

function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function E(cx, cy, rx, ry, fill, sw) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function check(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')); }
function qMark(x, y, k, t, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function heatWaves(x, y, w, t, k, n, col) { var s = ""; if (k <= 0) return s; n = n || 3; for (var i = 0; i < n; i++) { var xx = x - w / 2 + w * (i + 0.5) / n, p = (t * 0.6 + i * 0.33) % 1, d = ""; for (var j = 0; j <= 10; j++) d += (j ? " L" : "M") + f(xx + Math.sin(j * 0.9 - t * 6 + i) * 7) + " " + f(y - p * 40 - j * 7); s += '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="' + f((1 - p * 0.6) * k) + '"/>'; } return s; }
function drop(x, y, s, col) { return G(x, y, s || 1, '<path d="M0 -24 C10 -10 16 0 16 8 A16 16 0 0 1 -16 8 C-16 0 -10 -10 0 -24 Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-7 4 q0 8 6 10" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>'); }
function therm(x, yb, s, v, col) {   // ترمومتر: v من 0 لـ1
  col = col || ORANGE; var h = 280, g = R(-22, -h, 44, h + 6, BONE, 2.6, 22) + circle(0, 26, 40, col, false, 2.6) + '<rect x="-10" y="' + f(6 - (h - 24) * clamp(v)) + '" width="20" height="' + f((h - 24) * clamp(v) + 20) + '" rx="9" fill="' + col + '"/>';
  for (var i = 0; i <= 7; i++) g += line(22, -h + 30 + i * 32, 34, -h + 30 + i * 32, INK, 2);
  return G(x, yb, s, g);
}
function clockF(x, y, s, a, k) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 70, BONE, false, 3) + (function () { var g = ""; for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * 56, Math.sin(q) * 56, Math.cos(q) * 64, Math.sin(q) * 64, INK, 3); } return g; })() +
  '<path d="M0 0 L' + f(Math.sin(a) * 52) + ' ' + f(-Math.cos(a) * 52) + ' A52 52 0 0 0 0 -52 Z" fill="' + BLUE + '" opacity=".35"/>' + line(0, 0, Math.sin(a) * 52, -Math.cos(a) * 52, ORANGE, 5) + line(0, 0, 0, -34, INK, 6) + circle(0, 0, 6, INK, false, 0))); }
function moon(x, y, r) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 2) + '" fill="url(#glowW)" opacity=".5"/>' + '<path d="M' + f(x + r * 0.3) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(x + r * 0.3) + ' ' + f(y + r) + ' A' + f(r * 0.75) + ' ' + f(r * 0.75) + ' 0 1 1 ' + f(x + r * 0.3) + ' ' + f(y - r) + ' Z" fill="#f4ecd0" stroke="' + INK + '" stroke-width="2"/>'; }
function stars(t, k) { var s = ""; for (var i = 0; i < 26; i++) s += '<circle cx="' + f(-200 + hash(i) * 1040) + '" cy="' + f(-200 + hash(i + 9) * 560) + '" r="' + f(1.6 + hash(i + 3) * 1.8) + '" fill="#fff" opacity="' + f(k * (0.5 + 0.5 * Math.sin(t * 3 + i))) + '"/>'; return s; }
function sky(t, night, sun) {   // سما بالنهار/الليل وشمس أو قمر
  var s = '<rect x="-700" y="-600" width="2000" height="2000" fill="' + SKY + '"/>';
  if (night > 0) s += '<rect x="-700" y="-600" width="2000" height="2000" fill="' + NIGHT + '" opacity="' + f(night) + '"/>' + stars(t, night);
  if (sun) s += night > 0.5 ? moon(sun[0], sun[1], 46) : sunS(sun[0], sun[1], 52, t);
  return s;
}

// ══ زيزو من الجنب (وشه لليمين): رجله عند (x,y). o: {hand, hold, lean, flip, walk, run, scared, bare, helmet, glasses, shirt, hop} ══
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, w = o.walk ? Math.sin(t * (o.run ? 11 : 7)) * (o.run ? 1.9 : 1) : 0, g = "", sh = o.shirt || SHIRT;
  var foot = function (xx) { return o.bare ? '<path d="M' + f(xx - 14) + ' -2 C' + f(xx - 16) + ' -16 ' + f(xx + 22) + ' -18 ' + f(xx + 36) + ' -6 C' + f(xx + 40) + ' 0 ' + f(xx + 30) + ' 4 ' + f(xx + 18) + ' 4 L' + f(xx - 12) + ' 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' : E(xx + 10, -6, 28, 11, "#1e1e22", 2); };
  var legs = function (a, col) { var lx = -8 + a * 30; return '<path d="M-6 -250 L' + f(lx) + ' -22" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(lx) + ' -22" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + (o.bare ? R(lx - 9, -34, 18, 28, SKINB, 1.8, 6) : "") + foot(lx); };
  if (o.ihram) {   // إحرام: رجلين عريانة من تحت الإزار
    var legI = function (a, col) { var lx = -8 + a * 30; return '<path d="M-6 -250 L' + f(lx) + ' -22" stroke="' + INK + '" stroke-width="27" stroke-linecap="round"/><path d="M-6 -250 L' + f(lx) + ' -22" stroke="' + col + '" stroke-width="21" stroke-linecap="round"/>' + foot(lx); };
    g += legI(-w, "#e3b594") + legI(w, SKINB);
  } else g += legs(-w, "#33404f") + legs(w, PANTS);
  var hx = (o.hand || [70, -300])[0], hy = (o.hand || [70, -300])[1] + b, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="' + (o.ihram ? "#e3b594" : "#41678a") + '" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  if (o.ihram) {   // الإزار من الوسط للركبة، والرداء على الكتف الشمال والكتف اليمين مكشوف
    body += shape("M-44 -282 L40 -282 L48 -118 Q0 -108 -52 -118 Z", IHR, true, 2.4) + line(-20, -276, -26, -124, "#d8d2c2", 2.4) + line(14, -276, 18, -122, "#d8d2c2", 2.4) + line(-44, -272, 40, -268, "#d8d2c2", 3);
    body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SKINB, false, 2.4);
    body += shape("M-36 -262 L-36 -378 L6 -458 Q24 -452 36 -432 L34 -262 Z", IHR, true, 2.4) + line(-30, -372, 30, -300, "#d8d2c2", 2.6) + line(0, -440, 28, -380, "#d8d2c2", 2.4);
  } else body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", sh, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.helmet) body += '<path d="M-40 -522 C-40 -580 48 -580 48 -522 Z" fill="' + HELMET + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(-46, -526, 104, 10, HELMET, 2.2, 4) + R(0, -572, 10, 46, "#e0ae1c", 1.4, 3);
  else if (o.messy) body += '<path d="M-38 -500 C-50 -540 -30 -560 -14 -552 C-10 -572 14 -570 18 -556 C30 -566 50 -552 42 -532 C48 -526 44 -520 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -38 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  else body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  if (o.helmet) body += '<path d="M-36 -520 C-40 -506 -30 -496 -36 -500" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6);
  var big = o.scared;
  body += (big ? circle(24, -512, 6, "#fff", false, 1.6) + circle(25, -512, 3, INK, false, 0) : circle(24, -514, 4, INK, false, 0)) + line(16, -526, 30, (big ? -532 : -524), INK, 3) + (big ? E(30, -486, 6, 7, "#5a2a22", 1.6) : line(24, -486, 34, -487, INK, 2.4));
  if (o.glasses) body += '<circle cx="24" cy="-513" r="11" fill="#e8f0f4" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.4"/>' + line(13, -514, -6, -518, INK, 2.2);
  if (o.pencil) body += '<g transform="rotate(-30 -14 -520)">' + R(-36, -524, 44, 8, HELMET, 1.4, 2) + '<path d="M8 -524 L18 -520 L8 -516 Z" fill="' + INK + '"/></g>';
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + sh + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  if (o.ihram) body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SKINB + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(lerp(sx, ex, 0.75)) + ' ' + f(lerp(sy, ey, 0.75)) + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(lerp(sx, ex, 0.75)) + ' ' + f(lerp(sy, ey, 0.75)) + '" stroke="' + IHR + '" stroke-width="24" stroke-linecap="round"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  if (o.hold) body += o.hold(hx, hy);
  g += '<g transform="rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y - (o.hop || 0)) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// فكري المهندس: خوذة صفرا ونضارة مدورة وقلم ورا ودنه
function fikri(x, y, s, t, o) { o = o || {}; o.helmet = true; o.glasses = true; o.pencil = false; o.shirt = FSHIRT; return zizo(x, y, s, t, o); }

// ══ صحن الحرم: الأرض بتبدأ من y = 640، والكعبة في النص ══════════════════
var HF = 640;
function pilgrim(x, y, s, t, i) { var b = Math.sin(t * 5 + i) * 2; return G(x, y + b, s, circle(0, -150, 22, "#c99a78", false, 2) + shape("M-30 -122 C-36 -60 -34 -20 -28 0 H28 C34 -20 36 -60 30 -122 C18 -130 -18 -130 -30 -122 Z", BONE, true, 2) + line(-26, -110, 26, -60, "#d8d2c2", 3)); }
function kaaba() {
  var s = shape("M220 410 L420 410 L470 380 L470 610 L420 650 L220 650 Z", KAABA, false, 2.6);
  s += shape("M420 410 L470 380 L470 610 L420 650 Z", "#2e2c31", true, 2.2);
  s += R(220, 452, 200, 22, GOLD, 2, 0) + '<rect x="220" y="452" width="200" height="22" fill="url(#hatch)"/>' + shape("M420 452 L470 424 L470 446 L420 474 Z", "#b88c30", false, 1.8);
  for (var i = 0; i < 9; i++) s += circle(232 + i * 22, 463, 3, "#8a6420", false, 0);
  s += R(372, 520, 34, 80, GOLD, 2, 2) + line(389, 524, 389, 596, "#8a6420", 1.6);
  return s;
}
function colonnade(t) {
  var s = '<rect x="-700" y="400" width="2000" height="' + (HF - 400) + '" fill="' + STONE + '"/>' + line(-700, 400, 1300, 400, INK, 2.4) + '<rect x="-700" y="400" width="2000" height="30" fill="' + STONED + '"/>' + line(-700, 430, 1300, 430, INK, 1.6);
  for (var i = -10; i < 22; i++) { var x = i * 52; s += '<path d="M' + f(x + 6) + ' ' + HF + ' V480 Q' + f(x + 26) + ' 446 ' + f(x + 46) + ' 480 V' + HF + ' Z" fill="#d9c9a8" stroke="' + INK + '" stroke-width="1.6"/>'; }
  [[-40, 120], [700, 120], [40, 200], [600, 200]].forEach(function (m) { var x = m[0], top = m[1]; s += R(x - 16, top, 32, 400 - top, STONE, 2.2, 0) + '<rect x="' + (x - 16) + '" y="' + top + '" width="32" height="' + (400 - top) + '" fill="url(#hatch)"/>' + R(x - 24, top + 60, 48, 14, STONED, 1.8, 2) + R(x - 24, top + 180, 48, 14, STONED, 1.8, 2) + '<path d="M' + (x - 16) + ' ' + top + ' L' + x + ' ' + (top - 50) + ' L' + (x + 16) + ' ' + top + ' Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2"/>'; });
  return s;
}
function marbleFloor(t, cool) {
  var s = '<rect x="-700" y="' + HF + '" width="2000" height="900" fill="' + MARBLE + '"/>';
  for (var j = 1; j < 12; j++) { var y = HF + Math.pow(j / 11, 1.8) * 420; s += line(-700, y, 1300, y, MARBLED, 2); }
  for (var i = -16; i <= 16; i++) s += line(320 + i * 30, HF, 320 + i * 140, HF + 420, MARBLED, 2);
  s += line(-700, HF, 1300, HF, INK, 2.4);
  if (cool > 0) for (var k = 0; k < 6; k++) { var yy = HF + 60 + k * 60, d = ""; for (var x = -200; x <= 840; x += 16) d += (x === -200 ? "M" : " L") + x + " " + f(yy + Math.sin(x / 40 + t * 2 + k) * 5); s += '<path d="' + d + '" stroke="' + COOL + '" stroke-width="3" fill="none" opacity="' + f(cool * 0.55) + '"/>'; }
  return s;
}
// o: {night, sun, cool, zizo, zx, z, heat, pipes, pipesX, wash, therm}
function haram(t, o) {
  o = o || {}; var s = sky(t, o.night || 0, o.sun || [540, 150]) + colonnade(t) + marbleFloor(t, o.cool || 0);
  var back = "", front = "";
  for (var i = 0; i < 14; i++) { var a = t * 0.22 + i / 14 * 6.283, x = 345 + Math.cos(a) * 250, y = 690 + Math.sin(a) * 48, sc = 0.48 + 0.08 * Math.sin(a), p = pilgrim(x, y, sc, t, i); if (Math.sin(a) < 0) back += p; else front += p; }
  s += back + kaaba() + front;
  if (o.heat) s += heatWaves(60, 360, 100, t, o.heat, 3) + heatWaves(560, 360, 100, t + 0.5, o.heat, 3);
  if (o.wash) {   // عربية غسيل ماشية وسايبة وراها مية بتلمع
    var wx = lerp(-160, 820, (t * 0.09) % 1), wy = 900;
    s += op(o.wash, '<rect x="' + f(wx - 600) + '" y="' + (wy - 6) + '" width="600" height="26" fill="' + WATER + '" opacity=".35"/>' + (function () { var g = ""; for (var q = 0; q < 8; q++) g += line(wx - 40 - q * 70, wy + 6, wx - 10 - q * 70, wy + 6, "#fff", 3, ' opacity=".8"'); return g; })() +
      R(wx - 20, wy - 70, 110, 66, "#4e8f6a", 2.4, 8) + '<rect x="' + f(wx - 20) + '" y="' + (wy - 70) + '" width="110" height="66" fill="url(#hatch)"/>' + R(wx + 30, wy - 110, 40, 44, "#cfe2f3", 2, 4) + circle(wx, wy + 4, 14, "#2c2c30", false, 2) + circle(wx + 70, wy + 4, 14, "#2c2c30", false, 2) +
      G(wx + 104, wy + 4, 1, circle(0, 0, 16, "#7aa6c8", false, 2) + line(-14, 0, 14, 0, INK, 2, ' transform="rotate(' + f(t * 400 % 360) + ')"') + line(0, -14, 0, 14, INK, 2, ' transform="rotate(' + f(t * 400 % 360) + ')"')) +
      (function () { var g = ""; for (var q = 0; q < 6; q++) { var p = (t * 1.5 + q / 6) % 1; g += circle(wx + 110 + p * 30, wy - 4 - Math.sin(p * 3.1) * 20, 4, WATER, false, 1); } return g; })());
  }
  if (o.pipes) {   // قطع في الأرض: مواسير ساقعة تحت الرخام (فكرة غلط)
    var pk = o.pipes, px = o.pipesX == null ? 320 : o.pipesX, cut = '<rect x="' + (px - 260) + '" y="760" width="520" height="200" fill="#a89878"/><rect x="' + (px - 260) + '" y="760" width="520" height="200" fill="url(#hatch)"/>' + R(px - 260, 740, 520, 30, MARBLE, 2.2, 0);
    for (var pi = 0; pi < 3; pi++) { var yy = 820 + pi * 48; cut += R(px - 250, yy - 12, 500, 24, "#7aa6c8", 2.2, 12) + line(px - 240, yy - 4, px + 240, yy - 4, "#fff", 2.4, ' opacity=".6"'); for (var q2 = 0; q2 < 5; q2++) { var pp = (t * 0.4 + q2 / 5 + pi * 0.3) % 1; cut += circle(px - 240 + pp * 480, yy, 4, "#e6f3ff", false, 0); } }
    s += op(pk, R(px - 264, 736, 528, 228, "none", 3, 0) + cut);
  }
  if (o.zizo !== false) s += zizo(o.zx == null ? 120 : o.zx, 1000, 0.72, t, o.z || { bare: true, walk: true });
  if (o.therm) s += o.therm;
  return s;
}

// ══ شارع أسفلت تحت الشمس: الرصيف y = 640–700، والأسفلت من 700 ══════════════
function nbox(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(text, 0, sz * 0.32, sz, "#fff", 800)); }
function dome(x, y, s) { return G(x, y, s || 1, R(-60, -10, 120, 70, STONE, 2.4, 2) + '<path d="M-48 -10 C-48 -80 48 -80 48 -10 Z" fill="#3f8f5a" stroke="' + INK + '" stroke-width="2.4"/><rect x="-48" y="-80" width="96" height="70" fill="url(#hatch)" clip-path="none" opacity="0"/>' + line(0, -66, 0, -96, INK, 3) + circle(0, -100, 6, GOLD, false, 1.6)); }

// ══════════════════ سماعات وموجات صوت ══════════════════
var SPKC = "#e9e5dc", GRILL = "#3a3a40", CARPET = "#8c2f2f", HALLW = "#f1e8d4", COLC = "#f4efe3", SEPIA = "#e6d3a8";
function ad(v, n) { return ar(v.toFixed(n == null ? 2 : n)).replace(".", "٫"); }
function arcP(x, y, r, a0, a1) { var A = a0 * Math.PI / 180, B = a1 * Math.PI / 180; return "M" + f(x + Math.cos(A) * r) + " " + f(y + Math.sin(A) * r) + " A" + f(r) + " " + f(r) + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + f(x + Math.cos(B) * r) + " " + f(y + Math.sin(B) * r); }
// أقواس صوت طالعة من نقطة في اتجاه dir (بالدرجات، 0 = يمين، 90 = تحت)
function arcs(x, y, dir, spread, t, n, col, maxR, k, sp, w) {
  if (k <= 0) return ""; var s = ""; n = n || 3; sp = sp || 0.9;
  for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1, r = 12 + p * (maxR || 110); s += '<path d="' + arcP(x, y, r, dir - spread, dir + spread) + '" stroke="' + (col || BLUE) + '" stroke-width="' + f((w || 4) * (1 - p * 0.5)) + '" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - p)) + '"/>'; }
  return s;
}
// سماعة صغيرة (بوكس) وشها في اتجاه dir
function spk(x, y, s, dir, glow, t) {
  var g = (glow > 0 ? '<circle r="46" fill="url(#glowO)" opacity="' + f(glow * 0.9) + '"/>' : "") + R(-20, -16, 30, 32, SPKC, 2, 4) + '<rect x="-20" y="-16" width="30" height="32" fill="url(#hatch)"/>' + shape("M10 -16 L22 -24 L22 24 L10 16 Z", SPKC, false, 2) + E(17, 0, 4, 15, GRILL, 1.4);
  return G(x, y, s || 1, g, dir || 0);
}
// سماعة عمودية طويلة ورفيعة
function colSpk(x, y, s, glow) {
  var g = (glow > 0 ? '<ellipse rx="40" ry="90" fill="url(#glowO)" opacity="' + f(glow * 0.9) + '"/>' : "") + R(-11, -70, 22, 140, SPKC, 2, 6) + '<rect x="-11" y="-70" width="22" height="140" fill="url(#hatch)"/>';
  for (var i = 0; i < 7; i++) g += circle(0, -54 + i * 18, 6, GRILL, false, 1.2);
  return G(x, y, s || 1, g);
}
// سماعة أرضية جبارة
function bigSpk(x, y, s, t, on) {
  var pu = on ? 1 + Math.abs(Math.sin(t * 14)) * 0.08 : 1;
  var g = R(-60, -230, 120, 230, "#4a4650", 2.6, 8) + '<rect x="-60" y="-230" width="120" height="230" fill="url(#hatchW)"/>' + circle(0, -165, 34, "#2c2a30", false, 2.4) + G(0, -165, pu, circle(0, 0, 22, "#6a6670", false, 2) + circle(0, 0, 8, "#2c2a30", false, 1.4)) + circle(0, -70, 46, "#2c2a30", false, 2.4) + G(0, -70, pu, circle(0, 0, 32, "#6a6670", false, 2) + circle(0, 0, 11, "#2c2a30", false, 1.4));
  return G(x, y, s || 1, g);
}
function mic(x, y, s) { return G(x, y, s || 1, line(0, 0, 0, -70, INK, 3) + line(-16, 0, 16, 0, INK, 3) + R(-6, -92, 12, 24, "#55525a", 1.8, 6)); }
// الإمام: جلابية بيج وبشت بني وشماغ أبيض
function imam(x, y, s, t) {
  var b = Math.sin(t * 2) * 1.5;
  return G(x, y + b, s, shape("M-30 -122 C-36 -60 -34 -20 -28 0 H28 C34 -20 36 -60 30 -122 C18 -130 -18 -130 -30 -122 Z", "#f6f1e4", true, 2) + shape("M-34 -124 C-40 -60 -40 -20 -34 0 H-14 L-8 -120 Z", "#7a5534", false, 2) + shape("M34 -124 C40 -60 40 -20 34 0 H14 L8 -120 Z", "#7a5534", false, 2) + line(-9, -120, -14, 0, GOLD, 2.4) + line(9, -120, 14, 0, GOLD, 2.4) +
    circle(0, -150, 22, "#c99a78", false, 2) + shape("M-26 -150 C-28 -182 28 -182 26 -150 L30 -118 L-30 -118 Z", "#fff", false, 2) + R(-24, -172, 48, 6, INK, 0, 3));
}
// كلمة في فقاعة كلام
function bubble(text, x, y, k, col, sz, tail) {
  k = pop(k); if (k <= 0) return ""; sz = sz || 26; var w = text.length * sz * 0.58 + 34, h = sz * 1.8;
  var tl = tail == null ? 0 : tail;
  return G(x, y, k, R(-w / 2 + 4, -h / 2 + 5, w, h, INK, 0, 16) + '<path d="M' + f(tl - 10) + ' ' + f(h / 2 - 2) + ' L' + f(tl) + ' ' + f(h / 2 + 18) + ' L' + f(tl + 12) + ' ' + f(h / 2 - 2) + ' Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/>' + R(-w / 2, -h / 2, w, h, "#fffaf0", 2.4, 16) + R(tl - 8, h / 2 - 5, 18, 6, "#fffaf0", 0, 0) + T(text, 0, sz * 0.36, sz, col || INK, 800));
}

// ══════════════════ القطاع: رواق الحرم من الإمام (شمال) لآخر الصفوف (يمين) ══════════════════
// الأرض y = 860 والسقف y = 360، والأعمدة عند XS، والسماعات SP
var FL = 860, CE = 360, XS = [260, 520, 780, 1040, 1300], WR = 1560;
var SP = XS.map(function (x) { return { x: x + 30, y: 520, dir: 50 }; }).concat([{ x: WR - 22, y: 520, dir: 130 }]);
var BIGX = 175;
function delayOf(i) { return (SP[i].x - BIGX) / (SP[SP.length - 1].x - BIGX); }   // بالثواني (آخر سماعة = ثانية)
function dikka(x, s) { return G(x, FL, s || 1, R(-70, -190, 140, 16, "#a8743e", 2.4, 2) + '<rect x="-70" y="-190" width="140" height="16" fill="url(#hatch)"/>' + R(-62, -174, 12, 174, "#8b5e30", 2, 0) + R(50, -174, 12, 174, "#8b5e30", 2, 0) + R(-6, -174, 12, 174, "#8b5e30", 2, 0) + line(-62, -120, 62, -120, "#8b5e30", 5) + line(-70, -250, -70, -190, "#8b5e30", 4) + line(70, -250, 70, -190, "#8b5e30", 4) + line(-70, -246, 70, -246, "#8b5e30", 4)); }
function lampH(x, t) { var sw = Math.sin(t * 1.5 + x) * 4; return line(x, CE, x + sw, CE + 70, INK, 1.6) + G(x + sw, CE + 86, 1, '<circle r="30" fill="url(#glowO)" opacity=".7"/>' + shape("M-10 -16 L10 -16 L14 10 L-14 10 Z", GOLD, true, 1.8) + circle(0, -2, 4, "#fff3c8", false, 0)); }
// o: {old, big, bigOn, front, echo, small, emit, cols, lit(i), delays, wires, ruler, zizo, zx, z, absorb, sensor, noise, mubs}
function hall(t, o) {
  o = o || {}; var s = '<rect x="-1200" y="-1600" width="4000" height="' + (1600 + CE) + '" fill="' + (o.old ? "#e9d9b4" : SKY) + '"/><rect x="-1200" y="' + (FL + 190) + '" width="4000" height="1600" fill="' + (o.old ? "#d6c294" : "#e3d6bb") + '"/><rect x="-1200" y="' + (FL + 190) + '" width="4000" height="1600" fill="url(#soilDots)"/>';
  if (!o.old) for (var cl = 0; cl < 5; cl++) { var cxx = ((t * 12 + cl * 380) % 2000) - 300, cyy = 120 + hash(cl) * 120; s += E(cxx, cyy, 70, 22, "#f7f4ec", 1.6) + E(cxx + 40, cyy - 14, 44, 22, "#f7f4ec", 1.6); }
  // الحيطة اللي ورا والأقواس
  s += R(-20, CE, WR + 60, FL - CE, HALLW, 2.4, 0);
  var bays = [-20].concat(XS).concat([WR]);
  for (var b = 0; b < bays.length - 1; b++) {
    var a = bays[b] + (b ? 18 : 20), c = bays[b + 1] - 18, m = (a + c) / 2;
    s += '<path d="M' + f(a) + ' ' + FL + ' V470 Q' + f(m) + ' 370 ' + f(c) + ' 470 V' + FL + '" fill="#e9dcc0" stroke="' + INK + '" stroke-width="1.6"/>';
    s += '<path d="M' + f(a + 14) + ' 470 Q' + f(m) + ' 390 ' + f(c - 14) + ' 470" stroke="' + STONED + '" stroke-width="5" fill="none"/>';
    // القبة فوق السقف
    var rw = (c - a) * 0.36;
    s += '<path d="M' + f(m - rw) + ' ' + (CE - 30) + ' C' + f(m - rw) + ' ' + f(CE - 30 - rw * 1.15) + ' ' + f(m + rw) + ' ' + f(CE - 30 - rw * 1.15) + ' ' + f(m + rw) + ' ' + (CE - 30) + ' Z" fill="#e6dcc6" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + f(m - rw) + ' ' + (CE - 30) + ' C' + f(m - rw) + ' ' + f(CE - 30 - rw * 1.15) + ' ' + f(m + rw) + ' ' + f(CE - 30 - rw * 1.15) + ' ' + f(m + rw) + ' ' + (CE - 30) + ' Z" fill="url(#hatch)"/>' + line(m, CE - 30 - rw * 0.86, m, CE - 58 - rw * 0.86, INK, 2.4) + circle(m, CE - 62 - rw * 0.86, 5, GOLD, false, 1.4);
  }
  s += R(-30, CE - 30, WR + 80, 30, STONE, 2.4, 0) + '<rect x="-30" y="' + (CE - 30) + '" width="' + (WR + 80) + '" height="30" fill="url(#hatch)"/>';
  // المحراب
  s += '<path d="M-20 ' + FL + ' V640 Q30 570 80 640 V' + FL + ' Z" fill="#d8c39a" stroke="' + INK + '" stroke-width="2.2"/><path d="M-6 ' + FL + ' V650 Q30 596 66 650 V' + FL + '" fill="none" stroke="' + GOLD + '" stroke-width="3"/>';
  if (o.old) for (var lb = 0; lb < bays.length - 1; lb++) s += lampH((bays[lb] + bays[lb + 1]) / 2, t);
  // الأعمدة
  XS.forEach(function (x) { s += R(x - 18, CE, 36, FL - CE, COLC, 2.2, 0) + '<rect x="' + (x - 18) + '" y="' + CE + '" width="36" height="' + (FL - CE) + '" fill="url(#hatch)" opacity=".6"/>' + R(x - 26, CE, 52, 16, STONED, 1.8, 2) + R(x - 26, FL - 16, 52, 16, STONED, 1.8, 2); });
  s += R(WR, CE - 30, 60, FL - CE + 30, STONE, 2.4, 0) + '<rect x="' + WR + '" y="' + (CE - 30) + '" width="60" height="' + (FL - CE + 30) + '" fill="url(#hatch)"/>';
  // الأرض والسجاد
  s += R(-30, FL, WR + 90, 200, "#ddd3bd", 2.4, 0) + '<rect x="-30" y="' + FL + '" width="' + (WR + 90) + '" height="200" fill="url(#hatch)"/>' + R(-20, FL - 8, WR + 20, 16, CARPET, 1.8, 0);
  for (var cx = 0; cx < WR; cx += 46) s += line(cx, FL - 4, cx + 20, FL - 4, "#c96a5a", 2);
  // الإمام والمصلين
  s += imam(110, FL - 6, 0.6, t) + (o.old ? "" : mic(150, FL - 6, 0.6));
  var row = "", idx = 0;
  for (var px = 230; px < WR - 20; px += 46) { if (XS.some(function (x) { return Math.abs(x - px) < 30; })) continue; if (o.zizo && Math.abs(px - o.zx) < 30) continue; if (o.mubs && (Math.abs(px - 640) < 60 || Math.abs(px - 1170) < 60)) continue; row += pilgrim(px, FL - 6, 0.55, t, idx++); }
  s += row;
  if (o.zizo) s += zizo(o.zx, FL - 4, 0.22, t, o.z || { flip: true });
  // الحاجات الإضافية
  if (o.big) s += op(o.big, bigSpk(BIGX, FL - 6, 0.7, t, o.bigOn) + (o.bigOn ? arcs(BIGX + 30, FL - 120, 0, 40, t, 3, BLUE, 120, o.big, 1.6, 5) : ""));
  var clip = '<clipPath id="hallC"><rect x="-20" y="' + CE + '" width="' + (WR + 20) + '" height="' + (FL - CE) + '"/></clipPath>', inner = "";
  if (o.front != null && o.front > 0) { for (var q = 0; q < 3; q++) { var rr = o.front - q * 26; if (rr > 0) inner += '<circle cx="' + (BIGX + 30) + '" cy="' + (FL - 120) + '" r="' + f(rr) + '" fill="none" stroke="' + BLUE + '" stroke-width="' + (6 - q * 1.6) + '" opacity="' + f(1 - q * 0.3) + '"/>'; } }
  if (o.echo > 0) {   // ارتدادات متلخبطة من الأعمدة والقباب والأرض
    var pts = XS.map(function (x) { return [x, 560 + hash(x) * 200]; }).concat(XS.map(function (x) { return [x - 130, CE + 4]; })).concat([[WR, 620], [WR, 760], [400, FL], [900, FL], [1400, FL]]);
    pts.forEach(function (p, j) { inner += arcs(p[0], p[1], hash(j + 5) * 360, 70, t + hash(j) * 3, 2, ORANGE, 170, o.echo, 1.2 + hash(j + 2), 3.4); });
  }
  if (o.mubs) s += dikka(640, 1) + dikka(1170, 1) + pilgrim(640, FL - 190, 0.62, t, 3) + pilgrim(1170, FL - 190, 0.62, t, 7);
  // السماعات
  var spkS = "";
  if (o.small > 0 || o.cols > 0) SP.forEach(function (p, i) {
    var k = o.small ? clamp(o.small * SP.length - i) : 1, gl = o.lit ? o.lit(i) : 0;
    if (k <= 0) return;
    if (o.cols > 0 && i < XS.length) spkS += G(p.x - 10, p.y + 40, pop(k), colSpk(0, 0, 0.9, gl));
    else spkS += G(p.x, p.y, pop(k), spk(0, 0, 1, p.dir, gl, t));
    var em = o.emit == null ? 0 : (typeof o.emit === "function" ? o.emit(i) : o.emit);
    if (em > 0) inner += o.cols > 0 && i < XS.length ? arcs(p.x - 10, p.y + 110, 90, 38, t + i * 0.3, 3, BLUE, 220, em, 1.0, 4.4) : arcs(p.x, p.y, p.dir, 34, t + i * 0.3, 3, BLUE, 200, em, 1.0, 4);
  });
  s += clip + '<g clip-path="url(#hallC)">' + inner + '</g>' + spkS;
  if (o.wires > 0) {   // كابلات من الكمبيوتر للسماعات
    var wk = o.wires;
    SP.forEach(function (p, i) { var x = i < XS.length ? XS[i] + 12 : WR - 8, d = "M250 " + (FL + 120) + " H" + f(x) + " V" + f(p.y + 14) + (i < XS.length ? " H" + f(p.x - 12) : ""); s += '<path d="' + d + '" stroke="' + OLIVE + '" stroke-width="3.4" fill="none" stroke-dasharray="1600" stroke-dashoffset="' + f(1600 * (1 - clamp(wk * 1.4 - i * 0.08))) + '"/>'; });
    var pp = (t * 0.6) % 1; SP.forEach(function (p, i) { var x = i < XS.length ? XS[i] + 12 : WR - 8; if (wk > 0.8) s += circle(lerp(250, x, pp), FL + 120, 5, ORANGE, false, 1.2); });
  }
  if (o.comp > 0) s += pbub(170, FL + 110, o.comp, R(-80, -56, 160, 100, "#3d4048", 2.6, 8) + R(-66, -44, 132, 64, "#9fd0b0", 1.8, 4) + T("DELAY", 0, -6, 18, INK, 800) + T(ad(0, 2) + " → " + ad(1, 2), 0, 16, 15, INK, 700) + R(-30, 44, 60, 10, "#3d4048", 2, 2));
  if (o.delays > 0) SP.forEach(function (p, i) { s += nbox("+" + ad(delayOf(i)) + "ث", p.x, p.y - 64, clamp(o.delays * 2.2 - i * 0.25), 16); });
  if (o.ruler > 0) { var rk = ease(o.ruler), rx = lerp(BIGX, SP[SP.length - 1].x, rk); s += line(BIGX, FL + 60, rx, FL + 60, INK, 3) + line(BIGX, FL + 44, BIGX, FL + 76, INK, 3) + (rk > 0.98 ? line(rx, FL + 44, rx, FL + 76, INK, 3) : "") + nbox(ar(Math.round(340 * rk)) + " متر", (BIGX + rx) / 2, FL + 100, o.ruler * 3, 20); }
  return s;
}

// ══════════════════ مشهد الحيطة والصدى ══════════════════
function wallScene(t, u, o) {
  o = o || {}; var s = paper() + R(-600, 860, 1840, 300, "#e3d6bb", 0, 0) + line(-600, 860, 1240, 860, INK, 3);
  s += R(520, 240, 200, 620, STONE, 2.6, 0) + '<rect x="520" y="240" width="200" height="620" fill="url(#hatch)"/>';
  for (var r = 0; r < 12; r++) for (var c = 0; c < 3; c++) s += R(520 + c * 70 - (r % 2 ? 35 : 0), 240 + r * 52, 70, 52, "none", 1.4, 0);
  s += label(540, 300, 440, 200, "حيطة", OLIVE, ease((u - 0.4) / 0.6));
  s += zizo(150, 900, 0.62, t, { hand: [70, -490] });
  var go = (u * 0.7) % 1.6, outK = clamp(u / 0.3);
  // موجات رايحة (أزرق) وراجعة (برتقالي)
  if (o.go !== false) for (var i = 0; i < 3; i++) { var p = ((u * 0.55) + i / 3) % 1, x = lerp(200, 520, p); s += '<path d="' + arcP(x - 80, 590, 80, -40, 40) + '" stroke="' + BLUE + '" stroke-width="5" fill="none" opacity="' + f(outK * (1 - p * 0.3)) + '"/>'; }
  var bk = clamp((u - 0.9) / 0.4);
  if (bk > 0) for (var j = 0; j < 3; j++) { var p2 = ((u * 0.55) + j / 3 + 0.5) % 1, x2 = lerp(520, 220, p2); s += '<path d="' + arcP(x2 + 80, 610, 80, 140, 220) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" opacity="' + f(bk * (1 - p2 * 0.5)) + '"/>'; }
  s += bubble("الله أكبر", 250, 330, (u - 0.2) / 0.35, INK, 28, -60);
  s += op(clamp((u - 1.5) / 0.5), bubble("…أكبر", 380, 470, 1, ORANGE, 26, -40));
  if (o.late) s += clockF(400, 180, 0.7, u * 4, (u - 1.9) / 0.4) + tag("متأخر", 400, 290, (u - 2.1) / 0.4, ORANGE, 26);
  return s;
}

// ══════════════════ دماغ وودن (الصوتين) ══════════════════
function headSec(t, u, gap, k2) {
  var s = paper();
  s += G(260, 560, 1, shape("M-180 60 C-200 -120 -100 -230 30 -220 C150 -212 210 -130 200 -40 C226 -20 236 10 214 22 C222 50 210 74 196 84 C200 120 180 150 140 150 L120 260 L-120 260 L-110 170 C-160 140 -176 110 -180 60 Z", SKINB, false, 3) +
    '<path d="M-150 -40 C-160 -150 -60 -200 30 -190 C120 -184 170 -120 160 -50 C150 10 60 20 0 10 C-70 0 -140 20 -150 -40 Z" fill="#f2b8b0" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-120 -80 q20 -30 50 -10 q20 -40 60 -10 q30 -30 60 0 q30 -10 40 20 M-110 -30 q30 -20 60 0 q30 -20 60 0 q30 -10 60 10 M-60 -150 q20 20 0 40 M40 -160 q-10 30 20 50" stroke="#c9837a" stroke-width="3" fill="none"/>' +
    E(-40, 60, 26, 40, SKINB, 2.6) + '<path d="M-46 40 q-14 20 2 40" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  var g1 = Math.sin(t * 9) * 0.5 + 0.5;
  s += op(k2 > 0 ? 1 : 0, '<ellipse cx="200" cy="450" rx="' + f(60 + g1 * 10) + '" ry="40" fill="url(#glowO)"/>' + (k2 > 0.5 ? '<ellipse cx="320" cy="480" rx="' + f(60 + (1 - g1) * 10) + '" ry="40" fill="url(#glowO)"/>' : ""));
  // كلمتين جايين للودن
  var a = clamp(u / 1.0), b = clamp((u - gap) / 1.0);
  if (a < 1) s += bubble("أكبر", lerp(620, 260, a), 650, 1, BLUE, 26);
  if (u > gap && b < 1) s += bubble("أكبر", lerp(620, 260, b), 650, 1, ORANGE, 26);
  // خط زمن تحت
  var tl = clamp((u - 1.2) / 0.5);
  s += op(tl, line(100, 900, 560, 900, INK, 3) + circle(220, 900, 10, BLUE, false, 2) + circle(380, 900, 10, ORANGE, false, 2) + '<path d="M220 870 V860 H380 V870" stroke="' + INK + '" stroke-width="2.4" fill="none"/>') + nbox(">" + ad(0.05) + " ث", 300, 830, (u - 1.5) / 0.4, 20);
  return s;
}

// ══════════════════ السرعة: مسطرة ٣٤٠ متر ══════════════════
function speedScene(t, u) {
  var s = paper() + R(-600, 760, 1840, 300, "#e3d6bb", 0, 0) + line(-600, 760, 1240, 760, INK, 3), p = clamp((u - 0.4) / 2.4);
  s += R(60, 680, 520, 36, BONE, 2.4, 4); for (var i = 0; i <= 10; i++) s += line(60 + i * 52, 680, 60 + i * 52, i % 5 ? 696 : 706, INK, 2);
  s += T(ar(0), 60, 750, 24, INK, 800) + T(ar(340) + " م", 580, 750, 24, INK, 800);
  s += bigSpk(60, 760, 0.45, t, true);
  var x = lerp(100, 580, p); s += '<path d="' + arcP(x - 70, 560, 70, -40, 40) + '" stroke="' + BLUE + '" stroke-width="6" fill="none"/><path d="' + arcP(x - 96, 560, 70, -40, 40) + '" stroke="' + BLUE + '" stroke-width="4" fill="none" opacity=".5"/>';
  s += clockF(480, 330, 0.9, p * 6.283, (u - 0.2) / 0.4) + nbox(ad(p, 1) + " ث", 480, 460, (u - 0.3) / 0.4, 22);
  s += nbox(ar(340) + " م/ث", 200, 300, (u - 1.6) / 0.4, 26);
  return s;
}

// ══════════════════ المشاهد ══════════════════
function spkHaram(t, k) {   // سماعات على أعمدة الرواق حوالين الصحن
  var s = ""; [-60, 40, 140, 540, 640, 740].forEach(function (x, i) { var dir = x < 320 ? 60 : 120; s += spk(x, 500, 0.9, dir, 0, t) + arcs(x, 510, dir, 30, t + i * 0.4, 3, BLUE, 150, k, 0.8, 3.4); }); return s;
}
// ══ تصوير جوي للحرم من فوق: الكعبة في النص (AX, AY) والمصلين صفوف دواير حواليها ══
var AX = 320, AY = 620;
function aerial(t, o) {
  o = o || {}; var s = '<rect x="-800" y="-800" width="2400" height="2800" fill="#d9cdb4"/><rect x="-800" y="-800" width="2400" height="2800" fill="url(#hatch)"/>';
  // أسطح المباني اللي حوالين الحرم
  for (var bi = 0; bi < 46; bi++) { var ba = bi / 46 * 6.283, br = 640 + hash(bi) * 260, bx = AX + Math.cos(ba) * br, by = AY + Math.sin(ba) * br * 1.05, bw = 80 + hash(bi + 3) * 90; s += G(bx, by, 1, R(-bw / 2, -bw / 2, bw, bw * (0.7 + hash(bi + 6) * 0.5), hash(bi + 9) > 0.5 ? "#ece3d0" : "#e2d6bd", 2, 3) + R(-bw / 4, -bw / 4, bw / 3, bw / 4, "#cfc3a8", 1.4, 2), ba * 57.3); }
  // الرواق: حلقة مسقوفة فيها قباب صغيرة
  s += '<circle cx="' + AX + '" cy="' + AY + '" r="600" fill="#efe6d2" stroke="' + INK + '" stroke-width="3"/><circle cx="' + AX + '" cy="' + AY + '" r="600" fill="url(#hatch)"/>';
  for (var di = 0; di < 40; di++) { var da = di / 40 * 6.283; s += circle(AX + Math.cos(da) * 540, AY + Math.sin(da) * 540, 18, "#e6dcc6", true, 1.6) + circle(AX + Math.cos(da) * 540, AY + Math.sin(da) * 540, 4, GOLD, false, 1); }
  // الصحن الرخام الأبيض
  s += '<circle cx="' + AX + '" cy="' + AY + '" r="490" fill="' + MARBLE + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var ri = 1; ri < 8; ri++) s += '<circle cx="' + AX + '" cy="' + AY + '" r="' + (ri * 62) + '" fill="none" stroke="' + MARBLED + '" stroke-width="2"/>';
  // المصلين: صف دايري ورا صف، كل واحد وشه للكعبة، والركوع بيمشي موجة من الكعبة لبره
  var ppl = "";
  for (var r = 104, ring = 0; r < 474; r += 21, ring++) {
    var n = Math.floor(2 * Math.PI * r / 17), off = ring * 0.37;
    for (var k = 0; k < n; k++) {
      var a = off + k / n * 6.283, x = AX + Math.cos(a) * r, y = AY + Math.sin(a) * r, ph = 0.5 + 0.5 * Math.sin(t * 1.6 - r * 0.018), L0 = 5.5 + ph * 5.5;
      ppl += '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a * 57.3) + ')"><ellipse cx="' + f(L0 * 0.4) + '" rx="' + f(L0) + '" ry="6" fill="#fffdf6" stroke="#6f6658" stroke-width="1.2"/><circle cx="' + f(-L0 * 0.55 + 2) + '" r="3.6" fill="#5a4636"/></g>';
    }
  }
  s += ppl;
  // حِجر إسماعيل: جدار نص دايرة لازق في الكعبة
  s += '<path d="M' + (AX - 40) + ' ' + (AY - 40) + ' A44 48 0 0 1 ' + (AX + 40) + ' ' + (AY - 40) + '" stroke="' + INK + '" stroke-width="9" fill="#f2ede2"/><path d="M' + (AX - 40) + ' ' + (AY - 40) + ' A44 48 0 0 1 ' + (AX + 40) + ' ' + (AY - 40) + '" stroke="#e9e2d2" stroke-width="5" fill="none"/>';
  s += R(AX - 46, AY - 40, 92, 80, KAABA, 2.6, 2) + R(AX - 38, AY - 32, 76, 64, "none", 0, 0, ' stroke="' + GOLD + '" stroke-width="5"') + R(AX - 30, AY - 24, 60, 48, "#2e2c31", 1.4, 1);
  s += circle(AX + 10, AY + 96, 8, GOLD, false, 2);
  // مآذن
  [[-430, -470], [430, -470], [-470, 420], [470, 420], [0, -640], [0, 640]].forEach(function (m) { s += circle(AX + m[0], AY + m[1], 30, STONE, true, 2.4) + circle(AX + m[0], AY + m[1], 16, "#e6dcc6", false, 2) + circle(AX + m[0], AY + m[1], 7, GOLD, false, 1.6); });
  // سماعات على حافة الرواق وشها للصحن
  if (o.spk > 0) for (var si = 0; si < 16; si++) { var sa = si / 16 * 6.283 + 0.2, sx = AX + Math.cos(sa) * 500, sy = AY + Math.sin(sa) * 500, dir = sa * 57.3 + 180; s += G(sx, sy, pop(clamp(o.spk * 16 - si)), spk(0, 0, 0.8, dir, 0, t)) + arcs(sx, sy, dir, 28, t + si * 0.3, 3, BLUE, 110, o.spk, 0.9, 3.4); }
  return s;
}
// 0: ليه في الحرم، وسط ملايين المصلين، بتسمع صوت الإمام صافي؟ (تصوير جوي)
shot(0, camMove([320, 600, 0.62], [320, 640, 1.15]), function (u, d, t) {
  return '<g transform="rotate(' + f(u * 2.2) + ' ' + AX + ' ' + AY + ')">' + aerial(t, { spk: clamp((u - 0.9) / 1.0) }) + '</g>' +
    bubble("الله أكبر", AX, AY - 150, (u - 0.5) / 0.4, BLUE, 32) + tag("ملايين المصلين", AX, AY + 250, (u - 0.9) / 0.4, OLIVE, 28) +
    tag("صافي", AX - 150, AY - 300, (u - 2.0) / 0.4, BLUE, 30) + tag("صدى؟", AX + 140, AY - 300, (u - 3.0) / 0.4, ORANGE, 30) + crossMark(AX + 140, AY - 300, 0.7, (u - 3.6) / 0.4);
});
// 1: والمكان واسع ورخام وأعمدة وقباب
shot(1, camMove([320, 640, 1.05], [320, 560, 0.95]), function (u, d, t) {
  var dm = dome(130, 395, 0.7) + dome(560, 395, 0.7);
  return haram(t, { z: { bare: true, walk: true, ihram: true }, zx: 140 }) + dm + spkHaram(t, 0.5) +
    label(330, 900, 470, 980, "رخام", OLIVE, ease((u - 0.8) / 0.5)) + label(40, 330, 140, 200, "أعمدة", OLIVE, ease((u - 1.4) / 0.5)) + label(560, 330, 480, 200, "قباب", OLIVE, ease((u - 2.0) / 0.5)) + qMark(470, 800, (u - 2.6) / 0.4, t, 0.8);
});
// 2: الصدى صوت بيخبط في حيطة ويرجعلك متأخر
shot(2, camMove([360, 560, 1.0], [340, 540, 1.06]), function (u, d, t) { return wallScene(t, u, { late: true }); });
// 3: الصوت بيمشي ٣٤٠ متر في الثانية
shot(3, camMove([320, 540, 1.05], [320, 540, 1.0]), function (u, d, t) { return speedScene(t, u); });
// 4: نفس الكلمة مرتين بينهم أكتر من ٠٫٠٥ ث = صوتين
shot(4, camMove([320, 600, 1.0], [320, 620, 1.05]), function (u, d, t) {
  return headSec(t, u, 0.8, clamp((u - 2.2) / 0.3)) + tag("صوتين", 470, 300, (u - 3.4) / 0.4, BLUE, 32);
});
// 5: سماعة واحدة جبارة جنب الإمام، الصوت يوصل آخر الصفوف بعد ثانية
shot(5, camMove([420, 620, 0.85], [1060, 600, 0.55]), function (u, d, t) {
  var p = clamp((u - 1.0) / (d - 1.6));
  return hall(t, { big: clamp((u - 0.2) / 0.4), bigOn: u > 0.9, front: p * 1450 }) + label(BIGX, FL - 160, 340, 220, "سماعة جبارة", OLIVE, ease((u - 0.4) / 0.6), 30) +
    G(lerp(560, 1250, ease(u / d)), 170, 1.3, clockF(0, 0, 1, p * 6.283, (u - 1.0) / 0.4)) + nbox(ad(p, 1) + " ث", lerp(560, 1250, ease(u / d)), 320, (u - 1.0) / 0.4, 34);
});
// 6: هيخبط في الرخام والأعمدة والقباب ويرجع = صدى
shot(6, camMove([1000, 620, 0.55], [700, 600, 0.72]), function (u, d, t) {
  return hall(t, { big: 1, bigOn: true, front: 400 + u * 380, echo: clamp((u - 0.4) / 0.8) }) + tag("صدى!", 700, 220, (u - 2.0) / 0.4, ORANGE, 60);
});
// 7: مفيش سماعة كبيرة… فيه آلاف السماعات الصغيرة
shot(7, camMove([600, 620, 0.62], [760, 600, 0.55]), function (u, d, t) {
  return hall(t, { big: 1 - clamp((u - 1.4) / 0.4), small: clamp((u - 2.0) / 1.4), emit: clamp((u - 2.6) / 0.6) }) + crossMark(BIGX, FL - 120, 1.8, (u - 0.6) / 0.4) + nbox("آلاف", 760, 200, (u - 2.8) / 0.4, 46);
});
// 8: سماعة قريبة من كل مجموعة، صوتها واطي ووشها ناحيتهم
shot(8, camMove([700, 640, 0.6], [640, 650, 1.05]), function (u, d, t) {
  var lv = 0.3 + Math.sin(t * 6) * 0.05;
  return hall(t, { small: 1, emit: function (i) { return i === 1 ? 1 : 0.25; } }) + label(SP[1].x + 14, SP[1].y, 700, 420, "قريبة", BLUE, ease((u - 0.4) / 0.5), 26) +
    pbub(420, 440, (u - 1.4) / 0.4, card(-60, -40, 120, 80) + (function () { var g = ""; for (var i = 0; i < 5; i++) g += R(-44 + i * 18, 20 - (i + 1) * 9, 12, (i + 1) * 9, i / 5 < lv ? OLIVE : PUTTY, 1.4, 1); return g; })()) + tag("واطي", 420, 520, (u - 1.6) / 0.4, BLUE, 22);
});
// 9: الصوت بيوصلك من أمتار قليلة قبل ما يخبط في حيطة
shot(9, camMove([640, 650, 1.05], [700, 640, 0.9]), function (u, d, t) {
  var px = SP[1].x + 90;
  return hall(t, { small: 1, emit: function (i) { return i === 1 ? 1 : 0.25; } }) + '<path d="M' + SP[1].x + ' ' + (SP[1].y + 20) + ' L' + px + ' ' + (FL - 110) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>' + nbox(ar(4) + " متر", 560, 690, (u - 0.6) / 0.4, 18) +
    check(px + 10, FL - 170, (u - 1.8) / 0.4, 0.45) + label(WR, 640, 900, 420, "الحيطة بعيدة", OLIVE, ease((u - 2.4) / 0.6), 24);
});
// 10: سماعات طويلة رفيعة بترمي الصوت لتحت مش للسقف
shot(10, camMove([560, 620, 1.05], [520, 600, 1.2]), function (u, d, t) {
  var ck = clamp((u - 0.3) / 0.6);
  return hall(t, { small: ck > 0 ? 1 : 0, cols: ck, emit: clamp((u - 0.8) / 0.5) }) + label(XS[1] + 20, 560, 420, 440, "سماعة طويلة", OLIVE, ease((u - 0.6) / 0.6), 22) +
    arrow(XS[1] + 20, 900 - 330, XS[1] + 20, FL - 60, ORANGE, 6, ease((u - 1.6) / 0.5)) + arrow(XS[1] + 60, 480, XS[1] + 130, CE + 20, GREY, 5, ease((u - 2.4) / 0.4)) + crossMark(XS[1] + 110, CE + 50, 0.6, (u - 2.8) / 0.4);
});
// 11: مشكلة… إنت بتسمع السماعة اللي جنبك واللي قبلها
var ZX = 860;
shot(11, camMove([700, 640, 0.95], [740, 650, 1.02]), function (u, d, t) {
  return hall(t, { small: 1, zizo: true, zx: ZX, emit: function (i) { return i === 1 || i === 2 ? 1 : 0.2; } }) + tag("مشكلة!", 740, 260, (u - 0.5) / 0.4, ORANGE, 34) +
    label(SP[2].x, SP[2].y + 14, 900, 430, "جنبك", BLUE, ease((u - 1.6) / 0.5), 22) + label(SP[1].x, SP[1].y + 14, 520, 430, "اللي قبلها", BLUE, ease((u - 2.6) / 0.5), 22);
});
// 12: الاتنين نفس الكلمة بس واحدة أبعد
shot(12, camMove([740, 650, 1.02], [760, 660, 1.1]), function (u, d, t) {
  var zy = FL - 100;
  return hall(t, { small: 1, zizo: true, zx: ZX, emit: function (i) { return i === 1 || i === 2 ? 0.6 : 0.1; } }) +
    '<path d="M' + SP[2].x + ' ' + SP[2].y + ' L' + ZX + ' ' + zy + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="8 6"/>' + '<path d="M' + SP[1].x + ' ' + SP[1].y + ' L' + ZX + ' ' + zy + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6" opacity="' + f(clamp((u - 0.8) / 0.4)) + '"/>' +
    bubble("أكبر", SP[2].x + 70, 440, (u - 0.3) / 0.35, BLUE, 22) + bubble("أكبر", SP[1].x + 20, 440, (u - 1.0) / 0.35, ORANGE, 22) + tag("أبعد", 650, 620, (u - 1.8) / 0.4, ORANGE, 22);
});
// 13: كمبيوتر بيأخر صوت كل سماعة على قد بعدها
shot(13, camMove([330, 860, 0.95], [800, 720, 0.52]), function (u, d, t) {
  return hall(t, { small: 1, comp: (u - 0.3) / 0.4, wires: clamp((u - 0.8) / 1.2), delays: clamp((u - 2.0) / 1.0) }) + label(240, FL + 90, 400, 1110, "كمبيوتر", OLIVE, ease((u - 0.6) / 0.5), 30);
});
// 14: السماعة على بعد ٣٤٠ متر تتكلم بعد ثانية كاملة
shot(14, camMove([800, 720, 0.52], [1280, 640, 0.8]), function (u, d, t) {
  var last = SP.length - 1;
  return hall(t, { small: 1, delays: 1, ruler: clamp((u - 0.2) / 1.6), lit: function (i) { return i === last ? 0.6 + 0.4 * Math.sin(t * 6) : 0; } }) + ring(SP[last].x, SP[last].y - 64, 70, t, ease((u - 2.0) / 0.6)) + nbox(ar(1) + " ثانية", SP[last].x - 140, 230, (u - 2.6) / 0.4, 30);
});
// 15: كل سماعة بتنطق لحظة ما صوت الإمام يوصلها
shot(15, function (u, d) { var k = clamp((u - 0.3) / (d - 0.9)); return [lerp(420, 1180, k), 620, 0.62]; }, function (u, d, t) {
  var fx = BIGX + clamp((u - 0.3) / (d - 0.9)) * 1450, lit = function (i) { var dd = fx - SP[i].x; return dd > 0 ? clamp(1 - dd / 300) : 0; };
  return hall(t, { small: 1, lit: lit, emit: function (i) { return fx > SP[i].x ? 1 : 0; } }) +
    '<path d="M' + f(fx) + ' ' + (CE + 10) + ' V' + (FL - 10) + '" stroke="' + BLUE + '" stroke-width="7" stroke-dasharray="14 10" opacity=".85"/>' + label(110, FL - 100, 300, 200, "صوت الإمام", BLUE, ease((u - 0.2) / 0.5), 34);
});
// 16: تأخير صغير زيادة ١٠–٢٠ جزء من الألف
shot(16, camMove([1100, 620, 0.62], [SP[2].x, 560, 1.4]), function (u, d, t) {
  return hall(t, { small: 1, emit: 0.4, lit: function (i) { return i === 2 ? 0.5 : 0; } }) + nbox("+" + ad(0.01) + " ← " + ad(0.02) + " ث", SP[2].x, SP[2].y - 90, (u - 1.6) / 0.4, 14) + G(SP[2].x - 90, SP[2].y - 10, 0.45, clockF(0, 0, 1, t * 3, (u - 1.2) / 0.4));
});
// 17: مخك يحس إن الصوت جاي من ناحية الإمام
shot(17, camMove([SP[2].x, 600, 1.1], [600, 660, 0.62]), function (u, d, t) {
  var hy = FL - 100;
  return hall(t, { small: 1, zizo: true, zx: ZX, emit: 0.35 }) + '<path d="M' + ZX + ' ' + hy + ' L140 ' + (FL - 90) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="16 10" stroke-dashoffset="' + f(-t * 40) + '" opacity="' + f(clamp((u - 0.8) / 0.5)) + '"/>' +
    arrow(ZX - 40, hy - 6, 260, FL - 90, ORANGE, 7, ease((u - 0.8) / 1.0)) + ring(110, FL - 90, 80, t, ease((u - 2.0) / 0.6)) + tag("ناحية الإمام", 220, 560, (u - 2.4) / 0.4, OLIVE, 30) + crossMark(SP[2].x, SP[2].y, 0.6, (u - 3.4) / 0.4);
});
// 18: أجسام المصلين والسجاد بيشربوا الصوت
shot(18, camMove([600, 660, 0.7], [720, 760, 1.1]), function (u, d, t) {
  var s = hall(t, { small: 1, emit: 0.8 }), k = clamp((u - 0.6) / 0.6);
  for (var i = 0; i < 9; i++) { var p = (t * 0.7 + i / 9) % 1, x = 440 + i * 70; s += circle(x, lerp(FL - 140, FL, p), 5, BLUE, false, 0).replace("<circle", '<circle opacity="' + f(k * (1 - p)) + '"'); }
  return s + label(700, FL, 760, 980, "السجاد", OLIVE, ease((u - 1.0) / 0.5), 26) + label(560, FL - 70, 480, 980, "المصلين", OLIVE, ease((u - 0.4) / 0.5), 26) + tag("بيشربوا الصوت", 700, 420, (u - 2.0) / 0.4, BLUE, 26);
});
// 19: حساسات بتسمع الدوشة وتعلي وتوطي لوحدها
shot(19, camMove([720, 700, 1.05], [800, 640, 0.9]), function (u, d, t) {
  var noise = 0.5 + 0.45 * Math.sin(t * 1.7), sx = XS[2] + 22, sy = 700;
  var s = hall(t, { small: 1, emit: function () { return 0.3 + noise * 0.7; } });
  s += G(sx, sy, 1, R(-4, -10, 26, 20, "#55525a", 1.8, 4) + circle(22, 0, 8, ORANGE, false, 1.6));
  for (var i = 0; i < 6; i++) { var x = 600 + i * 70, h = 10 + noise * 30 * (0.6 + hash(i) * 0.6); s += '<path d="M' + x + ' ' + (FL - 120) + ' l6 -' + f(h) + ' l6 ' + f(h) + ' l6 -' + f(h) + '" stroke="' + GREY + '" stroke-width="2.4" fill="none" opacity="' + f(clamp((u - 0.4) / 0.4)) + '"/>'; }
  s += label(sx + 22, sy, 620, 430, "حساس", OLIVE, ease((u - 0.6) / 0.5), 24);
  s += pbub(960, 420, (u - 1.4) / 0.4, card(-70, -60, 140, 110) + (function () { var g = ""; for (var j = 0; j < 6; j++) g += R(-54 + j * 18, 30 - (j + 1) * 12, 12, (j + 1) * 12, j / 6 < noise ? ORANGE : PUTTY, 1.4, 1); return g; })() + T("الصوت", 0, 40, 16, INK, 800));
  return s + tag("لوحدها", 960, 540, (u - 2.4) / 0.4, BLUE, 24);
});
// 20: قبل الميكروفونات، الحل كان بشر
shot(20, camMove([600, 620, 0.75], [800, 620, 0.56]), function (u, d, t) {
  var q = clamp((u - 0.9) / 0.6);
  return op(1 - q, hall(t, { small: 1, emit: 0.5 }) + crossMark(600, 520, 1.6, (u - 0.3) / 0.4)) + op(q, hall(t, { old: true, mubs: true })) + tag("بشر", 800, 200, (u - 2.0) / 0.4, ORANGE, 60);
});
// 21: المبلغين واقفين على أماكن عالية وسط الصفوف
shot(21, camMove([800, 620, 0.56], [660, 620, 0.9]), function (u, d, t) {
  return hall(t, { old: true, mubs: true }) + label(640, FL - 340, 760, 240, "مُبلّغ", OLIVE, ease((u - 0.5) / 0.5), 30) + label(640, FL - 180, 420, 300, "مكان عالي", OLIVE, ease((u - 1.6) / 0.5), 26) + ring(640, FL - 260, 120, t, ease((u - 0.3) / 0.6));
});
// 22: يسمعوا التكبيرة ويرددوها لحد آخر صف
shot(22, camMove([360, 620, 0.8], [1100, 620, 0.58]), function (u, d, t) {
  return hall(t, { old: true, mubs: true }) + bubble("الله أكبر", 140, FL - 230, (u - 0.2) / 0.4, INK, 28) + arcs(160, FL - 140, 0, 30, t, 3, BLUE, 160, clamp((u - 0.3) / 0.4), 1.2, 5) +
    bubble("الله أكبر", 640, FL - 400, (u - 1.4) / 0.4, BLUE, 30) + arcs(670, FL - 340, 20, 40, t, 3, BLUE, 260, clamp((u - 1.5) / 0.4), 1.0, 6) +
    bubble("الله أكبر", 1170, FL - 400, (u - 2.6) / 0.4, BLUE, 30) + arcs(1200, FL - 340, 20, 40, t, 3, BLUE, 300, clamp((u - 2.7) / 0.4), 1.0, 6) + check(1460, 300, (u - 3.8) / 0.4, 1.2) + tag("آخر صف", 1460, 440, (u - 4.0) / 0.4, OLIVE, 40);
});
