// أوعى تحط موبايلك في الفريزر لو سخن: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 5–8 و10 و19 على رسمة واحدة: مقطع الموبايل من الجنب (psec). السطور 11 و13 و14 على مقطع البطارية (cell).
// السطور 0 و1 و3 و9 على مطبخ واحد فيه التلاجة (kitchen). السطور 15 و17 على أوضة فيها ترابيزة ومروحة (room2).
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
      var px = PORES[k % PORES.length], ph = o.charge ? (t * 0.32 * (o.speed || 1) + hash(k) ) % 1 : hash(k) * 0.3, yy, xx;
      if (ph < 0.35) { xx = px + (hash(k + 4) - 0.5) * 60 * (1 - ph / 0.35); yy = lerp(310 + hash(k + 2) * 150, 524, ph / 0.35); }
      else if (ph < 0.5) { xx = px; yy = lerp(524, 552, (ph - 0.35) / 0.15); }
      else { xx = px + (hash(k + 6) - 0.5) * 70 * ((ph - 0.5) / 0.5); yy = lerp(552, 590 + hash(k + 3) * 220, (ph - 0.5) / 0.5); }
      inner += op(o.ions, circle(xx, yy, 11, ION, false, 1.8) + T("+", xx, yy + 6, 18, INK, 900));
    }
  }
  // طبقة ليثيوم معدن على سطح السالب، وشوك طالع منها
  if (o.plate) { var pd = "M114 562"; for (var q = 0; q <= 40; q++) pd += " L" + f(114 + q * 10.3) + " " + f(562 - o.plate * (14 + 10 * hash(q))); pd += " L526 566 L114 566 Z"; inner += shape(pd, "#b8bcc2", false, 1.6) + op(o.plate, '<path d="' + pd + '" fill="url(#hatch)"/>'); }
  if (o.dend) { [190, 300, 410].forEach(function (dx, q) { var h = (o.dend * (q === 1 ? 1.15 : 0.8)) * 60, w = 9; if (h <= 1) return; var tip = 556 - h; inner += shape("M" + f(dx - w) + " 560 L" + f(dx - 3) + " " + f(560 - h * 0.5) + " L" + f(dx - 12) + " " + f(560 - h * 0.62) + " L" + f(dx) + " " + f(tip) + " L" + f(dx + 10) + " " + f(560 - h * 0.55) + " L" + f(dx + 3) + " " + f(560 - h * 0.45) + " L" + f(dx + w) + " 560 Z", "#a9aeb5", false, 1.6); }); if (o.dend > 0.85) inner += sparks(300, 512, t, clamp((o.dend - 0.85) / 0.1), 46); }
  // الماس: الموجب نازل في فتحة ولامس السالب
  if (o.short) {
    var sx = 300, dd = 44 * clamp(o.short * 1.5);
    inner += shape("M" + f(sx - 22) + " 516 C" + f(sx - 18) + " " + f(516 + dd * 0.6) + " " + f(sx - 10) + " " + f(516 + dd) + " " + f(sx) + " " + f(518 + dd) + " C" + f(sx + 10) + " " + f(516 + dd) + " " + f(sx + 18) + " " + f(516 + dd * 0.6) + " " + f(sx + 22) + " 516 Z", CATH, false, 2);
    if (o.short > 0.6) inner += sparks(sx, 560, t, clamp((o.short - 0.6) / 0.3), 46);
  }
  // الحرارة
  if (heat > 0) inner += '<rect x="95" y="272" width="450" height="576" rx="10" fill="#ff5a2a" opacity="' + f(0.32 * heat + 0.05 * heat * Math.sin(t * 6)) + '"/>';
  if (o.cold) { inner += '<rect x="95" y="272" width="450" height="576" rx="10" fill="#7fb4e0" opacity="' + f(0.28 * o.cold) + '"/>'; for (var z = 0; z < 9; z++) inner += op(o.cold, flake(100 + hash(z) * 440, 280 + ((t * 18 + hash(z + 5) * 560) % 560), 12 + 6 * hash(z + 2), t + z)); }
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

