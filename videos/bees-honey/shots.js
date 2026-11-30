// النحل بيعمل العسل إزاي: مشهد لكل سطر (0 لـ21)، بنفس ستايل فيديو الرافعة (ورق كريمي، خط غامق، تظليل، ألوان هادية).
// العالم 640×1022، والكاميرا [x, y, zoom] والنص هو (320, 511).
var GY = 830;
var BEEY = "#e0a83a", BEED = "#3d3128", THX = "#7a5a36", HONEY = "#d99a2b", HONEYD = "#b06f1c", NECT = "#efe0a8", WAXC = "#efd9a0", WAXS = "#b08a44", WATER = "#7fa6c4", LEAF = "#7d8f4a", PET = ["#e7a3a0", "#f1ece0", "#b9a3d6", "#f0c86a"];
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + '">' + inner + '</g>'; }

// ── النحلة (من الجنب، وشها يمين): o = {flip, ws سرعة الجناح, tongue: {dx,dy}, crop: مستوى معدة العسل 0..1, gut, wax, rot, fan} ──
function bee(x, y, s, t, o) {
  o = o || {}; s = s || 1; var fl = o.flip ? -1 : 1, id = "bc" + (++CLIPN);
  var wa = o.still ? 0.3 : (Math.sin(t * (o.ws || 75) + x) * 0.5 + 0.5);
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * fl) + ' ' + f(s) + ') rotate(' + f(o.rot || 0) + ')">';
  g += '<path d="M0 10 l-7 14 M9 11 l0 16 M17 10 l7 14" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-44 6 l-9 2 l9 3 z" fill="' + INK + '"/>';
  g += '<clipPath id="' + id + '"><ellipse cx="-20" cy="5" rx="25" ry="16"/></clipPath>';
  g += '<ellipse cx="-20" cy="5" rx="25" ry="16" fill="' + BEEY + '"/><g clip-path="url(#' + id + ')"><rect x="-37" y="-15" width="7" height="40" fill="' + BEED + '"/><rect x="-25" y="-15" width="7" height="40" fill="' + BEED + '"/><rect x="-13" y="-15" width="6" height="40" fill="' + BEED + '"/><ellipse cx="-20" cy="5" rx="25" ry="16" fill="url(#hatch)"/></g>';
  g += E(-20, 5, 25, 16, "none", 2.2);
  if (o.crop != null) {   // قطاع: معدة العسل (وممكن معدة الأكل)
    var cid = "cr" + (++CLIPN), lv = clamp(o.crop);
    if (o.gut) g += '<path d="M-14 9 C-22 18 -30 2 -38 8" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-14 9 C-22 18 -30 2 -38 8" stroke="#c99a7a" stroke-width="3.6" fill="none" stroke-linecap="round"/>' + E(-15, 8, 5, 4, "#c99a7a", 1.2);
    g += '<path d="M5 2 Q-2 2 -4 3" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
    g += '<clipPath id="' + cid + '"><circle cx="-7" cy="2" r="7.5"/></clipPath><circle cx="-7" cy="2" r="7.5" fill="' + BONE + '"/><g clip-path="url(#' + cid + ')"><rect x="-15" y="' + f(9.5 - 15 * lv) + '" width="16" height="16" fill="' + HONEY + '"/></g><circle cx="-7" cy="2" r="7.5" fill="none" stroke="' + INK + '" stroke-width="1.4"/>';
  }
  if (o.wax) for (var w = 0; w < 3; w++) { var k = clamp(o.wax * 3 - w); if (k > 0) g += '<path d="M' + f(-30 + w * 9) + ' ' + f(19 + 5 * k) + ' l6 -3 l5 3 l-2 4 l-7 0 z" fill="#fbf5dc" stroke="' + INK + '" stroke-width="0.9" opacity="' + f(k) + '"/>'; }
  g += circle(6, 0, 12, THX, true, 2);
  if (o.tongue) g += '<path d="M31 10 l' + f(o.tongue.dx) + ' ' + f(o.tongue.dy) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><path d="M31 10 l' + f(o.tongue.dx) + ' ' + f(o.tongue.dy) + '" stroke="#a4653a" stroke-width="1.8" stroke-linecap="round"/>';
  g += circle(24, 4, 10, BEED, false, 2) + E(25, 1, 4, 6, "#5c4a3a", 1) + '<circle cx="26.5" cy="-1.5" r="1.4" fill="#fff" opacity=".8"/>';
  g += '<path d="M27 -4 q4 -12 13 -15 M23 -5 q1 -12 8 -17" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  var a1 = -12 - wa * 55, a2 = -2 - wa * 45; if (o.gut) { a1 = -78; a2 = -66; }
  if (o.gut) return g + '</g>';
  g += '<g transform="rotate(' + f(a2) + ' 2 -8)">' + E(-12, -14, 20, 8, "#dfe8ee", 1.2, ' opacity=".75"') + '</g>';
  g += '<g transform="rotate(' + f(a1) + ' 4 -9)">' + E(-14, -18, 24, 9, "#eef3f5", 1.4, ' opacity=".85"') + '</g>';
  return g + '</g>';
}
// وردة من قدام: (x, y) نص الوردة، open من 0 لـ1، col لون، nectar لمعة الرحيق
function flower(x, y, s, t, o) {
  o = o || {}; var op = o.open == null ? 1 : o.open, col = o.col || PET[0], n = o.n || 7, sw = Math.sin(t * 1.3 + x * 0.05) * 4, g = "";
  if (o.stem !== false) g += '<path d="M0 0 C4 40 -6 80 0 ' + f(o.stem || 120) + '" stroke="' + INK + '" stroke-width="6" fill="none"/><path d="M0 0 C4 40 -6 80 0 ' + f(o.stem || 120) + '" stroke="' + LEAF + '" stroke-width="3.4" fill="none"/>' + '<path d="M1 70 q24 -18 38 -6 q-18 16 -38 6 z" fill="' + LEAF + '" stroke="' + INK + '" stroke-width="1.6"/>';
  var p = "";
  for (var i = 0; i < n; i++) { var a = i / n * 360; p += '<g transform="rotate(' + f(a) + ')"><ellipse cx="0" cy="' + f(-17 * op - 4) + '" rx="' + f(9 * (0.4 + 0.6 * op)) + '" ry="' + f(16 * op + 3) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/></g>'; }
  g += '<g transform="rotate(' + f(sw) + ')">' + p + circle(0, 0, 9, "#e3b23c", true, 1.8);
  if (o.nectar) g += '<circle r="' + f(10 + Math.sin(t * 4) * 2) + '" fill="url(#glowO)" opacity=".8"/><path d="M0 -5 q4 5 0 8 q-4 -3 0 -8 z" fill="' + NECT + '" stroke="' + INK + '" stroke-width="0.9"/>';
  g += '</g>';
  return G(x, y, s, g);
}
// برطمان عسل: (x قاعدته في النص، yB تحته)
function jar(x, yB, s, t, o) {
  o = o || {}; var lv = o.level == null ? 0.85 : o.level, id = "jr" + (++CLIPN), g = "";
  g += '<clipPath id="' + id + '"><rect x="-55" y="-130" width="110" height="130" rx="18"/></clipPath>';
  g += '<rect x="-55" y="-130" width="110" height="130" rx="18" fill="#f3efe4"/><g clip-path="url(#' + id + ')"><rect x="-60" y="' + f(-130 * lv) + '" width="120" height="140" fill="' + HONEY + '"/><rect x="-60" y="' + f(-130 * lv) + '" width="120" height="140" fill="url(#hatch)"/><path d="M-60 ' + f(-130 * lv) + ' q30 ' + f(Math.sin(t * 2) * 4) + ' 60 0 t60 0" stroke="' + HONEYD + '" stroke-width="2" fill="none"/></g>';
  g += '<rect x="-55" y="-130" width="110" height="130" rx="18" fill="none" stroke="' + INK + '" stroke-width="2.4"/><path d="M-40 -112 v70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>';
  g += R(-46, -150, 92, 22, o.lid || TERRA, 2.2, 4) + '<rect x="-46" y="-150" width="92" height="22" fill="url(#hatch)"/>';
  if (o.tag) g += R(-34, -84, 68, 36, BONE, 1.6, 3) + T(o.tag, 0, -58, 19, INK, 800);
  return G(x, yB, s, g);
}
// معلقة: (x,y) نص الطبق، ang زاوية، honey مالية
function spoon(x, y, s, ang, honey) { return G(x, y, s, R(18, -5, 120, 10, "#b9bcc0", 1.8, 5) + E(0, 0, 26, 17, "#cfd2d4", 2.2) + (honey ? E(0, 1, 19 * honey, 11 * honey, HONEY, 1.2) : ""), ang); }
// عين سداسية (رأسها لفوق)
function hexD(cx, cy, r) { var d = ""; for (var i = 0; i < 6; i++) { var a = (60 * i - 90) * Math.PI / 180; d += (i ? " L" : "M") + f(cx + r * Math.cos(a)) + " " + f(cy + r * Math.sin(a)); } return d + " Z"; }
// قرص شمع: x0,y0 أول عين، r نص قطرها، st(i,j) بترجع {fill, a شفافية، cap}
function comb(x0, y0, r, cols, rows, st) {
  var s = "", w = Math.sqrt(3) * r;
  for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
    var cx = x0 + i * w + (j % 2 ? w / 2 : 0), cy = y0 + j * r * 1.5, c = st ? st(i, j, cx, cy) : null;
    s += '<path d="' + hexD(cx, cy, r) + '" fill="' + WAXC + '" stroke="' + WAXS + '" stroke-width="' + f(r * 0.14) + '" stroke-linejoin="round"/>';
    s += '<path d="' + hexD(cx, cy, r * 0.8) + '" fill="#e2c27e" stroke="' + INK + '" stroke-width="1.1"/>';
    if (c && c.fill) s += '<path d="' + hexD(cx, cy, r * 0.8) + '" fill="' + c.fill + '" opacity="' + f(c.a == null ? 1 : c.a) + '"/><path d="' + hexD(cx, cy, r * 0.8) + '" fill="url(#hatch)" opacity="' + f(c.a == null ? 1 : c.a) + '"/>';
    if (c && c.cap) s += '<g opacity="' + f(c.cap) + '"><path d="' + hexD(cx, cy, r * 0.8) + '" fill="#f7ecc6" stroke="' + INK + '" stroke-width="1.1"/><path d="M' + f(cx - r * 0.35) + ' ' + f(cy - r * 0.1) + ' q' + f(r * 0.35) + ' ' + f(-r * 0.3) + ' ' + f(r * 0.7) + ' 0" stroke="#d8c08a" stroke-width="2" fill="none"/></g>';
    if (c && c.shine) s += '<path d="M' + f(cx - r * 0.3) + ' ' + f(cy - r * 0.35) + ' l' + f(r * 0.2) + ' ' + f(-r * 0.1) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
  }
  return s;
}
function combXY(x0, y0, r, i, j) { var w = Math.sqrt(3) * r; return [x0 + i * w + (j % 2 ? w / 2 : 0), y0 + j * r * 1.5]; }
function mixC(a, b, k) { var p = function (h, i) { return parseInt(h.substr(1 + i * 2, 2), 16); }, o = "#"; for (var i = 0; i < 3; i++) { var v = Math.round(lerp(p(a, i), p(b, i), clamp(k))); o += (v < 16 ? "0" : "") + v.toString(16); } return o; }
// نقطة رحيق/عسل
function drop(x, y, r, col) { return '<path d="M' + f(x) + ' ' + f(y - r * 1.6) + ' C' + f(x + r * 0.3) + ' ' + f(y - r * 0.9) + ' ' + f(x + r) + ' ' + f(y - r * 0.4) + ' ' + f(x + r) + ' ' + f(y + r * 0.2) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x - r) + ' ' + f(y + r * 0.2) + ' C' + f(x - r) + ' ' + f(y - r * 0.4) + ' ' + f(x - r * 0.3) + ' ' + f(y - r * 0.9) + ' ' + f(x) + ' ' + f(y - r * 1.6) + ' Z" fill="' + (col || NECT) + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
// خلية خشب (صندوق) من برا: x شمال، yB تحت
function hiveBox(x, yB, w, t, o) {
  o = o || {}; var s = "", h = 92;
  for (var k = 0; k < 3; k++) { var y = yB - (k + 1) * h; s += R(x, y, w, h, k % 2 ? "#d9b27a" : "#cfa56c", 2.2) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + h + '" fill="url(#hatch)"/>' + R(x + w * 0.38, y + 30, w * 0.24, 12, "#a87d48", 1.4, 6); }
  s += R(x - 14, yB - 3 * h - 22, w + 28, 22, o.snow ? "#f4f6f7" : TERRA, 2.2, 3);
  s += R(x + w * 0.25, yB - 14, w * 0.5, 10, BEED, 1.4, 2) + R(x + w * 0.15, yB - 4, w * 0.7, 8, "#a87d48", 1.6, 1);
  return s;
}
function grass(y, t) { var s = '<rect x="-600" y="' + y + '" width="1840" height="900" fill="#d7d3a8"/><rect x="-600" y="' + y + '" width="1840" height="900" fill="url(#soilDots)" opacity=".6"/><path d="M-600 ' + y + ' H1840" stroke="' + INK + '" stroke-width="3"/>'; for (var i = 0; i < 70; i++) { var gx = -560 + i * 34 + hash(i) * 14, sw = Math.sin(t * 1.5 + i) * 3; s += '<path d="M' + f(gx) + ' ' + y + ' q' + f(2 + sw) + ' -12 ' + f(5 + sw) + ' -20 M' + f(gx + 8) + ' ' + y + ' q' + f(-2 + sw) + ' -9 ' + f(-4 + sw) + ' -15" stroke="' + LEAF + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; } return s; }
function gardenBg(t) { return paper() + grass(GY, t); }
// بوكس ورقي بكلام (بدل numBox لما الكلام عربي)
function tag(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')">' + pill(text, 0, 0, true, sz || 22) + '</g>'; }
// مقياس ميّة رأسي: pct من 0 لـ100
function meter(x, y, h, pct, t) {
  var id = "mt" + (++CLIPN), lv = h * pct / 100, s = '<clipPath id="' + id + '"><rect x="' + f(x - 22) + '" y="' + f(y) + '" width="44" height="' + f(h) + '" rx="22"/></clipPath>';
  s += R(x - 22, y, 44, h, BONE, 2.4, 22) + '<g clip-path="url(#' + id + ')"><rect x="' + f(x - 22) + '" y="' + f(y + h - lv) + '" width="44" height="' + f(lv + 4) + '" fill="' + WATER + '"/><rect x="' + f(x - 22) + '" y="' + f(y + h - lv) + '" width="44" height="' + f(lv + 4) + '" fill="url(#hatch)"/><path d="M' + f(x - 22) + ' ' + f(y + h - lv) + ' q11 ' + f(Math.sin(t * 4) * 3) + ' 22 0 t22 0" stroke="#4f7a99" stroke-width="2" fill="none"/></g>' + R(x - 22, y, 44, h, "none", 2.4, 22);
  for (var i = 1; i < 10; i++) s += '<path d="M' + f(x + 22) + ' ' + f(y + h - h * i / 10) + ' h' + (i % 5 ? 7 : 13) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return s + T(ar(Math.round(pct)) + "٪", x, y - 18, 34, BLUE, 900) + T("ميّة", x, y + h + 40, 26, INK, 800);
}
// بخار طالع
function vapor(t, x, y, h, n, col) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.5 + hash(i)) % 1, xx = x + (hash(i + 5) - 0.5) * 60, yy = y - p * h; s += '<path d="M' + f(xx) + ' ' + f(yy) + ' q8 -14 0 -28 q-8 -14 0 -28" stroke="' + (col || "#5f87a6") + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(Math.sin(p * Math.PI)) + '"/>'; } return s; }
// جزيء سكر: حلقة سداسية
function ring6(x, y, r, col) { return shape(hexD(x, y, r).replace(/M/, "M"), col || "#f6e7b8", true, 2.4) + T("O", x, y - r - 6, 18, INK, 700); }
function enzyme(x, y, s, t) { var m = 18 + Math.abs(Math.sin(t * 8)) * 22; return G(x, y, s, '<path d="M0 0 L' + f(26 * Math.cos(m * Math.PI / 180)) + ' ' + f(-26 * Math.sin(m * Math.PI / 180)) + ' A26 26 0 1 0 ' + f(26 * Math.cos(m * Math.PI / 180)) + ' ' + f(26 * Math.sin(m * Math.PI / 180)) + ' Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2"/><path d="M0 0 L' + f(26 * Math.cos(m * Math.PI / 180)) + ' ' + f(-26 * Math.sin(m * Math.PI / 180)) + ' A26 26 0 1 0 ' + f(26 * Math.cos(m * Math.PI / 180)) + ' ' + f(26 * Math.sin(m * Math.PI / 180)) + ' Z" fill="url(#hatch)"/>'); }
function snow(t, n) { var s = ""; for (var i = 0; i < n; i++) { var x = -100 + hash(i) * 840 + Math.sin(t + i) * 12, y = ((hash(i + 3) * 1100 + t * (40 + hash(i + 8) * 40)) % 1100) - 60; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(2.5 + hash(i + 1) * 3) + '" fill="#fff" stroke="#9aa6ad" stroke-width=".8"/>'; } return s; }
// نحلة طايرة في دايرة/تمانية
function buzz(cx, cy, rx, ry, t, s, sp) { var a = t * (sp || 1.6), x = cx + Math.cos(a) * rx, y = cy + Math.sin(a * 2) * ry; return bee(x, y, s || 1, t, { flip: Math.sin(a) > 0 }); }

