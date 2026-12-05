// الشاحن جنبك طول الليل: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 3–5 و11–14 على رسمة واحدة: مقطع في البطارية (cell)، والكاميرا بتتنقل بين أجزائه.
// السطور 0 و9 و17 و18 على رسمة واحدة: أوضة النوم بالليل (room)، وزيزو نايم على السرير.
var STILL = {};
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", NIGHT = "#2d3550", NIGHTD = "#1f2538", WOOD = "#9a6a3e", WOODL = "#b98a5a",
    SHEET = "#e8e0cc", BLANK = "#c9a24a", CATH = "#e9a07e", ANOD = "#8fa9c2", SEPC = "#b9c48a", ELEC = "#f4ead0", STEEL = "#c9c4b8", ION = "#ffd98a",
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

// ══ الموبايل من قدام ═══════════════════════════════════════════
// o: {pct, plug, hot (0..1), bolt, scr}
function phoneFace(x, y, s, t, o) {
  o = o || {}; var g = "", hot = o.hot || 0;
  if (hot > 0) g += '<ellipse cx="0" cy="0" rx="' + f(120 + 8 * Math.sin(t * 5)) + '" ry="190" fill="url(#glowO)" opacity="' + f(hot) + '"/>';
  if (o.plug) g += '<path d="M0 140 C0 200 -10 230 -40 270" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 140 C0 200 -10 230 -40 270" stroke="' + BONE + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + R(-12, 136, 24, 26, BONE, 2, 4);
  g += R(-72, -142, 144, 284, "#2c2c30", 2.6, 20) + R(-62, -126, 124, 252, o.scr || SCREEN, 1.6, 8);
  g += R(-16, -136, 32, 5, "#555", 0, 2);
  if (o.pct != null) {
    var p = clamp(o.pct / 100), full = o.pct >= 100;
    g += R(-34, -40, 68, 110, "none", 3, 8).replace('stroke="' + INK + '"', 'stroke="#e8e0cc"') + R(-12, -50, 24, 10, "#e8e0cc", 0, 3);
    g += '<rect x="-28" y="' + f(64 - 98 * p) + '" width="56" height="' + f(98 * p) + '" rx="4" fill="' + (full ? GLOWG : (p < 0.25 ? ORANGE : GLOWG)) + '"/>';
    g += '<text x="0" y="-74" text-anchor="middle" style="font:800 30px Noto Sans Arabic;fill:#f4efe0;direction:ltr">' + Math.round(o.pct) + '%</text>';
    if (o.bolt && !full) g += bolt(0, 14, 1.3 + 0.1 * Math.sin(t * 6));
  }
  return G(x, y, s, g);
}
// الموبايل نايم على جنبه (من الجنب): لوح رفيع والشاشة منورة
function phoneSide(x, y, s, t, o) {
  o = o || {}; var g = "";
  if (o.hot) g += '<ellipse cx="0" cy="-6" rx="80" ry="40" fill="url(#glowO)" opacity="' + f(o.hot) + '"/>';
  if (!o.dark) g += '<ellipse cx="0" cy="-14" rx="' + f(46 + 3 * Math.sin(t * 2)) + '" ry="18" fill="url(#glowW)" opacity=".8"/>';
  g += R(-38, -8, 76, 9, "#2c2c30", 2, 4) + R(-34, -9, 68, 3, o.dark ? "#555" : "#cfe6ff", 0, 1);
  return G(x, y, s, g);
}
// الشاحن (من الجنب). o: {open: "good"|"bad", bad}
function charger(x, y, s, t, o) {
  o = o || {}; var g = R(-24, -62, 10, 30, STEEL, 2, 2) + R(14, -62, 10, 30, STEEL, 2, 2);
  g += R(-60, -36, 120, 110, o.bad ? "#efe9dc" : BONE, 2.6, 16) + (o.open ? "" : '<path d="M-60 -36 h120 v110 h-120 Z" fill="url(#hatch)" opacity=".5"/>');
  if (o.open === "good") {
    g += R(-50, -26, 100, 90, BOARD, 1.8, 4) + R(-40, -16, 34, 30, "#d8b35a", 1.6, 3) + '<path d="M-36 -8 h26 M-36 0 h26 M-36 8 h26" stroke="' + INK + '" stroke-width="1.4"/>';
    g += circle(18, -2, 11, BLUE, false, 1.6) + circle(36, -2, 8, BLUE, false, 1.6) + R(-38, 26, 26, 16, "#222", 1.2, 2) + R(4, 26, 18, 16, "#222", 1.2, 2) + R(28, 22, 14, 26, ORANGE, 1.2, 3);
    g += '<path d="M-44 52 h88" stroke="#e0b84a" stroke-width="2"/>';
  } else if (o.open === "bad") {
    g += R(-50, -26, 100, 90, "#e6decb", 1.2, 4) + R(-14, 30, 30, 18, BOARD, 1.6, 2) + circle(-2, 20, 6, BLUE, false, 1.2) + '<path d="M-30 -10 l10 6 m6 -12 l8 8" stroke="' + GREY + '" stroke-width="1.4"/>';
  }
  return G(x, y, s, g);
}
// ترمومتر: v من 0 لـ1، والعلامة عند mark
function thermo(x, y, s, v, hot, mark) {
  var col = hot > 0.5 ? ORANGE : (hot > 0 ? "#d9773f" : "#d65a4a"), h = 300, g = "";
  g += R(-26, -h, 52, h + 10, BONE, 2.6, 26) + circle(0, 34, 46, col, false, 2.6) + '<rect x="-12" y="' + f(10 - (h - 20) * clamp(v)) + '" width="24" height="' + f((h - 20) * clamp(v) + 20) + '" rx="10" fill="' + col + '"/>';
  for (var i = 0; i <= 8; i++) g += line(26, -h + 30 + i * 32, 40, -h + 30 + i * 32, INK, 2);
  if (mark != null) g += line(-40, 10 - (h - 20) * mark, 52, 10 - (h - 20) * mark, BLUE, 3, ' stroke-dasharray="6 5"');
  return G(x, y, s, g);
}

