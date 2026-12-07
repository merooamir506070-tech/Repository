// الطبيب الشرعي: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 1–5 على رسمة واحدة: المشرحة (morgue)، الجثة على الترابيزة تحت الملاية، وفكري (الطبيب الشرعي) ورا الترابيزة.
// السطور 6–7 على رسمة واحدة: قطاع جانبي للجسم نايم (sideBody)، والدم بينزل لتحت.
// السطور 10–11 على رسمة واحدة: الدراع من قريب (armClose). 16 و18 على رسمة الجسم من قدام (bodyF).
var STILL = {};
var SKINB = "#f2c7a6", SKINS = "#e3a98a", COLD = "#bcc6c8", SHEETC = "#e9eeee", STEEL = "#b9bcc0", COAT = "#f4f1ea", PANTS = "#4a4f57",
    BLOOD = "#b8483e", LIVID = "#7a4a8c", WATER = "#6fa6d6", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", ROBE = "#8c6d4a", HAT = "#d9b36a",
    TILE = "#dfe6e4", FLOOR = "#cfc6b2", SCREEN = "#1f2a2a", ECG = "#7ee08a", ART = "#d4552f", ARTL = "#e9824f", DIA = "#a8b84a";
var TY = 650, HX = 455, HY = 612;

function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function mix(a, b, k) { k = clamp(k); var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = "#"; for (var i = 16; i >= 0; i -= 8) { var v = Math.round(lerp((A >> i) & 255, (B >> i) & 255, k)); o += (v < 16 ? "0" : "") + v.toString(16); } return o; }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function clipId() { return "cp" + (++CLIPN); }

// ── أدوات صغيرة ──
function clock(x, y, r, t, sp) {   // ساعة حيطة عقاربها بتلف
  var a = t * (sp || 1) * 360, s = circle(0, 0, r, BONE, false, 3) + circle(0, 0, r - 8, "none", false, 1.2);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(Math.cos(b) * (r - 14), Math.sin(b) * (r - 14), Math.cos(b) * (r - 6), Math.sin(b) * (r - 6), INK, i % 3 ? 2 : 4); }
  s += G(0, 0, 1, line(0, 0, 0, -r * 0.5, INK, 6), a / 12) + G(0, 0, 1, line(0, 0, 0, -r * 0.78, ORANGE, 3.4), a) + circle(0, 0, 5, INK, false, 1);
  return G(x, y, 1, s);
}
function therm(x, yb, s, v, col, txt) {   // ترمومتر: v من 0 لـ1
  col = col || ORANGE; var h = 280, g = R(-22, -h, 44, h + 6, BONE, 2.6, 22) + circle(0, 26, 40, col, false, 2.6) + '<rect x="-10" y="' + f(6 - (h - 24) * clamp(v)) + '" width="20" height="' + f((h - 24) * clamp(v) + 20) + '" rx="9" fill="' + col + '"/>';
  for (var i = 0; i <= 7; i++) g += line(22, -h + 30 + i * 32, 34, -h + 30 + i * 32, INK, 2);
  if (txt) g += T(txt, 0, 38, 30, "#fff", 900);
  return G(x, yb, s, g);
}
function fly(x, y, s, t, i) {   // دبانة: جناحين بيرفرفوا
  var w = 0.35 + 0.65 * Math.abs(Math.sin(t * 40 + i)), d = "";
  d += '<ellipse cx="-4" cy="-9" rx="10" ry="' + f(6 * w) + '" fill="#dfe9ee" fill-opacity=".8" stroke="' + INK + '" stroke-width="1.2" transform="rotate(-25)"/>';
  d += '<ellipse cx="4" cy="-9" rx="10" ry="' + f(6 * w) + '" fill="#dfe9ee" fill-opacity=".8" stroke="' + INK + '" stroke-width="1.2" transform="rotate(25)"/>';
  d += E(0, 2, 8, 11, "#33363b", 1.4) + E(0, -10, 6, 5, "#33363b", 1.2) + '<circle cx="-3" cy="-11" r="2.4" fill="#b8483e"/><circle cx="3" cy="-11" r="2.4" fill="#b8483e"/>';
  return G(x, y, s || 1, d);
}
function flies(t, cx, cy, rx, ry, n, s, conv) {   // دبان بيلف حوالين نقطة. conv من 0 لـ1 بيلمّهم عليها
  var o = ""; for (var i = 0; i < n; i++) { var a = t * (1.2 + hash(i) * 1.4) + i * 2.1, k = 1 - 0.75 * clamp(conv || 0); o += fly(cx + Math.cos(a) * rx * k * (0.6 + hash(i + 3) * 0.6), cy + Math.sin(a * 1.3) * ry * k * (0.6 + hash(i + 5) * 0.6), s || 1, t, i); }
  return o;
}
function flame(x, y, s, t, i) { var h = 1 + 0.12 * Math.sin(t * 9 + (i || 0)); return G(x, y, s, '<path d="M0 0 C-26 0 -30 -30 -16 -52 C-12 -36 -4 -36 -4 -44 C-6 -66 8 -84 ' + f(6 + Math.sin(t * 7 + (i || 0)) * 4) + ' ' + f(-104 * h) + ' C18 -76 34 -60 26 -30 C22 -10 14 0 0 0 Z" fill="#ff8a3a" stroke="' + INK + '" stroke-width="2"/><path d="M0 -4 C-12 -4 -14 -20 -6 -32 C0 -24 4 -30 4 -40 C14 -28 16 -12 0 -4 Z" fill="#ffd23a"/>'); }
function tape(x1, y1, x2, y2, t) {   // شريط الشرطة الأصفر
  var a = Math.atan2(y2 - y1, x2 - x1) * 57.3, L = Math.hypot(x2 - x1, y2 - y1), wob = Math.sin(t * 2) * 4, s = R(0, -14 + wob * 0.2, L, 28, "#f2d24a", 2.2);
  for (var i = 0; i < L / 60; i++) s += '<path d="M' + (i * 60 + 10) + ' -14 l16 28 h10 l-16 -28 Z" fill="' + INK + '" opacity=".85"/>';
  return '<g transform="translate(' + f(x1) + ' ' + f(y1) + ') rotate(' + f(a) + ')">' + s + '</g>';
}

// ── فكري (الطبيب الشرعي): بالطو أبيض، شعر منكوش، ونضارة مدورة ──
function fikri(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2) * 1.5, g = "", st = Math.sin(t * 1.3) * 2;
  g += shape("M-40 112 L-36 300 L-8 300 L-2 130 L2 130 L8 300 L36 300 L40 112 Z", PANTS, true, 2.4);
  g += shape("M" + f(-40 + st) + " 300 h34 q4 0 4 8 v8 h-46 q-2 -16 8 -16 Z", "#2f3238", false, 2.2) + shape("M" + f(6 - st) + " 300 h34 q10 0 8 16 h-46 v-8 q0 -8 4 -8 Z", "#2f3238", false, 2.2);
  g += shape("M-46 150 Q-50 20 -30 0 Q0 -12 30 0 Q50 20 46 150 Z", COAT, true, 2.4);
  g += '<path d="M-26 4 L-6 40 M26 4 L6 40 M0 40 V146" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + R(14, 60, 18, 14, COAT, 1.4, 2) + line(20, 60, 20, 50, BLUE, 3);
  g += '<path d="M-12 0 L0 18 L12 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>' + R(-8, -24, 16, 26, SKIN, 2, 4);
  g += E(0, -52, 30, 34, SKIN, 2.4);
  var hair = "M-30 -64"; for (var i = 0; i <= 8; i++) hair += " L" + f(-30 + i * 7.5) + " " + f(-84 - (i % 2 ? 12 : 0) - Math.sin(t * 3 + i) * 1.5); g += '<path d="' + hair + ' L30 -64 Q0 -80 -30 -64 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  g += '<circle cx="-12" cy="-52" r="9" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.2"/><circle cx="14" cy="-52" r="9" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="2.2"/>' + line(-3, -53, 5, -53, INK, 2) + '<circle cx="-12" cy="-52" r="2.4" fill="' + INK + '"/><circle cx="14" cy="-52" r="2.4" fill="' + INK + '"/>';
  g += '<path d="M-8 -34 q8 5 16 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' + line(28, -70, 40, -88, "#e0b44a", 3.4);
  var h = clamp(o.hand || 0), hx = lerp(30, o.hx || 80, h), hy = lerp(80, o.hy || 40, h);
  g += '<path d="M30 20 Q' + f(lerp(50, hx, 0.5)) + ' ' + f(lerp(70, hy + 10, 0.5)) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M30 20 Q' + f(lerp(50, hx, 0.5)) + ' ' + f(lerp(70, hy + 10, 0.5)) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + COAT + '" stroke-width="14" fill="none" stroke-linecap="round"/>' + E(hx, hy, 10, 9, "#9fd0d8", 2);   // جوانتي
  if (o.held) g += G(hx, hy, 1, o.held);
  return G(x, y + b, s || 1, g);
}
function camIcon(flash) { return R(-26, -18, 52, 36, "#3b3f46", 2, 5) + circle(0, 0, 11, "#9fb3c2", false, 2) + R(10, -24, 12, 7, "#3b3f46", 1.4, 2) + (flash > 0 ? '<circle cx="14" cy="-20" r="' + f(60 * flash) + '" fill="url(#glowW)" opacity="' + f(flash) + '"/>' : ""); }

