
// ══════════ إضافات فيديو رجب ══════════
var NAVY = "#26324a", NAVYD = "#1b2335", MOONC = "#f3dc9a", SAND = "#e3c58f", SANDD = "#c9a56a", SILVER = "#b9bec6", GREENS = "#3f8a5a";
function sky(t, n) {
  var s = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + NAVY + '"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".08"/>';
  for (var i = 0; i < (n || 60); i++) { var tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.7 + hash(i) * 1.6) + i)); s += '<circle cx="' + f(-60 + hash(i) * 760) + '" cy="' + f(-60 + hash(i + 9) * 760) + '" r="' + f(1.3 + hash(i + 4) * 2) + '" fill="#efe6cf" opacity="' + tw.toFixed(2) + '"/>'; }
  return s;
}
// هلال: فتحته لليمين. glow نور حواليه
function crescent(x, y, r, t, glow, rot) {
  var d = "M0 " + f(-r) + " A" + f(r) + " " + f(r) + " 0 0 0 0 " + f(r) + " A" + f(r * 0.52) + " " + f(r) + " 0 0 1 0 " + f(-r) + " Z";
  var g = glow ? '<circle cx="-' + f(r * 0.4) + '" r="' + f(r * 2.4 + Math.sin(t * 2) * 6) + '" fill="url(#glowW)" opacity="' + f(glow) + '"/>' : "";
  return G(x, y, 1, g + '<path d="' + d + '" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>', rot == null ? -20 : rot);
}
// جامع: (x قاعدة النص، y الأرض)
function mosque(x, y, s, t, o) {
  o = o || {}; var dome = o.dome || "#d9c08a", wall = o.wall || "#efe3c4", g = "";
  g += R(-150, -120, 300, 120, wall, 2.4) + '<rect x="-150" y="-120" width="300" height="120" fill="url(#hatch)" opacity=".5"/>';
  g += '<path d="M-90 -120 C-90 -230 90 -230 90 -120 Z" fill="' + dome + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 -150 C-50 -190 -20 -205 0 -208" stroke="#fff" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/>';
  g += line(0, -208, 0, -236, INK, 3) + crescent(0, -248, 12, t, 0, 90);
  [-1, 1].forEach(function (k) { if (o.minarets === 1 && k < 0) return; g += R(k * 190 - 14, -300, 28, 300, wall, 2.4) + R(k * 190 - 20, -220, 40, 12, dome, 2) + '<path d="M' + f(k * 190 - 14) + ' -300 L' + f(k * 190) + ' -340 L' + f(k * 190 + 14) + ' -300 Z" fill="' + dome + '" stroke="' + INK + '" stroke-width="2.2"/>'; });
  for (var i = 0; i < 4; i++) { var wx = -116 + i * 70; g += '<path d="M' + f(wx) + ' -20 V-70 C' + f(wx) + ' -90 ' + f(wx + 30) + ' -90 ' + f(wx + 30) + ' -70 V-20 Z" fill="' + (o.lit ? "#f3d27a" : "#c9b48d") + '" stroke="' + INK + '" stroke-width="2"/>'; }
  return G(x, y, s, g);
}
function skyline(y, t) {
  var s = "", xs = [-40, 60, 150, 470, 560, 650];
  xs.forEach(function (x, i) { var h = 120 + hash(i) * 120, w = 80 + hash(i + 2) * 30; s += R(x - w / 2, y - h, w, h + 400, NAVYD, 2); for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) if (hash(i * 9 + r * 3 + c) > 0.45) s += R(x - w / 2 + 14 + c * (w / 2 - 6), y - h + 20 + r * 34, 16, 18, "#f0d58a", 0, 1); });
  return s + mosque(320, y, 0.85, t, { dome: "#c9a24a", wall: "#3a4766", lit: 1 }) + R(-600, y, 1840, 600, NAVYD, 0);
}
// نتيجة حيطة كبيرة: day الرقم، mon اسم الشهر، yr السنة. flip من 0 لـ1 (بتقلب لفوق)
function calBig(x, y, s, day, mon, yr, flip) {
  var sy = flip == null ? 1 : Math.abs(Math.cos(clamp(flip) * Math.PI / 2));
  var g = R(-130, -150, 260, 300, INK, 0, 14) + R(-136, -156, 260, 300, BONE, 2.8, 14) + R(-136, -156, 260, 70, "#2f6b4f", 2.8, 14) + R(-136, -110, 260, 24, "#2f6b4f", 0) + circle(-80, -156, 9, INK) + circle(68, -156, 9, INK);
  g += T(mon, -6, -104, 36, "#fff3cf", 900);
  g += '<g transform="translate(0 -70) scale(1 ' + f(sy) + ') translate(0 70)">' + T(day, -6, 60, 120, INK, 900) + (yr ? T(yr, -6, 118, 30, GREY, 800) : "") + '</g>';
  return G(x, y, s, g);
}
// ── عجلة الشهور الهجري ──
var MONTHS = [["محرم"], ["صفر"], ["ربيع", "الأول"], ["ربيع", "الآخر"], ["جمادى", "الأولى"], ["جمادى", "الآخرة"], ["رجب"], ["شعبان"], ["رمضان"], ["شوال"], ["ذو", "القعدة"], ["ذو", "الحجة"]];
var WX = 320, WY = 560, WR1 = 112, WR2 = 280;
function wedge(i, r1, r2, ox, oy) {
  var a0 = (-90 + i * 30 - 15 + 1) * Math.PI / 180, a1 = (-90 + i * 30 + 15 - 1) * Math.PI / 180, cx = WX + (ox || 0), cy = WY + (oy || 0);
  return "M" + f(cx + Math.cos(a0) * r1) + " " + f(cy + Math.sin(a0) * r1) + " L" + f(cx + Math.cos(a0) * r2) + " " + f(cy + Math.sin(a0) * r2) + " A" + r2 + " " + r2 + " 0 0 1 " + f(cx + Math.cos(a1) * r2) + " " + f(cy + Math.sin(a1) * r2) + " L" + f(cx + Math.cos(a1) * r1) + " " + f(cy + Math.sin(a1) * r1) + " A" + r1 + " " + r1 + " 0 0 0 " + f(cx + Math.cos(a0) * r1) + " " + f(cy + Math.sin(a0) * r1) + " Z";
}
function wAng(i) { return (-90 + i * 30) * Math.PI / 180; }
// o.n: عدد الشهور الظاهرة، o.sac: [قوة النور لكل شهر حرام]، o.pull: شهر بيطلع لبره، o.dim: تغميق الباقي، o.center: رسمة النص
function wheel(t, o) {
  o = o || {}; var s = "", n = o.n == null ? 12 : o.n;
  s += '<circle cx="' + WX + '" cy="' + WY + '" r="' + f(WR2 + 18) + '" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 12; i++) {
    var k = pop(clamp(n - i)); if (k <= 0) continue;
    var sac = (o.sac && o.sac[i]) || 0, pull = (o.pull === i ? (o.pk || 1) * 60 : 0), dim = o.dim && !sac && o.pull !== i ? o.dim : 0;
    var ox = Math.cos(wAng(i)) * pull, oy = Math.sin(wAng(i)) * pull, col = sac > 0 ? GREENS : (i % 2 ? "#e9dcc2" : "#efe5cf");
    var w = '<path d="' + wedge(i, WR1, WR2, ox, oy) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.2" opacity="' + f(1 - dim * 0.6) + '"/>';
    if (sac > 0) w += '<path d="' + wedge(i, WR1, WR2, ox, oy) + '" fill="#fff" opacity="' + f(0.18 + 0.12 * Math.sin(t * 5 + i)) + '"/>';
    var lx = WX + ox + Math.cos(wAng(i)) * 200, ly = WY + oy + Math.sin(wAng(i)) * 200, nm = MONTHS[i], tc = sac > 0 ? "#fff8e0" : INK;
    if (nm.length === 1) w += T(nm[0], lx, ly + 9, 27, tc, 900);
    else w += T(nm[0], lx, ly - 6, 22, tc, 800) + T(nm[1], lx, ly + 22, 22, tc, 800);
    s += op(1 - dim * 0.5, G(WX, WY, k, G(-WX, -WY, 1, w)));
  }
  s += '<circle cx="' + WX + '" cy="' + WY + '" r="' + f(WR1 - 4) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  return s + (o.center || "");
}
// قوس حوالين مجموعة شهور (من i0 لـi1 مع عقارب الساعة)
function arcBracket(i0, i1, r, col, k, t) {
  if (k <= 0) return ""; var a0 = wAng(i0) - 0.24, a1 = a0 + (wAng(i1) + 0.24 - a0) * clamp(k), rr = r + Math.sin(t * 5) * 4;
  return '<path d="M' + f(WX + Math.cos(a0) * rr) + ' ' + f(WY + Math.sin(a0) * rr) + ' A' + f(rr) + ' ' + f(rr) + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + f(WX + Math.cos(a1) * rr) + ' ' + f(WY + Math.sin(a1) * rr) + '" stroke="' + col + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
}
// كارت الآية: سطور بالرسم العثماني، n كام سطر ظهر (كسور = fade)
function verseCard(y, lines, sz, n, cols) {
  var h = 70 + lines.length * sz * 1.55, s = card(30, y, 580, h, "#fbf4df") + '<rect x="46" y="' + f(y + 16) + '" width="548" height="' + f(h - 32) + '" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/><rect x="58" y="' + f(y + 28) + '" width="524" height="' + f(h - 56) + '" rx="8" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
  lines.forEach(function (ln, i) { s += QT(ln, 320, y + 50 + sz * 1.05 + i * sz * 1.55, sz, (cols && cols[i]) || INK, clamp(n - i)); });
  return s;
}
// حبة تمر وكوباية مية
function dateFruit(x, y, s, rot) { return G(x, y, s, E(0, 0, 26, 15, "#7a3b1f", 2.2) + '<path d="M-14 -6 q12 -6 26 0" stroke="#b5683e" stroke-width="3" fill="none" stroke-linecap="round"/>', rot || 0); }
function waterGlass(x, y, s, t) { var w = Math.sin(t * 3) * 2; return G(x, y, s, clipD("M-40 -90 L-32 40 L32 40 L40 -90 Z", R(-50, -40 + w, 100, 100, "#a9d3e8", 0)) + '<path d="M-40 -90 L-32 40 L32 40 L40 -90" fill="none" stroke="' + INK + '" stroke-width="2.6"/><path d="M-28 -70 L-22 26" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>'); }
// سبحة بتلف
function tasbih(x, y, s, t) {
  var g = "", n = 22; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.8, px = Math.cos(a) * 70, py = Math.sin(a) * 90; g += circle(px, py, 11, i === 0 ? "#c9a24a" : "#6b8f5a", false, 1.8); }
  return G(x, y, s, g + R(-8, 90, 16, 40, "#c9a24a", 1.8, 4) + '<path d="M0 130 l-12 30 M0 130 l12 30 M0 130 v34" stroke="#c9a24a" stroke-width="3"/>');
}
// صندوق صدقة وعملة بتقع (p من 0 لـ1)
function charityBox(x, y, s, p) {
  var g = R(-90, -60, 180, 130, "#4f7aa0", 2.6, 10) + '<rect x="-90" y="-60" width="180" height="130" fill="url(#hatch)"/>' + R(-40, -66, 80, 12, INK, 0, 4) + T("صدقة", 0, 30, 36, "#fff", 900);
  var c = wrap(p, 0, 1), cy = lerp(-220, -60, c * c);
  if (c < 0.98) g += G(0, cy, 1, E(0, 0, 24, 24, "#e2b84a", 2.4) + T("١", 0, 10, 26, "#8a6a1f", 900));
  return G(x, y, s, g);
}
// إيدين مرفوعين بالدعاء (من الجنب، الكفوف لفوق)
function duaHands(x, y, s, t) {
  var b = Math.sin(t * 1.6) * 3, g = "";
  [-1, 1].forEach(function (k) {
    // الدراع جاي من تحت من الجنب، والكف مفتوح لفوق
    g += '<path d="M' + f(k * 230) + ' 330 L' + f(k * 90) + ' 60" stroke="' + INK + '" stroke-width="64" stroke-linecap="round"/><path d="M' + f(k * 230) + ' 330 L' + f(k * 90) + ' 60" stroke="' + SHIRT + '" stroke-width="56" stroke-linecap="round"/>';
    var hand = shape("M-40 30 C-60 0 -70 -40 -60 -60 C-50 -74 -36 -60 -34 -40 L-30 -96 C-28 -112 -10 -112 -10 -96 L-8 -104 C-6 -120 12 -120 12 -104 L14 -96 C16 -110 34 -108 32 -92 L32 -70 C34 -84 50 -82 48 -66 L44 10 C40 34 20 44 0 44 C-20 44 -32 40 -40 30 Z", SKINB, false, 2.6);
    hand += '<path d="M-24 -10 q20 10 50 -2" stroke="' + SKINS + '" stroke-width="2.4" fill="none"/>';
    g += G(k * 80, 10 + b, 1.15, '<g transform="scale(' + (-k) + ' 1)">' + hand + '</g>', k * -12);
  });
  return G(x, y, s, g);
}
// ختم أحمر بيتدق: p من 0 لـ1
function stamp(x, y, text, p, rot) {
  if (p <= 0) return ""; var sc = p < 0.4 ? lerp(2.2, 1, ease(p / 0.4)) : 1, o = clamp(p / 0.3);
  return op(o, G(x, y, sc, R(-150, -46, 300, 92, "none", 0, 12) + '<rect x="-150" y="-46" width="300" height="92" rx="12" fill="none" stroke="#b8353a" stroke-width="7"/>' + T(text, 0, 16, 48, "#b8353a", 900), rot == null ? -8 : rot));
}
// فانوس رمضان
function fanous(x, y, s, t, k) {
  if (k <= 0) return ""; var sw = Math.sin(t * 1.8) * 5, g = "";
  g += '<circle cx="0" cy="40" r="' + f(150 + Math.sin(t * 4) * 8) + '" fill="url(#glowO)" opacity="' + f(0.7 * k) + '"/>';
  g += line(0, -170, 0, -110, INK, 3) + circle(0, -112, 12, "none", false, 3);
  g += '<path d="M-40 -60 L0 -100 L40 -60 Z" fill="#c9a24a" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-60 -60 L60 -60 L46 110 L-46 110 Z" fill="#f3c25a" stroke="' + INK + '" stroke-width="2.8"/>';
  g += '<path d="M-60 -60 L60 -60 L46 110 L-46 110 Z" fill="#fff6c8" opacity="' + f(0.35 + 0.2 * Math.sin(t * 7)) + '"/>';
  g += '<path d="M-20 -60 L-16 110 M20 -60 L16 110 M-58 0 H58 M-52 60 H52" stroke="#a5731f" stroke-width="3" fill="none"/>';
  g += '<path d="M-46 110 L-30 150 L30 150 L46 110 Z" fill="#c9a24a" stroke="' + INK + '" stroke-width="2.6"/>' + E(0, 30, 10, 18, "#ff9b3a", 0);
  return G(x, y, s * pop(k), g, sw);
}
// نبتة على مراحل: g من 0 (بذرة) لـ1 (سنبلة)
function plant(x, y, s, g, t) {
  var out = R(-110, 0, 220, 50, "#8a6a3e", 2.4, 6) + '<rect x="-110" y="0" width="220" height="50" fill="url(#soilDots)"/>';
  if (g < 0.2) out += E(0, 2, 12, 8, "#c9a26a", 2);
  else {
    var h = lerp(20, 190, clamp((g - 0.2) / 0.8)), sw = Math.sin(t * 2) * 4;
    out += '<path d="M0 0 Q' + f(sw) + ' ' + f(-h / 2) + ' ' + f(sw * 1.5) + ' ' + f(-h) + '" stroke="#5f8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>';
    out += shape("M0 " + f(-h * 0.35) + " C-30 " + f(-h * 0.45) + " -46 " + f(-h * 0.3) + " -50 " + f(-h * 0.2) + " C-30 " + f(-h * 0.2) + " -10 " + f(-h * 0.25) + " 0 " + f(-h * 0.35) + " Z", "#7aa35a", false, 2);
    out += shape("M0 " + f(-h * 0.55) + " C30 " + f(-h * 0.65) + " 46 " + f(-h * 0.5) + " 50 " + f(-h * 0.4) + " C30 " + f(-h * 0.4) + " 10 " + f(-h * 0.45) + " 0 " + f(-h * 0.55) + " Z", "#7aa35a", false, 2);
    if (g > 0.75) { var k = clamp((g - 0.75) / 0.25); for (var i = 0; i < 6; i++) out += E(sw * 1.5 + (i % 2 ? 9 : -9) * k, -h + 10 + i * 13 * k, 9 * k, 13 * k, "#e2b84a", 1.6); }
  }
  return G(x, y, s, out);
}
function wateringCan(x, y, s, t, k) { if (k <= 0) return ""; var g = R(-60, -40, 110, 80, "#7aa6c8", 2.6, 10) + '<path d="M50 -20 L120 -70 L128 -60 L58 0 Z" fill="#7aa6c8" stroke="' + INK + '" stroke-width="2.4"/><path d="M-60 -20 C-100 -20 -100 30 -60 30" stroke="' + INK + '" stroke-width="8" fill="none"/>'; for (var i = 0; i < 6; i++) { var p = wrap(t * 1.5 + i / 6, 0, 1); g += op(1 - p, dropS(130 + p * 10 + (i % 3) * 6, -60 + p * 140, 0.25, "#8cc4e4")); } return G(x, y, s * pop(k), g, -16); }
function sickle(x, y, s, t) { return G(x, y, s, R(-10, 0, 20, 90, "#9a6a3e", 2.2, 5) + '<path d="M0 0 C-10 -80 60 -120 110 -90 C70 -90 30 -60 20 0 Z" fill="' + SILVER + '" stroke="' + INK + '" stroke-width="2.4"/>', Math.sin(t * 3) * 10); }
// خيمة صحرا
function tent(x, y, s, col) { return G(x, y, s, '<path d="M-110 0 L0 -120 L110 0 Z" fill="' + (col || "#b07f4e") + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-110 0 L0 -120 L110 0 Z" fill="url(#hatch)"/><path d="M0 -120 L-30 0 L30 0 Z" fill="#3a2a1e" stroke="' + INK + '" stroke-width="2"/>'); }
function fire(x, y, s, t) { var g = R(-40, -6, 80, 12, "#6b4a2e", 2, 4); for (var i = 0; i < 3; i++) { var h = 50 + 20 * Math.sin(t * 9 + i * 2); g += '<path d="M' + f(-20 + i * 20) + ' 0 C' + f(-34 + i * 20) + ' ' + f(-h * 0.5) + ' ' + f(-14 + i * 20) + ' ' + f(-h * 0.8) + ' ' + f(-20 + i * 20 + Math.sin(t * 7 + i) * 6) + ' ' + f(-h) + ' C' + f(-4 + i * 20) + ' ' + f(-h * 0.7) + ' ' + f(-4 + i * 20) + ' ' + f(-h * 0.3) + ' ' + f(-20 + i * 20) + ' 0 Z" fill="' + (i === 1 ? "#f3c25a" : "#e07b39") + '" stroke="' + INK + '" stroke-width="1.8"/>'; } return G(x, y, s, '<circle cy="-30" r="' + f(110 + Math.sin(t * 8) * 8) + '" fill="url(#glowO)" opacity=".7"/>' + g); }
function dunes(y) { return '<path d="M-600 ' + y + ' C-200 ' + f(y - 60) + ' 100 ' + f(y + 20) + ' 320 ' + f(y - 30) + ' C520 ' + f(y - 70) + ' 800 ' + f(y + 10) + ' 1240 ' + f(y - 20) + ' L1240 2000 L-600 2000 Z" fill="' + SAND + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-600 ' + f(y + 90) + ' C-100 ' + f(y + 40) + ' 300 ' + f(y + 120) + ' 1240 ' + f(y + 70) + ' L1240 2000 L-600 2000 Z" fill="' + SANDD + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
// كتاب حديث مقفول
function hadithBook(x, y, s) { return G(x, y, s, R(-90, -120, 180, 240, "#7a3b2e", 2.6, 8) + R(-70, -100, 140, 200, "none", 0) + '<rect x="-70" y="-100" width="140" height="200" rx="6" fill="none" stroke="#c9a24a" stroke-width="3"/>' + T("الحديث", 0, -10, 32, "#f3dc9a", 900) + T("الشريف", 0, 34, 28, "#f3dc9a", 800) + R(-96, -120, 14, 240, "#5a2a20", 2.2, 4)); }
// شبكة شهر رجب (أول يوم خميس). hl(d) بيرجع لون التمييز أو null
var WD = ["سبت", "أحد", "اتنين", "تلات", "أربع", "خميس", "جمعة"];
function monthGrid(x, y, t, o) {
  o = o || {}; var cw = 80, ch = 74, s = card(x - 290, y - 140, 580, 600, "#fbf8ee") + R(x - 290, y - 140, 580, 70, "#2f6b4f", 2.6, 14) + T("رجب ١٤٤٨", x, y - 92, 36, "#fff3cf", 900);
  for (var c = 0; c < 7; c++) { var cx = x + 240 - c * cw, act = (c === 2 && o.mon) || (c === 5 && o.thu); if (act) s += R(cx - 36, y - 64, 72, 440, OLIVE, 0, 12, ' opacity="' + f(0.25 * (c === 2 ? o.mon : o.thu)) + '"'); s += T(WD[c], cx, y - 34, 20, act ? OLIVE : GREY, 800); }
  for (var d = 1; d <= 30; d++) {
    var idx = d - 1 + 5, col = idx % 7, row = Math.floor(idx / 7), cx = x + 240 - col * cw, cy = y + row * ch + 14, white = d >= 13 && d <= 15;
    var wk = white ? clamp(o.white - (d - 13) * 0.35) : 0;
    if (wk > 0) s += G(cx, cy, pop(wk), '<circle r="' + f(32 + Math.sin(t * 4 + d) * 2) + '" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="2.4"/>');
    s += T(ar(d), cx, cy + 12, 30, wk > 0 ? INK : INK, 800);
  }
  return s;
}

// ════════════════ المشاهد ════════════════
// 0: سما بالليل فوق المدينة، الهلال بيطلع، والنتيجة بتقلب من «٣٠ جمادى الآخرة» لـ«١ رجب»
shot(0, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = sky(t) + crescent(450, 230, 62, t, ease((u - 0.3) / 0.8), -20) + skyline(760, t);
  var fl = clamp((u - 1.6) / 0.5), nw = fl > 0.5;
  s += calBig(190, 640, 0.95, nw ? "١" : "٣٠", nw ? "رجب" : "جمادى الآخرة", nw ? "١٤٤٨ هـ" : "", nw ? 1 - (fl - 0.5) * 2 : fl * 2);
  if (nw) s += sparkle(190, 620, t, ease((u - 2.1) / 0.4), 6, 150);
  return s;
});
// 1: طب ليه رجب من الأشهر الحُرُم؟ وإيه اللي نعمله؟
shot(1, camMove([320, 540, 1.05], [320, 520, 1.0]), function (u, d, t) {
  var s = sky(t) + crescent(330, 380, 110, t, 0.9, -20);
  s += qMark(470, 270, (u - 0.2) / 0.4, t);
  s += tag("الأشهر الحُرُم", 300, 640, (u - 0.6) / 0.4, "#2f6b4f", 36);
  s += tag("نعمل إيه؟", 320, 790, (u - 1.9) / 0.4, ORANGE, 34);
  return s;
});
// 2: السنة الهجري ١٢ شهر (العجلة بتتملي)
shot(2, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var n = clamp(u / 1.5) * 12;
  return paper() + wheel(t, { n: n, center: T(ar(Math.floor(n)), WX, WY + 26, 78, ORANGE, 900) }) + tag("السنة الهجري", 320, 200, (u - 0.1) / 0.4, INK, 30);
});
// 3: سورة التوبة: منها أربعة حرم
shot(3, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + mushaf(320, 790, 1.15, t, ease((u - 0.1) / 0.8));
  s += verseCard(100, ["﴿ إِنَّ عِدَّةَ ٱلشُّهُورِ عِندَ ٱللَّهِ ٱثۡنَا عَشَرَ شَهۡرࣰا", "فِي كِتَٰبِ ٱللَّهِ يَوۡمَ خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ", "مِنۡهَآ أَرۡبَعَةٌ حُرُمࣱۚ ﴾"], 37, (u - 0.3) / 0.5, [INK, INK, MGREEN]);
  s += tag("سورة التوبة ٣٦", 320, 560, (u - 1.4) / 0.4, MGREEN, 26);
  return s;
});
// 4: الأربعة: ذو القعدة، ذو الحجة، المحرم… ورجب
var SAC = [10, 11, 0, 6];
function sacAt(u, times) { var a = []; SAC.forEach(function (i, k) { a[i] = ease((u - times[k]) / 0.3); }); return a; }
shot(4, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var a = sacAt(u, [0.6, 1.4, 2.1, 3.0]);
  return paper() + wheel(t, { sac: a, center: T(ar(SAC.filter(function (i) { return a[i] > 0.5; }).length), WX, WY + 26, 78, GREENS, 900) }) + tag("الأشهر الحُرُم", 320, 200, (u - 0.1) / 0.4, "#2f6b4f", 30);
});
// 5: تلاتة ورا بعض… ورجب لوحده في النص
shot(5, camMove([320, 560, 1.0], [320, 590, 1.0]), function (u, d, t) {
  var a = sacAt(9, [0, 0, 0, 0]), s = paper() + wheel(t, { sac: a, dim: ease((u - 1.4) / 0.4) * 0.6 });
  s += arcBracket(10, 12, WR2 + 34, ORANGE, ease((u - 0.1) / 0.8), t);
  s += tag("٣ ورا بعض", 320, 175, (u - 0.6) / 0.4, ORANGE, 28);
  s += ring(WX + Math.cos(wAng(6)) * 196, WY + Math.sin(wAng(6)) * 196, 78, t, ease((u - 1.5) / 0.6));
  s += tag("لوحده", 320, 950, (u - 1.9) / 0.4, "#2f6b4f", 32);
  return s;
});
// 6: رجب الفرد (الشهر بيطلع لوحده برا العجلة)
shot(6, camMove([320, 590, 1.0], [320, 620, 0.96]), function (u, d, t) {
  var a = sacAt(9, [0, 0, 0, 0]), s = paper() + wheel(t, { sac: a, dim: 0.6, pull: 6, pk: ease((u - 0.1) / 0.6) });
  s += tag("رجب الفرد", 320, 960, (u - 0.7) / 0.4, ORANGE, 40) + sparkle(320, 820, t, ease((u - 0.8) / 0.4), 5, 150);
  return s;
});
// 7: الترجيب = التعظيم
shot(7, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), w = clamp((u - 0.2) / 0.9), id = "rv" + (++CLIPN);
  s += '<clipPath id="' + id + '"><rect x="' + f(620 - 600 * w) + '" y="140" width="' + f(600 * w) + '" height="260"/></clipPath><g clip-path="url(#' + id + ')">' + T("الترجيب", 320, 330, 130, BLUE, 900) + '</g>';
  s += arrow(320, 400, 320, 560, INK, 6, ease((u - 1.1) / 0.4));
  var k = pop((u - 1.4) / 0.4);
  if (k > 0) s += G(320, 720, k, '<circle r="' + f(190 + Math.sin(t * 3) * 6) + '" fill="url(#glowO)" opacity=".55"/>' + T("التعظيم", 0, 40, 120, ORANGE, 900)) + sparkle(320, 700, t, k, 6, 230);
  return s;
});
// 8: العرب كانوا بيعظّموه قبل الإسلام: صحرا بالليل وخيام ونار
shot(8, camMove([320, 560, 1.06], [300, 560, 1.0]), function (u, d, t) {
  var s = sky(t) + crescent(470, 200, 56, t, 0.8, -20) + dunes(700);
  s += tent(150, 760, 1.2, "#b07f4e") + tent(470, 740, 0.95, "#9a6a3e") + fire(320, 860, 1.1, t);
  s += figure(230, 900, 0.75, t, "#c9b48d") + figure(410, 900, 0.75, t + 1, "#b9a27a");
  s += tag("قبل الإسلام", 320, 1000, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 9: فلا تظلموا فيهن أنفسكم
shot(9, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + mushaf(320, 790, 1.15, t, 1);
  s += verseCard(200, ["﴿ فَلَا تَظۡلِمُواْ فِيهِنَّ أَنفُسَكُمۡۚ ﴾"], 56, (u - 1.1) / 0.6, [MGREEN]);
  s += tag("عن الأشهر الحُرُم", 320, 130, (u - 0.2) / 0.4, INK, 26);
  return s;
});
// 10: الذنب أتقل… والطاعة أجرها أعظم
shot(10, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), dropP = ease((u - 0.3) / 0.5), hit = u > 0.8 && u < 1.0 ? 6 : 0;
  s += card(40, 200, 270, 640, "#f8f2e4") + card(330, 200, 270, 640, "#f8f2e4");
  s += T("الذنب", 175, 270, 40, ORANGE, 900) + T("الطاعة", 465, 270, 40, GREENS, 900);
  // الذنب: وزن تقيل بيقع
  s += R(70, 760, 210, 30, "#8a8070", 2.4, 4) + G(175, lerp(330, 640 + hit, dropP), 1, shape("M-60 0 L-80 120 L80 120 L60 0 Z", "#4a4440", true, 2.6) + R(-24, -24, 48, 30, "none", 0) + '<path d="M-24 0 C-24 -34 24 -34 24 0" stroke="' + INK + '" stroke-width="7" fill="none"/>' + T("×٢", 0, 84, 44, "#fff", 900));
  s += tag("أتقل", 175, 330, (u - 1.0) / 0.4, ORANGE, 30);
  // الطاعة: نجوم بتتجمع
  var nS = Math.floor(clamp((u - 1.6) / 1.4) * 9);
  for (var i = 0; i < nS; i++) s += star(400 + (i % 3) * 65, 720 - Math.floor(i / 3) * 70, 28 + Math.sin(t * 4 + i) * 3, "#f2c14e");
  s += tag("أعظم", 465, 330, (u - 2.0) / 0.4, GREENS, 30);
  return s;
});
// 11: طب نعمل إيه في رجب؟
shot(11, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + crescent(460, 260, 60, t, 0.6, -20) + qMark(320, 500 + Math.abs(Math.sin(t * 5)) * -20, (u - 0.1) / 0.4, t);
  s += tag("نعمل إيه؟", 320, 720, (u - 0.5) / 0.4, ORANGE, 40);
  return s;
});
// 12: مفيش عبادة مخصوصة لرجب جت في حديث صحيح
shot(12, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + hadithBook(320, 330, 1.0);
  s += tag("عبادة مخصوصة لرجب بس؟", 320, 620, (u - 0.2) / 0.4, INK, 28);
  s += crossMark(320, 515, 1.0, (u - 1.0) / 0.4);
  s += tag("مفيش حديث صحيح", 320, 820, (u - 1.8) / 0.4, ORANGE, 32);
  return s;
});
// 13: الصيام في الأشهر الحرم عموماً حاجة حلوة (فطار وقت المغرب)
shot(13, camMove([320, 560, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var sun = lerp(260, 420, clamp(u / 3)), s = '<rect x="-600" y="-600" width="1840" height="2400" fill="#f3d9b0"/>' + '<circle cx="320" cy="' + f(sun) + '" r="80" fill="#e8843a" stroke="' + INK + '" stroke-width="2.4"/>' + dunes(430).replace(new RegExp(SAND, "g"), "#d9b27a");
  s += R(60, 700, 520, 34, "#9a6a3e", 2.6, 6) + R(90, 734, 24, 200, "#7a5230", 2.2) + R(526, 734, 24, 200, "#7a5230", 2.2);
  s += E(220, 690, 110, 20, "#e9dcc2", 2.4);
  for (var i = 0; i < 6; i++) s += dateFruit(160 + (i % 3) * 56, 672 - Math.floor(i / 3) * 18, 0.9, (i * 30) % 60 - 30);
  s += waterGlass(440, 660, 1.0, t);
  s += tag("صيام", 320, 160, (u - 0.6) / 0.4, GREENS, 40);
  return s;
});
// 14: الاتنين والخميس… والأيام البيض ١٣ و١٤ و١٥
shot(14, camMove([320, 560, 0.98], [320, 590, 1.0]), function (u, d, t) {
  var s = paper() + monthGrid(320, 420, t, { mon: ease((u - 0.2) / 0.4), thu: ease((u - 0.9) / 0.4), white: (u - 2.0) / 0.5 });
  s += tag("الأيام البيض", 320, 980, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 15: الاستغفار والصدقة وقراية القرآن
shot(15, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k1 = pop((u - 0.3) / 0.4), k2 = pop((u - 1.3) / 0.4), k3 = pop((u - 2.3) / 0.4);
  if (k1 > 0) s += G(160, 330, k1, tasbih(0, 0, 1.15, t) + T("استغفار", 0, 200, 32, GREENS, 900));
  if (k2 > 0) s += G(480, 330, k2, charityBox(0, 40, 1.15, t * 0.8) + T("صدقة", 0, 170, 32, BLUE, 900));
  if (k3 > 0) s += G(320, 760, k3, mushaf(0, 0, 0.75, t, 1, "سُورَةُ الفَاتِحَةِ") + T("قرآن", 0, 220, 32, ORANGE, 900));
  return s;
});
// 16: اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان
shot(16, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = sky(t, 40) + '<path d="M240 -200 L400 -200 L520 800 L120 800 Z" fill="#fff3c8" opacity="' + f(0.12 + 0.05 * Math.sin(t * 3)) + '"/>';
  s += duaHands(320, 720, 1.25, t);
  s += op((u - 0.6) / 0.5, card(50, 120, 540, 260, "#fbf4df") + T("اللهم بارك لنا", 320, 200, 40, INK, 900) + T("في رجب وشعبان", 320, 262, 40, INK, 900) + T("وبلّغنا رمضان", 320, 330, 40, GREENS, 900));
  return s;
});
// 17: سنده ضعيف… بس الدعاء بمعناه مفيهوش مشكلة
shot(17, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + card(50, 160, 540, 300, "#fbf4df") + T("اللهم بارك لنا", 320, 250, 40, INK, 900) + T("في رجب وشعبان", 320, 315, 40, INK, 900) + T("وبلّغنا رمضان", 320, 385, 40, GREENS, 900);
  s += tag("الحديث", 320, 140, 1, GREY, 24);
  s += stamp(330, 330, "سنده ضعيف", (u - 0.5) / 0.6);
  s += check(220, 700, (u - 2.0) / 0.4) + tag("الدعاء بمعناه", 400, 700, (u - 2.2) / 0.4, GREENS, 30);
  return s;
});
// 18: الإسراء والمعراج ٢٧ رجب؟ والعلما اختلفوا في تاريخه
shot(18, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = sky(t), bk = ease((u - 0.4) / 1.0);
  s += '<path d="M290 680 L350 680 L' + f(420 + Math.sin(t * 2) * 10) + ' ' + f(680 - 760 * bk) + ' L' + f(220 + Math.sin(t * 2) * 10) + ' ' + f(680 - 760 * bk) + ' Z" fill="#fff3c8" opacity="' + f(0.35 * bk) + '"/>';
  s += mosque(320, 820, 1.0, t, { dome: SILVER, wall: "#e6d8bd", lit: 1 }) + R(-600, 820, 1840, 600, NAVYD, 2.4);
  s += tag("المسجد الأقصى", 320, 900, (u - 0.6) / 0.4, INK, 26);
  var k = (u - 1.8) / 0.4;
  if (k > 0) s += calBig(170, 260, 0.62 * pop(k), "٢٧", "رجب", "", 0);
  s += qMark(470, 260, (u - 3.6) / 0.4, t) + tag("العلماء اختلفوا", 320, 470, (u - 4.0) / 0.4, ORANGE, 28);
  return s;
});
// 19: من بكرة… رمضان فاضل عليه حوالي شهرين
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), pts = [[490, 300], [320, 300], [150, 300]], nm = ["رجب", "شعبان", "رمضان"];
  for (var i = 0; i < 3; i++) { var k = pop((u - 0.2 - i * 0.5) / 0.4); if (k > 0) s += G(pts[i][0], pts[i][1], k, circle(0, 0, 62, i === 2 ? "#f3dc9a" : BONE, false, 2.6) + crescent(-4, 0, 30, t, 0, -20) + T(nm[i], 0, 108, 30, i === 2 ? ORANGE : INK, 900)); }
  s += arrow(420, 300, 392, 300, INK, 4, ease((u - 0.6) / 0.3)) + arrow(250, 300, 222, 300, INK, 4, ease((u - 1.1) / 0.3));
  s += fanous(320, 640, 1.1, t, (u - 1.0) / 0.5);
  s += nb("≈ " + ar(counter(u, 1.2, 2.8, 0, 59)) + " يوم", 320, 900, (u - 1.2) / 0.4, 26);
  return s;
});
// 20: رجب الزرع… شعبان السقي… رمضان الحصاد
shot(20, camMove([320, 540, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), ts = [0.9, 2.3, 3.6], nm = ["رجب: الزرع", "شعبان: السقي", "رمضان: الحصاد"], cl = [OLIVE, BLUE, ORANGE];
  for (var i = 0; i < 3; i++) {
    var y = 100 + i * 300, k = pop((u - ts[i] + 0.5) / 0.4); if (k <= 0) continue;
    var act = u > ts[i] - 0.5 && (i === 2 || u < ts[i + 1] - 0.5);
    s += G(320, y + 130, k, G(-320, -y - 130, 1, card(40, y, 560, 270, act ? "#fff6dc" : "#f8f2e4") + T(nm[i], 430, y + 70, 34, cl[i], 900) +
      plant(190, y + 225, 0.85, i === 0 ? clamp((u - ts[0] + 0.3) / 1) * 0.15 : i === 1 ? 0.25 + clamp((u - ts[1] + 0.4) / 1.2) * 0.45 : 1, t) +
      (i === 0 ? G(330, y + 140, 1, E(0, 0, 14, 9, "#c9a26a", 2) , 0) : i === 1 ? wateringCan(330, y + 150, 0.7, t, 1) : sickle(440, y + 210, 0.7, t))));
  }
  return s;
});
// 21: وتابعنا عشان نكمّل مع بعض لحد رمضان: كارت الصفحة والإيد بتدوس «متابعة»
shot(21, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var pr = u > 1.2, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - 0.4) / 0.8) - ease((u - 1.5) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > 1.1 && u < 1.3 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - 1.2) / 0.4), 6, 170);
  s += tag("مع بعض لحد رمضان", 320, 1000, (u - 1.8) / 0.4, ORANGE, 26);
  return s;
});
