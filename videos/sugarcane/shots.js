// قصب السكر من الأرض للسكر: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 6–18 و20 على رسمة واحدة: مقطع طولي في مصنع السكر (factory)، والكاميرا ماشية مع القصب من محطة للتانية.
// السطور 2–3 على رسمة الغيط (field).
var STILL = {};
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6",
    SKY = "#cfe0ea", NIGHT = "#1d2a3e", MARBLE = "#f8f6ef", MARBLED = "#e6e1d4", KAABA = "#1f1e22", GOLD = "#d4a640",
    ASPH = "#3b3b3f", WATER = "#6fa6d6", WATERD = "#3f78ad", FIRE = "#ff8a3a", FIREY = "#ffd23a", COOL = "#8fc3e8",
    IHR = "#fbfaf5", STONE = "#e8dcc4", STONED = "#cdbd9c", SEA = "#a9c9df", LAND = "#e2d3ad", HELMET = "#f0c230", FSHIRT = "#7fa7c9";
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


// ══ ألوان القصب والمصنع ══
var CANE = "#b9c157", CANED = "#808b2f", CANEP = "#8f6a8c", LEAF = "#76a043", LEAFD = "#557d2c", SOIL = "#b9905e", SOILD = "#8e6a40",
    JG = "#6f8f34", JA = "#d8b54a", SYR = "#b9772a", MOL = "#3a2416", SUGAR = "#fdfbf4", STEEL = "#c3c8cd", STEELD = "#8d939a", RUST = "#c8623f",
    BAG = "#e9dcbc", WALLF = "#e8dcc2", FLOOR = 860, TEA = "#b8642a";

// ── عود قصب: رجله عند (x,yb)، طوله h، sway ميله، nl عدد العُقل ──
function caneStalk(x, yb, h, t, o) {
  o = o || {}; var w = o.w || 16, sw = (o.sway == null ? 1 : o.sway) * Math.sin(t * 1.6 + x * 0.05) * 6, n = o.n || Math.max(3, Math.round(h / 70)), s = "", col = o.col || CANE;
  var top = [x + sw, yb - h];
  s += '<path d="M' + f(x) + ' ' + f(yb) + ' Q' + f(x + sw * 0.3) + ' ' + f(yb - h / 2) + ' ' + f(top[0]) + ' ' + f(top[1]) + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(x) + ' ' + f(yb) + ' Q' + f(x + sw * 0.3) + ' ' + f(yb - h / 2) + ' ' + f(top[0]) + ' ' + f(top[1]) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(x - w * 0.22) + ' ' + f(yb) + ' Q' + f(x - w * 0.22 + sw * 0.3) + ' ' + f(yb - h / 2) + ' ' + f(top[0] - w * 0.22) + ' ' + f(top[1]) + '" stroke="#fff" stroke-width="' + f(w * 0.18) + '" fill="none" opacity=".35"/>';
  for (var i = 1; i < n; i++) { var k = i / n, yy = yb - h * k, xx = x + sw * (0.3 * 2 * k * (1 - k) + k * k); s += '<path d="M' + f(xx - w / 2 - 1) + ' ' + f(yy) + ' L' + f(xx + w / 2 + 1) + ' ' + f(yy) + '" stroke="' + CANED + '" stroke-width="3.2"/>'; }
  if (o.leaves !== false) {
    var L_ = o.leafLen || 120;
    for (var j = 0; j < 5; j++) {
      var side = j % 2 ? 1 : -1, ky = 0.72 + j * 0.06, yy2 = yb - h * ky, xx2 = x + sw * ky * ky, a = Math.sin(t * 2 + j + x * 0.03) * 8, ex = xx2 + side * (L_ * 0.8 + j * 6), ey = yy2 - 30 + j * 4 + a;
      s += '<path d="M' + f(xx2) + ' ' + f(yy2) + ' Q' + f(xx2 + side * L_ * 0.45) + ' ' + f(yy2 - L_ * 0.55 + a) + ' ' + f(ex) + ' ' + f(ey + 40) + '" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
           '<path d="M' + f(xx2) + ' ' + f(yy2) + ' Q' + f(xx2 + side * L_ * 0.45) + ' ' + f(yy2 - L_ * 0.55 + a) + ' ' + f(ex) + ' ' + f(ey + 40) + '" stroke="' + (j % 2 ? LEAF : LEAFD) + '" stroke-width="5.5" fill="none" stroke-linecap="round"/>';
    }
  }
  return s;
}
// عود قصب قصير نايم أو في الإيد (من غير ورق): من (x1,y1) لـ(x2,y2)
function caneStick(x1, y1, x2, y2, w, col) {
  w = w || 16; var s = line(x1, y1, x2, y2, INK, w + 4) + line(x1, y1, x2, y2, col || CANE, w) + line(x1, y1 - w * 0.2, x2, y2 - w * 0.2, "#fff", w * 0.16, ' opacity=".35"');
  var L0 = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.floor(L0 / 60)), ux = (x2 - x1) / L0, uy = (y2 - y1) / L0;
  for (var i = 1; i <= n; i++) { var k = i / (n + 1), cx = lerp(x1, x2, k), cy = lerp(y1, y2, k); s += line(cx - uy * (w / 2 + 1), cy + ux * (w / 2 + 1), cx + uy * (w / 2 + 1), cy - ux * (w / 2 + 1), CANED, 3); }
  return s;
}
function sugarDots(t, x, y, w, h, n, k, col) { var s = ""; for (var i = 0; i < n; i++) { if (hash(i + 5) > k) continue; var px = x + hash(i) * w, py = y + hash(i + 11) * h + Math.sin(t * 2 + i) * 3; s += '<rect x="' + f(px - 4) + '" y="' + f(py - 4) + '" width="8" height="8" fill="' + (col || SUGAR) + '" stroke="' + INK + '" stroke-width="1.2" transform="rotate(' + f(hash(i + 2) * 90) + ' ' + f(px) + ' ' + f(py) + ')"/>'; } return s; }
// بلورة سكر (مكعب صغير بإيزومتري)
function crystal(x, y, s, rot) { return G(x, y, s || 1, shape("M0 -14 L14 -7 L14 9 L0 16 L-14 9 L-14 -7 Z", SUGAR, false, 1.8) + '<path d="M-14 -7 L0 0 L14 -7 M0 0 V16" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' + shape("M0 0 L14 -7 L14 9 L0 16 Z", "#e6e2d6", false, 0.1), rot); }
function teaGlass(x, y, s, t, lvl, sugar) {   // كوباية شاي: قعدتها عند (x,y)
  var g = shape("M-46 -150 L46 -150 L36 0 L-36 0 Z", "#eef4f6", false, 2.6) + shape("M" + f(-46 + 10 * (1 - lvl) * 0 + 4) + " " + f(-150 + 150 * (1 - lvl) + 10) + " L42 " + f(-150 + 150 * (1 - lvl) + 10) + " L35 -4 L-35 -4 Z", TEA, false, 0) + '<path d="M-30 -136 L-24 -14" stroke="#fff" stroke-width="6" opacity=".6"/>' + shape("M-46 -150 L46 -150 L36 0 L-36 0 Z", "none", false, 2.6);
  for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; g += '<path d="M' + f(-16 + i * 16) + ' ' + f(-160 - p * 60) + ' q10 -14 0 -28" stroke="' + GREY + '" stroke-width="3" fill="none" opacity="' + f((1 - p) * 0.7) + '"/>'; }
  if (sugar) for (var j = 0; j < 8; j++) { var q = (t * 1.3 + j / 8) % 1; g += crystal(-10 + hash(j) * 20, -260 + q * 120, 0.45, j * 30); }
  return G(x, y, s || 1, g);
}

