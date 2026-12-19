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
function sleeper(t, girl) {
  var b = Math.sin(t * 1.6) * 2.5, g = "";
  g += shape("M170 640 C170 602 230 " + f(592 - b) + " 300 " + f(596 - b) + " C380 " + f(590 - b) + " 470 600 560 612 L585 625 L585 650 L170 650 Z", BLANK, true, 2.4);
  g += '<path d="M240 ' + f(612 - b) + ' C300 ' + f(618 - b) + ' 380 ' + f(612 - b) + ' 450 622" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  if (girl) g += '<path d="M150 590 C176 584 206 600 236 604 C214 616 186 622 156 618 Z" fill="#3a2418" stroke="' + INK + '" stroke-width="1.6"/>';
  g += shape("M150 618 C160 600 190 596 214 606 L216 628 C196 634 168 634 150 628 Z", girl ? "#d77a9a" : SHIRT, true, 2.2);   // الكتف والقميص
  g += circle(132, 596, 30, SKINB, false, 2.2) + '<path d="M104 586 C104 558 150 552 162 576 C150 570 132 572 122 586 C116 594 108 598 104 586 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (girl) g += '<path d="M104 586 C96 560 130 548 156 562 C176 574 180 600 168 612 C162 596 150 584 132 580 C118 578 108 590 104 586 Z" fill="#3a2418" stroke="' + INK + '" stroke-width="1.6"/>';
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
  s += sleeper(t, o.girl);
  // الموبايل والسلك
  var mv = o.move || 0, ph = o.phone || "bed", px = lerp(PH[0], 700, ease(mv)), py = lerp(PH[1], 696, ease(mv)) - Math.sin(Math.PI * clamp(mv)) * 120;
  var C = CABLE.slice(); C[0] = [px + 4, py + 4];
  if (ph === "table" || mv > 0) C = [[px + 4, py + 4], [px + 30, py + 30], [lerp(300, 760, mv), lerp(730, 760, mv)], [lerp(250, 600, mv), 798], [150, 800], [40, 796], [-30, 780], [-50, 742]];
  if (o.cable !== false) s += cableD(C) + R(-60, 730, 22, 26, BONE, 2, 4);
  if (o.fray) { var q = [140, 801]; s += circle(q[0], q[1], 9, INK, false, 0) + '<path d="M' + f(q[0] - 10) + ' ' + f(q[1]) + ' l6 -8 m4 8 l4 -10 m4 10 l6 -6" stroke="' + COPPER + '" stroke-width="3" stroke-linecap="round"/>' + sparks(q[0], q[1] - 6, t, o.fray, 34); }
  if (o.flow) s += flowDots(C.slice().reverse(), t, 7, FIREY, 0.5);
  if (ph === "under") {
    s += phoneSide(150, 650, 1, t, { hot: o.hot || 0, dark: true });
    s += E(130, 628, 88, 22, "#f8f4ea", 2.4) + sleeper(t, o.girl);   // المخدة فوقه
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
// ── من مكتبة فيديو المنظفات: زيزو والأم وكارت الصفحة (مشهد المتابعة)
var SKINS = "#e3a98a", DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
function mom(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, g = "", sway = Math.sin(t * 1.8) * 3;
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var shoe = function (x0) { return shape("M" + f(x0 - 16) + " -2 C" + f(x0 - 16) + " -16 " + f(x0 + 22) + " -18 " + f(x0 + 30) + " -4 L" + f(x0 + 30) + " 2 L" + f(x0 - 16) + " 2 Z", "#b8433f", false, 2); };
  var dy0 = 0;
  if (o.kneel) {
    dy0 = 120;
    g += leg2([[-6, -110], [-40, -16], [-120, -12]], "#e0b493") + shoe(-130);
    g += leg2([[-6, -110], [70, -110], [70, -12]], SKINB) + shoe(70);
  } else g += leg2([[-12, -200], [-14, -12]], "#e0b493") + shoe(-14) + leg2([[2, -200], [6, -12]], SKINB) + shoe(6);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -420 + b, L1 = 116, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx + dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx - dy / dd * off; ey = my - dx / dd * off; }
  var body = "";
  // الشعر اللي ورا (ديل حصان طويل)
  body += circle(-44, -536, 26, HAIRM, false, 1.8) + '<path d="M-60 -546 q14 -12 30 -4 M-62 -530 q16 -8 34 0" stroke="#5a3a28" stroke-width="2" fill="none"/>';
  // الدراع اللي ورا
  body += '<path d="M-6 -420 L-14 -268" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-6 -420 L-14 -268" stroke="' + SLEEVED + '" stroke-width="16" stroke-linecap="round"/>' + circle(-14, -262, 9, SKINB, false, 1.8);
  // الفستان
  body += shape("M-30 -428 Q2 -456 32 -430 L40 -300 L62 -110 Q4 -96 -58 -110 L-36 -300 Z", DRESSM, true, 2.4) + '<path d="M-36 -300 Q2 -290 40 -300" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(8, -290, 14, -114, INK, 1.4, ' opacity=".45"');
  // الرقبة والراس
  body += R(-8, -470, 16, 26, SKINB, 2) + circle(4, -506, 38, SKINB, false, 2.4) + '<path d="M40 -510 q11 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق وقدام
  body += '<path d="M-34 -496 C-44 -556 20 -568 44 -526 C34 -532 18 -536 6 -530 C0 -518 -8 -510 -16 -504 C-20 -490 -26 -478 -34 -496 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8"/>' + "";
  body += circle(-10, -500, 7, SKINB, false, 1.6) + circle(-10, -488, 4, ORANGE, false, 1.2);   // الودن والحلق
  body += circle(24, -512, 4, INK, false, 0) + line(24, -516, 34, -520, INK, 2) + line(26, -518, 32, -524, INK, 1.6);   // العين والرموش
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -530, 32, -522, INK, 3.2) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8, ' style="stroke:' + LIPS + '"') + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(14, -494, 7, "#f0a58e", false, 0);
  else body += line(16, -526, 30, -524, INK, 2.6) + line(24, -486, 34, -487, LIPS, 3);
  // الدراع اللي قدام
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SLEEVE + '" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circle(hx, hy, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// مراية: بيعكس الرسمة حوالين x
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
// ── كارت الصفحة (مشهد المتابعة) من videos/baggage/lib_part.js
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  // الصورة: زيزو والست قصاد بعض
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  // الزراير
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  // التبويبات
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}

