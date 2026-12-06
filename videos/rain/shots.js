// إزاي السما بتمطر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–9 و11–13 و15–16 و19 على رسمة واحدة: دورة المية (cycle): بحر، شمس، جبل، سحابة، والكاميرا بتتنقل جواها.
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

// ══ رسمة الدورة المشتركة: بحر شمال، جبل يمين، الشمس فوق البحر، والسحابة فوق الجبل ══
var SEA = 820, CX = 440, CY = 290, CW = 380, KM = 120;   // KM = وحدات لكل كيلومتر (من سطح البحر)
var SKY = "#e4ebe6", LAND = "#c2ae80", GRASS = "#8fa060", ROCK = "#a99877", SEAC = "#7fb0d6", SEAD = "#4f86b8", VAP = "#8fb7d4", ICE = "#cfe6f5", WARM = "#f3b27a", SOIL = "#8a6a48", SOILW = "#6b4f36", BACT = "#7aa35a";
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
function skyBg() { return '<rect x="-700" y="-700" width="2040" height="2400" fill="' + SKY + '"/><rect x="-700" y="-700" width="2040" height="2400" fill="url(#grid)" opacity=".55"/>'; }
function seaPath(t, y0, x0, x1) { var d = "M" + x0 + " 1400 L" + x0 + " " + y0; for (var x = x0; x <= x1; x += 12) d += " L" + x + " " + f(y0 + Math.sin(x / 34 - t * 2.4) * 6 + Math.sin(x / 13 + t * 3.1) * 2); return d + " L" + x1 + " 1400 Z"; }
function landPath() { return "M300 1400 L300 " + (SEA + 30) + " Q330 " + (SEA - 6) + " 380 " + (SEA - 22) + " L450 690 L520 " + 540 + " L560 600 L610 560 L700 690 L800 640 L1100 760 L1100 1400 Z"; }
// سحابة: دواير بخط برا بس (رسمتين: الخط وبعدين المالي)
function cloud(x, y, w, t, k, o) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; o = o || {}; var n = 7, c = [], s1 = "", s2 = "", fill = o.fill || "#fbfcfd";
  for (var i = 0; i < n; i++) { var p = i / (n - 1), cx = (p - 0.5) * w * 0.78, cy = -Math.sin(p * Math.PI) * w * 0.16 + (i % 2 ? -8 : 6), r = w * (0.12 + 0.1 * Math.sin(p * Math.PI)) + Math.sin(t * 1.6 + i) * 2.5; c.push([cx, cy, r]); }
  c.push([0, -w * 0.12, w * 0.24]);
  c.forEach(function (q) { s1 += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(q[2]) + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="5"/>'; s2 += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(q[2]) + '" fill="' + fill + '"/>'; });
  var bw = w * 0.86, bh = w * 0.11;
  s1 += '<rect x="' + f(-bw / 2) + '" y="' + f(-4) + '" width="' + f(bw) + '" height="' + f(bh) + '" rx="' + f(bh / 2) + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="5"/>';
  s2 += '<rect x="' + f(-bw / 2) + '" y="' + f(-4) + '" width="' + f(bw) + '" height="' + f(bh) + '" rx="' + f(bh / 2) + '" fill="' + fill + '"/>';
  var shade = '<g opacity=".5">' + '<rect x="' + f(-bw / 2) + '" y="' + f(bh * 0.2) + '" width="' + f(bw) + '" height="' + f(bh * 0.7) + '" rx="' + f(bh / 3) + '" fill="' + (o.dark ? "#a9b4bf" : "#dfe6ec") + '"/></g>';
  var icy = o.icy ? '<g opacity="' + f(o.icy) + '">' + c.filter(function (q) { return q[1] < -w * 0.1; }).map(function (q) { return '<circle cx="' + f(q[0]) + '" cy="' + f(q[1] - 6) + '" r="' + f(q[2] * 0.8) + '" fill="' + ICE + '"/>'; }).join("") + '</g>' : "";
  return G(x, y, 0.3 + 0.7 * ease(k), '<g opacity="' + f(clamp(k * 2)) + '">' + s1 + s2 + shade + icy + '</g>');
}
// مطر نازل من (x0..x1, yT) لـyB
function rain(t, x0, x1, yT, yB, k, n, col) {
  var s = ""; if (k <= 0) return s; n = n || 26;
  for (var i = 0; i < n; i++) { var p = (t * 1.3 + hash(i)) % 1, x = x0 + hash(i + 9) * (x1 - x0) - p * 16, y = yT + p * (yB - yT); s += line(x, y, x - 5, y + 22, col || SEAD, 3.2, ' opacity="' + f(k * (0.9 - 0.4 * p)) + '"'); }
  return s;
}
// خيوط بخار طالعة من البحر وبتميل ناحية الجبل
function vapor(t, k, x0, x1, top) {
  var s = ""; if (k <= 0) return s; x0 = x0 == null ? -60 : x0; x1 = x1 == null ? 290 : x1; top = top == null ? 380 : top;
  for (var i = 0; i < 12; i++) {
    var p = (t * 0.22 + hash(i)) % 1, bx = x0 + hash(i + 4) * (x1 - x0), y = SEA - 10 - p * (SEA - top), x = bx + p * p * 140, d = "";
    for (var j = 0; j <= 8; j++) d += (j ? " L" : "M") + f(x + Math.sin(j * 1.1 - t * 4 + i) * 6) + " " + f(y + j * 7);
    s += '<path d="' + d + '" stroke="' + VAP + '" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-dasharray="4 6" opacity="' + f(k * Math.sin(p * Math.PI) * 0.9) + '"/>';
  }
  return s;
}
// النهر من الجبل للبحر، والمية ماشية فيه
function river(t, k) {
  if (k <= 0) return ""; var d = "M600 600 C580 660 640 700 560 740 C480 780 420 760 330 " + (SEA + 2);
  return op(k, '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + SEAC + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#e8f2fa" stroke-width="3" fill="none" stroke-dasharray="10 22" stroke-dashoffset="' + f(-t * 50) + '"/>');
}
// المسطرة: الارتفاع بالكيلومتر والحرارة
function ruler(x, k, hi) {
  if (k <= 0) return ""; var s = line(x, SEA, x, SEA - 4.6 * KM, INK, 3);
  for (var i = 0; i <= 4; i++) { var y = SEA - i * KM, on = hi != null && Math.abs(hi - i) < 0.5; s += line(x - 10, y, x + 10, y, INK, 3) + T(ar(i) + " كم", x + 20, y - 8, 28, GREY, 800, "start") + T(ar(String(25 - i * 6.5).replace(".", "٫")) + "°", x + 20, y + 28, 30, on ? ORANGE : BLUE, 800, "start"); }
  return op(k, s);
}
function sunRays(x, y, t, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 3; i++) s += waveRay(x + 20 + i * 30, y + 55, 70 + i * 90, SEA - 30, t + i * 0.3, ORANGE, 3.5, 30, k, 2.4); return '<g opacity=".75">' + s + '</g>'; }
function cycle(t, o) {
  o = o || {}; var s = skyBg();
  if (o.warm) s += op(o.warm, '<rect x="-700" y="560" width="2040" height="120" fill="' + WARM + '" opacity=".45"/><rect x="-700" y="560" width="2040" height="120" fill="url(#hatch)"/>' + line(-700, 560, 1340, 560, ORANGE, 2, ' stroke-dasharray="10 8"') + line(-700, 680, 1340, 680, ORANGE, 2, ' stroke-dasharray="10 8"'));
  s += sunS(110, 170, 52, t);
  if (o.rays) s += sunRays(110, 170, t, o.rays);
  s += shape(landPath(), LAND, true, 2.6) + shape("M480 640 L520 540 L560 600 L610 560 L660 630 C620 640 600 620 580 645 C550 625 520 650 480 640 Z", ROCK, true, 2) + '<path d="M300 ' + (SEA + 30) + ' Q330 ' + (SEA - 6) + ' 380 ' + (SEA - 22) + ' L1100 760" stroke="' + GRASS + '" stroke-width="7" fill="none" opacity=".7"/>';
  for (var i = 0; i < 5; i++) { var tx = 690 + i * 70, ty = 690 + i * 14; s += line(tx, ty, tx, ty - 26, "#6b5a3a", 4) + circle(tx, ty - 38, 16, GRASS, false, 2); }
  s += river(t, o.river || 0);
  s += shape(seaPath(t, SEA, -700, 330), SEAC, false, 2.6) + '<path d="' + seaPath(t, SEA, -700, 330) + '" fill="url(#hatch)"/>' + '<rect x="-700" y="' + (SEA + 120) + '" width="1030" height="400" fill="' + SEAD + '" opacity=".35"/>';
  if (o.heat) s += heatWaves(120, SEA - 14, 300, t, o.heat, 5, ORANGE);
  s += vapor(t, o.vapor || 0, o.vx0, o.vx1, o.vtop);
  if (o.ruler) s += ruler(o.rx || 600, o.ruler, o.hi);
  if (o.updraft) s += arrows(t, CX, SEA - 150, CX, CY + 70, 5, BLUE, 240).replace(/<path/g, '<path opacity="' + f(o.updraft) + '"');
  if (o.rain) s += rain(t, CX - CW * 0.4, CX + CW * 0.4, CY + 40, SEA - 120, o.rain, 30);
  s += cloud(CX, CY, CW, t, o.cloud == null ? 1 : o.cloud, { dark: o.rain > 0, icy: o.icy });
  return s;
}

