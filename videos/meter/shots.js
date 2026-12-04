// العداد الكارت: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور من 10 لـ18 كلها على رسمة واحدة من جوه العداد (inside): سلك داخل، حساس تيار، حساس جهد، شريحة حساب، ذاكرة، ريليه، شاشة، لمبة، وفتحة الكارت.
var STILL = {};
var PLAST = "#e6e2d6", PLASTD = "#c9c3b2", LCD = "#b6c99a", LCDD = "#2d3a22", GOLD = "#d9a62e", GOLDD = "#a87a17", CARDC = "#f6f1e3", RED = "#d23a2a", PH = "#b8322a", NEU = "#46698a", SLEEVE = "#4f7aa0", BRICK = "#b9674a", WALLC = "#e6d8bd";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function cardBox(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, cardBox(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function money(n) { return ar(n.toFixed(2)); }

// ── الشريحة الدهبي (حوالين 0,0) ──
function chip(s) { s = s || 1; var g = R(-26, -20, 52, 40, GOLD, 2, 7) + '<path d="M-26 -6 H-8 V-20 M-26 6 H-8 V20 M26 -6 H8 V-20 M26 6 H8 V20 M-8 -6 H8 V6 H-8 Z" stroke="' + GOLDD + '" stroke-width="2" fill="none"/>'; return G(0, 0, s, g); }
// ── كارت الكهربا بالعرض (حوالين 0,0): o.col لون الشريط، o.glow توهج الشريحة، o.stamp ختم «اتصرف» ──
function eCard(x, y, s, rot, o) {
  o = o || {}; var col = o.col || ORANGE, g = R(-110, -70, 220, 140, CARDC, 2.6, 12) + '<rect x="-110" y="-70" width="220" height="140" rx="12" fill="url(#hatch)" opacity=".35"/>';
  g += '<path d="M-108 22 H108 V44 H-108 Z" fill="' + col + '"/>' + R(-110, -70, 220, 140, "none", 2.6, 12);
  g += '<path d="M62 -46 L46 -14 H60 L50 14 L76 -22 H62 L70 -46 Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  if (o.glow) g += '<circle cx="-56" cy="-18" r="' + f(44 + 6 * Math.sin((o.t || 0) * 6)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
  g += G(-56, -18, 1, chip()) + T(o.name || "كارت الكهربا", 0, 39, 17, "#fff", 800);
  if (o.stamp > 0) g += G(10, -10, pop(o.stamp) * 1, '<rect x="-62" y="-22" width="124" height="44" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>' + T("اتصرف", 0, 12, 30, ORANGE, 900), -12);
  return G(x, y, s, g, rot);
}
// ── إيد ماسكة حاجة: (x,y) نقطة القبضة، rot زاوية الدراع (0 = جاي من تحت) ──
function hand(x, y, s, rot) {
  var g = shape("M-30 40 L-34 260 L34 260 L30 40 Z", SLEEVE, true, 2.4) + R(-34, 30, 68, 22, shadeC(SLEEVE), 2, 4);
  g += shape("M-30 30 Q-38 -6 -20 -26 Q-4 -40 14 -30 Q34 -18 30 8 L30 30 Z", SKIN, false, 2.2);
  g += '<path d="M-20 -26 Q-24 -44 -10 -46 M-4 -36 Q-6 -52 8 -50 M12 -30 Q14 -46 26 -40" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  g += shape("M30 2 Q46 -6 44 -24 Q40 -34 30 -26 Q26 -14 22 -6 Z", SKIN, false, 2);
  return G(x, y, s || 1, g, rot || 0);
}
function shadeC(hex) { var n = parseInt(hex.slice(1), 16), r = (n >> 16) * 0.8, g = ((n >> 8) & 255) * 0.8, b = (n & 255) * 0.8; return "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")"; }

// ── العداد من قدام (حوالين x,y، مقاسه 300×460) ──
// o.credit رقم الرصيد، o.led ومضة اللمبة الحمرا، o.warn لمبة تحذير، o.bad ومضة رفض، o.ins (0..1) كارت داخل الفتحة، o.cardCol لون الكارت، o.dim، o.open غطا مفتوح
var SLOTY = 30;
function meterFront(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += R(-150, -230, 300, 460, PLAST, 2.6, 20) + '<rect x="-150" y="-230" width="300" height="460" rx="20" fill="url(#hatch)" opacity=".25"/>';
  g += R(-150, -230, 300, 40, PLASTD, 2.2, 20) + T("عداد كهربا مسبوق الدفع", 0, -203, 16, INK, 700);
  // الشاشة
  var lc = o.bad > 0 && Math.sin(t * 20) > 0 ? "#d9a08a" : (o.lcdOff ? "#6c7360" : LCD);
  g += R(-120, -175, 240, 96, "#3b3f3a", 2.2, 8) + R(-110, -167, 220, 80, lc, 1.6, 4);
  if (!o.lcdOff) {
    var txt = o.text != null ? o.text : money(o.credit == null ? 85.4 : o.credit);
    g += T(txt, 6, -110, txt.length > 7 ? 34 : 44, LCDD, 800) + T("ج", -92, -110, 22, LCDD, 800);
  }
  // اللمبات: حمرا (نبض الاستهلاك) + لمبة تحذير
  var ledOn = o.led != null ? o.led : 0;
  g += (ledOn ? '<circle cx="96" cy="-40" r="22" fill="url(#glowO)"/>' : "") + circle(96, -40, 9, ledOn ? "#ff3b2a" : "#7a2a22", false, 1.8) + T("imp", 96, -14, 13, GREY, 700);
  var w = o.warn || 0;
  g += (w ? '<circle cx="56" cy="-40" r="22" fill="url(#glowO)" opacity="' + f(w) + '"/>' : "") + circle(56, -40, 9, w ? "#ffb02e" : "#7a6a2a", false, 1.8) + T("!", 56, -14, 15, GREY, 900);
  g += R(-120, -56, 34, 26, PLASTD, 1.6, 5) + R(-78, -56, 34, 26, PLASTD, 1.6, 5);
  // فتحة الكارت
  g += R(-90, SLOTY - 10, 180, 22, "#2b2b2b", 2.2, 6) + T("دخّل الكارت", 0, SLOTY + 48, 15, GREY, 700);
  // غطا الأسلاك تحت
  if (o.open > 0) g += G(-150, 120 + 110 * o.open, 1, R(0, 0, 300, 110, PLASTD, 2.2, 10), -o.open * 20);
  else g += R(-150, 120, 300, 110, PLASTD, 2.2, 10) + circle(-120, 150, 6, BONE, false, 1.4) + circle(120, 150, 6, BONE, false, 1.4) + '<path d="M-60 200 H60" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.open > 0) { g += R(-150, 120, 300, 110, "#3b3f3a", 2.2, 10); for (var i = 0; i < 4; i++) g += R(-110 + i * 62, 140, 36, 30, "#c7a25a", 1.6, 3) + line(-92 + i * 62, 170, -92 + i * 62, 260, i % 2 ? NEU : PH, 7); }
  else for (var j = 0; j < 4; j++) g += line(-92 + j * 62, 230, -92 + j * 62, 330, j % 2 ? NEU : PH, 7);
  // الكارت جوه الفتحة: بيطلع منه حتة تحت الفتحة
  if (o.ins != null) { var ins = clamp(o.ins), vis = lerp(220, 90, ins), dy = (1 - ins) * 120; g += '<g transform="translate(0 ' + f(SLOTY + dy) + ')">' + R(-70, 0, 140, vis, CARDC, 2.4, 10) + '<rect x="-68" y="' + f(vis - 40) + '" width="136" height="16" fill="' + (o.cardCol || ORANGE) + '"/>' + '</g>' + R(-90, SLOTY - 10, 180, 10, "#2b2b2b", 0, 4); }
  if (o.dim) g += '<rect x="-160" y="-240" width="320" height="480" rx="20" fill="#000" opacity="' + f(o.dim) + '"/>';
  return G(x, y, s, g);
}

// ── رسمة جوه العداد المشتركة (السطور 10-18) ──
// o.relay (1 مقفول، 0 مفتوح)، o.credit، o.led، o.warn، o.hi = اسم الجزء اللي عليه الضوء، o.sig = نبضات الإشارة، o.ins كارت
var BX = 40, BY = 170, BW = 480, BH = 790, PY = 300, NY = 390, RX = 430, LX = 585;
function flowDots(t, x1, x2, y, on, col, dir) {
  if (!on) return ""; var s = "";
  for (var i = 0; i < 16; i++) { var k = ((t * 0.35 * (dir || 1) + i / 16) % 1 + 1) % 1, x = lerp(x1, x2, k); s += circle(x, y, 5, col || "#ffd24a", false, 1.2); }
  return s;
}
function sigLine(pts, t, on, col) {   // خط إشارة رفيع، وعليه نبضة ماشية
  var d = "", L0 = 0, seg = [];
  for (var i = 0; i < pts.length; i++) { d += (i ? " L" : "M") + f(pts[i][0]) + " " + f(pts[i][1]); if (i) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L0 += l; } }
  var s = '<path d="' + d + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-dasharray="7 6" opacity=".7"/>';
  if (on > 0) { for (var p = 0; p < 2; p++) { var at = ((t * 0.8 + p * 0.5) % 1) * L0, j = 0; while (j < seg.length - 1 && at > seg[j]) { at -= seg[j]; j++; } var k = clamp(at / seg[j]), x = lerp(pts[j][0], pts[j + 1][0], k), y = lerp(pts[j][1], pts[j + 1][1], k); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="12" fill="url(#glowO)" opacity="' + f(on) + '"/>' + circle(x, y, 5, col || ORANGE, false, 1.2); } }
  return s;
}
function ic(x, y, w, h, title, sub) {   // شريحة إلكترونية سودا برجول
  var s = "";
  for (var i = 0; i < 5; i++) { var lx = x - w / 2 + (i + 0.5) * w / 5; s += line(lx, y - h / 2 - 10, lx, y + h / 2 + 10, "#9a9a9a", 5); }
  s += R(x - w / 2, y - h / 2, w, h, "#2c2e33", 2.4, 8) + circle(x - w / 2 + 12, y - h / 2 + 12, 4, "#55585e", false, 1);
  return s + T(title, x, y + (sub ? -4 : 10), 26, "#f4efe0", 800) + (sub ? T(sub, x, y + 28, 22, "#ffd24a", 800) : "");
}
function relaySw(x, y, closed) {   // ريليه: نقطتين تلامس وذراع
  var a = lerp(-32, 0, clamp(closed)), s = circle(x - 40, y, 8, "#c7a25a", false, 2) + circle(x + 40, y, 8, "#c7a25a", false, 2);
  s += G(x - 40, y, 1, R(0, -5, 84, 10, "#7b7f85", 2, 4), a);
  s += R(x - 34, y + 30, 68, 48, "#8a6a4a", 2, 6) + '<path d="M' + (x - 26) + ' ' + (y + 40) + ' h52 M' + (x - 26) + ' ' + (y + 50) + ' h52 M' + (x - 26) + ' ' + (y + 60) + ' h52 M' + (x - 26) + ' ' + (y + 70) + ' h52" stroke="#d9a62e" stroke-width="3"/>';
  return s;
}
function inside(t, o) {
  o = o || {}; var cl = o.relay == null ? 1 : o.relay, on = cl > 0.98, s = paper();
  // الصندوق
  s += R(BX, BY, BW, BH, "#f1ece0", 2.6, 18) + '<rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" rx="18" fill="url(#hatch)" opacity=".18"/>';
  // البيت على اليمين
  s += '<path d="M' + (LX - 40) + ' 150 V700" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 8" opacity=".5"/>' + T("بيتك", LX + 10, 220, 24, GREY, 800, "middle");
  // السلك الحي والنيوترال: داخلين من الشمال وخارجين للبيت
  s += line(-300, PY, RX - 40, PY, PH, 9) + line(RX + 40, PY, LX, PY, PH, 9) + line(LX, PY, LX, 430, PH, 9);
  s += line(-300, NY, LX + 30, NY, NEU, 9) + line(LX + 30, NY, LX + 30, 450, NEU, 9);
  s += flowDots(t, -300, RX - 40, PY, on) + flowDots(t, RX + 40, LX, PY, on) + flowDots(t, -300, LX + 30, NY, on, "#9fd0ff", -1);
  s += lamp(LX + 14, 520, t, on && !o.lampOff, 1.1);
  // حساس التيار: حلقة حوالين السلك
  var hiC = o.hi === "ct" ? 1 : 0, hiV = o.hi === "v" ? 1 : 0;
  if (hiC) s += '<circle cx="150" cy="' + PY + '" r="70" fill="url(#glowO)" opacity=".7"/>';
  s += '<ellipse cx="150" cy="' + PY + '" rx="22" ry="46" fill="none" stroke="' + INK + '" stroke-width="16"/><ellipse cx="150" cy="' + PY + '" rx="22" ry="46" fill="none" stroke="#c07a3a" stroke-width="11"/>';
  for (var k = -3; k <= 3; k++) s += line(130, PY + k * 12, 170, PY + k * 12, "#8f5520", 2);
  // حساس الجهد: بين السلكين
  if (hiV) s += '<circle cx="275" cy="' + ((PY + NY) / 2) + '" r="70" fill="url(#glowO)" opacity=".7"/>';
  s += line(275, PY, 275, PY + 22, INK, 3) + line(275, NY, 275, NY - 22, INK, 3) + R(255, PY + 22, 40, NY - PY - 44, "#d8c79c", 2, 5) + T("V", 275, (PY + NY) / 2 + 9, 24, INK, 900);
  // الشرايح
  var sg = o.sig || 0;
  s += sigLine([[150, PY + 46], [150, 560], [178, 560]], t, sg) + sigLine([[275, NY], [275, 500], [235, 500], [235, 520]], t, sg);
  s += ic(200, 580, 150, 100, "حساب", o.chipTxt || "");
  s += sigLine([[275, 580], [335, 580]], t, o.sig2 || 0, BLUE);
  s += ic(410, 580, 150, 100, "ذاكرة", money(o.credit == null ? 85.4 : o.credit));
  s += sigLine([[410, 530], [410, 440], [RX, 440], [RX, 378]], t, o.sigR || 0, ORANGE);
  s += relaySw(RX, PY, cl) + (o.hi === "relay" ? '<circle cx="' + RX + '" cy="' + PY + '" r="80" fill="url(#glowO)" opacity=".5"/>' : "");
  // الشاشة واللمبة وفتحة الكارت
  s += sigLine([[410, 640], [410, 700], [290, 700], [290, 740]], t, o.sigL || 0, BLUE);
  var lowF = o.warn ? (Math.sin(t * 10) > 0 ? 1 : 0.2) : 1;
  s += R(150, 740, 280, 90, "#3b3f3a", 2.2, 8) + R(160, 750, 260, 70, LCD, 1.6, 4) + op(lowF, T(money(o.credit == null ? 85.4 : o.credit) + " ج", 290, 798, 40, LCDD, 800));
  var led = o.led || 0; s += (led ? '<circle cx="470" cy="785" r="26" fill="url(#glowO)"/>' : "") + circle(470, 785, 11, led ? "#ff3b2a" : "#7a2a22", false, 2);
  if (o.warn) s += (lowF > 0.5 ? '<circle cx="470" cy="850" r="26" fill="url(#glowO)"/>' : "") + circle(470, 850, 11, lowF > 0.5 ? "#ffb02e" : "#7a6a2a", false, 2);
  s += R(100, 880, 220, 24, "#2b2b2b", 2, 6) + T("فتحة الكارت", 210, 940, 20, GREY, 700);
  if (o.ins != null) { var ins = clamp(o.ins); s += R(140, lerp(1060, 880, ins), 140, 170, CARDC, 2.4, 10) + '<rect x="142" y="' + f(lerp(1060, 880, ins) + 120) + '" width="136" height="16" fill="' + ORANGE + '"/>' + R(100, 880, 220, 12, "#2b2b2b", 0, 4); }
  s += sigLine([[320, 892], [400, 892], [400, 860], [490, 860], [490, 640], [485, 630]], t, o.sigC || 0, OLIVE);
  return s;
}

// ── حاجات تانية ──
function house(x, yB, s, col, lit) {
  var g = shape("M-70 0 V-90 L0 -150 L70 -90 V0 Z", col || WALLC, true, 2.4) + shape("M-84 -84 L0 -162 L84 -84", "none", false, 3) + R(-18, -52, 36, 52, "#8a6a4a", 2, 3) + R(-56, -76, 28, 26, lit ? "#fff0b0" : "#b9c6cf", 1.8, 2) + R(28, -76, 28, 26, lit ? "#fff0b0" : "#b9c6cf", 1.8, 2);
  return G(x, yB, s || 1, g);
}
function counterDesk(x, y, t) {   // جهاز الشحن في الشركة
  var s = R(x - 260, y, 520, 220, "#c9a46a", 2.6, 6) + '<rect x="' + (x - 260) + '" y="' + y + '" width="520" height="220" fill="url(#hatch)"/>' + R(x - 280, y - 16, 560, 22, "#b48d55", 2.4, 4);
  s += R(x - 160, y - 190, 210, 150, "#3b3f46", 2.4, 10) + R(x - 146, y - 176, 182, 110, "#9fc4d6", 1.6, 4) + T("شحن رصيد", x - 55, y - 135, 22, INK, 800) + T(ar(100) + " ج", x - 55, y - 96, 30, ORANGE, 900);
  s += R(x - 70, y - 40, 30, 24, "#3b3f46", 2, 3);
  s += R(x + 70, y - 110, 150, 94, "#55585e", 2.4, 12) + R(x + 90, y - 96, 110, 24, "#2b2b2b", 1.6, 4) + T("قارئ الكروت", x + 145, y + 30, 18, "#fff", 700);
  return s;
}
function iron(x, y, s, t, hot) {
  var g = shape("M-80 20 Q-80 -20 -30 -30 L70 -30 Q90 -30 90 -10 L90 20 Z", "#cfd3d6", true, 2.4) + shape("M-20 -30 Q-10 -80 40 -80 L70 -80 Q80 -80 76 -60 L66 -30", "none", false, 8) + R(-84, 18, 178, 12, "#8a8f94", 2, 4);
  if (hot) for (var i = 0; i < 3; i++) { var ph = (t * 0.8 + i / 3) % 1; g += '<path d="M' + (-50 + i * 40) + ' ' + f(-10 - ph * 80) + ' q10 -12 0 -24 q-10 -12 0 -24" stroke="' + GREY + '" stroke-width="3" fill="none" opacity="' + f(1 - ph) + '"/>'; }
  return G(x, y, s || 1, g);
}
function clockF(x, y, r, a) {
  var s = circle(x, y, r, BONE, false, 3);
  for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; s += line(x + Math.cos(q) * r * 0.82, y + Math.sin(q) * r * 0.82, x + Math.cos(q) * r * 0.94, y + Math.sin(q) * r * 0.94, INK, 2); }
  if (a > 0) s += '<path d="M' + x + ' ' + y + ' L' + x + ' ' + (y - r * 0.85) + ' A' + f(r * 0.85) + ' ' + f(r * 0.85) + ' 0 ' + (a > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.sin(a * 6.283) * r * 0.85) + ' ' + f(y - Math.cos(a * 6.283) * r * 0.85) + ' Z" fill="' + ORANGE + '" opacity=".3"/>';
  return s + line(x, y, x + Math.sin(a * 6.283) * r * 0.75, y - Math.cos(a * 6.283) * r * 0.75, INK, 4) + line(x, y, x, y - r * 0.45, INK, 6) + circle(x, y, 5, INK, false, 1);
}
function warnTri(x, y, k, t) { k = pop(k); if (k <= 0) return ""; var fl = 0.6 + 0.4 * Math.sin(t * 10); return G(x, y, k, '<circle r="80" fill="url(#glowO)" opacity="' + f(fl) + '"/>' + shape("M0 -56 L56 44 L-56 44 Z", "#ffb02e", false, 3) + T("!", 0, 34, 64, INK, 900)); }
function screwdriver(x, y, rot) { return G(x, y, 1, R(-10, -150, 20, 110, ORANGE, 2.2, 8) + R(-4, -40, 8, 70, "#c7ccd2", 1.8, 2), rot); }
function beepWaves(x, y, t, n) { var s = ""; for (var i = 0; i < (n || 3); i++) { var ph = (t * 1.6 + i / 3) % 1; s += '<path d="M' + f(x + 20 + ph * 60) + ' ' + f(y - 30 - ph * 20) + ' q' + f(16 + ph * 10) + ' ' + f(30 + ph * 20) + ' 0 ' + f(60 + ph * 40) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" opacity="' + f(1 - ph) + '"/>'; } return s; }
function coinMeter(x, y, s, t, o) {   // عداد قديم بالعملة (إنجلترا)
  o = o || {}; var g = R(-130, -200, 260, 360, "#3d5a45", 2.8, 14) + '<rect x="-130" y="-200" width="260" height="360" rx="14" fill="url(#hatch)" opacity=".5"/>';
  g += R(-110, -230, 220, 34, "#2f4636", 2.4, 8) + R(-40, -226, 80, 12, "#141414", 1.6, 4);
  for (var i = 0; i < 3; i++) { g += circle(-70 + i * 70, -110, 30, BONE, false, 2.4) + line(-70 + i * 70, -110, -70 + i * 70 + Math.sin(t * (0.5 + i) + i) * 22, -110 - Math.cos(t * (0.5 + i) + i) * 22, INK, 3); }
  g += R(-100, -40, 200, 90, "#c7a25a", 2.4, 8) + T("ادفع هنا", 0, 18, 26, INK, 800);
  g += circle(90, 100, 22, "#c7a25a", false, 2.4) + G(90, 100, 1, R(-4, -4, 60, 8, INK, 0, 3), t * 40 % 360 * (o.crank || 0));
  return G(x, y, s || 1, g);
}
function coin(x, y, s, rot) { return G(x, y, s || 1, circle(0, 0, 26, "#d8a84a", false, 2.6) + circle(0, 0, 19, "none", false, 1.6) + T("1d", 0, 8, 20, INK, 900), rot || 0); }
function gasLamp(x, y, on, t) {
  var fl = 1 + 0.08 * Math.sin(t * 13);
  return R(x - 4, y, 8, 120, "#3b3f46", 1.8, 2) + shape("M" + (x - 30) + " " + y + " L" + (x + 30) + " " + y + " L" + (x + 22) + " " + (y - 70) + " L" + (x - 22) + " " + (y - 70) + " Z", on ? "#fff0b0" : "#c9c6b8", false, 2.4) + (on ? '<circle cx="' + x + '" cy="' + (y - 34) + '" r="' + f(110 * fl) + '" fill="url(#glowW)"/>' + G(x, y - 22, fl, shape("M0 -30 Q14 -8 0 6 Q-14 -8 0 -30 Z", "#ff9a3a", false, 1.6)) : "") + R(x - 36, y - 84, 72, 14, "#3b3f46", 2, 4);
}
function brickWall(col) { var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + (col || "#d8b49a") + '"/>'; for (var r = 0; r < 38; r++) for (var c = 0; c < 20; c++) s += '<rect x="' + (-600 + c * 96 + (r % 2) * 48) + '" y="' + (-600 + r * 56) + '" width="92" height="52" fill="none" stroke="#a06a50" stroke-width="2"/>'; return s; }
function wall() { return paper() + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + WALLC + '" opacity=".7"/>'; }


function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); } return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
// زيزو (نفس الراجل من فيديو الـATM): واقف بروفايل ووشه للشمال، قميص أزرق وبنطلون كحلي. o.hand = [dx, dy] مكان إيده اللي قدام بالنسبة لرجليه
function zizo(x, y, t, o) {
  o = o || {}; var br = Math.sin(t * 1.8) * 1.5, SH = "#4f7aa0", TR = "#3d4a5c", s = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">';
  s += '<ellipse cx="0" cy="4" rx="70" ry="9" fill="' + INK + '" opacity=".15"/>';
  s += shape("M-2 -290 L30 -290 L28 -22 L4 -22 Z", shade(TR, -0.25)) + shape("M-6 -24 Q-14 -6 -26 -2 L24 -2 L26 -24 Z", "#2b2b2b");
  s += '<path d="M14 ' + f(-500 + br) + ' Q34 -420 22 -340" fill="none" stroke="' + shade(SH, -0.3) + '" stroke-width="26" stroke-linecap="round"/>' + circle(22, -332, 12, shade(SKIN, -0.15), false, 1.6);
  s += shape("M-26 -290 L6 -290 L2 -22 L-24 -22 Z", TR, true) + shape("M-30 -24 Q-44 -6 -58 -2 L6 -2 L4 -24 Z", INK);
  s += shape("M-34 " + f(-512 + br) + " Q4 " + f(-530 + br) + " 36 " + f(-506 + br) + " Q48 -420 32 -282 L-30 -282 Q-44 -400 -34 " + f(-512 + br) + " Z", SH, true);
  s += R(-36, -296, 70, 16, "#2b2b2b", 1.6, 3);
  s += R(-10, -548 + br, 22, 40, SKIN, 1.8, 4);
  s += '<g transform="translate(0 ' + f(-552 + br) + ') rotate(-6)">';
  s += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  s += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  s += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/>' + '<path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
  s += '</g>';
  var h = o.hand || [-90, -440], px = h[0], py = h[1], mx = (-6 + px) / 2 - 10, my = Math.max(-500, py) + 40;
  var path = 'M-6 ' + f(-500 + br) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(px + 14) + ' ' + f(py);
  s += '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + SH + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>';
  s += circle(px + 4, py, 13, SKIN, false, 1.6) + '<path d="M' + f(px - 6) + ' ' + f(py - 6) + ' l-8 -6" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(px - 6) + ' ' + f(py - 6) + ' l-8 -6" stroke="' + SKIN + '" stroke-width="4.5" stroke-linecap="round"/>';
  return s + '</g>';
}

// ═══════════════ المشاهد ═══════════════
// ── السطر 0: العداد على الحيطة، الرصيد بيعد لحد صفر، والنور يقطع ──
shot(0, camMove([300, 520, 1.0], [300, 500, 1.1]), function (u, d, t) {
  var k = clamp(u / 3.0), cr = Math.max(0, 3.5 * (1 - k)), off = u > 3.1 ? 1 : 0;
  var s = wall() + R(470, 120, 200, 680, "#cdbb94", 2.6, 4) + lamp(560, 300, t, !off, 1.3);
  s += meterFront(250, 470, 1.05, t, { credit: cr, led: !off && (t * 3 % 1) < 0.3, warn: k > 0.5 && !off ? (Math.sin(t * 10) > 0 ? 1 : 0) : 0 });
  if (off) s += '<rect x="-600" y="-600" width="1840" height="2200" fill="#101820" opacity="' + f(0.45 * ease((u - 3.1) / 0.3)) + '"/>';
  return s + qMark(320, 920, (u - 3.6) / 0.4, t);
});
// ── السطر 1: كارت صغير بيدخّل فلوس في الحيطة ──
shot(1, camMove([300, 560, 1.0], [280, 520, 1.1]), function (u, d, t) {
  var MX = 190, MY = 400, MS = 0.8, ins = ease((u - 0.5) / 1.1);
  var s = wall() + R(-600, 1040, 1840, 400, "#d6ccb4", 2.4, 0) + meterFront(MX, MY, MS, t, { credit: 0, ins: ins, text: ins > 0.9 ? "؟" : null });
  // نقطة مسكة الكارت (طرفه اللي تحت) بتطلع مع الكارت وهو بيدخل
  var vis = lerp(220, 90, ins), dy = (1 - ins) * 120, hx = MX, hy = MY + (SLOTY + dy + vis - 20) * MS;
  s += zizo(470, 1040, t, { hand: [hx - 470, hy - 1040] });
  for (var i = 0; i < 4; i++) { var ph = ((u * 0.7 + i / 4) % 1); if (ins > 0.9) s += G(lerp(hx, MX, ph) + 40 * Math.sin(ph * 6), lerp(hy, MY - 120, ph), 1 - ph * 0.5, circle(0, 0, 22, GOLD, false, 2.4) + T("ج", 0, 8, 22, INK, 900)); }
  return s + qMark(470, 170, (u - 1.9) / 0.4, t);
});
// ── السطر 2: الشريحة الدهبي = ذاكرة زي شريحة الموبايل ──
shot(2, camMove([320, 500, 1.0], [300, 470, 1.15]), function (u, d, t) {
  var s = paper() + eCard(320, 420, 2.2, 0, { glow: ease((u - 0.4) / 0.5), t: t });
  s += label(197, 380, 250, 170, "الشريحة", OLIVE, ease((u - 0.6) / 0.8), 24);
  var sim = G(0, 0, 1, shape("M-60 -80 H40 L60 -60 V80 H-60 Z", "#e44b3c", true, 2.4) + G(0, 10, 1.4, chip()));
  s += inset(440, 800, 120, sim, (u - 2.4) / 0.4) + T("شريحة الموبايل", 440, 960, 24, INK, 800);
  return s + tag("ذاكرة صغيرة", 170, 800, (u - 1.8) / 0.3, BLUE, 28);
});
// ── السطر 3: الشحن في الشركة: الرصيد بيتكتب بشفرة ──
shot(3, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, 760, 1840, 600, "#e3d6bb", 0) + counterDesk(300, 620, t);
  var k = ease((u - 0.8) / 0.6); s += eCard(445, lerp(380, 520, k), 0.7, 0, { glow: u > 1.4 ? 0.8 : 0, t: t });
  var cs = "01#7@3F", out = "";
  for (var i = 0; i < 8; i++) { var ph = ((u * 0.8 + i / 8) % 1); if (u > 1.4) out += T(cs[i % cs.length], lerp(240, 410, ph), lerp(500, 500, ph) - Math.sin(ph * 3.14) * 140, 28, i % 2 ? ORANGE : BLUE, 900); }
  s += out + G(330, 300, pop((u - 2.0) / 0.4) * 1, R(-26, -10, 52, 44, ORANGE, 2.6, 6) + '<path d="M-16 -10 V-26 a16 16 0 0 1 32 0 V-10" stroke="' + INK + '" stroke-width="6" fill="none"/>');
  return s + tag("شفرة سرية", 330, 200, (u - 2.4) / 0.3, ORANGE, 30);
});
// ── السطر 4: رقم عداد بيتك انت بس ──
shot(4, camMove([320, 520, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 400, "#e3d6bb", 2) + eCard(320, 300, 1.5, 0, {});
  s += numBox("رقم ٠٤٥٨٢٧", 320, 450, (u - 0.4) / 0.4, 22);
  s += house(130, 900, 1.0) + house(320, 900, 1.1, "#f3e4c4", u > 1.6) + house(510, 900, 1.0);
  var k = ease((u - 1.2) / 0.8); if (k > 0) s += '<path d="M320 490 L320 ' + f(lerp(490, 730, k)) + '" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="12 10" fill="none"/>';
  s += ring(320, 820, 100, t, ease((u - 1.8) / 0.6));
  return s + tag("بيتك انت بس", 320, 1000, (u - 2.2) / 0.3, OLIVE, 28);
});
// ── السطر 5: الكارت بيدخل والعداد بيتأكد ──
shot(5, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var ins = ease((u - 0.3) / 0.9), s = wall() + meterFront(320, 430, 1.1, t, { credit: 0, ins: ins, text: u > 1.4 && u < 3.0 ? "...." : null });
  if (ins < 1) s += hand(320, lerp(820, 640, ins) + 80, 1, 0);
  if (u > 1.2) for (var i = 0; i < 3; i++) { var ph = (t * 1.2 + i / 3) % 1; s += '<circle cx="320" cy="463" r="' + f(30 + ph * 140) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(0.8 * (1 - ph)) + '"/>'; }
  s += numBox("٠٤٥٨٢٧ = ٠٤٥٨٢٧", 320, 880, (u - 1.8) / 0.4, 20);
  return s + check(540, 220, (u - 3.0) / 0.3);
});
// ── السطر 6: كارت الجار: مرفوض ──
shot(6, camMove([320, 520, 1.1], [320, 520, 1.15]), function (u, d, t) {
  var ins = u < 1.3 ? ease(u / 0.6) : 1 - ease((u - 1.3) / 0.6);
  var s = wall() + meterFront(320, 430, 1.1, t, { credit: 0, ins: ins, cardCol: BLUE, bad: u > 0.7 ? 1 : 0, text: u > 0.7 ? "خطأ" : null });
  s += tag("كارت جارك", 180, 900, (u - 0.1) / 0.3, BLUE, 28);
  return s + crossMark(500, 860, 1, (u - 0.9) / 0.3);
});
// ── السطر 7: الرصيد يتنقل للعداد، والكارت يتختم «اتصرف» ──
shot(7, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.6) / 2.0), cr = 100 * k;
  var s = wall() + meterFront(420, 360, 0.85, t, { credit: cr, ins: 1 });
  s += eCard(170, 760, 1.15, -6, { stamp: (u - 3.4) / 0.4, t: t });
  for (var i = 0; i < 5; i++) { var ph = ((u * 0.9 + i / 5) % 1); if (u > 0.6 && u < 3.0) s += T("+" + ar(20), lerp(170, 420, ph), lerp(700, 300, ph) - Math.sin(ph * 3.14) * 80, 28, OLIVE, 900); }
  return s + label(420, 260, 560, 120, "ذاكرة العداد", OLIVE, ease((u - 1.2) / 0.6), 20);
});
// ── السطر 8: نفس الكارت تاني: ولا قرش ──
shot(8, camMove([320, 500, 1.1], [320, 500, 1.15]), function (u, d, t) {
  var ins = ease(u / 0.6), s = wall() + meterFront(320, 430, 1.1, t, { credit: 100, ins: ins });
  s += G(470, 200, pop((u - 0.9) / 0.3) * (1 + 0.06 * Math.sin(t * 8)), cardBox(-60, -40, 120, 80) + T("+" + ar(0), 0, 22, 54, ORANGE, 900));
  return s + crossMark(170, 210, 0.8, (u - 1.6) / 0.3) + tag("اتصرف", 320, 930, (u - 0.6) / 0.3, ORANGE, 30);
});
// ── السطر 9: الاستهلاك على الكارت ويروح للشركة ──
shot(9, camMove([320, 520, 1.0], [360, 500, 1.0]), function (u, d, t) {
  var fly = ease((u - 2.6) / 1.4), s = paper() + R(-600, 900, 1840, 400, "#e3d6bb", 2);
  s += G(560, 900, 1, building(-110, 0, 220, 3, 90, t, { top: false }) + R(-90, -300, 180, 40, ORANGE, 2.4, 6) + T("الكهربا ⚡", 0, -270, 24, "#fff", 900));
  var cx = lerp(220, 560, fly), cy = lerp(520, 420, fly) - Math.sin(fly * 3.14) * 160;
  s += eCard(cx, cy, lerp(1.4, 0.5, fly), 0, {});
  var bars = [0.4, 0.7, 0.55, 0.9, 0.65];
  for (var i = 0; i < 5; i++) { var h = 120 * bars[i] * ease((u - 0.4 - i * 0.2) / 0.4); if (fly < 0.05 && h > 0) s += R(120 + i * 44, 330 - h, 32, h, i == 3 ? ORANGE : BLUE, 2, 3); }
  if (fly < 0.05) s += line(110, 332, 340, 332, INK, 3) + T("استهلاكك", 230, 200, 30, BLUE, 800);
  return s + check(560, 360, (u - 4.0) / 0.3);
});
// ══ رسمة جوه العداد (10-18) ══
// ── السطر 10: حساس التيار وحساس الجهد ──
shot(10, camMove([320, 560, 0.95], [230, 380, 1.35]), function (u, d, t) {
  var s = inside(t, { relay: 1, hi: u < 2.8 ? "ct" : "v", sig: u > 1.2 ? 1 : 0 });
  s += label(150, PY - 46, 90, 210, "حساس التيار", OLIVE, ease((u - 1.0) / 0.6), 20);
  return s + label(275, NY - 40, 380, 470, "حساس الجهد", OLIVE, ease((u - 3.2) / 0.6), 20);
});
// ── السطر 11: الشريحة بتضرب الاتنين = القدرة ──
shot(11, camMove([230, 450, 1.3], [230, 560, 1.4]), function (u, d, t) {
  var w = Math.round(1800 + 300 * Math.sin(t * 0.7));
  var s = inside(t, { relay: 1, sig: 1, chipTxt: u > 1.8 ? ar(w) + " وات" : "×" });
  s += G(200, 470, pop((u - 0.6) / 0.3), circle(0, 0, 30, BONE, false, 3) + T("×", 0, 16, 46, ORANGE, 900));
  return s + label(200, 630, 300, 700, "القدرة", BLUE, ease((u - 2.2) / 0.6), 20);
});
// ── السطر 12: تجمعها على الوقت: كيلو وات ساعة ──
var KWH0 = 0;
shot(12, camMove([240, 560, 1.4], [260, 580, 1.3]), function (u, d, t) {
  var s = inside(t, { relay: 1, sig: 1, sig2: 1, chipTxt: ar((0.12 + u * 0.09).toFixed(2)) + " ك.و.س" });
  s += clockF(110, 470, 40, (u * 0.6) % 1);
  return s + label(260, 620, 330, 720, "كيلو وات ساعة", BLUE, ease((u - 1.4) / 0.6), 18);
});
// ── السطر 13: ألف وات × ساعة = مكوة شغالة ساعة ──
shot(13, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = inside(t, { relay: 1, sig: 1 }) + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + PAPER + '" opacity=".75"/>';
  var inner = '<rect x="-200" y="-200" width="400" height="400" fill="#f6efdc"/>' + iron(-20, 60, 1.1, t, 1) + clockF(60, -80, 56, clamp(u / 4.2));
  s += inset(320, 470, 190, inner, (u - 0.1) / 0.4);
  return s + numBox("١٠٠٠ وات × ساعة", 320, 760, (u - 1.4) / 0.4, 22) + numBox("= ١ كيلو", 320, 860, (u - 2.6) / 0.4, 22);
});
// ── السطر 14: اللمبة الحمرا بترمش ١٠٠٠ مرة في الكيلو ──
shot(14, camMove([330, 700, 1.15], [420, 780, 1.6]), function (u, d, t) {
  var bl = (t * 4 % 1) < 0.35 ? 1 : 0, n = Math.min(1000, Math.floor(u * 230));
  var s = inside(t, { relay: 1, sig: 1, sigL: 1, led: bl });
  s += label(470, 785, 430, 690, "اللمبة الحمرا", ORANGE, ease((u - 0.4) / 0.6), 18);
  return s + numBox(ar(n) + " رمشة", 330, 980, (u - 1.6) / 0.4, 18);
});
// ── السطر 15: مع كل كيلو بيتخصم من الرصيد حسب الشريحة ──
shot(15, camMove([300, 560, 1.0], [300, 520, 1.0]), function (u, d, t) {
  var cr = 85.4 - u * 2.1, s = inside(t, { relay: 1, sig: 1, sigL: 1, credit: cr, led: (t * 4 % 1) < 0.35 ? 1 : 0 });
  s += '<rect x="-600" y="40" width="1840" height="0" />';
  var ph = (u % 1); if (u > 0.4) s += T("−" + ar("0.68"), 410 + ph * 10, 520 - ph * 60, 26, ORANGE, 900);
  // سلم الشرايح
  var steps = "", hi = 2;
  for (var i = 0; i < 5; i++) { var h = 30 + i * 28; steps += R(90 + i * 52, 250 - h, 46, h, i == hi ? ORANGE : PUTTY, 2, 3); }
  s += op(ease((u - 1.6) / 0.5), cardBox(70, 40, 300, 230) + steps + T("الشرايح", 220, 80, 22, INK, 800));
  return s + label(90 + hi * 52 + 23, 180, 440, 110, "شريحتك", ORANGE, ease((u - 2.2) / 0.6), 18);
});
// ── السطر 16: الرصيد بيقرب يخلص: صفارة ولمبة ──
shot(16, camMove([300, 700, 1.15], [320, 760, 1.35]), function (u, d, t) {
  var s = inside(t, { relay: 1, sig: 1, credit: 4.5 - u * 0.4, warn: 1 });
  s += beepWaves(470, 830, t, 3);
  return s + label(470, 850, 380, 990, "تحذير", ORANGE, ease((u - 1.4) / 0.6), 18) + tag("بيب! بيب!", 200, 1000, (u - 0.5) / 0.3, ORANGE, 26);
});
// ── السطر 17: الرصيد صفر: الريليه بيفصل والنور يقطع ──
shot(17, camMove([360, 600, 1.0], [420, 420, 1.3]), function (u, d, t) {
  var cut = ease((u - 1.0) / 0.4), s = inside(t, { relay: 1 - cut, credit: 0, sigR: u > 0.4 && u < 1.6 ? 1 : 0, hi: "relay", lampOff: cut > 0.5 });
  s += label(RX + 20, PY - 20, 330, 200, "ريليه", OLIVE, ease((u - 0.6) / 0.6), 20);
  if (cut > 0.5) s += '<rect x="520" y="430" width="200" height="200" fill="#101820" opacity="' + f(0.35 * cut) + '"/>';
  return s + crossMark(LX + 14, 520, 0.7, (u - 3.0) / 0.3) + tag("زي مفتاح", 470, 110, (u - 2.0) / 0.3, INK, 24);
});
// ── السطر 18: شحنت: الريليه يقفل والنور يرجع ──
shot(18, camMove([380, 620, 1.0], [330, 540, 0.98]), function (u, d, t) {
  var ins = ease(u / 0.8), back = ease((u - 1.4) / 0.4), s = inside(t, { relay: back, credit: back > 0.5 ? 100 : 0, ins: ins, sigC: u > 0.8 && u < 1.6 ? 1 : 0, sigR: u > 1.1 && u < 1.9 ? 1 : 0 });
  return s + check(LX - 20, 700, (u - 2.0) / 0.3);
});
// ── السطر 19: حد فتح الغطا: العداد بيسجل وممكن يفصل ──
shot(19, camMove([320, 600, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var op1 = ease((u - 0.6) / 0.8), s = wall() + meterFront(320, 420, 1.1, t, { credit: 52.3, open: op1, lcdOff: false, text: u > 1.6 ? "فتح غطا!" : null, bad: u > 1.6 ? 1 : 0 });
  s += screwdriver(lerp(500, 420, op1), 680, -30);
  s += warnTri(540, 130, (u - 1.6) / 0.3, t);
  var log = ["١٢:٣٠  فتح الغطا", "تسجيل ✓", "فصل"];
  s += op(ease((u - 2.0) / 0.3), cardBox(150, 840, 340, 170));
  for (var i = 0; i < 3; i++) s += op(ease((u - 2.2 - i * 0.5) / 0.3), T(log[i], 320, 890 + i * 46, 26, i == 2 ? ORANGE : INK, 800));
  return s;
});
// ── السطر 20: الفكرة مش جديدة: كل حاجة بتبقى قديمة ──
shot(20, camMove([320, 520, 1.1], [320, 520, 1.0]), function (u, d, t) {
  var k = ease(u / 1.2), s = wall() + meterFront(320, 470, 1.0, t, { credit: 100 });
  s += '<rect x="-600" y="-600" width="1840" height="2200" fill="#b48d55" opacity="' + f(0.45 * k) + '"/>';
  var yr = Math.round(lerp(2026, 1900, k));
  return s + calPage(320, 860, ar(yr), (u - 0.1) / 0.3);
});
// ── السطر 21: إنجلترا: عداد بالعملة المعدن ──
shot(21, camMove([320, 540, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var s = brickWall("#cfa58a") + '<rect x="-600" y="-600" width="1840" height="2200" fill="#b48d55" opacity=".25"/>';
  var drop = clamp((u - 1.0) / 0.8), on = u > 1.9;
  s += coinMeter(250, 560, 1.15, t, { crank: on ? 1 : 0 });
  if (drop < 1) s += coin(250, lerp(140, 300, drop * drop), 1.2, 0);
  s += gasLamp(520, 420, on, t) + tag("إنجلترا", 500, 160, (u - 0.2) / 0.3, INK, 30);
  return s + numBox("+١٠٠ سنة", 300, 960, (u - 2.6) / 0.4, 22);
});