// ══ أدوات جديدة للفيديو ده ═══════════════════════════════════════
var ICE = "#cfe4f0", ICED = "#9cc3dc", FRIDGE = "#f1eee6", FRIDGED = "#d9d4c6", WALLK = "#efe2c4", TILE = "#e4d3ad", RUST = "#9a5a2e", WATER = "#8fc3e6", STICK = "#f8f6f0", RED = "#d23a2a", MONEY = "#8db36a";
// ندفة تلج
function flake(x, y, r, t) { var g = ""; for (var i = 0; i < 3; i++) { var a = i * 60 + t * 20; g += '<g transform="rotate(' + f(a) + ')"><path d="M0 ' + f(-r) + ' V' + f(r) + ' M-' + f(r * 0.35) + ' ' + f(-r * 0.75) + ' L0 ' + f(-r * 0.5) + ' L' + f(r * 0.35) + ' ' + f(-r * 0.75) + ' M-' + f(r * 0.35) + ' ' + f(r * 0.75) + ' L0 ' + f(r * 0.5) + ' L' + f(r * 0.35) + ' ' + f(r * 0.75) + '" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M0 ' + f(-r) + ' V' + f(r) + '" stroke="' + ICED + '" stroke-width="1" fill="none"/></g>'; } return G(x, y, 1, g); }
function flakes(t, x, y, w, h, n, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < n; i++) s += op(k, flake(x + hash(i) * w, y + ((t * 30 * (0.6 + hash(i + 3)) + hash(i + 7) * h) % h), 10 + 8 * hash(i + 1), t * (hash(i) - 0.5) * 2)); return s; }
// شبورة ساقعة نازلة
function mist(x, y, w, t, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 7; i++) { var p = (t * 0.25 + i / 7) % 1; s += '<ellipse cx="' + f(x + hash(i) * w + Math.sin(t + i) * 14) + '" cy="' + f(y + p * 260) + '" rx="' + f(40 + p * 50) + '" ry="' + f(18 + p * 16) + '" fill="#fff" opacity="' + f((1 - p) * 0.55 * k) + '"/>'; } return s; }
// نقطة ميه
function drop(x, y, s, col) { return G(x, y, s || 1, '<path d="M0 -14 C6 -4 10 2 10 7 C10 13 5 17 0 17 C-5 17 -10 13 -10 7 C-10 2 -6 -4 0 -14 Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-4 6 q0 -4 3 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
// نقط عرق بتنزل على سطح (من x0 لـx1، ومن y0 لـy1)
function sweat(t, x0, x1, y0, y1, n, k, sz) { var s = ""; if (k <= 0) return s; for (var i = 0; i < n; i++) { var p = (t * 0.18 * (0.5 + hash(i + 2)) + hash(i + 9)) % 1, xx = lerp(x0, x1, hash(i)), yy = lerp(y0, y1, p); s += op(k * Math.min(1, (1 - p) * 4), drop(xx, yy, (sz || 0.7) * (0.6 + 0.6 * hash(i + 4)))); } return s; }
// ترمومتر بأرقام: من -25 لـ50، والقيمة v بالدرجات
function tY(v) { return lerp(300, -300, (v + 25) / 75); }
function thermoN(x, y, s, v, o) {
  o = o || {}; var col = v < 0 ? "#5d9bd0" : (v > 37 ? ORANGE : OLIVE), g = "";
  if (o.band) g += op(o.band, R(-34, tY(35), 68, tY(0) - tY(35), "#cfe0a8", 0, 6));
  g += R(-26, -320, 52, 650, o.band ? "none" : BONE, 2.6, 26).replace('fill="none"', 'fill="' + BONE + '" fill-opacity=".55"') + circle(0, 352, 50, col, false, 2.6);
  g += '<rect x="-12" y="' + f(tY(v)) + '" width="24" height="' + f(340 - tY(v)) + '" rx="10" fill="' + col + '"/>';
  [-18, 0, 35, 45].forEach(function (m) { if (o.marks && o.marks.indexOf(m) < 0) return; g += line(26, tY(m), 46, tY(m), INK, 2.4) + '<text x="56" y="' + f(tY(m) + 9) + '" style="font:800 26px Noto Sans Arabic;fill:' + (m < 0 ? BLUE : m > 37 ? ORANGE : INK) + ';direction:ltr">' + (m > 0 && m > 37 ? "+" : "") + m + '°</text>'; });
  return G(x, y, s, g);
}
// ساعة بعقارب
function clockS(x, y, s, t, sp, txt) { var a = t * (sp || 60), g = circle(0, 0, 80, BONE, false, 3); for (var i = 0; i < 12; i++) g += '<g transform="rotate(' + i * 30 + ')">' + line(0, -66, 0, -74, INK, 3) + '</g>'; g += '<g transform="rotate(' + f(a) + ')">' + line(0, 0, 0, -60, ORANGE, 5) + '</g><g transform="rotate(' + f(a / 12) + ')">' + line(0, 0, 0, -40, INK, 6) + '</g>' + circle(0, 0, 7, INK, false, 0); if (txt) g += T(txt, 0, 128, 32, INK, 900); return G(x, y, s, g); }
// إيد (بكم القميص الأزرق) جاية من اليمين وماسكة الموبايل. o = خيارات phoneFace
function handPhone(x, y, s, t, o) {
  var g = shape("M60 30 C120 30 260 40 420 60 L420 150 C260 130 130 110 60 104 Z", SHIRT, true, 2.6);   // الكم
  g += shape("M70 28 C40 20 10 30 0 52 L-6 96 C10 110 50 112 72 104 Z", SKINB, false, 2.4);         // الكف
  g += G(-30, 40, 0.5, phoneFace(0, 0, 1, t, o));
  g += shape("M-8 70 C-30 66 -46 74 -44 84 C-42 94 -20 92 -2 88 Z", SKINB, false, 2.2) + shape("M-6 96 C-28 96 -42 104 -38 114 C-34 122 -14 118 0 110 Z", SKINB, false, 2.2);   // صوابع قدام
  return G(x, y, s, g);
}
// ══ المطبخ: التلاجة شمال (الفريزر فوق) والرخامة يمين. الأرض y = 900 ═════
// o: {open (0..1 باب الفريزر)، mist، inside (مستوى التلج)، counterPhone، glass}
function fridge(t, o) {
  var s = "", op_ = o.open || 0;
  s += R(50, 200, 300, 700, FRIDGE, 3, 18) + '<rect x="50" y="200" width="300" height="700" rx="18" fill="url(#hatch)" opacity=".35"/>' + line(50, 450, 350, 450, INK, 3);
  s += R(316, 520, 14, 120, FRIDGED, 2, 6);   // إيد باب التلاجة
  // جوه الفريزر
  s += R(66, 214, 268, 224, op_ > 0 ? ICE : FRIDGE, 2.2, 10);
  if (op_ > 0) {
    s += R(66, 330, 268, 8, "#fff", 1.6, 2) + R(86, 360, 70, 60, ICED, 2, 6) + R(176, 370, 90, 50, "#e7eff4", 2, 6) + R(96, 270, 110, 54, "#e7eff4", 2, 6) + R(220, 262, 90, 62, ICED, 2, 6);
    for (var i = 0; i < 14; i++) s += circle(70 + hash(i) * 260, 220 + hash(i + 4) * 210, 2 + 2 * hash(i + 1), "#fff", false, 0);
    s += '<path d="M66 224 q30 10 60 0 t60 0 t60 0 t60 0 t28 0" stroke="#fff" stroke-width="5" fill="none"/>';
    s += flakes(t, 70, 220, 260, 210, 5, op_);
    s += mist(80, 430, 240, t, op_ * (o.mist == null ? 1 : o.mist));
  }
  // الباب: بيتفتح لليمين وبيضيق كأنه بيلف
  var w = lerp(268, 40, ease(op_));
  s += R(334 - (op_ > 0 ? 0 : 268) + (op_ > 0 ? 0 : 0), 214, op_ > 0 ? w : 268, 224, FRIDGE, 2.6, 10).replace('x="66.0"', 'x="66.0"');
  if (op_ <= 0) s += R(300, 300, 14, 80, FRIDGED, 2, 6);
  return s;
}
function kitchen(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="' + WALLK + '"/>';
  for (var yy = 560; yy < 900; yy += 40) s += line(360, yy, 1100, yy, "#d8c79f", 1.6);
  for (var xx = 360; xx < 1100; xx += 40) s += line(xx, 560, xx, 680, "#d8c79f", 1.6);
  s += '<rect x="-400" y="900" width="1500" height="400" fill="' + TILE + '"/><rect x="-400" y="900" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 900, 1100, 900, INK, 3);
  // الرخامة والدولاب
  s += R(380, 680, 700, 24, "#cbc3b2", 2.6, 4) + R(390, 704, 680, 196, WOODL, 2.6, 4) + line(620, 704, 620, 900, INK, 2) + line(850, 704, 850, 900, INK, 2) + R(590, 780, 10, 40, INK, 0, 3) + R(640, 780, 10, 40, INK, 0, 3);
  // دولاب فوق
  s += R(400, 200, 500, 200, WOODL, 2.6, 6) + line(650, 200, 650, 400, INK, 2);
  s += fridge(t, o);
  if (o.counterPhone) s += o.counterPhone;
  if (o.glass) s += glassCold(o.glass[0], o.glass[1], 1, t, o.glassK == null ? 1 : o.glassK);
  return s;
}
function glassCold(x, y, s, t, k) {
  var g = shape("M-46 -120 L46 -120 L38 0 L-38 0 Z", "#e6f1f6", false, 2.6) + shape("M-42 -70 L42 -70 L38 0 L-38 0 Z", "#a9d3ec", false, 1.4) + R(-24, -96, 22, 22, "#fff", 1.4, 4) + R(4, -90, 20, 20, "#fff", 1.4, 4);
  return G(x, y, s, g + sweat(t, -40, 40, -110, -6, 7, k, 0.55));
}
// ══ مقطع الموبايل من الجنب (رسمة واحدة) ════════════════════════════
// o: {shrink، crack، vapor، drops، spark، rust، sticker (0 أبيض … 1 أحمر)، cold، hot}
var DROPS = [[136, 494], [212, 498], [300, 492], [160, 540], [250, 544], [330, 548], [110, 516]];
function psec(t, o) {
  o = o || {}; var s = "";
  s += R(60, 410, 520, 240, STEEL, 2.8, 34) + '<rect x="60" y="410" width="520" height="240" rx="34" fill="url(#hatch)"/>';   // الفريم المعدن
  s += R(76, 470, 488, 140, "#f2ead8", 1.6, 6);                    // الهوا جوه
  s += R(70, 420, 500, 26, "url(#glass)", 2.2, 10) + '<path d="M90 428 L140 428 M160 428 L180 428" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';   // الإزاز
  s += R(80, 448, 480, 16, SCREEN, 1.6, 3);                          // الشاشة
  // البوردة والشرايح
  s += R(92, 522, 262, 16, BOARD, 2, 3) + '<path d="M100 530 H346" stroke="#e0b84a" stroke-width="1.6" stroke-dasharray="10 6"/>';
  s += R(116, 492, 56, 26, "#2c2c30", 2, 3) + R(196, 498, 40, 20, "#2c2c30", 2, 3) + R(262, 488, 66, 30, "#2c2c30", 2, 3);
  [[124, 160], [202, 228], [270, 320]].forEach(function (c) { for (var x = c[0]; x <= c[1]; x += 10) s += circle(x, 520, 3, "#d0d0c8", false, 1); });   // كور اللحام
  s += R(232, 556, 100, 20, STEEL, 1.8, 4) + R(240, 560, 60, 12, "#e0b84a", 1.2, 2);   // درج الشريحة
  // البطارية
  s += R(372, 482, 180, 116, "#5a6b7a", 2.4, 8) + '<rect x="372" y="482" width="180" height="116" rx="8" fill="url(#hatch)"/>' + R(420, 524, 84, 32, BONE, 1.6, 4) + '<text x="462" y="547" text-anchor="middle" style="font:800 19px Noto Sans Arabic;fill:' + INK + ';direction:ltr">Li-ion</text>';
  s += R(70, 612, 500, 26, "#3a3d44", 2.2, 10) + '<rect x="70" y="612" width="500" height="26" rx="10" fill="url(#hatchW)"/>';   // الضهر البلاستيك
  // الستيكر جنب درج الشريحة
  var stc = o.sticker || 0, stCol = stc <= 0 ? STICK : 'rgb(' + Math.round(lerp(248, 210, stc)) + ',' + Math.round(lerp(246, 58, stc)) + ',' + Math.round(lerp(240, 42, stc)) + ')';
  s += R(196, 562, 26, 14, stCol, 1.6, 2) + (stc <= 0 ? '<path d="M200 566 h18 M200 571 h18" stroke="' + PUTTY + '" stroke-width="1.2"/>' : '');
  // الانكماش: أسهم داخلة لجوه بأطوال مختلفة
  if (o.shrink) {
    var k = o.shrink, pl = 0.5 + 0.5 * Math.sin(t * 5);
    s += op(k, arrow(22, 433, 22 + 14 + 10 * pl, 433, "#5d9bd0", 4, 1) + arrow(618, 433, 618 - 14 - 10 * pl, 433, "#5d9bd0", 4, 1));
    s += op(k, arrow(4, 520, 4 + 30 + 18 * pl, 520, BLUE, 5, 1) + arrow(636, 520, 636 - 30 - 18 * pl, 520, BLUE, 5, 1));
    s += op(k, arrow(-14, 625, -14 + 50 + 28 * pl, 625, ORANGE, 6, 1) + arrow(654, 625, 654 - 50 - 28 * pl, 625, ORANGE, 6, 1));
  }
  if (o.crack) { var c = clamp(o.crack), pts = [[300, 420], [262, 428], [282, 434], [230, 440], [196, 446]], pts2 = [[300, 420], [350, 429], [334, 436], [392, 446]]; var d1 = "M" + pts.slice(0, 1 + Math.round(c * 4)).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"), d2 = "M" + pts2.slice(0, 1 + Math.round(c * 3)).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); s += '<path d="' + d1 + '" stroke="' + INK + '" stroke-width="2.6" fill="none"/><path d="' + d2 + '" stroke="' + INK + '" stroke-width="2.6" fill="none"/>'; }
  if (o.vapor) for (var i = 0; i < 22; i++) { var vx = 84 + ((hash(i) * 470 + t * 30 * (hash(i + 3) - 0.5)) % 470 + 470) % 470, vy = 474 + ((hash(i + 6) * 130 + t * 20 * (hash(i + 2) - 0.5)) % 130 + 130) % 130; if (vx > 366 && vx < 556 && vy > 478 && vy < 602) continue; s += '<circle cx="' + f(vx) + '" cy="' + f(vy) + '" r="' + f(3.5 + 2 * hash(i + 1)) + '" fill="' + WATER + '" opacity="' + f(0.75 * o.vapor) + '"/>'; }
  if (o.drops) DROPS.forEach(function (p, i) { var k = pop(clamp(o.drops * 1.6 - i * 0.12)); if (k > 0) s += drop(p[0], p[1] + 4 * Math.sin(t * 3 + i), 0.9 * k); });
  if (o.rust) DROPS.slice(0, 5).forEach(function (p, i) { var r = o.rust * (14 + 8 * hash(i)); s += '<circle cx="' + f(p[0] + 6) + '" cy="' + f(Math.min(536, p[1] + 26)) + '" r="' + f(r) + '" fill="' + RUST + '" opacity=".75"/>' + '<circle cx="' + f(p[0] + 12) + '" cy="' + f(Math.min(536, p[1] + 22)) + '" r="' + f(r * 0.45) + '" fill="#6e3a1a" opacity=".7"/>'; });
  if (o.spark) s += sparks(212, 512, t, o.spark, 40) + sparks(300, 508, t + 0.3, o.spark * (hash(Math.floor(t * 7)) > 0.4 ? 1 : 0), 30);
  if (o.cold) { s += '<rect x="60" y="410" width="520" height="240" rx="34" fill="#7fb4e0" opacity="' + f(0.22 * o.cold) + '"/>'; for (var z = 0; z < 8; z++) s += op(o.cold, flake(70 + z * 72, 404 + (z % 2) * 252, 11, t + z)); }
  if (o.hot) s += '<rect x="60" y="410" width="520" height="240" rx="34" fill="#ff6a2a" opacity="' + f(0.25 * o.hot) + '"/>' + heatWaves(320, 396, 420, t, o.hot, 4);
  return s;
}
// ══ أوضة فيها ترابيزة ومروحة وشباك عليه شمس (الأرض y = 880) ═════════
function fan(x, y, s, t, on) {
  var a = t * (on ? 900 : 0), g = R(-10, 0, 20, 230, STEEL, 2, 4) + E(0, 236, 70, 14, STEEL, 2.4) + circle(0, 0, 110, "none", false, 3).replace('fill="none"', 'fill="#fff" fill-opacity=".3"');
  for (var i = 0; i < 3; i++) g += '<g transform="rotate(' + f(a + i * 120) + ')"><ellipse cx="0" cy="-52" rx="26" ry="48" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2.2" opacity="' + (on ? ".75" : "1") + '"/></g>';
  g += circle(0, 0, 18, "#cfcac0", false, 2.4);
  for (var r = 1; r <= 3; r++) g += '<circle r="' + (r * 36) + '" fill="none" stroke="' + INK + '" stroke-width="1.2" opacity=".35"/>';
  return G(x, y, s, g);
}
function room2(t, o) {
  o = o || {}; var s = '<rect x="-400" y="-300" width="1500" height="1300" fill="' + WALLK + '"/>';
  // الشباك والشمس (يمين فوق)
  s += R(400, 180, 200, 230, "#cfe6f2", 3, 6) + sunS(500, 260, 36, t) + line(500, 180, 500, 410, INK, 3) + line(400, 295, 600, 295, INK, 3);
  if (o.beam) s += op(o.beam, '<path d="M400 410 L600 410 L700 880 L440 880 Z" fill="#ffe7a0" opacity=".45"/>');
  s += '<rect x="-400" y="880" width="1500" height="400" fill="' + WOOD + '"/><rect x="-400" y="880" width="1500" height="400" fill="url(#hatch)"/>' + line(-400, 880, 1100, 880, INK, 3);
  // الترابيزة (شمال في الضل)
  s += R(60, 660, 300, 18, WOODL, 2.6, 4) + R(80, 678, 16, 202, WOOD, 2, 3) + R(324, 678, 16, 202, WOOD, 2, 3);
  s += fan(o.fanX || -40, 470, 0.9, t, o.fanOn);
  if (o.fanOn) s += op(o.fanOn, wind(t, 40, 560, 300, 80, 5, "#7fa9c8"));
  return s;
}
// ختم «مرفوض»
function stamp(x, y, k, rot) { k = clamp(k); if (k <= 0) return ""; var sc = lerp(2.2, 1, ease(k)); return G(x, y, sc, '<g transform="rotate(' + (rot || -12) + ')">' + R(-130, -46, 260, 92, "none", 0, 10).replace('fill="none"', 'fill="#fff" fill-opacity=".4"') + '<rect x="-130" y="-46" width="260" height="92" rx="10" fill="none" stroke="' + RED + '" stroke-width="7"/>' + T("مرفوض", 0, 20, 52, RED, 900) + '</g>'); }
function bill(x, y, s, rot) { return G(x, y, s, R(-46, -22, 92, 44, MONEY, 2, 4) + circle(0, 0, 13, "#cfe0b0", false, 1.6) + T("$", 0, 7, 20, INK, 900), rot); }

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: موبايل سخن في الإيد، والفريزر بيتفتح
shot(0, camMove([400, 560, 1.0], [330, 500, 1.12]), function (u, d, t) {
  var op_ = ease((u - 1.4) / 0.8), hx = lerp(560, 470, ease(u / d));
  return kitchen(t, { open: op_ }) + handPhone(hx, 470, 1.1, t, { hot: 0.9, pct: 46 }) + heatWaves(hx - 30, 360, 120, t, 1, 3) + tag("سخن!", 500, 300, (u - 0.3) / 0.5, ORANGE, 30);
});
// 1: الإيد قربت من الفريزر… أوعى!
shot(1, camMove([300, 460, 1.15], [300, 470, 1.2]), function (u, d, t) {
  var stop = u > 0.4, hx = stop ? 420 - 6 * Math.sin(u * 30) * Math.max(0, 1 - (u - 0.4) * 2) : lerp(470, 420, u / 0.4);
  return kitchen(t, { open: 1 }) + handPhone(hx, 470, 1.1, t, { hot: 0.9, pct: 46 }) + crossMark(250, 330, 1.3, (u - 0.25) / 0.4) + tag("أوعى!", 470, 260, (u - 0.2) / 0.4, ORANGE, 36) + qMark(140, 600, (u - 1.6) / 0.5, t, 0.8);
});
// 2: البطارية ليثيوم، ومرتاحة بين صفر و٣٥
shot(2, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var open = u > 0.4;
  return paper() + phoneBack(200, 540, 1.2, t, open) + op(1 - ease((u - 0.1) / 0.4), R(114, 435, 187, 300, "#3a3d44", 2, 12)) +
    label(200, 576, 150, 300, "بطارية ليثيوم", BLUE, ease((u - 0.8) / 0.7)) +
    pbub(470, 520, (u - 1.8) / 0.5, thermoN(0, 0, 0.9, lerp(10, 25, 0.5 + 0.5 * Math.sin(t * 1.5)), { band: ease((u - 2.4) / 0.6), marks: [0, 35] })) + op(ease((u - 3.0) / 0.5), T("مرتاحة هنا", 470, 900, 30, OLIVE, 900));
});
// 3: جوه الفريزر: تمنتاشر تحت الصفر
shot(3, camMove([200, 330, 1.7], [200, 330, 1.95]), function (u, d, t) {
  var v = lerp(5, -18, ease((u - 0.3) / 1.6));
  return kitchen(t, { open: 1, mist: 0.6 }) + G(280, 290, 0.32, thermoN(0, 0, 1, v, { marks: [-18, 0] })) + nb(ar("-18").replace("-", "−") + "°", 150, 230, (u - 1.6) / 0.4, 18);
});
// 4: من فوق الأربعين لتحت الصفر في دقايق
shot(4, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.4), v = lerp(45, -18, k);
  return paper() + phoneFace(190, 500, 1.15, t, { hot: 1 - k, pct: 46 }) + op(k, flakes(t, 90, 330, 200, 360, 6, 1)) + (k > 0.5 ? op((k - 0.5) * 2, '<rect x="107" y="337" width="166" height="327" rx="20" fill="#9cc3dc" opacity=".35"/>') : "") +
    thermoN(440, 470, 0.85, v, { marks: [-18, 0, 45] }) + G(190, 860, 0.7, clockS(0, 0, 1, t, 600, "دقايق"));
});
// 5: مقطع الموبايل: إزاز ومعدن وبلاستيك، كل واحد بينكمش بسرعة
shot(5, camMove([320, 530, 0.98], [320, 530, 1.03]), function (u, d, t) {
  return paper() + tag("الموبايل من جوه", 320, 230, (u - 0.1) / 0.5, INK, 30) + psec(t, { shrink: ease((u - 2.2) / 0.6), cold: 0.5 }) + label(180, 432, 120, 300, "إزاز", BLUE, ease((u - 0.6) / 0.6)) + label(568, 470, 520, 300, "معدن", GREY, ease((u - 1.1) / 0.6)) + label(420, 630, 420, 760, "بلاستيك", ORANGE, ease((u - 1.6) / 0.6));
});
// 6: الإزاز بيشرخ، واللحام بيتفك
shot(6, camMove([300, 500, 1.15], [290, 500, 1.25]), function (u, d, t) {
  var gap = ease((u - 1.8) / 0.6) * 8;
  var inner = R(-110, -50, 220, 40, "#2c2c30", 2, 3) + R(-110, 30, 220, 30, BOARD, 2, 3) + [-70, -20, 30, 80].map(function (x, i) { var g2 = i === 1 ? gap : 0; return circle(x, -2 + g2 * 0.2, 14, "#d0d0c8", false, 1.8) + (i === 1 && g2 > 1 ? line(x - 16, 14, x + 16, 14, ORANGE, 3) + circle(x, 22 + g2, 6, "#d0d0c8", false, 1.4) : circle(x, 22, 8, "#d0d0c8", false, 1.4)); }).join("") + T("لحام", 0, 100, 26, OLIVE, 800);
  return paper() + psec(t, { crack: ease((u - 0.3) / 0.6), cold: 0.6 }) + label(300, 428, 200, 330, "شرخ", ORANGE, ease((u - 0.8) / 0.6)) + inset(470, 790, 130, inner, (u - 1.3) / 0.5) + line(250, 520, 380, 690, INK, 1.6, ' stroke-dasharray="6 5"');
});
// 7: جوه الموبايل هوا فيه بخار ميه
shot(7, camMove([320, 530, 1.0], [300, 530, 1.1]), function (u, d, t) {
  return paper() + psec(t, { vapor: ease((u - 0.8) / 0.8) }) + label(140, 590, 100, 760, "بخار ميه", BLUE, ease((u - 1.6) / 0.6)) + op(ease((u - 0.3) / 0.5), T("هوا", 300, 590, 26, GREY, 800));
});
// 8: البخار بيبقى نقط ميه على البوردة
shot(8, camMove([260, 520, 1.25], [240, 515, 1.4]), function (u, d, t) {
  var k = ease((u - 0.5) / 1.6);
  return paper() + psec(t, { vapor: 1 - k, drops: k, cold: 0.6 }) + label(212, 530, 160, 370, "البوردة", OLIVE, ease((u - 2.2) / 0.6));
});
// 9: الموبايل طالع من الفريزر بيعرّق زي الكوباية الساقعة
shot(9, camMove([560, 600, 1.4], [620, 620, 1.35]), function (u, d, t) {
  var sw = ease((u - 1.0) / 1.2), ph = G(560, 640, 0.42, '<g transform="rotate(-90)">' + phoneFace(0, 0, 1, t, {}) + '</g>' + '<rect x="-142" y="-72" width="284" height="144" rx="20" fill="#9cc3dc" opacity="' + f(0.4 * (1 - sw * 0.5)) + '"/>');
  var drops = ""; for (var i = 0; i < 9; i++) { var p = (t * 0.15 + hash(i)) % 1; drops += op(sw * Math.min(1, (1 - p) * 4), drop(505 + hash(i + 3) * 110, 618 + p * 50, 0.45 + 0.3 * hash(i + 5))); }
  var air = op(ease((u - 0.4) / 0.6), arrows(t, 420, 560, 520, 620, 3, ORANGE, 30));
  return kitchen(t, { open: 0, glass: [740, 680], glassK: ease((u - 2.6) / 0.8), counterPhone: ph + drops }) + air + op(ease((u - 0.5) / 0.5), T("هوا دافي", 420, 530, 24, ORANGE, 800)) + tag("زي الكوباية", 740, 480, (u - 3.0) / 0.5, BLUE, 26);
});
// 10: الميه + الكهربا = ماس، والصدا بياكل الدايرة
shot(10, camMove([250, 520, 1.3], [250, 520, 1.45]), function (u, d, t) {
  var sp = (u > 0.4 && u < 2.4) ? ease((u - 0.4) / 0.3) : 0.25;
  return paper() + psec(t, { drops: 1, spark: sp, rust: ease((u - 2.0) / 1.8) }) + nb("ماس", 300, 380, (u - 0.6) / 0.4, 22) + label(160, 556, 120, 700, "صدا", RUST, ease((u - 2.6) / 0.6));
});
// 11: البطارية في البرد: الأيونات بتمشي ببطء
shot(11, camMove([320, 560, 0.95], [320, 560, 1.05]), function (u, d, t) {
  return paper() + cell(t, { ions: ease((u - 0.3) / 0.5), charge: 1, speed: 0.2, cold: ease((u - 0.8) / 0.8) }) + label(PORES[2] + 30, 420, 560, 150, "الأيونات", BLUE, ease((u - 1.4) / 0.6)) + tag("ببطء…", 160, 960, (u - 3.2) / 0.5, ORANGE, 30);
});
// 12: عشرين في المية… والموبايل يقفل فجأة
shot(12, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var off = u > 2.3;
  return paper() + phoneFace(320, 540, 1.4, t, off ? { scr: "#0b0b0d" } : { pct: 20 }) + flakes(t, 120, 300, 400, 500, 6, 1) + (off ? nb("قفل!", 320, 860, (u - 2.4) / 0.4, 24) : "");
});
// 13: الشحن وهو ساقع: الليثيوم بيترسّب معدن على القطب
shot(13, camMove([320, 560, 1.0], [320, 570, 1.25]), function (u, d, t) {
  var pl = ease((u - 2.4) / 2.6);
  return paper() + cell(t, { ions: 1, charge: 1, speed: 0.6, cold: 0.7, plate: pl }) + G(320, 150, 1, R(-20, -60, 40, 54, BONE, 2.4, 6) + R(-12, -6, 8, 16, STEEL, 1.6, 2) + R(4, -6, 8, 16, STEEL, 1.6, 2)) + flowDots([[320, 60], [320, 150]], t, 3, FIREY, 0.8) +
    label(470, 556, 560, 960, "معدن ليثيوم", GREY, ease((u - 3.4) / 0.6)) + nb("تحت الصفر", 170, 960, (u - 0.6) / 0.4, 16);
});
// 14: شوك المعدن بيخرم الفاصل: ماس جوه البطارية
shot(14, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var dn = ease((u - 0.3) / 3.4);
  return paper() + cell(t, { ions: 1, plate: 1, dend: dn, heat: u > 3.8 ? ease((u - 3.8) / 0.8) * 0.6 : 0 }) + label(300, 500, 200, 150, "شوك", ORANGE, ease((u - 1.0) / 0.6)) + label(410, 539, 470, 150, "الفاصل", OLIVE, ease((u - 2.0) / 0.6)) + nb("ماس!", 320, 880, (u - 3.8) / 0.4, 24);
});
// 15: طب أعمل إيه؟
shot(15, camMove([260, 600, 1.0], [260, 600, 1.06]), function (u, d, t) {
  return room2(t, {}) + handPhone(330, 470, 1.0, t, { hot: 0.8, pct: 46 }) + qMark(200, 330, (u - 0.1) / 0.4, t, 0.9);
});
// 16: اقفله، شيل الجراب، افصل الشاحن
shot(16, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var c1 = pbub(320, 300, (u - 0.0) / 0.4, card(-110, -100, 220, 200) + G(-30, 0, 0.42, phoneFace(0, 0, 1, t, { scr: u > 0.5 ? "#0b0b0d" : SCREEN })) + G(50, 0, 1, '<circle r="30" fill="none" stroke="' + OLIVE + '" stroke-width="7"/><path d="M0 -40 V-6" stroke="' + OLIVE + '" stroke-width="7" stroke-linecap="round"/>'));
  var off = ease((u - 0.8) / 0.5) * 70;
  var c2 = pbub(320, 540, (u - 0.6) / 0.4, card(-110, -100, 220, 200) + G(-40 - off, 0, 0.5, R(-80, -150, 160, 300, ORANGE, 2.6, 26) + R(-62, -126, 124, 252, "#f2ead8", 0, 10)) + G(-30 + off * 0.6, 0, 0.42, phoneFace(0, 0, 1, t, { scr: "#0b0b0d" })));
  var gp = ease((u - 1.5) / 0.4) * 50;
  var c3 = pbub(320, 780, (u - 1.3) / 0.4, card(-110, -100, 220, 200) + G(-30 - gp, 0, 1, R(-30, -24, 40, 48, BONE, 2.4, 6) + R(10, -14, 18, 8, STEEL, 1.6, 2) + R(10, 6, 18, 8, STEEL, 1.6, 2) + line(-30, 0, -90, 0, INK, 8)) + G(50, 0, 1, R(-20, -30, 40, 60, BONE, 2.4, 6) + circle(-6, 0, 3.5, INK, false, 0) + circle(6, 0, 3.5, INK, false, 0)));
  return paper() + c1 + c2 + c3 + callout("١", 190, 220, (u - 0.1) / 0.3) + callout("٢", 190, 460, (u - 0.7) / 0.3) + callout("٣", 190, 700, (u - 1.4) / 0.3);
});
// 17: في الضل قدام المروحة، بعيد عن الشمس
shot(17, camMove([300, 600, 1.0], [280, 610, 1.08]), function (u, d, t) {
  var ph = G(220, 652, 0.42, '<g transform="rotate(-90)">' + phoneFace(0, 0, 1, t, { scr: "#0b0b0d", hot: 0.4 }) + '</g>');
  return room2(t, { fanOn: ease((u - 0.8) / 0.6), beam: ease((u - 1.8) / 0.6), fanX: 0 }) + ph + label(220, 640, 220, 520, "ضل", OLIVE, ease((u - 0.3) / 0.6)) + crossMark(570, 760, 0.9, (u - 2.6) / 0.5);
});
// 18: استنى ربع ساعة، وهيبرد لوحده
shot(18, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 1.0));
  return paper() + phoneFace(200, 500, 1.1, t, { scr: "#0b0b0d", hot: 0.9 * (1 - k) }) + heatWaves(200, 300, 140, t, 1 - k, 3) + clockS(460, 380, 0.95, t, 240, "ربع ساعة") + G(460, 760, 0.45, thermoN(0, 0, 1, lerp(44, 28, k), { marks: [35] })) + check(200, 820, (u - (d - 0.9)) / 0.4, 0.9);
});
// 19: ستيكر صغير أبيض جوه الموبايل بيقلب أحمر لو لمس ميه
shot(19, camMove([300, 540, 1.0], [220, 560, 1.7]), function (u, d, t) {
  var fall = clamp((u - 1.8) / 0.7), red = ease((u - 2.5) / 0.6);
  return paper() + psec(t, { sticker: red }) + (fall < 1 ? drop(209, lerp(380, 556, fall * fall), 0.8) : "") + label(209, 569, 290, 740, "ستيكر", OLIVE, ease((u - 0.8) / 0.6)) + op(red, ring(209, 569, 34, t, 1));
});
// 20: التوكيل بيبص عليه، ولو أحمر يرفض
shot(20, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var lx = lerp(200, 320, ease((u - 0.2) / 1.2));
  var big = card(-170, -120, 340, 240, "#f2ead8") + R(-120, -40, 240, 110, "#d23a2a", 2.6, 8) + T("ضمان؟", 0, -70, 28, INK, 800);
  return paper() + G(320, 470, 1, big) + G(lx, 480, 1, '<circle r="90" fill="#fff" fill-opacity=".25" stroke="' + INK + '" stroke-width="8"/><path d="M62 62 L140 140" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/>') + stamp(320, 780, (u - 2.4) / 0.35);
});
// 21: آبل دفعت ٥٣ مليون دولار… والناس قالوا الستيكر احمرّ من الرطوبة
shot(21, camMove([320, 520, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var n = counter(u, 1.2, 3.6, 0, 53), bills = "";
  for (var i = 0; i < 16; i++) { var p = clamp((u - 0.8 - i * 0.15) / 1.0), yy = lerp(-80, 560 - (i % 4) * 14 - Math.floor(i / 4) * 4, ease(p)); if (p > 0) bills += bill(120 + (i % 4) * 46 + hash(i) * 20, yy, 0.9, (hash(i + 2) - 0.5) * 40 * (1 - p)); }
  var part2 = ease((u - 4.6) / 0.6);
  var stick = pbub(470, 760, (u - 4.6) / 0.5, card(-120, -110, 240, 220) + R(-40, -24, 80, 48, RED, 2.4, 4) + T("رطوبة؟", 0, 80, 26, BLUE, 900) + (function () { var c = ""; for (var j = 0; j < 8; j++) { var p2 = (t * 0.4 + j / 8) % 1; c += '<circle cx="' + f(-90 + hash(j) * 180) + '" cy="' + f(-90 + p2 * 120) + '" r="' + f(4 + 3 * hash(j + 1)) + '" fill="' + WATER + '" opacity="' + f(1 - p2) + '"/>'; } return c; })());
  return paper() + tag("٢٠١٣", 160, 220, (u - 0.1) / 0.5, BLUE, 34) + tag("آبل", 470, 220, (u - 0.5) / 0.5, INK, 34) + bills +
    nb(ar(n) + " مليون $", 440, 440, (u - 1.0) / 0.4, 24) + stick + op(part2, arrow(260, 640, 360, 720, ORANGE, 5, part2));
});