// ── ظابط شرطة: بدلة كحلي، كاب بشعار، حزام، ولاسلكي. o.radio يرفع اللاسلكي لودنه، o.point يشاور ──
var NAVY = "#2c3a55", NAVYD = "#1e2940";
function cop(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2 + (o.i || 0)) * 1.2, g = "";
  g += shape("M-38 112 L-34 300 L-8 300 L-2 130 L2 130 L8 300 L34 300 L38 112 Z", NAVYD, true, 2.4) + line(-22, 130, -20, 296, "#c9a640", 2) + line(22, 130, 20, 296, "#c9a640", 2);
  g += shape("M-42 300 h36 v16 h-44 q-2 -16 8 -16 Z", "#111", false, 2) + shape("M6 300 h36 q10 0 8 16 h-44 Z", "#111", false, 2);
  g += shape("M-46 120 Q-50 20 -30 0 Q0 -12 30 0 Q50 20 46 120 Z", NAVY, true, 2.4);
  g += R(-46, 104, 92, 14, "#111", 2, 3) + R(-8, 104, 16, 14, "#c9a640", 1.6, 2) + R(28, 96, 14, 24, "#111", 1.4, 3);   // الحزام والجراب
  g += '<path d="M-14 0 L0 22 L14 0" fill="#e8ecef" stroke="' + INK + '" stroke-width="1.6"/>' + line(0, 22, 0, 100, INK, 1.4, ' opacity=".6"');
  g += '<path d="M-30 4 h-14 M30 4 h14" stroke="#c9a640" stroke-width="5"/>' + '<path d="M-26 40 l6 -8 l6 8 l-6 8 Z" fill="#c9a640" stroke="' + INK + '" stroke-width="1.2"/>';   // كتافات ونجمة
  g += R(-8, -24, 16, 26, SKIN, 2, 4) + E(0, -52, 30, 34, SKIN, 2.4);
  g += '<circle cx="-11" cy="-52" r="2.6" fill="' + INK + '"/><circle cx="11" cy="-52" r="2.6" fill="' + INK + '"/><path d="M-12 -62 h8 M4 -62 h8" stroke="' + INK + '" stroke-width="2.4"/>';
  g += o.mus ? '<path d="M-12 -38 q12 -6 24 0 q-12 6 -24 0 Z" fill="#2f2a26"/>' : "";
  g += '<path d="M-8 -30 h16" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
  g += '<path d="M-34 -74 Q0 -100 34 -74 L32 -70 L-32 -70 Z" fill="' + NAVY + '" stroke="' + INK + '" stroke-width="2"/>' + R(-34, -76, 68, 10, NAVYD, 1.6, 2) + '<path d="M-36 -66 Q0 -58 38 -66 L30 -72 L-30 -72 Z" fill="#111"/>' + circle(0, -82, 6, "#c9a640", false, 1.4);   // الكاب
  // الدراعين
  var arm = function (x0, hx, hy, col) { return '<path d="M' + x0 + ' 20 Q' + f((x0 + hx) / 2) + ' ' + f((20 + hy) / 2 + 10) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M' + x0 + ' 20 Q' + f((x0 + hx) / 2) + ' ' + f((20 + hy) / 2 + 10) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="' + NAVY + '" stroke-width="14" fill="none" stroke-linecap="round"/>' + E(hx, hy, 9, 9, SKIN, 2); };
  g += arm(-34, -40, 96);
  if (o.radio) g += arm(34, 30, -44) + R(18, -78, 16, 34, "#3b3f46", 1.8, 3) + line(28, -78, 28, -98, INK, 2.4);
  else if (o.point) g += arm(34, 110, -10);
  else g += arm(34, 40, 96);
  return G(x, y + b, s || 1, g);
}

// ══ المشرحة (رسمة واحدة للسطور 1–5) ══════════════════════════════════
function morgue(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="' + (TY + 784) + '" fill="' + TILE + '"/>', d = "";
  for (var x = -600; x < 1240; x += 52) d += "M" + x + " -600 V" + (TY + 184) + " ";
  for (var y = -600; y < TY + 184; y += 52) d += "M-600 " + y + " H1240 ";
  s += '<path d="' + d + '" stroke="#c4cfcc" stroke-width="1.4"/>';
  // تلاجة المشرحة (أدراج) على الشمال
  for (var i = 0; i < 2; i++) for (var j = 0; j < 3; j++) s += R(-20 + i * 110, 200 + j * 110, 100, 100, "#cfd3d8", 2.2, 4) + R(10 + i * 110, 240 + j * 110, 40, 10, "#8e9298", 1.4, 3);
  s += '<rect x="-600" y="' + (TY + 184) + '" width="1840" height="600" fill="' + FLOOR + '"/>' + line(-600, TY + 184, 1240, TY + 184, INK, 2.4);
  // لمبة فوق الترابيزة
  s += line(300, -200, 300, 150, INK, 4) + '<ellipse cx="300" cy="190" rx="' + f(230 + Math.sin(t * 2) * 6) + '" ry="70" fill="url(#glowW)" opacity=".8"/>' + shape("M220 190 Q300 130 380 190 Z", "#d9dcd6", true, 2.4) + E(300, 192, 70, 10, "#fff8dc", 2);
  return s;
}
function table() { return R(60, TY, 470, 18, STEEL, 2.4, 4) + '<rect x="60" y="' + TY + '" width="470" height="18" fill="url(#hatch)"/>' + R(270, TY + 18, 40, 150, "#8e9298", 2.2) + R(200, TY + 168, 180, 16, "#7b7f85", 2.2, 4); }
// الجثة نايمة على ضهرها تحت الملاية، الراس يمين. o.cold من 0 لـ1 (لون الجلد بيبهت)
function corpse(t, o) {
  o = o || {}; var c = mix(SKINB, COLD, o.cold == null ? 0.6 : o.cold), s = "";
  s += shape("M78 " + TY + " C80 " + (TY - 40) + " 100 " + (TY - 46) + " 120 " + (TY - 30) + " C160 " + (TY - 34) + " 250 " + (TY - 36) + " 300 " + (TY - 44) + " C350 " + (TY - 48) + " 395 " + (TY - 40) + " 410 " + (TY - 30) + " L410 " + TY + " Z", SHEETC, true, 2.4);
  s += '<path d="M130 ' + (TY - 24) + ' C200 ' + (TY - 16) + ' 280 ' + (TY - 20) + ' 330 ' + (TY - 16) + '" stroke="#b7c1c2" stroke-width="1.6" fill="none"/>';
  // كارت الصباع
  s += line(84, TY - 30, 70, TY + 8, INK, 1.4) + R(54, TY + 6, 34, 22, "#f6e7a8", 1.6, 3) + line(60, TY + 14, 82, TY + 14, INK, 1) + line(60, TY + 20, 76, TY + 20, INK, 1);
  s += R(400, TY - 32, 26, 24, c, 2, 6) + E(HX, HY, 34, 30, c, 2.4);
  s += '<path d="M' + (HX + 4) + ' ' + (HY - 28) + ' q6 -14 14 -4 q-2 6 -6 8" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M' + (HX + 26) + ' ' + (HY - 16) + ' C' + (HX + 44) + ' ' + (HY - 6) + ' ' + (HX + 44) + ' ' + (HY + 26) + ' ' + (HX + 20) + ' ' + (HY + 30) + ' C' + (HX + 30) + ' ' + (HY + 10) + ' ' + (HX + 26) + ' ' + (HY - 4) + ' ' + (HX + 14) + ' ' + (HY - 10) + ' Z" fill="#2b2b2b"/>';
  s += E(HX + 8, HY + 2, 6, 8, c, 1.6) + '<path d="M' + (HX - 20) + ' ' + (HY - 16) + ' q6 5 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + '<path d="M' + (HX - 22) + ' ' + (HY - 26) + ' q8 -5 15 -1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += '<path d="M404 ' + (TY - 30) + ' C380 ' + (TY - 24) + ' 350 ' + (TY - 22) + ' 318 ' + (TY - 20) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M404 ' + (TY - 30) + ' C380 ' + (TY - 24) + ' 350 ' + (TY - 22) + ' 318 ' + (TY - 20) + '" stroke="' + c + '" stroke-width="15" stroke-linecap="round" fill="none"/>' + E(306, TY - 20, 16, 10, c, 2);
  if (o.cold > 0.7) s += op((o.cold - 0.7) * 3, '<path d="M' + (HX - 30) + ' ' + (HY - 44) + ' l6 -8 l6 8 M' + (HX - 10) + ' ' + (HY - 52) + ' l6 -8 l6 8" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>');
  return s;
}
function morgueAll(t, o) { o = o || {}; return morgue(t) + (o.extra0 || "") + fikri(o.docX || 250, 500, 1, t, o.doc) + table() + corpse(t, o) + (o.extra || ""); }