// ── الغيط: أرض عند y = 860 ──
function field(t, o) {
  o = o || {}; var s = sky(t, 0, o.sun || [520, 150]);
  s += '<path d="M-700 640 Q -300 600 100 640 T 900 630 T 1500 640 V900 H-700 Z" fill="#c9d8a8" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 18; i++) s += caneStalk(-260 + i * 62 + hash(i) * 20, 700, 230 + hash(i + 3) * 40, t, { w: 9, leafLen: 70, n: 4 });   // صف ورا
  s += R(-700, FLOOR - 10, 2000, 600, SOIL, 2.6, 0) + '<rect x="-700" y="' + (FLOOR - 10) + '" width="2000" height="600" fill="url(#soilDots)"/>';
  var H = o.h || 560;
  for (var j = 0; j < 9; j++) { var xx = -180 + j * 120 + hash(j + 20) * 30; if (o.gap && xx > 230 && xx < 420) continue; s += caneStalk(xx, FLOOR, H * (0.9 + hash(j + 9) * 0.15), t, { w: 18, leafLen: 140 }); }
  return s;
}
// خريطة مصر (مبسطة) والنيل
function egyptMap(t, o) {
  o = o || {}; var s = paper() + '<rect x="-700" y="-600" width="2000" height="2200" fill="' + SEA + '" opacity=".45"/>';
  s += shape("M110 300 L330 280 L520 296 L560 300 L600 290 L620 330 L575 430 L540 380 L548 470 L600 620 L640 780 L660 830 L110 830 Z", LAND, true, 2.6);
  var nile = "M330 410 C320 450 296 480 300 520 C304 556 320 570 345 576 C372 582 392 600 396 640 C400 672 398 690 400 712 C402 740 390 760 384 800 L380 830";
  s += '<path d="M330 410 L300 300 M330 410 L360 296 M330 410 L330 296" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
  s += '<path d="' + nile + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + nile + '" stroke="' + WATER + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  s += '<path d="M392 722 C410 760 396 800 372 830 L404 830 C420 800 430 760 404 720 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>';
  s += T("البحر الأحمر", 610, 560, 24, WATERD, 700) + T("القاهرة", 336, 404, 22, GREY, 700, "start");
  return s;
}
function pin(x, y, k, t, col) { k = pop(k); if (k <= 0) return ""; var r = 26 + Math.sin(t * 5) * 3; return G(x, y, k, '<circle r="' + f(r + 10) + '" fill="' + (col || ORANGE) + '" opacity=".25"/>' + circle(0, 0, 13, col || ORANGE, false, 2.4)); }
// تريلا قصب: (x مكان القمرة، y الأرض)
function truck(x, y, t, o) {
  o = o || {}; var s = "", w = Math.sin(t * 20) * 1.2;
  s += R(x - 380, y - 70, 300, 24, "#5c5f66", 2.4, 4);
  for (var i = 0; i < 9; i++) for (var r = 0; r < 4; r++) s += caneStick(x - 380, y - 86 - r * 22 - hash(i * 4 + r) * 6, x - 80 + hash(i + r) * 10, y - 92 - r * 22 + hash(i * 3 + r) * 6, 14);
  s += R(x - 380, y - 190, 10, 130, "#5c5f66", 2, 2) + R(x - 92, y - 190, 10, 130, "#5c5f66", 2, 2);
  s += shape("M" + f(x - 70) + " " + f(y - 46) + " V" + f(y - 170) + " H" + f(x + 40) + " L" + f(x + 90) + " " + f(y - 110) + " V" + f(y - 46) + " Z", RUST, true, 2.6);
  s += shape("M" + f(x + 10) + " " + f(y - 158) + " H" + f(x + 38) + " L" + f(x + 76) + " " + f(y - 112) + " H" + f(x + 10) + " Z", "#bfd6e2", false, 2);
  [x - 330, x - 250, x - 140, x + 40].forEach(function (wx) { s += G(wx, y - 24 + w, 1, circle(0, 0, 26, "#2c2c30", false, 2.4) + circle(0, 0, 10, STEEL, false, 2) + line(0, 0, Math.cos(t * 8) * 10, Math.sin(t * 8) * 10, INK, 2)); });
  if (o.smoke !== false) for (var k = 0; k < 4; k++) { var p = (t * 0.8 + k / 4) % 1; s += '<circle cx="' + f(x - 400 - p * 120) + '" cy="' + f(y - 40 - p * 40) + '" r="' + f(10 + p * 18) + '" fill="' + PUTTY + '" opacity="' + f(0.7 * (1 - p)) + '"/>'; }
  return s;
}
function road(t) { var s = sky(t, 0, [520, 140]) + '<path d="M-700 640 Q -300 610 100 640 T 900 630 T 1500 640 V900 H-700 Z" fill="#c9d8a8" stroke="' + INK + '" stroke-width="2"/>' + R(-700, 820, 2200, 300, "#4a4a50", 2.6, 0); for (var i = -6; i < 12; i++) { var x = ((i * 140 - t * 260) % 2520 + 2520) % 2520 - 700; s += R(x, 900, 70, 10, "#e9e2cf", 0, 2); } return s + R(-700, 1120, 2200, 300, SOIL, 2.6, 0); }

