// ليه الطفل يرضع سنتين: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور 4–6 على رسمة واحدة (لوحة العناصر)، والسطور 8–13 على رسمة واحدة: قطاع في أمعاء الطفل (gutSec).
var STILL = {};
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || MILK) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }

// ── الألوان ──
var BSK = "#f6d2b8", BSKS = "#e5ad8e", MSK = "#f2c7a6", MSKS = "#dca383", HAIR = "#3b2c24", BLANK = "#a9c3cf", DRESS = "#d8a93a", SLEEVE = "#4f7aa0", GOWN = "#dfe9ec",
    MILK = "#fbf8ee", MILKT = "#e6eff1", CREAM = "#f3dc9a", AREO = "#c98b70", CAVE = "#a8524f", TONG = "#d8726b", PAL = "#e59a8f", AIRC = "#f1dcd4", FATB = "#f6e6bf",
    ALV = "#f4c8bd", DUCT = "#ecb6a6", NERVE = "#e2a922", PRL = "#8a6bb0", OXY = "#d9668c", VEIN = "#b8483e", AIRB = "#7fb0d0", WALL = "#e9dcc2", FLOOR = "#cdb48e";

// ══ البيبي من قدام (ملفوف في بطانية) ══
// o.turn: لفة الراس (-1 شمال لـ1 يمين)، o.mouth: فتحة البق 0..1، o.cry: بيعيط
function babyFront(x, y, s, t, o) {
  o = o || {}; var tr = o.turn || 0, m = clamp(o.mouth || 0), br = Math.sin(t * 2.4) * 2, g = "";
  // البطانية
  g += shape("M-118 70 C-128 160 -100 250 -60 280 L60 280 C100 250 128 160 118 70 C80 40 -80 40 -118 70 Z", BLANK, true, 2.6);
  g += '<path d="M-118 74 C-60 120 60 120 118 74" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-40 140 C-20 200 30 230 70 250" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  // الراس
  var h = '<g transform="rotate(' + f(tr * 12) + ' 0 60)">';
  h += E(-84, -20, 13, 20, BSK, 2.2) + E(84, -20, 13, 20, BSK, 2.2);
  h += circle(0, -30 + br * 0.3, 86, BSK, false, 2.6);
  h += '<path d="M-20 -114 q10 -22 26 -8 q8 -18 22 -2" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var dx = tr * 22;
  if (o.cry) h += '<path d="M' + f(-44 + dx) + ' -44 l18 6 l-18 6 M' + f(44 + dx) + ' -44 l-18 6 l18 6" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else h += '<path d="M' + f(-46 + dx) + ' -40 q12 9 24 0 M' + f(22 + dx) + ' -40 q12 9 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  h += circle(-48 + dx, -4, 13, "#f0a58e", false, 0) + circle(48 + dx, -4, 13, "#f0a58e", false, 0);
  h += '<path d="M' + f(-4 + dx) + ' -18 q4 6 8 0" stroke="' + BSKS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if (m > 0.05) h += E(dx, 16 + m * 6, 9 + m * 14, 3 + m * 17, "#8a3b3b", 2.4) + (m > 0.4 ? E(dx, 26 + m * 10, 6 + m * 8, 3 + m * 4, TONG, 0) : "");
  else h += '<path d="M' + f(-9 + dx) + ' 16 q9 6 18 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if (o.cry) { var p = wrap(t * 1.2, 0, 1); h += op(1 - p, dropS(-44 + dx, -20 + p * 40, 0.25, "#bfe0ef") + dropS(44 + dx, -20 + p * 40, 0.25, "#bfe0ef")); }
  g += h + '</g>';
  return G(x, y, s, g);
}
// صباع داخل من اليمين (طرفه عند x,y)
function finger(x, y, s, dir) { dir = dir || 1; return G(x, y, s, '<g transform="scale(' + dir + ' 1)">' + shape("M0 -16 C-14 -16 -18 0 -14 10 C-10 18 0 18 10 16 L240 22 L240 -22 Z", MSK, false, 2.4) + '<path d="M-8 -10 C-4 -14 8 -14 12 -8 L10 6 C4 8 -4 8 -8 4 Z" fill="#f7e2d4" stroke="' + INK + '" stroke-width="1.6"/><path d="M70 -14 q6 14 0 30 M110 -18 q6 16 0 36" stroke="' + MSKS + '" stroke-width="2" fill="none"/></g>'); }
// موجات لمسة
function touchFx(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 2; i++) { var p = wrap(t * 1.6 + i / 2, 0, 1); s += op((1 - p) * k, '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(10 + p * 34) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'); } return s; }