// ══ فيل صغير من الجنب: (x,y) رجله ══
function elephant(x, y, s) {
  var g = R(-34, -30, 14, 30, "#9b9a95", 1.6, 3) + R(14, -30, 14, 30, "#9b9a95", 1.6, 3) + E(-4, -44, 46, 30, "#a9a8a2", 2) + circle(42, -56, 22, "#a9a8a2", false, 2) +
    '<path d="M58 -50 C70 -30 66 -10 74 -2" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M58 -50 C70 -30 66 -10 74 -2" stroke="#a9a8a2" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    E(30, -58, 13, 18, "#97968f", 1.6) + circle(50, -62, 2.6, INK, false, 0) + line(-50, -50, -58, -36, INK, 2.4);
  return G(x, y, s, g);
}
// بلورة تلج بست أدرع
function flake(x, y, s, t, col) {
  var g = ""; for (var i = 0; i < 6; i++) { var a = i * 60; g += '<g transform="rotate(' + a + ')">' + line(0, 0, 0, -40, INK, 7) + line(0, 0, 0, -40, col || "#e9f5fc", 4) + line(0, -24, -10, -34, INK, 5) + line(0, -24, 10, -34, INK, 5) + line(0, -24, -10, -34, col || "#e9f5fc", 2.4) + line(0, -24, 10, -34, col || "#e9f5fc", 2.4) + '</g>'; }
  return G(x, y, s, g + circle(0, 0, 7, col || "#e9f5fc", false, 2), (t || 0) * 20);
}
// نقطة المطر الحقيقية: مفلطحة من تحت
function bun(x, y, s, col) { return G(x, y, s || 1, '<path d="M-40 12 C-44 -26 -18 -40 0 -40 C18 -40 44 -26 40 12 C26 4 -26 4 -40 12 Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M-22 -14 q6 -14 20 -16" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>'); }
// جزيء بخار صغير (H₂O) بيلف
function mol(x, y, s, t, i) { return G(x, y, s || 1, circle(0, 0, 9, "#e7f1f8", false, 1.6) + circle(-9, 6, 5, "#fff", false, 1.2) + circle(9, 6, 5, "#fff", false, 1.2), Math.sin(t * 3 + (i || 0)) * 40); }
// حبة تراب، ملح، دخان
function dust(x, y, s) { return G(x, y, s || 1, shape("M-14 -6 L-4 -15 L10 -12 L16 0 L8 13 L-8 14 L-16 4 Z", "#a07a52", true, 2)); }
function salt(x, y, s) { return G(x, y, s || 1, shape("M-12 -6 L2 -14 L14 -7 L14 9 L0 16 L-12 9 Z", "#ffffff", false, 2) + line(-12, -6, 0, 1, INK, 1.4) + line(0, 1, 14, -7, INK, 1.4) + line(0, 1, 0, 16, INK, 1.4)); }
function soot(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) g += circle(Math.cos(i * 1.3) * 9, Math.sin(i * 1.7) * 7, 8, "#6d6a66", false, 1.4); return G(x, y, s || 1, g, (t || 0) * 30); }
// عداد سرعة: v من 0 لـ1
function gauge(x, y, s, v, txt) {
  var g = '<path d="M-90 0 A90 90 0 0 1 90 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i <= 6; i++) { var a = Math.PI + i / 6 * Math.PI; g += line(Math.cos(a) * 72, Math.sin(a) * 72, Math.cos(a) * 84, Math.sin(a) * 84, INK, 3); }
  var a2 = Math.PI + clamp(v) * Math.PI; g += line(0, 0, Math.cos(a2) * 68, Math.sin(a2) * 68, ORANGE, 6) + circle(0, 0, 8, INK, false, 0);
  return G(x, y, s || 1, g + (txt ? T(txt, 0, 44, 30, INK, 900) : ""));
}
// منظر المطر من الشباك (السطر ٠)
function windowRoom(t, o) {
  o = o || {}; var s = '<rect x="-700" y="-700" width="2040" height="2400" fill="' + WALLK + '"/><rect x="-700" y="-700" width="2040" height="2400" fill="url(#grid)" opacity=".5"/>';
  var id = "win" + (++CLIPN), wx = 300, wy = 230, ww = 300, wh = 420;
  s += '<clipPath id="' + id + '"><rect x="' + wx + '" y="' + wy + '" width="' + ww + '" height="' + wh + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + wx + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" fill="#9fb0bd"/>' + cloud(450, 260, 360, t, 1, { dark: true, fill: "#d5dce2" }) + rain(t, wx, wx + ww + 30, wy + 60, wy + wh + 20, 1, 34, "#e9f1f6");
  for (var i = 0; i < 6; i++) { var p = (t * 0.18 + hash(i + 20)) % 1, x = wx + 30 + hash(i + 3) * (ww - 60), y = wy + 20 + p * (wh - 40); s += line(x, wy + 10, x, y, "#dbe8f1", 2, ' opacity=".7"') + drop(x, y, 0.45, "#cfe2ef"); }
  s += '</g>' + R(wx - 14, wy - 14, ww + 28, wh + 28, "none", 0) + '<rect x="' + (wx - 14) + '" y="' + (wy - 14) + '" width="' + (ww + 28) + '" height="' + (wh + 28) + '" fill="none" stroke="' + WOODL + '" stroke-width="22"/><rect x="' + (wx - 25) + '" y="' + (wy - 25) + '" width="' + (ww + 50) + '" height="' + (wh + 50) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + (wx - 3) + '" y="' + (wy - 3) + '" width="' + (ww + 6) + '" height="' + (wh + 6) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + line(wx + ww / 2, wy, wx + ww / 2, wy + wh, WOODL, 12) + R(wx - 40, wy + wh + 14, ww + 80, 22, WOODL, 2.4, 3);
  s += '<rect x="-700" y="980" width="2040" height="600" fill="#d9c7a3"/>' + line(-700, 980, 1340, 980, INK, 3);
  s += zizo(170, 990, 1.0, t, { hand: [130, -400] });
  return s;
}
// بره بعد المطر: تراب مبلول وبرك، وزيزو بيشم
function outside(t, o) {
  o = o || {}; var s = skyBg() + cloud(470, 170, 300, t, 1, { fill: "#f3f5f6" }) + sunS(120, 150, 40, t);
  s += '<rect x="-700" y="860" width="2040" height="700" fill="' + SOIL + '"/><rect x="-700" y="860" width="2040" height="700" fill="url(#soilDots)"/>' + line(-700, 860, 1340, 860, INK, 3);
  s += E(470, 900, 110, 14, SEAC, 2) + E(80, 930, 70, 10, SEAC, 2) + E(560, 960, 60, 9, SEAC, 2);
  for (var i = 0; i < 7; i++) { var gx = -40 + i * 110 + (i % 2) * 30; s += '<path d="M' + gx + ' 862 q-6 -26 -14 -34 M' + gx + ' 862 q2 -30 0 -40 M' + gx + ' 862 q8 -24 16 -30" stroke="' + GRASS + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  var zx = o.zx || 190, zs = o.zs || 1, nx = zx + 60 * zs, ny = 860 - 492 * zs;
  if (o.smell) for (var j = 0; j < 5; j++) { var p = (t * 0.3 + j / 5) % 1, sx = 330 + j * 50, d = ""; for (var q = 0; q <= 12; q++) { var u = q / 12, xx = lerp(sx, nx + 20, u * p * 1.25), yy = lerp(860, ny, u * p * 1.25); d += (q ? " L" : "M") + f(xx + Math.sin(u * 9 - t * 5 + j) * 10) + " " + f(yy); } s += '<path d="' + d + '" stroke="' + OLIVE + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(o.smell * (1 - p * 0.5)) + '"/>'; }
  s += zizo(zx, 860, zs, t, { hand: [24, -262], lean: 6 });
  return s;
}
// قطاع في التراب: بكتيريا بتطلّع جيوسمين
function soilSec(t, o) {
  o = o || {}; var s = skyBg() + '<rect x="-700" y="300" width="2040" height="1400" fill="' + SOILW + '"/><rect x="-700" y="300" width="2040" height="1400" fill="url(#soilDots)"/>' + line(-700, 300, 1340, 300, INK, 3);
  for (var i = 0; i < 26; i++) s += circle(hash(i) * 700 - 30, 340 + hash(i + 5) * 700, 10 + hash(i + 8) * 22, i % 3 ? "#9a7a56" : "#7e6244", true, 1.8);
  for (var k = 0; k < 6; k++) s += E(80 + k * 100, 360 + hash(k) * 30, 30, 6, SEAC, 1.4);
  var g = "", m = "";
  for (var b = 0; b < 9; b++) { var bx = 60 + (b % 3) * 220 + hash(b) * 60, by = 470 + Math.floor(b / 3) * 190 + hash(b + 2) * 40, a = hash(b + 7) * 180 + Math.sin(t * 2 + b) * 12;
    g += G(bx, by, 1, R(-30, -11, 60, 22, BACT, 2.2, 11) + line(-30, 0, -46, Math.sin(t * 8 + b) * 8, INK, 2) + circle(-8, -2, 3, "#5a7f40", false, 0) + circle(10, 3, 3, "#5a7f40", false, 0), a);
    if (o.emit) for (var q = 0; q < 3; q++) { var p = (t * 0.45 + q / 3 + hash(b)) % 1; m += circle(bx + Math.sin(t * 2 + q + b) * 16, by - p * (by - 160), 5, "#b07ac9", false, 1.2).replace("<circle", '<circle opacity="' + f(o.emit * (1 - p)) + '"'); }
  }
  return s + g + m;
}

// ═════ المشاهد ═════
// 0: المطر على الشباك وزيزو بيتفرج
shot(0, camMove([310, 560, 1.0], [350, 520, 1.12]), function (u, d, t) {
  return windowRoom(t) + qMark(560, 140, (u - (d - 1.2)) / 0.4, t, 0.8);
});
// 1: مية تقيلة طايرة فوق دماغنا
shot(1, camMove([320, 520, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var hang = "";
  for (var i = 0; i < 5; i++) hang += drop(220 + i * 50, 450 + Math.sin(t * 2.5 + i) * 10, 0.9);
  return skyBg() + cloud(320, 280, 460, t, 1, { dark: true }) + hang + nb("تقيلة!", 320, 140, (u - 0.6) / 0.4, 24) + '<rect x="-700" y="940" width="2040" height="500" fill="' + LAND + '"/>' + line(-700, 940, 1340, 940, INK, 3) +
    zizo(170, 945, 0.75, t, { hand: [60, -380], lean: -6 }) + qMark(470, 640, (u - 1.2) / 0.4, t, 0.9);
});
// 2: الشمس بتسخّن مية البحر
shot(2, camMove([320, 600, 1.12], [300, 560, 1.0]), function (u, d, t) {
  return cycle(t, { cloud: 0, rays: ease((u - 0.3) / 1.0), heat: ease((u - 1.3) / 0.6) }) + label(110, 230, 260, 330, "الشمس", ORANGE, ease((u - 0.4) / 0.6)) + label(150, SEA + 60, 210, 990, "البحر", BLUE, ease((u - 1.6) / 0.6));
});
// 3: بخار مش بنشوفه طالع لفوق مع الهوا السخن
shot(3, camMove([200, 700, 1.25], [230, 560, 1.0]), function (u, d, t) {
  return cycle(t, { cloud: 0, rays: 0.6, heat: 1, vapor: ease((u - 0.2) / 0.8), vtop: 300 }) + arrows(t, 120, SEA - 60, 160, 420, 4, ORANGE, 160) + label(130, 600, 300, 520, "بخار", BLUE, ease((u - 0.8) / 0.6));
});
// 4: خمسميت ألف كيلومتر مكعب كل سنة
shot(4, camMove([300, 560, 1.0], [300, 540, 0.95]), function (u, d, t) {
  var n = counter(u, 0.4, d - 0.6, 0, 500);
  return cycle(t, { cloud: 0, rays: 0.6, heat: 1, vapor: 1, vtop: 260 }) + nb(fmt(n) + " ألف كم³", 320, 120, (u - 0.2) / 0.4, 26) + nb("كل سنة", 320, 210, (u - 0.8) / 0.4, 20);
});
// 5: كل ما يطلع الجو يبرد: ست درجات ونص كل كيلو
shot(5, camMove([280, 760, 1.05], [280, 420, 1.05]), function (u, d, t) {
  var h = ease((u - 0.4) / (d - 1.0)) * 4, y = SEA - h * KM;
  return cycle(t, { cloud: 0, vapor: 1, vtop: 260, ruler: 1, rx: 60, hi: Math.round(h) }) + mol(260 + h * 30, y - 20, 2.2, t) + nb("-٦٫٥° كل كم", 330, y - 120, (u - 1.0) / 0.4, 20);
});
// 6: البخار بيبرد وبيدوّر على حاجة يمسك فيها
shot(6, camMove([300, 420, 1.3], [300, 400, 1.5]), function (u, d, t) {
  var m = "";
  for (var i = 0; i < 9; i++) m += mol(200 + (i % 3) * 90 + Math.sin(t * 1.4 + i) * 30, 320 + Math.floor(i / 3) * 70 + Math.cos(t * 1.2 + i * 2) * 20, 1.5, t, i);
  return cycle(t, { cloud: 0, vapor: 0.5, vtop: 260 }) + m + qMark(420, 260, (u - 0.8) / 0.4, t, 0.5) + therm(130, 470, 0.4, 0.15 + 0.05 * Math.sin(t * 3), BLUE);
});
// 7: حبة تراب، ملح من البحر، دخان
shot(7, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var a = ease((u - 0.1) / 0.4), b = ease((u - 0.9) / 0.4), c = ease((u - 2.0) / 0.4);
  var inner = '<rect x="-300" y="-300" width="600" height="600" fill="#eef3f2"/>' + (a ? dust(-120, -40 + Math.sin(t * 2) * 8, 2.6 * a) : "") + (b ? salt(0, 30 + Math.sin(t * 2 + 1) * 8, 2.6 * b) : "") + (c ? soot(120, -40 + Math.sin(t * 2 + 2) * 8, 2.4 * c, t) : "");
  return cycle(t, { cloud: 0, vapor: 0.6, vtop: 260 }) + inset(320, 500, 210, inner, (u) / 0.4) + label(200, 460, 140, 760, "تراب", OLIVE, ease((u - 0.3) / 0.5)) + label(320, 560, 330, 790, "ملح", OLIVE, ease((u - 1.1) / 0.5)) + label(440, 460, 520, 760, "دخان", OLIVE, ease((u - 2.2) / 0.5));
});
// 8: البخار بيلزق عليها ويبقى نقطة، أرفع من الشعرة بخمس مرات
shot(8, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var g = ease((u - 0.3) / 1.4), m = "", hk = ease((u - 2.4) / 0.6);
  for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283 + t * 0.6, r = lerp(170, 40 + 30 * g, ease((u - 0.2 - i * 0.08) / 0.9)); if (r > 45 + 30 * g) m += mol(Math.cos(a) * r - 60 * hk, Math.sin(a) * r, 1.4, t, i); }
  var inner = '<rect x="-300" y="-300" width="600" height="600" fill="#eef3f2"/>' + G(-60 * hk, 0, 1, circle(0, 0, 18 + 52 * g, "#bcd9ee", false, 2.4).replace("<circle", '<circle opacity=".85"') + dust(0, 0, 1.6)) + m +
    (hk ? op(hk, '<rect x="70" y="-300" width="130" height="600" fill="#5a3f2a" stroke="' + INK + '" stroke-width="2.4"/><rect x="70" y="-300" width="130" height="600" fill="url(#hatchW)"/>') : "");
  return cycle(t, { cloud: 0, vapor: 0.6, vtop: 260 }) + inset(320, 500, 210, inner, 1) + label(260, 500, 120, 790, "نقطة", BLUE, ease((u - 1.6) / 0.5)) + label(450, 420, 540, 790, "شعرة", OLIVE, ease((u - 2.8) / 0.5)) + nb("أرفع ×٥", 320, 220, (u - 3.4) / 0.4, 22);
});
// 9: ملايين النقط مع بعض = سحابة
shot(9, camMove([400, 360, 1.4], [380, 480, 1.0]), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.8)), m = "";
  for (var i = 0; i < 60; i++) { var a = hash(i) * 6.283, r = lerp(260, 40, k) * (0.4 + 0.6 * hash(i + 3)); m += circle(CX + Math.cos(a) * r * 1.4, CY + Math.sin(a) * r * 0.6, 3.5, "#9cc4e0", false, 1).replace("<circle", '<circle opacity="' + f(1 - k * 0.7) + '"'); }
  return cycle(t, { cloud: k, vapor: 1, vtop: 300 }) + m + label(CX + 100, CY - 40, 560, 110, "سحابة", BLUE, ease((u - (d - 1.0)) / 0.6));
});
// 10: السحابة ٥٠٠ طن = مية فيل
shot(10, camMove([320, 520, 1.0], [320, 520, 1.03]), function (u, d, t) {
  var n = Math.floor(clamp((u - 1.4) / (d - 2.0)) * 100), el = "";
  for (var i = 0; i < n; i++) el += elephant(78 + (i % 10) * 54, 610 + Math.floor(i / 10) * 38, 0.42);
  return skyBg() + cloud(320, 250, 480, t, 1) + nb("٥٠٠ طن", 320, 120, (u - 0.4) / 0.4, 28) + card(40, 520, 560, 470) + el + nb(fmt(n) + " فيل", 320, 1010, (u - 1.4) / 0.4, 22);
});
// 11: ليه ما بتقعش؟ الهوا الطالع شايلها
shot(11, camMove([430, 520, 1.0], [430, 470, 1.1]), function (u, d, t) {
  var m = "";
  for (var i = 0; i < 9; i++) { var x = -120 + (i % 3) * 120, y = -60 + Math.floor(i / 3) * 70 + Math.sin(t * 5 + i) * 6; m += circle(x, y, 10, "#9cc4e0", false, 1.6) + arrow(x, y + 50, x, y + 18, BLUE, 2.4, 1); }
  return cycle(t, { updraft: ease((u - 0.8) / 0.6), vapor: 0.4 }) + inset(300, 700, 160, '<rect x="-300" y="-300" width="600" height="600" fill="#eef3f2"/>' + m, (u - 1.6) / 0.4) + label(CX, 560, 600, 470, "هوا طالع", BLUE, ease((u - 1.0) / 0.6));
});
// 12: النقط بتتخبط في بعض وتلزق وتكبر
shot(12, camMove([440, 420, 1.15], [440, 440, 1.2]), function (u, d, t) {
  var g = "";
  [[-100, -60, 0.2], [80, -20, 0.9], [-20, 80, 1.6]].forEach(function (p, i) { var k = ease((u - p[2]) / 0.8), r = 16;
    if (k < 1) g += circle(p[0] - 50 * (1 - k), p[1], r, "#9cc4e0", false, 1.8) + circle(p[0] + 50 * (1 - k), p[1], r, "#9cc4e0", false, 1.8); else g += circle(p[0], p[1], r * 1.26 * (1 + 0.1 * pop((u - p[2] - 0.8) / 0.4) - 0.1), "#7fb0d6", false, 2); });
  return cycle(t, { vapor: 0.3 }) + inset(CX, 600, 190, '<rect x="-300" y="-300" width="600" height="600" fill="#f4f8fb"/>' + g, u / 0.4) + nb("بتكبر", CX, 860, (u - 2.2) / 0.4, 20);
});
// 13: فوق في الساقع: تلج بيشفط المية ويكبر
shot(13, camMove([440, 380, 1.15], [440, 400, 1.2]), function (u, d, t) {
  var k = ease((u - 0.8) / (d - 1.4)), g = flake(0, 0, 0.9 + 1.1 * k, t);
  for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283, r = 130, dr = 14 * (1 - k) + 3; g += circle(Math.cos(a) * r, Math.sin(a) * r, dr, "#9cc4e0", false, 1.6); for (var q = 0; q < 2; q++) { var p = (t * 0.8 + q / 2 + i * 0.1) % 1; g += circle(Math.cos(a) * r * (1 - p * 0.6), Math.sin(a) * r * (1 - p * 0.6), 3, "#7fb0d6", false, 0); } }
  return cycle(t, { vapor: 0.3, icy: ease((u - 0.2) / 0.6), ruler: 0 }) + inset(CX, 620, 190, '<rect x="-300" y="-300" width="600" height="600" fill="#eef6fb"/>' + g, (u - 0.4) / 0.4) + label(CX - 60, CY - 90, 120, 120, "ساقعة", BLUE, ease((u - 0.3) / 0.6)) + label(CX + 30, 620, 600, 880, "تلج", BLUE, ease((u - 1.4) / 0.6));
});
// 14: نقطة مطر واحدة = مليون نقطة سحاب
shot(14, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var n = counter(u, 0.3, d - 0.8, 1, 1000000), k = ease((u - 0.3) / (d - 0.8)), m = "";
  for (var i = 0; i < 40; i++) { var p = (t * 0.6 + hash(i)) % 1, a = hash(i + 2) * 6.283; m += circle(320 + Math.cos(a) * lerp(300, 60, p), 560 + Math.sin(a) * lerp(300, 60, p), 4, "#9cc4e0", false, 1); }
  return skyBg() + m + drop(320, 580, 1.6 + 2.4 * k) + nb(fmt(n), 320, 160, (u - 0.2) / 0.4, 30) + T("نقطة سحاب", 320, 260, 30, GREY, 800) + T("= نقطة مطر واحدة", 320, 950, 34, BLUE, 900);
});
// 15: لما تتقل أكتر من الهوا: بتقع
shot(15, camMove([440, 470, 1.05], [440, 560, 1.0]), function (u, d, t) {
  var f2 = ease((u - 1.4) / 0.8), y = lerp(0, 120, f2), inner = '<rect x="-300" y="-300" width="600" height="600" fill="#f4f8fb"/>' + arrows(t, -90, 130, -90, 40, 3, BLUE, 60) + arrows(t, 90, 130, 90, 40, 3, BLUE, 60) + drop(0, -20 + y, 2.4) + arrow(0, 20 + y, 0, 110 + y, ORANGE, 6, ease((u - 0.4) / 0.6));
  return cycle(t, { rain: ease((u - 1.6) / 0.6), updraft: 0.4 * (1 - f2) }) + inset(CX, 640, 170, inner, u / 0.4) + label(CX + 20, 700, 600, 900, "أتقل", ORANGE, ease((u - 0.6) / 0.6));
});
// 16: التلج بيعدي على هوا دافي ويدوب
shot(16, camMove([420, 420, 1.1], [420, 600, 1.1]), function (u, d, t) {
  var k = clamp((u - 0.2) / (d - 0.6)), y = lerp(CY + 60, SEA - 140, k), melt = clamp((y - 560) / 120), s = "";
  s += melt < 1 ? flake(CX, y, 0.9 * (1 - melt * 0.7), t * 2) : "";
  s += melt > 0 ? drop(CX, y + 10, 1.6 * melt) : "";
  return cycle(t, { rain: 0.7, warm: ease(u / 0.6), icy: 0.8 }) + s + label(250, 620, 120, 760, "هوا دافي", ORANGE, ease((u - 0.5) / 0.6)) + label(CX + 20, y, 600, y - 80, melt > 0.5 ? "مطر" : "تلج", BLUE, ease((u - 0.4) / 0.6));
});
// 17: النقطة الكبيرة بتنزل ٣٠ كم في الساعة
shot(17, camMove([350, 560, 1.25], [350, 560, 1.3]), function (u, d, t) {
  var v = counter(u, 0.3, d - 0.8, 0, 30), sl = "";
  for (var i = 0; i < 10; i++) { var p = (t * 2.5 + hash(i)) % 1; sl += line(170 + hash(i + 1) * 120, -100 + p * 900, 170 + hash(i + 1) * 120, -40 + p * 900, "#b6cfe0", 3); }
  return skyBg() + sl + drop(230, 520 + Math.sin(t * 6) * 6, 2.6) + gauge(470, 600, 1.2, v / 40, fmt(v) + " كم/س");
});
// 18: مش دمعة، مفلطحة زي رغيف العيش
shot(18, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var a = card(-130, -200, 260, 360) + drop(0, -20, 4.2) + T("دمعة؟", 0, 130, 32, INK, 900);
  var b = card(-130, -200, 260, 360) + bun(0, -30 + Math.sin(t * 3) * 6, 2.4) + E(0, 90, 90, 22, "#e0b277", 2.4) + '<path d="M-84 86 Q0 60 84 86" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' + T("رغيف", 0, 145, 28, OLIVE, 900);
  return paper() + pbub(170, 460, u / 0.4, a) + crossMark(170, 340, 1.1, (u - 0.9) / 0.4) + pbub(470, 460, (u - 1.6) / 0.4, b) + check(470, 230, (u - 2.6) / 0.4, 0.7);
});
// 19: المية بترجع، والشمس تبخّرها تاني، واللفة تتكرر
shot(19, camMove([320, 560, 1.05], [320, 540, 0.92]), function (u, d, t) {
  var lp = '<path d="M180 680 C150 420 260 300 330 290" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-dasharray="14 10" stroke-dashoffset="' + f(-t * 40) + '"/>' + '<path d="M480 760 C430 820 380 830 330 820" stroke="' + BLUE + '" stroke-width="6" fill="none" stroke-dasharray="14 10" stroke-dashoffset="' + f(-t * 40) + '"/>';
  return cycle(t, { rays: 0.6, heat: 0.6, vapor: 1, vtop: 320, rain: 1, river: ease((u - 0.2) / 0.6) }) + op(ease((u - 1.4) / 0.6), lp) + callout("١", 160, 520, (u - 1.6) / 0.4) + callout("٢", CX, 470, (u - 2.0) / 0.4) + callout("٣", 470, 800, (u - 2.4) / 0.4);
});
// 20: ريحة المطر: بيتريكور
shot(20, camMove([300, 560, 1.0], [280, 520, 1.12]), function (u, d, t) {
  return outside(t, { smell: ease((u - 0.3) / 0.8) }) + nb("بيتريكور", 450, 380, (u - (d - 1.4)) / 0.4, 24);
});
// 21: جيوسمين من بكتيريا في التراب
shot(21, camMove([320, 520, 1.0], [320, 560, 1.08]), function (u, d, t) {
  return soilSec(t, { emit: ease((u - 0.4) / 0.6) }) + label(330, 170, 470, 110, "جيوسمين", "#8a4fa8", ease((u - 0.6) / 0.6)) + label(300, 660, 470, 1000, "بكتيريا", OLIVE, ease((u - 1.8) / 0.6));
});
// 22: مناخيرك بتحسها: ٥ في ألف مليار
shot(22, camMove([250, 420, 1.6], [320, 540, 1.0]), function (u, d, t) {
  var g = "", hi = ease((u - 2.4) / 0.5);
  for (var i = 0; i < 100; i++) g += circle((i % 10 - 4.5) * 24, (Math.floor(i / 10) - 4.5) * 24, 7, i === 45 && hi > 0 ? "#b07ac9" : PUTTY, false, 1);
  return outside(t, { smell: 0.9 }) + inset(440, 660, 150, '<rect x="-300" y="-300" width="600" height="600" fill="#f4f1e8"/>' + g + (hi > 0 ? ring(0, 0, 22, t, hi) : ""), (u - 1.2) / 0.4) + nb("٥ في ألف مليار", 440, 870, (u - 2.8) / 0.4, 22);
});