// ── ألياف العضلة جوه دايرة تكبير: k = 0 مرتخية (متموجة)، 1 متخشبة (مشدودة ومقفولة) ──
function fibers(t, k) {
  var s = '<rect x="-200" y="-200" width="400" height="400" fill="' + mix("#e9a59b", "#b45a52", k) + '"/>';
  for (var i = 0; i < 6; i++) {
    var y = -125 + i * 50, d = "";
    for (var j = 0; j <= 40; j++) { var x = -200 + j * 10; d += (j ? "L" : "M") + f(x) + " " + f(y + (1 - k) * Math.sin(j * 0.6 + t * 3 + i) * 10); }
    s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round" opacity=".2"/><path d="' + d + '" stroke="' + mix("#f4c1b8", "#d27a70", k) + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
    if (k > 0.3) for (var m = 0; m < 8; m++) s += op((k - 0.3) * 1.6, line(-170 + m * 48, y - 18, -158 + m * 48, y + 18, INK, 2.6));   // جسور مقفولة
  }
  return s;
}
function lockIcon(x, y, k, open) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, '<path d="M-16 -6 V-22 A16 16 0 0 1 16 -22 V' + (open ? -34 : -6) + '" stroke="' + INK + '" stroke-width="7" fill="none"/>' + R(-24, -8, 48, 38, ORANGE, 2.4, 6) + circle(0, 10, 5, INK, false, 1)); }

// ══ قطاع جانبي للجسم نايم (السطور 6–7): الضهر عند y=0 والقدام لفوق (سالب) ══
var SB = "M178 -6 L-30 0 C-60 2 -90 -2 -110 -2 L-220 -2 C-238 -2 -246 -6 -248 -14 L-252 -50 C-248 -58 -238 -56 -236 -46 L-226 -30 L-120 -34 C-90 -40 -50 -46 -30 -48 C10 -60 60 -62 100 -64 C140 -72 170 -70 182 -56 C190 -44 190 -16 178 -6 Z";
function sideBody(t, o) {
  o = o || {}; var id = clipId(), c = mix(SKINB, COLD, 0.55), s = "", lev = o.lev || 0, fall = o.fall || 0;
  s += '<clipPath id="' + id + '"><path d="' + SB + '"/><circle cx="215" cy="-34" r="32"/></clipPath>';
  s += R(170, -44, 26, 34, c, 2, 6) + E(215, -34, 34, 31, c, 2.4) + '<path d="M232 -60 q10 -10 16 0 q-4 6 -10 6" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M196 -18 C200 0 230 4 244 -8 C230 -6 214 -10 206 -22 Z" fill="#2b2b2b"/>';
  s += shape(SB, c, false, 2.4);
  s += '<g clip-path="url(#' + id + ')">';
  if (o.xray) s += '<path d="' + SB + '" fill="#fff" opacity=".25"/>';
  for (var i = 0; i < 34; i++) {   // كرات الدم بتنزل لتحت
    var x = -230 + hash(i) * 400, y0 = -10 - hash(i + 7) * 46, y = lerp(y0, -5 - hash(i + 2) * 6, clamp(fall * (0.6 + hash(i + 4) * 0.6))), jit = (1 - fall) * Math.sin(t * 3 + i) * 3;
    s += '<circle cx="' + f(x + jit) + '" cy="' + f(y) + '" r="4.2" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="1"/>';
  }
  if (lev > 0) s += '<rect x="-260" y="' + f(-lev) + '" width="520" height="' + f(lev + 4) + '" fill="' + LIVID + '" opacity=".75"/>' + '<rect x="-260" y="' + f(-lev) + '" width="520" height="' + f(lev + 4) + '" fill="url(#hatch)"/>';
  s += '</g>';
  return s;
}
// flip من 0 (على ضهره) لـ1 (على بطنه)
function sideBodyAt(x, y, s, t, o, flip) { var fy = Math.cos(Math.PI * clamp(flip || 0)), sh = (1 - fy) / 2 * 72 * 1.7; return '<g transform="translate(' + f(x) + ' ' + f(y - sh * s) + ') scale(' + f(s) + ' ' + f(s * fy * 1.7) + ')">' + sideBody(t, o) + '</g>'; }
function slab(y) { return R(40, y, 560, 22, STEEL, 2.4, 4) + '<rect x="40" y="' + y + '" width="560" height="22" fill="url(#hatch)"/>'; }

// ══ العين ══
function eyeSide(t, n, k) {   // قطاع في العين، وn نقطة بوتاسيوم
  var s = circle(0, 0, 200, "#eaf3f6", false, 3) + '<path d="M150 -132 C230 -80 230 80 150 132" fill="#dbeef6" stroke="' + INK + '" stroke-width="3"/>';
  s += E(128, 0, 34, 90, "#f4efe0", 2.4) + '<path d="M150 -110 L150 -70 M150 70 L150 110" stroke="#6b5a3c" stroke-width="12"/>';
  s += R(-235, -14, 50, 28, "#e9c9a0", 2.2, 6);   // العصب البصري
  for (var i = 0; i < n; i++) { var a = hash(i) * 6.283, r = 30 + hash(i + 3) * 130, x = -30 + Math.cos(a + t * 0.2) * r * 0.85, y = Math.sin(a + t * 0.2) * r; s += circle(x, y, 9, ORANGE, false, 1.4) + T("K", x, y + 4, 11, "#fff", 900); }
  return s;
}
function eyeFront(t, n, open) {   // عين من قدام، وn نقطة نزيف صغيرة في البياض
  var id = clipId(), s = '<clipPath id="' + id + '"><path d="M-220 0 Q0 -150 220 0 Q0 150 -220 0 Z"/></clipPath>';
  s += '<path d="M-260 0 Q0 -200 260 0 Q0 200 -260 0 Z" fill="' + mix(SKINB, COLD, 0.5) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<g clip-path="url(#' + id + ')"><rect x="-230" y="-160" width="460" height="320" fill="#fbf7ef"/>';
  for (var i = 0; i < n; i++) { var x = (hash(i) < 0.5 ? -1 : 1) * (80 + hash(i + 1) * 120), y = (hash(i + 2) - 0.5) * 120; s += circle(x, y, 3 + hash(i + 4) * 3, "#c8342c", false, 0.6); }
  s += circle(0, 0, 78, "#7a5a3a", false, 2.6) + circle(0, 0, 34, "#1a1a1a", false, 0) + circle(-22, -24, 12, "#fff", false, 0);
  s += '</g><path d="M-220 0 Q0 -150 220 0 Q0 150 -220 0 Z" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  for (var j = 0; j < 9; j++) { var xx = -160 + j * 40; s += line(xx, -lerp(110, 72, Math.abs(xx) / 200) , xx - 6 + j, -lerp(110, 72, Math.abs(xx) / 200) - 22, INK, 2.4); }
  return s;
}