// ══ البيبي من الجنب (وشه لليمين) ══
function babySide(x, y, s, t, o) {
  o = o || {}; var m = clamp(o.mouth || 0), g = "", sk = Math.sin(t * 7) * (o.suck || 0);
  g += shape("M-30 40 C-120 20 -210 60 -200 140 C-190 200 -60 210 10 150 C30 120 20 70 -30 40 Z", BLANK, true, 2.6);
  g += circle(0, 0, 70, BSK, false, 2.6);
  g += '<path d="M-40 -58 q8 -18 22 -6 q6 -16 20 -4" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += E(-10, 6, 11, 16, BSK, 2) + '<path d="M-12 0 q5 6 0 12" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  g += '<path d="M30 -14 q10 7 20 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 -28 q10 -5 22 0" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>';
  g += circle(34, 18, 12, "#f0a58e", false, 0);
  g += '<path d="M66 -2 q10 6 2 14" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (m > 0.05) g += '<path d="M70 ' + f(24 - m * 4) + ' L52 ' + f(28) + ' L68 ' + f(32 + m * 20) + ' Z" fill="#8a3b3b" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  else g += '<path d="M56 28 q8 2 12 -2" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M40 ' + f(50 + sk) + ' q16 4 26 -4" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';   // الدقن بتتحرك مع المص
  return G(x, y, s, g);
}
// صدر الأم من الجنب (داخل من اليمين) والحلمة عند (nx, ny)
function breastSide(nx, ny, t, o) {
  o = o || {}; var s = "";
  s += '<path d="M700 ' + f(ny - 260) + ' C620 ' + f(ny - 250) + ' ' + f(nx + 40) + ' ' + f(ny - 160) + ' ' + f(nx + 6) + ' ' + f(ny - 30) + ' C' + f(nx - 6) + ' ' + f(ny + 60) + ' ' + f(nx + 60) + ' ' + f(ny + 170) + ' 700 ' + f(ny + 190) + ' Z" fill="' + MSK + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += clipD('M700 ' + f(ny - 260) + ' C620 ' + f(ny - 250) + ' ' + f(nx + 40) + ' ' + f(ny - 160) + ' ' + f(nx + 6) + ' ' + f(ny - 30) + ' C' + f(nx - 6) + ' ' + f(ny + 60) + ' ' + f(nx + 60) + ' ' + f(ny + 170) + ' 700 ' + f(ny + 190) + ' Z', E(nx - 10, ny, 46, 58, AREO, 0));
  s += '<path d="M' + f(nx + 4) + ' ' + f(ny - 12) + ' C' + f(nx - 18) + ' ' + f(ny - 14) + ' ' + f(nx - 20) + ' ' + f(ny + 14) + ' ' + f(nx + 4) + ' ' + f(ny + 12) + ' Z" fill="' + AREO + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الفستان والدراع اللي شايل البيبي
  s += '<path d="M700 ' + f(ny - 420) + ' L700 ' + f(ny - 230) + ' C640 ' + f(ny - 220) + ' ' + f(nx + 70) + ' ' + f(ny - 190) + ' ' + f(nx + 30) + ' ' + f(ny - 120) + ' L' + f(nx + 10) + ' ' + f(ny - 420) + ' Z" fill="' + DRESS + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M700 ' + f(ny - 420) + ' L700 ' + f(ny - 230) + ' C640 ' + f(ny - 220) + ' ' + f(nx + 70) + ' ' + f(ny - 190) + ' ' + f(nx + 30) + ' ' + f(ny - 120) + ' L' + f(nx + 10) + ' ' + f(ny - 420) + ' Z" fill="url(#hatch)" opacity=".5"/>';
  return s;
}

// ══ حاجات تانية ══
function bassinet(x, y, t) { return R(x - 150, y + 60, 300, 26, "#b9bcc0", 2.4, 6) + line(x - 120, y + 86, x - 140, y + 300, INK, 6) + line(x + 120, y + 86, x + 140, y + 300, INK, 6) + circle(x - 140, y + 306, 10, "#3b3f46") + circle(x + 140, y + 306, 10, "#3b3f46"); }
function wallClock(x, y, r, t, sp) { var a = t * (sp || 6), b = t * (sp || 6) / 12, s = circle(x, y, r, BONE, false, 3); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; s += line(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8, x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92, INK, i % 3 ? 2 : 4); } return s + line(x, y, x + Math.sin(b) * r * 0.5, y - Math.cos(b) * r * 0.5, INK, 6) + line(x, y, x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, ORANGE, 4) + circle(x, y, 6, INK, false, 0); }
function room() { return R(-300, -300, 1240, 1700, WALL, 0, 0) + '<rect x="-300" y="-300" width="1240" height="1700" fill="url(#grid)" opacity=".5"/>' + R(-300, 860, 1240, 600, FLOOR, 0, 0) + line(-300, 860, 940, 860, INK, 2.4); }
function glass(x, y, lv, col, t, fat) {
  var s = "", top = y + 180 - 300 * lv, body = "M" + f(x - 90) + " " + f(y - 120) + " L" + f(x - 70) + " " + f(y + 180) + " L" + f(x + 70) + " " + f(y + 180) + " L" + f(x + 90) + " " + f(y - 120) + " Z";
  s += clipD(body, R(x - 100, top + Math.sin(t * 3) * 3, 200, 400, col, 0, 0) + (fat ? dots(t, x - 80, top + 10, 160, y + 170 - top, Math.round(30 * fat), "#e8c25c", 10) : ""));
  return s + '<path d="' + body + '" fill="url(#glass)" opacity=".25" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + f(x - 70) + ' ' + f(y - 100) + ' L' + f(x - 56) + ' ' + f(y + 150) + '" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>';
}
function babyBody(x, y, s, t, o) {
  o = o || {}; var g = "", kick = Math.sin(t * 4) * 6;
  g += '<path d="M-40 120 L' + f(-70 - kick) + ' 220 M40 120 L' + f(70 + kick) + ' 220" stroke="' + INK + '" stroke-width="34" stroke-linecap="round"/><path d="M-40 120 L' + f(-70 - kick) + ' 220 M40 120 L' + f(70 + kick) + ' 220" stroke="' + BSK + '" stroke-width="29" stroke-linecap="round"/>';
  g += '<path d="M-60 -30 L' + f(-120) + ' ' + f(30 + kick) + ' M60 -30 L120 ' + f(30 - kick) + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-60 -30 L' + f(-120) + ' ' + f(30 + kick) + ' M60 -30 L120 ' + f(30 - kick) + '" stroke="' + BSK + '" stroke-width="25" stroke-linecap="round"/>';
  g += E(0, 40, 78, 105, BSK, 2.6);
  g += shape("M-74 80 C-60 150 60 150 74 80 C40 96 -40 96 -74 80 Z", "#fbfaf4", false, 2.4);
  g += circle(0, 52, 4, BSKS, false, 0);
  if (o.stom) { g += '<circle cx="18" cy="6" r="' + f(36 + Math.sin(t * 4) * 3) + '" fill="url(#glowO)" opacity="' + f(o.stom * 0.7) + '"/>' + op(o.stom, shape("M8 -8 C22 -16 34 -6 30 8 C26 20 12 22 6 14 C2 8 2 -2 8 -8 Z", "#e8857a", true, 2)); }
  g += circle(0, -110, 72, BSK, false, 2.6) + '<path d="M-20 -178 q10 -18 24 -4 q8 -16 22 -2" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-38 -118 q10 8 20 0 M18 -118 q10 8 20 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(-40, -90, 10, "#f0a58e", false, 0) + circle(40, -90, 10, "#f0a58e", false, 0) + '<path d="M-8 -80 q8 6 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}
function cherry(x, y, s) { return G(x, y, s, '<path d="M0 -20 C4 -50 20 -64 34 -70" stroke="#5b6b2c" stroke-width="4" fill="none"/>' + shape("M30 -72 C44 -84 60 -74 56 -62 C46 -60 36 -64 30 -72 Z", OLIVE, false, 1.8) + circle(0, 0, 24, "#b8353a", false, 2.4) + '<path d="M-10 -8 a10 10 0 0 1 8 -8" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); }
function spoon(x, y, s, k) { return G(x, y, s, R(-140, -8, 140, 16, "#c9ccd0", 2.2, 8) + E(34, 0, 44, 28, "#c9ccd0", 2.4) + E(34, 0, 32 * k, 18 * k, MILK, k > 0 ? 1.4 : 0)); }
// الأم نايمة على ضهرها (راسها شمال)
function momLying(t) {
  var s = "", br = Math.sin(t * 1.6) * 3;
  s += R(-40, 700, 720, 60, "#9a6a3e", 2.6, 8) + R(-40, 660, 720, 50, "#f5f1e6", 2.4, 12);
  s += '<ellipse cx="90" cy="640" rx="90" ry="30" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M170 662 C180 ' + f(590 - br) + ' 250 ' + f(560 - br) + ' 300 ' + f(590 - br) + ' C340 ' + f(560 - br) + ' 440 ' + f(530 - br) + ' 500 590 C560 600 660 610 700 640 L700 664 L170 664 Z" fill="' + GOWN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M470 600 C540 590 640 600 700 620 L700 664 L470 664 Z" fill="' + BLANK + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M470 600 C540 590 640 600 700 620 L700 664 L470 664 Z" fill="url(#hatch)" opacity=".5"/>';
  s += circle(60, 600, 22, HAIR, false, 1.8) + circle(120, 608, 42, MSK, false, 2.4);
  s += '<path d="M84 600 C80 560 140 548 160 590 C140 578 110 580 96 612 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<path d="M132 590 q8 -4 14 2" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M150 626 q6 4 12 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return s;
}
// بيبي بيزحف على بطنه (وشه للشمال)
function babyCrawl(x, y, s, t, crawl) {
  var w = Math.sin(t * 6) * crawl, g = "";
  g += '<path d="M40 10 L' + f(80 + w * 14) + ' 30 M30 14 L' + f(70 - w * 14) + ' 36" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M40 10 L' + f(80 + w * 14) + ' 30 M30 14 L' + f(70 - w * 14) + ' 36" stroke="' + BSK + '" stroke-width="15" stroke-linecap="round"/>';
  g += E(20, 0, 56, 30, BSK, 2.4) + shape("M50 -12 C70 -10 80 10 66 24 C56 26 46 20 44 10 Z", "#fbfaf4", false, 2);
  g += '<path d="M-14 6 L' + f(-44 - w * 16) + ' 30" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M-14 6 L' + f(-44 - w * 16) + ' 30" stroke="' + BSK + '" stroke-width="15" stroke-linecap="round"/>';
  g += circle(-52, -18 + w * 2, 36, BSK, false, 2.4) + '<path d="M-60 -52 q8 -12 20 -2" stroke="' + HAIR + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-74 -22 q-6 6 0 10" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(-62, -6, 7, "#f0a58e", false, 0) + '<path d="M-88 -16 q-6 4 -2 10" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2"/>';
  return G(x, y, s, g);
}
function scent(x0, y0, x1, y1, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), waveRay(x0 + i * 14, y0, lerp(x0, x1, p) + i * 8, lerp(y0, y1, p), t, "#b58bc4", 6, 26, 1, 3.4)); } return s; }
function pillI(text, x, y, on) { return pill(text, x, y, on, 22); }