// ══ المصنع: مقطع طولي، الأرض عند y = 860، والمحطات من الشمال لليمين ══
// ١ غسيل وسكاكين (x≈300)  ٢ عصّارات (x≈780)  ٣ تنك الجير (x≈1260)  ٤ غلايات التبخير (x≈1730)  ٥ حلة التفريغ (x≈2240)  ٦ الطارد المركزي (x≈2680)  ٧ المجفف والشكاير (x≈3120)  والغلاية (البويلر) تحت الأرض عند x≈1050
var MX = [680, 900];
function knife(x, y, t, sp) { var a = t * (sp || 8) * 57.3, s = circle(0, 0, 48, STEELD, true, 2.4); for (var i = 0; i < 6; i++) s += '<g transform="rotate(' + f(i * 60) + ')"><path d="M0 -44 L14 -84 L-4 -60 Z" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2"/></g>'; return G(x, y, 1, s + circle(0, 0, 12, INK, false, 0), a % 360); }
function roller(x, y, r, t, dir) { var a = (t * 90 * (dir || 1)) % 360, s = circle(0, 0, r, STEEL, false, 2.6) + circle(0, 0, r - 8, "#d3d7db", false, 1.4); for (var i = 0; i < 12; i++) s += '<g transform="rotate(' + f(i * 30) + ')">' + line(0, -r + 2, 0, -r + 12, INK, 2.2) + '</g>'; s += circle(0, 0, 12, STEELD, false, 2) + line(-10, 0, 10, 0, INK, 2.4); return G(x, y, 1, s, a); }
function mill(x, t, o) {   // عصارة بتلات سلندرات: واحد فوق واتنين تحت
  o = o || {}; var s = R(x - 120, 520, 240, 300, "#7b6f5f", 2.6, 6) + '<rect x="' + f(x - 120) + '" y="520" width="240" height="300" fill="url(#hatch)"/>' + R(x - 104, 536, 208, 268, "#ece6d8", 2, 4);
  s += roller(x, 610, 52, t, -1) + roller(x - 56, 708, 52, t, 1) + roller(x + 56, 708, 52, t, 1);
  if (o.glow) s += ring(x, 660, 120, t, o.glow);
  // عصير بينقط تحت
  for (var i = 0; i < 6; i++) { var p = (t * 1.4 + i / 6) % 1; s += drop(x - 50 + i * 20, 770 + p * 60, 0.35, JG); }
  return s;
}
function tank(x, y, w, h, fill, lvl, col) { return R(x, y, w, h, STEEL, 2.6, 8) + (lvl > 0 ? R(x + 8, y + h - 8 - (h - 16) * lvl, w - 16, (h - 16) * lvl, col || fill, 0, 4) : "") + '<path d="M' + f(x + 14) + ' ' + f(y + 12) + ' V' + f(y + h - 12) + '" stroke="#fff" stroke-width="5" opacity=".5"/>'; }
function pipe(d, w, col) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f((w || 14) + 5) + '" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (col || STEELD) + '" stroke-width="' + (w || 14) + '" fill="none" stroke-linejoin="round"/>'; }
function flow(d, t, col, len) { return '<path d="' + d + '" stroke="' + (col || JG) + '" stroke-width="6" fill="none" stroke-dasharray="14 18" stroke-dashoffset="' + f(-t * 60) + '" stroke-linecap="round"/>'; }
function steamPuffs(x, y, t, k, n, sc) { var s = ""; if (k <= 0) return s; n = n || 4; sc = sc || 1; for (var i = 0; i < n; i++) { var p = (t * 0.6 + i / n) % 1; s += '<circle cx="' + f(x + Math.sin(t * 2 + i) * 14 * sc) + '" cy="' + f(y - p * 140 * sc) + '" r="' + f((14 + p * 26) * sc) + '" fill="#fff" stroke="' + PUTTY + '" stroke-width="2" opacity="' + f(k * 0.85 * (1 - p)) + '"/>'; } return s; }
function flames(x, y, w, t, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 5; i++) { var xx = x - w / 2 + w * (i + 0.5) / 5, h = (40 + 20 * Math.sin(t * 9 + i * 2)) * k; s += '<path d="M' + f(xx - 16) + ' ' + f(y) + ' Q' + f(xx - 10) + ' ' + f(y - h * 0.6) + ' ' + f(xx) + ' ' + f(y - h) + ' Q' + f(xx + 10) + ' ' + f(y - h * 0.6) + ' ' + f(xx + 16) + ' ' + f(y) + ' Z" fill="' + FIRE + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + f(xx - 7) + ' ' + f(y) + ' Q' + f(xx) + ' ' + f(y - h * 0.5) + ' ' + f(xx + 7) + ' ' + f(y) + ' Z" fill="' + FIREY + '"/>'; } return s; }
function sack(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, s * k, shape("M-50 0 C-60 -40 -56 -100 -40 -130 L-30 -142 L30 -142 L40 -130 C56 -100 60 -40 50 0 Z", BAG, true, 2.4) + line(-30, -132, 30, -132, INK, 3) + T("سكر", 0, -56, 34, BLUE, 900)); }