// ══ الدراع من قريب (السطور 10–11) ══
function armClose(t, o) {
  o = o || {}; var c = mix(SKINB, COLD, 0.45), s = paper();
  s += '<path d="M-60 600 C120 580 300 570 480 560" stroke="' + INK + '" stroke-width="164" stroke-linecap="round" fill="none"/><path d="M-60 600 C120 580 300 570 480 560" stroke="' + c + '" stroke-width="158" stroke-linecap="round" fill="none"/>';
  s += shape("M460 490 C520 470 600 480 650 520 C680 540 720 545 740 570 C700 585 660 580 630 578 C610 630 540 650 480 640 C440 634 420 610 420 570 Z", c, false, 2.4);
  s += '<path d="M-60 655 C120 640 300 630 480 620" stroke="' + SKINS + '" stroke-width="3" fill="none" opacity=".6"/>';
  return s;
}
function bruise(x, y, s) { return G(x, y, s, '<ellipse rx="54" ry="36" fill="#7a5a9c" opacity=".55"/><ellipse rx="34" ry="22" fill="#5a3f7a" opacity=".6"/><ellipse cx="18" cy="10" rx="24" ry="14" fill="#a3b05a" opacity=".45"/>'); }
function cut(x, y, s, alive, t) {
  var g = "";
  if (alive) g += '<ellipse rx="' + f(86 + Math.sin(t * 4) * 5) + '" ry="' + f(44 + Math.sin(t * 4) * 3) + '" fill="#e07a6e" opacity=".55"/><ellipse rx="64" ry="28" fill="#d0574a" opacity=".55"/>';
  g += '<path d="M-60 6 Q0 -10 60 -6 Q0 4 -60 6 Z" fill="' + (alive ? "#8e1f1a" : "#d9b8a8") + '" stroke="' + INK + '" stroke-width="2"/>';
  if (alive) for (var i = 0; i < 3; i++) { var p = (t * 0.7 + i / 3) % 1; g += '<path d="M' + (-30 + i * 28) + ' 4 q-4 ' + f(8 + p * 26) + ' 0 ' + f(14 + p * 30) + ' q4 -6 0 ' + f(-14 - p * 30) + ' Z" fill="#a8261f" opacity="' + f(1 - p) + '"/>'; }
  return G(x, y, s, g);
}
function ruler(x, y, k) { k = clamp(k); if (k <= 0) return ""; var s = R(0, 0, 240, 40, "#f2e6c2", 2.2, 3); for (var i = 0; i <= 24; i++) s += line(i * 10, 0, i * 10, i % 5 ? 10 : 20, INK, 1.4); s += T("سم", 214, 34, 14, INK, 700); return G(x, y + (1 - ease(k)) * 120, 1, s); }

// ══ الرقبة (أشعة) ══
function neckXray(t, crack) {
  var s = dark("#141a20") + '<ellipse cx="320" cy="520" rx="300" ry="420" fill="url(#glowW)" opacity=".06"/>';
  // حدود الراس والرقبة
  s += '<path d="M150 80 C150 -20 490 -20 490 80 C490 220 450 300 400 330 L410 760 L230 760 L240 330 C190 300 150 220 150 80 Z" fill="#2a3440" stroke="#8fb0c4" stroke-width="2.4"/>';
  s += '<path d="M190 210 C210 320 430 320 450 210" fill="none" stroke="#e8ecef" stroke-width="12" stroke-linecap="round"/>';   // الفك
  for (var i = 0; i < 7; i++) s += R(290, 300 + i * 66, 60, 50, "#c9d3db", 2, 10);   // الفقرات
  s += '<path d="M282 520 h76 v120 q-38 18 -76 0 Z" fill="#6d8fa8" opacity=".55" stroke="#8fb0c4" stroke-width="2"/>';   // الحنجرة
  // العظم اللامي (حرف U)
  var g = 0.6 + 0.4 * Math.sin(t * 4), hy = '<path d="M-70 -20 C-60 30 60 30 70 -20" stroke="#fff6d8" stroke-width="16" fill="none" stroke-linecap="round"/>';
  s += '<circle cx="320" cy="470" r="' + f(90 + 6 * g) + '" fill="url(#glowO)" opacity="' + f(0.35 + 0.3 * crack) + '"/>';
  if (crack > 0) { var gap = 10 * ease(crack); s += '<g transform="translate(' + f(320 - gap) + ' 470) rotate(' + f(-6 * crack) + ')"><clipPath id="hyL"><rect x="-90" y="-60" width="110" height="120"/></clipPath><g clip-path="url(#hyL)">' + hy + '</g></g><g transform="translate(' + f(320 + gap) + ' 470) rotate(' + f(6 * crack) + ')"><clipPath id="hyR"><rect x="20" y="-60" width="90" height="120"/></clipPath><g clip-path="url(#hyR)">' + hy + '</g></g>' + op(crack, '<path d="M340 470 l-8 10 l10 6 l-8 12" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); }
  else s += G(320, 470, 1, hy);
  return s;
}

// ══ الجسم من قدام بالأعضاء (السطور 14، 16، 18) ══
var HALF = [[17, -226], [20, -210], [56, -201], [88, -189], [103, -167], [108, -128], [112, -80], [118, -32], [125, 18], [131, 58], [122, 60], [113, 22], [103, -24], [94, -74], [88, -116], [84, -76], [80, -30], [84, 20], [90, 64], [86, 112], [78, 168], [74, 205], [66, 252], [58, 300], [56, 328], [34, 328], [30, 300], [26, 252], [22, 205], [16, 140], [8, 92], [0, 84]];
function mir(P) { return P.map(function (q) { return [-q[0], q[1]]; }); }
function smoothClosed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]);
  for (var i = 0; i < n; i++) { var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + " Z"; }
