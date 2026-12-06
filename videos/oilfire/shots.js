// طاسة الزيت ولعت: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 3–5 و7–9 و12–13 و17 و22 على رسمة واحدة: قطاع في الطاسة على النار (panSec)، والكاميرا بتتنقل جواه.
// السطور 0–1 و14–16 و18 و20–21 على رسمة واحدة: المطبخ من الجنب (kitchen)، وزيزو واقف قدام البوتاجاز.
var STILL = {};
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", WOOD = "#9a6a3e", WOODL = "#c9a77a",
    OIL = "#e2b648", OILD = "#c99a2e", STEEL = "#4a4d52", STEELL = "#8b9096", WATER = "#6fa6d6", WATERD = "#3f78ad", WALLK = "#efe4cb", TILE = "#e4d6b6", STOVE = "#ece8de", GAS = "#5b8fe0", FOAM = "#fbf8f0",
    SCREEN = "#1f2a33", GLOWG = "#7ee08a", FIRE = "#ff8a3a", FIREY = "#ffd23a", COPPER = "#d08a4a", SMOKE = "#8c867b", BOARD = "#5f8a5a";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function E(cx, cy, rx, ry, fill, sw) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(text, 0, sz * 0.32, sz, "#fff", 800)); }
function check(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')); }
function qMark(x, y, k, t, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function bolt(x, y, s, col) { return G(x, y, s || 1, '<path d="M4 -22 L-12 4 H0 L-4 22 L12 -4 H0 Z" fill="' + (col || FIREY) + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'); }
// لهب بيرعش
function flame(x, y, s, t, k) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = Math.sin(t * 13) * 4, h = 1 + 0.12 * Math.sin(t * 17);
  return G(x, y, s * k, '<circle cx="0" cy="-30" r="70" fill="url(#glowO)"/>' + '<g transform="scale(1 ' + f(h) + ')"><path d="M0 -90 C' + f(18 + w) + ' -60 40 -40 36 -12 C34 10 18 22 0 22 C-18 22 -34 10 -36 -12 C-38 -36 -20 -50 ' + f(-6 + w) + ' -64 C-4 -48 4 -44 10 -50 C12 -66 6 -78 0 -90 Z" fill="' + FIRE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M0 -44 C' + f(10 - w) + ' -30 20 -16 18 -2 C16 12 8 16 0 16 C-8 16 -16 12 -18 -2 C-18 -16 -8 -24 0 -44 Z" fill="' + FIREY + '" stroke="' + INK + '" stroke-width="1.6"/></g>');
}
function smoke(x, y, t, k, n) { var s = ""; if (k <= 0) return s; n = n || 6; for (var i = 0; i < n; i++) { var p = (t * 0.35 + i / n) % 1; s += '<circle cx="' + f(x + Math.sin(t * 1.3 + i * 2) * 26 * p + (hash(i) - 0.5) * 40) + '" cy="' + f(y - p * 220) + '" r="' + f(16 + p * 36) + '" fill="' + SMOKE + '" opacity="' + f((1 - p) * 0.45 * k) + '"/>'; } return s; }
function sparks(x, y, t, k, r) { var s = ""; if (k <= 0) return s; r = r || 30; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + hash(i + Math.floor(t * 12)) * 0.8, r0 = r * 0.3, r1 = r * (0.8 + 0.7 * hash(i * 3 + Math.floor(t * 15))); s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, FIREY, 3.4) + line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1 * 0.7, y + Math.sin(a) * r1 * 0.7, "#fff", 1.6); } return op(k, '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.6) + '" fill="url(#glowW)"/>' + s); }
// موجات حرارة طالعة لفوق
function heatWaves(x, y, w, t, k, n, col) { var s = ""; if (k <= 0) return s; n = n || 3; for (var i = 0; i < n; i++) { var xx = x - w / 2 + w * (i + 0.5) / n, p = (t * 0.6 + i * 0.33) % 1, d = ""; for (var j = 0; j <= 10; j++) d += (j ? " L" : "M") + f(xx + Math.sin(j * 0.9 - t * 6 + i) * 7) + " " + f(y - p * 40 - j * 7); s += '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="' + f((1 - p * 0.6) * k) + '"/>'; } return s; }

function steamCloud(x, y, r, t, k) {   // سحابة بخار
  k = clamp(k == null ? 1 : k); if (k <= 0 || r <= 0) return ""; var s = "";
  for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + t * 0.4, rr = r * (0.42 + 0.12 * hash(i)); s += '<circle cx="' + f(x + Math.cos(a) * r * 0.55) + '" cy="' + f(y + Math.sin(a) * r * 0.45) + '" r="' + f(rr + Math.sin(t * 3 + i) * r * 0.03) + '" fill="#f7f9fb" stroke="#9fb3c4" stroke-width="2.4"/>'; }
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.62) + '" fill="#f7f9fb"/>';
  return op(k, s);
}
function drop(x, y, s, col) { return G(x, y, s || 1, '<path d="M0 -24 C10 -10 16 0 16 8 A16 16 0 0 1 -16 8 C-16 0 -10 -10 0 -24 Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-7 4 q0 8 6 10" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>'); }
function o2(x, y, s) { return G(x, y, s || 1, circle(0, 0, 13, "#cfe2f3", false, 1.6) + T("O₂", 0, 6, 15, WATERD, 800)); }
// ترمومتر: v من 0 لـ1
function therm(x, yb, s, v, col) {
  col = col || ORANGE; var h = 280, g = R(-22, -h, 44, h + 6, BONE, 2.6, 22) + circle(0, 26, 40, col, false, 2.6) + '<rect x="-10" y="' + f(6 - (h - 24) * clamp(v)) + '" width="20" height="' + f((h - 24) * clamp(v) + 20) + '" rx="9" fill="' + col + '"/>';
  for (var i = 0; i <= 7; i++) g += line(22, -h + 30 + i * 32, 34, -h + 30 + i * 32, INK, 2);
  return G(x, yb, s, g);
}
function cup(x, y, s, tilt, full) {   // كوباية مية (الإيد ماسكاها من النص)
  full = full == null ? 1 : full; var g = "";
  if (full > 0) g += '<path d="M-20 ' + f(-26 + 46 * (1 - full)) + ' L-18 26 H18 L20 ' + f(-26 + 46 * (1 - full)) + ' Z" fill="' + WATER + '" opacity=".85"/>';
  g += '<path d="M-24 -40 L-18 30 H18 L24 -40" fill="#dfeef8" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + line(-12, -30, -9, 18, "#fff", 3);
  return G(x, y, s || 1, g, tilt || 0);
}
// كورة نار طالعة من (x,y) لحد السقف (yTop)
function fireball(x, y, k, t, yTop) {
  k = clamp(k); if (k <= 0) return ""; yTop = yTop == null ? 110 : yTop; var h = (y - yTop) * Math.min(1, k * 1.25), s = '<ellipse cx="' + f(x) + '" cy="' + f(y - h * 0.5) + '" rx="' + f(260 * k) + '" ry="' + f(h * 0.7 + 60) + '" fill="url(#glowO)"/>', back = "", front = "";
  for (var i = 0; i < 18; i++) {
    var p = i / 17, cy = y - h * p, r = (30 + 80 * Math.sin(Math.PI * Math.min(1, p * 0.9 + 0.1))) * Math.min(1, k * 1.3) * (0.8 + 0.35 * hash(i)) + 6 * Math.sin(t * 9 + i), cx = x + (hash(i + 4) - 0.5) * 140 * p * k + Math.sin(t * 5 + i) * 8;
    back += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + FIRE + '" stroke="' + INK + '" stroke-width="2.2"/>';
    front += '<circle cx="' + f(cx + 4) + '" cy="' + f(cy + 6) + '" r="' + f(r * 0.58) + '" fill="' + FIREY + '"/>';
  }
  if (k > 0.75) { var sp = (k - 0.75) / 0.25; for (var j = 0; j < 8; j++) { var cx2 = x + (j - 3.5) * 52 * sp, r2 = (40 - Math.abs(j - 3.5) * 4) * sp; back += '<circle cx="' + f(cx2) + '" cy="' + f(yTop + 26) + '" r="' + f(r2) + '" fill="' + FIRE + '" stroke="' + INK + '" stroke-width="2.2"/>'; front += '<circle cx="' + f(cx2) + '" cy="' + f(yTop + 32) + '" r="' + f(r2 * 0.55) + '" fill="' + FIREY + '"/>'; } }
  return s + back + front;
}
function clockF(x, y, s, a, k) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 70, BONE, false, 3) + (function () { var g = ""; for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * 56, Math.sin(q) * 56, Math.cos(q) * 64, Math.sin(q) * 64, INK, 3); } return g; })() +
  '<path d="M0 0 L' + f(Math.sin(a) * 52) + ' ' + f(-Math.cos(a) * 52) + ' A52 52 0 0 0 0 -52 Z" fill="' + BLUE + '" opacity=".35"/>' + line(0, 0, Math.sin(a) * 52, -Math.cos(a) * 52, ORANGE, 5) + line(0, 0, 0, -34, INK, 6) + circle(0, 0, 6, INK, false, 0))); }