// ══ رسومات جديدة للفيديو ده ══
var GUTW = "#e9a79a", GUTD = "#cf7f72", LUMEN = "#f4ead0", IGA = "#4f86b8", MICRO = "#7d9a3c", WBC = "#f7f4ff", BRAIN = "#eab3b0", RIB = "#e58aa6";
// الأم قاعدة على كنبة وشايلة الطفل (وشها لليمين)
function momSit(x, y, s, t, o) {
  o = o || {}; var g = "", br = Math.sin(t * 1.6) * 2;
  g += R(-230, 170, 470, 130, "#8f9e7a", 2.6, 18) + R(-250, 30, 70, 270, "#7f8e6a", 2.6, 16) + R(-230, 280, 470, 40, "#6f7d5c", 2.4, 8);   // الكنبة
  g += line(-200, 320, -200, 360, INK, 8) + line(210, 320, 210, 360, INK, 8);
  g += '<path d="M40 190 L190 196 L190 330 M150 196 L150 330" stroke="' + INK + '" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M40 190 L190 196 L190 330 M150 196 L150 330" stroke="#3d4a5c" stroke-width="34" stroke-linecap="round" fill="none"/>';
  g += E(196, 338, 26, 10, INK, 0) + E(156, 338, 26, 10, INK, 0);
  g += '<path d="M-80 ' + f(-70 + br) + ' C-90 20 -100 150 -90 210 L80 210 C90 150 70 20 40 ' + f(-70 + br) + ' Z" fill="' + DRESS + '" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-80 ' + f(-70 + br) + ' C-90 20 -100 150 -90 210 L80 210 C90 150 70 20 40 ' + f(-70 + br) + ' Z" fill="url(#hatch)" opacity=".45"/>';
  g += R(-16, -108, 30, 40, MSK, 2.2, 6);   // الرقبة
  g += circle(-34, -180, 26, HAIR, false, 2) + circle(0, -150, 52, MSK, false, 2.6);
  g += '<path d="M-52 -150 C-60 -210 30 -220 50 -168 C30 -186 -10 -184 -30 -150 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M18 -152 q8 -5 16 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(26, -128, 9, "#f0a58e", false, 0) + '<path d="M40 -116 q-8 6 -16 2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(-6, -128, 5, ORANGE, false, 1.2);
  if (o.kid !== false) g += babyFront(90, 40 + br, 0.5, t, { turn: -0.6 });
  g += '<path d="M-60 -40 C-40 60 40 110 150 70" stroke="' + INK + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-60 -40 C-40 60 40 110 150 70" stroke="' + SLEEVE + '" stroke-width="28" fill="none" stroke-linecap="round"/>' + circle(156, 66, 15, MSK, false, 2);
  if (o.glow) g += op(o.glow, '<circle cx="0" cy="-10" r="' + f(150 + Math.sin(t * 3) * 6) + '" fill="url(#glowW)"/>');
  return G(x, y, s, g);
}
// كرسي أكل أطفال
function highChair(x, y, s) { return G(x, y, s, line(-90, 0, -120, 330, INK, 10) + line(90, 0, 120, 330, INK, 10) + line(-110, 200, 110, 200, INK, 6) + R(-110, -150, 220, 160, "#d6a24a", 2.6, 14) + R(-150, -10, 300, 26, "#e6c27a", 2.6, 8)); }
function plate(x, y, s, t) { return G(x, y, s, E(0, 0, 80, 22, "#fbfaf4", 2.4) + E(0, -6, 52, 12, "#f3e7c8", 1.4) + circle(-20, -14, 12, "#e08a3a", false, 1.6) + circle(8, -16, 10, OLIVE, false, 1.6) + circle(26, -12, 8, "#e4c24a", false, 1.6)); }
function hourglass(x, y, s, k, t) {
  var g = R(-80, -150, 160, 18, "#9a6a3e", 2.4, 4) + R(-80, 132, 160, 18, "#9a6a3e", 2.4, 4);
  var top = "M-60 -132 L60 -132 L8 -6 L-8 -6 Z", bot = "M-8 6 L8 6 L60 132 L-60 132 Z";
  g += clipD(top, R(-70, lerp(-132, -6, k), 140, 140, "#e8c25c", 0, 0)) + clipD(bot, R(-70, lerp(132, 20, k), 140, 140, "#e8c25c", 0, 0));
  if (k < 1) g += line(0, -6, 0, 130, "#e8c25c", 3, ' stroke-dasharray="4 6" stroke-dashoffset="' + f(-t * 40) + '"');
  g += '<path d="M-60 -132 L-8 -6 L-8 6 L-60 132 M60 -132 L8 -6 L8 6 L60 132" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  return G(x, y, s, g);
}
// قبضة إيد صغيرة
function fist(x, y, s) { var g = E(0, 0, 56, 50, BSK, 2.6); for (var i = 0; i < 4; i++) g += '<path d="M' + f(-36 + i * 22) + ' -30 q10 -14 20 0" stroke="' + BSKS + '" stroke-width="2.4" fill="none"/>'; g += shape("M-56 6 C-74 -10 -70 -36 -48 -32 C-34 -28 -30 -10 -36 4 Z", BSK, false, 2.4) + R(-26, 46, 56, 50, BSK, 2.4, 10); return G(x, y, s, g); }
// بزازة مدرّجة
function bottle(x, y, s, lv, t) {
  var g = clipD("M-60 -120 L60 -120 L60 160 Q60 180 40 180 L-40 180 Q-60 180 -60 160 Z", R(-70, lerp(180, -110, lv) + Math.sin(t * 3) * 2, 140, 400, MILK, 0, 0));
  g += '<path d="M-60 -120 L60 -120 L60 160 Q60 180 40 180 L-40 180 Q-60 180 -60 160 Z" fill="url(#glass)" opacity=".25" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 1; i < 6; i++) g += line(30, 180 - i * 50, 58, 180 - i * 50, INK, 2);
  g += R(-66, -150, 132, 34, "#9fc1d6", 2.4, 6) + shape("M-26 -150 C-26 -200 -10 -224 0 -224 C10 -224 26 -200 26 -150 Z", "#e9c59a", false, 2.4);
  return G(x, y, s, g);
}
// عمود نسبة: الاسم فوق، والنسبة تحت
function bar(x, y, w, h, p, col, name, k, txt) { var s = R(x - w / 2, y - h, w, h, "#f8f2e4", 2.6, 10); if (k <= 0) return s + T(name, x, y + 46, 26, INK, 800); s += R(x - w / 2, y - h * p * clamp(k), w, h * p * clamp(k), col, 2.6, 10) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - h * p * clamp(k)) + '" width="' + f(w) + '" height="' + f(h * p * clamp(k)) + '" fill="url(#hatch)" opacity=".6"/>'; return s + T(name, x, y + 46, 26, INK, 800) + (k > 0.6 ? nb(txt, x, y - h - 34, (k - 0.6) / 0.4, 16) : ""); }
// درع
function shieldS(x, y, s, k, t) { return pbub(x, y, k, G(0, 0, s, '<circle r="' + f(130 + Math.sin(t * 4) * 6) + '" fill="url(#glowW)"/>' + shape("M0 -110 C40 -90 70 -90 90 -84 C90 0 60 70 0 110 C-60 70 -90 0 -90 -84 C-70 -90 -40 -90 0 -110 Z", BLUE, true, 3) + '<path d="M-20 -66 L-6 -52 L20 -80" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')); }
// ميكروب
function microbe(x, y, s, t, col) { var g = "", w = Math.sin(t * 8 + x) * 4; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283; g += line(Math.cos(a) * 22, Math.sin(a) * 18, Math.cos(a) * (34 + w), Math.sin(a) * (30 + w), INK, 2.4); } g += E(0, 0, 26, 21, col || MICRO, 2.4) + circle(-8, -4, 4, "#fff", false, 0) + circle(8, 4, 3, "#fff", false, 0); return G(x, y, s, g, Math.sin(t * 2 + y) * 15); }
// جسم مضاد (Y)
function antiY(x, y, s, rot, col) { return G(x, y, s, '<path d="M0 22 V0 L-14 -18 M0 0 L14 -18" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 22 V0 L-14 -18 M0 0 L14 -18" stroke="' + (col || IGA) + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', rot); }
function wcell(x, y, s, t) { return G(x, y, s, circle(0, 0, 20 + Math.sin(t * 3 + x) * 1.5, WBC, false, 2.2) + '<path d="M-8 -4 C-12 6 -2 10 2 4 C8 10 12 0 6 -6" stroke="' + PRL + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); }

// ══ قطاع في أمعاء الطفل (السطور 8–13) ══
var VIL = (function () { var d = "M-300 760 L-40 760", P = []; for (var i = 0; i < 7; i++) { var cx = 0 + i * 106, w = 34; d += " L" + f(cx - w) + " 760 L" + f(cx - w) + " 610 C" + f(cx - w) + " 560 " + f(cx + w) + " 560 " + f(cx + w) + " 610 L" + f(cx + w) + " 760"; P.push(cx); } d += " L940 760 L940 1400 L-300 1400 Z"; return { d: d, x: P }; })();
// o.coat: طبقة الأجسام المضادة 0..1، o.stick: الميكروبات لازقة، o.mic: عدد الميكروبات، o.wbc: عدد كرات الدم البيضا، o.milk: لبن داخل
function gutSec(t, o) {
  o = o || {}; var s = R(-300, -300, 1240, 1700, LUMEN, 0, 0) + dots(t * 0.3, -100, 0, 840, 520, 22, "#e6d7ae", 14);
  s += '<path d="' + VIL.d + '" fill="' + GUTW + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + VIL.d + '" fill="url(#hatch)" opacity=".45"/>';
  s += R(-300, 880, 1240, 40, GUTD, 2.2, 0) + R(-300, 920, 1240, 500, "#d98f80", 0, 0) + '<rect x="-300" y="920" width="1240" height="500" fill="url(#hatchD)" opacity=".4"/>';
  for (var j = 0; j < 7; j++) s += line(VIL.x[j], 600, VIL.x[j], 860, VEIN, 3, ' opacity=".55"');
  // خلايا المناعة جوه الجدار (صغيرة ولسه بتتعلم)
  var im = o.imm == null ? 0 : o.imm; for (var q = 0; q < 6; q++) s += op(im, wcell(-20 + q * 120 + 50, 980 + Math.sin(t * 2 + q) * 6, 0.9, t));
  // طبقة الأجسام المضادة زي الدهان
  var c = clamp(o.coat || 0);
  if (c > 0) { s += clipD("M-300 -300 H940 V" + f(lerp(500, 1400, 1)) + " H-300 Z", '<path d="' + VIL.d.replace(/ L940 1400 L-300 1400 Z/, "") + '" stroke="' + IGA + '" stroke-width="14" fill="none" opacity=".85" stroke-dasharray="' + f(c * 3600) + ' 9999" stroke-linejoin="round"/>');
    for (var a = 0; a < Math.round(c * 14); a++) { var vx = VIL.x[a % 7] + (a % 2 ? 40 : -40), vy = 640 + (a * 37 % 100); s += antiY(vx, vy, 0.9, a % 2 ? 80 : -80); } }
  // لبن جاي من فوق
  if (o.milk) for (var m = 0; m < 10; m++) { var p = wrap(t * 0.4 + m / 10, 0, 1); s += op(Math.sin(p * Math.PI) * o.milk, antiY(40 + m * 60, lerp(-40, 520, p), 1.1, t * 40 + m * 30)); }
  // الميكروبات
  var n = o.mic == null ? 5 : o.mic;
  for (var i = 0; i < n; i++) { var bx = 30 + (i * 137) % 600, ph = wrap(t * 0.5 + hash(i), 0, 1), tri = 1 - Math.abs(ph * 2 - 1), by;
    if (o.stick) by = lerp(320, 560, Math.min(1, ph * 2.2)); else by = lerp(260, c > 0.6 ? 520 : 560, tri);
    var bounce = !o.stick && c > 0.6 && tri > 0.95; s += microbe(bx, by, 1, t, MICRO) + (bounce ? op(1, '<path d="M' + f(bx - 30) + ' ' + f(by + 30) + ' l-10 12 M' + f(bx) + ' ' + f(by + 36) + ' v14 M' + f(bx + 30) + ' ' + f(by + 30) + ' l10 12" stroke="' + ORANGE + '" stroke-width="3"/>') : ""); }
  // كرات الدم البيضا في اللبن
  for (var w = 0; w < (o.wbc || 0); w++) { var px = wrap(60 + w * 83 + t * 30, -40, 680), py = 140 + (w * 71) % 360 + Math.sin(t * 2 + w) * 8; s += wcell(px, py, 1.1, t); }
  return s;
}
// مقياس عمودي صغير (السطر 10)
function gauge(x, y, v, col, name) { return card(x - 60, y - 170, 120, 250) + R(x - 22, y - 140, 44, 180, "#fff", 2.2, 8) + R(x - 22, y + 40 - 180 * v, 44, 180 * v, col, 2.2, 8) + T(name, x, y + 72, 22, INK, 800); }

// ══ راس الطفل من الجنب ومخه باين (السطور 14–15) ══
function brainHead(x, y, s, t, k, o) {
  o = o || {}; var g = circle(0, 0, 190, BSK, false, 3) + E(150, 80, 40, 60, BSK, 2.6) + '<path d="M180 40 q30 30 6 60" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += E(-120, 40, 26, 40, BSK, 2.4) + '<path d="M-50 -170 q20 -40 50 -10 q20 -30 46 0" stroke="' + HAIR + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // المخ الكبير (مقاس مرجع متقطع)
  g += '<path d="M-130 20 C-150 -110 -40 -160 40 -150 C140 -140 160 -40 140 30 C120 80 -100 90 -130 20 Z" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-dasharray="8 7" opacity=".7"/>';
  var sc = lerp(0.25, 0.8, clamp(k)) + Math.sin(t * 3) * 0.006;
  g += G(0, -40, sc / 0.8 * 0.8, shape("M-130 60 C-150 -70 -40 -120 40 -110 C140 -100 160 0 140 70 C120 120 -100 130 -130 60 Z", BRAIN, false, 2.6) + '<path d="M-90 20 q30 -40 60 0 q30 40 60 0 q30 -40 50 0 M-80 70 q40 -20 80 0 q40 20 70 -10 M-40 -60 q30 30 70 0" stroke="#b9706c" stroke-width="3" fill="none" stroke-linecap="round"/>');
  // العين
  g += E(110, 0, 22, 14, "#fff", 2.4) + circle(118, 0, 9, "#4a3b30", false, 1.4) + (o.eye ? op(o.eye, '<circle cx="114" cy="0" r="' + f(34 + Math.sin(t * 5) * 4) + '" fill="url(#glowO)" opacity=".7"/>') : "");
  return G(x, y, s, g);
}
// شريطة التوعية
function ribbon(x, y, s) { return G(x, y, s, '<path d="M-30 90 L20 -10 C40 -50 30 -90 0 -90 C-30 -90 -40 -50 -20 -10 L30 90" stroke="' + INK + '" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-30 90 L20 -10 C40 -50 30 -90 0 -90 C-30 -90 -40 -50 -20 -10 L30 90" stroke="' + RIB + '" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function journal(x, y, s, k) { return pbub(x, y, k, G(0, 0, s, card(-150, -200, 300, 400, "#fbfaf4") + R(-150, -200, 300, 90, "#b8353a", 2.6, 14) + '<text x="0" y="-140" text-anchor="middle" style="font:700 40px Georgia,serif;fill:#fff;direction:ltr">THE LANCET</text>' + line(-110, -60, 110, -60, INK, 3) + line(-110, -20, 80, -20, GREY, 3) + line(-110, 20, 100, 20, GREY, 3) + line(-110, 60, 60, 60, GREY, 3) + line(-110, 100, 90, 100, GREY, 3))); }
function kidHead(x, y, s, t, col) { return G(x, y, s, R(-24, 26, 48, 50, col || SLEEVE, 2.2, 14) + circle(0, 0, 26, BSK, false, 2.2) + '<path d="M-10 -24 q8 -10 18 0" stroke="' + HAIR + '" stroke-width="3" fill="none"/><path d="M-12 -2 q5 4 10 0 M4 -2 q5 4 10 0 M-6 12 q6 5 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'); }
// مصحف مفتوح على رحلة خشب: غلاف أخضر، إطار دهبي، وخانة اسم السورة
var MGREEN = "#2f6b4f", MGOLD = "#c9a24a";
function QT(text, x, y, sz, col, op_) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" opacity="' + (op_ == null ? 1 : f(op_)) + '" style="font:' + sz + 'px \'Amiri Quran\', serif;fill:' + (col || INK) + ';direction:rtl">' + text + '</text>'; }
function mushaf(x, y, s, t, k) {
  var g = '<circle cx="0" cy="-20" r="' + f(280 + Math.sin(t * 2) * 10) + '" fill="url(#glowW)" opacity="' + f(0.9 * k) + '"/>';
  // الرحلة (حامل المصحف) على شكل X
  g += '<path d="M-210 250 L190 70 L210 96 L-180 280 Z" fill="#9a6a3e" stroke="' + INK + '" stroke-width="2.6"/><path d="M210 250 L-190 70 L-210 96 L180 280 Z" fill="#b07f4e" stroke="' + INK + '" stroke-width="2.6"/>';
  // الغلاف الأخضر من ورا
  g += '<path d="M0 -70 C-70 -112 -160 -112 -226 -82 L-226 150 C-160 120 -70 120 0 160 C70 120 160 120 226 150 L226 -82 C160 -112 70 -112 0 -70 Z" fill="' + MGREEN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // الصفحتين
  g += '<path d="M0 -58 C-60 -98 -150 -98 -212 -70 L-212 136 C-150 106 -60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -58 C60 -98 150 -98 212 -70 L212 136 C150 106 60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/>';
  [-1, 1].forEach(function (d) {
    g += '<g transform="scale(' + d + ' 1)">';
    g += '<path d="M16 -46 C60 -78 140 -80 196 -58 L196 118 C140 96 60 96 16 124 Z" fill="none" stroke="' + MGOLD + '" stroke-width="4"/>';
    g += '<path d="M26 -36 C64 -64 136 -66 186 -48 L186 108 C136 88 64 88 26 112 Z" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
    g += '<path d="M46 -30 C80 -48 130 -50 168 -40 L168 -14 C130 -24 80 -22 46 -4 Z" fill="' + MGREEN + '" stroke="' + MGOLD + '" stroke-width="2"/>';   // خانة اسم السورة
    for (var i = 0; i < 5; i++) g += '<path d="M40 ' + f(10 + i * 20) + ' C80 ' + f(-4 + i * 18) + ' 130 ' + f(-6 + i * 18) + ' 174 ' + f(2 + i * 18) + '" stroke="' + GREY + '" stroke-width="2.4" fill="none" opacity=".55"/>';
    g += '</g>';
  });
  g += QT("سُورَةُ البَقَرَةِ", 107, -13, 20, "#fff3cf") + QT("سُورَةُ البَقَرَةِ", -107, -13, 20, "#fff3cf");
  g += line(0, -58, 0, 146, INK, 2.4);
  return G(x, y, s, g);
}

function cal(x, y, txt, k, sc) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (sc || 1)) + ')">' + R(-80, -80, 160, 160, BONE, 2.4, 6) + R(-80, -80, 160, 40, TERRA, 2.4, 6) + '<circle cx="-40" cy="-80" r="6" fill="' + INK + '"/><circle cx="40" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 36, txt.length > 3 ? 36 : 44, INK, 900) + '</g>'; }
// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: الأم بترضع على الكنبة، والنتيجة بتقلب: سنة… سنتين؟
shot(0, camMove([320, 520, 1.0], [330, 500, 1.12]), function (u, d, t) {
  var s = room() + R(380, 120, 190, 220, "#cfe0e6", 3, 4) + line(475, 120, 475, 340, INK, 3) + line(380, 230, 570, 230, INK, 3);
  s += momSit(250, 560, 1.0, t, {});
  var yr = u < 1.6 ? "سنة" : "سنتين";
  s += cal(500, 500, yr, (u - 0.3) / 0.4);
  if (u > 1.5 && u < 1.9) s += op(1 - (u - 1.5) / 0.4, G(500, 500 - (u - 1.5) * 200, 1, R(-70, -80, 140, 160, BONE, 2.4, 6), (u - 1.5) * 60));
  s += qMark(500, 300, (u - 2.4) / 0.4, t);
  return s;
});
// 1: بعد السنة بياكل أكل عادي… واللبن يفرق في إيه؟
shot(1, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = room() + highChair(260, 640, 1.1) + babyBody(260, 420, 0.95, t, {}) + plate(260, 628, 1.3, t);
  s += spoon(380, 560, 0.9, 1) ;
  s += pbub(500, 300, (u - 2.2) / 0.4, dropS(0, 0, 2.2, MILK));
  s += qMark(500, 520, (u - 3.0) / 0.4, t);
  return s;
});
// 2: أول ست شهور: لبن بس، ولا حتى مية
shot(2, camMove([320, 500, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper() + hourglass(160, 400, 1.3, ease(u / 3.4), t) + nb("٦ شهور", 160, 650, (u - 0.3) / 0.4, 22);
  s += pbub(470, 330, (u - 0.9) / 0.4, dropS(0, 0, 3, MILK)) + check(540, 230, (u - 1.6) / 0.4);
  s += pbub(470, 760, (u - 2.4) / 0.4, G(0, 0, 0.55, glass(0, 0, 0.7, "#bfe0ef", t, 0)));
  s += crossMark(470, 760, 1.2, ease((u - 3.0) / 0.4));
  return s;
});
// 3: معدته صغيرة قد قبضة إيده
shot(3, camMove([320, 520, 1.0], [340, 480, 1.18]), function (u, d, t) {
  var s = paper() + babyBody(250, 560, 1.6, t, { stom: ease((u - 1.4) / 0.6) });
  s += label(279, 570, 120, 860, "المعدة", OLIVE, ease((u - 1.6) / 0.8));
  s += plate(490, 200, 1.3, t) + spoon(470, 260, 0.7, 1) + arrow(440, 260, 320, 520, ORANGE, 4, ease((u - 0.3) / 0.6));
  s += pbub(500, 560, (u - 2.4) / 0.4, fist(0, 0, 1.3));
  if (u > 2.6) s += T("=", 405, 590, 60, INK, 900);
  return s;
});
// 4–6: لوحة واحدة: البزازة وأعمدة النسب
function nutri(u, t, a) {
  var s = paper() + bottle(110, 540, 1.1, ease(a[0]), t) + nb("نص لتر", 110, 820, a[0] - 0.4, 20);
  s += bar(270, 820, 80, 500, 0.29, "#e8c25c", "طاقة", a[1], "تلت");
  s += bar(380, 820, 80, 500, 0.43, ORANGE, "بروتين", a[2], "نص");
  s += bar(490, 820, 80, 500, 0.75, OLIVE, "فيتامين A", a[3], "¾");
  s += bar(600, 820, 80, 500, 0.94, BLUE, "B12", a[4], "كله");
  return s;
}
shot(4, camMove([180, 560, 1.25], [300, 540, 1.0]), function (u, d, t) {
  var s = nutri(u, t, [u / 1.6, (u - 2.6) / 1.2, 0, 0, 0]);
  return s + tag("السنة التانية", 320, 160, (u - 0.2) / 0.4, BLUE, 30);
});
shot(5, camMove([300, 540, 1.0], [360, 540, 1.05]), function (u, d, t) { return nutri(u, t, [1, 1, u / 1.2, 0, 0]); });
shot(6, camMove([360, 540, 1.05], [400, 520, 1.1]), function (u, d, t) { return nutri(u, t, [1, 1, 1, u / 1.0, (u - 1.6) / 1.0]); });
// 7: بس الأهم… الحماية
shot(7, camMove([320, 520, 1.0], [320, 500, 1.15]), function (u, d, t) {
  var s = paper() + shieldS(320, 560, 2.6, (u - 0.6) / 0.5, t) + babyFront(320, 600, 0.8, t, {});
  if (u > 1.0) s += T("الحماية", 320, 940, 48, BLUE, 900);
  return s;
});
// 8: جهاز المناعة لسه بيتعلم
shot(8, camMove([320, 600, 1.0], [320, 760, 1.25]), function (u, d, t) {
  var s = gutSec(t, { imm: ease((u - 0.8) / 0.6), mic: 5, stick: 1 });
  s += label(290, 980, 360, 830, "خلايا المناعة", PRL, ease((u - 1.2) / 0.8));
  s += card(205, 240, 230, 70) + R(225, 262, 190, 26, "#fff", 2, 8) + R(225, 262, 190 * (0.15 + 0.25 * ease((u - 1) / 2.5)), 26, PRL, 2, 8) + T("المناعة بتتعلم…", 320, 225, 26, INK, 800);
  return s;
});
// 9: الأجسام المضادة بتدهن الجدار، والميكروبات ما تمسكش
shot(9, camMove([320, 760, 1.2], [320, 520, 0.95]), function (u, d, t) {
  var s = gutSec(t, { imm: 1, coat: ease((u - 0.8) / 2.4), milk: clamp((u - 0.2) / 0.6), mic: 6 });
  s += label(VIL.x[2] + 40, 640, 470, 120, "أجسام مضادة", IGA, ease((u - 1.0) / 0.8));
  s += tag("زي طبقة دهان", 320, 1000, (u - 2.6) / 0.4, IGA, 26);
  return s;
});
// 10: الكمية بتقل… والتركيز بيزيد
shot(10, camMove([320, 520, 0.95], [320, 460, 1.0]), function (u, d, t) {
  var s = gutSec(t, { imm: 1, coat: 1, milk: 0.6, mic: 6 });
  var k = ease((u - 0.8) / 2.4), k2 = ease((u - 3.6) / 2.2);
  s += gauge(170, 300, lerp(0.85, 0.4, k), MILK, "الكمية") + arrow(250, 220, 250, 320, ORANGE, 5, k);
  s += gauge(470, 300, lerp(0.35, 0.9, k2), IGA, "التركيز") + arrow(550, 320, 550, 220, OLIVE, 5, k2);
  return s;
});
// 11: بيحبي وبيحط كل حاجة في بقه
shot(11, camMove([320, 460, 1.0], [320, 520, 0.95]), function (u, d, t) {
  var s = gutSec(t, { imm: 1, coat: 1, milk: 0.6, mic: 9 });
  s += inset(320, 250, 190, '<rect x="-200" y="-200" width="400" height="400" fill="' + WALL + '"/>' + R(-200, 60, 400, 200, FLOOR, 0, 0) + babyCrawl(30 - wrap(u * 20, 0, 60), 40, 1.6, t, 1) + G(-80, 30, 1, circle(0, 0, 20, "#e08a3a", false, 2) + '<path d="M-12 -6 L12 6 M-12 6 L12 -6" stroke="' + INK + '" stroke-width="2"/>') + microbe(-130, -40, 0.6, t) + microbe(110, -80, 0.6, t), (u - 0.3) / 0.4);
  return s;
});
// 12: الطفل بيعيا… كرات الدم البيضا في اللبن بتزيد
shot(12, camMove([320, 520, 0.95], [320, 400, 1.05]), function (u, d, t) {
  var s = gutSec(t, { imm: 1, coat: 1, milk: 0.4, mic: 6, wbc: counter(u, 1.2, 3.4, 0, 9) });
  s += inset(470, 200, 120, '<rect x="-130" y="-130" width="260" height="260" fill="#f6ead8"/>' + babyFront(0, 10, 0.55, t, { cry: 1, mouth: 0.4 }) + G(70, 50, 1, R(-8, -60, 16, 90, "#fff", 2, 8) + circle(0, 34, 14, "#d9483e", false, 2) + R(-4, -20, 8, 50, "#d9483e", 0, 3), 30), (u - 0.2) / 0.4);
  s += label(200, 260, 110, 120, "كرات الدم البيضا", PRL, ease((u - 1.8) / 0.8));
  return s;
});
// 13: بيعيوا أقل بالإسهال والتهابات الصدر
shot(13, camMove([320, 400, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = gutSec(t, { imm: 1, coat: 1, milk: 0.3, mic: 4 });
  s += pbub(170, 250, (u - 0.6) / 0.4, card(-120, -80, 240, 160) + T("إسهال", 0, -18, 32, INK, 800) + arrow(0, 10, 0, 60, OLIVE, 6, 1));
  s += pbub(470, 250, (u - 1.8) / 0.4, card(-120, -80, 240, 160) + T("التهاب الصدر", 0, -18, 26, INK, 800) + arrow(0, 10, 0, 60, OLIVE, 6, 1));
  return s;
});
// 14: المخ بيوصل لـ٨٠٪ من حجم مخ الكبير
shot(14, camMove([320, 520, 1.0], [320, 470, 1.15]), function (u, d, t) {
  var k = ease((u - 1.4) / 3.2), s = paper() + brainHead(300, 520, 1.25, t, k);
  s += nb(ar(Math.round(lerp(25, 80, k))) + "٪", 320, 880, (u - 1.2) / 0.4, 26);
  s += label(300 - 160, 520 - 160, 120, 200, "مخ الكبير", GREY, ease((u - 0.4) / 0.8));
  s += cal(520, 170, "سنتين", (u - 0.2) / 0.4, 0.8);
  return s;
});
// 15: دهون الـDHA بتبني المخ والعين
shot(15, camMove([320, 470, 1.15], [360, 500, 1.1]), function (u, d, t) {
  var s = paper() + brainHead(300, 520, 1.25, t, 1, { eye: ease((u - 2.6) / 0.6) });
  for (var i = 0; i < 8; i++) { var p = wrap(t * 0.35 + i / 8, 0, 1), x = lerp(-40, 300 + (i % 2 ? 60 : -60), p), y = lerp(900, 430 + (i % 3) * 30, p); s += op(Math.sin(p * Math.PI) * ease((u - 0.4) / 0.5), G(x, y, 1, circle(0, 0, 16, "#e8c25c", false, 2) + T("DHA", 0, 5, 11, INK, 800))); }
  s += label(300, 470, 120, 150, "خلايا المخ", OLIVE, ease((u - 1.2) / 0.8));
  s += label(438, 520, 560, 760, "العين", ORANGE, ease((u - 2.8) / 0.8));
  return s;
});
// 16: ومش الطفل بس اللي بيكسب
shot(16, camMove([380, 560, 1.4], [260, 480, 1.25]), function (u, d, t) {
  var s = room() + momSit(250, 560, 1.0, t, { glow: ease((u - 0.6) / 0.6) });
  return s + check(150, 300, (u - 0.8) / 0.4) + check(370, 470, (u - 0.2) / 0.4);
});
// 17: كل سنة رضاعة بتقلل خطر سرطان الثدي حوالي ٤٪
shot(17, camMove([260, 480, 1.25], [320, 520, 1.0]), function (u, d, t) {
  var s = room() + momSit(250, 560, 1.0, t, { glow: 1 }), n = counter(u, 1.4, 3.2, 0, 4);
  s += pbub(470, 300, (u - 0.4) / 0.4, card(-100, -130, 200, 260) + ribbon(0, -10, 1));
  s += nb(ar(n) + "٪ أقل", 470, 500, (u - 1.2) / 0.4, 26) + T("كل سنة رضاعة", 470, 580, 24, INK, 800).replace("<text", u > 1.6 ? "<text" : "<text opacity=\"0\"");
  return s;
});
// 18: دراسة The Lancet: أكتر من ٨٠٠ ألف طفل
shot(18, camMove([320, 500, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + journal(320, 320, 1.0, (u - 0.2) / 0.4), n = counter(u, 1.6, 4.6, 0, 823000);
  s += nb(ar(n.toLocaleString("en-US")).replace(/,/g, "٬"), 320, 640, (u - 1.4) / 0.4, 28);
  var kids = Math.floor(clamp((u - 1.6) / 3) * 12);
  for (var i = 0; i < kids; i++) s += kidHead(90 + (i % 6) * 92, 760 + Math.floor(i / 6) * 110, 0.9, t, [SLEEVE, ORANGE, OLIVE][i % 3]);
  return s;
});
// 19: منظمة الصحة العالمية بتنصح بسنتين أو أكتر
shot(19, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = paper() + globe(320, 330, 150, t) + G(320, 330, 1, '<circle r="170" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-dasharray="20 10" transform="rotate(' + f(t * 20) + ')"/>');
  s += cal(220, 700, "سنتين", (u - 1.6) / 0.4) + T("+", 340, 720, 70, ORANGE, 900).replace("<text", u > 2.4 ? "<text" : "<text opacity=\"0\"") + check(450, 700, (u - 2.6) / 0.4);
  return s;
});
// 20: نفس الرقم في القرآن من أكتر من ١٤٠٠ سنة
shot(20, camMove([320, 560, 1.0], [320, 540, 1.15]), function (u, d, t) {
  var s = paper() + mushaf(320, 560, 1.2, t, ease((u - 0.4) / 1.0));
  s += nb("+" + ar(counter(u, 1.6, 3.6, 0, 1400)) + " سنة", 320, 900, (u - 1.4) / 0.4, 24);
  return s;
});
// 21: «والوالدات يرضعن أولادهن حولين كاملين»
shot(21, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + mushaf(320, 720, 1.25, t, 1);
  var L1 = ["وَٱلۡوَٰلِدَٰتُ", "یُرۡضِعۡنَ"], L2 = ["أَوۡلَـٰدَهُنَّ", "حَوۡلَیۡنِ", "كَامِلَیۡنِۖ"], n = u / 0.55;
  s += card(30, 120, 580, 330, "#fbf4df") + R(46, 136, 548, 298, "none", 0, 10) + '<rect x="46" y="136" width="548" height="298" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/><rect x="58" y="148" width="524" height="274" rx="8" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
  s += QT("﴿ " + L1.join(" "), 320, 255, 58, INK, 1).replace('opacity="1"', 'opacity="' + f(clamp(n / 2)) + '"');
  s += QT(L2.join(" ") + " ﴾", 320, 370, 58, MGREEN, 1).replace('opacity="1"', 'opacity="' + f(clamp((n - 2) / 3)) + '"');
  return s;
});
