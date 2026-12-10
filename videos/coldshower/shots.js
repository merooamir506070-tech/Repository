// ميه ساقعة في عز البرد: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045 والكاميرا [x, y, zoom].
// الجسم من قدام بالأعضاء (bodyF) رسمة مشتركة للسطور 3–13 و18–19. الشخصية: راجل جديد (guy) بدل زيزو.
var STILL = {};
var MILK = "#fbfaf2";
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
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
function cal2(x, y, txt, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 34; var w = Math.max(130, txt.length * sz * 0.62 + 30); return G(x, y, k, R(-w / 2, -70, w, 140, BONE, 2.4, 6) + R(-w / 2, -70, w, 36, TERRA, 2.4, 6) + '<circle cx="-30" cy="-70" r="6" fill="' + INK + '"/><circle cx="30" cy="-70" r="6" fill="' + INK + '"/>' + T(txt, 0, 40, sz, INK, 900)); }
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
function stopwatch(x, y, s, frac, txt, t) { var a = frac * 6.283 - 1.5708, d = circle(0, 0, 80, BONE, false, 3) + R(-14, -108, 28, 22, INK, 0, 4) + '<path d="M0 0 L0 -80 A80 80 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * 80) + ' ' + f(Math.sin(a) * 80) + ' Z" fill="' + WATER + '" opacity=".7"/>' + circle(0, 0, 80, "none", false, 3) + line(0, 0, Math.cos(a) * 66, Math.sin(a) * 66, ORANGE, 5) + circle(0, 0, 7, INK, false, 0); return G(x, y, s, d) + (txt ? T(txt, x, y + 80 * s + 44, 34, INK, 900) : ""); }
// ── ألوان الفيديو ─────────────────────────────────────────
var RED = "#d8483f", BLOOD = "#b8322c", WATER = "#9fd0ec", WATERD = "#5fa2cc", ICE = "#cfe6f5", COLD = "#3f7fb8", WARM = "#e0703a";
var SKINM = "#e3b58e", SKIND = "#d9a47c", HAIRG = "#3b3a38", MAROON = "#8c2f39", MAROOND = "#6e2029", MAROONS = "#7a2731", TROUS = "#6b6f75", TROUSD = "#5c6066", SHOEB = "#4a3426";
var TEAL = "#3f8f8a", TILE = "#dfe8ea", TILED = "#c3d2d6", BRAIN = "#efb2b4", LUNG = "#f1b7b0", KID = "#b5523f", BROWNF = "#9a6a3c", NORA = "#f2c94c";
var SEPIA = "#e2cfa6", SEPD = "#8a6a3e", COFFEE = "#5a3a22";
var FL = 960;

// ── الراجل الجديد (من الجنب، باصص يمين). الأصل عند رجليه، وطوله حوالي ٤٢٠ ─────
// o: towel (بالفوطة)، gasp (بيشهق)، smile، shiver (بيترعش)، pale (جلده باهت)، wet (نقط مية)
function guyHead(o) {
  var sk = o.pale ? "#ead2bd" : SKINM, s = "";
  s += R(288, 455, 40, 50, sk, 4);
  s += '<path d="M248,400 Q248,330 312,330 Q372,330 376,388 L388,410 L376,416 Q380,450 360,468 Q330,482 296,472 Q250,455 248,400 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  s += '<path d="M244,398 Q236,318 312,318 Q378,318 380,372 Q372,356 350,352 Q318,348 300,360 Q284,372 284,398 Q276,414 262,422 Q248,416 244,398 Z" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  s += '<path d="M262,350 Q280,336 300,334 M320,330 Q345,330 362,342 M252,380 Q256,362 270,352" stroke="#b8b4ac" stroke-width="3" fill="none" stroke-linecap="round"/>';
  s += E(292, 408, 11, 15, o.pale ? "#e0c2a8" : SKIND, 4);
  if (o.gasp) { s += circle(352, 393, 9, "#fff", false, 3) + circle(354, 393, 4, INK, false, 0) + '<path d="M336 368 L366 360" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>'; }
  else s += circle(352, 393, 5, INK, false, 0) + '<path d="M338,376 L366,372" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  s += '<path d="M338,436 Q360,426 384,438 Q364,450 338,442 Z" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  if (o.gasp) s += E(360, 462, 11, 14, "#7a2b2b", 3);
  else if (o.smile) s += '<path d="M344 452 Q358 466 370 450" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if (o.chatter) s += '<path d="M344 456 l5 -5 l5 5 l5 -5 l5 5" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  else s += '<path d="M348,456 L366,455" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  s += '<path d="M300,462 Q330,476 360,466" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="2 6" fill="none"/>';
  return s;
}
function guy(x, y, sc, t, o) {
  o = o || {}; var sh = o.shiver ? Math.sin(t * 46) * 3 * o.shiver : 0, b = Math.sin(t * 2) * 2, s = "";
  var sk = o.pale ? "#ead2bd" : SKINM, skd = o.pale ? "#e0c2a8" : SKIND;
  if (o.towel) {
    s += R(258, 980, 46, 130, skd, 4) + R(304, 980, 50, 130, sk, 4);
    s += '<path d="M245,1105 L312,1105 Q322,1128 306,1135 L245,1135 Z" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/><path d="M298,1105 L376,1105 Q394,1128 376,1136 L298,1136 Z" fill="#4aa39d" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M232,505 Q300,484 368,505 L378,760 L228,760 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M300,560 Q320,575 345,562 M300,600 Q330,610 350,598" stroke="#8a6a50" stroke-width="2" fill="none"/>';
    if (o.bumps) for (var i = 0; i < 26; i++) s += circle(244 + hash(i) * 120, 520 + hash(i + 5) * 220, 3, skd, false, 1);
    s += '<path d="M215,745 L392,745 L404,1000 L206,1000 Z" fill="#fbfaf6" stroke="' + INK + '" stroke-width="4"/>';
    s += '<rect x="210" y="775" width="188" height="14" fill="' + TEAL + '"/><rect x="208" y="960" width="194" height="14" fill="' + TEAL + '"/>';
    s += '<path d="M360,748 L372,860 L392,850" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M304,515 Q348,508 352,548 L348,700 Q346,735 325,740 Q304,735 305,700 Z" fill="' + skd + '" stroke="' + INK + '" stroke-width="4"/>';
  } else {
    s += R(250, 770, 55, 340, TROUSD, 4) + R(300, 770, 60, 340, TROUS, 4);
    s += '<path d="M240,1105 L310,1105 Q322,1128 305,1135 L240,1135 Z" fill="#3d2a1e" stroke="' + INK + '" stroke-width="4"/><path d="M295,1105 L378,1105 Q398,1128 378,1136 L295,1136 Z" fill="' + SHOEB + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M228,505 Q300,482 372,505 L388,782 L222,782 Z" fill="' + MAROON + '" stroke="' + INK + '" stroke-width="4"/>';
    s += R(222, 760, 166, 24, MAROOND, 4);
    if (o.cup) s += '<path d="M302,512 Q348,505 352,545 L372,640 L340,660 L320,560 Z" fill="' + MAROONS + '" stroke="' + INK + '" stroke-width="4"/>' + G(392, 610, 1.6, R(-20, -26, 40, 46, "#f4efe0", 2.4, 4) + '<path d="M20 -16 q16 0 16 14 q0 14 -16 14" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + R(-16, -22, 32, 8, COFFEE, 0));
    else s += '<path d="M302,512 Q348,505 352,545 L347,712 L305,712 Z" fill="' + MAROONS + '" stroke="' + INK + '" stroke-width="4"/>' + R(303, 706, 46, 20, MAROOND, 4) + E(327, 750, 21, 25, sk, 4);
  }
  s += guyHead(o);
  if (!o.towel) s += '<path d="M276,500 Q308,518 340,500" stroke="#5e1a22" stroke-width="6" fill="none"/>';
  if (o.wet) for (var j = 0; j < 5; j++) { var p = (t * 0.8 + j / 5) % 1; s += op(1 - p, dropS(250 + j * 30, 420 + j * 60 + p * 90, 0.35, WATER)); }
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(sc * 0.52) + ') translate(-310 ' + f(-1135 + b) + ')">' + s + '</g>';
}
function shiverMarks(x, y, t, k, w) { if (k <= 0) return ""; var s = "", a = 0.6 + 0.4 * Math.sin(t * 20); w = w || 120; for (var i = 0; i < 2; i++) { var r = 18 + i * 14; s += '<path d="M' + f(x - w - i * 14) + ' ' + f(y - r * 1.4) + ' q-' + f(10 + i * 4) + ' ' + f(r * 1.4) + ' 0 ' + f(r * 2.8) + ' M' + f(x + w + i * 14) + ' ' + f(y - r * 1.4) + ' q' + f(10 + i * 4) + ' ' + f(r * 1.4) + ' 0 ' + f(r * 2.8) + '" stroke="' + COLD + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; } return op(k * a, s); }

// ── الحمام (رسمة مشتركة للسطور 0–1 و15 و20) ───────────────
function bathroom(t, o) {
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + TILE + '"/>';
  for (var y = -40; y < FL; y += 60) s += '<path d="M-600 ' + y + ' H1240" stroke="' + TILED + '" stroke-width="2"/>';
  for (var x = -600; x < 1240; x += 60) s += '<path d="M' + x + ' -600 V' + FL + '" stroke="' + TILED + '" stroke-width="2"/>';
  s += '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="#b9c7cc"/><path d="M-600 ' + FL + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  // الشباك: تلج برا
  s += R(60, 130, 170, 210, "#2f4a66", 3, 4) + R(60, 130, 170, 210, "none", 3, 4);
  for (var i = 0; i < 14; i++) { var px = 70 + ((hash(i) * 150 + t * 8 * (0.5 + hash(i + 2))) % 150), py = 140 + ((hash(i + 3) * 190 + t * 30 * (0.6 + hash(i + 1))) % 190); s += circle(px, py, 2.5 + hash(i + 7) * 2, "#fff", false, 0); }
  s += '<path d="M145 130 V340 M60 235 H230" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M62 330 Q100 300 140 326 Q180 300 228 330 L228 338 L62 338 Z" fill="#fff" opacity=".85"/>';
  // التُرمومتر
  if (o.thermo !== false) s += G(110, 440, 1, R(-14, -70, 28, 120, "#fff", 2.4, 14) + circle(0, 58, 20, COLD, false, 2.4) + R(-5, -10, 10, 60, COLD, 0) + T("٥°", 44, -20, 28, COLD, 900));
  // الدش
  var sx = o.sx || 470;
  s += '<path d="M' + (sx + 120) + ' -60 V120 Q' + (sx + 120) + ' 150 ' + (sx + 90) + ' 150 H' + (sx + 20) + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + (sx + 120) + ' -60 V120 Q' + (sx + 120) + ' 150 ' + (sx + 90) + ' 150 H' + (sx + 20) + '" stroke="#c3c6ca" stroke-width="6" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + (sx - 40) + ' 176 L' + (sx + 30) + ' 176 L' + (sx + 20) + ' 146 L' + (sx - 30) + ' 146 Z" fill="#c3c6ca" stroke="' + INK + '" stroke-width="2.6"/>';
  // المنظم
  var kn = o.knob == null ? 1 : o.knob;   // 0 = سخن ، 1 = ساقع
  s += G(sx + 120, 400, 1, circle(0, 0, 34, "#e8eaec", false, 2.6) + '<path d="M-26 -22 A34 34 0 0 1 0 -34" stroke="' + WARM + '" stroke-width="7" fill="none"/><path d="M0 -34 A34 34 0 0 1 26 -22" stroke="' + COLD + '" stroke-width="7" fill="none"/>' + G(0, 0, 1, R(-6, -30, 12, 34, INK, 0, 4), lerp(-40, 40, kn)));
  var w = o.water || 0;
  if (w > 0) { var col = o.warm ? "#f6c9a8" : WATER; for (var j = 0; j < 22; j++) { var lx = sx - 34 + (j % 11) * 6.5, p = (t * 2.4 + hash(j)) % 1, yy = 180 + p * (FL - 190) * w; s += line(lx + (lx - sx) * p * 1.6, yy, lx + (lx - sx) * p * 1.6 + (lx - sx) * 0.05, yy + 26, col, 3); } }
  if (o.steam) for (var k = 0; k < 5; k++) { var q = (t * 0.4 + k / 5) % 1; s += op(o.steam * (1 - q) * 0.6, circle(sx - 40 + k * 22 + Math.sin(t + k) * 10, 600 - q * 380, 30 + q * 30, "#fff", false, 0)); }
  return s;
}

// ── مقطع الجلد (السطر 2 و7 و9) ─────────────────────────────
function skinSec(t, o) {
  o = o || {}; var s = paper(), pale = o.pale || 0;
  var epi = pale > 0 ? "#f3e2d4" : "#efbfa2", derm = pale > 0 ? "#f8ece2" : "#f6d9c8";
  s += R(40, 360, 560, 70, epi, 2.6) + '<rect x="40" y="360" width="560" height="70" fill="url(#hatch)"/>' + R(40, 430, 560, 300, derm, 2.6) + R(40, 730, 560, 120, "#f3dc8e", 2.6);
  for (var i = 0; i < 8; i++) s += circle(70 + i * 70, 790 + (i % 2) * 20, 22, "#f7e7aa", false, 1.4);
  return s;
}
function vessel(y, w, t, col) { var d = "M40 " + y + " C200 " + (y - 30) + " 440 " + (y + 30) + " 600 " + y; return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || RED) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }

// ── الجسم من قدام بالأعضاء (رسمة مشتركة) ───────────────────
// o: brainRed، lungs (نفخ 0..1)، breath (سرعة)، heartFast، vaso (ضيق الأوعية 0..1)، core (الدم لجوه)، pale، kidney، bladder، shiver، brown، nora، nerves، warn، ecgBad
var BODY = "M320 92 C364 92 384 124 382 168 C380 206 360 226 346 232 L346 252 C384 258 420 268 440 292 C470 330 494 420 512 500 C522 544 528 590 522 620 L500 624 C490 584 478 532 462 476 C450 436 438 398 424 380 C424 460 416 520 410 560 C402 640 396 760 392 960 L348 960 C348 800 340 690 326 620 L314 620 C300 690 292 800 292 960 L248 960 C244 760 238 640 230 560 C224 520 216 460 216 380 C202 398 190 436 178 476 C162 532 150 584 140 624 L118 620 C112 590 118 544 128 500 C146 420 170 330 200 292 C220 268 256 258 294 252 L294 232 C280 226 260 206 258 168 C256 124 276 92 320 92 Z";
var PATHS = { armR: [[510, 600], [480, 480], [450, 380], [420, 310], [360, 300], [340, 330]], armL: [[130, 600], [160, 480], [190, 380], [220, 310], [280, 300], [300, 330]], legR: [[370, 940], [362, 800], [350, 680], [340, 560], [330, 470]], legL: [[270, 940], [278, 800], [290, 680], [300, 560], [310, 470]] };
var NERV = [[[506, 590], [470, 450], [430, 330], [360, 270], [330, 200], [322, 160]], [[134, 590], [170, 450], [210, 330], [280, 270], [310, 200], [318, 160]], [[366, 930], [350, 700], [330, 480], [322, 300], [320, 160]]];
function bodyF(t, o) {
  o = o || {}; var s = paper(), pale = o.pale || 0;
  var skinC = pale > 0.5 ? "#f6e6da" : "#f2d2bc";
  s += shape(BODY, skinC, false, 2.6) + '<path d="' + BODY + '" fill="url(#hatch)" opacity=".45"/>';
  if (o.cold) s += op(o.cold * 0.35, '<path d="' + BODY + '" fill="' + COLD + '"/>');
  // الأوعية: شرايين للأطراف (بتضيق) والجذع (بيتملى)
  var vw = lerp(7, 2, o.vaso || 0), vo = lerp(1, 0.35, o.vaso || 0);
  ["armR", "armL", "legR", "legL"].forEach(function (k) { s += op(vo, tube(PATHS[k], vw, RED)); });
  s += tube([[320, 330], [320, 400], [320, 470]], 9, RED);
  if (o.core) { for (var k in PATHS) s += flow(PATHS[k], t, 4, RED, 0.5, 6, 1, INK); s += '<ellipse cx="320" cy="300" rx="' + f(120 + 8 * Math.sin(t * 4)) + '" ry="220" fill="url(#glowO)" opacity="' + f(0.45 * o.core) + '"/>'; }
  // المخ
  var br = o.brainRed || 0;
  s += E(320, 150, 42, 32, br > 0.3 ? "#e88a8a" : BRAIN, 2.2) + '<path d="M294 144 q10 -10 20 0 q10 10 20 0 q10 -10 18 2 M296 160 q12 8 24 -2 q12 -8 22 4" stroke="#c98088" stroke-width="2" fill="none"/>';
  if (br) s += '<ellipse cx="320" cy="150" rx="' + f(56 + 8 * Math.sin(t * 8)) + '" ry="' + f(46 + 6 * Math.sin(t * 8)) + '" fill="' + RED + '" opacity="' + f(br * 0.35) + '"/>';
  // الدهون البني (رقبة وكتف)
  if (o.brown) { var bg = 0.5 + 0.5 * Math.sin(t * 5); s += op(o.brown, E(270, 262, 26, 14, BROWNF, 1.8) + E(370, 262, 26, 14, BROWNF, 1.8) + E(320, 244, 18, 10, BROWNF, 1.8) + '<ellipse cx="320" cy="258" rx="90" ry="40" fill="url(#glowO)" opacity="' + f(0.5 * bg) + '"/>'); }
  // الرئة
  var lb = o.lungs == null ? 0 : o.lungs, br2 = Math.sin(t * (o.breath || 2)) * 0.5 + 0.5, ls = 1 + lb * (0.08 + 0.12 * br2);
  s += G(320, 360, 1, G(0, 0, ls, '<path d="M-14 -70 C-60 -70 -84 -10 -80 50 C-78 80 -50 86 -20 70 C-12 40 -10 -20 -14 -70 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M14 -70 C60 -70 84 -10 80 50 C78 80 50 86 20 70 C12 40 10 -20 14 -70 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="2.2"/>'));
  // القلب
  var hb = o.heartFast ? 9 : 4, beat = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * hb)), 6);
  s += heart(334, 386, 1.05 * beat, RED);
  // الكلى والمثانة
  var kd = o.kidney || 0;
  s += G(282, 478, 1, '<path d="M-14 -26 C-30 -26 -30 26 -14 26 C-2 26 2 10 -4 0 C2 -10 -2 -26 -14 -26 Z" fill="' + KID + '" stroke="' + INK + '" stroke-width="2"/>') + G(358, 478, 1, '<path d="M14 -26 C30 -26 30 26 14 26 C2 26 -2 10 4 0 C-2 -10 2 -26 14 -26 Z" fill="' + KID + '" stroke="' + INK + '" stroke-width="2"/>');
  if (kd) s += '<circle cx="282" cy="478" r="' + f(36 + 4 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(kd * 0.7) + '"/><circle cx="358" cy="478" r="' + f(36 + 4 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(kd * 0.7) + '"/>';
  var bl = o.bladder || 0;
  s += E(320, 572, 24, 18, "#f3e3a8", 2) + (bl > 0 ? '<ellipse cx="320" cy="' + f(590 - 18 * bl) + '" rx="22" ry="' + f(16 * bl) + '" fill="#e8c74a"/>' : "") + E(320, 572, 24, 18, "none", 2);
  if (kd) { s += flow([[290, 500], [304, 540], [316, 560]], t, 3, "#e8c74a", 0.6, 4, 1, INK) + flow([[350, 500], [336, 540], [324, 560]], t, 3, "#e8c74a", 0.6, 4, 1, INK); }
  // الأعصاب
  if (o.nerves) NERV.forEach(function (P, i) { s += op(o.nerves, '<path d="' + smooth(P) + '" stroke="' + COLD + '" stroke-width="2.4" fill="none" stroke-dasharray="6 6"/>') + flow(P, t + i * 0.3, 3, COLD, 1.2, 6, 1, INK); });
  // النورأدرينالين
  if (o.nora) { for (var n = 0; n < 26; n++) { var a = hash(n) * 6.283, p = ((t * 0.35 + hash(n + 4)) % 1), r = 30 + p * 360 * o.nora; s += op((1 - p) * o.nora, circle(320 + Math.cos(a) * r * 0.7, 150 + Math.abs(Math.sin(a)) * r * 1.4, 6, NORA, false, 1.4)); } }
  return s;
}
function gauge(x, y, s, v, label_) { var a = lerp(-150, -30, clamp(v)) * Math.PI / 180, d = '<path d="M-70 0 A70 70 0 0 1 70 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/><path d="M-60 -6 A60 60 0 0 1 -30 -52" stroke="' + OLIVE + '" stroke-width="9" fill="none"/><path d="M-30 -52 A60 60 0 0 1 30 -52" stroke="#e8c74a" stroke-width="9" fill="none"/><path d="M30 -52 A60 60 0 0 1 60 -6" stroke="' + RED + '" stroke-width="9" fill="none"/>' + line(0, 0, Math.cos(a) * 54, Math.sin(a) * 54, INK, 5) + circle(0, 0, 7, INK, false, 0); return G(x, y, s, d) + (label_ ? T(label_, x, y + 40 * s, 26, INK, 800) : ""); }
function ecg(x, y, w, t, bad, col) { var d = "", n = 120; for (var i = 0; i <= n; i++) { var px = i / n * w, ph = (px / w * 4 + t * 1.6) % 1, j = bad ? (hash(Math.floor((px / w * 4 + t * 1.6))) * 0.8 + 0.4) : 1, v = 0; var q = bad ? (ph * j) % 1 : ph; if (q > 0.40 && q < 0.44) v = -60 * j; else if (q > 0.44 && q < 0.48) v = 30; else if (q > 0.6 && q < 0.7) v = -12 * Math.sin((q - 0.6) / 0.1 * Math.PI); if (bad) v += Math.sin(px * 0.3 + t * 20) * 4; d += (i ? " L" : "M") + f(x + px) + " " + f(y + v); } return '<path d="' + d + '" stroke="' + (col || RED) + '" stroke-width="4" fill="none" stroke-linejoin="round"/>'; }
function warnTri(x, y, s, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k * s * (1 + 0.04 * Math.sin(t * 6)), '<path d="M0 -60 L56 40 L-56 40 Z" fill="#f3c63c" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + T("!", 0, 30, 64, INK, 900)); }
function bar(x, yB, w, h, col, txt, k) { k = clamp(k); return R(x - w / 2, yB - h * k, w, h * k, col, 2.6, 4) + '<rect x="' + f(x - w / 2) + '" y="' + f(yB - h * k) + '" width="' + f(w) + '" height="' + f(h * k) + '" fill="url(#hatch)"/>' + (txt ? T(txt, x, yB + 44, 28, INK, 800) : ""); }
function person(x, y, s, col) { return G(x, y, s, circle(0, -52, 12, SKINM, false, 1.6) + '<path d="M-14 -36 L14 -36 L16 0 L-16 0 Z" fill="' + (col || BLUE) + '" stroke="' + INK + '" stroke-width="1.6"/>'); }
function toiletIc(x, y, k) { return pbub(x, y, k, card(-56, -56, 112, 112, "#fbfaf2") + R(-22, -30, 30, 20, "#e8eaec", 2) + '<path d="M-26 -8 H26 Q26 22 0 26 Q-26 22 -26 -8 Z" fill="#e8eaec" stroke="' + INK + '" stroke-width="2"/>' + R(-12, 26, 24, 14, "#e8eaec", 2)); }
function sepiaBg() { return '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".5"/>' + R(30, 140, 580, 860, "none", 6, 4) + R(44, 154, 552, 832, "none", 2, 2); }
function oldMan(x, y, s, t) {
  var d = members("M-16 -170 L-26 -60 L-60 -40 M16 -170 L26 -60 L60 -40", 22, "#f0e6d0");
  d += shape("M-46 -330 L46 -330 L54 -160 L-54 -160 Z", "#5a4630", true, 2.4) + shape("M-20 -330 L20 -330 L16 -200 L-16 -200 Z", "#f4efe0", false, 1.8);
  d += R(-8, -350, 16, 24, "#ecd3b4", 2) + circle(0, -380, 34, "#ecd3b4", false, 2.4);
  d += '<path d="M-36 -386 C-40 -420 -16 -428 0 -426 C20 -428 40 -418 36 -386 C30 -396 22 -404 10 -406 C-6 -404 -24 -400 -36 -386 Z" fill="#f2f0ea" stroke="' + INK + '" stroke-width="2"/>' + circle(-36, -372, 10, "#f2f0ea", false, 1.8) + circle(36, -372, 10, "#f2f0ea", false, 1.8);
  d += circle(-12, -382, 3, INK, false, 0) + circle(12, -382, 3, INK, false, 0) + '<path d="M-10 -362 Q0 -356 10 -362" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  d += members("M-46 -310 L-70 -230 L-40 -200 M46 -310 L70 -230 L40 -200", 18, "#5a4630");
  return G(x, y, s, d);
}
function basin(x, y, s, t) { var d = '<path d="M-110 -70 L110 -70 L90 10 L-90 10 Z" fill="#b98a55" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="-70" rx="110" ry="18" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2.6"/>'; for (var i = 0; i < 3; i++) { var p = (t * 0.6 + i / 3) % 1; d += '<ellipse cx="0" cy="-70" rx="' + f(30 + p * 70) + '" ry="' + f(5 + p * 12) + '" fill="none" stroke="#fff" stroke-width="2" opacity="' + f(1 - p) + '"/>'; } return G(x, y, s, d); }

// ═══════════════════ المشاهد ═══════════════════
// 0: حمام في البرد، التلج برا، بيفتح الدش الساقع
shot(0, camMove([330, 560, 1.0], [360, 600, 1.1]), function (u, d, t) {
  var w = clamp((u - 1.4) / 0.6), s = bathroom(t, { water: w, knob: clamp((u - 1.0) / 0.5) });
  s += guy(420, FL, 1.3, t, { towel: 1, shiver: 1, chatter: 1, wet: w > 0.5 });
  s += shiverMarks(420, FL - 380, t, 1, 110);
  return s + qMark(170, 620, (u - 2.4) / 0.4, t, 0.7);
});
// 1: المية بتلمسه وبيشهق
shot(1, camMove([420, 520, 1.25], [430, 460, 1.45]), function (u, d, t) {
  var s = bathroom(t, { water: 1 }), g = clamp((u - 0.5) / 0.2);
  s += guy(460, FL, 1.3, t, { towel: 1, gasp: g > 0, shiver: 1, wet: 1 });
  s += bubble("هَــه!", 300, 380, (u - 0.6) / 0.3, 34, 60);
  return s + tag("غصب عنك", 330, 760, (u - 1.6) / 0.4, ORANGE, 30);
});
// 2: مقطع الجلد: حساسات برد كتير وحساسات حر قليلة
shot(2, camMove([320, 560, 1.05], [320, 580, 1.12]), function (u, d, t) {
  var s = skinSec(t), nb_ = 18, nr = 4;
  for (var i = 0; i < 4; i++) { var p = (t * 0.9 + i / 4) % 1; s += dropS(110 + i * 140, 200 + p * 150, 0.5, WATER); }
  for (var i2 = 0; i2 < nb_; i2++) { var k = clamp((u - 0.3) * 6 - i2 * 0.4); if (k > 0) s += pbub(70 + (i2 % 9) * 62 + (Math.floor(i2 / 9) % 2) * 30, 452 + Math.floor(i2 / 9) * 44, k, circle(0, 0, 11 + Math.sin(t * 5 + i2) * 1.5, COLD, false, 1.8)); }
  for (var j = 0; j < nr; j++) { var k2 = clamp((u - 1.3) * 5 - j * 0.5); if (k2 > 0) s += pbub(130 + j * 130, 560, k2, circle(0, 0, 11, WARM, false, 1.8)); }
  s += label(132, 452, 150, 300, "حساسات برد", BLUE, ease((u - 0.8) / 0.5), 26) + label(390, 560, 470, 640, "حساسات حر", ORANGE, ease((u - 1.6) / 0.5), 26);
  return s + T("الجلد", 560, 400, 24, GREY, 700, "end");
});
// 3: إنذار بيجري في الأعصاب للمخ
shot(3, camMove([320, 520, 1.0], [320, 470, 1.06]), function (u, d, t) {
  var s = bodyF(t, { nerves: clamp(u / 0.6), cold: 0.6, brainRed: clamp((u - 2.0) / 0.8) * 0.6 });
  s += label(506, 590, 560, 700, "إنذار", BLUE, ease((u - 0.6) / 0.5), 24);
  return s + stopwatch(530, 160, 0.45, clamp((u - 2.2) / 1.4) * 0.1, "", t) + tag("جزء من الثانية", 320, 1000, (u - 3.0) / 0.4, ORANGE, 28);
});
// 4: المخ بيعلن طوارئ: صدمة البرد
shot(4, camMove([320, 300, 1.4], [320, 360, 1.25]), function (u, d, t) {
  var s = bodyF(t, { brainRed: 1, cold: 0.5 });
  var lk = clamp((u - 0.4) / 0.3);
  s += pbub(470, 120, lk, R(-26, -10, 52, 24, GREY, 2.4, 4) + '<path d="M-22 -10 C-22 -52 22 -52 22 -10 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.4"/>' + G(0, -26, 1, '<path d="M0 0 L60 -20 L60 20 Z" fill="' + RED + '" opacity=".35"/>', t * 300));
  return s + tag("صدمة البرد", 320, 300, (u - 1.6) / 0.4, ORANGE, 34);
});
// 5: شهقة ونفس سريع
shot(5, camMove([320, 380, 1.4], [320, 400, 1.5]), function (u, d, t) {
  var s = bodyF(t, { lungs: 1, breath: 10, cold: 0.4 });
  var gk = clamp((u - 0.8) / 0.5);
  s += op(gk, ecg(160, 560, 320, t * 3, false, COLD));
  s += tag("شهقة!", 320, 500, (u - 0.6) / 0.4, ORANGE, 30);
  return s + tag("نفس سريع", 320, 640, (u - 2.0) / 0.4, BLUE, 28);
});
// 6: القلب بيدق أسرع والضغط بيعلى
shot(6, camMove([330, 400, 1.35], [330, 420, 1.45]), function (u, d, t) {
  var s = bodyF(t, { heartFast: 1, lungs: 1, breath: 8 });
  s += gauge(440, 290, 0.8, lerp(0.35, 0.9, ease((u - 1.0) / 1.0)), "الضغط");
  return s + tag("القلب", 220, 500, (u - 0.3) / 0.4, ORANGE, 30);
});
// 7: الأوعية اللي تحت الجلد بتضيق
shot(7, camMove([320, 560, 1.05], [320, 580, 1.1]), function (u, d, t) {
  var s = skinSec(t), k = ease((u - 0.8) / 1.6), w = lerp(34, 12, k);
  s += vessel(520, w, t) + vessel(640, w * 0.9, t);
  for (var i = 0; i < 6; i++) { var p = (t * lerp(0.5, 0.15, k) + i / 6) % 1; s += circle(60 + p * 520, 520 + Math.sin(p * 6.28) * 10, lerp(8, 4, k), BLOOD, false, 1); }
  s += arrow(320, 440, 320, 500, COLD, 3, k) + arrow(320, 720, 320, 660, COLD, 3, k);
  return s + label(470, 520, 500, 300, "الأوعية بتضيق", OLIVE, ease((u - 1.4) / 0.5), 26);
});
// 8: الدم بيجري على جوه يحمي القلب والمخ
shot(8, camMove([320, 520, 1.0], [320, 480, 1.08]), function (u, d, t) {
  var s = bodyF(t, { vaso: 1, core: clamp((u - 0.4) / 0.8), pale: 1 });
  s += label(334, 386, 520, 300, "القلب", ORANGE, ease((u - 2.0) / 0.5), 24) + label(320, 150, 470, 90, "المخ", BLUE, ease((u - 2.6) / 0.5), 24);
  return s;
});
// 9: جلد باهت وشعر واقف: جلد فرخة
shot(9, camMove([320, 560, 1.05], [320, 540, 1.12]), function (u, d, t) {
  var s = skinSec(t, { pale: 1 }), k = ease((u - 1.4) / 1.2);
  for (var i = 0; i < 6; i++) { var x = 90 + i * 92; s += '<path d="M' + (x - 26) + ' 360 Q' + x + ' ' + f(360 - 30 * k) + ' ' + (x + 26) + ' 360" fill="#f3e2d4" stroke="' + INK + '" stroke-width="2.6"/>'; s += members("M" + x + " 470 L" + x + " " + f(360 - 30 * k) + " L" + f(x + lerp(70, 6, k)) + " " + f(lerp(330, 220, k) - 30 * k), 4, "#3b3a38"); s += members("M" + (x - 14) + " 440 L" + (x - 4) + " 400", 7, "#c47a6a"); }
  s += label(90, 330, 160, 200, "جلد فرخة", ORANGE, ease((u - 2.6) / 0.5), 28) + label(500, 395, 520, 620, "الجلد بيبهت", OLIVE, ease((u - 0.4) / 0.5), 24);
  return s;
});
// 10: الكلى بتشتغل زيادة والمثانة بتتملى
shot(10, camMove([320, 500, 1.3], [320, 520, 1.38]), function (u, d, t) {
  var s = bodyF(t, { core: 0.6, vaso: 1, kidney: clamp((u - 0.8) / 0.5), bladder: clamp((u - 1.4) / 2.0), pale: 1 });
  s += tag("الكلى", 430, 420, (u - 1.0) / 0.4, OLIVE, 28);
  return s + toiletIc(470, 640, (u - 3.0) / 0.4);
});
// 11: العضلات بترتعش وبتطلع حرارة
shot(11, camMove([330, 600, 1.0], [330, 600, 1.06]), function (u, d, t) {
  var s = bathroom(t, { thermo: false }) + guy(320, FL, 1.3, t, { towel: 1, shiver: 1.4, chatter: 1, bumps: 1 });
  s += shiverMarks(320, FL - 360, t, 1, 120);
  s += arrows(t, 230, 760, 120, 680, 4, WARM, 60) + arrows(t, 420, 760, 530, 680, 4, WARM, 60);
  return s + tag("بتولّد حرارة", 320, 300, (u - 1.6) / 0.4, ORANGE, 30);
});
// 12: الدهون البني بتحرق وتطلّع دفا
shot(12, camMove([320, 420, 1.05], [320, 400, 1.12]), function (u, d, t) {
  var s = bodyF(t, { brown: clamp((u - 0.4) / 0.6) }), k = clamp((u - 1.4) / 0.4);
  var cells = ""; for (var i = 0; i < 7; i++) { var a = i / 7 * 6.283, cx = i ? Math.cos(a) * 62 : 0, cy = i ? Math.sin(a) * 62 : 0; cells += circle(cx, cy, 34, "#b07a46", false, 2) + circle(cx + 6, cy - 4, 10, "#f0d58a", false, 1.4); for (var m = 0; m < 4; m++) cells += E(cx - 14 + m * 9, cy + 14 - (m % 2) * 20, 5, 3, "#5e3a1e", 0.8); }
  cells += '<circle r="110" fill="url(#glowO)" opacity="' + f(0.4 + 0.3 * Math.sin(t * 5)) + '"/>';
  s += inset(470, 470, 120, cells, k) + (k > 0 ? line(370, 262, 400, 380, INK, 2, ' stroke-dasharray="6 6"') : "");
  return s + label(270, 262, 240, 150, "الدهون البني", OLIVE, ease((u - 0.8) / 0.5), 26);
});
// 13: المخ بيضرب نورأدرينالين
shot(13, camMove([320, 300, 1.3], [320, 380, 1.1]), function (u, d, t) {
  var s = bodyF(t, { nora: clamp((u - 0.8) / 1.0), brainRed: 0.3 });
  return s + label(320, 150, 250, 70, "نورأدرينالين", ORANGE, ease((u - 1.8) / 0.5), 26);
});
// 14: الدراسة: مية ١٤ درجة لمدة ساعة، والهرمون زاد أكتر من خمس أضعاف
shot(14, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  s += G(180, 400, 1, '<path d="M-130 -80 L130 -80 L110 60 L-110 60 Z" fill="#e8eaec" stroke="' + INK + '" stroke-width="3"/><path d="M-124 -50 L124 -50 L110 60 L-110 60 Z" fill="' + WATER + '" opacity=".8"/>' + circle(-20, -92, 24, SKINM, false, 2.2) + circle(30, -88, 24, SKINM, false, 2.2) + circle(80, -92, 22, SKINM, false, 2.2));
  s += nb("١٤°", 180, 520, (u - 0.6) / 0.3, 24) + stopwatch(470, 400, 0.7, clamp((u - 1.0) / 2.0), "ساعة", t);
  s += bar(220, 900, 90, 50, PUTTY, "قبل", (u - 3.4) / 0.5) + bar(420, 900, 90, 300, NORA, "بعد", (u - 4.0) / 1.4);
  return s + tag("أكتر من ٥ أضعاف", 420, 560, (u - 5.2) / 0.4, ORANGE, 28);
});
// 15: بيخرج من الحمام صاحي كأنه شرب قهوة
shot(15, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = bathroom(t, { thermo: false, sx: 600 }) + guy(lerp(200, 280, ease(u / 1.2)), FL, 1.3, t, { smile: 1, cup: 1 });
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t; s += op(0.8, circle(300 + Math.cos(a) * 160, 520 + Math.sin(a) * 60, 6, NORA, false, 1.4)); }
  return s + tag("صاحي ومفوّق", 320, 270, (u - 1.2) / 0.4, OLIVE, 30);
});
// 16: هولندا: آلاف الناس بيختموا الدش بمية ساقعة
shot(16, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper();
  s += G(320, 300, 1, '<path d="M-90 -100 L40 -120 L90 -60 L80 40 L100 110 L-20 120 L-70 70 L-110 0 Z" fill="#f0b47a" stroke="' + INK + '" stroke-width="3"/><path d="M-90 -100 L40 -120 L90 -60 L80 40 L100 110 L-20 120 L-70 70 L-110 0 Z" fill="url(#hatch)"/>') + T("هولندا", 320, 300, 30, INK, 900);
  var n = Math.round(lerp(0, 30, ease((u - 0.6) / 2.0)));
  for (var i = 0; i < n; i++) s += person(100 + (i % 10) * 48, 560 + Math.floor(i / 10) * 70, 1, i % 2 ? BLUE : OLIVE);
  s += nb("+٣٠٠٠", 520, 470, (u - 2.0) / 0.3, 22);
  var kn = clamp((u - 4.0) / 1.0);
  s += G(200, 880, 1, circle(0, 0, 46, "#e8eaec", false, 2.6) + '<path d="M-34 -30 A46 46 0 0 1 0 -46" stroke="' + WARM + '" stroke-width="8" fill="none"/><path d="M0 -46 A46 46 0 0 1 34 -30" stroke="' + COLD + '" stroke-width="8" fill="none"/>' + G(0, 0, 1, R(-7, -40, 14, 44, INK, 0, 4), lerp(-40, 40, kn)));
  return s + stopwatch(440, 880, 0.5, clamp((u - 5.0) / 2.5) * 0.25, "٣٠–٩٠ ث", t);
});
// 17: إجازات مرضية أقل بـ٢٩٪، بس العيا هو هو
shot(17, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.8) / 1.5);
  s += T("إجازات مرضية", 200, 300, 28, INK, 800) + T("أيام العيا", 450, 300, 28, INK, 800);
  s += bar(200, 820, 120, lerp(400, 284, k), BLUE, "", 1) + bar(450, 820, 120, 360, PUTTY, "", 1);
  s += nb("−٢٩٪", 200, 380, (u - 2.2) / 0.3, 24) + tag("زي ما هي", 450, 400, (u - 4.0) / 0.4, ORANGE, 28);
  return s + line(80, 820, 560, 820, INK, 3);
});
// 18: تحذير: القلب والضغط
shot(18, camMove([330, 420, 1.3], [330, 400, 1.4]), function (u, d, t) {
  var s = bodyF(t, { heartFast: 1 });
  s += warnTri(470, 260, 1, (u - 0.8) / 0.4, t) + gauge(180, 280, 0.75, 0.9, "الضغط");
  return s + ring(334, 386, 60, t, ease((u - 2.0) / 0.8)) + tag("خطر", 470, 460, (u - 2.4) / 0.4, ORANGE, 30);
});
// 19: اضطراب في ضربات القلب
shot(19, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), bad = u > 1.2;
  s += heart(320, 330, 3 * (1 + 0.1 * Math.abs(Math.sin(t * (bad ? 13 : 6)))), RED);
  s += card(70, 560, 500, 220, "#1f2a2c") + ecg(90, 680, 460, t, bad, "#7fe08a");
  return s + tag("اضطراب", 320, 880, (u - 1.6) / 0.4, ORANGE, 32);
});
// 20: الأأمن: سخن الأول وبعدين نص دقيقة ساقعة
shot(20, camMove([360, 560, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var kn = clamp((u - 1.8) / 0.8), warm = kn < 0.5;
  var s = bathroom(t, { water: 1, warm: warm, knob: kn, steam: warm ? 1 : 0, thermo: false });
  s += guy(420, FL, 1.3, t, { towel: 1, smile: warm, wet: 1, shiver: warm ? 0 : 0.3 });
  s += stopwatch(170, 470, 0.6, kn > 0 ? clamp((u - 2.6) / 2.0) * 0.5 : 0, "٣٠ ث", t);
  return s + tag("واحدة واحدة", 200, 260, (u - 4.0) / 0.4, OLIVE, 28);
});
// 21: جيفرسون ورجليه في مية ساقعة كل يوم الصبح
shot(21, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = sepiaBg();
  s += sunS(480, 270, 40, t) + oldMan(320, 880, 1.0, t) + basin(320, 930, 1.0, t);
  return s + tag("توماس جيفرسون", 320, 210, (u - 1.0) / 0.4, SEPD, 30);
});
// 22: كتب: ستين سنة، ونادراً بياخد برد
shot(22, camMove([320, 560, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var s = sepiaBg(), k = clamp((u - 0.4) / 1.6);
  s += G(320, 500, 1, R(-200, -240, 400, 480, "#f6ecd2", 2.6, 4) + '<rect x="-200" y="-240" width="400" height="480" fill="url(#hatch)" opacity=".4"/>');
  for (var i = 0; i < 5; i++) s += line(160, 330 + i * 50, 160 + 320 * clamp(k * 5 - i), 330 + i * 50, SEPD, 3);
  s += G(160 + 320 * clamp(k * 5 - Math.min(4, Math.floor(k * 5))), 310 + Math.min(4, Math.floor(k * 5)) * 50, 1, '<path d="M0 0 L60 -90 Q80 -110 70 -80 L10 6 Z" fill="#f4efe0" stroke="' + INK + '" stroke-width="2"/>');
  s += nb("٦٠ سنة", 320, 660, (u - 1.8) / 0.3, 26);
  var sk = clamp((u - 3.4) / 0.4);
  s += pbub(320, 820, sk, circle(0, 0, 56, "#fff", false, 2.6) + T("هاتشو!", 0, 10, 26, INK, 900)) + (sk > 0 ? crossMark(320, 820, 1.1, (u - 3.8) / 0.3) : "");
  return s;
});