function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
var PANTS = "#3d4a5c", HAIRC = "#2f2a26";
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, g = "";
  var legs = function (a, col) { return '<path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + E(-8 + a * 30 + 10, -6, 28, 11, "#1e1e22", 2); };
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var dy0 = 0;
  if (o.kneel) {   // ركبة على الأرض ورجل قدام
    dy0 = 120;
    g += leg2([[-6, -130], [-40, -16], [-130, -14]], "#33404f") + E(-140, -10, 24, 10, "#1e1e22", 2);
    g += leg2([[-6, -130], [80, -128], [80, -14]], PANTS) + E(92, -6, 28, 11, "#1e1e22", 2);
  } else g += legs(0, "#33404f") + legs(0, PANTS);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6) + circle(24, -514, 4, INK, false, 0);
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -532, 32, -522, INK, 3.4) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8) + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 3) + '<path d="M22 -490 q8 6 14 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else body += line(16, -526, 30, -524, INK, 3) + line(24, -486, 34, -487, INK, 2.4);
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SHIRT + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ') rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}


// ══════════════════════════════════════════════════════════════════
// جهاز الرنين المغناطيسي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: قطاع جانبي للجهاز وزيزو نايم جواه mriSec() للسطور 0، 2–5، 10، 13، 16–21،
// وشبكة البروتونات protons() للسطور 8–9 و11–12 و14.
// ══════════════════════════════════════════════════════════════════
var HOUS = "#ece6d8", HOUSL = "#f6f1e6", HE = "#cfe6f2", COIL = "#d08a4a", GRADC = "#c5cc8f", RFC = "#9fc3e4", BOREC = "#f7f1e3",
    PROT = "#f0b49a", GREEN = "#4f8a5a", GOWN = "#8fb3c9", SEPIA = "#efe2c4";
var SX0 = 60, SX1 = 380, CY = 555, BH = 55, YT = 330, YB = 780, TABLE = 588;
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
function jit(t, a, s) { return Math.sin(t * 61 + (s || 0)) * a; }

// ══ زيزو نايم على ضهره (راسه شمال ورجليه يمين) ══
// x = مكان الراس، y = سطح السرير. o: {phones (سماعات)، smile}
function patient(x, y, t, o) {
  o = o || {}; var b = Math.sin(t * 1.8) * 2, g = "", hx = x, hy = y - 27;
  // رجلين
  g += R(x + 196, y - 38, 196, 34, PANTS, 2.4, 14) + line(x + 210, y - 22, x + 380, y - 22, INK, 1.2, ' opacity=".35"');
  g += shape("M" + f(x + 384) + " " + f(y - 6) + " C" + f(x + 382) + " " + f(y - 40) + " " + f(x + 392) + " " + f(y - 62) + " " + f(x + 404) + " " + f(y - 60) + " C" + f(x + 414) + " " + f(y - 58) + " " + f(x + 412) + " " + f(y - 30) + " " + f(x + 408) + " " + f(y - 6) + " Z", "#1e1e22", false, 2);
  // جسم (بيتنفس)
  g += shape("M" + f(x + 22) + " " + f(y - 6) + " L" + f(x + 22) + " " + f(y - 40 - b) + " C" + f(x + 60) + " " + f(y - 52 - b) + " " + f(x + 150) + " " + f(y - 52 - b) + " " + f(x + 204) + " " + f(y - 42) + " L" + f(x + 204) + " " + f(y - 6) + " Z", SHIRT, true, 2.4);
  // دراع على جنبه
  g += R(x + 44, y - 30, 130, 16, SHIRT, 2, 8) + E(x + 182, y - 22, 12, 9, SKINB, 1.8);
  // رقبة وراس
  g += R(x + 10, y - 34, 20, 22, SKINB, 2, 6) + circle(hx, hy, 25, SKINB, false, 2.4);
  g += '<path d="M' + f(hx - 25) + ' ' + f(hy + 2) + ' A25 25 0 0 0 ' + f(hx + 10) + ' ' + f(hy + 23) + ' L' + f(hx + 4) + ' ' + f(hy + 6) + ' C' + f(hx - 8) + ' ' + f(hy - 4) + ' ' + f(hx - 14) + ' ' + f(hy - 16) + ' ' + f(hx - 16) + ' ' + f(hy - 18) + ' Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  g += '<path d="M' + f(hx + 6) + ' ' + f(hy - 24) + ' q8 -8 6 2" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(hx + 12, hy - 12, 2.6, INK, false, 0);
  g += o.smile ? '<path d="M' + f(hx + 18) + ' ' + f(hy - 4) + ' q6 4 4 10" stroke="' + INK + '" stroke-width="2" fill="none"/>' : line(hx + 21, hy - 2, hx + 22, hy + 6, INK, 2);
  g += E(hx + 2, hy + 4, 5, 7, SKINB, 1.6);
  if (o.phones) { var k = pop(o.phones); if (k > 0) g += G(hx + 2, hy + 4, k, '<path d="M-28 6 A30 30 0 0 1 4 -30" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-28 6 A30 30 0 0 1 4 -30" stroke="#5a6a80" stroke-width="5" fill="none" stroke-linecap="round"/>' + E(0, 0, 13, 16, "#3a4458", 2.2) + E(0, 0, 6, 9, "#5a6a80", 1.2)); }
  return g;
}