var BODY_D = smoothClosed(HALF.concat(mir(HALF).reverse().slice(1, -1)));
var HEART = [10, -138], TRACH = [[0, -238], [0, -206], [0, -186]];
function headF(c) {
  return '<path d="M-17 -240 L-19 -206 L19 -206 L17 -240 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<ellipse cx="-46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="46" cy="-280" rx="9" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-44 -290 C-46 -326 -26 -342 0 -342 C26 -342 46 -326 44 -290 C44 -262 36 -240 22 -232 C12 -226 -12 -226 -22 -232 C-36 -240 -44 -262 -44 -290 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-42 -300 C-40 -340 40 -340 42 -300 C36 -318 20 -326 0 -326 C-20 -326 -36 -318 -42 -300 Z" fill="#3b2c24" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M-24 -276 q8 4 16 0 M8 -276 q8 4 16 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M0 -268 L-4 -254 L4 -254" stroke="' + SKINS + '" stroke-width="2" fill="none"/><path d="M-10 -243 h20" stroke="' + INK + '" stroke-width="1.8"/>';
}
function lungs(op_) { return '<g opacity="' + (op_ || 0.9) + '"><path d="M-14 -186 C-50 -200 -74 -170 -76 -120 C-78 -96 -60 -86 -14 -100 Z" fill="#f4d6cf" stroke="' + INK + '" stroke-width="1.6"/><path d="M14 -186 C50 -200 74 -170 76 -120 C78 -96 60 -86 26 -100 C20 -120 14 -150 14 -186 Z" fill="#f4d6cf" stroke="' + INK + '" stroke-width="1.6"/></g>'; }
function trachea(col) { return '<path d="M0 -238 V-186 M0 -186 L-30 -160 M0 -186 L30 -160" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0 -238 V-186 M0 -186 L-30 -160 M0 -186 L30 -160" stroke="' + (col || "#f0d9c8") + '" stroke-width="9" fill="none" stroke-linecap="round"/>'; }
function heartF(t) { var k = 1 + 0.08 * Math.max(0, Math.sin(t * 7)); return G(HEART[0], HEART[1] + 20, k, '<path d="M0 26 C-24 12 -22 -12 -10 -18 C-2 -24 6 -20 8 -14 C16 -22 28 -14 24 0 C20 14 10 24 0 26 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="1.6"/>'); }
function stomachF() { return '<path d="M14 -94 C40 -100 62 -86 60 -64 C58 -44 30 -40 14 -54 C24 -64 22 -80 14 -94 Z" fill="#ead2b6" stroke="' + INK + '" stroke-width="1.4"/>'; }
function liverF() { return '<path d="M-74 -92 C-60 -100 10 -98 24 -86 C20 -60 -20 -50 -70 -56 C-80 -64 -80 -84 -74 -92 Z" fill="#c98b6e" stroke="' + INK + '" stroke-width="1.4" opacity=".85"/>'; }
function femur(mk) { return '<g transform="translate(46 150) rotate(-10)"><path d="M-10 -66 C-22 -70 -24 -54 -12 -50 L-8 50 C-20 56 -14 70 0 64 C14 70 20 56 8 50 L12 -50 C24 -54 22 -70 10 -66 Z" fill="#fbf7ea" stroke="' + INK + '" stroke-width="1.8"/><path d="M0 -44 V44" stroke="' + mix("#e9b0a0", "#c8342c", mk) + '" stroke-width="7" stroke-linecap="round"/></g>'; }
function bodyF(x, y, s, inner, t, o) {
  o = o || {}; var c = o.col || mix(SKINB, COLD, 0.35), d = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">';
  d += '<ellipse cx="0" cy="0" rx="300" ry="400" fill="url(#glowW)" opacity=".7"/>';
  d += headF(c) + shape(BODY_D, c, false, 2.4);
  d += '<path d="M-60 -198 Q-30 -190 -6 -196 M60 -198 Q30 -190 6 -196" stroke="' + SKINS + '" stroke-width="2.2" fill="none"/>';
  d += '<path d="M-56 196 q12 -12 22 0 q-10 16 -22 0 M56 196 q-12 -12 -22 0 q10 16 22 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  d += lungs() + trachea(o.trachCol) + liverF() + stomachF() + heartF(t);
  return d + (inner || "") + '</g>';
}
function diatom(x, y, s, a, kind) {   // كائن دقيق: مركب (طولاني) أو قرص
  var g = "";
  if (kind % 2) { g += '<ellipse rx="28" ry="9" fill="' + DIA + '" stroke="' + INK + '" stroke-width="1.6"/>'; for (var i = -3; i <= 3; i++) g += line(i * 7, -7, i * 7, 7, INK, 1); g += line(-22, 0, 22, 0, INK, 1); }
  else { g += circle(0, 0, 16, "#c9d46a", false, 1.6) + circle(0, 0, 6, DIA, false, 1); for (var j = 0; j < 10; j++) { var b = j / 10 * 6.283; g += line(Math.cos(b) * 7, Math.sin(b) * 7, Math.cos(b) * 15, Math.sin(b) * 15, INK, 1); } }
  return G(x, y, s, g, a);
}

// ══ المعمل ══
function tube(x, y, lv, col, lab) {
  var s = R(x - 18, y - 160, 36, 170, "#eef3f2", 2.2, 16) + '<rect x="' + (x - 15) + '" y="' + f(y + 6 - 150 * clamp(lv)) + '" width="30" height="' + f(150 * clamp(lv)) + '" rx="13" fill="' + col + '"/>' + R(x - 22, y - 176, 44, 20, "#9aa0a6", 2, 4);
  return s + T(lab, x, y + 48, 24, INK, 800);
}
function labMachine(x, y, t, k) {
  var s = R(x - 120, y - 150, 240, 170, "#d9dcd6", 2.6, 10) + '<rect x="' + (x - 120) + '" y="' + (y - 150) + '" width="240" height="170" fill="url(#hatch)"/>' + R(x - 104, y - 136, 208, 100, SCREEN, 2, 6);
  var d = ""; for (var i = 0; i <= 60; i++) { var xx = x - 96 + i * 3.2, pk = Math.exp(-Math.pow((i - 22) / 2.2, 2)) * 50 + Math.exp(-Math.pow((i - 44) / 2.6, 2)) * 34; d += (i ? "L" : "M") + f(xx) + " " + f(y - 48 - pk * clamp(k) - Math.sin(i + t * 6) * 1.5); }
  s += '<path d="' + d + '" stroke="' + ECG + '" stroke-width="2.4" fill="none"/>' + circle(x + 90, y - 10, 8, Math.sin(t * 6) > 0 ? "#7ee08a" : "#3b5a3f", false, 1.6) + R(x - 90, y - 22, 120, 20, "#3b3f46", 1.6, 4);
  return s;
}