// ══ زيزو من الجنب (وشه لليمين): رجله عند (x,y). o: {hand: [dx,dy], hold: fn(hx,hy), lean, flip, walk, scared} ══
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, w = o.walk ? Math.sin(t * (o.run ? 11 : 7)) * (o.run ? 1.9 : 1) : 0, g = "";
  var legs = function (a, col) { return '<path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + E(-8 + a * 30 + 10, -6, 28, 11, "#1e1e22", 2); };
  g += legs(-w, "#33404f") + legs(w, PANTS);
  var hx = (o.hand || [70, -300])[0], hy = (o.hand || [70, -300])[1] + b, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);   // الدراع اللي ورا
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6) + circle(24, -514, 4, INK, false, 0) + line(16, -526, 30, (o.scared ? -530 : -524), INK, 3) + (o.scared ? E(30, -486, 6, 7, "#5a2a22", 1.6) : line(24, -486, 34, -487, INK, 2.4));
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SHIRT + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  if (o.hold) body += o.hold(hx, hy);
  g += '<g transform="rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}

// ══ المطبخ من الجنب: الأرض y = 900، الرخامة y = 640، الطاسة في النص عند x = 430 ══════
var PX = 430, PRIM = 586, FLOOR = 900, TOP = 640, KNOB = [330, 675];
function panSide(x, y, s, t, o) {   // الطاسة من الجنب: (x,y) نص قاعها
  o = o || {}; var g = "";
  g += shape("M-66 -36 L-80 -40 L-162 -46 C-170 -46 -170 -36 -162 -36 L-82 -30 Z", "#2c2c30", false, 2);   // الإيد
  g += shape("M-82 -42 L-66 0 H66 L82 -42 Z", STEEL, true, 2.4) + '<path d="M-78 -36 H78" stroke="' + OIL + '" stroke-width="5"/>';
  return G(x, y, s || 1, g);
}
function lidSide(x, y, s) { return G(x, y, s || 1, shape("M-88 0 C-80 -34 80 -34 88 0 Z", STEELL, true, 2.4) + R(-12, -40, 24, 14, "#2c2c30", 2, 4)); }
function kitchen(t, o) {
  o = o || {}; var s = "";
  s += '<rect x="-700" y="-400" width="2000" height="1400" fill="' + WALLK + '"/><rect x="-700" y="-400" width="2000" height="1400" fill="url(#grid)" opacity=".5"/>';
  s += '<rect x="-700" y="-400" width="2000" height="490" fill="#e2d5b8"/><rect x="-700" y="-400" width="2000" height="490" fill="url(#hatch)"/>' + line(-700, 90, 1300, 90, INK, 3);   // السقف
  // الحوض ناحية الشمال
  s += R(-420, TOP, 300, 260, WOODL, 2.4, 2) + '<rect x="-420" y="' + TOP + '" width="300" height="260" fill="url(#hatch)"/>' + R(-430, TOP - 16, 320, 18, "#ddd8cc", 2.4, 3) + R(-360, TOP - 10, 180, 30, "#b9c3c9", 2, 6) + (function () { var fx = o.faucet || -230, dd = 'M' + (fx - 40) + ' ' + (TOP - 16) + ' V' + (TOP - 110) + ' H' + fx + ' V' + (TOP - 64); return '<path d="' + dd + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#c9ccd2" stroke-width="11" fill="none" stroke-linecap="round"/>'; })() + R(-400, 700, 120, 170, "#d9bb8c", 2, 4) + R(-260, 700, 120, 170, "#d9bb8c", 2, 4);
  // الدواليب اللي فوق
  var cf = o.cabFire || 0;
  for (var c = 0; c < 3; c++) { var cx = 250 + c * 125; s += R(cx, 200, 120, 240, WOODL, 2.4, 3) + '<rect x="' + cx + '" y="200" width="120" height="240" fill="url(#hatch)"/>' + R(cx + 12, 214, 96, 212, "#d7b98c", 1.6, 3) + R(cx + (c % 2 ? 16 : 92), 390, 10, 30, INK, 0, 4); }
  s += R(-420, 200, 300, 240, WOODL, 2.4, 3) + '<rect x="-420" y="200" width="300" height="240" fill="url(#hatch)"/>' + line(-270, 200, -270, 440, INK, 2);
  // البلاط
  for (var r = 0; r < 4; r++) for (var q = 0; q < 6; q++) s += R(250 + q * 62.5, 440 + r * 50, 62.5, 50, TILE, 1, 0);
  // البوتاجاز
  s += R(250, TOP, 375, FLOOR - TOP, STOVE, 2.6, 4) + R(250, TOP, 375, 70, "#ddd8cc", 2.4, 3) + R(280, 730, 315, 150, "#d4cfc4", 2.4, 6) + R(310, 760, 255, 70, "#3a3d44", 2, 6) + '<rect x="310" y="760" width="255" height="70" fill="url(#hatchW)"/>' + R(330, 742, 215, 10, "#9a9a9a", 1.6, 5);
  var ka = o.knob || 0;
  [[KNOB[0], ka], [410, 0], [490, 0], [570, 0]].forEach(function (k) { s += circle(k[0], KNOB[1], 17, "#2c2c30", false, 2) + line(k[0], KNOB[1], k[0] + Math.sin(k[1]) * 14, KNOB[1] - Math.cos(k[1]) * 14, "#fff", 4); });
  s += R(330, TOP - 14, 200, 14, "#2c2c30", 2, 2);   // الشبكة
  if (o.burner !== false) for (var bi = 0; bi < 6; bi++) s += G(360 + bi * 28, TOP - 14, 0.9 + 0.15 * Math.sin(t * 20 + bi), '<path d="M0 0 C-6 -6 -4 -14 0 -20 C4 -14 6 -6 0 0 Z" fill="' + GAS + '" stroke="' + INK + '" stroke-width="1.2"/>');
  // الطاسة
  if (!o.noPan) {
    s += panSide(PX, TOP - 14, 1, t);
    if (o.smoke) s += smoke(PX, PRIM - 20, t, o.smoke, 7);
    if (o.foam) s += op(o.foam, (function () { var g = ""; for (var i = 0; i < 14; i++) g += circle(PX - 72 + i * 11, PRIM - 4 - 8 * Math.abs(Math.sin(i * 1.7 + t * 2)), 9, FOAM, false, 1.4); return g; })());
    var fr = o.fire || 0; if (fr > 0) s += flame(PX - 48, PRIM, 0.55 * fr, t + 1.3) + flame(PX + 48, PRIM, 0.6 * fr, t + 2.1) + flame(PX, PRIM, 0.85 * fr, t);
    if (o.lid != null) { var lk = ease(o.lid); s += lidSide(lerp(PX - 330, PX, lk), lerp(PRIM - 30, PRIM, lk), 1); }
  }
  if (cf > 0) { s += flame(300, 440, 0.6 * cf, t + 0.5) + flame(420, 440, 0.7 * cf, t + 1.7) + flame(545, 440, 0.6 * cf, t + 2.6) + smoke(420, 200, t, cf, 6); }
  if (o.ball) s += fireball(PX, PRIM, o.ball, t, 96);
  s += '<rect x="-700" y="' + FLOOR + '" width="2000" height="400" fill="#c9b18e"/><rect x="-700" y="' + FLOOR + '" width="2000" height="400" fill="url(#hatch)"/>' + line(-700, FLOOR, 1300, FLOOR, INK, 3);
  if (o.zizo !== false) s += zizo(o.zx == null ? 150 : o.zx, FLOOR, 1, t, o.z || {});
  if (o.spill) s += o.spill;
  return s;
}

// ══ قطاع في الطاسة على النار: الزيت من y = OY لـ770 ═════════════════════
var OY = 600;
function xl(y) { return 84 + 34 * (y - 500) / 270; }
function xr(y) { return 556 - 34 * (y - 500) / 270; }
// o: {temp, v, fire, smoke, drop: [x,y], steam: [x,y,r], spray: k, burn: k, lid: k, foam: k, heat: k, chips, o2, therm}
function panSec(t, o) {
  o = o || {}; var s = paper(), oy = OY;
  // البوتاجاز تحت
  s += R(100, 840, 440, 40, "#2c2c30", 2.4, 4) + R(60, 880, 520, 200, STOVE, 2.6, 4) + R(60, 880, 520, 26, "#ddd8cc", 2, 3);
  if (o.burner !== false) for (var i = 0; i < 10; i++) s += G(140 + i * 40, 840, 1.6 + 0.3 * Math.sin(t * 18 + i * 1.7), '<path d="M0 0 C-7 -8 -5 -18 0 -26 C5 -18 7 -8 0 0 Z" fill="' + GAS + '" stroke="' + INK + '" stroke-width="1.2"/>');
  s += R(110, 792, 420, 10, "#2c2c30", 0, 2);
  // الزيت
  var d = "M" + f(xl(oy)) + " " + oy;
  for (var x = xl(oy); x <= xr(oy); x += 12) d += " L" + f(x) + " " + f(oy + Math.sin(x / 30 + t * 3) * 3);
  d += " L" + f(xr(oy)) + " " + oy + " L522 770 L118 770 Z";
  s += '<path d="' + d + '" fill="' + OIL + '"/><path d="' + d + '" fill="url(#hatch)" opacity=".6"/>';
  var ht = o.heat || 0; if (ht > 0) s += op(ht, '<rect x="118" y="700" width="404" height="70" fill="url(#glowO)"/>' + R(118, 762, 404, 8, ORANGE, 0, 2));
  // فقاعات القلي
  var bub = o.bub == null ? 1 : o.bub;
  for (var j = 0; j < 16 * bub; j++) { var p = (t * 0.6 + hash(j)) % 1; s += circle(140 + hash(j + 5) * 360, 760 - p * (760 - oy - 8), 3 + 4 * hash(j + 2), "#f6dc8a", false, 1.2); }
  if (o.chips) for (var c = 0; c < 5; c++) s += G(170 + c * 70, oy + 30 + 8 * Math.sin(t * 2 + c), 1, R(-26, -9, 52, 18, "#f2d27a", 2, 5), -20 + c * 9);
  if (o.drop) s += drop(o.drop[0], o.drop[1], 1.2);
  if (o.steam) s += '<circle cx="' + f(o.steam[0]) + '" cy="' + f(o.steam[1]) + '" r="' + f(o.steam[2]) + '" fill="#f7f9fb" stroke="#7e9ab3" stroke-width="3"/>' + circle(o.steam[0] - o.steam[2] * 0.35, o.steam[1] - o.steam[2] * 0.35, o.steam[2] * 0.18, "#fff", false, 0);
  // الطاسة
  s += shape("M60 500 L95 792 L545 792 L580 500 L556 500 L522 770 L118 770 L84 500 Z", STEEL, true, 2.6) + '<path d="M60 500 L84 500 M556 500 L580 500" stroke="' + INK + '" stroke-width="2.6"/>';
  s += shape("M60 505 L-60 520 C-74 522 -74 540 -60 540 L66 528 Z", "#2c2c30", false, 2);
  if (o.foam) { var fk = ease(o.foam); for (var q = 0; q < 34; q++) s += circle(xl(oy) + 8 + q * ((xr(oy) - xl(oy) - 16) / 33), oy - 4 - 14 * fk * hash(q) , (7 + 8 * hash(q + 3)) * fk, FOAM, false, 1.4); if (fk > 0.2) s += R(xl(oy) + 4, oy - 10 * fk, xr(oy) - xl(oy) - 8, 16 * fk, FOAM, 0, 4); }
  if (o.smoke) s += smoke(220, oy - 20, t, o.smoke, 6) + smoke(420, oy - 20, t + 1.4, o.smoke, 6);
  var fi = o.fire || 0; if (fi > 0) for (var k = 0; k < 5; k++) s += flame(150 + k * 85, oy - 8, (0.75 + 0.25 * hash(k)) * fi, t + k * 0.7);
  if (o.spray) {   // الزيت المولّع بيطير نقط
    for (var n = 0; n < 22; n++) { var ph = clamp(o.spray * 1.4 - hash(n) * 0.4), vx = (hash(n + 1) - 0.5) * 420, vy = 640 + 360 * hash(n + 2), px = 320 + vx * ph * 0.9, py = oy - vy * ph + 260 * ph * ph, r = 6 + 6 * hash(n + 3);
      if (ph <= 0) continue; s += (o.burn ? flame(px, py, 0.16 + 0.22 * o.burn, t + n, 1) : "") + circle(px, py, r, ORANGE, false, 1.6); }
  }
  if (o.lid != null) { var lk = ease(o.lid); s += G(lerp(-560, 0, lk), lerp(-60, 0, lk), 1, shape("M50 500 C70 380 570 380 590 500 Z", STEELL, true, 2.6) + R(300, 376, 40, 22, "#2c2c30", 2, 5)); }
  if (o.o2) for (var m = 0; m < 8; m++) { var ox = 40 + hash(m) * 560, oy2 = 120 + hash(m + 4) * 260 + Math.sin(t * 2 + m) * 12; s += o2(ox + Math.sin(t + m) * 10, oy2, 1.1); }
  if (o.therm != null) s += therm(588, 440, 0.62, o.therm, o.tcol || ORANGE) + nb(o.temp, 520, 140, 1, 22);
  return s;
}

// ══ المشاهد ═══════════════════════════════════════════════════
// 0: الطاسة ولعت، وزيزو بيجري على الحوض يجيب كوباية مية
function run0(u) { return lerp(170, -96, ease(u / 1.9)); }
shot(0, function (u, d) { var zx = run0(u); return [Math.min(300, zx + 140), 560, lerp(1.0, 0.92, clamp(u / d))]; }, function (u, d, t) {
  var zx = run0(u), stop = u > 1.9, fl = clamp((u - 2.1) / (d - 2.4));
  var stream = stop ? '<path d="M-200 578 V' + f(600 + 40 * (1 - fl)) + '" stroke="' + WATER + '" stroke-width="7" stroke-linecap="round" opacity=".85"/>' : "";
  var trail = ""; if (!stop) for (var i = 0; i < 3; i++) trail += line(zx + 60 + i * 18, 620 + i * 50, zx + 120 + i * 30, 620 + i * 50, INK, 3, ' opacity=".4"');
  return kitchen(t, { fire: 0.7 + 0.1 * Math.sin(t * 3), smoke: 0.4, faucet: -200, z: { flip: true, walk: stop ? 0 : 1, run: 1, lean: stop ? 0 : 12, hand: stop ? [100, -300] : [50 + 45 * Math.sin(t * 11), -330 + 20 * Math.cos(t * 11)], hold: stop ? function (x, y) { return cup(x + 4, y - 12, 1.1, 0, fl); } : null }, zx: zx }) +
    stream + trail + qMark(-90, 280, (u - (d - 1.2)) / 0.5, t);
});
// 1: زيزو بيرمي المية على النار برمية واحدة، والنار بتنفجر كورة للسقف
shot(1, camMove([320, 540, 1.05], [320, 500, 0.95]), function (u, d, t) {
  var wind = ease(u / 0.35), sw = ease((u - 0.35) / 0.3), ball = ease((u - 1.0) / 1.3), back = ease((u - 1.0) / 0.4);
  var hx = lerp(lerp(70, 20, wind), 150, sw), hy = lerp(lerp(-330, -300, wind), -380, sw), tilt = lerp(lerp(0, -25, wind), 115, sw);
  if (back > 0) { hx = lerp(hx, 40, back); hy = lerp(hy, -470, back); }
  var full = 1 - ease((u - 0.45) / 0.35), w = "", P0 = [90 + 150 + 26, 900 - 380 - 22], P1 = [PX, PRIM - 4], pr = (u - 0.45) / 0.5;
  for (var i = 0; i < 12; i++) { var q = clamp(pr - i * 0.045); if (q <= 0 || q >= 1 || pr - i * 0.045 > 1) continue;
    var x = lerp(P0[0], P1[0], q), y = lerp(P0[1], P1[1], q) - 70 * 4 * q * (1 - q); w += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(11 - i * 0.5) + '" ry="' + f(8 - i * 0.3) + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6" transform="rotate(' + f(lerp(-30, 40, q)) + ' ' + f(x) + ' ' + f(y) + ')"/>'; }
  var hit = u > 0.92 && u < 1.25 ? sparks(PX, PRIM - 10, t, 1, 70) : "";
  return kitchen(t, { fire: 0.7 * (1 - ball * 0.4), ball: ball, zx: 90, z: { hand: [hx, hy], lean: lerp(lerp(0, -6, wind), 8, sw) - 18 * back, scared: back > 0.3, hold: function (x, y) { return cup(x + 4, y - 12, 1.1, tilt, full); } } }) +
    w + hit + tag("اوعى!", 470, 160, (u - 1.4) / 0.4, ORANGE, 40) + crossMark(90 + 40, 900 - 480, 0.9, (u - (d - 1.0)) / 0.4);
});
// 2: المية بتطفي النار... إزاي تولّعها أكتر؟
shot(2, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var a = pbub(170, 520, (u - 0.1) / 0.5, card(-120, -170, 240, 300) + cup(0, -20, 2.2, 0) + T("مية", 0, 110, 32, BLUE, 900));
  var b = pbub(470, 520, (u - 0.8) / 0.5, card(-120, -170, 240, 300) + flame(0, 20, 1.4, t) + T("نار", 0, 110, 32, ORANGE, 900));
  return paper() + a + b + T("+", 320, 540, 64, INK, 900) + qMark(320, 300, (u - 1.6) / 0.5, t, 1.1) + op(ease((u - 2.4) / 0.4), fireball(320, 900, 0.35 + 0.05 * Math.sin(t * 4), t, 760));
});
// 3: الزيت وهو بيقلي حوالي ١٨٠ درجة
shot(3, camMove([320, 600, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var v = counter(u, 0.2, d - 0.4, 40, 180);
  return panSec(t, { chips: 1, therm: v / 360, temp: ar(v) + " درجة", tcol: "#d9773f" }) + label(200, 690, 120, 470, "زيت", OLIVE, ease((u - 0.4) / 0.6));
});
// 4: نسيته على النار: دخان
shot(4, camMove([320, 560, 1.0], [320, 480, 0.95]), function (u, d, t) {
  var v = counter(u, 0, d, 180, 260);
  return panSec(t, { smoke: ease((u - 0.3) / 1.0), therm: v / 360, temp: ar(v) + " درجة" }) + label(260, 420, 130, 200, "دخان", INK, ease((u - 1.0) / 0.6));
});
// 5: بعد ٣٠٠ درجة بيولّع لوحده، من غير كبريت
shot(5, camMove([320, 540, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var v = counter(u, 0, 1.4, 260, 320), fi = ease((u - 1.3) / 0.6);
  var match = G(0, 0, 1, R(-50, -6, 100, 12, "#e0c08a", 1.8, 3) + circle(56, 0, 12, ORANGE, false, 1.8));
  return panSec(t, { smoke: 1 - fi * 0.5, fire: fi, therm: v / 360, temp: ar(v) + " درجة" }) + inset(130, 230, 90, match + crossMark(0, 0, 1.1, (u - 2.4) / 0.4), (u - 2.0) / 0.5) + nb("لوحده!", 330, 260, (u - 1.6) / 0.4, 24);
});
// 6: المية بتغلي عند ١٠٠ بس
shot(6, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  return paper() + therm(200, 740, 1.4, 320 / 360 + 0.01 * Math.sin(t * 5), ORANGE) + T("زيت", 200, 880, 34, ORANGE, 900) + nb("٣٢٠ درجة", 200, 290, (u - 0.1) / 0.4, 26) +
    therm(450, 740, 1.4, ease((u - 0.4) / 1.0) * 100 / 360, BLUE) + T("مية", 450, 880, 34, BLUE, 900) + nb("١٠٠ درجة", 450, 290, (u - 1.2) / 0.4, 26);
});
// 7: المية أتقل من الزيت: بتغطس لتحت
shot(7, camMove([320, 500, 0.95], [320, 560, 1.02]), function (u, d, t) {
  var k = ease((u - 0.4) / (d - 1.0)), y = k < 0.3 ? lerp(140, OY, k / 0.3) : lerp(OY, 740, (k - 0.3) / 0.7);
  return panSec(t, { fire: 0.8, drop: [320, y] }) + label(336, y, 480, y - 120, "مية", BLUE, ease((u - 0.3) / 0.5)) + op(ease((u - 1.6) / 0.4), arrow(470, 640, 470, 750, BLUE, 6, ease((u - 1.6) / 0.6)) + T("أتقل", 470, 620, 30, BLUE, 900));
});
// 8: بتلمس القاع السخن، والزيت المولّع محاوطها
shot(8, camMove([320, 640, 1.2], [320, 690, 1.6]), function (u, d, t) {
  var s = panSec(t, { fire: 0.8, drop: [320, 744], heat: ease((u - 0.3) / 0.8), bub: 0.4 }), a = "";
  for (var i = 0; i < 6; i++) { var q = i / 6 * 6.283 + 0.5, p = ((t * 0.8 + i / 6) % 1); if (Math.sin(q) > 0.6) continue; a += arrow(320 + Math.cos(q) * lerp(110, 40, p), 744 + Math.sin(q) * lerp(80, 30, p) , 320 + Math.cos(q) * lerp(80, 26, p), 744 + Math.sin(q) * lerp(58, 20, p), ORANGE, 4, 1); }
  return s + op(ease((u - 1.2) / 0.5), a) + label(300, 766, 360, 880, "قاع سخن", ORANGE, ease((u - 0.5) / 0.6), 18);
});
// 9: بتتحول لبخار في جزء من الثانية
shot(9, camMove([320, 690, 1.5], [320, 640, 1.2]), function (u, d, t) {
  var k = ease((u - 0.4) / 0.35);
  return panSec(t, { fire: 0.8, heat: 1, bub: 0.4, drop: k < 0.2 ? [320, 744] : null, steam: k > 0 ? [320, 744 - 20 * k, 10 + 70 * k] : null }) + sparks(320, 740, t, k > 0 && k < 1 ? 1 : 0, 60) + nb("في لحظة!", 320, 560, (u - 0.9) / 0.4, 22);
});
// 10: البخار بياخد مساحة أكبر ١٧٠٠ مرة
shot(10, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var n = counter(u, 0.8, d - 1.0, 1, 1700), r = lerp(14, 200, ease((u - 0.8) / (d - 1.6)));
  return paper() + drop(130, 760, 1.4) + T("مية", 130, 840, 30, BLUE, 900) + arrow(180, 740, 250, 700, INK, 4, ease((u - 0.4) / 0.4)) + steamCloud(370, 560, r, t, 1) + T("بخار", 370, 870, 30, GREY, 900) +
    nb("×" + ar(n), 320, 170, (u - 0.7) / 0.4, 30);
});
// 11: كوباية واحدة = ٤٠٠ لتر بخار
shot(11, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var fl = ease((u - 1.0) / (d - 2.0)), n = counter(u, 1.0, d - 1.0, 0, 400), W = 300, x0 = 250, y0 = 820, g = "";
  g += '<path d="M' + x0 + ' ' + y0 + ' l60 -40 h' + W + ' l-60 40 Z" fill="#e8e2d2" stroke="' + INK + '" stroke-width="2.4"/>';
  g += R(x0, y0 - W * fl, W, W * fl, "#eef3f7", 0) + steamCloud(x0 + W / 2, y0 - W * fl + 30, 70 * fl, t, fl) + '<rect x="' + x0 + '" y="' + f(y0 - W) + '" width="' + W + '" height="' + W + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M' + x0 + ' ' + (y0 - W) + ' l60 -40 h' + W + ' l-60 40 M' + (x0 + W) + ' ' + y0 + ' l60 -40 v' + (-W) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return paper() + cup(120, 760, 1.6, 0) + T("كوباية", 120, 860, 28, OLIVE, 900) + arrow(160, 680, 235, 640, INK, 4, ease((u - 0.5) / 0.4)) + g + nb(ar(n) + " لتر", 430, 320, (u - 0.9) / 0.4, 28);
});
// 12: البخار بيطلع بقوة ويشيل الزيت نقط
shot(12, camMove([320, 640, 1.05], [320, 440, 0.88]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8), sy = lerp(730, OY - 20, k), sp = ease((u - 0.9) / (d - 1.2));
  return panSec(t, { fire: 0.8 * (1 - sp * 0.4), heat: 0.6, steam: k < 1 ? [320, sy, 70 + 30 * k] : null, spray: sp }) + (k >= 1 ? steamCloud(320, lerp(OY - 40, 150, sp), 90 + 60 * sp, t, 1 - sp * 0.5) : "") + op(ease((u - 0.6) / 0.4), arrow(560, 560, 560, 330, ORANGE, 6, ease((u - 0.6) / 0.6))) +
    label(400, 300, 470, 190, "نقط زيت", ORANGE, ease((u - 1.6) / 0.6));
});
// 13: كل نقطة حواليها أكسجين، فيولّعوا مرة واحدة
shot(13, camMove([320, 380, 1.3], [320, 400, 1.1]), function (u, d, t) {
  var b = ease((u - (d - 1.6)) / 0.4), g = "";
  for (var i = 0; i < 7; i++) { var x = 120 + (i % 4) * 130 + (i > 3 ? 65 : 0), y = 280 + (i > 3 ? 180 : 0) + Math.sin(t * 2 + i) * 10;
    g += (b > 0 ? flame(x, y + 10, 0.55 * b, t + i, 1) : "") + circle(x, y, 18, ORANGE, false, 2);
    for (var j = 0; j < 4; j++) { var a = j / 4 * 6.283 + t * 0.8 + i; g += op(ease((u - 0.6 - i * 0.12) / 0.4) * (1 - b), o2(x + Math.cos(a) * 52, y + Math.sin(a) * 52, 0.9)); } }
  return panSec(t, { fire: 0.8, bub: 0.5 }) + '<rect x="-400" y="-300" width="1500" height="900" fill="' + PAPER + '" opacity=".55"/>' + g + label(185, 228, 250, 140, "أكسجين", BLUE, ease((u - 1.0) / 0.5), 18) + nb("مرة واحدة!", 320, 620, (u - (d - 1.2)) / 0.4, 22);
});
// 14: كورة نار توصل للسقف والدواليب وهدومك
shot(14, camMove([300, 480, 0.92], [300, 460, 0.86]), function (u, d, t) {
  var ball = ease(u / 1.0);
  return kitchen(t, { fire: 0.6, ball: 0.85 + 0.15 * ball, cabFire: ease((u - 1.4) / 0.6), z: { hand: [40, -400], lean: -10, scared: true } }) + flame(186, 520, 0.3, t + 3, ease((u - 2.6) / 0.4)) +
    label(420, 300, 500, 160, "الدواليب", ORANGE, ease((u - 1.6) / 0.6), 18) + label(186, 500, 40, 300, "هدومك", ORANGE, ease((u - 2.8) / 0.6), 18);
});
// 15: أول حاجة: اقفل البوتاجاز من غير ما تقرب
shot(15, camMove([300, 560, 1.0], [320, 640, 1.5]), function (u, d, t) {
  var k = ease((u - 1.6) / 0.8), off = u > 2.3;
  return kitchen(t, { fire: 0.75, burner: !off, knob: k * 1.6, zx: 170, z: { hand: [KNOB[0] - 170 - 14, KNOB[1] - FLOOR] , lean: 8 } }) + label(KNOB[0], KNOB[1] + 18, 260, 830, "اقفل", OLIVE, ease((u - 2.0) / 0.6), 18) + check(500, 790, (u - 3.0) / 0.4, 0.6);
});
// 16: غطّي الطاسة بغطا معدن، من الجنب مش من فوق
shot(16, camMove([340, 560, 1.15], [380, 560, 1.3]), function (u, d, t) {
  var k = ease((u - 0.5) / 1.6), lx = lerp(PX - 330, PX, k);
  return kitchen(t, { fire: 0.75 * (1 - 0.6 * k), burner: false, knob: 1.6, z: { hand: [lx - 150 - 96, PRIM - 20 - FLOOR + 4 * (1 - k)] }, lid: k }) +
    op(ease((u - 2.0) / 0.4), arrow(PX, 300, PX, 470, ORANGE, 5, 1) + crossMark(PX + 70, 380, 0.6, (u - 2.2) / 0.4)) + op(ease((u - 1.0) / 0.4), arrow(200, 470, 330, 520, OLIVE, 5, 1)) + check(220, 400, (u - 2.6) / 0.4, 0.6);
});
// 17: النار بتتخنق: مفيش أكسجين
shot(17, camMove([320, 520, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var fi = 1 - ease((u - 0.6) / 1.4);
  return panSec(t, { fire: 0.8 * fi, smoke: 0.4, lid: 1, o2: 1, burner: false }) + nb("مفيش أكسجين", 320, 960, (u - 1.4) / 0.4, 24);
});
// 18: سيب الغطا نص ساعة، لو شلته بدري ممكن يولّع تاني
shot(18, camMove([360, 520, 1.1], [380, 520, 1.15]), function (u, d, t) {
  var a = ease((u - 0.3) / 1.8) * Math.PI;
  var early = G(0, 0, 0.85, '<rect x="-150" y="-150" width="300" height="300" fill="' + WALLK + '"/>' + panSide(0, 60, 1, t) + lidSide(-30, -10, 1) + flame(10, 14, 0.55, t, 1));
  return kitchen(t, { burner: false, knob: 1.6, lid: 1, zizo: false }) + clockF(450, 300, 1.2, a, (u - 0.1) / 0.5) + nb("٣٠ دقيقة", 450, 450, (u - 1.0) / 0.4, 22) +
    inset(160, 760, 120, early + crossMark(70, -70, 0.7, (u - (d - 1.4)) / 0.4), (u - (d - 2.4)) / 0.5);
});
// 19: البيكنج صودا ✓ والدقيق ✗
shot(19, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var p = ease((u - 0.6) / 1.2), pw = "";
  for (var i = 0; i < 14 * p; i++) { var q = (t * 1.2 + hash(i)) % 1; pw += circle(-6 + hash(i + 3) * 30 + q * 4, -40 + q * 120, 3.5, "#fff", false, 1); }
  var a = card(-130, -230, 260, 420) + G(10, -110, 1, '<g transform="rotate(' + f(-40 * p) + ')">' + R(-40, -50, 80, 100, "#f2a03d", 2.4, 4) + T("صودا", 0, 8, 22, INK, 900) + '</g>') + pw + flame(0, 120, 0.7 * (1 - ease((u - 1.6) / 1.4)), t) + T("بيكنج صودا", 0, 225, 28, OLIVE, 900);
  var fb = ease((u - 3.4) / 0.5);
  var b = card(-130, -230, 260, 420) + shape("M-50 -170 L50 -170 L60 -40 C60 -20 -60 -20 -60 -40 Z", "#f4efe2", true, 2.4) + T("دقيق", 0, -88, 26, INK, 900) + flame(0, 120, 0.6, t) + (fb > 0 ? fireball(0, 130, 0.35 * fb, t, -40) : "") + T("دقيق", 0, 225, 28, ORANGE, 900);
  return paper() + G(170, 520, 1, a) + check(170, 300, (u - 2.6) / 0.4, 0.8) + pbub(470, 520, (u - 3.0) / 0.4, b) + crossMark(470, 300, 1, (u - 3.9) / 0.4);
});
// 20: ماتجريش بالطاسة على الحوض
shot(20, camMove([260, 560, 1.0], [80, 560, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / (d - 1.2)), zx = lerp(330, 0, k), sp = "";
  for (var i = 0; i < 6; i++) { var q = (t * 1.6 + i / 6) % 1, x0 = zx - 110 + i * 6 + k * 40 * q; sp += circle(x0 + q * 30, PRIM + 10 + q * (FLOOR - PRIM - 10), 6, ORANGE, false, 1.4) + flame(x0 + q * 30, PRIM + q * (FLOOR - PRIM), 0.15, t + i, 1); }
  var carry = function (x, y) { return G(x + 115, y + 40, 1, panSide(0, 0, 1, t) + flame(0, -40, 0.45, t, 1), Math.sin(t * 7) * 6); };
  return kitchen(t, { noPan: true, burner: false, knob: 1.6, zx: zx + 170, z: { flip: true, walk: 1, hand: [110, -330], hold: carry } }) + sp.replace(/x0/g, "") +
    puddle(zx - 60, FLOOR, k) + crossMark(-220, 400, 1.3, (u - (d - 1.4)) / 0.4);
});
function puddle(x, y, k) { return k <= 0 ? "" : E(x, y + 4, 140 * k + 20, 10, OIL, 1.6) + flame(x - 40, y + 4, 0.25 * k, k * 30, 1) + flame(x + 50, y + 4, 0.2 * k, k * 40, 1); }
// 21: طفاية مطبخ مخصوص بترش سائل
shot(21, camMove([340, 560, 1.15], [380, 560, 1.25]), function (u, d, t) {
  var sp = ease((u - 0.8) / 0.5), mist = "";
  if (sp > 0) for (var i = 0; i < 26; i++) { var q = (t * 1.4 + hash(i)) % 1; mist += circle(lerp(300, PX + (hash(i + 2) - 0.5) * 150, q), lerp(460, PRIM - 10, q) + (hash(i + 6) - 0.5) * 40 * q, 4 + 6 * q, "#e8f1f7", false, 1.2); }
  var ext = function (x, y) { return G(x - 20, y + 40, 1, R(-26, -80, 52, 160, "#c9ccd2", 2.6, 18) + '<rect x="-26" y="-80" width="52" height="160" fill="url(#hatch)"/>' + R(-18, -20, 36, 46, BONE, 1.6, 3) + T("K", 0, 14, 30, ORANGE, 900) + R(-10, -100, 20, 22, "#2c2c30", 2, 3) + '<path d="M8 -96 C60 -120 100 -150 130 -130" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/>'); };
  return kitchen(t, { fire: 0.75 * (1 - ease((u - 1.6) / 1.4)), burner: false, knob: 1.6, foam: ease((u - 1.8) / 1.2), z: { hand: [80, -330], hold: ext } }) + op(sp, mist) + label(140, 560, 300, 250, "طفاية مطبخ", OLIVE, ease((u - 0.3) / 0.6), 18);
});
// 22: السائل بيحوّل وش الزيت لصابون بيقفل عليه
shot(22, camMove([320, 600, 1.15], [320, 600, 1.35]), function (u, d, t) {
  var fk = ease((u - 0.3) / 1.6);
  return panSec(t, { fire: 0.8 * (1 - fk), smoke: 0.3 * fk, foam: fk, bub: 0.5, burner: false }) + label(420, OY - 12, 470, 430, "صابون", BLUE, ease((u - 1.4) / 0.6)) + check(320, 340, (u - (d - 1.0)) / 0.4, 0.9);
});
