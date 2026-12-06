// رخام الحرم بيفضل ساقع: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 0–1 و15–17 على رسمة واحدة: صحن الحرم (haram)، والطايفين بيلفوا حوالين الكعبة.
// السطور 2–4 على رسمة واحدة: شارع أسفلت تحت الشمس (street).
// السطور 6–14 على رسمة واحدة: قطاع في بلاطة الرخام (slab)، والكاميرا بتتنقل جواه.
// السطور 18–21: المهندس (فكري بخوذة) في المحجر (quarry).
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
// o: {hot, rays, zizo, z, zx}
function street(t, o) {
  o = o || {}; var s = sky(t, 0, [520, 150]);
  [[-200, 330, 160], [-30, 260, 130], [110, 380, 150], [270, 300, 120], [400, 350, 170], [580, 280, 140], [730, 360, 150]].forEach(function (b, i) { s += R(b[0], b[1], b[2], 640 - b[1], i % 2 ? "#d9c7a7" : "#cdb994", 2.2, 0) + '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (640 - b[1]) + '" fill="url(#hatch)"/>'; for (var r = 0; r < 5; r++) for (var c = 0; c < 3; c++) if (b[1] + 30 + r * 56 < 600) s += R(b[0] + 16 + c * (b[2] - 32) / 3, b[1] + 30 + r * 56, (b[2] - 32) / 3 - 12, 30, "#9fb3c2", 1.4, 2); });
  for (var i = -8; i < 18; i++) s += R(i * 70, 640, 70, 60, "#6e5f52", 1.6, 0);
  s += '<rect x="-700" y="700" width="2000" height="600" fill="' + ASPH + '"/><rect x="-700" y="700" width="2000" height="600" fill="url(#hatchW)"/>' + line(-700, 700, 1300, 700, INK, 3);
  for (var j = -6; j < 14; j++) s += R(j * 120 + ((t * 0) % 120), 860, 70, 12, "#e8e2d2", 0, 2);
  var hot = o.hot || 0;
  if (hot > 0) s += '<rect x="-700" y="640" width="2000" height="600" fill="' + FIRE + '" opacity="' + f(0.35 * hot * (0.85 + 0.15 * Math.sin(t * 4))) + '"/>' + heatWaves(80, 680, 160, t, hot, 4) + heatWaves(320, 690, 160, t + 0.3, hot, 4) + heatWaves(560, 680, 160, t + 0.6, hot, 4);
  if (o.rays) for (var k = 0; k < 5; k++) { var hx = 40 + k * 120, c = (t * 0.55 + k * 0.21) % 1; s += op(o.rays, waveRay(520, 150, hx, 760, t, ORANGE, 6, 26, clamp(c * 1.6), 3) + (c > 0.6 ? '<circle cx="' + hx + '" cy="760" r="' + f(10 + (c - 0.6) * 60) + '" fill="url(#glowO)"/>' : "")); }
  if (o.zizo) s += zizo(o.zx == null ? 220 : o.zx, 980, 0.72, t, o.z || { bare: true });
  return s;
}

// ══ قطاع في بلاطة الرخام: وشها y = SY، وسُمكها SH_ ═════════════════════════
var PORES = (function () { var p = []; for (var i = 0; i < 34; i++) p.push([80 + hash(i + 40) * 480, SY + 10 + hash(i + 70) * 90]); return p; })();
function crystals(x0, y0, w, h, step, heat, t, tint) {   // بلورات متلزقة (شبكة سداسية مهزوزة)
  var s = "";
  for (var r = 0; r * step * 0.86 < h + step; r++) for (var c = 0; c * step < w + step; c++) {
    var cx = x0 + c * step + (r % 2 ? step / 2 : 0) + (hash(r * 31 + c) - 0.5) * step * 0.25, cy = y0 + r * step * 0.86 + (hash(r * 17 + c * 3) - 0.5) * step * 0.25, d = "";
    for (var q = 0; q < 6; q++) { var a = q / 6 * 6.283 + 0.52, rr = step * 0.55 * (0.9 + 0.2 * hash(r * 7 + c * 11 + q)); d += (q ? " L" : "M") + f(cx + Math.cos(a) * rr) + " " + f(cy + Math.sin(a) * rr); }
    var hv = heat ? clamp(heat(cx, cy)) : 0, fill = tint ? (hash(r + c * 5) > 0.5 ? MARBLE : "#efece3") : "none";
    s += '<path d="' + d + ' Z" fill="' + fill + '" stroke="#bdb6a6" stroke-width="1.4"/>' + (hv > 0 ? '<path d="' + d + ' Z" fill="' + FIRE + '" opacity="' + f(hv * 0.7) + '"/>' : "");
  }
  return s;
}
// o: {night, rays, bounce, heat, spread, fill, ruler, pores, moist, evap, label}
function slab(t, o) {
  o = o || {}; var s = sky(t, o.night || 0, [480, 170]), id = "sl" + (++CLIPN);
  s += '<clipPath id="' + id + '"><rect x="60" y="' + SY + '" width="520" height="' + SH_ + '"/></clipPath>';
  // تحت البلاطة: مونة وتراب
  s += R(-100, SY + SH_, 840, 90, "#bdb3a1", 2.2, 0) + '<rect x="-100" y="' + (SY + SH_) + '" width="840" height="90" fill="url(#hatch)"/>' + '<rect x="-100" y="' + (SY + SH_ + 90) + '" width="840" height="500" fill="#a89878"/><rect x="-100" y="' + (SY + SH_ + 90) + '" width="840" height="500" fill="url(#hatch)"/>';
  s += R(-100, SY, 160, SH_, "#ece7dc", 2, 0) + R(580, SY, 160, SH_, "#ece7dc", 2, 0);   // البلاطات اللي جنبها
  var heatFn = null;
  if (o.spread != null) { var sp = o.spread; heatFn = function (x, y) { var d = Math.hypot((x - 320) / 2.2, y - SY); return (1 - d / (40 + 260 * sp)) * lerp(1, 0.35, sp); }; }
  if (o.fill != null) { var fl = o.fill; heatFn = function (x, y) { return (SY + SH_ * fl - y) / 60 * 0.55; }; }
  s += '<g clip-path="url(#' + id + ')"><rect x="60" y="' + SY + '" width="520" height="' + SH_ + '" fill="' + MARBLE + '"/>' + crystals(60, SY, 520, SH_, 46, heatFn, t, true) + '</g>';
  // المسام
  var pk = o.pores || 0;
  PORES.forEach(function (p, i) { s += circle(p[0], p[1], 2.6 + pk * 2.4, "#8f877a", false, 0); if (pk > 0) s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(8 + 4 * Math.sin(t * 4 + i)) + '" fill="none" stroke="' + BLUE + '" stroke-width="1.6" opacity="' + f(pk * 0.7) + '"/>'; });
  s += R(60, SY, 520, SH_, "none", 2.8, 0) + line(60, SY, 580, SY, INK, 3);
  // الشمس بتنزل وبترتد
  if (o.rays) for (var k = 0; k < 5; k++) {
    var hx = 130 + k * 85, c = (t * 0.5 + k * 0.23) % 1, vx = hx - 480, vy = SY - 170;
    s += op(o.rays, waveRay(480, 170, hx, SY, t, ORANGE, 5, 24, clamp(c * 2), 3) + (c > 0.5 ? waveRay(hx, SY, hx + vx * 0.7, SY - vy * 0.7, t, "#e6a24a", 5, 24, clamp(c * 2 - 1), 2.6) : "") + (c > 0.45 && c < 0.65 ? '<circle cx="' + f(hx) + '" cy="' + SY + '" r="16" fill="url(#glowW)"/>' : ""));
    if (k === 2 && o.rays > 0.5) s += op(o.rays, arrow(hx, SY + 4, hx, SY + 40, FIRE, 2.4, clamp((c - 0.5) * 3)));
  }
  if (o.bounce) s += op(o.bounce, arrows(t, 200, SY - 10, 120, SY - 260, 5, ORANGE, 160) + arrows(t + 0.3, 440, SY - 10, 520, SY - 260, 5, ORANGE, 160) + arrow(320, SY - 120, 320, SY + 34, FIRE, 2, 0.5 + 0.5 * Math.sin(t * 3)));
  // الرطوبة: بالليل بتنزل جوه المسام، وبالنهار بتطلع وساحبة الحرارة
  if (o.moist) for (var m = 0; m < 24; m++) { var pp = PORES[m], pr = (t * 0.35 + hash(m + 5)) % 1, sx = pp[0] + (hash(m + 1) - 0.5) * 120, sy = SY - 260; s += op(o.moist * (pr < 0.9 ? 1 : (1 - pr) * 10), circle(lerp(sx, pp[0], pr), lerp(sy, pp[1], pr), 5, COOL, false, 1.2)); }
  if (o.evap) for (var e = 0; e < 24; e++) { var pe = PORES[e], pr2 = (t * 0.32 + hash(e + 9)) % 1, ex2 = pe[0] + Math.sin(t * 2 + e) * 12, ey2 = lerp(pe[1], SY - 300, pr2); s += op(o.evap * (1 - pr2), circle(ex2, ey2, 5 + pr2 * 4, COOL, false, 1.2) + (e % 3 === 0 ? arrow(ex2 + 12, ey2 + 18, ex2 + 12, ey2 - 8, FIRE, 2, 1) : "")); }
  if (o.ruler) { var rk = ease(o.ruler); s += op(rk, line(610, SY, 610, SY + SH_, INK, 2.6) + line(598, SY, 622, SY, INK, 2.6) + line(598, SY + SH_, 622, SY + SH_, INK, 2.6) + (function () { var g = ""; for (var q = 1; q < 5; q++) g += line(604, SY + q * SH_ / 5, 616, SY + q * SH_ / 5, INK, 2); return g; })()); s += nbox("٥ سم", 520, SY + SH_ / 2, o.ruler); }
  return s;
}
function nbox(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(text, 0, sz * 0.32, sz, "#fff", 800)); }

// ══ خريطة: جزيرة تاسوس في اليونان → مكة ═══════════════════════════════════
function mapScene(t, u) {
  var s = paper() + '<rect x="40" y="170" width="560" height="720" rx="16" fill="' + SEA + '" stroke="' + INK + '" stroke-width="2.6"/>' + '<rect x="40" y="170" width="560" height="720" rx="16" fill="url(#hatchW)"/>';
  // اليونان فوق، والجزيرة العربية تحت
  s += shape("M40 190 L300 190 C300 240 260 250 250 300 C240 340 200 330 190 370 C180 400 140 380 120 420 C100 450 70 430 40 440 Z", LAND, true, 2.4);
  s += shape("M330 230 C350 214 384 218 392 236 C398 254 372 266 352 260 C334 256 322 246 330 230 Z", "#f3ecda", true, 2.4);
  s += shape("M380 870 L380 640 C420 600 470 610 500 560 C530 520 600 520 600 520 L600 870 Z", LAND, true, 2.4) + shape("M600 400 C560 430 540 470 520 520 L600 520 Z", LAND, true, 2.2);
  s += T("اليونان", 140, 260, 30, INK, 800) + T("أفريقيا", 160, 800, 28, GREY, 700);
  // السكة المنقطة والمركب
  var p = ease((u - 0.6) / 2.4), pts = [[360, 270], [330, 420], [380, 520], [440, 640], [470, 720]], d = "";
  pts.forEach(function (q, i) { d += (i ? " L" : "M") + q[0] + " " + q[1]; });
  s += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 10" fill="none" stroke-dashoffset="' + f(-t * 30) + '" opacity="' + f(clamp(p * 3)) + '"/>';
  var seg = p * (pts.length - 1), si = Math.min(pts.length - 2, Math.floor(seg)), sk = seg - si, bx = lerp(pts[si][0], pts[si + 1][0], sk), by = lerp(pts[si][1], pts[si + 1][1], sk);
  if (p > 0) s += G(bx, by + Math.sin(t * 4) * 3, 1, shape("M-30 0 L30 0 L20 16 L-20 16 Z", "#8a5a36", false, 2) + R(-18, -22, 30, 22, MARBLE, 2, 2) + '<rect x="-18" y="-22" width="30" height="22" fill="url(#hatch)"/>');
  s += pbub(470, 740, (u - 2.6) / 0.4, R(-22, -36, 44, 40, KAABA, 2, 2) + R(-22, -28, 44, 7, GOLD, 0, 0)) + label(470, 760, 330, 820, "مكة", OLIVE, ease((u - 2.8) / 0.6));
  s += label(392, 236, 470, 330, "تاسوس", ORANGE, ease((u - 0.2) / 0.6));
  s += pbub(470, 240, u / 0.4, G(0, -70, 0.9, R(-48, -34, 96, 68, MARBLE, 2.6, 4) + '<rect x="-48" y="-34" width="96" height="68" fill="url(#hatch)"/>' + '<path d="M-40 -20 L-10 -6 L20 -24" stroke="#d6d0c0" stroke-width="2" fill="none"/>'));
  return s;
}

// ══ المحجر: كتل رخام بيضا ═════════════════════════════════════════════════
function block(x, y, w, h, stamp) { return R(x, y, w, h, MARBLE, 2.4, 2) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)" opacity=".5"/>' + shape("M" + f(x) + " " + f(y) + " L" + f(x + 18) + " " + f(y - 14) + " L" + f(x + w + 18) + " " + f(y - 14) + " L" + f(x + w) + " " + f(y) + " Z", "#f2efe6", false, 2) + shape("M" + f(x + w) + " " + f(y) + " L" + f(x + w + 18) + " " + f(y - 14) + " L" + f(x + w + 18) + " " + f(y + h - 14) + " L" + f(x + w) + " " + f(y + h) + " Z", MARBLED, false, 2); }
// o: {stamp, f, fx, blocks}
function quarry(t, o) {
  o = o || {}; var s = sky(t, 0, [520, 130]);
  s += shape("M-300 640 L-300 300 L-100 300 L-100 380 L100 380 L100 460 L300 460 L300 380 L520 380 L520 300 L940 300 L940 640 Z", "#eae6dc", true, 2.6);
  [[-100, 300, 380], [100, 380, 460], [300, 380, 460], [520, 300, 380]].forEach(function (c) { s += line(c[0], c[1], c[0], c[2], INK, 2.4); });
  for (var i = 0; i < 8; i++) s += line(-300 + i * 160, 300 + (i % 3) * 30, -260 + i * 160, 640, "#d6d0c0", 2);
  s += '<rect x="-700" y="640" width="2000" height="600" fill="#d9cfb8"/><rect x="-700" y="640" width="2000" height="600" fill="url(#hatch)"/>' + line(-700, 640, 1300, 640, INK, 2.6);
  var nb = o.blocks == null ? 1 : o.blocks;
  var B = [[330, 820, 120, 90], [450, 820, 120, 90], [570, 820, 120, 90], [390, 730, 120, 90], [510, 730, 120, 90], [450, 640, 120, 90]];
  B.forEach(function (b, i) { if (i < B.length * nb) s += block(b[0], b[1] + 90 - 90, b[2], b[3]); });
  if (o.stamp) { var k = o.stamp, sc = lerp(2.2, 1, ease(clamp(k / 0.5))); s += op(clamp(k * 3), G(510, 790, sc, '<rect x="-150" y="-50" width="300" height="100" rx="10" fill="none" stroke="#c0392b" stroke-width="8"/>' + T("محجوز", 0, 26, 64, "#c0392b", 900), -10)); }
  if (o.f !== false) s += fikri(o.fx == null ? 170 : o.fx, 980, 0.72, t, o.z || {});
  return s;
}
function flagEG(x, y, s, t) { var w = Math.sin(t * 3) * 4; return G(x, y, s || 1, line(0, 0, 0, 200, INK, 5) + '<path d="M0 0 Q60 ' + f(-8 + w) + ' 120 0 V30 Q60 ' + f(22 + w) + ' 0 30 Z" fill="#c8102e" stroke="' + INK + '" stroke-width="2"/><path d="M0 30 Q60 ' + f(22 + w) + ' 120 30 V60 Q60 ' + f(52 + w) + ' 0 60 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M0 60 Q60 ' + f(52 + w) + ' 120 60 V90 Q60 ' + f(82 + w) + ' 0 90 Z" fill="#1f1e22" stroke="' + INK + '" stroke-width="2"/>' + circle(60, 45 + w * 0.5, 7, GOLD, false, 1.4)); }
function calPage(x, y, txt, k, sub) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, card(-90, -100, 180, 200, BONE) + R(-90, -100, 180, 50, ORANGE, 2.4, 14) + R(-90, -64, 180, 14, ORANGE, 0, 0) + circle(-44, -100, 8, INK, false, 0) + circle(44, -100, 8, INK, false, 0) + T(txt, 0, 40, 72, INK, 900) + T(sub || "", 0, 84, 26, GREY, 700)); }
function dome(x, y, s) { return G(x, y, s || 1, R(-60, -10, 120, 70, STONE, 2.4, 2) + '<path d="M-48 -10 C-48 -80 48 -80 48 -10 Z" fill="#3f8f5a" stroke="' + INK + '" stroke-width="2.4"/><rect x="-48" y="-80" width="96" height="70" fill="url(#hatch)" clip-path="none" opacity="0"/>' + line(0, -66, 0, -96, INK, 3) + circle(0, -100, 6, GOLD, false, 1.6)); }