// ══ الصين القديمة ══
function sepia() { return '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>'; }
function scroll(x, y, s, t, k) {   // كتاب قديم بيتفتح، وسطور رأسية
  var o = clamp(k), w = 220 * o, g = R(-w - 14, -170, 28 + 2 * w, 340, "#f3e6c4", 2.4, 4);
  for (var i = 0; i < 9; i++) { var xx = -w + 20 + i * (2 * w - 40) / 8; if (o > 0.2) for (var j = 0; j < 8; j++) g += op(o, line(xx - 4, -140 + j * 36, xx + 4, -128 + j * 36, INK, 3.2) + line(xx - 6, -122 + j * 36, xx + 6, -122 + j * 36, INK, 2)); }
  g += R(-w - 22, -184, 16, 368, WOOD, 2.2, 6) + R(w + 6, -184, 16, 368, WOOD, 2.2, 6);
  var p = (t * 0.6) % 1; if (o > 0.9) g += op(1 - p, '<path d="M0 -170 Q' + f(lerp(0, -w, p)) + ' -190 ' + f(lerp(w * 0.9, -w * 0.9, p)) + ' -170 V170 Q' + f(lerp(0, -w, p)) + ' 150 0 170 Z" fill="#f8eed2" stroke="' + INK + '" stroke-width="1.6"/>');
  return G(x, y, s, g);
}
function candle(x, y, t) { return R(x - 14, y - 70, 28, 70, BONE, 2, 3) + flame(x, y - 70, 0.4, t, 2) + '<circle cx="' + x + '" cy="' + (y - 90) + '" r="70" fill="url(#glowW)" opacity=".6"/>'; }
function sickle(x, y, s, a) { return G(x, y, s, R(-80, -8, 70, 16, WOOD, 2, 6) + '<path d="M-12 -4 C10 -70 90 -80 120 -30 C80 -56 30 -44 -4 6 Z" fill="#cfd3d8" stroke="' + INK + '" stroke-width="2.2"/>', a || 0); }
function farmer(x, y, s, t, o) {   // فلاح: قبعة مخروطية وجلابية
  o = o || {}; var bow = clamp(o.bow || 0), sw = Math.sin(t * 2 + (o.i || 0)) * 1.5, g = "";
  g += shape("M-34 0 L-40 150 L40 150 L34 0 Q0 -14 -34 0 Z", o.col || ROBE, true, 2.2) + line(0, 0, 0, 150, INK, 1.2, ' opacity=".5"');
  g += line(-34, 10, -44, 100, INK, 14) + line(-34, 10, -44, 100, o.col || ROBE, 10) + line(34, 10, 44, 100, INK, 14) + line(34, 10, 44, 100, o.col || ROBE, 10);
  g += E(-42, 150, 14, 6, "#3b3f46", 1.6) + E(42, 150, 14, 6, "#3b3f46", 1.6);
  var hd = '<ellipse cx="0" cy="-30" rx="22" ry="25" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2"/>';
  hd += bow > 0.5 ? '<path d="M-12 -24 q5 4 10 0 M4 -24 q5 4 10 0" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M-6 -10 q6 -4 12 0" stroke="' + INK + '" stroke-width="1.8" fill="none"/>' : '<circle cx="-8" cy="-30" r="2.4" fill="' + INK + '"/><circle cx="8" cy="-30" r="2.4" fill="' + INK + '"/><path d="M-6 -16 h12" stroke="' + INK + '" stroke-width="1.8"/>';
  hd += o.judge ? R(-26, -70, 52, 24, "#2a2622", 2, 4) + R(-40, -54, 80, 8, "#2a2622", 1, 3) : '<path d="M-48 -44 L0 -80 L48 -44 Z" fill="' + HAT + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-48 -44 L0 -80 L48 -44 Z" fill="url(#hatch)"/>';
  g += G(0, 0, 1, hd, 0).replace('<g transform="translate(0.0 0.0) scale(1.0)">', '<g transform="translate(0 ' + f(bow * 10) + ') rotate(' + f(bow * 22) + ' 0 0)">');
  return G(x, y + sw, s, g);
}
function field(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="1200" fill="#e9dcb8"/>' + sunS(520, 140, 46, t);
  s += '<path d="M-600 520 C-200 440 100 470 320 450 C520 430 800 470 1240 450 V2000 H-600 Z" fill="#c9b98a" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-600 620 H1240 V2000 H-600 Z" fill="#d9c79a"/>' + line(-600, 620, 1240, 620, INK, 2);
  for (var i = 0; i < 14; i++) s += '<path d="M' + f(-100 + i * 60) + ' 470 q6 -30 0 -50 M' + f(-90 + i * 60) + ' 470 q-6 -26 4 -44" stroke="' + OLIVE + '" stroke-width="3" fill="none"/>';
  return s;
}
var FX = [90, 200, 320, 440, 550];

// ══════════════════ المشاهد ══════════════════
// 0: مكان الحادثة: شريط الشرطة، جثة تحت ملاية على الأرض، وفكري داخل بشنطته
shot(0, camMove([320, 630, 1.3], [325, 640, 1.42]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#dcd3bf"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)"/>';
  s += '<path d="M-600 560 H1240 V2000 H-600 Z" fill="#cbbf a6"/>'.replace("cbbf a6", "cbbfa6") + line(-600, 560, 1240, 560, INK, 2.4);
  var bl = Math.sin(t * 8) > 0; s += '<circle cx="120" cy="300" r="' + f(170) + '" fill="' + (bl ? "#7fa7d9" : "#e07a6e") + '" opacity=".22"/>';
  s += tape(-40, 600, 700, 540, t);   // الشريط ورا
  // ظابطين والدكتور واقفين جنب بعض، والميت قدامهم
  s += cop(150, 470, 0.88, t, { mus: 1 }) + cop(490, 470, 0.88, t, { radio: 1, i: 2 });
  s += fikri(320, 466, 0.9, t, { hand: 0.4, hx: 60, hy: 110, held: R(-30, 0, 60, 44, "#5a4636", 2.2, 6) + R(-12, -10, 24, 12, "none", 3, 4) });
  s += G(330, 860, 1.15, shape("M-180 0 C-170 -40 -130 -48 -90 -36 C-30 -52 50 -48 100 -38 C140 -44 170 -30 176 0 Z", SHEETC, true, 2.4) + E(-180, -6, 22, 14, SHEETC, 2));
  s += tape(-40, 960, 700, 1000, t);
  s += tag("إمتى؟", 220, 322, (u - 2.4) / 0.5, BLUE, 34) + tag("إزاي؟", 430, 322, (u - 3.6) / 0.5, ORANGE, 34);
  return s;
});
// 1: المشرحة: الجسم ساكت، وعلامة استفهام
shot(1, camMove([310, 540, 1.4], [330, 540, 1.55]), function (u, d, t) {
  return morgueAll(t, { cold: 0.6 }) + qMark(300, 360, (u - 0.4) / 0.5, t, 1.1) + op(ease((u - 1) / 0.6), T("...", 380, 560, 40, GREY, 900));
});
// 2: الموت حصل إمتى؟ ساعة الحيطة
shot(2, camMove([300, 500, 1.2], [250, 400, 1.45]), function (u, d, t) {
  return morgueAll(t, { cold: 0.6, doc: { hand: 0.7, hx: -60, hy: -120 }, extra0: clock(150, 140, 70, t, 0.15) }) + tag("إمتى؟", 150, 260, (u - 1.1) / 0.5, ORANGE, 36);
});
// 3: الجسم بيبرد درجة كل ساعة: ترمومتر نازل وساعة بتجري
shot(3, camMove([340, 520, 1.05], [360, 520, 1.12]), function (u, d, t) {
  var k = clamp(u / (d - 0.4)), temp = counter(u, 0.3, d - 0.4, 37, 25);
  var s = morgueAll(t, { cold: lerp(0.0, 1, k), doc: { hand: 0.8, hx: 120, hy: 40, held: '' }, extra0: clock(150, 140, 70, t, 1.2) });
  s += therm(560, 520, 0.8, lerp(0.85, 0.35, k), lerp(0, 1, k) > 0.5 ? BLUE : ORANGE) + tag(ar(temp) + "°", 560, 220, (u - 0.3) / 0.4, k > 0.5 ? BLUE : ORANGE, 34);
  s += tag("-١° كل ساعة", 330, 330, (u - 1.4) / 0.5, BLUE, 32);
  return s;
});
// 4: العضلات بتتخشب (٢ لـ٦ ساعات، والأقصى ١٢)
shot(4, camMove([330, 450, 1.3], [340, 440, 1.4]), function (u, d, t) {
  var k = ease((u - 0.8) / (d - 1.5)), h = counter(u, 0.3, d - 0.6, 0, 12);
  var s = morgueAll(t, { cold: 1, docX: 130 });
  s += line(350, 620, 370, 520, INK, 2, ' stroke-dasharray="5 5"') + inset(380, 360, 160, G(0, 0, 1, fibers(t, k)), (u - 0.2) / 0.5);
  s += lockIcon(520, 230, (u - 2.6) / 0.4) + tag(ar(h) + " ساعة", 380, 560, (u - 0.3) / 0.4, ORANGE, 30);
  s += op(ease((u - 1.2) / 0.5), T("العضلات", 380, 180, 30, OLIVE, 900));
  return s;
});
// 5: بعد يوم أو اتنين التخشب بيروح
shot(5, camMove([340, 440, 1.4], [330, 450, 1.3]), function (u, d, t) {
  var k = 1 - ease((u - 0.4) / (d - 0.8)), h = counter(u, 0.1, d - 0.4, 12, 48);
  var s = morgueAll(t, { cold: 1, docX: 130 });
  s += line(350, 620, 370, 520, INK, 2, ' stroke-dasharray="5 5"') + inset(380, 360, 160, G(0, 0, 1, fibers(t, k)), 1);
  s += lockIcon(520, 230, 1, k < 0.5) + tag(ar(h) + " ساعة", 380, 560, 1, BLUE, 30);
  return s;
});
// 6: الدم بيقف وينزل بالجاذبية لأوطى حتة
shot(6, camMove([390, 520, 1.6], [380, 560, 1.85]), function (u, d, t) {
  var fall = ease((u - 0.6) / (d - 1.2)), s = paper() + slab(612);
  s += sideBodyAt(320, 612, 1.05, t, { fall: fall, lev: 8 * fall, xray: 1 }, 0);
  s += arrows(t, 400, 380, 400, 500, 3, BLUE, 90) + op(ease((u - 0.8) / 0.5), T("الجاذبية", 400, 360, 28, BLUE, 900));
  s += label(380, 606, 300, 700, "الضهر", OLIVE, ease((u - 3.0) / 0.6), 26);
  return s;
});
// 7: البقع البنفسجي في الضهر، والجسم يتقلب على بطنه: حد حرّكها
shot(7, camMove([380, 560, 1.85], [380, 540, 1.6]), function (u, d, t) {
  var fl = ease((u - 2.0) / 0.9), s = paper() + slab(612);
  s += sideBodyAt(320, 612, 1.05, t, { fall: 1, lev: lerp(8, 18, ease(u / 1.2)) }, fl);
  s += label(360, fl > 0.5 ? 500 : 604, 470, fl > 0.5 ? 400 : 700, "بقع بنفسجي", ORANGE, ease((u - 0.5) / 0.5) * (1 - clamp((u - 1.8) / 0.2)) + clamp((u - 3.1) / 0.3), 26);
  s += tag("نايم على بطنه!", 400, 330, (u - 3.0) / 0.4, INK, 24) + tag("حد حرّكها", 400, 700, (u - 3.8) / 0.4, ORANGE, 38);
  return s;
});
// 8: البوتاسيوم في سائل العين بيزيد زي العداد
shot(8, camMove([320, 500, 0.95], [320, 480, 1.05]), function (u, d, t) {
  var k = clamp(u / (d - 0.4)), s = paper();
  s += G(320, 440, 1.3, eyeSide(t, Math.round(lerp(4, 40, k)), k));
  s += label(240, 420, 160, 780, "البوتاسيوم", ORANGE, ease((u - 1.0) / 0.6), 28);
  var bar = R(440, 690, 150, 34, BONE, 2.4, 8) + '<rect x="443" y="693" width="' + f(144 * k) + '" height="28" rx="6" fill="' + ORANGE + '"/>' + T("K+", 515, 680, 26, INK, 900);
  s += op(ease((u - 0.4) / 0.5), bar) + tag("⏱ " + ar(counter(u, 0.4, d - 0.4, 1, 24)) + " ساعة", 320, 860, (u - 2.2) / 0.4, BLUE, 30);
  return s;
});
// 9: السؤال الأهم: مات إزاي؟
shot(9, camMove([320, 520, 1.3], [320, 520, 1.45]), function (u, d, t) {
  return morgueAll(t, { cold: 0.8 }) + qMark(320, 330, (u - 0.2) / 0.4, t, 1.3) + tag("مات إزاي؟", 320, 760, (u - 1.0) / 0.4, ORANGE, 44);
});
// 10: الفحص من برّه: كدمة وجرح، مسطرة، وفلاش الكاميرا
shot(10, camMove([280, 560, 1.55], [290, 560, 1.7]), function (u, d, t) {
  var fl = Math.max(0, 1 - Math.abs(u - 1.2) / 0.2, 1 - Math.abs(u - 2.4) / 0.2), s = armClose(t);
  s += bruise(170, 580, 1) + cut(380, 568, 0.9, false, t) + op(1, '<path d="M380 568 m-50 4 Q380 556 430 560" stroke="#7a2a24" stroke-width="5" fill="none"/>');
  s += ruler(120, 620, (u - 2.0) / 0.6) + G(420, 430, 1.2, camIcon(fl)) + '<rect x="-600" y="-600" width="1840" height="2200" fill="#fff" opacity="' + f(fl * 0.55) + '"/>';
  s += label(170, 580, 170, 440, "كدمة", BLUE, ease((u - 2.6) / 0.5), 28) + label(380, 568, 330, 720, "جرح", ORANGE, ease((u - 1.4) / 0.5), 28);
  return s;
});
// 11: جرح وهو عايش (نزيف والتهاب) وجرح بعد الموت (باهت)
shot(11, camMove([290, 570, 1.6], [290, 570, 1.5]), function (u, d, t) {
  var s = armClose(t) + cut(140, 586, 1, true, t) + cut(420, 566, 1, false, t);
  s += tag("عايش", 140, 450, (u - 0.6) / 0.4, BLUE, 32) + tag("بعد الموت", 400, 450, (u - 3.0) / 0.4, ORANGE, 32);
  s += op(ease((u - 1.6) / 0.5), T("نزيف والتهاب", 150, 720, 26, BLOOD, 900)) + op(ease((u - 3.6) / 0.5), T("مفيش", 420, 720, 26, GREY, 900));
  return s;
});
// 12: نقط حمرا صغيرة في بياض العين
shot(12, camMove([320, 520, 1.05], [320, 520, 1.25]), function (u, d, t) {
  var n = Math.round(lerp(0, 46, ease((u - 0.6) / 1.6))), s = paper() + G(320, 520, 1.05, eyeFront(t, n));
  s += label(150, 500, 140, 760, "نقط حمرا", ORANGE, ease((u - 1.6) / 0.5), 28) + tag("النفس اتقطع؟", 320, 300, (u - 2.8) / 0.4, BLUE, 32);
  return s;
});
// 13: العظم اللامي في الرقبة، ولو مكسور: خنق بالإيد
shot(13, camMove([320, 520, 1.0], [320, 470, 1.35]), function (u, d, t) {
  var s = neckXray(t, ease((u - 2.0) / 0.5));
  s += label(380, 476, 460, 640, "العظم اللامي", "#e9c46a", ease((u - 0.8) / 0.6), 26);
  s += tag("خنق بالإيد", 320, 820, (u - 3.0) / 0.4, ORANGE, 32);
  return s;
});
// 14: الحريق: هباب جوه القصبة الهوائية = كان بيتنفس
shot(14, camMove([320, 420, 1.3], [320, 360, 1.6]), function (u, d, t) {
  var k = ease((u - 0.6) / 2.2), s = paper();
  for (var i = 0; i < 6; i++) s += flame(40 + i * 110, 1000, 1.2, t, i);
  s += bodyF(320, 600, 1.2, '', t, { trachCol: mix("#f0d9c8", "#2a2622", k) });
  for (var m = 0; m < 3; m++) s += flame(90 + m * 30, 330 + m * 20, 0.8, t, m);
  var P = [[150, 230], [250, 270], [322, 600 - 246 * 1.2], [320, 600 - 238 * 1.2], [320, 600 - 186 * 1.2], [290, 600 - 160 * 1.2]];
  for (var j = 0; j < 10; j++) { var p = (t * 0.5 + j / 10) % 1, q = along(P, p); s += circle(q[0] + Math.sin(j + t * 3) * 4, q[1], 4.5, "#3b3f46", false, 0.8); }
  s += label(322, 600 - 210 * 1.2, 400, 250, "هباب", ORANGE, ease((u - 1.4) / 0.5), 28) + tag("كان بيتنفس", 320, 130, (u - 3.0) / 0.4, BLUE, 30);
  return s;
});
// 15: الدياتومات: كائنات دقيقة في المية
shot(15, camMove([320, 540, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfe2ee"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".4"/>', w = "";
  for (var i = 0; i <= 40; i++) w += (i ? "L" : "M") + f(-100 + i * 22) + " " + f(240 + Math.sin(i * 0.5 + t * 2) * 10);
  s += '<path d="' + w + ' V2000 H-100 Z" fill="' + WATER + '" opacity=".55" stroke="' + INK + '" stroke-width="2.4"/>';
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="#dcecf4"/>';
  for (var j = 0; j < 12; j++) inner += diatom(-150 + hash(j) * 300 + Math.sin(t + j) * 10, -150 + hash(j + 5) * 300 + Math.cos(t * 0.8 + j) * 10, 1.3, t * 20 + j * 40, j);
  s += inset(320, 560, 200, inner, (u - 0.3) / 0.5) + label(400, 520, 520, 860, "الدياتومات", OLIVE, ease((u - 1.6) / 0.6), 28);
  return s;
});
// 16: الدياتومات من الرئة للقلب لنخاع العضم = غرق وهو عايش
var PATH16 = [[0, -226], [0, -190], [-30, -150], [HEART[0], HEART[1]], [2, -100], [2, -20], [2, 50], [28, 90], [42, 130], [46, 150]];
shot(16, camMove([320, 500, 1.0], [340, 640, 1.25]), function (u, d, t) {
  var mk = ease((u - 2.4) / 1.0), inner = femur(mk);
  for (var i = 0; i < 7; i++) { var p = ((t * 0.35 + i / 7) % 1) * clamp(u / 1.5), q = along(PATH16, p); inner += diatom(q[0], q[1], 0.35, t * 60 + i * 50, i); }
  var s = paper() + bodyF(320, 560, 1.15, inner, t);
  var bi = '<rect x="-150" y="-150" width="300" height="300" fill="#f6dccf"/><rect x="-60" y="-150" width="120" height="300" fill="#fbf7ea" stroke="' + INK + '" stroke-width="2"/><rect x="-30" y="-150" width="60" height="300" fill="#d26b5e"/>';
  for (var j = 0; j < 6; j++) bi += diatom(-10 + hash(j) * 20, -120 + j * 48 + Math.sin(t * 2 + j) * 6, 0.8, t * 30 + j * 60, j);
  s += inset(520, 780, 110, bi, (u - 2.6) / 0.5) + label(373, 732, 340, 900, "نخاع العضم", OLIVE, ease((u - 2.4) / 0.5), 24);
  s += tag("غرق وهو عايش", 320, 160, (u - 4.0) / 0.4, BLUE, 30);
  return s;
});
// 17: عينات للمعمل: دم ومعدة وكبد، والجهاز بيدور على سم أو دوا
shot(17, camMove([320, 600, 1.2], [320, 590, 1.28]), function (u, d, t) {
  var s = paper() + R(-100, 700, 840, 30, WOOD, 2.4, 4);
  s += tube(140, 690, ease((u - 0.2) / 1.0) * 0.8, BLOOD, "دم") + tube(220, 690, ease((u - 0.7) / 1.0) * 0.6, "#d9c46a", "معدة") + tube(300, 690, ease((u - 1.2) / 1.0) * 0.5, "#8a5a3e", "كبد");
  s += labMachine(450, 690, t, ease((u - 2.4) / 1.0));
  s += tag("سم؟", 400, 450, (u - 3.0) / 0.4, ORANGE, 34) + tag("دوا؟", 540, 450, (u - 3.8) / 0.4, BLUE, 34);
  return s;
});
// 18: الأكل في المعدة: بتفضى في ٤ لـ٦ ساعات
shot(18, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var k = ease((u - 0.6) / (d - 1.2)), s = paper();
  s += shape("M200 260 C330 220 470 300 460 440 C450 580 330 640 230 560 C180 520 230 470 260 450 C290 420 240 360 200 330 Z", "#ead2b6", true, 3) + '<path d="M200 260 C180 220 160 200 150 160" stroke="' + INK + '" stroke-width="30" fill="none"/><path d="M200 260 C180 220 160 200 150 160" stroke="#ead2b6" stroke-width="24" fill="none"/>';
  s += '<path d="M240 560 C220 620 260 680 340 680 C420 680 440 740 400 780" stroke="' + INK + '" stroke-width="30" fill="none"/><path d="M240 560 C220 620 260 680 340 680 C420 680 440 740 400 780" stroke="#f0cdb0" stroke-width="24" fill="none"/>';
  for (var i = 0; i < 14; i++) { var x = 260 + hash(i) * 160, y = 330 + hash(i + 3) * 200, r = 14 * (1 - k * (0.6 + hash(i + 1) * 0.5)); if (r > 1) s += circle(x + Math.sin(t * 2 + i) * 3, y, r, i % 3 ? "#c99a5a" : "#8fb36a", false, 1.4); }
  for (var j = 0; j < 4; j++) { var q = along([[240, 560], [250, 640], [340, 680], [420, 720], [400, 780]], (t * 0.3 + j / 4) % 1); s += circle(q[0], q[1], 6, "#c99a5a", false, 1); }
  s += clock(520, 230, 70, t, 0.8) + label(300, 420, 120, 820, "المعدة", OLIVE, ease((u - 0.4) / 0.5), 28) + tag("٤–٦ ساعات", 470, 860, (u - 2.6) / 0.4, ORANGE, 32);
  return s;
});
// 19: بعد أيام: الدبان بيحط بيضه، والحشرات بتبقى ساعة
shot(19, camMove([330, 620, 1.45], [330, 620, 1.6]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#dcd3bf"/><path d="M-600 560 H1240 V2000 H-600 Z" fill="#cbbfa6"/>' + line(-600, 560, 1240, 560, INK, 2.4);
  s += shape("M150 760 C160 720 200 712 240 724 C300 708 380 712 430 722 C470 716 500 730 506 760 Z", SHEETC, true, 2.4);
  for (var i = 0; i < 10; i++) s += op(ease((u - 2.4) / 0.6), E(250 + (i % 5) * 9, 768 + Math.floor(i / 5) * 7, 4, 2.6, "#fffbe8", 1));
  s += flies(t, 330, 640, 170, 60, 5, 0.9) + calPage(470, 470, "يوم " + ar(Math.max(1, counter(u, 0.3, 2.0, 1, 3))), (u - 0.2) / 0.4);
  s += label(268, 772, 340, 830, "بيض", OLIVE, ease((u - 2.6) / 0.5), 26) + tag("الحشرات = ساعة", 300, 880, (u - 3.6) / 0.4, ORANGE, 28);
  return s;
});
// 20: أول كتاب في الطب الشرعي، الصين ١٢٤٧
shot(20, camMove([330, 540, 1.2], [330, 520, 1.35]), function (u, d, t) {
  var s = sepia() + R(-100, 760, 840, 40, WOOD, 2.4, 4) + scroll(320, 520, 1, t, ease((u - 0.2) / 1.0)) + candle(560, 760, t);
  s += tag("الصين", 200, 300, (u - 1.4) / 0.4, BLUE, 34) + tag("١٢٤٧", 450, 300, (u - 2.4) / 0.4, ORANGE, 40);
  return s;
});
// 21: القاضي جمع الفلاحين، وكل واحد حط منجله على الأرض في الشمس
shot(21, camMove([320, 560, 1.3], [320, 590, 1.4]), function (u, d, t) {
  var s = field(t);
  for (var i = 0; i < 5; i++) { s += farmer(FX[i], 520, 0.8, t, { i: i }); var k = ease((u - 1.2 - i * 0.35) / 0.4); s += op(k, sickle(FX[i] - 10, lerp(620, 740, k), 0.55, -10 + i * 6)); }
  s += farmer(320, 340, 0.7, t, { judge: 1, col: "#7a2a24" }) + T("القاضي", 320, 280, 24, INK, 900);
  return s;
});
// 22: الدبان راح على منجل واحد بس، وصاحبه اعترف
shot(22, camMove([320, 620, 1.35], [300, 660, 1.55]), function (u, d, t) {
  var s = field(t), conv = ease((u - 0.4) / 1.6);
  for (var i = 0; i < 5; i++) { s += farmer(FX[i], 520, 0.8, t, { i: i, bow: i === 2 ? ease((u - 2.8) / 0.6) : 0 }); s += sickle(FX[i] - 10, 740, 0.55, -10 + i * 6); }
  s += flies(t, 300, 720, 260, 90, 7, 0.8, conv) + ring(300, 722, 70, t, ease((u - 1.8) / 0.6));
  s += tag("آثار دم مش باينة", 310, 840, (u - 1.6) / 0.4, ORANGE, 28) + tag("اعترف!", 320, 370, (u - 3.0) / 0.4, ORANGE, 40);
  return s;
});
