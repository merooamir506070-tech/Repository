// ══ رسومات «الجلدة اللي جنب الضفر»: fingA() صباع كبير بضفر وجلدة، pinch() صباعين بيشدوا، skinH() قطاع الجلد، manK() راجل جديد (والدكتور)، clipN() قصافة ══
var SK1 = "#f0c09c", SK2 = "#d99a76", SK3 = "#c27f5e", NAILC = "#f4c9bd", DRY = "#ecd3a2", DRYD = "#cda96c", RAW = "#d8392e", RAWD = "#9c2218", NRV = "#f2c14e", KNIT = "#b5583a", KNITD = "#8d4029", CURLH = "#5a3826", CURLL = "#8a5c40", WALLB = "#d5dfe3";
function defsN() { return glowDefs() + '<defs><radialGradient id="gY"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd24a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient><linearGradient id="fgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfae"/><stop offset=".6" stop-color="#eeb993"/><stop offset="1" stop-color="#cf8c68"/></linearGradient><linearGradient id="nlA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe0d8"/><stop offset=".55" stop-color="#f1bdb0"/><stop offset="1" stop-color="#dc9a8c"/></linearGradient></defs>'; }
function wallN(c, t) { var s = defsN() + bgCol(c || WALLB), i; for (i = -9; i < 18; i++) s += line(i * 92, -900, i * 92, 2000, "#b9c9cf", 2.4) + line(-900, i * 92 + 30, 1540, i * 92 + 30, "#b9c9cf", 2.4); return s + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>'; }
function plainN(c) { return defsN() + bgCol(c) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".28"/>'; }
// شريط الجلد: القاعدة (0,0) والطرف على +x. red احمرار القاعدة، cut الطرف مقصوص
function strip(L, w, bend, red, cut) {
  if (cut > 0.5) return shape("M0 " + f(-w / 2) + " L" + f(L * (1 - cut)) + " " + f(-w * 0.42) + " L" + f(L * (1 - cut)) + " " + f(w * 0.42) + " L0 " + f(w / 2), "#eab48e", false, 3.2); if (cut) { bend *= 1 - cut; L *= 1 - cut; } var h = w / 2, e = L, y = bend, tip = cut ? "L" + f(e) + " " + f(y + h * 0.5) : "L" + f(e + 13) + " " + f(y - h * 0.3) + " L" + f(e + 3) + " " + f(y) + " L" + f(e + 16) + " " + f(y + h * 0.3) + " L" + f(e - 2) + " " + f(y + h * 0.66);
  var d = "M0 " + f(-h) + " C" + f(L * 0.35) + " " + f(-h * 1.05) + " " + f(L * 0.7) + " " + f(y - h) + " " + f(e) + " " + f(y - h * 0.62) + " " + tip + " C" + f(L * 0.7) + " " + f(y + h * 0.9) + " " + f(L * 0.35) + " " + f(h * 1.1) + " 0 " + f(h) + " Z", id = "sg" + (++CLIPN);
  return '<linearGradient id="' + id + '"><stop offset="0" stop-color="' + (red > 0 ? mix("#eab08a", RAW, clamp(red)) : "#eab48e") + '"/><stop offset="' + f(0.3 + 0.3 * red) + '" stop-color="' + DRY + '"/><stop offset="1" stop-color="#f4e6c4"/></linearGradient>' + '<path d="' + d + '" fill="url(#' + id + ')"/>' + P_(d.replace(' Z', ''), INK, 3.4, ' stroke-linejoin="round"') + P_("M" + f(L * 0.12) + " " + f(-h * 0.35) + " C" + f(L * 0.4) + " " + f(-h * 0.4) + " " + f(L * 0.7) + " " + f(y - h * 0.4) + " " + f(e * 0.93) + " " + f(y - h * 0.2) + " M" + f(L * 0.2) + " " + f(h * 0.3) + " C" + f(L * 0.4) + " " + f(h * 0.35) + " " + f(L * 0.65) + " " + f(y + h * 0.3) + " " + f(e * 0.86) + " " + f(y + h * 0.2), DRYD, 2.4);
}
// ══ الصباع الكبير: طرفه يمين، والضفر قدامنا، والجلدة فوق عند الحرف ══
// o: tear 0..1، ang زاوية الجلدة، len، cut، none (من غير جلدة)، wound، swell، pus، crack، glow، wet
var FGP = "M-1100 -112 C-500 -118 -300 -116 -160 -106 C-90 -100 -10 -118 80 -118 C196 -116 288 -72 292 2 C288 82 200 126 86 126 C-10 126 -80 114 -160 116 C-300 124 -500 126 -1100 126 Z", NLP = "M34 -70 C90 -84 170 -82 216 -70 C242 -40 242 46 218 74 C160 86 90 86 36 76 C12 40 12 -36 34 -70 Z";
function rootA(o) { return [78 - 104 * (o.tear || 0), -88 - 6 * (o.tear || 0)]; }
function tipA(x, y, s, o) { var r = rootA(o), a = (o.ang == null ? -48 : o.ang) * Math.PI / 180, L = (o.len || 84) + 96 * (o.tear || 0); return [x + (r[0] + Math.cos(a) * L) * s, y + (r[1] + Math.sin(a) * L) * s]; }
function fingA(x, y, s, t, o) {
  o = o || {}; var g = "", tr = o.tear || 0, r = rootA(o), sw = o.swell || 0, i, wd = o.wound == null ? tr : o.wound;
  if (sw) g += shape("M-60 -100 C-30 " + f(-108 - 52 * sw) + " 110 " + f(-112 - 56 * sw) + " 150 -100 Z", "#e88a72", false, 3.4);
  g += shape(FGP, "url(#fgA)", false, 3.6);
  if (sw) g += clipD(FGP, glowC(40, -80, 190 + 10 * Math.sin(t * 6), "gR", 0.85 * sw)) + '<path d="M-54 -96 C-20 ' + f(-102 - 48 * sw) + ' 104 ' + f(-106 - 52 * sw) + ' 144 -96 Z" fill="#e2664f" opacity="' + f(0.85 * sw) + '"/>';
  g += clipD(FGP, '<path d="M-1100 70 C-300 80 60 110 292 10 L292 200 H-1100 Z" fill="url(#hatch)" opacity=".7"/>') + P_("M-214 -98 q-16 60 -4 128 M-196 -100 q-14 62 -2 134 M-176 -96 q-10 50 -2 104 M-560 -106 q-18 90 0 214 M-532 -106 q-16 90 0 214", SK3, 4);
  if (o.crack) for (i = 0; i < 9; i++) g += op(o.crack, P_("M" + (-150 + i * 40) + " " + (i % 2 ? 98 : -98 + (i > 4 ? 6 : 0)) + " l12 " + (i % 2 ? -14 : 14) + " l-4 " + (i % 2 ? -10 : 10) + " l12 " + (i % 2 ? -10 : 10), "#a8573c", 3.2));
  g += '<path d="' + NLP + '" fill="none" stroke="' + SK3 + '" stroke-width="17" opacity=".75"/>' + shape(NLP, "url(#nlA)", false, 3.4) + clipD(NLP, '<path d="M204 -100 C222 -40 222 40 204 100 H300 V-100 Z" fill="#fffaf0" stroke="#c9a08e" stroke-width="2"/><ellipse cx="18" cy="2" rx="36" ry="46" fill="#fff" opacity=".45"/><path d="M60 -56 C100 -64 150 -64 180 -58" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/>');
  g += P_("M20 -64 C6 -30 6 36 22 70", SK3, 6);
  if (wd > 0) { var wx = r[0] - 14 - (o.wound != null ? 80 * wd : 0); g += shape("M" + f(wx) + " -92 C" + f(wx + 20) + " -108 70 -110 100 -92 C70 -76 " + f(wx + 20) + " -78 " + f(wx) + " -92 Z", RAW, false, 2.8) + P_("M" + f(wx + 18) + " -93 C40 -99 60 -99 82 -93", "#f28a78", 4); }
  if (o.pus) g += G(44, -106 - 34 * sw, o.pus, E(0, 0, 44, 20, "#f8edb4", 3) + E(-12, -6, 14, 5, "#fff", 0));
  if (!o.none) g += G(r[0], r[1], 1, strip((o.len || 84) + 96 * tr, 27, 7 * Math.sin(t * 2.3), Math.min(1, tr * 2) + (o.red || 0), o.cut), o.ang == null ? -48 + 3 * Math.sin(t * 2) : o.ang);
  if (o.glow) g += glowC(r[0], r[1], 90 + 12 * Math.sin(t * 8), "gR", o.glow);
  return G(x, y, s, g + (o.over || ""), o.rot || 0);
}
// نجمة وجع
function ouch(x, y, r, t, k) { if (k <= 0) return ""; var g = "", i; for (i = 0; i < 9; i++) { var a = i / 9 * 6.283 + 0.2, p = 0.8 + 0.2 * Math.sin(t * 14 + i * 2); g += P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), INK, 11) + P_("M" + f(Math.cos(a) * r * 0.62) + " " + f(Math.sin(a) * r * 0.62) + " L" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p), "#ffb52e", 6); } return op(k, G(x, y, 1, g)); }
// صباعين ماسكين نقطة (0,0) وجايين من +x
function pinch(x, y, s, rot, gap) {
  gap = gap || 0; var d = "M-14 4 C-18 -50 34 -92 120 -94 C260 -98 400 -104 1100 -120 L1100 40 C400 34 260 30 130 28 C60 28 -8 34 -14 4 Z", nl = "M2 -34 C14 -66 50 -84 96 -84 C104 -70 104 -50 96 -40 C60 -38 30 -30 8 -16 C0 -20 0 -28 2 -34 Z";
  var F = function (z) { return '<g transform="translate(0 ' + f(z * gap) + ') rotate(' + (z > 0 ? 15 : -9) + ') scale(1 ' + (z > 0 ? -1.08 : 1) + ')">' + shape(d, z > 0 ? "#e9b18b" : "url(#fgA)", false, 3.6) + shape(nl, "url(#nlA)", false, 2.8) + '<path d="M2 -34 C14 -66 50 -84 96 -84 C70 -76 34 -56 14 -20 L8 -16 C0 -20 0 -28 2 -34 Z" fill="#fffaf0"/>' + P_("M236 -92 q14 30 4 60 M256 -92 q14 30 4 60 M276 -92 q12 24 4 48", SK3, 4) + '</g>'; };
  return G(x, y, s, F(1) + F(-1), rot);
}
// ══ قطاع الجلد. سطحه SYH. o: root مكان الجذر (بيتحرك شمال مع السلخ)، dep العمق 0..1، ang، len، cut، none، glow (الأعصاب)، red، pulse، blood، over (فوق الطبقات) ══
var SYH = 540, XD = 452;
var TRX = [-150, -50, 50, 150, 250, 350, 450, 550, 650, 750, 850];
function treeN(x, t, k, wob) {
  var by = SYH + 238, tips = [[-40, 92], [-19, 74], [2, 66], [22, 76], [42, 94]], o1 = "", i, w = (wob || 0);
  var d = "M" + (x - 40) + " " + by + " C" + (x - 20) + " " + (by - 40) + " " + (x - 4) + " " + (by - 60) + " " + x + " " + (by - 92), P = tips.map(function (q, j) { var xx = x + q[0] + w * Math.sin(t * 22 + j * 2), yy = SYH + q[1]; return [xx, yy, "M" + x + " " + (by - 90 + (j === 2 ? 0 : 14 - Math.abs(j - 2) * 14)) + " Q" + f(x + q[0] * 0.75) + " " + f(by - 104) + " " + f(xx) + " " + f(yy)]; });
  o1 += P_(d, INK, 15); P.forEach(function (q) { o1 += P_(q[2], INK, 10); }); o1 += P_(d, NRV, 9.5); P.forEach(function (q) { o1 += P_(q[2], NRV, 5.4); });
  P.forEach(function (q, j) { if (k > 0) o1 += glowC(q[0], q[1], 32 + 8 * Math.sin(t * 11 + j), "gY", k); o1 += circle(q[0], q[1], 7.5, k > 0.4 ? "#fff0a0" : "#f7d571", false, 2.4); });
  return o1;
}
function skinH(t, o) {
  o = o || {}; var rx = o.root == null ? 372 : o.root, dp = o.dep || 0, d = lerp(16, 124, dp), S = SYH, i, j, s = defsN() + bgCol(o.bg || "#dbe7ee") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".22"/>';
  s += o.back || "";
  var wv = "M-400 " + S, x; for (x = -380; x < rx - 10; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var TRO = o.heal ? " L" + XD + " " + S : " L" + f(rx) + " " + S + " C" + f(rx + 4) + " " + f(S + d * 0.5) + " " + f(rx + 2) + " " + f(S + d) + " " + f(rx + 26) + " " + f(S + d) + " C" + f(lerp(rx, XD, 0.55)) + " " + f(S + d * 0.96) + " " + f(XD - 34) + " " + f(S + d * 0.55) + " " + XD + " " + S; wv += TRO;
  for (x = XD + 40; x < 1100; x += 40) wv += " Q" + (x - 20) + " " + f(S - 7 - 5 * Math.sin(x)) + " " + x + " " + S;
  var full = wv + " V1700 H-400 Z", g = R(-400, S - 40, 1600, 80, "#f5dfb8", 0);
  g += '<path d="M-400 ' + (S + 24) + ' H1100 V' + (S + 112) + ' H-400 Z" fill="#eeab98"/>';
  for (j = 0; j < 3; j++) for (i = 0; i < 42; i++) { x = -390 + i * 36 + (j % 2) * 18; g += E(x, S + 36 + j * 25, 17, 11 + j, ["#f6c9b4", "#efaf9c", "#dd8a7a"][j], 1.8) + E(x, S + 36 + j * 25, 5, 4, "#a8483f", 0); }
  g += '<path d="M-400 ' + (S + 104) + ' ' + Array.apply(null, Array(38)).map(function (_, k) { return "q20 " + (k % 2 ? -16 : 16) + " 40 0"; }).join(" ") + ' V' + (S + 380) + ' H-400 Z" fill="#dc7f69" stroke="' + INK + '" stroke-width="2.6"/>';
  for (i = 0; i < 34; i++) g += P_("M" + f(-120 + (i * 137) % 900) + " " + f(S + 140 + (i * 53) % 190) + " q14 -8 26 2", "#bf5c4c", 3.4);
  g += R(-400, S + 372, 1600, 900, "#efcf86", 3); for (i = 0; i < 66; i++) g += circle(-90 + (i % 13) * 66 + (Math.floor(i / 13) % 2) * 33, S + 402 + Math.floor(i / 13) * 50, 31, "#f7e0a4", false, 2.2);
  var V = function (y, c, l, ph) { var q = "M-400 " + y + " C-200 " + (y - 26) + " -60 " + (y + 24) + " 120 " + y + " S420 " + (y - 22) + " 640 " + y + " S900 " + (y + 20) + " 1100 " + y, r = P_(q, INK, 31) + P_(q, c, 25) + P_(q, l, 5); for (var k = 0; k < 9; k++) { var xx = wrap(k * 110 + t * 70 * ph, -100, 800); r += E(xx, y + 5 * Math.sin(xx / 60), 9, 5, l, 0); } return r; };
  g += V(S + 294, "#c8372e", "#f0897c", 1) + V(S + 340, "#3f6fa8", "#8fb4dc", -1);
  if (o.red) g += glowC((rx + XD) / 2, S + 90, 260 + 14 * Math.sin(t * 6), "gR", o.red);
  var mn = "M-400 " + (S + 240) + " C-100 " + (S + 226) + " 100 " + (S + 254) + " 320 " + (S + 240) + " S800 " + (S + 228) + " 1100 " + (S + 242); g += P_(mn, INK, 19) + P_(mn, NRV, 13) + P_(mn, "#fbe39a", 3.4);
  TRX.forEach(function (tx) { var near = tx > rx - 60 && tx < XD + 60; g += treeN(tx, t, (o.glow || 0) * (o.all || near ? 1 : 0.15), near ? (o.glow || 0) * 3 : 0); });
  if (o.pulse) for (i = 0; i < 12; i++) { var p = wrap(t * 0.55 + i / 12, 0, 1), bx = [350, 250, 450, 150, 550, 50][i % 6], q = along([[bx, S + 72], [bx, S + 146], [bx - 40, S + 238], [bx - 240, S + 240], [bx - 560, S + 236]], p); g += glowC(q[0], q[1], 26, "gY", o.pulse) + op(o.pulse, circle(q[0], q[1], 8, "#fff", false, 2)); }
  g += o.over || "";
  s += clipD(full, g) + P_(wv, INK, 4);
  if (!o.heal && dp > 0.12) s += '<path d="M' + f(rx) + ' ' + S + TRO.slice(TRO.indexOf(" C")) + '" fill="none" stroke="' + RAW + '" stroke-width="' + f(5 + 6 * dp) + '" stroke-linecap="round"/>';
  if (o.blood) { s += op(o.blood, shape("M" + f(rx + 6) + " " + f(S + d * 0.76) + " Q" + f(rx + 60) + " " + f(S + d * 0.76 - 6 + 4 * Math.sin(t * 4)) + " " + f(rx + 176) + " " + f(S + d * 0.76) + " C" + f(rx + 130) + " " + f(S + d * 0.95) + " " + f(rx + 80) + " " + f(S + d * 0.99) + " " + f(rx + 26) + " " + f(S + d - 1) + " C" + f(rx + 8) + " " + f(S + d - 2) + " " + f(rx + 6) + " " + f(S + d * 0.9) + " " + f(rx + 6) + " " + f(S + d * 0.76) + " Z", "#b81c16", false, 2.8) + P_("M" + f(rx + 30) + " " + f(S + d * 0.83) + " h60", "#ff8a7a", 4)); for (i = 0; i < 4; i++) { var bp = 1 - wrap(t * 0.35 + i / 4, 0, 1), b1 = 1 - bp, B = function (a, b, c, e) { return b1 * b1 * b1 * a + 3 * b1 * b1 * bp * b + 3 * b1 * bp * bp * c + bp * bp * bp * e; }; s += op(o.blood * Math.min(1, bp * 5) * Math.min(1, b1 * 8), circle(B(rx + 26, lerp(rx, XD, 0.55), XD - 34, XD) - 3, B(S + d, S + d * 0.96, S + d * 0.55, S) - 7, 8, "#c8241c", false, 2.2)); } }
  if (!o.none) s += G(rx + (o.ang < -90 ? -30 : 6), o.ang < -90 ? S + 12 : S + d * 0.36, 1, strip((o.len || 176) + (372 - rx) * 0.9, 30 + d * 0.42, o.bend == null ? 8 * Math.sin(t * 2) : o.bend, Math.min(1, dp * 1.6), o.cut), o.ang == null ? -40 + 3 * Math.sin(t * 1.8) : o.ang);
  return s + (o.top || "");
}
function tipH(o, L0) { var rx = o.root == null ? 372 : o.root, d = lerp(16, 124, o.dep || 0), L = (o.len || 176) + (372 - rx) * 0.9, a = (o.ang == null ? -40 : o.ang) * Math.PI / 180; return [rx + 6 + Math.cos(a) * L * (L0 || 1), SYH + d * 0.36 + Math.sin(a) * L * (L0 || 1)]; }
// دايرة منقطة ومعاها كارت بسهم
function mark(px, py, r, tx, ty, txt, col, k, sz) { if (k <= 0) return ""; var q = clamp(k); return op(q, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + r + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="5" stroke-dasharray="15 9"/>' + P_("M" + f(px + (tx > px ? 1 : -1) * r * 0.7) + " " + f(py + (ty > py ? 1 : -1) * r * 0.7) + " L" + f(tx) + " " + f(ty), INK, 4)) + tag(txt, tx, ty, k, col || ORANGE, sz || 36); }
// ══ راجل جديد: شعر بني كيرلي، دقن خفيفة، سويتر طوبي. doc: الدكتور (شعر رمادي، نضارة، بالطو) ══
function manK(x, y, s, t, o) {
  o = o || {}; var m = o.mood || "calm", D = o.doc, g = "", bl = wrap(t, 0, 3.3) < 0.12, L_ = o.look || [3 * Math.sin(t * 1.1), 6], h1 = D ? "#a9a8a4" : o.polo ? HRN : CURLH, h2 = D ? "#d4d2cc" : CURLL, top = D ? "#f6f3ea" : o.polo ? POLO : KNIT, i;
  g += shape("M-70 176 C-150 226 -290 250 -330 420 L-350 1100 H350 L330 420 C290 250 150 226 70 176 Z", top, true, 3.6) + shape("M-62 140 L-66 220 C-40 276 40 276 66 220 L62 140 Z", SK1, false, 3.2) + '<path d="M-64 172 C-30 222 36 222 64 172 L66 212 C36 246 -36 246 -66 212 Z" fill="' + SK2 + '"/>';
  if (D) g += shape("M-70 214 L-20 420 L0 330 L20 420 L70 214 C40 276 -40 276 -70 214 Z", "#6fa3a8", true, 3) + P_("M-72 206 L-130 330 L-84 350 L0 560 L84 350 L130 330 L72 206", INK, 3.4) + P_("M-90 240 C-110 420 -40 470 -50 540 M92 240 C120 380 90 420 96 470", "#3d4a5c", 8) + circle(96, 486, 17, "#b9c3ca", false, 3);
  else if (o.polo) g += shape("M-88 200 L-40 330 L0 268 L40 330 L88 200 C50 262 -50 262 -88 200 Z", "#f4e7cf", false, 3.8) + P_("M0 268 V430", INK, 4) + circle(0, 330, 7, "#f4e7cf", false, 2.4) + circle(0, 384, 7, "#f4e7cf", false, 2.4) + P_("M-228 470 C-238 640 -240 800 -240 1000 M228 470 C238 640 240 800 240 1000", POLOD, 5);
  else { g += P_("M-84 214 C-56 292 56 292 84 214", INK, 30) + P_("M-84 214 C-56 292 56 292 84 214", KNITD, 23); for (i = 0; i < 9; i++) g += P_("M" + (-240 + i * 60) + " " + (380 + (i % 2) * 10) + " v700", KNITD, 3); }
  [-1, 1].forEach(function (z) { g += shape("M" + z * 142 + " -30 C" + z * 178 + " -58 " + z * 186 + " -6 " + z * 168 + " 34 C" + z * 158 + " 54 " + z * 144 + " 44 " + z * 140 + " 28 Z", SK1, false, 3.2) + P_("M" + z * 154 + " -20 q" + z * 16 + " 12 " + z * 4 + " 38", SK3, 3.4); });
  g += shape("M0 -200 C108 -200 156 -130 150 -20 C148 70 120 150 60 186 C24 204 -24 204 -60 186 C-120 150 -148 70 -150 -20 C-156 -130 -108 -200 0 -200 Z", SK1, false, 3.6) + '<path d="M150 -30 C148 70 120 150 60 186 C24 204 -10 202 -30 198 C60 180 112 90 116 -30 Z" fill="' + SK2 + '" opacity=".55"/>';
  if (!D && !o.polo) g += '<path d="M-148 20 C-140 80 -114 150 -60 186 C-24 204 24 204 60 186 C114 150 140 80 148 20 C128 60 112 92 84 92 C40 84 -40 84 -84 92 C-112 92 -128 60 -148 20 Z" fill="' + CURLH + '" opacity=".3"/>';
  // الشعر
  if (D) g += shape("M-154 -20 C-190 -170 -120 -270 10 -262 C140 -262 184 -160 154 -20 C146 -70 132 -110 108 -140 C40 -150 -50 -130 -112 -150 C-136 -110 -146 -70 -154 -20 Z", h1, false, 3.4) + P_("M-110 -190 C-60 -236 40 -240 100 -206 M-80 -170 C-20 -200 50 -200 96 -180", h2, 7);
  else if (o.polo) g += shape("M-156 -14 C-176 -120 -170 -214 -76 -248 C10 -288 150 -262 168 -150 C174 -100 166 -50 156 -14 C148 -54 142 -84 126 -112 C60 -92 -30 -106 -84 -158 C-98 -110 -140 -84 -156 -14 Z", HRN, false, 3.8) + P_("M-64 -206 C-10 -150 70 -138 126 -150 M-30 -226 C30 -190 90 -184 136 -192 M-136 -90 C-132 -140 -120 -176 -96 -204", HRL, 7);
  else { var C = [[-146, -70, 34], [-150, -120, 40], [-126, -172, 46], [-80, -214, 50], [-22, -236, 52], [42, -232, 52], [98, -202, 48], [138, -156, 44], [152, -104, 38], [148, -62, 30], [-70, -168, 38], [-10, -178, 40], [52, -174, 38], [100, -150, 32], [-112, -136, 30]]; C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 1.8, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 1.6, h1, false, 0); }); C.forEach(function (c, k) { g += P_("M" + (c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), h2, 4.4); }); }
  // العينين
  [-1, 1].forEach(function (z) {
    var ex = z * 62;
    if (m === "ow") g += P_("M" + (ex + z * 30) + " -34 L" + (ex - z * 20) + " -14 L" + (ex + z * 30) + " 4", INK, 8);
    else if (bl && m !== "oh") g += P_("M" + (ex - 28) + " -14 q28 14 56 0", INK, 6);
    else { var R_ = m === "oh" ? 38 : 31; g += E(ex, -16, R_, R_ * 0.92, "#fff", 3.2) + circle(ex + L_[0], -16 + L_[1], 15, "#6a4a2c", false, 2) + circle(ex + L_[0], -16 + L_[1], 8, "#1a1210", false, 0) + circle(ex + L_[0] + 5, -22 + L_[1], 4.4, "#fff", false, 0) + (m === "firm" || m === "calm" || m === "smile" ? '<path d="M' + (ex - 34) + ' -22 Q' + ex + ' -62 ' + (ex + 34) + ' -22 Q' + ex + ' ' + (m === "firm" ? -18 : -36) + ' ' + (ex - 34) + ' -22 Z" fill="' + SK2 + '" stroke="' + INK + '" stroke-width="3"/>' : ""); }
    var a = { ow: [-52, -74], oh: [-92, -86], worry: [-90, -66], firm: [-50, -74], calm: [-68, -70], smile: [-76, -74] }[m] || [-68, -70];
    g += P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], INK, 17) + P_("M" + z * 26 + " " + a[0] + " Q" + z * 64 + " " + (Math.min(a[0], a[1]) - 8) + " " + z * 104 + " " + a[1], h1, 12);
    if (D) g += '<rect x="' + (ex - 46) + '" y="-56" width="92" height="76" rx="22" fill="#dff0f6" fill-opacity=".25" stroke="' + INK + '" stroke-width="6"/>';
  });
  if (D) g += P_("M-16 -26 q16 -12 32 0", INK, 6);
  g += shape("M-12 -6 C-18 22 -40 40 -30 56 C-18 70 18 70 30 56 C40 40 18 22 12 -6", SK1, false, 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"') + P_("M-10 0 C-16 26 -38 42 -28 56 C-16 68 16 68 28 56 C36 44 26 34 22 26", INK, 3.6);
  if (m === "ow") g += shape("M-50 100 C-40 82 40 82 50 100 C56 146 30 160 0 160 C-30 160 -56 146 -50 100 Z", "#7a2424", false, 3.4) + shape("M-42 100 C-30 90 30 90 42 100 L38 114 H-38 Z", "#fff", false, 2) + E(0, 148, 26, 10, "#d8685e", 0);
  else if (m === "oh") g += E(0, 118, 22, 28 + 3 * Math.sin(t * 9), "#7a2424", 3.4);
  else if (m === "bite") g += shape("M-54 98 C-30 86 30 86 54 98 C52 140 -52 140 -54 98 Z", "#7a2424", false, 3.4) + shape("M-50 98 C-28 88 28 88 50 98 L46 114 H-46 Z", "#fff", false, 2.4) + P_("M-24 92 V114 M0 90 V114 M24 92 V114", INK, 2.2);
  else if (m === "smile") g += shape("M-50 98 Q0 118 50 98 Q36 146 0 146 Q-36 146 -50 98 Z", "#7a2424", false, 3.4) + shape("M-43 101 Q0 119 43 101 L38 114 Q0 128 -38 114 Z", "#fff", false, 0);
  else g += P_(m === "worry" ? "M-30 124 Q0 106 30 124" : m === "firm" ? "M-32 116 H32" : "M-32 112 Q0 124 32 112", INK, 6);
  if (o.polo && m !== "ow") g += shape("M0 76 C-18 66 -44 74 -56 94 C-36 98 -16 94 0 88 C16 94 36 98 56 94 C44 74 18 66 0 76 Z", HRN, false, 3);
  if (D) g += shape("M0 74 C-20 66 -56 78 -62 96 C-40 98 -16 96 0 90 C16 96 40 98 62 96 C56 78 20 66 0 74 Z", h1, false, 3);
  return G(x, y, s, g + (o.over || ""));
}
// ══ أدوات ══
function clipN(x, y, s, rot, k) {   // قصافة: الفك عند (0,0) والجسم على +x، k 1 مقفولة
  var a = 9 * (1 - (k || 0)), arm = function (z) { return '<g transform="rotate(' + f(z * a) + ' 250 0)">' + shape("M-4 " + (z * 2) + " C-10 " + z * 26 + " 14 " + z * 38 + " 40 " + z * 34 + " L300 " + z * 22 + " L300 0 L40 0 C20 0 6 " + z * 8 + " -4 " + z * 2 + " Z", z > 0 ? "#aeb9c2" : "#d5dde2", false, 3.4) + P_("M46 " + z * 20 + " L280 " + z * 13, "#f4f8fa", 4) + '</g>'; };
  return G(x, y, s, arm(1) + arm(-1) + '<g transform="rotate(' + f(-16 + 13 * (k || 0)) + ' 74 -30)">' + shape("M58 -46 C130 -60 260 -72 340 -70 C360 -66 360 -48 340 -46 C250 -42 140 -34 70 -28 Z", "#e6ecef", true, 3.4) + circle(322, -58, 7, INK, false, 0) + '</g>' + R(62, -48, 20, 92, "#8c98a2", 3, 6) + circle(290, 0, 12, "#8c98a2", false, 3), rot);
}
function lemonH(x, y, s, t) { return G(x, y, s, shape("M-96 0 A96 96 0 0 1 96 0 C70 26 -70 26 -96 0 Z", "#f2c92e", true, 3.6) + E(0, 2, 94, 28, "#fbf3c4", 3) + E(0, 2, 80, 21, "#f6dc55", 2) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i / 7 * 6.283; return line(0, 2, Math.cos(a) * 80, 2 + Math.sin(a) * 21, "#fbf3c4", 4); }).join("")); }
function foam(x, y, r) { return circle(x, y, r, "#e9f5fa", false, 2.2) + E(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.17, "#fff", 0); }
function handO(x, y, s, t, o) {   // كف مفتوح
  o = o || {}; var F = [[-96, 110, -262, -66, 78], [-88, 0, -122, -262, 74], [-20, -20, -24, -316, 76], [48, -6, 74, -272, 74], [108, 30, 162, -180, 64]], g = "", D = function (c, e) { return P_("M-76 60 L92 60 L84 260 L-56 270 Z", c, 110 + e, ' stroke-linejoin="round"') + F.map(function (q) { return P_("M" + q[0] + " " + q[1] + " L" + q[2] + " " + q[3], c, q[4] + e); }).join("") + P_("M12 260 V900", c, 176 + e); };
  g += D(INK, 8) + D(SK1, 0) + '<path d="M-76 60 L92 60 L84 260 L-56 270 Z" fill="' + SK1 + '"/>' + P_("M-120 70 C-60 60 -20 110 -40 230 M-90 20 C-30 60 50 50 120 40 M-70 -6 C0 40 70 20 130 10", SK3, 5);
  F.forEach(function (q, i) { [0.36, 0.66].forEach(function (p) { if (i || p > 0.5) g += P_("M" + f(lerp(q[0], q[2], p) - 18) + " " + f(lerp(q[1], q[3], p) + 3) + " h36", SK3, 4); }); g += glowC(q[2], q[3], 78 + 10 * Math.sin(t * 6 + i), "gR", (o.glow || 0) * clamp((o.seq == null ? 9 : o.seq) - i)); });
  return G(x, y, s, g);
}
function tipsH(x, y, s) { return [[-262, -66], [-122, -262], [-24, -316], [74, -272], [162, -180]].map(function (q) { return [x + q[0] * s, y + q[1] * s]; }); }
function band(x, y, s, k) { if (k <= 0) return ""; return G(x, y, s, '<g transform="scale(1 ' + f(clamp(k)) + ')">' + shape("M-66 -128 C-30 -138 40 -140 76 -132 C86 -40 86 50 74 134 C36 142 -30 140 -66 130 C-74 50 -74 -40 -66 -128 Z", "#e0a878", true, 3.6) + R(-34, -62, 78, 124, "#f0c9a2", 2.6, 12) + [0, 1, 2, 3].map(function (i) { return circle(-14 + (i % 2) * 38, i < 2 ? -98 : 98, 4.4, "#b57c50", false, 0); }).join("") + '</g>'); }
function tubeC(x, y, s, rot) { return G(x, y, s, shape("M0 -16 L40 -20 L40 20 L0 16 Z", "#46698a", false, 3.4) + shape("M40 -30 C120 -66 260 -66 380 -60 L380 60 C260 66 120 66 40 30 Z", "#f8f2e4", true, 3.6) + shape("M380 -64 H404 V64 H380 Z", "#c9d2d8", false, 3.4) + R(130, -38, 180, 76, "#8fb0a4", 2.6, 14) + T("مرطب", 220, 15, 44, "#fff", 900), rot); }