function factory(t, o) {
  o = o || {}; var s = paper();
  // المبنى
  s += R(-200, 360, 3700, FLOOR - 360, WALLF, 2.6, 0);
  for (var r = 0; r < 18; r++) s += shape("M" + f(-200 + r * 205) + " 360 L" + f(-200 + r * 205 + 150) + " 280 L" + f(-200 + r * 205 + 205) + " 360 Z", "#d8ccb0", true, 2.2);
  s += R(-200, FLOOR, 3700, 40, "#a59a86", 2.6, 0) + '<rect x="-200" y="' + FLOOR + '" width="3700" height="40" fill="url(#hatchD)"/>';
  // غرفة الغلاية تحت (البويلر) ومدخنة
  s += R(-200, FLOOR + 40, 3700, 500, "#d7cbb2", 2.2, 0);
  s += R(900, 930, 320, 150, "#7b6f5f", 2.6, 8) + R(930, 970, 160, 90, "#2c2522", 2, 4) + flames(1010, 1058, 140, t, o.fire == null ? 0.7 : o.fire) + T("الغلاية", 1060, 920, 30, INK, 800);
  s += R(1410, -200, 50, 1280, "#b6a98f", 2.6, 0) + steamPuffs(1435, -200, t, 1, 4, 1.6);
  s += pipe("M1220 1000 H1520 V880", 12, STEELD);   // بخار للغلايات
  // ١: سير ومية وسكاكين
  var cut = o.cut == null ? 1 : o.cut;
  s += R(40, 700, 420, 18, "#5c5f66", 2.2, 9); for (var i = 0; i < 9; i++) s += circle(52 + i * 50, 709, 7, STEEL, false, 1.6);
  for (var j = 0; j < 6; j++) { var xx = 40 + ((t * 70 + j * 75) % 300); s += caneStick(xx - 34, 686, xx + 34, 690 - hash(j) * 4, 12); }
  s += R(330, 600, 40, 120, "#7b6f5f", 2, 4);   // ماسكة السكاكين
  s += knife(390, 690, t, 8 * cut);
  for (var c = 0; c < 10; c++) { var q = (t * 1.6 + c / 10) % 1; s += caneStick(440 + q * 140, 700 + q * q * 120 + hash(c) * 10, 452 + q * 140, 708 + q * q * 120 + hash(c) * 10, 9); }
  if (o.wash) { s += pipe("M100 560 H300", 10) ; for (var n = 0; n < 4; n++) { s += R(124 + n * 46, 566, 14, 16, STEELD, 1.6, 2); for (var dd = 0; dd < 3; dd++) { var pp = (t * 2 + dd / 3 + n * 0.2) % 1; s += drop(131 + n * 46 + (dd - 1) * 8, 600 + pp * 80, 0.35, WATER); } } }
  // ٢: العصارات
  s += mill(MX[0], t, { glow: o.millGlow }) + mill(MX[1], t);
  s += pipe("M580 840 H1000", 12, STEELD) + R(560, 820, 460, 30, "#9aa0a6", 2.2, 4) + flow("M590 835 H990", t, JG);
  if (o.hot) { s += pipe("M" + f(MX[0] + 60) + " 470 H" + f(MX[1] + 40), 10, RUST); for (var hh = 0; hh < 3; hh++) { var xh = MX[0] + 90 + hh * 50; s += R(xh - 7, 476, 14, 14, RUST, 1.6, 2); for (var e = 0; e < 3; e++) { var pq = (t * 2 + e / 3 + hh * 0.3) % 1; s += drop(xh + (e - 1) * 7, 500 + pq * 60, 0.32, "#e58b6a"); } } s += steamPuffs(MX[0] + 140, 480, t, 1, 3, 0.6); }
  // التفل خارج من آخر عصارة لسير بيروح للغلاية
  s += R(1010, 760, 120, 14, "#5c5f66", 2, 7);
  for (var b = 0; b < 8; b++) { var bp = (t * 0.5 + b / 8) % 1; s += '<path d="M' + f(1010 + bp * 120) + ' ' + f(752) + ' q6 -8 12 0 t12 0" stroke="#c9b27a" stroke-width="6" fill="none"/>'; }
  if (o.bagasse) { s += pipe("M1130 770 L1130 900 L1000 960", 22, "#c9b27a"); s += flow("M1130 770 L1130 900 L1000 960", t, "#8f7a45"); }
  // ٣: تنك الجير
  var clear = o.clear || 0;
  s += pipe("M1000 840 H1170 V820", 12) + flow("M1000 840 H1165", t, JG);
  s += tank(1150, 520, 230, 300, JG, 0.85, JG);
  s += op(clear, R(1158, 812 - 284 * 0.85, 214, 284 * 0.85 * (1 - 0.22 * clear), JA, 0, 4));
  s += R(1158, 812 - 284 * 0.22 * clear, 214, 284 * 0.22 * clear, "#6b5034", 0, 4) + (clear > 0 ? '<rect x="1158" y="' + f(812 - 284 * 0.22 * clear) + '" width="214" height="' + f(284 * 0.22 * clear) + '" fill="url(#soilDots)"/>' : "");
  s += dots(t, 1166, 600, 200, 200 * (1 - clear * 0.5), Math.round(26 * (1 - clear * 0.7)), "#6b5034", 10);
  if (o.lime) { var lk = clamp(o.lime); s += G(1300, 470, 1, shape("M-40 -60 L40 -60 L48 20 L-48 20 Z", BONE, true, 2.4) + T("جير", 0, -8, 26, INK, 900), 25); for (var li = 0; li < 14; li++) { var lp = (t * 1.2 + li / 14) % 1; s += '<circle cx="' + f(1270 + hash(li) * 30 - lp * 20) + '" cy="' + f(500 + lp * 120) + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="1" opacity="' + f(lk) + '"/>'; } }
  s += R(1140, 820, 250, 20, "#7b6f5f", 2, 2);
  // ٤: غلايات التبخير
  s += pipe("M1380 790 H1450 V840 H2120", 12) + flow("M1380 790 H1450 V840 H2110", t, JA);
  var EV = [1560, 1730, 1900], EC = [JA, "#c9962f", SYR];
  EV.forEach(function (ex, k) {
    s += R(ex - 60, 520, 120, 300, STEEL, 2.6, 10) + '<path d="M' + f(ex - 60) + ' 530 Q' + f(ex) + ' 450 ' + f(ex + 60) + ' 530" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="2.6"/>' + R(ex - 12, 440, 24, 40, STEELD, 2, 2);
    var lv = 0.7 - k * 0.15; s += R(ex - 52, 812 - 280 * lv, 104, 280 * lv, EC[k], 0, 6);
    for (var bb = 0; bb < 5; bb++) { var bp2 = (t * 1.5 + bb / 5 + k) % 1; s += '<circle cx="' + f(ex - 40 + hash(bb + k * 7) * 80) + '" cy="' + f(806 - bp2 * 280 * lv) + '" r="' + f(4 + hash(bb) * 4) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>'; }
    s += steamPuffs(ex, 430, t, o.evap == null ? 0.7 : o.evap, 4, 0.8) + R(ex - 70, 820, 140, 20, "#7b6f5f", 2, 2);
  });
  // ٥: حلة التفريغ
  s += pipe("M2120 840 V800", 12) + shape("M2120 820 V560 Q2120 460 2240 460 Q2360 460 2360 560 V820 Q2240 860 2120 820 Z", STEEL, true, 2.6);
  var pc = o.panSyrup || SYR; s += shape("M2130 " + f(640) + " H2350 V815 Q2240 850 2130 815 Z", pc, false, 0);
  for (var vb = 0; vb < 6; vb++) { var vp = (t * 1.2 + vb / 6) % 1; s += '<circle cx="' + f(2150 + hash(vb + 3) * 180) + '" cy="' + f(820 - vp * 170) + '" r="' + f(5 + hash(vb) * 5) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/>'; }
  if (o.seed) s += sugarDots(t, 2140, 660, 200, 140, 40, o.seed, SUGAR);
  s += pipe("M2240 460 V400 H2420", 12) + G(2440, 400, 1, circle(0, 0, 36, "#7b6f5f", true, 2.4) + gearS(0, 0, 18, t, 4, STEEL, 8));
  if (o.vac) s += arrows(t, 2480, 400, 2600, 400, 4, BLUE, 40);
  s += R(2110, 820, 260, 20, "#7b6f5f", 2, 2);
  // ٦: الطارد المركزي
  var spin = o.spin == null ? 0.3 : o.spin;
  s += pipe("M2360 760 H2560 V600", 10, STEELD);
  s += R(2540, 560, 280, 260, "#9aa0a6", 2.6, 12) + R(2560, 580, 240, 200, "#eef0f1", 2, 8);
  s += G(2680, 680, 1, (function () { var g = R(-90, -90, 180, 180, STEEL, 2.4, 10) + R(-90, -90, 22, 180, SUGAR, 1.6, 4) + R(68, -90, 22, 180, SUGAR, 1.6, 4) + sugarDots(t * 0, -88, -86, 18, 172, 18, 1) + sugarDots(t * 0, 70, -86, 18, 172, 18, 1); for (var hh2 = 0; hh2 < 6; hh2++) g += line(-50 + hh2 * 20 + ((t * spin * 400) % 20), -86, -50 + hh2 * 20 + ((t * spin * 400) % 20), 86, PUTTY, 2); return g + line(0, -130, 0, -90, INK, 8) + R(-30, -146, 60, 20, "#7b6f5f", 2, 4); })());
  if (o.fling) for (var fl = 0; fl < 10; fl++) { var fp = (t * 2 + fl / 10) % 1, sd = fl % 2 ? 1 : -1; s += drop(2680 + sd * (92 + fp * 28), 620 + hash(fl) * 120 + fp * 30, 0.3, MOL); }
  s += pipe("M2680 820 V900", 12, STEELD) + R(2620, 900, 120, 90, MOL, 2.4, 8) + T("عسل أسود", 2680, 960, 22, "#f4e9d8", 800);
  // ٧: المجفف والشكاير
  s += G(3000, 640, 1, R(-120, -60, 240, 120, "#c7b89a", 2.6, 60) + '<rect x="-120" y="-60" width="240" height="120" rx="60" fill="url(#hatch)"/>' + (function () { var g = ""; for (var k2 = 0; k2 < 5; k2++) { var xx2 = -100 + ((t * 60 + k2 * 50) % 220); g += line(xx2, -58, xx2, 58, INK, 1.6, ' opacity=".5"'); } return g; })(), 6);
  if (o.dryAir) s += arrows(t, 2840, 700, 2950, 640, 4, ORANGE, 50);
  s += R(3080, 780, 360, 16, "#5c5f66", 2.2, 8);
  for (var sk = 0; sk < 3; sk++) { var sx = 3120 + ((t * 40 + sk * 110) % 320); s += sack(sx, 780, 0.8, o.bags == null ? 1 : o.bags); }
  return s;
}

// ───────────────────────── المشاهد ─────────────────────────
// 0: عود القصب اللي بنمصّه → سكر أبيض في الكوباية
function kitchen(t, o) {
  o = o || {}; var s = paper() + R(-700, 860, 2000, 400, "#d8cbb0", 2.6, 0) + R(360, 640, 320, 24, "#9b7651", 2.6, 4) + R(380, 664, 18, 196, "#7d5c3d", 2, 2) + R(640, 664, 18, 196, "#7d5c3d", 2, 2);
  s += teaGlass(470, 640, 0.9, t, 0.7, o.sugar);
  s += G(560, 640, 1, shape("M-40 0 L-34 -60 L34 -60 L40 0 Z", "#cfe3ea", false, 2.2) + sugarDots(0, -30, -54, 60, 50, 14, 1) + T("سكر", 0, -70, 22, BLUE, 900));
  var chew = Math.sin(t * 8) > 0;
  s += zizo(190, 860, 0.95, t, { hand: [70, -470], hold: function (hx, hy) { return caneStick(hx - 40, hy + 150, hx + 30, hy - 170, 18); } });
  return s;
}
shot(0, camMove([330, 620, 1.0], [400, 600, 1.12]), function (u, d, t) {
  var k = ease((u - 1.3) / 1.0);
  return kitchen(t, { sugar: u > 2.2 }) + label(250, 300, 120, 220, "عود القصب", OLIVE, ease((u - 0.4) / 0.6)) +
    '<path d="M280 260 Q420 160 470 420" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="' + f(500 * k) + ' 600"/>' + arrow(466, 400, 470, 440, ORANGE, 5, k > 0.95 ? 1 : 0) + label(500, 560, 590, 470, "سكر أبيض", BLUE, ease((u - 2.4) / 0.6));
});
// 1: طب إزاي؟
shot(1, camMove([400, 560, 1.1], [380, 560, 1.15]), function (u, d, t) {
  return kitchen(t, { sugar: true }) + qMark(380, 330, u / 0.3, t, 1.2);
});
// 2: من عيلة النجيل، قريب الرز والقمح، طوله ٤ متر
function rice(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) { var a = -20 + i * 10; g += '<g transform="rotate(' + f(a + Math.sin(t * 2 + i) * 3) + ')">' + line(0, 0, 0, -160, LEAFD, 4); for (var j = 0; j < 5; j++) g += E(8 + j * 3, -120 + j * 14 - 20, 6, 10, "#e9d58a", 1.4); g += '</g>'; } return G(x, y, s, g); }
function wheat(x, y, s, t) { var g = ""; for (var i = 0; i < 4; i++) { var a = -15 + i * 10; g += '<g transform="rotate(' + f(a + Math.sin(t * 2 + i) * 3) + ')">' + line(0, 0, 0, -170, "#c9a24a", 4); for (var j = 0; j < 6; j++) g += E(-7, -150 + j * 10, 6, 9, "#e0b85a", 1.4) + E(7, -146 + j * 10, 6, 9, "#e0b85a", 1.4); g += '</g>'; } return G(x, y, s, g); }
shot(2, camMove([320, 560, 0.95], [300, 500, 0.85]), function (u, d, t) {
  var r = ease((u - 2.6) / 1.6), top = FLOOR - 560 * r;
  var s = field(t, { gap: true }) + zizo(330, FLOOR, 0.62, t, { hand: [80, -330] });
  s += pbub(470, 230, (u - 0.6) / 0.4, card(-150, -46, 300, 92) + T("عيلة النجيل", 0, 16, 40, OLIVE, 900));
  s += pbub(160, 400, (u - 1.4) / 0.4, card(-80, -110, 160, 230) + rice(0, 90, 0.9, t) + T("رز", 0, -78, 30, INK, 800));
  s += pbub(470, 420, (u - 1.9) / 0.4, card(-80, -110, 160, 230) + wheat(0, 90, 0.9, t) + T("قمح", 0, -78, 30, INK, 800));
  if (r > 0) s += op(clamp((u - 2.4) / 0.3), line(560, FLOOR, 560, top, INK, 4) + line(540, FLOOR, 580, FLOOR, INK, 4) + line(540, top, 580, top, INK, 4) + (function () { var g = ""; for (var m = 1; m <= 4; m++) { var yy = FLOOR - 140 * m; if (yy >= top - 1) g += line(548, yy, 572, yy, INK, 3) + T(ar(m), 600, yy + 10, 26, INK, 800, "start"); } return g; })()) + tag("٤ متر", 470, top - 60, (u - 3.8) / 0.4, ORANGE, 34);
  return s;
});
// 3: سنة في الأرض، الورق بيمسك الشمس ويحوّله لسكر ويخزّنه في العود
shot(3, camMove([320, 560, 0.9], [330, 600, 1.0]), function (u, d, t) {
  var m = counter(u, 0.2, 1.8, 1, 12), k = clamp((u - 2.2) / 2.2);
  var s = field(t, { sun: [500, 120] }) + calPage(130, 190, ar(m), 1, "شهر");
  if (u > 1.9) for (var i = 0; i < 4; i++) s += waveRay(500, 120, 200 + i * 80, 380 + hash(i) * 40, t, ORANGE, 6, 26, clamp((u - 1.9) / 0.6), 3);
  s += inset(320, 640, 150, caneStick(0, 170, 0, -170, 110) + sugarDots(t, -40, -150, 80, 300, 50, k) + arrow(0, -200, 0, -60, LEAFD, 6, k), (u - 2.6) / 0.4) + label(400, 700, 520, 820, "سكر", BLUE, ease((u - 3.6) / 0.5));
  return s;
});
// 4: الصعيد: قنا وأسوان وسوهاج
shot(4, camMove([340, 540, 0.95], [370, 630, 1.6]), function (u, d, t) {
  return egyptMap(t) + pin(320, 566, (u - 1.2) / 0.4, t, ORANGE) + T("سوهاج", 296, 572, 24, INK, 800, "end") + op(0, "") +
    pin(386, 592, (u - 1.9) / 0.4, t, ORANGE) + T("قنا", 408, 598, 24, INK, 800, "start") +
    pin(402, 708, (u - 2.5) / 0.4, t, ORANGE) + T("أسوان", 424, 714, 24, INK, 800, "start") + tag("الصعيد", 220, 680, (u - 0.6) / 0.4, OLIVE, 32);
});
// 5: التريلا لازم توصل المصنع في خلال يوم والسكر بيبوظ
shot(5, camMove([300, 640, 0.95], [320, 620, 1.0]), function (u, d, t) {
  var s = road(t) + truck(520, 900, t) + clockF(150, 300, 0.95, u / d * 6.28, (u - 1.0) / 0.4) + tag("خلال يوم", 150, 440, (u - 1.6) / 0.4, ORANGE, 30);
  var k = clamp((u - 3.4) / 1.4);
  s += inset(480, 330, 120, caneStick(-160, 60, 160, -60, 90, k > 0.5 ? "#a8a050" : CANE) + sugarDots(t, -100, -40, 200, 80, 26, 1, k > 0.3 ? "#b88a5a" : SUGAR), (u - 3.0) / 0.4) + tag("بيبوظ", 480, 480, (u - 4.0) / 0.4, ORANGE, 30);
  return s;
});
// 6: غسيل وتقطيع بسكاكين بتلف
shot(6, camMove([260, 640, 1.0], [340, 660, 1.25]), function (u, d, t) {
  return factory(t, { wash: true }) + tag("المصنع", 260, 400, (u - 0.2) / 0.4, INK, 32) + label(180, 600, 140, 500, "مية", BLUE, ease((u - 1.0) / 0.6)) + label(390, 640, 470, 560, "سكاكين", ORANGE, ease((u - 2.4) / 0.6));
});
// 7: العصّارات: تلات سلندرات
shot(7, camMove([620, 660, 0.95], [700, 660, 1.2]), function (u, d, t) {
  return factory(t, { millGlow: ease((u - 2.4) / 0.8) }) + label(MX[1] - 100, 560, MX[1] - 60, 440, "عصّارات", OLIVE, ease((u - 0.8) / 0.6)) +
    callout("١", MX[0], 610, (u - 2.6) / 0.3) + callout("٢", MX[0] - 56, 708, (u - 2.9) / 0.3) + callout("٣", MX[0] + 56, 708, (u - 3.2) / 0.3);
});
// 8: مية سخنة مع كل عصرة
shot(8, camMove([790, 620, 1.1], [790, 600, 1.25]), function (u, d, t) {
  return factory(t, { hot: u > 0.8 }) + tag("مية سخنة", 790, 380, (u - 1.2) / 0.4, ORANGE, 30) + label(900, 790, 1000, 700, "آخر نقطة", JG, ease((u - 2.8) / 0.6));
});
// 9: العصير أخضر غامق ومليان طين
shot(9, camMove([900, 740, 1.0], [1000, 700, 1.0]), function (u, d, t) {
  return factory(t) + inset(880, 500, 150, '<rect x="-160" y="-160" width="320" height="320" fill="' + JG + '"/>' + dots(t, -150, -150, 300, 300, 40, "#5b3f22", 25) + dots(t + 3, -150, -150, 300, 300, 20, "#2f4a1c", 18), (u - 0.6) / 0.4) +
    label(880, 560, 760, 690, "طين وشوائب", "#6b5034", ease((u - 1.8) / 0.6));
});
// 10: يسخنوه ويحطوا جير والشوائب تنزل
shot(10, camMove([1240, 640, 1.05], [1260, 680, 1.15]), function (u, d, t) {
  var c = ease((u - 1.6) / 1.8);
  return factory(t, { lime: clamp((u - 0.8) / 0.4), clear: c }) + heatWaves(1265, 860, 200, t, 1, 4) + label(1300, 790, 1440, 760, "الشوائب", "#6b5034", ease((u - 2.8) / 0.6));
});
// 11: غلايات تبخّر المية لحد ما يبقى شربات تقيل
shot(11, camMove([1600, 640, 0.85], [1820, 640, 0.95]), function (u, d, t) {
  return factory(t, { clear: 1, evap: 1 }) + label(1560, 600, 1480, 380, "غلايات", OLIVE, ease((u - 0.6) / 0.6), 28) + label(1730, 380, 1820, 290, "المية بتتبخر", BLUE, ease((u - 1.8) / 0.6), 28) + label(1900, 720, 2010, 620, "شربات", ORANGE, ease((u - 3.0) / 0.6), 28);
});
// 12: لو غليته على النار عادي يتحرق ويبقى كراميل
shot(12, camMove([320, 560, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = clamp((u - 1.0) / 2.0), col = k < 0.5 ? SYR : (k < 0.8 ? "#7a4314" : "#3a1f0c");
  var s = paper() + R(120, 760, 400, 90, "#5c5f66", 2.6, 8) + flames(320, 760, 260, t, 1.4);
  s += shape("M150 600 H490 L470 740 Q320 770 170 740 Z", STEELD, true, 2.6) + shape("M164 640 H476 L466 726 Q320 752 174 726 Z", col, false, 0) + line(490, 610, 610, 590, INK, 12) + line(490, 610, 610, 590, "#3b3b3f", 8);
  for (var i = 0; i < 6; i++) { var p = (t * 1.5 + i / 6) % 1; s += '<circle cx="' + f(190 + hash(i) * 260) + '" cy="' + f(700 - p * 50) + '" r="' + f(6 + hash(i + 1) * 6) + '" fill="none" stroke="#fff" stroke-width="2" opacity="' + f(1 - p) + '"/>'; }
  if (k > 0.6) s += steamPuffs(320, 580, t, 1, 4, 1).replace(/#fff/g, "#6a5a50");
  return s + numBox("١٢٠°+", 320, 470, (u - 0.6) / 0.4, 26) + tag("كراميل", 320, 330, (u - 2.6) / 0.4, ORANGE, 34) + crossMark(520, 330, 1.2, (u - 2.9) / 0.4);
});
// 13: حلل مقفولة بيشفطوا منها الهوا، فالشربات يغلي على ٧٠ بس
shot(13, camMove([2260, 600, 0.95], [2320, 600, 1.0]), function (u, d, t) {
  var v = counter(u, 2.4, 3.8, 100, 70);
  return factory(t, { clear: 1, vac: u > 0.9 }) + label(2240, 470, 2120, 380, "حلة مقفولة", OLIVE, ease((u - 0.3) / 0.6)) + tag("الهوا", 2520, 330, (u - 1.2) / 0.4, BLUE, 28) +
    therm(2060, 760, 0.8, 0.7 - (100 - v) / 100) + pbub(2060, 410, (u - 2.4) / 0.4, card(-80, -50, 160, 92) + T(ar(v) + "°", 0, 24, 50, ORANGE, 900));
});
// 14: بودرة سكر ناعمة زي البذرة والبلورات تكبر حواليها
shot(14, camMove([2240, 640, 1.1], [2240, 600, 1.15]), function (u, d, t) {
  var k = clamp((u - 0.4) / 1.2), g = clamp((u - 2.0) / 2.0), inner = '<rect x="-160" y="-160" width="320" height="320" fill="' + SYR + '"/>';
  for (var i = 0; i < 7; i++) { var cx = -90 + (i % 4) * 60 + (i > 3 ? 30 : 0), cy = i > 3 ? 60 : -40; inner += crystal(cx, cy, 0.5 + g * 1.4, i * 25); }
  return factory(t, { clear: 1, seed: k }) + G(2300, 380, 1, shape("M-30 -60 L30 -60 L40 30 L-40 30 Z", BONE, true, 2.4) + T("بودرة", 0, -6, 22, INK, 900), 30) +
    inset(2240, 420, 140, inner, (u - 1.6) / 0.4) + label(2240, 520, 2050, 420, "البلورات", BLUE, ease((u - 2.8) / 0.6));
});
// 15: طارد مركزي بيلف أكتر من ١٠٠٠ لفة
shot(15, camMove([2600, 640, 1.0], [2680, 660, 1.2]), function (u, d, t) {
  var sp = 0.3 + 2 * clamp((u - 0.6) / 1.6), v = counter(u, 0.8, 3.0, 0, 1000);
  return factory(t, { clear: 1, spin: sp }) + label(2680, 600, 2560, 460, "طارد مركزي", OLIVE, ease((u - 0.4) / 0.6)) + pbub(2680, 420, (u - 1.4) / 0.4, card(-140, -50, 280, 96) + T(ar(v) + " لفة", 0, 22, 42, ORANGE, 900));
});
// 16: البلورات جوه زي الهدوم في الغسالة، والسايل يطير برا
function washer(t) { var g = R(-100, -120, 200, 240, BONE, 2.6, 14) + circle(0, 10, 70, "#bfd6e2", false, 3) + circle(0, 10, 54, "#e7f0f4", false, 2); for (var i = 0; i < 4; i++) { var a = t * 8 + i * 1.6; g += E(Math.cos(a) * 34, 10 + Math.sin(a) * 34, 16, 10, ["#c8623f", "#46698a", "#6b7d3c", "#e0b85a"][i], 1.6); } return g + R(-80, -106, 60, 14, PUTTY, 1.6, 4) + circle(60, -100, 8, ORANGE, false, 1.6); }
shot(16, camMove([2680, 680, 1.25], [2680, 680, 1.35]), function (u, d, t) {
  return factory(t, { clear: 1, spin: 2.3, fling: u > 1.6 }) + label(2600, 600, 2520, 520, "البلورات", BLUE, ease((u - 0.3) / 0.6)) + inset(2840, 470, 90, washer(t), (u - 0.8) / 0.4) + label(2790, 700, 2860, 800, "السايل", "#5b3f22", ease((u - 2.4) / 0.6));
});
// 17: السايل ده هو العسل الأسود اللي بناكله مع الطحينة
shot(17, camMove([2680, 860, 1.25], [2690, 820, 1.3]), function (u, d, t) {
  var plate = E(0, 20, 120, 40, BONE, 2.6) + '<path d="M-80 18 Q-30 -10 20 14 T80 16" stroke="' + MOL + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-60 30 Q0 50 60 26" stroke="#e8d3a8" stroke-width="18" fill="none" stroke-linecap="round"/>' + T("طحينة", 40, 90, 24, INK, 800) + T("عسل أسود", -40, -40, 24, INK, 800);
  return factory(t, { clear: 1, spin: 2.3, fling: true }) + ring(2680, 945, 80, t, ease((u - 0.6) / 0.6)) + pbub(2540, 700, (u - 1.8) / 0.4, card(-140, -100, 280, 200) + plate);
});
// 18: البلورات تتنشف بهوا سخن وتتعبى في شكاير
shot(18, camMove([3020, 660, 0.95], [3200, 680, 1.0]), function (u, d, t) {
  return factory(t, { clear: 1, dryAir: true, bags: clamp((u - 1.4) / 0.4) }) + label(3000, 590, 2900, 480, "هوا سخن", ORANGE, ease((u - 0.4) / 0.6)) + label(3200, 700, 3260, 560, "شكاير", OLIVE, ease((u - 2.0) / 0.6));
});
// 19: طن القصب يطلّع حوالي ١٠٠ كيلو سكر بس
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + R(-700, 820, 2000, 400, "#d8cbb0", 2.6, 0);
  var k = clamp(u / 0.8);
  for (var i = 0; i < 26; i++) { var r = Math.floor(i / 6); if (hash(i + 4) > k + 0.2) continue; s += caneStick(40 + hash(i) * 20 + (i % 6) * 6, 800 - r * 28 - (i % 6) * 6, 260 + hash(i + 2) * 30, 790 - r * 28 - (i % 6) * 8, 16); }
  s += tag("طن قصب", 160, 560, (u - 0.4) / 0.4, OLIVE, 30) + arrow(330, 720, 420, 720, ORANGE, 6, ease((u - 1.2) / 0.5)) + sack(510, 820, 0.85, (u - 1.6) / 0.4) + tag("١٠٠ كيلو", 510, 600, (u - 2.0) / 0.4, ORANGE, 32);
  return s;
});
// 20: التفل بيتولّع في الغلايات ويشغّل المصنع
shot(20, camMove([1000, 640, 0.5], [1150, 600, 0.42]), function (u, d, t) {
  return factory(t, { clear: 1, bagasse: true, fire: 0.8 + clamp((u - 1.0) / 1.0) }) + tag("التفل", 1250, 700, (u - 0.3) / 0.4, "#8f7a45", 56) + tag("بيشغّل المصنع", 1050, 220, (u - 2.0) / 0.4, ORANGE, 60);
});
// 21: «شاركارا» = حصى صغير
shot(21, camMove([320, 540, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var s = paper() + pbub(320, 300, u / 0.4, card(-230, -110, 460, 220, "#f1e2bd") + T("śarkarā", 0, -20, 50, "#7a4a22", 900) + T("«شاركارا»", 0, 60, 50, ORANGE, 900));
  var k = clamp((u - 2.6) / 0.6), inner1 = "", inner2 = "";
  for (var i = 0; i < 9; i++) { inner1 += crystal(-60 + (i % 3) * 60 + hash(i) * 10, -50 + Math.floor(i / 3) * 50, 1.1, i * 37); inner2 += E(-60 + (i % 3) * 60 + hash(i + 3) * 10, -50 + Math.floor(i / 3) * 50, 24, 18, ["#a89f92", "#8a8070", "#c4b8a6"][i % 3], 2); }
  s += inset(180, 680, 120, '<rect x="-130" y="-130" width="260" height="260" fill="' + PAPER + '"/>' + inner2, (u - 1.6) / 0.4) + T("حصى", 180, 850, 34, INK, 900) + op(k, inset(460, 680, 120, '<rect x="-130" y="-130" width="260" height="260" fill="#cfe3ea"/>' + inner1, 1) + T("سكر", 460, 850, 34, BLUE, 900) + T("=", 320, 700, 80, ORANGE, 900));
  return s;
});