// ══ قطاع الجهاز (رسمة واحدة) ══
// o: {solid (0..1 الغطا من بره)، field (خطوط المجال)، hi ('coil'|'he'|'grad'|'rf'|'gradT'|'gradB')، frost، on (لمبة)، shake،
//     rf (موجة راديو داخلة)، recv (ملف الراس)، sig (إشارة في السلك)، slice، noise، phones، px (زيزو داخل)، smile}
function layer(top, d0, d1, fill, hatched, ex) { var y0 = top ? CY - BH - d1 : CY + BH + d0, h = d1 - d0; return R(SX0, y0, SX1 - SX0, h, fill, 1.8, 6, ex); }
function halfSec(top, t, o) {
  var s = "", hi = o.hi || "", pul = 0.55 + 0.45 * Math.sin(t * 6);
  var y0 = top ? YT : CY + BH, h = YB - CY - BH;
  s += R(SX0, y0, SX1 - SX0, h, HOUS, 2.6, 26) + R(SX0, y0, SX1 - SX0, h, "url(#hatch)", 0, 26);
  // خزان الهيليوم والملفات النحاس جواه
  s += layer(top, 44, 140, HE, false);
  if (hi === "he" || o.frost) s += op(o.frost || pul, '<rect x="' + (SX0 + 4) + '" y="' + f(top ? CY - BH - 136 : CY + BH + 48) + '" width="' + (SX1 - SX0 - 8) + '" height="88" fill="url(#glowW)"/>');
  for (var i = 0; i < 5; i++) {
    var cx = SX0 + 30 + i * 58, cy0 = top ? CY - BH - 124 : CY + BH + 62, g = R(cx, cy0, 44, 62, COIL, 2, 4);
    for (var k = 1; k < 7; k++) g += line(cx + k * 6.3, cy0 + 3, cx + k * 6.3, cy0 + 59, "#8a5628", 1.2);
    s += g;
  }
  if (hi === "coil") s += op(pul, R(SX0 + 24, top ? CY - BH - 130 : CY + BH + 56, 288, 74, "none", 4, 6, ' stroke="' + ORANGE + '"'));
  // فقاعات الهيليوم
  if (o.frost) for (var j = 0; j < 10; j++) { var p = (t * 0.5 + hash(j)) % 1, bx = SX0 + 16 + hash(j + 4) * 290, by = top ? CY - BH - 50 - p * 84 : CY + BH + 136 - p * 84; s += op(o.frost * (1 - p), circle(bx, by, 3 + hash(j + 2) * 3, "#fff", false, 1)); }
  // ملفات الـgradient وملف الراديو
  var gOn = hi === "grad" || (hi === "gradT" && top) || (hi === "gradB" && !top);
  s += layer(top, 20, 44, gOn ? "#e3e89a" : GRADC, false) + (gOn ? op(pul, layer(top, 20, 44, "none", false, ' stroke="' + ORANGE + '" stroke-width="4"')) : "");
  for (var m = 0; m < 14; m++) s += line(SX0 + 12 + m * 22, top ? CY - BH - 40 : CY + BH + 24, SX0 + 22 + m * 22, top ? CY - BH - 24 : CY + BH + 40, "#7d8450", 1.4);
  s += layer(top, 6, 20, hi === "rf" ? "#bfe0ff" : RFC, false) + (hi === "rf" ? op(pul, layer(top, 6, 20, "none", false, ' stroke="' + ORANGE + '" stroke-width="4"')) : "");
  s += layer(top, 0, 6, PUTTY, false);
  return s;
}
function mriSec(t, o) {
  o = o || {}; var s = "", sh = o.shake ? o.shake : 0;
  // القاعدة والسرير
  s += R(110, YB - 6, 220, 46, GREY, 2.4, 8) + R(430, 612, 170, 196, HOUS, 2.4, 10) + R(430, 612, 170, 196, "url(#hatch)", 0, 10) + R(150, YB + 36, 460, 10, INK, 0, 4);
  // جوه الأنبوبة
  s += R(SX0, CY - BH, SX1 - SX0, BH * 2, BOREC, 0);
  // خطوط المجال جوه الأنبوبة
  var fk = o.field || 0;
  if (fk > 0) for (var r = 0; r < 4; r++) { var yy = CY - 40 + r * 26; for (var q = 0; q < 6; q++) { var xx = SX1 - ((t * 70 + q * 56 + r * 20) % 336); s += op(fk * 0.8, arrow(xx + 22, yy, xx - 10, yy, BLUE, 2.4)); } }
  if (fk > 0) { var loops = ["M60 520 C-60 430 -40 230 220 230 C480 230 500 430 380 520", "M60 590 C-60 680 -40 880 220 880 C480 880 500 680 380 590"]; loops.forEach(function (d, i) { s += op(fk * 0.7, '<path d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="2.6" stroke-dasharray="14 10" stroke-dashoffset="' + f((i ? 1 : -1) * t * 40) + '"/>'); }); }
  // زيزو على السرير
  var px = o.px || 0, pat = R(150 + px, TABLE, 480, 16, "#d8d0c0", 2.2, 6) + patient(200 + px, TABLE, t, { phones: o.phones, smile: o.smile });
  var solid = clamp(o.solid || 0);
  if (solid < 1) s += pat;
  // ملف الراس (الاستقبال)
  if (o.recv) { var rk = clamp(o.recv), gl = 0.6 + 0.4 * Math.sin(t * 7); s += op(rk, '<ellipse cx="200" cy="560" rx="46" ry="40" fill="url(#glowW)" opacity="' + f(gl) + '"/>' + '<path d="M156 586 C150 536 172 516 200 516 C228 516 250 536 244 586" fill="none" stroke="' + INK + '" stroke-width="7"/><path d="M156 586 C150 536 172 516 200 516 C228 516 250 536 244 586" fill="none" stroke="' + RFC + '" stroke-width="4"/>' + line(176, 520, 172, 586, INK, 3) + line(224, 520, 228, 586, INK, 3) + line(200, 516, 200, 530, INK, 3)); }
  // الشرايح
  if (o.slice) { var sx = 170 + (Math.floor(t * 3) % 8) * 46; s += op(o.slice, R(sx, CY - BH + 8, 14, BH * 2 - 16, ORANGE, 0, 3, ' opacity=".45"') + line(sx + 7, CY - BH + 4, sx + 7, CY + BH - 4, ORANGE, 2.4)); }
  // نصين الجهاز
  s += '<g transform="translate(' + f(sh ? jit(t, 3 * sh) : 0) + ' ' + f(sh ? jit(t, 2 * sh, 2) : 0) + ')">' + halfSec(true, t, o) + '</g>';
  s += '<g transform="translate(' + f(sh ? jit(t, 3 * sh, 5) : 0) + ' ' + f(sh ? jit(t, 2 * sh, 7) : 0) + ')">' + halfSec(false, t, o) + '</g>';
  // موجة الراديو من الملف للجسم
  if (o.rf) for (var w = 0; w < 5; w++) { var wx = 140 + w * 34; s += waveRay(wx, CY - BH - 4, wx + 12, CY - 30, t + w, ORANGE, 5, 12, o.rf, 2.6) + waveRay(wx, CY + BH + 4, wx + 12, CY + 26, t + w, ORANGE, 5, 12, o.rf, 2.6); }
  // الشكل من بره (الغطا)
  if (solid > 0) {
    var cov = R(SX0, YT, SX1 - SX0, YB - YT, HOUS, 2.8, 30) + R(SX0, YT, SX1 - SX0, YB - YT, "url(#hatch)", 0, 30) + R(SX0, CY - 16, SX1 - SX0, 30, "#7aa7d0", 1.6, 0) + T("MRI", 200, 450, 44, "#7aa7d0", 900);
    cov += E(SX1, CY, 36, 225, HOUSL, 2.8) + E(SX1, CY, 18, 58, "#4a433c", 2.4);
    s += op(solid, cov);
    if (solid >= 1) s += clipD("M" + (SX1 - 12) + " 0 H900 V1100 H" + (SX1 - 12) + " Z", pat);
  }
  // لمبة شغال
  if (o.on) { var lk = pop(o.on), bl = 0.7 + 0.3 * Math.sin(t * 5); if (lk > 0) s += G(220, YT - 34, lk, '<circle r="40" fill="url(#glowW)" opacity="' + f(bl) + '"/>' + R(-50, -22, 100, 44, INK, 0, 10) + circle(-26, 0, 11, GLOWG, false, 1.6) + T("ON", 14, 11, 28, GLOWG, 900)); }
  // الصوت العالي
  if (o.noise) for (var n = 0; n < 3; n++) { var p = (t * 1.6 + n / 3) % 1, rr = 60 + p * 200; s += op(o.noise * (1 - p), '<path d="M' + f(SX1 + 40 + rr * 0.5) + ' ' + f(CY - rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 1 ' + f(SX1 + 40 + rr * 0.5) + ' ' + f(CY - rr * 0.2) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 -170)"/>' + '<path d="M' + f(SX0 - 30 - rr * 0.4) + ' ' + f(CY - rr * 0.8) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 0 ' + f(SX0 - 30 - rr * 0.4) + ' ' + f(CY) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 -60)"/>'); }
  return s;
}

// ══ شبكة البروتونات (رسمة واحدة) ══
// o: {align (0 عشوائي → 1 طابور لفوق)، tilt (ميلان لليمين)، emit (إشارات طالعة)، rows (سرعات مختلفة لكل صف: [k0,k1,k2])، field (سهم المغناطيس)}
var PCOLS = 4, PROWS = 3;
function proton(x, y, ang, t, i, s) {
  s = s || 1; var spin = (t * 4 + i) % 6.283, ex = Math.cos(spin) * 22, g = "";
  g += circle(0, 0, 27, PROT, false, 2.4) + circle(-8, -9, 7, "#fff", false, 0) + T("+", 0, 9, 26, "#a0442a", 900);
  g += '<ellipse cx="0" cy="0" rx="34" ry="9" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity=".55"/>' + circle(ex, Math.sin(spin) * 9, 4, INK, false, 0);
  var ax = arrow(0, 40, 0, -54, ORANGE, 4) + T("N", 0, -60, 16, ORANGE, 900);
  return G(x, y, s, '<g transform="rotate(' + f(ang * 57.3 + 90) + ')">' + ax + g + '</g>');
}
function protons(t, o) {
  o = o || {}; var s = paper(), al = clamp(o.align || 0), tl = clamp(o.tilt || 0);
  if (o.field) s += op(o.field, arrow(70, 860, 70, 280, BLUE, 8) + T("المغناطيس", 70, 900, 26, BLUE, 900));
  for (var r = 0; r < PROWS; r++) for (var c = 0; c < PCOLS; c++) {
    var i = r * PCOLS + c, x = 190 + c * 118, y = 330 + r * 210, rnd = hash(i * 3 + 1) * 6.283 + Math.sin(t * 0.8 + i) * 0.6;
    var up = -Math.PI / 2 + Math.sin(t * 6 + i) * 0.12, a = lerp(rnd, up, al), tk = o.rows ? clamp(1 - o.rows[r]) * tl : tl;
    a = lerp(a, 0 + Math.sin(t * 6 + i) * 0.1, tk);
    s += proton(x, y, a, t, i, 0.95);
    var em = o.rows ? clamp(o.rows[r]) * (o.rows[r] < 1 ? 1 : 0.3) : (o.emit || 0);
    if (em > 0) for (var w = 0; w < 2; w++) { var p = (t * 1.4 + w / 2 + i * 0.13) % 1, rr = 34 + p * 50; s += op(em * (1 - p), '<path d="M' + f(x + rr * 0.7) + ' ' + f(y - rr * 0.7) + ' A' + f(rr) + ' ' + f(rr) + ' 0 0 1 ' + f(x + rr * 0.7) + ' ' + f(y + rr * 0.7) + '" stroke="' + OLIVE + '" stroke-width="3.4" fill="none"/>'); }
  }
  return s;
}

// شاشة كمبيوتر
function monitor(x, y, w, h, inner, s) { return G(x, y, s || 1, R(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, "#3a3a40", 2.6, 12) + clipD("M" + (-w / 2) + " " + (-h / 2) + " h" + w + " v" + h + " h" + (-w) + " Z", R(-w / 2, -h / 2, w, h, "#111") + inner) + R(-w / 2, -h / 2, w, h, "none", 1.6) + R(-14, h / 2 + 14, 28, 36, "#3a3a40", 2) + R(-60, h / 2 + 48, 120, 12, "#3a3a40", 2, 6)); }
// صورة رنين للراس من الجنب بدرجات الرمادي. p = لحد فين اتبنت (من فوق لتحت)
function brainImg(s, p) {
  var g = '<g transform="scale(' + f(s) + ')">';
  g += E(0, -10, 112, 120, "#e8e8e8", 0) + E(0, -10, 100, 108, "#222", 0) + E(4, -16, 92, 96, "#8a8a8a", 0);
  g += '<path d="M-80 -30 q20 -30 40 -6 q18 -30 40 -4 q20 -26 40 0 M-84 10 q22 -20 44 2 q20 -22 42 0 q22 -20 42 4 M-60 50 q20 -16 40 0 q20 -16 40 0" stroke="#c9c9c9" stroke-width="5" fill="none"/>';
  g += E(-10, 0, 30, 9, "#d8d8d8", 0) + E(48, 64, 34, 22, "#6f6f6f", 0) + '<path d="M40 70 q10 -10 22 0 q-8 8 -22 0" stroke="#bbb" stroke-width="3" fill="none"/>';
  g += R(4, 70, 22, 80, "#9a9a9a", 0, 8) + E(-60, 40, 20, 26, "#f4f4f4", 0);
  g += '</g>';
  var h = 290 * s * clamp(p == null ? 1 : p), y0 = -135 * s;
  return clipD("M" + f(-120 * s) + " " + f(y0) + " H" + f(120 * s) + " V" + f(y0 + h) + " H" + f(-120 * s) + " Z", g) + (p < 1 ? line(-110 * s, y0 + h, 110 * s, y0 + h, GLOWG, 3) : "");
}
// رمز الإشعاع
function radSym(x, y, s) {
  var g = circle(0, 0, 54, FIREY, false, 3);
  for (var i = 0; i < 3; i++) { var a0 = (i * 120 - 30) / 57.3, a1 = (i * 120 + 30) / 57.3; g += '<path d="M' + f(Math.cos(a0) * 12) + ' ' + f(Math.sin(a0) * 12) + ' L' + f(Math.cos(a0) * 44) + ' ' + f(Math.sin(a0) * 44) + ' A44 44 0 0 1 ' + f(Math.cos(a1) * 44) + ' ' + f(Math.sin(a1) * 44) + ' L' + f(Math.cos(a1) * 12) + ' ' + f(Math.sin(a1) * 12) + ' A12 12 0 0 0 ' + f(Math.cos(a0) * 12) + ' ' + f(Math.sin(a0) * 12) + ' Z" fill="' + INK + '"/>'; }
  return G(x, y, s || 1, g + circle(0, 0, 8, INK, false, 0));
}
// جسم إنسان من قدام بيتملى مية
var BODYD = "M-30 -255 L30 -255 L40 -240 L95 -225 C110 -220 115 -205 115 -190 L120 -60 C121 -48 104 -46 102 -58 L92 -180 L80 -180 L78 -40 L70 140 C69 152 50 152 48 140 L30 -20 L-30 -20 L-48 140 C-50 152 -69 152 -70 140 L-78 -40 L-80 -180 L-92 -180 L-102 -58 C-104 -46 -121 -48 -120 -60 L-115 -190 C-115 -205 -110 -220 -95 -225 L-40 -240 Z M-38 -295 A38 38 0 1 0 38 -295 A38 38 0 1 0 -38 -295 Z";
function bodyWater(x, y, s, lv, t) {
  var top = 152 - lv * 485, d = "M-140 " + f(top);
  for (var k = 0; k <= 14; k++) d += " L" + f(-140 + k * 20) + " " + f(top + Math.sin(t * 4 + k * 0.9) * 5);
  d += " L140 200 L-140 200 Z";
  return G(x, y, s, '<path d="' + BODYD + '" fill="' + BONE + '"/>' + clipD(BODYD, '<path d="' + d + '" fill="#7fb6e0"/><path d="' + d + '" fill="url(#hatch)" opacity=".4"/>') + '<path d="' + BODYD + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
}
// نقطة مية
function drop(x, y, s) { return G(x, y, s, shape("M0 -90 C30 -40 60 0 60 30 C60 66 32 90 0 90 C-32 90 -60 66 -60 30 C-60 0 -30 -40 0 -90 Z", "#9cc8ea", false, 3) + '<path d="M-30 30 C-30 10 -18 -6 -10 -16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'); }
// جزيء مية
function water(t) { var a = Math.sin(t * 2) * 6; return G(0, 0, 1, '<g transform="rotate(' + f(a) + ')">' + line(0, 0, -62, 46, INK, 7) + line(0, 0, 62, 46, INK, 7) + circle(0, 0, 46, "#e0695a", false, 3) + T("O", 0, 14, 38, "#fff", 900) + circle(-66, 50, 28, "#f8f8f8", false, 3) + T("H", -66, 61, 30, INK, 900) + circle(66, 50, 28, "#f8f8f8", false, 3) + T("H", 66, 61, 30, INK, 900) + '</g>'); }
// ساعة بتلف
function clock(x, y, s, t) { var a = t * 3; return G(x, y, s, circle(0, 0, 60, BONE, false, 3) + line(0, 0, Math.cos(a) * 44, Math.sin(a) * 44, ORANGE, 5) + line(0, 0, Math.cos(a / 12) * 30, Math.sin(a / 12) * 30, INK, 6) + circle(0, 0, 6, INK, false, 0)); }
// عداد الصوت
function gauge(x, y, v, s) { var a = Math.PI * (1 - clamp(v)), g = '<path d="M-90 0 A90 90 0 0 1 90 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/><path d="M30 -84 A90 90 0 0 1 90 0 L66 0 A66 66 0 0 0 22 -62 Z" fill="' + ORANGE + '" opacity=".75"/>'; g += line(0, 0, Math.cos(a) * 78, -Math.sin(a) * 78, INK, 5) + circle(0, 0, 9, INK, false, 0); return G(x, y, s || 1, g); }
function note(x, y, s, col) { return G(x, y, s, circle(0, 0, 10, col || INK, false, 0) + line(9, 0, 9, -40, col || INK, 4) + line(9, -40, 24, -32, col || INK, 4)); }
// أنبوبة أكسجين وكرسي متحرك ومفتاح ومقص
function oxy(x, y, s, rot) { return G(x, y, s, R(-30, -90, 60, 170, GREEN, 2.6, 26) + R(-30, -90, 60, 170, "url(#hatch)", 0, 26) + R(-30, -90, 60, 40, "#f4f4f4", 2, 20) + R(-10, -116, 20, 28, GREY, 2, 4) + R(-24, -124, 48, 12, GREY, 2, 4) + T("O₂", 0, 20, 28, "#fff", 900), rot); }
function wheelchair(x, y, s, rot) { var g = circle(0, 40, 62, "none", false, 5); for (var i = 0; i < 6; i++) g += line(0, 40, Math.cos(i) * 58, 40 + Math.sin(i) * 58, INK, 1.6); g += circle(0, 40, 8, INK, false, 0) + circle(80, 90, 14, "#555", false, 2) + line(-30, -20, 70, -20, INK, 7) + line(-30, -20, -40, -100, INK, 7) + line(-40, -100, -60, -100, INK, 7) + line(70, -20, 80, 76, INK, 5) + R(-34, -30, 104, 14, "#3d6ea8", 2, 4) + R(-44, -96, 16, 70, "#3d6ea8", 2, 4); return G(x, y, s, g, rot); }
function keyI(x, y, s, rot) { return G(x, y, s, circle(-30, 0, 20, "#d9b23a", false, 2.4) + circle(-30, 0, 8, PAPER, false, 2) + R(-12, -6, 60, 12, "#d9b23a", 2.2, 3) + R(36, 6, 8, 12, "#d9b23a", 2, 1) + R(22, 6, 8, 10, "#d9b23a", 2, 1), rot); }
function scissors(x, y, s, rot) { return G(x, y, s, line(-10, -8, 50, 10, GREY, 8) + line(-10, 8, 50, -10, GREY, 8) + circle(-24, -14, 13, "none", false, 5) + circle(-24, 14, 13, "none", false, 5) + circle(0, 0, 3, INK, false, 0), rot); }
// يطير ناحية الجهاز: p من 0 لـ1 (بيسرع)، وبعدين بيلزق
function fly(x0, y0, x1, y1, p) { var k = clamp(p) * clamp(p) * clamp(p); return [lerp(x0, x1, k), lerp(y0, y1, k)]; }

// 0: إزاي جهاز الرنين بيصور جوه جسمك من غير ولا شعاع أشعة؟
shot(0, camMove([330, 560, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, px: 160 * (1 - ease(u / 2.6)) });
  s += pbub(470, 250, (u - 0.6) / 0.4, monitor(0, 0, 160, 116, G(0, 4, 1, brainImg(0.38, 1))));
  s += pbub(140, 230, (u - 1.5) / 0.4, radSym(0, 0, 0.9)) + crossMark(140, 230, 1.2, (u - 2.0) / 0.4);
  return s;
});
// 1: طب إزاي مغناطيس يقدر يشوف المخ والغضاريف والأعصاب؟
shot(1, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var tile = function (i, inner, lbl, col) { var x = 140 + i * 180, k = (u - 0.3 - i * 0.6) / 0.4; return pbub(x, 470, k, R(-78, -100, 156, 200, "#111", 2.4, 8) + inner) + op(ease(k), T(lbl, x, 620, 32, col, 900)); };
  var spine = ""; for (var j = 0; j < 5; j++) spine += R(-26, -84 + j * 34, 52, 24, "#bdbdbd", 0, 6) + R(-22, -60 + j * 34, 44, 8, "#f2f2f2", 0, 4);
  var nerve = '<path d="M-60 80 C-20 40 0 -10 20 -80 M0 -10 C20 -10 40 -30 60 -40 M-14 20 C10 30 30 50 50 70" stroke="#f2d64e" stroke-width="5" fill="none"/>';
  var s = paper() + tile(0, G(0, 10, 1, brainImg(0.62, 1)), "المخ", ORANGE) + tile(1, spine + op(0.6 + 0.4 * Math.sin(t * 5), R(-22, -60 + 2 * 34, 44, 8, ORANGE, 0, 4)), "الغضاريف", BLUE) + tile(2, nerve, "الأعصاب", OLIVE);
  return s + qMark(320, 820, (u - 1.9) / 0.4, t, 1.1) + op(ease((u - 0.1) / 0.4), G(320, 250, 1, '<path d="M-60 -40 C-60 -80 60 -80 60 -40 L60 30 L30 30 L30 -30 C30 -50 -30 -50 -30 -30 L-30 30 L-60 30 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + R(-62, 30, 34, 26, BONE, 2.4) + R(28, 30, 34, 26, BONE, 2.4), Math.sin(t * 3) * 6));
});
// 2: الجهاز ده في الأصل مغناطيس عملاق على شكل أنبوبة
shot(2, camMove([300, 560, 1.25], [320, 580, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1 - ease((u - 0.3) / 0.9), hi: u > 1.4 ? "coil" : "" });
  return s + label(250, 395, 470, 260, "مغناطيس عملاق", ORANGE, ease((u - 1.4) / 0.7)) + label(120, 555, 120, 920, "أنبوبة", BLUE, ease((u - 2.2) / 0.6));
});
// 3: قوته من ١٫٥ لـ٣ تسلا، أقوى من مغناطيس الأرض بأكتر من ٣٠ ألف مرة
shot(3, camMove([320, 560, 1.05], [320, 540, 0.98]), function (u, d, t) {
  var s = paper() + mriSec(t, { field: ease(u / 0.8) });
  s += nb("١٫٥ – ٣ تسلا", 320, 170, (u - 0.4) / 0.4, 24);
  s += pbub(520, 920, (u - 2.4) / 0.4, globe(0, 0, 52, t)) + pbub(330, 930, (u - 2.8) / 0.4, T("×" + fmt(counter(u, 2.8, 4.6, 1, 30000)), 0, 0, 44, ORANGE, 900));
  return s;
});
// 4: سلك ملفوف ومتبرد بالهيليوم السائل لحد سالب ٢٦٩ درجة
shot(4, camMove([230, 460, 1.45], [220, 470, 1.7]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: u < 1.6 ? "coil" : "he", frost: ease((u - 1.4) / 0.8) });
  s += label(130, 400, 110, 240, "سلك ملفوف", ORANGE, ease((u - 0.3) / 0.6)) + label(320, 455, 300, 310, "هيليوم سائل", BLUE, ease((u - 1.6) / 0.6));
  return s + nb("سالب ٢٦٩ درجة", 220, 670, (u - 3.0) / 0.4, 20);
});
// 5: شغال ٢٤ ساعة ومش بيتقفل أبدًا
shot(5, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  return paper() + mriSec(t, { field: 1, on: (u - 0.2) / 0.4 }) + pbub(530, 250, (u - 0.6) / 0.4, clock(0, 0, 0.9, t * 3)) + tag("٢٤ ساعة", 530, 370, (u - 0.9) / 0.4, ORANGE, 26) + tag("مش بيتقفل", 500, 930, (u - 2.0) / 0.4, BLUE, 26);
});
// 6: جسمك حوالي ٦٠٪ منه مية
shot(6, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  return paper() + bodyWater(300, 640, 1.2, 0.6 * ease((u - 0.2) / 1.4), t) + nb(ar(Math.round(60 * ease((u - 0.2) / 1.4))) + "٪", 520, 520, (u - 0.3) / 0.3, 26);
});
// 7: كل نقطة مية فيها هيدروجين، وكل ذرة فيها بروتون بيلف زي مغناطيس صغير
shot(7, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + drop(130, 300, 0.9 + 0.03 * Math.sin(t * 3)) + op(ease((u - 0.4) / 0.3), line(170, 290, 330, 330, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(430, 330, 150, water(t), (u - 0.4) / 0.4) + label(370, 380, 230, 520, "هيدروجين", BLUE, ease((u - 1.3) / 0.6));
  s += op(ease((u - 2.6) / 0.3), line(500, 380, 380, 640, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(320, 790, 150, proton(0, 0, -Math.PI / 2 + Math.sin(t * 5) * 0.15, t, 0, 2.2), (u - 2.6) / 0.4);
  return s + label(300, 780, 110, 980, "بروتون", ORANGE, ease((u - 3.2) / 0.6)) + label(330, 690, 560, 1000, "مغناطيس صغير", ORANGE, ease((u - 4.6) / 0.6));
});
// 8: في العادي البروتونات اتجاهاتها عشوائية
shot(8, camMove([320, 540, 1.05], [320, 540, 1.0]), function (u, d, t) {
  return protons(t, { align: 0 }) + tag("عشوائي", 320, 960, (u - 1.0) / 0.4, ORANGE, 28);
});
// 9: المغناطيس الكبير بيخليها تقف في اتجاهه زي عساكر في طابور
shot(9, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  return protons(t, { align: ease((u - 1.4) / 1.6), field: ease((u - 0.6) / 0.6) }) + tag("طابور", 360, 960, (u - 3.4) / 0.4, OLIVE, 28);
});
// 10: الجهاز يبعت موجة راديو قصيرة على نفس سرعة لفتها
shot(10, camMove([260, 560, 1.2], [230, 560, 1.55]), function (u, d, t) {
  var s = paper() + mriSec(t, { field: 0.5, hi: "rf", rf: ease((u - 0.8) / 0.8) });
  return s + label(300, CY - BH - 13, 290, 300, "ملف الراديو", BLUE, ease((u - 0.4) / 0.6)) + tag("موجة راديو", 240, 830, (u - 1.2) / 0.4, ORANGE, 26);
});
// 11: الموجة بتزق البروتونات وتميلها
shot(11, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var p = ease((u - 0.3) / 1.4), s = protons(t, { align: 1, tilt: p });
  for (var r = 0; r < 3; r++) s += waveRay(-40, 300 + r * 210, lerp(-40, 700, clamp((u - 0.1) / 1.0)), 300 + r * 210, t + r, ORANGE, 9, 30, 1, 3.4);
  return s;
});
// 12: البروتونات ترجع مكانها، وهي راجعة بتطلع إشارة راديو ضعيفة
shot(12, camMove([320, 560, 1.06], [320, 560, 1.0]), function (u, d, t) {
  var p = ease((u - 0.4) / 2.2);
  return protons(t, { align: 1, tilt: 1 - p, emit: ease((u - 1.6) / 0.6) }) + tag("إشارة راديو", 320, 960, (u - 2.0) / 0.4, OLIVE, 28);
});
// 13: ملفات استقبال حوالين جسمك بتلقط الإشارة
shot(13, camMove([260, 600, 1.15], [320, 640, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { recv: ease((u - 0.3) / 0.5) });
  var P = [[244, 560], [300, 560], [300, 596], [560, 596], [560, 820], [500, 840]];
  s += R(380, 830, 120, 90, "#3a3a40", 2.4, 8) + R(392, 842, 96, 66, "#111", 1.4, 4) + op(ease((u - 1.4) / 0.4), G(440, 875, 1, brainImg(0.18, clamp((u - 1.4) / 1.2))));
  s += cableD(P, "#2c2c30") + op(ease((u - 0.8) / 0.4), flowDots(P, t, 6, OLIVE, 0.6));
  return s + label(200, 516, 150, 300, "ملف استقبال", BLUE, ease((u - 0.6) / 0.6));
});
// 14: الدهون والمية والعضم مش بيرجعوا بنفس السرعة
shot(14, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var sp = [1.1, 0.32, 0.6], rows = sp.map(function (v) { return ease((u - 0.3) * v); });
  var s = protons(t, { align: 1, tilt: 1, rows: rows });
  var nm = ["الدهون", "المية", "العضم"], cl = [ORANGE, BLUE, OLIVE];
  for (var r = 0; r < 3; r++) s += op(ease((u - 0.2 - r * 0.4) / 0.4), R(160, 398 + r * 210, 320, 12, BONE, 1.6, 6) + R(160, 398 + r * 210, 320 * rows[r], 12, cl[r], 0, 6) + T(nm[r], 540, 410 + r * 210, 24, cl[r], 900));
  return s;
});
// 15: الكمبيوتر بيحول فرق السرعة لدرجات رمادي، فتطلع صورة
shot(15, camMove([320, 520, 1.0], [320, 510, 1.08]), function (u, d, t) {
  var s = paper() + monitor(320, 460, 400, 330, G(0, 10, 1, brainImg(1.2, clamp((u - 0.3) / 3.2))));
  var sw = [["دهون", "#eeeeee"], ["مية", "#777777"], ["عضم", "#111111"]];
  for (var i = 0; i < 3; i++) s += pbub(160 + i * 160, 820, (u - 1.0 - i * 0.4) / 0.4, R(-40, -40, 80, 60, sw[i][1], 2.4, 6) + T(sw[i][0], 0, 56, 26, INK, 800));
  return s;
});
// 16: طب والصوت العالي ده جاي منين؟
shot(16, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  return paper() + mriSec(t, { noise: ease(u / 0.4), shake: 0.6 }) + qMark(520, 250, (u - 0.5) / 0.4, t);
});
// 17: ملفات تانية بتشتغل وتقف بسرعة عشان تحدد كل شريحة
shot(17, camMove([240, 560, 1.15], [260, 560, 1.4]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: Math.floor(t * 6) % 2 ? "gradT" : "gradB", slice: ease((u - 1.8) / 0.4) });
  return s + label(300, CY - BH - 32, 260, 290, "ملفات التحديد", OLIVE, ease((u - 0.3) / 0.6)) + tag("شريحة", 300, 800, (u - 2.4) / 0.4, ORANGE, 26);
});
// 18: الملفات بتتهز فتعمل صوت لحد ١١٠ ديسيبل، زي حفلة روك
shot(18, camMove([320, 560, 1.0], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { hi: "grad", shake: 1.4, noise: ease((u - 0.6) / 0.4) });
  s += pbub(470, 230, (u - 1.4) / 0.4, gauge(0, 0, 0.92 * ease((u - 1.6) / 1.4) + Math.sin(t * 20) * 0.02, 0.9)) + nb(ar(counter(u, 1.6, 3.0, 0, 110)) + " ديسيبل", 470, 290, (u - 1.6) / 0.4, 20);
  for (var i = 0; i < 3; i++) s += op(ease((u - 4.2) / 0.4), note(170 + i * 70, 220 - Math.abs(Math.sin(t * 4 + i)) * 30, 1, ORANGE));
  return s + tag("حفلة روك", 230, 300, (u - 4.4) / 0.4, ORANGE, 24);
});
// 19: عشان كده بيدوك سماعات أو سدادات ودن
shot(19, camMove([240, 540, 1.6], [210, 545, 2.1]), function (u, d, t) {
  var s = paper() + mriSec(t, { phones: (u - 0.3) / 0.4, noise: 0.4 });
  var plug = G(0, 0, 1, '<path d="M-26 -12 C-30 -24 26 -24 26 -12 L22 18 C20 26 -20 26 -22 18 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="2.4"/>');
  return s + tag("سماعات", 210, 330, (u - 0.5) / 0.4, BLUE, 20) + pbub(120, 760, (u - 1.2) / 0.4, plug) + tag("سدادات ودن", 250, 760, (u - 1.3) / 0.4, ORANGE, 18);
});
// 20: المغناطيس مش بيتقفل، فأي حتة حديد بتتحول لقذيفة
shot(20, camMove([360, 560, 1.0], [330, 560, 1.06]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, field: 0.6, on: 1 });
  var it = [[keyI, 640, 300, 1.4], [scissors, 680, 760, 2.0], [keyI, 700, 520, 2.6]];
  it.forEach(function (o, i) { var p = clamp((u - o[3]) / 0.7), q = fly(o[1], o[2], SX1 + 14, CY - 30 + i * 30, p); s += o[0](q[0], q[1], 1.2, p < 1 ? t * 300 : -10); if (p >= 1) s += sparkle(q[0], q[1], t, 0.8, 4, 30); });
  return s + tag("قذيفة!", 520, 220, (u - 2.0) / 0.4, ORANGE, 30);
});
// 21: أنبوبة أكسجين أو كرسي متحرك ممكن يطيروا ويلزقوا فيه
shot(21, camMove([380, 560, 0.95], [360, 560, 1.0]), function (u, d, t) {
  var s = paper() + mriSec(t, { solid: 1, field: 0.6, on: 1 });
  var p1 = clamp((u - 0.4) / 0.8), q1 = fly(700, 300, SX1 + 40, 470, p1), p2 = clamp((u - 2.2) / 0.9), q2 = fly(760, 860, SX1 + 70, 650, p2);
  s += oxy(q1[0], q1[1], 1.0, p1 < 1 ? lerp(40, -70, p1) : -70 + jit(t, 1)) + wheelchair(q2[0], q2[1], 0.9, p2 < 1 ? lerp(-30, 10, p2) : 10 + jit(t, 1, 3));
  if (p1 >= 1) s += sparkle(SX1 + 20, 470, t, 0.8, 5, 50); if (p2 >= 1) s += sparkle(SX1 + 30, 650, t, 0.8, 5, 60);
  return s + tag("أنبوبة أكسجين", 470, 200, (u - 0.6) / 0.4, GREEN, 24) + tag("كرسي متحرك", 470, 960, (u - 2.4) / 0.4, BLUE, 24);
});
// 22: اسمه الأصلي كان الرنين المغناطيسي النووي
shot(22, camMove([320, 520, 1.0], [320, 500, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2000, SEPIA, 0, 0, ' opacity=".55"');
  s += pbub(320, 330, (u - 0.2) / 0.4, card(-260, -110, 520, 220, "#f4e7c8") + T("الرنين المغناطيسي", 0, -20, 44, INK, 900) + T("النووي", 0, 60, 52, ORANGE, 900));
  s += pbub(320, 600, (u - 1.0) / 0.4, T("NMR", 0, 0, 110, BLUE, 900) + T("Nuclear Magnetic Resonance", 0, 60, 24, GREY, 700));
  return s;
});
// 23: شالوا كلمة النووي عشان الناس كانت بتخاف منها، مع إن مفيش أي إشعاع
shot(23, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2000, SEPIA, 0, 0, ' opacity="' + f(0.55 * (1 - ease((u - 3) / 1))) + '"');
  var fall = ease((u - 0.8) / 1.0);
  s += card(-260 + 320, -110 + 330, 520, 220, "#f4e7c8") + T("الرنين المغناطيسي", 320, 310, 44, INK, 900);
  s += G(320, 390 + fall * 700, 1, T("النووي", 0, 0, 52, ORANGE, 900) + op(ease((u - 0.3) / 0.4), line(-90, -14, 90, -14, "#c0392b", 7)), fall * 70);
  s += op(1 - ease((u - 1.2) / 0.4), T("NMR", 320, 600, 110, BLUE, 900)) + op(ease((u - 1.4) / 0.4), T("MRI", 320, 600, 110, BLUE, 900));
  s += pbub(320, 800, (u - 3.4) / 0.4, R(-150, -46, 300, 92, BONE, 2.6, 46) + radSym(-100, 0, 0.6) + T("صفر إشعاع", 30, 12, 34, OLIVE, 900)) + check(500, 800, (u - 3.9) / 0.4, 0.8);
  return s;
});