// ══ أوضة النوم بالليل (السرير من الجنب: المخدة ناحية الشمال والأرض y = 790) ══════
var PH = [258, 636];   // مكان الموبايل جنب المخدة
var CABLE = [[262, 640], [300, 660], [300, 720], [250, 790], [150, 800], [40, 796], [-30, 780], [-50, 742]];
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function along(P, p) { var Ls = [0], i; for (i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = clamp(p) * Ls[Ls.length - 1]; for (i = 1; i < P.length; i++) if (Ls[i] >= tg) { var k = (tg - Ls[i - 1]) / ((Ls[i] - Ls[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } return P[P.length - 1]; }
function cableD(P, col) { var d = smoothP(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || BONE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'; }
function flowDots(P, t, n, col, sp) { var s = ""; for (var i = 0; i < n; i++) { var q = along(P, (t * (sp || 0.4) + i / n) % 1); s += circle(q[0], q[1], 4.5, col || FIREY, false, 1.2); } return s; }
// زيزو نايم على جنبه: الراس على المخدة والبطانية عليه
function sleeper(t) {
  var b = Math.sin(t * 1.6) * 2.5, g = "";
  g += shape("M170 640 C170 602 230 " + f(592 - b) + " 300 " + f(596 - b) + " C380 " + f(590 - b) + " 470 600 560 612 L585 625 L585 650 L170 650 Z", BLANK, true, 2.4);
  g += '<path d="M240 ' + f(612 - b) + ' C300 ' + f(618 - b) + ' 380 ' + f(612 - b) + ' 450 622" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  g += shape("M150 618 C160 600 190 596 214 606 L216 628 C196 634 168 634 150 628 Z", SHIRT, true, 2.2);   // الكتف والقميص
  g += circle(132, 596, 30, SKINB, false, 2.2) + '<path d="M104 586 C104 558 150 552 162 576 C150 570 132 572 122 586 C116 594 108 598 104 586 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M112 598 q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + circle(140, 600, 5, SKINB, false, 1.6);
  var zz = (t * 0.5) % 1; g += op(1 - zz, T("z", 90 - zz * 30, 556 - zz * 70, 22 + zz * 16, BONE, 900));
  return g;
}
// o: {phone: "bed"|"under"|"table", hot, move (0..1 من السرير للترابيزة), fray, cable}
function room(t, o) {
  o = o || {}; var s = "";
  s += '<rect x="-400" y="-300" width="1500" height="1090" fill="' + NIGHT + '"/><rect x="-400" y="-300" width="1500" height="1090" fill="url(#hatchW)" opacity=".5"/>';
  // الشباك والقمر
  s += R(380, 250, 180, 200, "#1b2238", 3, 6) + circle(510, 300, 22, BONE, false, 2) + circle(502, 296, 4, "#ddd5bd", false, 0);
  for (var i = 0; i < 6; i++) s += circle(400 + hash(i) * 140, 270 + hash(i + 9) * 160, 1.6 + Math.sin(t * 3 + i) * 0.8, "#fff", false, 0);
  s += line(470, 250, 470, 450, INK, 3) + line(380, 350, 560, 350, INK, 3) + R(372, 446, 196, 12, WOODL, 2, 3);
  // الأرض
  s += '<rect x="-400" y="790" width="1500" height="500" fill="' + WOOD + '"/><rect x="-400" y="790" width="1500" height="500" fill="url(#hatch)"/>' + line(-400, 790, 1100, 790, INK, 3);
  // البريزة
  s += R(-72, 712, 44, 56, BONE, 2.4, 6) + circle(-58, 740, 4, INK, false, 0) + circle(-42, 740, 4, INK, false, 0);
  // الترابيزة جنب الشباك
  s += R(640, 700, 150, 14, WOODL, 2.4, 3) + R(650, 714, 12, 76, WOOD, 2, 2) + R(768, 714, 12, 76, WOOD, 2, 2);
  // السرير
  s += R(20, 520, 34, 270, WOOD, 2.6, 6) + R(586, 600, 24, 190, WOOD, 2.6, 6) + R(40, 700, 560, 22, WOOD, 2.4, 4) + R(60, 722, 14, 68, WOOD, 2, 2) + R(570, 722, 14, 68, WOOD, 2, 2);
  s += R(50, 640, 540, 62, SHEET, 2.4, 10) + shape("M50 690 L590 690 L590 744 C520 752 450 740 380 750 C300 758 220 742 150 752 C110 756 70 748 50 744 Z", SHEET, true, 2);   // الملاية نازلة على الجنب
  s += E(130, 628, 88, 22, "#f8f4ea", 2.4);
  s += sleeper(t);
  // الموبايل والسلك
  var mv = o.move || 0, ph = o.phone || "bed", px = lerp(PH[0], 700, ease(mv)), py = lerp(PH[1], 696, ease(mv)) - Math.sin(Math.PI * clamp(mv)) * 120;
  var C = CABLE.slice(); C[0] = [px + 4, py + 4];
  if (ph === "table" || mv > 0) C = [[px + 4, py + 4], [px + 30, py + 30], [lerp(300, 760, mv), lerp(730, 760, mv)], [lerp(250, 600, mv), 798], [150, 800], [40, 796], [-30, 780], [-50, 742]];
  if (o.cable !== false) s += cableD(C) + R(-60, 730, 22, 26, BONE, 2, 4);
  if (o.fray) { var q = [140, 801]; s += circle(q[0], q[1], 9, INK, false, 0) + '<path d="M' + f(q[0] - 10) + ' ' + f(q[1]) + ' l6 -8 m4 8 l4 -10 m4 10 l6 -6" stroke="' + COPPER + '" stroke-width="3" stroke-linecap="round"/>' + sparks(q[0], q[1] - 6, t, o.fray, 34); }
  if (o.flow) s += flowDots(C.slice().reverse(), t, 7, FIREY, 0.5);
  if (ph === "under") {
    s += phoneSide(150, 650, 1, t, { hot: o.hot || 0, dark: true });
    s += E(130, 628, 88, 22, "#f8f4ea", 2.4) + sleeper(t);   // المخدة فوقه
    if (o.hot) { s += op(o.hot, '<ellipse cx="140" cy="640" rx="110" ry="40" fill="url(#glowO)"/>'); for (var j = 0; j < 4; j++) { var a = (t * 1.4 + j * 0.25) % 1, xx = 70 + j * 46; s += op(o.hot * (1 - a), '<path d="M' + f(xx) + ' 646 q' + f(8 * Math.sin(t * 5 + j)) + ' ' + f(-14 * a) + ' 0 ' + f(-20 - 6 * a) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'); } }
  } else s += phoneSide(px, py, 1, t, { hot: o.hot || 0 });
  return s;
}

// ══ مقطع البطارية (رسمة واحدة للسطور 3–5 و11–14) ═════════════════════
// o: {ions (0..1 ظهور)، heat، melt، short، swell، fire، charge (الأيونات ماشية)}
var PORES = [150, 225, 300, 375, 450];
function cell(t, o) {
  o = o || {}; var s = "", heat = o.heat || 0, melt = o.melt || 0, sw = o.swell || 0, jig = (o.short || 0) * 2 * Math.sin(t * 40);
  var inner = "";
  // الغلاف
  if (sw > 0) inner += shape("M70 250 C" + f(40 - 60 * sw) + " 400 " + f(40 - 60 * sw) + " 720 70 870 L570 870 C" + f(600 + 60 * sw) + " 720 " + f(600 + 60 * sw) + " 400 570 250 Z", STEEL, true, 2.6);
  else inner += R(70, 250, 500, 620, STEEL, 2.6, 18) + '<rect x="70" y="250" width="500" height="620" rx="18" fill="url(#hatch)"/>';
  inner += R(180, 214, 60, 40, STEEL, 2.4, 4) + R(400, 214, 60, 40, STEEL, 2.4, 4) + T("+", 210, 246, 34, ORANGE, 900) + T("−", 430, 246, 34, BLUE, 900);
  inner += R(95, 272, 450, 576, ELEC, 2, 10);
  // الموجب (فوق)
  inner += R(110, 288, 420, 228, CATH, 2.2, 6) + '<rect x="110" y="288" width="420" height="228" rx="6" fill="url(#hatch)"/>';
  for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) inner += circle(140 + c * 45 + (r % 2) * 20, 320 + r * 52, 7, "#f6d6c4", false, 1.2);
  // الفاصل: حتت بينهم فتحات، وبيدوب مع melt
  var sy = 532, segs = [110].concat(PORES).concat([530]);
  for (var i = 0; i < segs.length - 1; i++) {
    var a = segs[i] + (i ? 7 + 26 * melt : 0), b = segs[i + 1] - (i < segs.length - 2 ? 7 + 26 * melt : 0);
    if (b > a) inner += '<path d="M' + f(a) + ' ' + f(sy) + ' H' + f(b) + ' V' + f(sy + 14 - 6 * melt) + ' H' + f(a) + ' Z" fill="' + (melt > 0.3 ? "#cfc290" : SEPC) + '" stroke="' + INK + '" stroke-width="1.6"/>';
    if (melt > 0.2 && i > 0) inner += op(melt, '<path d="M' + f(a) + ' ' + f(sy + 14) + ' q-4 8 0 14" stroke="' + SEPC + '" stroke-width="5" fill="none" stroke-linecap="round"/>');
  }
  // السالب (تحت): طبقات جرافيت
  inner += R(110, 562, 420, 270, ANOD, 2.2, 6);
  for (var y = 584; y < 820; y += 24) inner += '<path d="M126 ' + y + ' H514" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>';
  // الأيونات
  if (o.ions) {
    var n = 10;
    for (var k = 0; k < n; k++) {
      var px = PORES[k % PORES.length], ph = o.charge ? (t * 0.32 + hash(k) ) % 1 : hash(k) * 0.3, yy, xx;
      if (ph < 0.35) { xx = px + (hash(k + 4) - 0.5) * 60 * (1 - ph / 0.35); yy = lerp(310 + hash(k + 2) * 150, 524, ph / 0.35); }
      else if (ph < 0.5) { xx = px; yy = lerp(524, 552, (ph - 0.35) / 0.15); }
      else { xx = px + (hash(k + 6) - 0.5) * 70 * ((ph - 0.5) / 0.5); yy = lerp(552, 590 + hash(k + 3) * 220, (ph - 0.5) / 0.5); }
      inner += op(o.ions, circle(xx, yy, 11, ION, false, 1.8) + T("+", xx, yy + 6, 18, INK, 900));
    }
  }
  // الماس: الموجب نازل في فتحة ولامس السالب
  if (o.short) {
    var sx = 300, dd = 44 * clamp(o.short * 1.5);
    inner += shape("M" + f(sx - 22) + " 516 C" + f(sx - 18) + " " + f(516 + dd * 0.6) + " " + f(sx - 10) + " " + f(516 + dd) + " " + f(sx) + " " + f(518 + dd) + " C" + f(sx + 10) + " " + f(516 + dd) + " " + f(sx + 18) + " " + f(516 + dd * 0.6) + " " + f(sx + 22) + " 516 Z", CATH, false, 2);
    if (o.short > 0.6) inner += sparks(sx, 560, t, clamp((o.short - 0.6) / 0.3), 46);
  }
  // الحرارة
  if (heat > 0) inner += '<rect x="95" y="272" width="450" height="576" rx="10" fill="#ff5a2a" opacity="' + f(0.32 * heat + 0.05 * heat * Math.sin(t * 6)) + '"/>';
  var cx = 320, cy = 560, sc = 1 + 0.05 * sw;
  s += '<g transform="translate(' + f(cx + jig) + ' ' + f(cy) + ') scale(' + f(sc) + ' ' + f(1 + 0.02 * sw) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + inner + '</g>';
  if (heat > 0) s += heatWaves(320, 200, 360, t, heat, 4);
  if (o.fire) s += smoke(320, 150, t, o.fire, 7) + flame(230, 226, 1.3, t, o.fire) + flame(410, 220, 1.1, t + 0.4, clamp((o.fire - 0.2) / 0.5)) + flame(320, 212, 1.6, t + 0.8, clamp((o.fire - 0.1) / 0.5));
  return s;
}
function cellBg(t, o) { return paper() + cell(t, o); }
// شريحة صغيرة بتنور
function chip(x, y, s, t, on) { var g = ""; for (var i = -2; i <= 2; i++) g += R(i * 14 - 3, -44, 6, 12, STEEL, 1.4, 1) + R(i * 14 - 3, 32, 6, 12, STEEL, 1.4, 1); g += R(-40, -34, 80, 68, "#2c2c30", 2.4, 6) + T("BMS", 0, 8, 20, "#e8e0cc", 800); if (on) g += circle(26, -20, 6, GLOWG, false, 1.2) + '<circle cx="26" cy="-20" r="' + f(14 + 3 * Math.sin(t * 6)) + '" fill="' + GLOWG + '" opacity=".35"/>'; return G(x, y, s, g); }
// بطارية الموبايل (من ضهر الموبايل)
function packS(x, y, s, puff, t) { var b = puff || 0, d = "M-70 -110 C" + f(-70 - 30 * b) + " -40 " + f(-70 - 30 * b) + " 40 -70 110 C-20 " + f(110 + 20 * b) + " 20 " + f(110 + 20 * b) + " 70 110 C" + f(70 + 30 * b) + " 40 " + f(70 + 30 * b) + " -40 70 -110 C20 " + f(-110 - 20 * b) + " -20 " + f(-110 - 20 * b) + " -70 -110 Z"; return G(x, y, s, shape(d, "#5a6b7a", true, 2.6) + R(-40, -20, 80, 40, BONE, 1.6, 4) + T("Li-ion", 0, 8, 20, INK, 800) + R(-20, -126, 40, 16, STEEL, 1.6, 3)); }
function phoneBack(x, y, s, t, open) { var g = R(-90, -170, 180, 340, "#3a3d44", 2.6, 24) + R(-70, -150, 46, 46, "#2a2a2e", 1.8, 12) + circle(-58, -138, 9, "#111", false, 1.4) + circle(-36, -116, 9, "#111", false, 1.4); if (open) g += R(-78, -94, 156, 250, "#4a4d55", 1.6, 10) + packS(0, 30, 0.95, 0, t); return G(x, y, s, g); }
function liTile(x, y, k, t) { return pbub(x, y, k, card(-80, -90, 160, 180, BONE) + T("٣", 50, -50, 24, GREY, 800) + '<text x="0" y="28" text-anchor="middle" style="font:900 86px Noto Sans Arabic;fill:' + BLUE + ';direction:ltr">Li</text>' + T("ليثيوم", 0, 70, 24, INK, 800) + '<circle r="' + f(110 + 8 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 10" transform="rotate(' + f(t * 40) + ')"/>'); }
// طيارة من الجنب
function plane(x, y, s, t) { var g = shape("M-230 0 C-230 -26 -200 -40 -150 -40 L170 -40 C220 -40 250 -20 260 0 C250 20 220 30 170 30 L-150 30 C-200 30 -230 20 -230 0 Z", BONE, true, 2.6); g += shape("M150 -40 L210 -120 L240 -120 L215 -40 Z", BLUE, true, 2.2) + shape("M-20 10 L60 90 L100 90 L60 10 Z", "#d9d4c4", true, 2.2); for (var i = 0; i < 9; i++) g += R(-170 + i * 34, -22, 16, 16, "#9fc0d8", 1.6, 5); g += '<path d="M-226 -6 C-214 -24 -196 -28 -184 -26 L-188 -6 Z" fill="#9fc0d8" stroke="' + INK + '" stroke-width="1.6"/>'; return G(x, y + Math.sin(t * 1.4) * 6, s, g); }
function noSign(x, y, k, t, inner) { return pbub(x, y, k, (inner || "") + '<circle r="' + f(120 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#d23a2a" stroke-width="18"/><path d="M-84 -84 L84 84" stroke="#d23a2a" stroke-width="18"/>'); }
function box(x, y, w, h) { return R(x, y, w, h, "#d9b98a", 2, 3) + '<path d="M' + f(x) + ' ' + f(y + h * 0.3) + ' H' + f(x + w) + '" stroke="' + INK + '" stroke-width="1.4"/>' + R(x + w * 0.3, y + h * 0.45, w * 0.4, h * 0.35, BONE, 1.2, 2); }

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: زيزو نايم والموبايل بيشحن جنب المخدة
shot(0, camMove([330, 620, 1.2], [230, 640, 1.65]), function (u, d, t) {
  return room(t, { flow: 1 }) + pbub(360, 470, (u - 0.6) / 0.5, card(-60, -80, 120, 140) + G(0, -8, 0.4, phoneFace(0, 0, 1, t, { pct: 63, bolt: 1 }))) + qMark(160, 470, (u - (d - 1.2)) / 0.5, t, 0.7);
});
// 1: الموبايل هيولّع؟ حقيقي ولا كلام
shot(1, camMove([320, 520, 1.05], [320, 520, 1.15]), function (u, d, t) {
  var fl = (u > 0.4 && u < 2.2) ? 1 : 0.25;
  return paper() + phoneFace(320, 560, 1.25, t, { pct: 80, bolt: 1, plug: 1, hot: 0.4 * fl }) + flame(320, 360, 1.1, t, ease((u - 0.3) / 0.4) * fl) +
    tag("حقيقي؟", 140, 300, (u - (d - 1.6)) / 0.5, OLIVE, 32) + tag("كلام؟", 500, 300, (u - (d - 1.2)) / 0.5, ORANGE, 32);
});
// 2: ضهر الموبايل بيتفتح، والبطارية جواها ليثيوم
shot(2, camMove([320, 520, 1.0], [300, 520, 1.08]), function (u, d, t) {
  var open = u > 0.5;
  return paper() + phoneBack(210, 560, 1.2, t, open) + op(1 - ease((u - 0.2) / 0.4), R(124, 455, 187, 300, "#3a3d44", 2, 12)) +
    label(210, 560, 150, 330, "البطارية", OLIVE, ease((u - 0.8) / 0.7)) + liTile(470, 470, (u - 1.4) / 0.6, t) + op(ease((u - 2.4) / 0.6), T("نشيط جدًا!", 470, 640, 32, ORANGE, 900));
});
// 3: مقطع البطارية: موجب وسالب وفاصل، وتكبير على الفاصل جنب شعرة
shot(3, camMove([320, 560, 0.95], [320, 560, 1.02]), function (u, d, t) {
  return cellBg(t, {}) + label(450, 340, 560, 170, "موجب +", ORANGE, ease((u - 0.3) / 0.7)) + label(450, 760, 560, 920, "سالب −", BLUE, ease((u - 1.1) / 0.7)) + label(150, 539, 40, 940, "فاصل", OLIVE, ease((u - 1.9) / 0.7)) +
    inset(450, 539, 120, R(-130, -60, 260, 34, "#8a6a4a", 2, 16) + T("شعرة", 0, -76, 26, INK, 800) + R(-130, 24, 260, 4, SEPC, 1.4, 1) + T("الفاصل", 0, 62, 26, OLIVE, 800), (u - 2.8) / 0.6);
});
// 4: الشحن: أيونات الليثيوم بتعدّي الفاصل من الموجب للسالب
shot(4, camMove([320, 540, 1.0], [320, 545, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.5);
  return cellBg(t, { ions: k, charge: 1 }) + label(PORES[2] + 30, 420, 560, 150, "أيونات الليثيوم", BLUE, ease((u - 0.9) / 0.7)) + op(k, arrow(590, 330, 590, 760, ORANGE, 5, ease((u - 0.5) / 1.2)));
});
// 5: الحركة بتطلّع حرارة
shot(5, camMove([320, 520, 1.1], [320, 500, 1.0]), function (u, d, t) {
  var h = lerp(0, 0.6, ease((u - 0.4) / 1.6));
  return cellBg(t, { ions: 1, charge: 1, heat: h }) + G(600, 700, 0.5, thermo(0, 0, 1, 0.3 + 0.35 * h, h));
});
// 6: الشريحة بتوقف الشحن عند ١٠٠٪
shot(6, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var pct = counter(u, 0.8, d - 2.0, 88, 100), full = pct >= 100;
  return paper() + phoneFace(230, 520, 1.35, t, { pct: pct, bolt: 1, plug: 1 }) + (full ? "" : flowDots([[176, 880], [218, 820], [230, 720]], t, 4, FIREY, 0.8)) +
    inset(470, 420, 120, chip(0, 0, 1.2, t, full) + T("شريحة", 0, 86, 26, OLIVE, 800), (u - 0.4) / 0.6) + op(full ? 1 : 0, nb("وقف الشحن", 470, 640, 1, 22)) + (full ? check(470, 770, (u - (d - 1.9)) / 0.5) : "");
});
// 7: الشحن الزيادة مش هو المشكلة
shot(7, camMove([320, 520, 1.05], [320, 520, 1.1]), function (u, d, t) {
  return paper() + phoneFace(320, 520, 1.3, t, { pct: 100, plug: 1 }) + check(470, 330, (u - 0.2) / 0.4, 1.2) + tag("مش المشكلة", 320, 860, (u - 0.6) / 0.5, OLIVE, 32);
});
// 8: المشكلة في حاجتين: الحرارة والشاحن
shot(8, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var a = pbub(180, 520, (u - 1.1) / 0.5, card(-120, -230, 240, 400) + G(0, 40, 0.75, thermo(0, 0, 1, 0.75 + 0.05 * Math.sin(t * 3), 1)) + callout("١", -90, -200, 1) + T("الحرارة", 0, 140, 30, ORANGE, 900));
  var b = pbub(460, 520, (u - 2.2) / 0.5, card(-120, -230, 240, 400) + charger(0, -20, 1.2, t, {}) + callout("٢", -90, -200, 1) + T("الشاحن", 0, 140, 30, OLIVE, 900));
  return paper() + nb("المشكلة", 320, 210, (u - 0.2) / 0.4, 24) + a + b;
});
// 9: الموبايل تحت المخدة والحرارة محبوسة
shot(9, camMove([200, 640, 1.5], [150, 640, 1.9]), function (u, d, t) {
  return room(t, { phone: "under", hot: ease((u - 0.6) / 1.2) }) + crossMark(150, 520, 0.9, (u - (d - 1.4)) / 0.5);
});
// 10: الآيفون معمول يشتغل في جو لحد ٣٥ درجة
shot(10, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var v = lerp(0.2, 0.66, ease((u - 0.8) / 2.2)), hot = u > d - 1.4 ? 1 : 0;
  return paper() + thermo(220, 660, 1.3, v + 0.01 * Math.sin(t * 5), hot, 0.66) + nb("٣٥ درجة", 400, 270, (u - 1.6) / 0.5, 30) + phoneFace(470, 560, 0.85, t, { pct: 70, hot: hot * 0.8 });
});
// 11: السخونة بتدوّب الفاصل
shot(11, camMove([320, 560, 1.0], [300, 540, 1.35]), function (u, d, t) {
  var m = ease((u - 1.4) / 2.0);
  return cellBg(t, { ions: 1, heat: 0.7, melt: m }) + label(225, 539, 60, 420, "الفاصل بيدوب", ORANGE, ease((u - 2.0) / 0.7));
});
// 12: الموجب يلمس السالب: ماس
shot(12, camMove([300, 540, 1.4], [300, 545, 1.7]), function (u, d, t) {
  var s = ease((u - 0.5) / 1.4);
  return cellBg(t, { ions: 1, heat: 0.75, melt: 1, short: s }) + nb("ماس!", 300, 400, (u - 2.0) / 0.4, 26);
});
// 13: الدايرة: حرارة ← ماس ← حرارة، وبتسرع
shot(13, camMove([320, 530, 1.05], [320, 530, 1.12]), function (u, d, t) {
  var sp = 0.4 + u * 0.35, a = (u * sp) * 360, h = Math.min(1, 0.75 + u * 0.06);
  var loop = '<circle r="150" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 12" opacity=".5"/>' +
    '<g transform="rotate(' + f(a) + ')">' + arrow(-150, 0, -130, -75, ORANGE, 6, 1) + arrow(150, 0, 130, 75, ORANGE, 6, 1) + '</g>' +
    G(0, -150, 1, circle(0, 0, 62, ORANGE, false, 3) + T("حرارة", 0, 10, 30, "#fff", 900)) + G(0, 150, 1, circle(0, 0, 62, FIREY, false, 3) + T("ماس", 0, 10, 30, INK, 900));
  return cellBg(t, { heat: h, melt: 1, short: 1, ions: 1 }) + '<rect x="-400" y="-300" width="1500" height="1700" fill="' + PAPER + '" opacity=".72"/>' + pbub(320, 540, (u - 0.2) / 0.5, loop);
});
// 14: thermal runaway: البطارية بتنفخ وتولّع
shot(14, camMove([320, 500, 1.0], [320, 480, 0.9]), function (u, d, t) {
  var sw = ease((u - 1.4) / 1.4), fi = ease((u - 2.6) / 0.8);
  return cellBg(t, { heat: 1, melt: 1, short: 1, swell: sw, fire: fi }) + nb("thermal runaway", 320, 960, (u - 0.2) / 0.5, 24);
});
// 15: الشاحن الأصلي جواه دواير حماية، والمضروب فاضي
shot(15, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  return paper() + charger(170, 520, 1.6, t, { open: "bad", bad: 1 }) + charger(470, 520, 1.6, t, { open: "good" }) +
    T("مضروب", 170, 400, 32, ORANGE, 900) + T("أصلي", 470, 400, 32, OLIVE, 900) + crossMark(170, 760, 1, (u - 0.8) / 0.5) +
    label(470, 520, 520, 780, "دواير الحماية", OLIVE, ease((u - 2.0) / 0.7)) + check(470, 860, (u - 2.6) / 0.5, 0.8);
});
// 16: كهربا زيادة ومتقطعة من المضروب للموبايل
shot(16, camMove([320, 520, 1.0], [340, 520, 1.08]), function (u, d, t) {
  var P = [[190, 560], [420, 560]], g = cableD(P), j = Math.floor(t * 8);
  var amp = 6 + 16 * hash(j), on = hash(j + 3) > 0.25;
  return paper() + charger(130, 540, 1.3, t, { bad: 1 }) + g + (on ? waveRay(190, 560, 420, 560, t, ORANGE, amp, 14 + 10 * hash(j + 1), ease((u - 0.3) / 0.6), 4) : "") +
    phoneFace(480, 560, 0.95, t, { pct: 55, hot: ease((u - 1.4) / 1.2) }) + heatWaves(480, 380, 160, t, ease((u - 1.6) / 1.0), 3);
});
// 17: السلك المقشّر بيعمل شرارة جنب الملاية
shot(17, camMove([220, 740, 1.6], [150, 770, 2.3]), function (u, d, t) {
  return room(t, { fray: ease((u - 1.2) / 0.5) * (0.6 + 0.4 * (hash(Math.floor(t * 6)) > 0.3)) }) + label(140, 800, 200, 690, "سلك مقشّر", ORANGE, ease((u - 0.6) / 0.7));
});
// 18: الموبايل بيتنقل من السرير لترابيزة بعيد
shot(18, camMove([330, 620, 1.05], [520, 640, 1.05]), function (u, d, t) {
  var mv = ease((u - 0.8) / 2.0);
  return room(t, { move: mv }) + check(715, 600, (u - (d - 1.2)) / 0.5, 0.8);
});
// 19: الشاحن الأصلي، والبطارية المنفوخة تتغيّر
shot(19, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var sw = u > 2.2 ? Math.max(0, 1 - (u - 2.8) / 0.6) : 1;
  return paper() + charger(160, 440, 1.5, t, { open: "good" }) + check(160, 640, (u - 0.6) / 0.5, 0.9) +
    packS(470, 450, 1.1, 0.7 * sw, t) + crossMark(470, 450, 1.2, (u - 1.8) / 0.5) + (u > 3 ? packS(470, 760, 0.8, 0, t) + arrow(470, 600, 470, 650, OLIVE, 5, ease((u - 3) / 0.4)) + check(560, 760, (u - 3.3) / 0.4, 0.6) : "");
});
// 20: سنة ٢٠١٦: ٢٫٥ مليون موبايل بيتسحبوا
shot(20, camMove([320, 520, 1.05], [320, 540, 0.98]), function (u, d, t) {
  var g = R(80, 470, 480, 12, WOODL, 2, 2) + R(80, 640, 480, 12, WOODL, 2, 2) + R(80, 810, 480, 12, WOODL, 2, 2), out = clamp((u - 1.2) / (d - 1.6));
  for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) { var idx = r * 6 + c, kk = clamp(out * 18 - idx), dx = ease(kk) * 520; if (kk < 1) g += op(1 - kk, box(100 + c * 76 + dx, 400 + r * 170, 64, 70)); }
  var n = Math.min(2.5, out * 2.6);
  return paper() + g + tag("٢٠١٦", 140, 250, (u - 0.1) / 0.5, BLUE, 34) + nb(ar(n.toFixed(1)).replace(".", "٫") + " مليون", 400, 250, (u - 1.0) / 0.5, 26) + op(ease((u - 2.4) / 0.5), T("Note 7", 320, 960, 40, ORANGE, 900));
});
// 21: بطاريته بتولّع لوحدها، والطيران منعه
shot(21, camMove([320, 520, 1.0], [320, 520, 1.07]), function (u, d, t) {
  return paper() + plane(320, 330, 1.0, t) + phoneFace(320, 700, 0.75, t, { pct: 40, hot: 0.7 }) + flame(320, 560, 0.7, t, ease((u - 0.3) / 0.5)) +
    noSign(320, 690, (u - 2.0) / 0.5, t);
});