// 0: معلقة العسل على الفطار
shot(0, camMove([320, 560, 1.02], [300, 560, 1.14]), function (u, d, t) {
  var s = paper() + R(-600, 700, 1840, 400, "#c9a476", 0) + '<rect x="-600" y="700" width="1840" height="400" fill="url(#hatch)"/><path d="M-600 700 H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += E(250, 712, 150, 30, BONE, 2.4) + E(250, 706, 118, 20, "#f8f4ea", 1.6) + R(170, 672, 160, 34, "#e3b46e", 2, 10) + '<rect x="170" y="672" width="160" height="34" rx="10" fill="url(#hatch)"/>';
  var sw = Math.sin(t * 2) * 5, hl = 0.5 + 0.5 * Math.sin(t * 1.2);
  s += '<path d="M' + f(244 + sw) + ' 552 C' + f(248 + sw) + ' 600 ' + f(250 - sw) + ' 630 252 672" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M' + f(244 + sw) + ' 552 C' + f(248 + sw) + ' 600 ' + f(250 - sw) + ' 630 252 672" stroke="' + HONEY + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  s += E(252, 672, 30, 7, HONEY, 1.6) + spoon(240, 540, 1.5, -18, 0.9);
  s += jar(470, 708, 1.25, t, { level: 0.75, tag: "عسل" });
  s += buzz(470, 300, 100, 50, t, 1.4);
  return s + label(230, 540, 130, 330, "معلقة العسل", TERRA, ease((u - 0.6) / 0.8), 24);
});
// 1: طب إزاي؟
shot(1, camPush(320, 520, 1.05, 1.15), function (u, d, t) {
  var s = paper() + jar(320, 760, 1.9, t, { level: 0.8, tag: "عسل" }) + buzz(320, 360, 200, 50, t, 1.3, 2.4);
  return s + '<g transform="translate(320 350) scale(' + f(pop(u * 1.6)) + ')">' + circle(0, 0, 70, "#f6f0e2", false, 3) + T("؟", 0, 38, 108, TERRA, 900) + '</g>';
});
// 2: الرحيق: ميّة مسكّرة الوردة بتطلعها
shot(2, camPush(320, 520, 1.0, 1.12), function (u, d, t) {
  var s = gardenBg(t) + flower(320, 470, 3.2, t, { open: ease(u / 1.2), col: PET[0], stem: 110, nectar: u > 0.8 });
  s += flower(90, 620, 1.4, t, { col: PET[2], stem: 150 }) + flower(560, 650, 1.3, t, { col: PET[1], stem: 130 });
  var bx = lerp(760, 520, ease((u - 1.4) / 2)), by = 250 + Math.sin(t * 3) * 12;
  s += bee(bx, by, 1.6, t, { flip: true }) + bee(bx + 120, by + 90, 1.2, t, { flip: true });
  s += label(320, 470, 130, 300, "رحيق", TERRA, ease((u - 1) / 0.8), 26);
  return s + tag("ميّة + سكر", 320, 830, (u - 2.0) / 0.5, 24);
});
// 3: اللسان زي الشفاطة جوه الوردة
shot(3, camPush(320, 500, 1.0, 1.14), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), s = gardenBg(t) + flower(300, 600, 3.8, t, { col: PET[3], stem: 80, nectar: true });
  s += bee(392, 430, 3.2, t, { flip: true, tongue: { dx: 2, dy: 47 * k }, ws: 60 });
  if (k > 0.9) for (var i = 0; i < 4; i++) { var p = (t * 0.9 + i / 4) % 1; s += circle(lerp(292, 293, p), lerp(590, 470, p), 5, NECT, false, 1.2); }
  return s + label(292, 520, 120, 360, "لسان زي الشفاطة", TERRA, ease((u - 1.2) / 0.8), 22);
});
// 4: معدة العسل غير معدة الأكل
shot(4, camPush(300, 500, 1.0, 1.08), function (u, d, t) {
  var s = paper(), lv = clamp((u - 0.4) / 2.5);
  s += bee(360, 520, 5.6, t, { crop: lv, gut: true, ws: 18 });
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += circle(lerp(500, 330, p), lerp(560, 532, p), 6, HONEY, false, 1.2); }
  s += label(321, 531, 200, 300, "معدة العسل", TERRA, ease((u - 0.6) / 0.8), 24);
  return s + label(258, 560, 170, 780, "معدة الأكل", BLUE, ease((u - 2.4) / 0.8), 24);
});
// 5: من خمسين لمية وردة في الطلعة
shot(5, camPan(320, 860, 560, 1.0), function (u, d, t) {
  var s = gardenBg(t), k = ease(u / d);
  for (var i = 0; i < 9; i++) s += flower(40 + i * 140, 700 + hash(i) * 40, 1.6, t, { col: PET[i % 4], stem: 130 });
  var bx = lerp(40, 1160, k), by = 600 - Math.abs(Math.sin(k * Math.PI * 8)) * 140;
  s += bee(bx, by, 1.7, t, { crop: k });
  var n = Math.round(lerp(0, 100, clamp(u / (d * 0.9))));
  return s + numBox(ar(n), bx, 300, 1, 26) + T("وردة", bx, 370, 30, INK, 800);
});
// 6: الإنزيمات بتكسّر السكر
shot(6, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var s = paper() + '<circle cx="320" cy="500" r="270" fill="' + NECT + '" stroke="' + INK + '" stroke-width="3"/><circle cx="320" cy="500" r="270" fill="url(#hatch)"/>';
  var sp = ease((u - 1.6) / 1.2) * 70, b = Math.sin(t * 2) * 6;
  s += ring6(260 - sp, 470 + b, 52) + ring6(380 + sp, 470 - b, 52);
  if (sp < 20) s += '<path d="M305 470 H335" stroke="' + INK + '" stroke-width="4"/>';
  else s += crossMark(320, 470, 0.4, 1);
  s += enzyme(lerp(80, 300, ease(u / 1.4)), 610, 1.3, t) + enzyme(lerp(560, 360, ease(u / 1.6)), 360, 1.1, t);
  s += T(u < 1.8 ? "سكر الرحيق" : "سكريات أبسط", 320, 700, 34, u < 1.8 ? INK : TERRA, 900);
  return s + label(lerp(80, 300, ease(u / 1.4)) - 10, 610, 120, 860, "إنزيمات", OLIVE, ease((u - 0.4) / 0.8), 24);
});
// 7: من بق لبق
shot(7, camMove([330, 600, 1.05], [380, 600, 1.25]), function (u, d, t) {
  var s = paper() + hiveBox(70, GY, 200, t) + R(-600, GY, 1840, 300, "#c9a476", 2.4);
  var fx = lerp(820, 470, ease(u / 1.4)), p = clamp((u - 1.8) / 1.5);
  s += bee(320, 600, 2.2, t, { ws: 40 }) + bee(fx, 600 + (u < 1.4 ? Math.sin(t * 4) * 20 : 0), 2.2, t, { flip: true });
  if (u > 1.5) s += drop(lerp(408, 384, p), 622, 9, NECT);
  return s + tag("من بق لبق", 395, 440, (u - 1.8) / 0.5, 24);
});
// 8: كل نحلة تضيف إنزيمات وتسلّم لغيرها
shot(8, camPush(320, 540, 1.0, 1.08), function (u, d, t) {
  var s = paper() + comb(-40, 720, 52, 9, 5, null);
  var xs = [100, 240, 380, 520], ph = (u / d) * 3, k = Math.floor(ph), q = ph - k;
  for (var i = 0; i < 4; i++) s += bee(xs[i], 560, 1.6, t, { flip: i % 2 === 1, ws: 30 });
  var a = Math.min(k, 2), dx = lerp(xs[a] + 50, xs[a + 1] - 50, ease(q)), col = mixC(NECT, HONEY, ph / 3);
  s += drop(dx, 572, 10, col);
  for (var j = 0; j < 5; j++) { var e = (t * 1.2 + j / 5) % 1; s += circle(dx + Math.cos(j * 1.3 + t) * 24, 572 - e * 50, 3.5, OLIVE, false, 1); }
  return s + tag("× " + ar(Math.min(3, k + 1)), 320, 380, 1, 26);
});
// 9: سبعين في المية ميّة
shot(9, camPush(300, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper() + drop(250, 560, 150, NECT) + '<path d="M210 460 q-30 40 -20 100" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>';
  for (var i = 0; i < 20; i++) { var x = 175 + (i % 5) * 38 + Math.sin(t * 2 + i) * 4, y = 470 + Math.floor(i / 5) * 48 + Math.cos(t * 2 + i) * 4; s += circle(x, y, 9, i < 14 ? WATER : HONEY, false, 1.4); }
  s += meter(520, 360, 360, lerp(0, 70, ease((u - 0.5) / 1.6)), t);
  return s + label(185, 520, 110, 300, "ميّة", BLUE, ease((u - 1.2) / 0.8), 24);
});
// 10: بيفرده طبقة رفيعة في العيون السداسية
shot(10, camMove([320, 520, 1.0], [340, 540, 1.12]), function (u, d, t) {
  var x0 = -30, y0 = 260, r = 56, s = paper();
  s += comb(x0, y0, r, 8, 9, function (i, j) { var o = (i + j * 8) / 40; var k = clamp((u - 0.2 - o * 2.4) / 0.5); return k > 0 ? { fill: NECT, a: k * 0.75, shine: k > 0.9 } : null; });
  var c = combXY(x0, y0, r, 3, 4);
  s += bee(c[0] + 60, c[1] - 30, 2, t, { rot: 30, ws: 40 }) + bee(c[0] + 230, c[1] + 150, 1.9, t, { flip: true, rot: -20, ws: 40 });
  return s + label(c[0] - 97, c[1] + 84, 560, 110, "عيون شمع سداسية", TERRA, ease((u - 0.8) / 0.8), 24);
});
// 11: بيرفرف أكتر من ميتين مرة في الثانية
shot(11, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var s = paper() + comb(-30, 640, 52, 8, 6, function () { return { fill: NECT, a: 0.75 }; });
  for (var i = 0; i < 3; i++) s += bee(130 + i * 180, 520 + Math.sin(t * 3 + i) * 4, 1.9, t, { ws: 140 + i * 7, flip: i === 1 });
  s += arrows(t, -40, 610, 700, 610, 5, BLUE, 70);
  return s + numBox("+٢٠٠", 320, 260, (u - 0.6) / 0.5, 30) + T("مرة في الثانية", 320, 350, 30, INK, 800);
});
// 12: الميّة بتتبخّر لحد أقل من عشرين في المية
shot(12, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var k = ease((u - 0.2) / (d * 0.75)), s = paper() + comb(-30, 560, 52, 7, 7, function () { return { fill: mixC(NECT, HONEY, k * 0.5), a: 0.8 }; });
  for (var i = 0; i < 5; i++) s += vapor(t + i * 0.4, 40 + i * 80, 540, 260, 3);
  s += meter(540, 280, 380, lerp(70, 18, k), t);
  return s + tag("أقل من ٢٠٪", 210, 300, (u - d * 0.7) / 0.4, 26);
});
// 13: بقى عسل تقيل
shot(13, camPush(320, 520, 1.05, 1.18), function (u, d, t) {
  var k = ease(u / 1.2), s = paper() + comb(-30, 260, 60, 7, 8, function () { return { fill: mixC(mixC(NECT, HONEY, 0.5), HONEYD, k), a: 0.92, shine: true }; });
  var c = combXY(-30, 260, 60, 3, 4), dl = 20 + ease((u - 0.6) / 1.8) * 120;
  s += '<path d="M' + f(c[0] - 14) + ' ' + f(c[1] + 40) + ' q4 ' + f(dl * 0.7) + ' 14 ' + f(dl) + ' q10 -' + f(dl * 0.3) + ' 14 -' + f(dl) + ' z" fill="' + HONEYD + '" stroke="' + INK + '" stroke-width="1.8"/>' + circle(c[0], c[1] + 40 + dl + 8, 12, HONEYD, false, 1.8);
  return s + label(c[0] + 30, c[1] + 20, 520, 160, "عسل تقيل", TERRA, ease((u - 0.8) / 0.7), 26);
});
// 14: غطا من الشمع من غدد بطنها
shot(14, camMove([320, 500, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var x0 = -30, y0 = 620, r = 52, n = Math.floor(clamp((u - 1.0) / (d - 1.4)) * 16), s = paper();
  s += comb(x0, y0, r, 8, 6, function (i, j) { var o = j * 8 + i; return { fill: HONEYD, a: 0.9, cap: o < n ? 1 : 0 }; });
  s += bee(330, 360, 3.6, t, { wax: clamp(u / 1.2), ws: 30 });
  var c = combXY(x0, y0, r, 1, 0);
  s += label(260, 440, 120, 260, "غدد الشمع", OLIVE, ease((u - 0.5) / 0.8), 24);
  return s + label(c[0], c[1], 560, 560, "غطا شمع", TERRA, ease((u - 2.0) / 0.8), 24);
});
// 15: أكل للخلية طول الشتا
shot(15, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfd8dd"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".4"/>' + R(-600, GY, 1840, 400, "#f4f6f7", 0) + '<path d="M-600 ' + GY + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += hiveBox(140, GY, 360, t, { snow: true });
  var win = '<rect x="-130" y="-110" width="260" height="220" fill="' + WAXC + '"/>' + comb(-150, -90, 34, 6, 7, function () { return { fill: HONEYD, a: 0.9, cap: 1 }; });
  for (var i = 0; i < 6; i++) win += bee(-40 + (i % 3) * 40 + Math.sin(t + i) * 3, 40 + Math.floor(i / 3) * 26, 0.6, t, { ws: 8, flip: i % 2 });
  s += inset(320, 600, 125, win, (u - 0.3) / 0.6) + snow(t, 40);
  return s + label(250, 520, 120, 260, "أكل الشتا", TERRA, ease((u - 1.0) / 0.8), 26);
});
// 16: نص كيلو = اتنين مليون وردة
shot(16, camMove([320, 520, 1.15], [320, 520, 0.92]), function (u, d, t) {
  var s = paper() + jar(320, 640, 1.8, t, { level: 0.85, tag: "½ كيلو" }), k = ease(u / (d * 0.85));
  for (var i = 0; i < 120; i++) { var gx = -120 + (i % 12) * 76 + (Math.floor(i / 12) % 2) * 38, gy = 40 + Math.floor(i / 12) * 100; if (Math.abs(gx - 320) < 130 && gy > 320 && gy < 680) continue; var a = clamp((k - hash(i) * 0.85) / 0.15); if (a > 0) s += flower(gx, gy, 0.9 * pop(a), t, { col: PET[i % 4], stem: false }); }
  return s + numBox("٢,٠٠٠,٠٠٠", 320, 820, (u - d * 0.55) / 0.5, 30) + T("وردة", 320, 900, 32, INK, 800);
});
// 17: تسعين ألف كيلو، أكتر من مرتين حوالين الأرض
shot(17, camPush(320, 500, 0.95, 1.05), function (u, d, t) {
  var s = paper() + globe(320, 500, 170, t), k = clamp(u / (d * 0.9)), pa = k * Math.PI * 4, path = "";
  for (var a = 0; a <= pa; a += 0.08) path += (a ? " L" : "M") + f(320 + Math.cos(a) * 250) + " " + f(500 + Math.sin(a) * 90 + Math.cos(a) * -30);
  s += '<path d="' + path + '" stroke="' + TERRA + '" stroke-width="3" stroke-dasharray="10 8" fill="none"/>';
  var bx = 320 + Math.cos(pa) * 250, by = 500 + Math.sin(pa) * 90 - Math.cos(pa) * 30;
  s += bee(bx, by, 1.3, t, { flip: Math.sin(pa) > 0 });
  return s + numBox("٩٠,٠٠٠ كم", 320, 240, (u - 0.6) / 0.5, 28) + tag("× ٢ حوالين الأرض", 320, 800, (u - d * 0.6) / 0.5, 22);
});
// 18: النحلة طول عمرها: أقل من عُشر معلقة
shot(18, camPush(320, 520, 1.0, 1.2), function (u, d, t) {
  var s = paper() + spoon(170, 560, 2.6, 0, 0) + bee(470, 360, 2.2, t, { flip: true });
  var r = 3 + ease((u - 0.6) / 2) * 10;
  s += drop(170, 562, r, HONEY) + ring(170, 556, 40, t, ease((u - 2.2) / 0.7));
  return s + tag("أقل من ⅒ معلقة", 320, 800, (u - 2.6) / 0.5, 24);
});
// 19: عمرها في الصيف ست أسابيع بس
shot(19, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var w = 1 + Math.min(5, Math.floor(clamp(u / (d * 0.8)) * 6)), s = paper() + flower(110, 700, 1.4, t, { col: PET[0] }) + flower(540, 720, 1.4, t, { col: PET[2] });
  s += G(320, 470, 1.7, calPage(0, 0, ar(w), 1)) + T("أسبوع", 320, 680, 40, INK, 800);
  return s + buzz(320, 300, 230, 60, t, 1.2, 3.2) + buzz(320, 820, 180, 40, t + 2, 1.0, 2.8);
});
// 20: العسل تقريبًا مبيبوظش
shot(20, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var yrs = Math.round(Math.pow(clamp(u / (d * 0.9)), 2) * 3000), s = paper() + jar(320, 720, 2, t, { level: 0.85, tag: "عسل" });
  s += '<circle cx="230" cy="420" r="' + f(20 + Math.sin(t * 5) * 6) + '" fill="url(#glowW)"/>';
  s += G(500, 260, 1, circle(0, 0, 56, BONE, false, 2.4) + '<path d="M0 0 V-40 M0 0 L' + f(Math.cos(t * 6) * 34) + ' ' + f(Math.sin(t * 6) * 34) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>');
  s += numBox(ar(yrs) + " سنة", 220, 260, 1, 26);
  return s + tag("مبيبوظش", 320, 860, (u - 1.2) / 0.5, 26);
});
// 21: عسل في مقابر فرعونية عمره تلات آلاف سنة
shot(21, camMove([320, 540, 1.15], [320, 520, 1.0]), function (u, d, t) {
  var s = dark("#3a3026");
  for (var j = 0; j < 14; j++) for (var i = 0; i < 8; i++) s += R(-80 + i * 110 + (j % 2) * 55, -40 + j * 70, 108, 68, "#8a7356", 1.4) + '';
  s += '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatchD)" opacity=".5"/>';
  var gl = 0.8 + Math.sin(t * 7) * 0.08 + Math.sin(t * 13) * 0.05;
  s += '<circle cx="320" cy="600" r="' + f(330 * gl) + '" fill="url(#glowO)" opacity=".45"/>';
  s += '<g stroke="#e8d6a6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"><path d="M80 220 q30 -26 60 0 q-30 26 -60 0 z M110 220 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M140 228 l10 22"/><path d="M500 180 a16 18 0 1 1 0.1 0 M500 216 v52 M478 232 h44"/><path d="M90 380 q20 -40 50 -20 l20 -10 M120 362 v30 M135 365 v28"/></g>';
  var jg = '<path d="M-60 -10 C-90 60 -70 150 0 170 C70 150 90 60 60 -10 Z" fill="#b5653d" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 -10 C-90 60 -70 150 0 170 C70 150 90 60 60 -10 Z" fill="url(#hatch)"/>' + E(0, -12, 62, 16, "#8c4a2a", 2.4) + E(0, -12, 50, 11, HONEYD, 1.6) + '<path d="M-40 40 h80 M-46 70 h92" stroke="#e8d6a6" stroke-width="3" opacity=".7"/>';
  s += G(320, 560, 1.6, jg) + '<circle cx="320" cy="541" r="' + f(70 + Math.sin(t * 4) * 6) + '" fill="url(#glowW)" opacity=".7"/>';
  s += worker(120, 860, 2.4, t, { arm: 1.3, hat: "#d8c08a" }) + R(-600, 860, 1840, 300, "#5a4a38", 0) + '<path d="M-600 860 H1240" stroke="#1d1813" stroke-width="3"/>';
  return s + numBox("≈ ٣٠٠٠ سنة", 320, 230, (u - 1.4) / 0.5, 30);
});
