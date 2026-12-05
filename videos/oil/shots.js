// البترول: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور من 5 لـ16 كلها على رسمة واحدة: قطاع تحت الأرض (geo) فيه الطبقات والغطا والبترول، وفوقه البرج والبير والمضخة.
var STILL = {};
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function cardBox(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, cardBox(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function shadeC(hex, k) { k = k == null ? 0.8 : k; var n = parseInt(hex.slice(1), 16), r = (n >> 16) * k, g = ((n >> 8) & 255) * k, b = (n & 255) * k; return "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")"; }
var OIL = "#2b2420", OILH = "#5a4a3a", WATER = "#8fb0c9", STEEL = "#9aa0a6", WOOD = "#9b6b3f", SAND = "#d6bc8e", SHALE = "#bfae93", SOIL = "#d8c49c", CAP = "#8f8577", RES = "#d9c08a", BASE = "#a89c86", MUD = "#8a6a4a";

// ══ القطاع تحت الأرض ═══════════════════════════════════
var SURF = 380, OWC = 1000, WX = 320;
function capTop(x) { var d = x - 320; return 800 + 0.00045 * d * d; }
function capBot(x) { return capTop(x) + 55; }
function resBot(x) { return capBot(x) + 150; }
function cf(v) { return typeof v === "function" ? v : function () { return v; }; }
// شريط بين حدين (رقم أو دالة في x)، من x0 لـx1
function band(top, bot, fill, x0, x1, ex) {
  top = cf(top); bot = cf(bot); x0 = x0 == null ? -700 : x0; x1 = x1 == null ? 1340 : x1; var d = "", st = (x1 - x0) / 60;
  for (var x = x0; x <= x1 + 0.1; x += st) d += (d ? " L" : "M") + f(x) + " " + f(top(x));
  for (var x2 = x1; x2 >= x0 - 0.1; x2 -= st) d += " L" + f(x2) + " " + f(Math.max(top(x2), bot(x2)));
  return '<path d="' + d + ' Z" fill="' + fill + '"' + (ex || "") + '/>';
}
function edge(fn, w, col) { fn = cf(fn); var d = ""; for (var x = -700; x <= 1340; x += 34) d += (d ? " L" : "M") + f(x) + " " + f(fn(x)); return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none"/>'; }
function oilTop(x) { return capBot(x); }
function oilBot(x) { return Math.max(capBot(x), Math.min(resBot(x), OWC)); }
// o.oil (0..1) ظهور البترول، o.lake بحيرة وهمية، o.water (0..1) جبهة المية من بير الحقن، o.drain (0..1) قد إيه البترول قل
function geo(t, o) {
  o = o || {}; var s = paper();
  s += band(SURF, 470, SOIL) + band(SURF, 470, "url(#soilDots)");
  s += band(470, 640, SHALE) + band(470, 640, "url(#hatch)");
  s += band(640, capTop, SAND) + band(640, capTop, "url(#soilDots)", null, null, ' opacity=".6"');
  s += band(capTop, capBot, CAP) + band(capTop, capBot, "url(#hatchD)");
  s += band(capBot, resBot, RES) + band(capBot, resBot, "url(#soilDots)");
  var ok = o.oil == null ? 1 : o.oil;
  if (ok > 0) {
    s += band(oilTop, oilBot, OIL, null, null, ' opacity="' + f(0.88 * ok * (1 - 0.45 * (o.drain || 0))) + '"');
    s += band(oilTop, oilBot, "url(#hatchW)", null, null, ' opacity="' + f(ok) + '"');
    for (var i = 0; i < 18; i++) { var px = 60 + hash(i) * 520, py = lerp(oilTop(px) + 10, oilBot(px) - 8, hash(i + 5)), a = 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)); if (oilBot(px) - oilTop(px) > 20) s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="2.4" fill="#e8c27a" opacity="' + f(a * ok) + '"/>'; }
    s += band(function (x) { return Math.max(OWC, capBot(x)); }, resBot, WATER, null, null, ' opacity="' + f(0.8 * ok) + '"');
  }
  if (o.water > 0) { var xf = lerp(600, 360, o.water); s += band(oilTop, resBot, WATER, xf, 660, ' opacity=".9"') + band(oilTop, resBot, "url(#hatchW)", xf, 660); }
  s += band(resBot, 2600, BASE) + band(resBot, 2600, "url(#hatch)");
  s += edge(SURF, 3) + edge(470, 1.6) + edge(640, 1.6) + edge(capTop, 2.4) + edge(capBot, 2.4) + edge(resBot, 1.8);
  return s;
}
// البير: wd عمقه (y)، o.casing و o.cement (0..1)، o.pipe ماسورة الحفر، o.mud (0..1) سريان الطين، o.perf خروم، o.flow (0..1) البترول طالع، o.lift ارتفاع عمود البترول
function well(t, o) {
  o = o || {}; var wd = o.wd || 900, h = wd - SURF, s = "";
  s += R(WX - 15, SURF, 30, h, "#4a3f35", 1.6);
  if (o.cement > 0) { var ch = h * clamp(o.cement); s += R(WX - 15, wd - ch, 30, ch, CONC, 1.4) + '<rect x="' + f(WX - 15) + '" y="' + f(wd - ch) + '" width="30" height="' + f(ch) + '" fill="url(#hatchD)"/>'; }
  if (o.casing > 0) { var cl = h * clamp(o.casing); s += R(WX - 10, SURF, 20, cl, STEEL, 1.4) + R(WX - 6, SURF, 12, cl, "#3a332c", 0); }
  if (o.pipe) { s += R(WX - 4, SURF - 40, 8, h + 20, "#7b8289", 1.2); s += shape("M" + f(WX - 9) + " " + f(wd - 22) + " H" + f(WX + 9) + " L" + f(WX + 6) + " " + f(wd - 4) + " H" + f(WX - 6) + " Z", "#c7ccd2", false, 1.4); }
  if (o.mud > 0) {
    for (var i = 0; i < 10; i++) { var u1 = ((t * 0.5 + i / 10) % 1); s += '<circle cx="' + f(WX) + '" cy="' + f(lerp(SURF - 20, wd - 20, u1)) + '" r="2.4" fill="' + MUD + '" opacity="' + f(o.mud) + '"/>'; }
    for (var j = 0; j < 14; j++) { var u2 = ((t * 0.4 + j / 14) % 1), side = j % 2 ? -1 : 1; s += '<rect x="' + f(WX + side * 9 - 2) + '" y="' + f(lerp(wd - 10, SURF, u2)) + '" width="4" height="4" fill="#d6c7a8" stroke="' + INK + '" stroke-width=".6" opacity="' + f(o.mud) + '"/>'; }
  }
  if (o.perf > 0) for (var p = 0; p < 4; p++) { var py = wd - 30 - p * 26; s += '<path d="M' + f(WX - 15) + ' ' + f(py) + ' h' + f(-34 * o.perf) + ' M' + f(WX + 15) + ' ' + f(py + 13) + ' h' + f(34 * o.perf) + '" stroke="' + OIL + '" stroke-width="5" stroke-linecap="round"/>'; }
  if (o.lift > 0) { var top = lerp(wd, SURF, clamp(o.lift)); s += R(WX - 6, top, 12, wd - top, OIL, 0); }
  if (o.flow > 0) for (var k = 0; k < 12; k++) { var u3 = ((t * 0.6 + k / 12) % 1), yy = lerp(wd - 10, SURF, u3); if (yy >= lerp(wd, SURF, clamp(o.lift == null ? 1 : o.lift))) s += '<circle cx="' + f(WX + Math.sin(k) * 2) + '" cy="' + f(yy) + '" r="2.6" fill="#e8c27a" opacity="' + f(o.flow) + '"/>'; }
  return s;
}
// برج الحفر: (x, yB) الأرض، k ظهوره من تحت لفوق، o.block مكان البكرة المتحركة (y)، o.stand ماسورة متعلقة
function derrick(x, yB, t, k, o) {
  o = o || {}; k = k == null ? 1 : clamp(k); if (k <= 0) return ""; var H = 280, top = yB - 34 - H, s = "", id = "dk" + (++CLIPN);
  var lt = function (y) { return lerp(x - 58, x - 16, (yB - 34 - y) / H); }, rt = function (y) { return lerp(x + 58, x + 16, (yB - 34 - y) / H); };
  var d = seg(x - 58, yB - 34, x - 16, top) + seg(x + 58, yB - 34, x + 16, top);
  for (var i = 0; i < 7; i++) { var y1 = yB - 34 - i * H / 7, y2 = y1 - H / 7; d += seg(lt(y1), y1, rt(y1), y1) + seg(lt(y1), y1, rt(y2), y2) + seg(rt(y1), y1, lt(y2), y2); }
  d += seg(lt(top), top, rt(top), top);
  var inner = members(d, 3.2, CR);
  inner += R(x - 24, top - 16, 48, 16, "#7b6f5f", 1.8, 3);
  var by = o.block == null ? top + 70 : o.block;
  inner += '<path d="M' + f(x - 6) + ' ' + f(top) + ' V' + f(by) + ' M' + f(x + 6) + ' ' + f(top) + ' V' + f(by) + '" stroke="' + INK + '" stroke-width="1.4"/>' + R(x - 13, by, 26, 26, TERRA, 1.8, 4);
  if (o.stand) inner += R(x - 4, by + 26, 8, o.stand, "#7b8289", 1.3);
  inner += R(x - 4, by + 26 + (o.stand || 0), 8, Math.max(0, yB - 34 - (by + 26 + (o.stand || 0))), "#7b8289", 1.3);
  inner += R(x - 92, yB - 40, 184, 12, "#7b6f5f", 2, 2) + '<rect x="' + f(x - 92) + '" y="' + f(yB - 40) + '" width="184" height="12" fill="url(#hatch)"/>';
  inner += members(seg(x - 80, yB - 28, x - 80, yB) + seg(x + 80, yB - 28, x + 80, yB) + seg(x - 80, yB, x - 40, yB - 28) + seg(x + 80, yB, x + 40, yB - 28), 3, "#7b6f5f");
  inner += R(x + 96, yB - 56, 70, 56, BONE, 2, 4) + R(x + 108, yB - 46, 24, 18, "#9fb3c2", 1.4, 2);
  s += '<clipPath id="' + id + '"><rect x="' + f(x - 200) + '" y="' + f(lerp(yB + 2, top - 30, k)) + '" width="400" height="' + f(H + 100) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>';
  return s;
}
// المضخة اللي شكلها راس حصان: الراس فوق البير عند (x, yB)
function pumpjack(x, yB, t, sp) {
  var a = Math.sin(t * (sp || 2.2)) * 0.22, px = x + 120, py = yB - 150, s = "";
  s += R(x - 30, yB - 12, 300, 12, "#7b6f5f", 2, 2);
  s += members(seg(px - 40, yB - 12, px, py) + seg(px + 40, yB - 12, px, py) + seg(px - 26, yB - 60, px + 26, yB - 60), 5, CR);
  var cxk = x + 230, cyk = yB - 66, ca = t * (sp || 2.2) - Math.PI / 2, pinx = cxk + Math.cos(ca) * 34, piny = cyk + Math.sin(ca) * 34;
  var ex = px + Math.cos(a) * 100, ey = py + Math.sin(a) * 100, hx = px - Math.cos(a) * 120, hy = py - Math.sin(a) * 120;
  s += R(cxk - 18, cyk, 36, yB - 12 - cyk, "#7b6f5f", 2, 2);
  s += '<g transform="rotate(' + f(ca * 57.3) + ' ' + f(cxk) + ' ' + f(cyk) + ')">' + R(cxk - 8, cyk - 8, 60, 16, "#5c544a", 1.8, 3) + shape("M" + f(cxk + 40) + " " + f(cyk - 34) + " A40 40 0 0 1 " + f(cxk + 40) + " " + f(cyk + 34) + " Z", ORANGE, true, 2) + '</g>';
  s += line(pinx, piny, ex, ey, INK, 7) + line(pinx, piny, ex, ey, "#7b8289", 4);
  s += '<g transform="rotate(' + f(a * 57.3) + ' ' + f(px) + ' ' + f(py) + ')">' + R(px - 124, py - 9, 232, 18, CR, 2.2, 3) + '<rect x="' + f(px - 124) + '" y="' + f(py - 9) + '" width="232" height="18" fill="url(#hatch)"/>';
  s += shape("M" + f(px - 120) + " " + f(py - 22) + " Q" + f(px - 160) + " " + f(py + 4) + " " + f(px - 128) + " " + f(py + 44) + " L" + f(px - 112) + " " + f(py + 30) + " Q" + f(px - 132) + " " + f(py + 4) + " " + f(px - 106) + " " + f(py - 14) + " Z", ORANGE, true, 2.2) + '</g>';
  s += circle(px, py, 8, "#5c544a", false, 1.8);
  s += line(hx - 22, hy + 36, x, yB - 34, INK, 2) + R(x - 3, yB - 40, 6, 28, STEEL, 1.4);
  s += R(x - 16, yB - 16, 32, 16, "#6b7d3c", 1.8, 2) + '<path d="M' + f(x + 16) + ' ' + f(yB - 8) + ' H' + f(x + 60) + '" stroke="' + INK + '" stroke-width="6"/>';
  return s;
}
function wellhead(x, yB, t, on) { var s = R(x - 10, yB - 70, 20, 70, STEEL, 1.8, 2) + R(x - 24, yB - 52, 48, 12, "#c94f2e", 1.6, 3) + R(x - 24, yB - 28, 48, 12, "#c94f2e", 1.6, 3) + R(x + 10, yB - 64, 70, 12, STEEL, 1.6) + circle(x, yB - 76, 10, "#c94f2e", false, 1.6); if (on) for (var i = 0; i < 4; i++) { var u = (t * 0.9 + i / 4) % 1; s += circle(x + 20 + u * 60, yB - 58, 3, OIL, false, 0.5); } return s; }
// عربية وبنزينة (للسطر 0)
function car(x, y, t) { var s = shape("M" + f(x - 120) + " " + f(y - 20) + " L" + f(x - 110) + " " + f(y - 56) + " L" + f(x - 60) + " " + f(y - 62) + " L" + f(x - 30) + " " + f(y - 98) + " L" + f(x + 60) + " " + f(y - 98) + " L" + f(x + 96) + " " + f(y - 62) + " L" + f(x + 124) + " " + f(y - 56) + " L" + f(x + 126) + " " + f(y - 20) + " Z", "#5b7fa3", true, 2.4); s += shape("M" + f(x - 22) + " " + f(y - 90) + " L" + f(x + 14) + " " + f(y - 90) + " L" + f(x + 14) + " " + f(y - 64) + " L" + f(x - 46) + " " + f(y - 64) + " Z", "#cfe0ea", false, 1.6) + shape("M" + f(x + 24) + " " + f(y - 90) + " L" + f(x + 56) + " " + f(y - 90) + " L" + f(x + 80) + " " + f(y - 64) + " L" + f(x + 24) + " " + f(y - 64) + " Z", "#cfe0ea", false, 1.6); return s + circle(x - 70, y - 18, 22, "#3b3f46", false, 2.2) + circle(x - 70, y - 18, 8, CONC) + circle(x + 74, y - 18, 22, "#3b3f46", false, 2.2) + circle(x + 74, y - 18, 8, CONC) + R(x - 104, y - 50, 14, 10, "#2b2b2b", 1.2, 2); }
function fuelPump(x, y, t) { var s = R(x - 34, y - 160, 68, 160, ORANGE, 2.4, 6) + '<rect x="' + f(x - 34) + '" y="' + f(y - 160) + '" width="68" height="160" fill="url(#hatch)"/>' + R(x - 24, y - 146, 48, 36, "#2d3a22", 1.6, 3) + T(ar(((t * 7) % 40).toFixed(1)), x, y - 120, 18, "#b6c99a", 800); s += '<path d="M' + f(x - 34) + ' ' + f(y - 80) + ' Q' + f(x - 80) + ' ' + f(y - 20) + ' ' + f(x - 108) + ' ' + f(y - 78) + '" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(x - 128, y - 86, 26, 12, "#2b2b2b", 1.2, 2); return s; }
// زيزو واقف من الجنب (صغير)
function zizo(x, y, s, t) {
  var br = Math.sin(t * 1.8) * 1.2, SHc = "#4f7aa0", TR = "#3d4a5c", g = "";
  g += shape("M-2 -290 L30 -290 L28 -22 L4 -22 Z", shadeC(TR, 0.8)) + shape("M-6 -24 Q-14 -6 -26 -2 L24 -2 L26 -24 Z", "#2b2b2b");
  g += shape("M-26 -290 L6 -290 L2 -22 L-24 -22 Z", TR, true) + shape("M-30 -24 Q-44 -6 -58 -2 L6 -2 L4 -24 Z", INK);
  g += shape("M-34 " + f(-512 + br) + " Q4 " + f(-530 + br) + " 36 " + f(-506 + br) + " Q48 -420 32 -282 L-30 -282 Q-44 -400 -34 " + f(-512 + br) + " Z", SHc, true) + R(-36, -296, 70, 16, "#2b2b2b", 1.6, 3);
  g += R(-10, -548 + br, 22, 40, SKIN, 1.8, 4) + '<g transform="translate(0 ' + f(-552 + br) + ') rotate(18)">';
  g += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  g += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false) + '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/><path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/></g>';
  g += '<path d="M-6 ' + f(-500 + br) + ' Q-24 -420 -14 -330" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-6 ' + f(-500 + br) + ' Q-24 -420 -14 -330" fill="none" stroke="' + SHc + '" stroke-width="26" stroke-linecap="round"/>' + circle(-14, -322, 12, SKIN, false, 1.6);
  return G(x, y, s, g);
}
// حبيبات صخر والبترول بينهم (حوالين 0,0)
function pores(t, r, oilK) { var s = '<rect x="-300" y="-300" width="600" height="600" fill="' + OIL + '" opacity="' + f(0.9 * oilK) + '"/>'; if (oilK > 0) for (var j = 0; j < 30; j++) s += '<circle cx="' + f(-r + hash(j + 40) * 2 * r) + '" cy="' + f(-r + hash(j + 60) * 2 * r) + '" r="2.4" fill="#e8c27a" opacity="' + f(0.3 + 0.6 * Math.abs(Math.sin(t * 2.5 + j))) + '"/>'; for (var i = 0; i < 26; i++) { var gx = -r + ((i % 6) + (Math.floor(i / 6) % 2) * 0.5) * (2 * r / 5.5), gy = -r + 20 + Math.floor(i / 6) * (2 * r / 4.6); s += circle(gx + (hash(i) - 0.5) * 10, gy + (hash(i + 3) - 0.5) * 10, 30 + hash(i + 9) * 8, SAND, true, 1.8); } return s; }
function sponge(t, k) { var sq = 1 - 0.08 * Math.max(0, Math.sin(t * 3)), s = '<g transform="scale(1 ' + f(sq) + ')">' + R(-90, -60, 180, 120, "#e8c64a", 2.4, 18) + '<rect x="-90" y="-60" width="180" height="120" rx="18" fill="url(#hatch)"/>'; for (var i = 0; i < 12; i++) s += '<ellipse cx="' + f(-70 + (i % 4) * 46 + (Math.floor(i / 4) % 2) * 18) + '" cy="' + f(-36 + Math.floor(i / 4) * 34) + '" rx="9" ry="6" fill="#b8902a" stroke="' + INK + '" stroke-width="1.2"/>'; s += '</g>'; for (var j = 0; j < 4; j++) { var u = (t * 0.9 + j / 4) % 1; s += '<path d="M' + f(-50 + j * 32) + ' ' + f(64 + u * 80) + ' q-6 10 0 14 q6 -4 0 -14" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1"/>'; } return s; }
function plankton(x, y, s, rot, kind) { var g = kind ? circle(0, 0, 10, "#9db87a", true, 1.6) + '<path d="M-10 0 H10 M0 -10 V10" stroke="' + INK + '" stroke-width="1"/>' : '<ellipse rx="14" ry="6" fill="#b7c98a" stroke="' + INK + '" stroke-width="1.6"/><path d="M-14 0 l-8 -6 M-14 0 l-8 6 M14 0 l6 -8" stroke="' + INK + '" stroke-width="1.2"/>'; return G(x, y, s, g, rot); }
function truck(x, y, t, o) { o = o || {}; var sh = o.shake ? Math.sin(t * 40) * 1.6 : 0, s = '<g transform="translate(0 ' + f(sh) + ')">' + R(x - 90, y - 92, 130, 64, o.col || "#e0b24a", 2.2, 4) + '<rect x="' + f(x - 90) + '" y="' + f(y - 92) + '" width="130" height="64" fill="url(#hatch)"/>' + R(x + 40, y - 80, 50, 52, o.col || "#e0b24a", 2.2, 6) + R(x + 56, y - 74, 26, 18, "#9fb3c2", 1.4, 2) + '</g>'; if (o.plate) s += R(x - 44, y - 30 + Math.max(0, Math.sin(t * 40)) * 4, 44, 12, "#5c544a", 1.8, 2); return s + circle(x - 64, y - 16, 16, "#3b3f46", false, 2) + circle(x + 62, y - 16, 16, "#3b3f46", false, 2); }
function geophone(x, y) { return shape("M" + f(x - 7) + " " + f(y) + " L" + f(x) + " " + f(y - 14) + " L" + f(x + 7) + " " + f(y) + " Z", OLIVE, false, 1.4) + line(x, y, x, y + 10, INK, 1.6); }
function arc(x, y, r, a0, a1, col, w, op1) { var d = "M" + f(x + Math.cos(a0) * r) + " " + f(y + Math.sin(a0) * r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(x + Math.cos(a1) * r) + " " + f(y + Math.sin(a1) * r); return '<path d="' + d + '" stroke="' + (col || BLUE) + '" stroke-width="' + (w || 3) + '" fill="none" opacity="' + f(op1 == null ? 1 : op1) + '" stroke-linecap="round"/>'; }
function boom(x, y, k, sc) { if (k <= 0 || k >= 1) return ""; var r = (sc || 1) * (10 + 30 * k), d = ""; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283, rr = i % 2 ? r : r * 0.45; d += (i ? " L" : "M") + f(x + Math.cos(a) * rr) + " " + f(y + Math.sin(a) * rr); } return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.8) + '" fill="url(#glowO)" opacity="' + f(1 - k) + '"/><path d="' + d + ' Z" fill="#ffcf5a" stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(1 - k * 0.7) + '"/>'; }
function bit(t) { var s = circle(0, 0, 120, "#c7ccd2", true, 3) + circle(0, 0, 120, "none", false, 3), a = t * 140; s += '<g transform="rotate(' + f(a % 360) + ')">'; for (var i = 0; i < 5; i++) { s += '<g transform="rotate(' + (i * 72) + ')">' + shape("M-14 -16 L-22 -112 Q0 -122 22 -112 L14 -16 Z", "#7b8289", true, 2); for (var c = 0; c < 5; c++) s += circle(0, -30 - c * 18, 7.5, "#dfeef6", false, 1.6) + '<circle cx="-2" cy="' + f(-32 - c * 18) + '" r="2.4" fill="#fff"/>'; s += '</g>'; } s += circle(0, 0, 18, "#5c544a", false, 2) + '</g>'; for (var j = 0; j < 14; j++) { var u = (t * 1.3 + hash(j)) % 1, an = hash(j + 2) * 6.283; s += R(Math.cos(an) * (120 + u * 60) - 4, Math.sin(an) * (120 + u * 60) - 4, 8, 8, SAND, 1, 1); } return s; }
function gauge(x, y, r, v, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = lerp(-2.4, -0.7, 1 - v) , g = circle(0, 0, r, BONE, false, 3) + arc(0, 0, r - 10, -2.4, -0.74, INK, 2) + arc(0, 0, r - 10, -1.1, -0.74, ORANGE, 5); g += line(0, 0, Math.cos(lerp(-0.74, -2.4, 1 - v)) * (r - 14), Math.sin(lerp(-0.74, -2.4, 1 - v)) * (r - 14), ORANGE, 4) + circle(0, 0, 6, INK, false, 1); g += T("ضغط", 0, r * 0.55, r * 0.32, INK, 800); return G(x, y, k, g); }
function oldDerrick(x, yB, t) { var H = 200, d = seg(x - 50, yB, x - 12, yB - H) + seg(x + 50, yB, x + 12, yB - H); for (var i = 0; i < 5; i++) { var y1 = yB - i * H / 5, y2 = y1 - H / 5, l1 = lerp(x - 50, x - 12, i / 5), r1 = lerp(x + 50, x + 12, i / 5), l2 = lerp(x - 50, x - 12, (i + 1) / 5), r2 = lerp(x + 50, x + 12, (i + 1) / 5); d += seg(l1, y1, r1, y1) + seg(l1, y1, r2, y2); } var s = members(d, 5, WOOD); s += R(x + 60, yB - 70, 110, 70, "#b88a5a", 2.2, 2) + '<rect x="' + f(x + 60) + '" y="' + f(yB - 70) + '" width="110" height="70" fill="url(#hatch)"/>' + shape("M" + f(x + 52) + " " + f(yB - 70) + " L" + f(x + 115) + " " + f(yB - 104) + " L" + f(x + 178) + " " + f(yB - 70) + " Z", "#7a5232", true, 2); s += R(x + 96, yB - 46, 28, 46, "#5c3d22", 1.8); var fl = 0.8 + 0.2 * Math.sin(t * 9); s += '<circle cx="' + f(x + 150) + '" cy="' + f(yB - 40) + '" r="' + f(26 * fl) + '" fill="url(#glowO)"/>' + R(x + 143, yB - 50, 14, 18, "#f5d58a", 1.4, 3); return s; }
function sepia(k) { return '<rect x="-2000" y="-2000" width="5000" height="6000" fill="#b48d55" opacity="' + f(k) + '"/>'; }
function dim(x1, y1, x2, y2, txt, k, col) { k = clamp(k); if (k <= 0) return ""; var ye = lerp(y1, y2, k); return line(x1, y1, x2, ye, col || ORANGE, 3) + line(x1 - 12, y1, x1 + 12, y1, col || ORANGE, 3) + (k > 0.95 ? line(x2 - 12, y2, x2 + 12, y2, col || ORANGE, 3) : "") + op((k - 0.6) / 0.4, T(txt, x1 - 18, (y1 + y2) / 2 + 10, 30, col || ORANGE, 900, "end")); }

// ═════════ المشاهد ═════════
// ── 0: إزاي البترول بيطلع من تحت الأرض؟ (من البنزينة لتحت الأرض) ──
shot(0, camMove([300, 300, 1.15], [320, 560, 0.82]), function (u, d, t) {
  var s = geo(t, { oil: ease((u - 0.6) / 0.8) }) + car(170, SURF, t) + fuelPump(400, SURF, t);
  for (var i = 0; i < 3; i++) { var k = (t * 0.8 + i / 3) % 1; s += arrow(320, 900 - k * 400, 320, 860 - k * 400, OILH, 3, 1); }
  return s + qMark(320, 700, (u - 0.8) / 0.4, t);
});
// ── 1: بحيرة بترول تحت رجلينا؟ ──
shot(1, camMove([320, 520, 0.9], [320, 600, 0.85]), function (u, d, t) {
  var s = geo(t, { oil: 0 }) + zizo(230, SURF, 0.55, t);
  var lk = ease(u / 0.6), lake = "M60 820 Q320 " + f(700 - 20 * lk) + " 580 820 Q600 900 540 930 Q320 990 100 930 Q40 900 60 820 Z";
  s += op(lk, shape(lake, OIL, false, 3) + '<path d="' + lake + '" fill="url(#hatchW)"/>');
  for (var i = 0; i < 5; i++) s += op(lk, '<path d="M' + f(140 + i * 80 + Math.sin(t * 2 + i) * 10) + ' 860 q16 -8 32 0" stroke="#e8c27a" stroke-width="2.4" fill="none"/>');
  return s + tag("بحيرة بترول؟", 420, 640, (u - 0.6) / 0.4, ORANGE, 34) + qMark(470, 200, (u - 1.2) / 0.4, t);
});
// ── 2: لا، مستخبي جوه مسام الصخر، زي المية جوه الإسفنجة ──
shot(2, camMove([320, 560, 0.95], [320, 540, 1.0]), function (u, d, t) {
  var s = geo(t, { oil: 0 }) + '<rect x="-600" y="-600" width="1840" height="2600" fill="' + PAPER + '" opacity=".55"/>';
  var lk = 1 - ease((u - 0.9) / 0.4), lake = "M60 820 Q320 680 580 820 Q600 900 540 930 Q320 990 100 930 Q40 900 60 820 Z";
  if (lk > 0) s += op(lk, shape(lake, OIL, false, 3) + crossMark(320, 830, 1.6, (u - 0.2) / 0.3));
  s += inset(200, 430, 160, pores(t, 160, 1), (u - 1.0) / 0.4) + label(200, 430, 120, 640, "مسام الصخر", BLUE, ease((u - 1.6) / 0.6), 20);
  s += inset(450, 790, 130, '<rect x="-200" y="-200" width="400" height="400" fill="#f6efdc"/>' + sponge(t), (u - 2.2) / 0.4);
  return s + label(450, 760, 520, 560, "إسفنجة", OLIVE, ease((u - 2.6) / 0.6), 20);
});
// ── 3: كائنات بحرية صغيرة ماتت من ملايين السنين واتدفنت تحت الطين ──
function sea(t, u, mudK) {
  var s = paper() + '<rect x="-600" y="120" width="1840" height="700" fill="#b9d0dd"/><rect x="-600" y="120" width="1840" height="700" fill="url(#hatchW)"/>';
  s += '<path d="M-600 120 ' + Array.apply(null, Array(30)).map(function (_, i) { return "Q" + f(-580 + i * 64) + " " + f(110 + 8 * Math.sin(t * 2 + i)) + " " + f(-548 + i * 64) + " 120"; }).join(" ") + '" stroke="' + BLUE + '" stroke-width="3" fill="none"/>';
  for (var i = 0; i < 26; i++) { var k = (t * 0.12 + hash(i)) % 1, y = lerp(150, 790, k); s += plankton(40 + hash(i + 1) * 560 + Math.sin(t + i) * 12, y, 1 + hash(i + 2) * 0.6, t * 30 + i * 40, i % 3 == 0); }
  s += '<rect x="-600" y="800" width="1840" height="900" fill="#9c8a6c"/>';
  var mh = 40 + 140 * mudK; s += '<rect x="-600" y="' + f(800 - mh + 40) + '" width="1840" height="' + f(mh) + '" fill="#7f6d55"/><rect x="-600" y="' + f(800 - mh + 40) + '" width="1840" height="' + f(mh) + '" fill="url(#soilDots)"/>';
  for (var j = 0; j < 12; j++) s += plankton(30 + j * 52, 812 - mh + 40 + 10 + hash(j) * 20, 0.9, j * 50, j % 2);
  return s + line(-600, 800 - mh + 40, 1240, 800 - mh + 40, INK, 2.4);
}
shot(3, camMove([320, 520, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = sea(t, u, ease((u - 2.0) / 2.5));
  s += label(300, 420, 330, 260, "كائنات بحرية", OLIVE, ease((u - 0.6) / 0.6), 20);
  return s + tag("ملايين السنين", 320, 1000, (u - 2.4) / 0.3, ORANGE, 34) + label(200, 760, 140, 950, "طين", INK, ease((u - 3.2) / 0.6), 20);
});
// ── 4: الحرارة والضغط حوّلوها لبترول وغاز ──
shot(4, camMove([320, 560, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var s = paper(), sink = ease(u / 1.2);
  var cols = [SOIL, SHALE, SAND, "#b9a58a", "#c9b38e"];
  for (var i = 0; i < 5; i++) { var y = lerp(-200 + i * 110, 120 + i * 110, sink); s += R(-600, y, 1840, 110, cols[i], 2) + '<rect x="-600" y="' + f(y) + '" width="1840" height="110" fill="url(#soilDots)" opacity=".5"/>'; }
  var org = 690, dk = ease((u - 1.4) / 1.2); s += R(-600, org, 1840, 90, lerp(0, 1, dk) > 0.5 ? OIL : "#7f6d55", 2.4) + '<rect x="-600" y="' + org + '" width="1840" height="90" fill="url(#hatchW)"/>';
  s += R(-600, 780, 1840, 400, BASE, 2) + '<rect x="-600" y="780" width="1840" height="400" fill="url(#hatch)"/>';
  for (var a = 0; a < 5; a++) s += arrow(80 + a * 120, 200 + ((t * 40) % 30), 80 + a * 120, 300 + ((t * 40) % 30), INK, 5, sink);
  s += arrows(t, 320, 1000, 320, 800, 7, ORANGE, 460);
  for (var b = 0; b < 10; b++) { var k = (t * 0.5 + hash(b)) % 1; s += op(dk, circle(60 + hash(b + 1) * 520, 770 - k * 70, 6 + hash(b + 2) * 5, b % 3 ? "#e8c27a" : "#fff", false, 1.2)); }
  s += tag("ضغط", 150, 150, (u - 0.3) / 0.3, INK, 34) + tag("حرارة", 480, 900, (u - 0.8) / 0.3, ORANGE, 34);
  return s + label(200, 730, 240, 560, "بترول", OIL, ease((u - 2.2) / 0.5), 22) + label(460, 715, 450, 560, "غاز", BLUE, ease((u - 2.6) / 0.5), 22);
});
// ── 5: طبقة صخر مصمت قافلة عليه زي الغطا ──
shot(5, camMove([320, 760, 0.82], [320, 850, 1.1]), function (u, d, t) {
  var s = geo(t, {});
  for (var i = 0; i < 9; i++) { var x0 = 80 + i * 60, k = (t * 0.45 + hash(i)) % 1, y = lerp(1040, capBot(x0) + 6, Math.min(1, k * 1.3)); s += circle(x0, y, 5, "#e8c27a", false, 1.2); }
  s += label(470, capTop(470) + 26, 520, 640, "صخر مصمت", INK, ease((u - 0.6) / 0.6), 20) + label(320, 900, 160, 1110, "بترول", OIL, ease((u - 1.6) / 0.6), 20);
  return s + tag("غطا", 320, 720, (u - 2.4) / 0.3, ORANGE, 34);
});
// ── 6: موجات صوت جوه الأرض ──
shot(6, camMove([320, 520, 0.9], [320, 620, 0.82]), function (u, d, t) {
  var s = geo(t, {}) + truck(160, SURF, t, { shake: 1, plate: 1 });
  for (var i = 0; i < 5; i++) { var k = (t * 0.5 + i / 5) % 1, r = 20 + k * 620; s += arc(140, SURF + 4, r, 0.25, 2.9, BLUE, 3.4, 1 - k); }
  return s + label(140, SURF - 20, 120, 160, "موجات صوت", BLUE, ease((u - 0.8) / 0.6), 22);
});
// ── 7: الصدى بيرسملهم خريطة للطبقات ──
shot(7, camMove([330, 560, 0.86], [360, 420, 1.0]), function (u, d, t) {
  var s = geo(t, {}) + truck(160, SURF, t, { plate: 1 }) + truck(560, SURF, t, { col: "#d8d2c2" });
  for (var g = 0; g < 6; g++) s += geophone(260 + g * 44, SURF);
  s += line(260, SURF + 8, 520, SURF + 8, INK, 1.4);
  for (var i = 0; i < 4; i++) { var k = (t * 0.55 + i / 4) % 1, r = lerp(470, 20, k); s += arc(340, capTop(340) - 6, r, 3.5, 5.9, ORANGE, 3, 1 - k * 0.6); }
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="#1d2a22"/>', p = clamp((u - 0.9) / 2.2);
  var ys = [-70, -30, 10, 50], cs = ["#b6c99a", "#b6c99a", "#ffb14a", "#b6c99a"];
  for (var j = 0; j < 4; j++) { var dd = ""; for (var x = -140; x <= -140 + 280 * p; x += 10) dd += (dd ? " L" : "M") + x + " " + f(ys[j] + (j >= 2 ? x * x * 0.0016 : 0) + Math.sin(x * 0.05 + j) * 3); s += ""; inner += '<path d="' + dd + '" stroke="' + cs[j] + '" stroke-width="3" fill="none"/>'; }
  s += inset(330, 150, 125, inner, (u - 0.6) / 0.4);
  return s + label(560, SURF - 70, 470, 250, "خريطة", OLIVE, ease((u - 1.8) / 0.6), 20);
});
// ── 8: بيركّبوا برج الحفر ──
shot(8, camMove([320, 330, 1.0], [320, 300, 1.12]), function (u, d, t) {
  var s = geo(t, {}) + derrick(WX, SURF, t, ease(u / 2.0));
  return s + label(WX + 30, 200, 470, 120, "برج الحفر", OLIVE, ease((u - 1.8) / 0.6), 22);
});
// ── 9: سن الحفر عليه أسنان ألماس، بيلف ويكسّر الصخر ──
shot(9, camMove([320, 420, 0.95], [320, 560, 1.15]), function (u, d, t) {
  var s = geo(t, {}) + derrick(WX, SURF, t, 1) + well(t, { wd: 610, pipe: 1 });
  s += inset(320, 380, 165, '<rect x="-200" y="-200" width="400" height="400" fill="' + SHALE + '"/><rect x="-200" y="-200" width="400" height="400" fill="url(#hatch)"/>' + bit(t), (u - 0.4) / 0.4);
  s += line(320, 545, 320, 600, INK, 1.4);
  return s + label(330, 300, 230, 620, "أسنان ألماس", BLUE, ease((u - 1.8) / 0.6), 22);
});
// ── 10: كل ما ينزل، ماسورة جديدة حوالي تسعة متر ──
shot(10, camMove([320, 300, 1.05], [320, 340, 1.0]), function (u, d, t) {
  var cyc = clamp((u - 0.3) / 2.6), by = lerp(110, 250, ease(cyc)), wd = lerp(620, 680, ease(cyc));
  var s = geo(t, {}) + well(t, { wd: wd, pipe: 1 }) + derrick(WX, SURF, t, 1, { block: by, stand: 90 });
  for (var i = 0; i < 4; i++) s += R(-40 + i * 4, SURF - 22 - i * 10, 200, 9, "#7b8289", 1.2, 4);
  return s + dim(WX + 60, by + 26, WX + 60, by + 116, "", ease((u - 0.6) / 0.6)) + numBox("٩ متر", 520, by + 70, (u - 1.0) / 0.4, 20);
});
// ── 11: طين مخصوص بيبرّد السن ويطلّع الفتافيت ──
shot(11, camMove([300, 460, 1.0], [320, 520, 1.2]), function (u, d, t) {
  var s = geo(t, {}) + well(t, { wd: 720, pipe: 1, mud: ease(u / 0.6) }) + derrick(WX, SURF, t, 1);
  s += R(470, SURF - 40, 130, 40, MUD, 2, 4) + '<rect x="470" y="' + (SURF - 40) + '" width="130" height="40" fill="url(#hatchW)"/>' + '<path d="M470 ' + (SURF - 30) + ' H' + (WX + 40) + ' V' + (SURF - 70) + ' H' + (WX + 4) + '" stroke="' + INK + '" stroke-width="5" fill="none"/>';
  s += arrow(WX + 30, 470, WX + 30, 560, MUD, 4, ease((u - 0.4) / 0.4)) + arrow(WX - 34, 680, WX - 34, 560, SAND, 4, ease((u - 1.4) / 0.4));
  return s + label(530, SURF - 30, 260, 240, "طين الحفر", OLIVE, ease((u - 0.6) / 0.6), 20) + label(WX - 12, 640, 140, 760, "فتافيت الصخر", INK, ease((u - 2.0) / 0.6), 18);
});
// ── 12: مواسير حديد وأسمنت عشان البير ما يقعش ──
shot(12, camMove([320, 600, 1.3], [320, 560, 1.2]), function (u, d, t) {
  var s = geo(t, {}) + well(t, { wd: 760, casing: ease((u - 0.2) / 1.4), cement: ease((u - 2.0) / 1.6) }) + derrick(WX, SURF, t, 1);
  return s + label(WX + 6, 520, 250, 470, "مواسير حديد", BLUE, ease((u - 0.8) / 0.6), 18) + label(WX + 13, 700, 400, 640, "أسمنت", INK, ease((u - 2.4) / 0.6), 18);
});
// ── 13: متفجرات صغيرة تخرم الماسورة جوه الصخر ──
var WD = 930;
shot(13, camMove([320, 860, 1.3], [320, 900, 1.6]), function (u, d, t) {
  var pk = clamp((u - 1.2) / 1.2), s = geo(t, {}) + well(t, { wd: WD, casing: 1, cement: 1, perf: pk });
  s += R(WX - 5, WD - 120, 10, 110, "#5c544a", 1.4, 3);
  for (var p = 0; p < 4; p++) { var ph = clamp((u - 1.2 - p * 0.25) / 0.5); s += boom(WX + (p % 2 ? 26 : -26), WD - 30 - p * 26, ph, 0.9); }
  return s + label(WX, WD - 60, 250, 760, "متفجرات", ORANGE, ease((u - 0.4) / 0.6), 20);
});
// ── 14: الضغط بيزق البترول لفوق لوحده ──
shot(14, camMove([320, 880, 1.25], [320, 420, 0.95]), function (u, d, t) {
  var lift = ease(u / 2.2), s = geo(t, {}) + well(t, { wd: WD, casing: 1, cement: 1, perf: 1, lift: lift, flow: 1 }) + wellhead(WX, SURF, t, lift > 0.95);
  s += arrows(t, 120, 940, 280, 900, 4, ORANGE, 50) + arrows(t, 520, 940, 360, 900, 4, ORANGE, 50);
  return s + tag("ضغط", 320, 1000, (u - 0.2) / 0.3, ORANGE, 34) + label(WX + 6, 520, 460, 560, "بترول", OIL, ease((u - 1.6) / 0.5), 20);
});
// ── 15: الضغط بيقل، المضخة اللي شكلها راس حصان ──
shot(15, camMove([380, 420, 1.0], [380, 300, 1.15]), function (u, d, t) {
  var v = lerp(0.9, 0.2, ease(u / 1.4)), on = u > 1.4, s = geo(t, {}) + well(t, { wd: WD, casing: 1, cement: 1, perf: 1, lift: 1, flow: on ? 1 : 0.2 });
  s += on ? op(ease((u - 1.4) / 0.4), pumpjack(WX, SURF, t)) : wellhead(WX, SURF, t, false);
  s += gauge(190, 130, 70, v, u / 0.3);
  return s + label(WX - 4, 240, 420, 110, "راس حصان", ORANGE, ease((u - 2.4) / 0.6), 20);
});
// ── 16: بيضخوا مية من بير جنبه عشان تزق البترول ──
shot(16, camMove([360, 640, 0.86], [380, 740, 0.9]), function (u, d, t) {
  var wk = ease((u - 0.8) / 2.6), s = geo(t, { water: wk }) + well(t, { wd: WD, casing: 1, cement: 1, perf: 1, lift: 1, flow: 1 }) + pumpjack(WX, SURF, t);
  var IX = 600; s += R(IX - 10, SURF, 20, capBot(IX) + 40 - SURF, "#4a3f35", 1.4);
  for (var i = 0; i < 10; i++) { var k = (t * 0.6 + i / 10) % 1; s += circle(IX, lerp(SURF, capBot(IX) + 30, k), 3, BLUE, false, 0.6); }
  s += R(IX - 30, SURF - 50, 60, 50, BLUE, 2, 4) + '<rect x="' + (IX - 30) + '" y="' + (SURF - 50) + '" width="60" height="50" fill="url(#hatchW)"/>';
  s += arrows(t, 560, 960, lerp(560, 380, wk), 950, 4, BLUE, 50);
  return s + label(IX, 560, 560, 480, "مية", BLUE, ease((u - 0.3) / 0.6), 22);
});
// ── 17: البترول بيطلع مخلوط بغاز ومية، فبيفصلوهم في خزانات ──
shot(17, camMove([320, 520, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), sep = ease((u - 0.8) / 1.6);
  s += R(40, 600, 560, 14, "#7b6f5f", 2) + R(120, 614, 30, 60, "#7b6f5f", 2) + R(490, 614, 30, 60, "#7b6f5f", 2);
  var id = "tk" + (++CLIPN), tank = "M120 340 H520 A80 130 0 0 1 520 600 H120 A80 130 0 0 1 120 340 Z";
  s += '<clipPath id="' + id + '"><path d="' + tank + '"/></clipPath><path d="' + tank + '" fill="' + BONE + '"/>';
  var gy = lerp(470, 400, sep), wy = lerp(470, 530, sep), inner = '<rect x="0" y="300" width="640" height="320" fill="' + OILH + '" opacity="' + f(1 - sep) + '"/>';
  inner += op(sep, '<rect x="0" y="300" width="640" height="' + f(gy - 300) + '" fill="#e9eef0"/><rect x="0" y="' + f(gy) + '" width="640" height="' + f(wy - gy) + '" fill="' + OIL + '"/><rect x="0" y="' + f(wy) + '" width="640" height="' + f(620 - wy) + '" fill="' + WATER + '"/>');
  for (var i = 0; i < 16; i++) { var k = (t * 0.5 + hash(i)) % 1; inner += circle(80 + hash(i + 1) * 480, lerp(590, gy + 6, k), 4, "#fff", false, 1); }
  for (var j = 0; j < 6; j++) { var k2 = (t * 0.3 + hash(j + 9)) % 1; inner += '<path d="M' + f(100 + hash(j + 4) * 440) + ' ' + f(lerp(330, gy - 10, 0.3 + 0.4 * Math.sin(t + j))) + ' q12 -6 24 0" stroke="' + GREY + '" stroke-width="2" fill="none" opacity=".7"/>'; }
  s += '<g clip-path="url(#' + id + ')">' + inner + '</g><path d="' + tank + '" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="' + tank + '" fill="url(#hatch)" opacity=".35"/>';
  s += R(-80, 455, 120, 26, STEEL, 2) + arrows(t, -40, 468, 40, 468, 3, OILH, 14);
  s += R(560, 370, 120, 22, STEEL, 2) + R(600, 480, 80, 22, STEEL, 2) + R(560, 560, 120, 22, STEEL, 2);
  s += label(300, lerp(380, 360, sep), 300, 250, "غاز", INK, ease((u - 1.6) / 0.5), 22) + label(380, (gy + wy) / 2, 470, 720, "بترول", OIL, ease((u - 2.0) / 0.5), 22) + label(220, 575, 150, 760, "مية", BLUE, ease((u - 2.4) / 0.5), 22);
  return s + tag("خزان فصل", 320, 160, (u - 0.2) / 0.3, INK, 34);
});
// ── 18: أكتر من نص البترول بيفضل تحت الأرض ──
shot(18, camMove([320, 820, 1.05], [320, 760, 0.92]), function (u, d, t) {
  var s = geo(t, { drain: 0.35 }) + well(t, { wd: WD, casing: 1, cement: 1, perf: 1, lift: 1, flow: 1 }) + pumpjack(WX, SURF, t);
  var k = ease((u - 0.6) / 1.4); s += op(ease((u - 0.3) / 0.4), cardBox(60, 450, 520, 150));
  s += op(ease((u - 0.3) / 0.4), R(90, 520, 460, 44, PUTTY, 2, 6) + R(90, 520, 460 * 0.35 * k, 44, OLIVE, 0, 6) + R(90 + 460 * 0.35, 520, 460 * 0.65 * k, 44, OIL, 0, 0) + R(90, 520, 460, 44, "none", 2, 6));
  s += op(ease((u - 1.6) / 0.4), T("طلع", 170, 504, 32, OLIVE, 800) + T("فاضل تحت", 400, 504, 32, ORANGE, 800));
  return s + numBox("+٥٠٪", 470, 690, (u - 2.2) / 0.4, 26) + ring(320, 900, 120, t, ease((u - 1.0) / 0.8));
});
// ── 19: آبار عمقها أكتر من اتناشر كيلو ──
shot(19, camMove([320, 500, 1.0], [320, 1150, 0.44]), function (u, d, t) {
  var s = paper() + '<rect x="-2000" y="' + SURF + '" width="5000" height="3000" fill="' + SHALE + '"/><rect x="-2000" y="' + SURF + '" width="5000" height="3000" fill="url(#hatch)"/>';
  for (var l = 0; l < 6; l++) s += line(-2000, SURF + 300 + l * 300, 3000, SURF + 300 + l * 300, INK, 2) ;
  s += line(-2000, SURF, 3000, SURF, INK, 3) + derrick(WX, SURF, t, 1);
  var KM = 150, dep = lerp(0, 12.3, ease(u / 2.6)), wy = SURF + dep * KM;
  s += R(WX - 6, SURF, 12, wy - SURF, "#4a3f35", 1.4) + circle(WX, wy, 9, ORANGE, false, 1.6);
  for (var k = 1; k <= 12; k++) { var y = SURF + k * KM; s += line(WX + 40, y, WX + 76, y, INK, 5) + T(ar(k) + " كم", WX + 86, y + 20, 60, INK, 800, "start"); }
  s += line(WX + 40, SURF, WX + 40, SURF + 12 * KM, INK, 3);
  return s + numBox("+١٢ كم", -110, 1150, (u - 2.0) / 0.4, 60);
});
// ── 20: أول بير بترول حديث في أمريكا سنة ١٨٥٩ ──
shot(20, camMove([320, 420, 0.95], [320, 400, 1.08]), function (u, d, t) {
  var k = ease(u / 1.0), s = paper() + '<rect x="-600" y="' + SURF + '" width="1840" height="900" fill="#d8c49c"/><rect x="-600" y="' + SURF + '" width="1840" height="900" fill="url(#soilDots)"/>' + line(-600, SURF, 1240, SURF, INK, 3);
  s += oldDerrick(240, SURF, t) + sepia(0.35 * k);
  for (var i = 0; i < 3; i++) s += R(40 + i * 46, SURF - 50, 38, 50, "#7a5232", 2, 6) + '<ellipse cx="' + f(59 + i * 46) + '" cy="' + (SURF - 50) + '" rx="19" ry="5" fill="#5c3d22" stroke="' + INK + '" stroke-width="1.6"/>';
  return s + tag("أمريكا", 460, 140, (u - 0.3) / 0.3, INK, 34) + calPage(470, 640, "١٨٥٩", (u - 0.9) / 0.4);
});
// ── 21: وكان عمقه واحد وعشرين متر بس! ──
shot(21, camMove([300, 460, 1.15], [320, 420, 0.95]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="' + SURF + '" width="1840" height="900" fill="#d8c49c"/><rect x="-600" y="' + SURF + '" width="1840" height="900" fill="url(#soilDots)"/>' + line(-600, SURF, 1240, SURF, INK, 3);
  var wd = SURF + 150 * ease((u - 0.2) / 1.0);
  s += oldDerrick(240, SURF, t) + R(234, SURF, 12, wd - SURF, "#4a3f35", 1.4) + sepia(0.35);
  return s + dim(150, SURF, 150, SURF + 150, "٢١ متر", ease((u - 0.8) / 0.8)) + tag("بس!", 470, 640, (u - 1.6) / 0.3, ORANGE, 44);
});