// ───────────────────────── المشاهد ─────────────────────────
// 0: رخام الحرم ساقع تحت رجلك، والجو فوق ٤٥
shot(0, camMove([330, 560, 1.0], [190, 860, 1.45]), function (u, d, t) {
  var v = counter(u, 0.6, 2.4, 20, 45);
  return haram(t, { heat: 1, cool: clamp((u - 1.4) / 1), z: { bare: true, walk: true, ihram: true } }) +
    pbub(470, 330, (u - 0.5) / 0.4, card(-80, -60, 160, 110) + T(ar(v) + "°", 0, 26, 54, ORANGE, 900)) +
    op(clamp((u - 1.6) / 0.6), '<ellipse cx="140" cy="1000" rx="110" ry="22" fill="' + COOL + '" opacity=".5"/>') + label(170, 1000, 300, 940, "ساقع", BLUE, ease((u - 2.0) / 0.6));
});
// 1: إزاي حجر تحت الشمس طول النهار وما يسخنش؟
shot(1, camMove([320, 540, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var a = Math.PI * clamp(u / (d - 0.3)), sun = [320 - Math.cos(a) * 300, 360 - Math.sin(a) * 260];
  return haram(t, { sun: sun, cool: 0.6, z: { bare: true, walk: true, ihram: true } }) + qMark(470, 860, (u - 1.2) / 0.4, t, 1);
});
// 2: الأرض العادية بتسخن إزاي
shot(2, camMove([320, 600, 1.12], [320, 540, 1.0]), function (u, d, t) {
  return street(t, { hot: 0.4 * clamp(u / 1.5) }) + tag("الأرض العادية", 320, 940, (u - 0.4) / 0.4, INK, 32);
});
// 3: الأسفلت والبلاط الغامق بيمتصوا الشمس ويحولوها حرارة
shot(3, camMove([320, 520, 1.0], [320, 600, 1.08]), function (u, d, t) {
  return street(t, { rays: 1, hot: 0.4 + 0.6 * clamp((u - 1.2) / 1.6) }) + label(200, 780, 90, 900, "أسفلت", OLIVE, ease((u - 0.3) / 0.6)) + label(420, 670, 470, 900, "بلاط غامق", OLIVE, ease((u - 0.9) / 0.6));
});
// 4: سطحهم يوصل ٧٠ درجة، يلسع رجلك
shot(4, camMove([320, 600, 1.0], [260, 720, 1.15]), function (u, d, t) {
  var v = counter(u, 0.1, 1.6, 45, 70), jump = u > 2.0 ? Math.abs(Math.sin((u - 2.0) * 7)) * 40 : 0;
  return street(t, { hot: 1, zizo: true, zx: 200, z: { bare: true, scared: u > 2.0, hop: jump, walk: u > 2.0, run: true, lean: u > 2.0 ? -6 : 0 } }) +
    G(500, 620, 0.8, therm(0, 0, 1, v / 80, FIRE)) + nbox(ar(v) + "°", 500, 340, (u - 0.2) / 0.3, 30) +
    (u > 2.0 ? heatWaves(200, 960, 120, t, 1, 3, FIRE) : "");
});
// 5: رخام تاسوس من جزيرة يونانية
shot(5, camMove([340, 470, 1.15], [380, 560, 1.0]), function (u, d, t) { return mapScene(t, u); });
// 6: أول سر: أبيض ناصع من غير عروق
shot(6, camMove([320, 640, 1.25], [320, 600, 1.1]), function (u, d, t) {
  return slab(t, {}) + callout("1", 90, 470, (u - 0.2) / 0.4) + label(380, SY + 40, 430, 400, "أبيض ناصع", OLIVE, ease((u - 0.6) / 0.6)) +
    inset(160, 330, 70, '<rect x="-80" y="-80" width="160" height="160" fill="#e8e2d6"/><path d="M-80 -30 C-30 -10 10 -50 80 -20 M-80 30 C-20 50 20 10 80 40" stroke="#8a8070" stroke-width="5" fill="none"/>', (u - 1.6) / 0.4) + crossMark(160, 330, 0.9, (u - 2.2) / 0.4);
});
// 7: الأبيض بيعكس أغلب الشمس
shot(7, camMove([320, 420, 0.95], [320, 460, 0.92]), function (u, d, t) {
  return slab(t, { rays: clamp(u / 0.5) }) + label(215, SY - 4, 110, 330, "بيعكس", ORANGE, ease((u - 0.9) / 0.6));
});
// 8: الحرارة بترتد في الهوا قبل ما تدخل
shot(8, camMove([320, 440, 0.95], [320, 470, 1.0]), function (u, d, t) {
  return slab(t, { bounce: clamp(u / 0.6), rays: 0.35 }) + tag("بترتد", 320, 160, (u - 0.8) / 0.4, ORANGE, 34);
});
// 9: دولوميت: بلورات متلزقة بتنقل الحرارة بسرعة
shot(9, camMove([320, 600, 1.1], [320, 520, 1.0]), function (u, d, t) {
  var front = (u - 1.6) * 90;
  var inner = crystals(-200, -200, 400, 400, 56, function (x, y) { var dd = Math.hypot(x + 160, y + 160); return dd < front ? 1 - (front - dd) / 260 : 0; }, t, true) + (u > 1.6 ? arrow(-150, -150, -150 + Math.min(260, front * 0.8), -150 + Math.min(260, front * 0.8), FIRE, 4, 1) : "");
  return slab(t, {}) + callout("2", 90, 470, (u - 0.1) / 0.4) + inset(320, 300, 190, inner, (u - 0.3) / 0.4) + label(320, SY + 30, 470, SY + 300, "دولوميت", BLUE, ease((u - 0.9) / 0.6));
});
// 10: الحرارة بتتوزع جوه البلاطة كلها
shot(10, camMove([320, 640, 1.2], [320, 620, 1.0]), function (u, d, t) {
  var sp = ease(clamp((u - 0.3) / (d - 0.8)));
  return slab(t, { spread: sp, rays: 0.25 }) + arrow(320, SY - 120, 320, SY - 6, FIRE, 4, clamp(u / 0.4)) + arrows(t, 300, SY + 40, 120, SY + 180, 3, FIRE, 40) + arrows(t, 340, SY + 40, 520, SY + 180, 3, FIRE, 40) + label(420, SY + 120, 470, SY + 330, "بتتوزع", ORANGE, ease((u - 1.4) / 0.6));
});
// 11: البلاطة تخينة ٥ سم، بتاخد وقت على ما تسخن
shot(11, camMove([320, 620, 1.05], [360, 640, 1.12]), function (u, d, t) {
  return slab(t, { fill: 0.06 + 0.25 * clamp(u / d), ruler: (u - 0.5) / 0.6 }) + clockF(170, 330, 0.9, u * 0.9, (u - 2.4) / 0.4);
});
// 12: تالت سر: المسام
shot(12, camMove([320, 600, 1.1], [320, 520, 1.0]), function (u, d, t) {
  var inner = crystals(-200, -200, 400, 400, 80, null, t, true) + (function () { var g = ""; for (var i = 0; i < 7; i++) { var x = -120 + hash(i + 3) * 240, y = -120 + hash(i + 8) * 240; g += circle(x, y, 10 + 3 * Math.sin(t * 3 + i), "#8f877a", false, 1.6) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(18 + 4 * Math.sin(t * 3 + i)) + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>'; } return g; })();
  return slab(t, { pores: clamp((u - 0.4) / 0.6) }) + callout("3", 90, 470, (u - 0.1) / 0.4) + inset(320, 300, 180, inner, (u - 0.6) / 0.4) + label(380, 240, 590, 330, "المسام", BLUE, ease((u - 1.2) / 0.6));
});
// 13: بالليل المسام بتشرب رطوبة الجو
shot(13, camMove([320, 480, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var n = clamp(u / 0.8);
  return slab(t, { night: n, pores: 0.6, moist: clamp((u - 0.6) / 0.6) }) + tag("بالليل", 160, 200, (u - 0.3) / 0.4, BLUE, 32) + label(200, SY - 160, 450, SY - 330, "رطوبة", BLUE, ease((u - 1.2) / 0.6));
});
// 14: بالنهار الرطوبة بتتبخر وتسحب الحرارة، زي العرق
shot(14, camMove([320, 500, 1.05], [320, 440, 0.95]), function (u, d, t) {
  var n = 1 - clamp(u / 0.8);
  return slab(t, { night: n, pores: 0.4, evap: clamp((u - 0.5) / 0.6) }) + tag("بالنهار", 160, 200, (u - 0.2) / 0.4, ORANGE, 32) + label(300, SY - 140, 120, SY - 300, "بتتبخر", BLUE, ease((u - 1.2) / 0.6)) +
    pbub(470, 900, (u - 3.0) / 0.4, card(-120, -80, 240, 160) + '<path d="M-100 40 C-60 -10 40 -20 100 10 L100 60 L-100 60 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + drop(-20, -4 + Math.sin(t * 3) * 3, 0.8) + drop(40, 2, 0.6) + T("العرق", 0, -44, 26, BLUE, 800));
});
// 15: الأرضيات بتتغسل بالمية كذا مرة في اليوم
shot(15, camMove([320, 640, 1.0], [320, 760, 1.2]), function (u, d, t) {
  return haram(t, { wash: clamp(u / 0.5), zizo: false, cool: 0.5 + 0.5 * clamp(u / d) }) + label(320, 900, 330, 1000, "بالمية", BLUE, ease((u - 0.8) / 0.6));
});
// 16: ناس فاكرة إن تحت الرخام مواسير مية ساقعة
shot(16, camMove([320, 640, 1.0], [320, 800, 1.2]), function (u, d, t) {
  return haram(t, { pipes: clamp((u - 0.3) / 0.6), zizo: false, cool: 0.4 }) + qMark(520, 690, (u - 1.2) / 0.4, t, 0.8) + label(120, 868, 150, 1010, "مواسير", BLUE, ease((u - 0.8) / 0.6));
});
// 17: البرودة من الحجر نفسه
shot(17, camMove([320, 720, 1.05], [320, 620, 1.0]), function (u, d, t) {
  var gone = clamp((u - 1.4) / 0.6);
  return haram(t, { pipes: 1 - gone, zizo: false, cool: 0.6 + 0.4 * gone }) + crossMark(320, 860, 1.6, (u - 0.5) / 0.4) +
    op(gone, '<rect x="60" y="740" width="520" height="30" fill="' + COOL + '" opacity="' + f(0.4 + 0.2 * Math.sin(t * 4)) + '"/>') + tag("من الحجر نفسه", 320, 330, (u - 1.8) / 0.4, BLUE, 32) + check(320, 210, (u - 2.4) / 0.4, 0.9);
});
// 18: مهندس مصري اسمه محمد كمال إسماعيل
shot(18, camMove([300, 620, 1.0], [260, 640, 1.12]), function (u, d, t) {
  return paper() + flagEG(400, 330, 1.1, t) + R(-700, 980, 2000, 400, "#d9cfb8", 2.4, 0) + fikri(220, 980, 0.8, t, { hand: [80, -330] }) +
    tag("مهندس مصري", 460, 640, (u - 0.6) / 0.4, ORANGE, 30) + tag("محمد كمال إسماعيل", 320, 180, (u - 2.0) / 0.4, INK, 30);
});
// 19: سافر اليونان واشترى كمية تكفي الحرم المكي
shot(19, camMove([360, 600, 1.0], [400, 620, 1.05]), function (u, d, t) {
  var tr = clamp((u - 1.8) / 1.6);
  return quarry(t, { fx: 170, z: { hand: [120, -380] } }) + tag("اليونان", 320, 220, (u - 0.2) / 0.4, BLUE, 32) +
    arrow(520, 620, lerp(520, 760, tr), 620, ORANGE, 4, tr) + tag("الحرم المكي", 470, 1010, (u - 2.0) / 0.4, OLIVE, 28);
});
// 20: بعد ١٥ سنة رجع يشتري للمسجد النبوي
shot(20, camMove([320, 560, 1.0], [360, 600, 1.05]), function (u, d, t) {
  var y = Math.min(15, 1 + Math.floor(clamp(u / 1.6) * 14)), q = clamp((u - 1.9) / 0.5);
  if (q <= 0) return paper() + calPage(320, 500, ar(y), 1, "سنة") + clockF(320, 800, 0.8, u * 6, 1);
  return quarry(t, { fx: 170, blocks: 1, z: { walk: false } }) + calPage(130, 220, ar(15), 1 - q * 0.3, "سنة") + pbub(480, 260, (u - 2.3) / 0.4, card(-120, -110, 240, 200) + dome(0, 40, 1)) + tag("المسجد النبوي", 480, 440, (u - 2.6) / 0.4, OLIVE, 28);
});
// 21: الكمية الباقية كانت محجوزة للسعودية
shot(21, camMove([380, 700, 1.05], [420, 760, 1.2]), function (u, d, t) {
  return quarry(t, { fx: 170, stamp: clamp((u - 0.7) / 0.6), z: { scared: u > 1.0, lean: u > 1.0 ? -6 : 0 } }) + tag("للسعودية", 500, 560, (u - 2.2) / 0.4, OLIVE, 32);
});
