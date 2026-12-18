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
// الموبايل تحت المخدة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: أوضة النوم room() (من فيديو الشاحن) للسطور 0 و15 و18 و20،
// وقطاع المخدة pillowSec() للسطور 5–6، ومقطع البطارية cell() للسطور 7–13.
// ══════════════════════════════════════════════════════════════════
var COTTON = "#f4efe2", FOAM = "#e8d79c", FOAMD = "#c9b46a", PILC = "#f1ead8", BURN = "#3a2a20", BLUEL = "#5aa0e6";
// مخدة بسيطة من الجنب
function pillowS(x, y, w, h, col) {
  var d = "M" + f(-w / 2) + " 0 C" + f(-w / 2) + " " + f(-h * 0.75) + " " + f(-w * 0.3) + " " + f(-h / 2) + " 0 " + f(-h / 2) + " C" + f(w * 0.3) + " " + f(-h / 2) + " " + f(w / 2) + " " + f(-h * 0.75) + " " + f(w / 2) + " 0 C" + f(w / 2) + " " + f(h * 0.75) + " " + f(w * 0.3) + " " + f(h / 2) + " 0 " + f(h / 2) + " C" + f(-w * 0.3) + " " + f(h / 2) + " " + f(-w / 2) + " " + f(h * 0.75) + " " + f(-w / 2) + " 0 Z";
  return G(x, y, 1, shape(d, col || PILC, true, 2.6) + line(-w * 0.3, 0, w * 0.3, 0, INK, 1.4, ' opacity=".3"'));
}
// ══ قطاع المخدة (رسمة واحدة للسطور 5–6) ══
// o: {heat (0..1)، trap (الحرارة بترجع)، fill (حشو قطن وإسفنج يظهر)، open (الموبايل في الهوا من غير مخدة)}
var PSX = 320, PSY = 600, PW = 560, PHH = 340;
function pillowPath() { var w = PW, h = PHH; return "M" + f(PSX - w / 2) + " " + PSY + " C" + f(PSX - w / 2) + " " + f(PSY - h * 0.75) + " " + f(PSX - w * 0.3) + " " + f(PSY - h / 2) + " " + PSX + " " + f(PSY - h / 2) + " C" + f(PSX + w * 0.3) + " " + f(PSY - h / 2) + " " + f(PSX + w / 2) + " " + f(PSY - h * 0.75) + " " + f(PSX + w / 2) + " " + PSY + " C" + f(PSX + w / 2) + " " + f(PSY + h * 0.75) + " " + f(PSX + w * 0.3) + " " + f(PSY + h / 2) + " " + PSX + " " + f(PSY + h / 2) + " C" + f(PSX - w * 0.3) + " " + f(PSY + h / 2) + " " + f(PSX - w / 2) + " " + f(PSY + h * 0.75) + " " + f(PSX - w / 2) + " " + PSY + " Z"; }
function pillowSec(t, o) {
  o = o || {}; var s = paper(), d = pillowPath(), heat = o.heat || 0, fill = o.fill == null ? 1 : o.fill;
  s += '<path d="' + d + '" fill="' + COTTON + '" stroke="' + INK + '" stroke-width="3"/>';
  var inner = "";
  // ألياف القطن: خطوط متموجة
  for (var i = 0; i < 22; i++) { var y = PSY - 150 + i * 14, x0 = PSX - 260 + hash(i) * 40, dd = "M" + f(x0) + " " + f(y); for (var k = 1; k < 12; k++) dd += " Q" + f(x0 + k * 44 - 22) + " " + f(y + (k % 2 ? -8 : 8) + Math.sin(t * 1.2 + i + k) * 2) + " " + f(x0 + k * 44) + " " + f(y); inner += op(fill * 0.55, '<path d="' + dd + '" stroke="#cbbf9e" stroke-width="2" fill="none"/>'); }
  // خلايا الإسفنج (بفقاعات هوا محبوسة)
  for (var j = 0; j < 26; j++) { var cx = PSX - 230 + hash(j + 3) * 460, cy = PSY - 120 + hash(j + 7) * 240; if (Math.abs(cy - PSY) < 30 && Math.abs(cx - PSX) < 130) continue; inner += op(fill, circle(cx, cy, 12 + hash(j + 11) * 10, FOAM, false, 1.6) + circle(cx - 4, cy - 4, 3, "#fff", false, 0)); }
  if (heat > 0) inner += '<ellipse cx="' + PSX + '" cy="' + PSY + '" rx="' + f(120 + 140 * heat) + '" ry="' + f(50 + 70 * heat) + '" fill="url(#glowO)" opacity="' + f(0.5 + 0.5 * heat) + '"/>';
  // الحرارة بترجع من جوه المخدة
  if (o.trap) for (var a = 0; a < 8; a++) {
    var ang = a / 8 * 6.283, p = (t * 0.7 + a * 0.13) % 1, rmax = 0.82, r = p < 0.5 ? p / 0.5 * rmax : (1 - p) / 0.5 * rmax;
    var x = PSX + Math.cos(ang) * (110 + 140 * r), y = PSY + Math.sin(ang) * (30 + 110 * r);
    inner += op(o.trap, circle(x, y, 9, p < 0.5 ? ORANGE : "#e8743f", false, 1.4));
    if (p > 0.45 && p < 0.6) inner += op(o.trap, T("✕", PSX + Math.cos(ang) * 255, PSY + Math.sin(ang) * 145, 22, ORANGE, 900));
  }
  s += clipD(d, inner);
  // الموبايل في النص (من الجنب)
  s += R(PSX - 110, PSY - 12, 220, 24, "#2c2c30", 2.4, 8) + R(PSX - 102, PSY - 14, 204, 5, "#5a6a80", 0, 2);
  s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return s;
}
// جرس إشعار
function bell(x, y, s, t, k) { return pbub(x, y, k, G(0, 0, s || 1, shape("M-20 10 C-20 -18 -12 -30 0 -30 C12 -30 20 -18 20 10 L26 18 L-26 18 Z", "#f2c14e", false, 2.4) + circle(0, 24, 6, "#f2c14e", false, 2) + circle(18, -24, 9, ORANGE, false, 1.8), Math.sin(t * 12) * 14)); }
// مخ بسيط من الجنب
function brainS(x, y, s, glow) { var g = ""; if (glow > 0) g += '<ellipse cx="0" cy="0" rx="90" ry="70" fill="url(#glowO)" opacity="' + f(glow) + '"/>'; g += shape("M-60 10 C-70 -30 -40 -56 -6 -54 C30 -60 64 -36 62 0 C64 26 40 40 16 36 C0 48 -30 46 -40 34 C-56 34 -62 24 -60 10 Z", "#eba7a6", true, 2.4); g += '<path d="M-40 -20 q14 -12 26 0 q12 12 26 -2 M-44 10 q16 -10 30 2 q14 10 30 -4 M-10 -44 q-4 20 8 30" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".6"/>'; return G(x, y, s || 1, g); }
// الموبايل وشاشته فيها أيقونات وضع الطيران وعدم الإزعاج
function phoneModes(x, y, s, t, a, b) {
  var g = R(-72, -142, 144, 284, "#2c2c30", 2.6, 20) + R(-62, -126, 124, 252, SCREEN, 1.6, 8) + R(-16, -136, 32, 5, "#555", 0, 2);
  var row = function (yy, on, icon) { return R(-52, yy - 26, 104, 52, on ? "#3b6fd0" : "#3a4048", 1.4, 14) + icon + R(10, yy - 11, 34, 22, on ? GLOWG : "#666", 1.2, 11) + circle(on ? 33 : 21, yy, 9, "#fff", false, 1.2); };
  var plane = G(-28, -50, 0.55, '<path d="M-24 0 L24 0 M0 -4 L-12 -22 L-6 -22 L10 -4 M0 4 L-12 22 L-6 22 L10 4 M-24 0 L-30 -8 L-26 -8 L-20 -2 M-24 0 L-30 8 L-26 8 L-20 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  var moon = G(-28, 40, 1, '<path d="M4 -14 A14 14 0 1 0 12 10 A11 11 0 1 1 4 -14 Z" fill="#fff"/>');
  g += row(-50, a, plane) + row(40, b, moon);
  return G(x, y, s, g);
}
// zzz نوم
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
// موبايل سايح
function melted(x, y, s, t) {
  var g = '<path d="M-90 -30 C-80 -60 60 -70 90 -40 C110 -20 100 10 80 16 C70 40 76 70 60 74 C50 76 48 40 30 22 C0 30 -40 26 -60 20 C-64 44 -70 60 -82 58 C-94 54 -84 30 -92 6 C-100 -4 -98 -18 -90 -30 Z" fill="#262427" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-60 -36 C-20 -50 40 -50 70 -34" stroke="#4a4650" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 -14 C-10 -20 30 -22 56 -10" stroke="#6b3a2a" stroke-width="3" fill="none" opacity=".8"/>';
  return G(x, y, s, g);
}

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: بتحط الموبايل تحت المخدة وإنت نايم؟ أوعى… كارثة!
shot(0, camMove([300, 620, 1.15], [170, 630, 1.75]), function (u, d, t) {
  var h = ease((u - 1.2) / 1.6), fl = ease((u - (d - 1.4)) / 0.5);
  return room(t, { phone: "under", hot: h }) + flame(150, 600, 0.8, t, fl * 0.9) + tag("كارثة!", 170, 480, (u - (d - 1.2)) / 0.4, ORANGE, 30);
});
// 1: ليه حاجة صغيرة كده تبقى خطر؟
shot(1, camMove([320, 540, 1.0], [320, 530, 1.1]), function (u, d, t) {
  return paper() + pillowS(320, 700, 460, 200) + phoneFace(320, 560, 0.7, t, { pct: 60 }) + qMark(320, 300, (u - 0.3) / 0.5, t, 1) + flame(470, 560, 0.6, t, ease((u - 1.0) / 0.5));
});
// 2: الموبايل وهو بيشحن بيسخن، وده طبيعي
shot(2, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var v = lerp(0.25, 0.5, ease((u - 0.3) / 1.2));
  return paper() + phoneFace(240, 540, 1.3, t, { pct: 72, bolt: 1, plug: 1, hot: 0.45 }) + heatWaves(240, 300, 160, t, ease((u - 0.3) / 0.6), 3) +
    thermo(480, 640, 0.9, v, 0.3) + check(480, 330, (u - (d - 1.0)) / 0.4) + tag("طبيعي", 480, 820, (u - (d - 0.9)) / 0.4, OLIVE, 28);
});
// 3: الكهربا داخلة البطارية، وجزء منها بيتحول لحرارة
shot(3, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var C = [[60, 980], [100, 900], [150, 800], [180, 720]], s = paper() + cableD(C) + flowDots(C, t, 5, FIREY, 0.8);
  s += phoneFace(180, 560, 0.95, t, { pct: 75, bolt: 1, hot: 0.3 * ease((u - 1.6) / 0.8) });
  var k1 = ease((u - 0.4) / 0.8), k2 = ease((u - 1.6) / 0.8);
  s += arrow(290, 520, 470, 380, OLIVE, 7, k1) + arrow(290, 560, 470, 700, ORANGE, 7, k2);
  s += pbub(520, 330, (u - 0.9) / 0.4, packS(0, 0, 0.55, 0, t)) + op(k1, T("البطارية", 520, 440, 28, OLIVE, 900));
  s += pbub(520, 760, (u - 2.0) / 0.4, '<ellipse rx="70" ry="50" fill="url(#glowO)"/>' + flame(0, 20, 0.7, t, 1)) + op(k2, T("حرارة", 520, 860, 30, ORANGE, 900));
  return s;
});
// 4: بيتخلص من الحرارة في الهوا اللي حواليه
shot(4, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper() + R(90, 760, 460, 18, WOODL, 2.4, 4) + R(110, 778, 14, 200, WOOD, 2, 2) + R(516, 778, 14, 200, WOOD, 2, 2);
  s += phoneFace(320, 600, 1.0, t, { pct: 80, hot: 0.4 * (1 - ease((u - 0.6) / 1.6)) });
  s += heatWaves(320, 410, 260, t, 1, 4) + arrows(t, 420, 600, 600, 600, 3, ORANGE, 80) + arrows(t, 220, 600, 40, 600, 3, ORANGE, 80);
  for (var i = 0; i < 8; i++) { var p = (t * 0.25 + i / 8) % 1; s += op(Math.sin(p * Math.PI) * 0.7, circle(80 + hash(i) * 480, 900 - p * 760, 6, "#bcd8e8", false, 1.2)); }
  return s + tag("الهوا", 320, 240, (u - 0.8) / 0.4, BLUE, 30);
});
// 5: المخدة قطن وإسفنج، عازل حراري
shot(5, camMove([320, 600, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8);
  return pillowSec(t, { fill: k, heat: 0.25 }) + label(160, 520, 120, 330, "قطن", GREY, ease((u - 0.8) / 0.6)) + label(470, 660, 520, 870, "إسفنج", FOAMD, ease((u - 1.4) / 0.6)) +
    nb("عازل حراري", 320, 230, (u - 2.2) / 0.4, 26);
});
// 6: الحرارة بتتحبس جوه
shot(6, camMove([320, 600, 1.12], [320, 600, 1.3]), function (u, d, t) {
  var h = ease((u - 0.3) / 2.4);
  return pillowSec(t, { heat: 0.3 + 0.7 * h, trap: ease((u - 0.2) / 0.5) }) + G(545, 860, 0.4, thermo(0, 0, 1, 0.4 + 0.55 * h, h));
});
// 7: طبقتين موجبة وسالبة
shot(7, camMove([320, 560, 0.95], [320, 560, 1.02]), function (u, d, t) {
  return cellBg(t, {}) + label(450, 340, 560, 170, "موجب +", ORANGE, ease((u - 1.0) / 0.6)) + label(450, 760, 560, 920, "سالب −", BLUE, ease((u - 1.9) / 0.6));
});
// 8: بينهم غشا أرفع من شعرة راسك
shot(8, camMove([320, 560, 1.02], [280, 545, 1.15]), function (u, d, t) {
  return cellBg(t, {}) + label(150, 539, 40, 940, "غشا", OLIVE, ease((u - 0.3) / 0.6)) +
    inset(450, 380, 130, R(-130, -60, 260, 34, "#8a6a4a", 2, 16) + T("شعرة", 0, -76, 26, INK, 800) + R(-130, 24, 260, 4, SEPC, 1.4, 1) + T("الغشا", 0, 62, 26, OLIVE, 800), (u - 1.4) / 0.5);
});
// 9: الحرارة زادت، الغشا بيسيح ويتخرم
shot(9, camMove([320, 560, 1.0], [300, 540, 1.35]), function (u, d, t) {
  var m = ease((u - 0.8) / 1.6);
  return cellBg(t, { heat: lerp(0.3, 0.75, ease(u / 1.0)), melt: m }) + nb("بيسيح", 300, 440, (u - 1.4) / 0.4, 24);
});
// 10: الطبقتين يلمسوا بعض: ماس
shot(10, camMove([300, 540, 1.4], [300, 545, 1.7]), function (u, d, t) {
  var s = ease((u - 0.4) / 1.4);
  return cellBg(t, { heat: 0.75, melt: 1, short: s }) + nb("ماس!", 300, 400, (u - 1.9) / 0.4, 26);
});
// 11: الدايرة: حرارة ← ماس ← حرارة، وبتسرع
shot(11, camMove([320, 530, 1.05], [320, 530, 1.12]), function (u, d, t) {
  var sp = 0.4 + u * 0.35, a = (u * sp) * 360, h = Math.min(1, 0.75 + u * 0.06);
  var loop = '<circle r="150" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 12" opacity=".5"/>' +
    '<g transform="rotate(' + f(a) + ')">' + arrow(-150, 0, -130, -75, ORANGE, 6, 1) + arrow(150, 0, 130, 75, ORANGE, 6, 1) + '</g>' +
    G(0, -150, 1, circle(0, 0, 62, ORANGE, false, 3) + T("حرارة", 0, 10, 30, "#fff", 900)) + G(0, 150, 1, circle(0, 0, 62, FIREY, false, 3) + T("ماس", 0, 10, 30, INK, 900));
  return cellBg(t, { heat: h, melt: 1, short: 1 }) + '<rect x="-400" y="-300" width="1500" height="1700" fill="' + PAPER + '" opacity=".72"/>' + pbub(320, 540, (u - 0.2) / 0.5, loop);
});
// 12: thermal runaway: الحرارة بتجري لوحدها
shot(12, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var v = Math.min(1, 0.55 + u * 0.12);
  return cellBg(t, { heat: 1, melt: 1, short: 1 }) + nb("thermal runaway", 320, 960, (u - 0.2) / 0.5, 24);
});
// 13: البطارية تنفخ، وتطلّع دخان، وتولّع
shot(13, camMove([320, 500, 1.0], [320, 480, 0.9]), function (u, d, t) {
  var sw = ease((u - 0.2) / 1.2), fi = ease((u - 1.8) / 0.8);
  return cellBg(t, { heat: 1, melt: 1, short: 1, swell: sw, fire: fi });
});
// 14: التعليمات: ما تحطش الموبايل تحت المخدة وهو بيشحن
shot(14, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + pbub(320, 420, (u - 0.1) / 0.5, card(-230, -230, 460, 400, "#fbf8f0") + T("تعليمات الأمان", 0, -170, 34, INK, 900) + line(-190, -140, 190, -140, INK, 2) +
    R(-190, -110, 380, 14, "#e4ddcc", 0, 7) + R(-190, -80, 300, 14, "#e4ddcc", 0, 7) +
    T("ما تحطش الموبايل تحت", 0, -14, 30, ORANGE, 900) + T("المخدة وهو بيشحن", 0, 30, 30, ORANGE, 900) +
    '<path d="M-170 48 L' + f(-170 + 340 * ease((u - 2.6) / 0.8)) + ' 48" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>' +
    R(-190, 80, 340, 14, "#e4ddcc", 0, 7) + R(-190, 110, 260, 14, "#e4ddcc", 0, 7));
  s += tag("أبل", 190, 170, (u - 0.6) / 0.4, INK, 26) + tag("سامسونج", 450, 170, (u - 1.2) / 0.4, BLUE, 26);
  s += noSign(320, 800, (u - (d - 2.4)) / 0.5, t, pillowS(0, 20, 170, 80) + G(0, -26, 1, R(-50, -6, 100, 12, "#2c2c30", 2, 4)) + cableD([[50, -20], [90, 30], [110, 80]]));
  return s;
});
// 15: الإشعارات والنور بيصحّوا مخك
shot(15, camMove([260, 620, 1.35], [220, 600, 1.55]), function (u, d, t) {
  var fl = (Math.floor(t * 1.6) % 3 === 0) ? 1 : 0, s = room(t, { cable: false });
  s += op(fl, '<ellipse cx="' + PH[0] + '" cy="' + (PH[1] - 20) + '" rx="120" ry="70" fill="url(#glowW)"/>');
  s += bell(300, 540, 0.9, t, (u - 0.4) / 0.4) + bell(240, 500, 0.7, t + 1, (u - 0.9) / 0.4);
  s += inset(150, 440, 85, brainS(0, 0, 1, 0.6 + 0.4 * fl), (u - 1.8) / 0.5);
  return s;
});
// 16: النور الأزرق بيقلل الميلاتونين
shot(16, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.2), s = paper();
  s += '<ellipse cx="200" cy="520" rx="200" ry="260" fill="' + BLUEL + '" opacity="' + f(0.18 + 0.05 * Math.sin(t * 4)) + '"/>';
  s += phoneFace(200, 520, 1.0, t, { scr: "#3d7fd0" }) + arrows(t, 290, 520, 390, 520, 3, BLUEL, 120);
  s += R(440, 300, 110, 460, "#f8f2e4", 2.6, 20) + R(452, 312 + 436 * k * 0.8, 86, 436 * (1 - k * 0.8), "#8a7fc4", 2, 14) + '<rect x="452" y="' + f(312 + 436 * k * 0.8) + '" width="86" height="' + f(436 * (1 - k * 0.8)) + '" fill="url(#hatch)"/>';
  s += G(495, 250, 1.4, '<path d="M4 -14 A14 14 0 1 0 12 10 A11 11 0 1 1 4 -14 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="1.6"/>') + T("ميلاتونين", 495, 820, 28, "#6a5fa4", 900) + op(k, arrow(600, 400, 600, 680, ORANGE, 5, k));
  return s;
});
// 17: الإشعاع؟ يُحتمل… بس مفيش دليل أكيد
shot(17, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + phoneFace(320, 600, 0.9, t, { pct: 50 });
  for (var i = 0; i < 4; i++) { var p = (t * 0.5 + i / 4) % 1; s += op((1 - p) * 0.8, '<circle cx="320" cy="600" r="' + f(140 + p * 200) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 10"/>'); }
  s += qMark(320, 270, (u - 0.2) / 0.4, t, 0.8);
  s += tag("يُحتمل", 170, 880, (u - 2.0) / 0.4, ORANGE, 30) + tag("مفيش دليل أكيد", 430, 960, (u - (d - 2.8)) / 0.4, BLUE, 28);
  return s;
});
// 18: حط الموبايل على ترابيزة بعيد عن راسك
shot(18, camMove([330, 620, 1.05], [520, 640, 1.05]), function (u, d, t) {
  var mv = ease((u - 0.8) / 2.0);
  return room(t, { move: mv }) + check(715, 600, (u - (d - 1.0)) / 0.4, 0.8);
});
// 19: وضع الطيران أو عدم الإزعاج
shot(19, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  return paper() + phoneModes(320, 540, 1.6, t, u > 0.8, u > 1.6) + op(ease((u - 0.8) / 0.3), T("وضع الطيران", 320, 280, 30, BLUE, 900)) + op(ease((u - 1.6) / 0.3), T("عدم الإزعاج", 320, 840, 30, BLUE, 900)) + zzz(470, 400, t, ease((u - 1.8) / 0.4));
});
// 20: ٢٠١٤، بنت ١٣ سنة في تكساس صحيت على ريحة حريق
shot(20, camMove([300, 620, 1.1], [170, 620, 1.5]), function (u, d, t) {
  var sm = ease((u - 2.6) / 1.0);
  return room(t, { phone: "under", girl: 1, hot: 0.7 }) + smoke(150, 600, t, sm, 6) + tag("٢٠١٤", 120, 380, (u - 0.2) / 0.4, BLUE, 30) + tag("تكساس", 330, 380, (u - 1.2) / 0.4, OLIVE, 28) + nb("١٣ سنة", 230, 460, (u - 1.8) / 0.4, 20);
});
// 21: الموبايل ساح والمخدة اتحرقت
shot(21, camMove([320, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + pillowS(320, 620, 520, 260);
  s += '<ellipse cx="320" cy="600" rx="' + f(80 + 60 * ease((u - 0.2) / 1.2)) + '" ry="' + f(40 + 30 * ease((u - 0.2) / 1.2)) + '" fill="' + BURN + '" stroke="#6b4a2a" stroke-width="6" opacity=".9"/>';
  s += melted(320, 590, 1.0, t) + smoke(320, 560, t, 0.8, 5);
  return s + label(250, 590, 120, 380, "ساح", ORANGE, ease((u - 0.8) / 0.6)) + label(430, 650, 520, 860, "اتحرقت", ORANGE, ease((u - 1.8) / 0.6));
});
// 22: مشهد المتابعة: لايك وتابعنا
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
