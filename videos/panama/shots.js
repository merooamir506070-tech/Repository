// إزاي قناة بنما بتشتغل: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// الرسمة المشتركة canal(): قطاع جانبي للقناة كلها (الأطلنطي ← ٣ هويسات جاتون ← بحيرة جاتون ← بيدرو ميجيل ← بحيرة ميرافلوريس ← ٢ هويس ميرافلوريس ← الهادي)
// للسطور 0 و4–15 و21. الخريطة mapAm() للسطور 1–3، ومنظر من فوق للبغال (16)، وقطاع من قدام للعرض (17)، والأحواض (18)، وخريطة البرزخ (19)، والتاريخ (20)، والميزان (22).
var MILK = "#f4efe0";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || MILK) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }

// ── الألوان ──
var WATER = "#8fb8cc", WATERD = "#5f8fa8", SEAC = "#7fa9c0", CONC = "#c9c3b4", CONCL = "#e3ded1", EARTH = "#d6c29a", EARTHD = "#b9a275",
    GATE = "#5d6b78", HULL = "#34445a", HULLR = "#b0473a", HILL = "#a9b27c", HILL2 = "#c8cc9f", LAND = "#d8cc9a", OCEAN = "#b9d1dc", SEPIA = "#e6d3ae";
var BOXC = [ORANGE, BLUE, OLIVE, "#d9a043", "#8a4f6b", "#4f9a8a"];

// ══ قطاع القناة ══
var FL = 880;
var CP = [
  { n: "ATL", x0: -4000, x1: 0, b: 960, lv: 800 },
  { n: "C1", x0: 16, x1: 216, b: FL }, { n: "C2", x0: 232, x1: 432, b: FL }, { n: "C3", x0: 448, x1: 648, b: FL },
  { n: "LAKE", x0: 664, x1: 1064, b: 600, lv: 420 },
  { n: "PM", x0: 1080, x1: 1280, b: FL }, { n: "ML", x0: 1296, x1: 1496, b: 720, lv: 560 },
  { n: "M1", x0: 1512, x1: 1712, b: FL }, { n: "M2", x0: 1728, x1: 1928, b: FL },
  { n: "PAC", x0: 1944, x1: 6000, b: 960, lv: 800 }];
var WTOP = [643, 517, 390, 390, 390, 390, 530, 530, 650];
var LV0 = { C1: 800, C2: 673, C3: 547, PM: 420, M1: 560, M2: 680 };
function cx(n) { for (var i = 0; i < CP.length; i++) if (CP[i].n === n) return (CP[i].x0 + CP[i].x1) / 2; }
function lvOf(o, n) { var c = CP.filter(function (q) { return q.n === n; })[0]; return c.lv != null ? c.lv : (o.lv && o.lv[n] != null ? o.lv[n] : LV0[n]); }
function wavesP(x0, x1, y, t, col) { var d = "M" + f(x0) + " " + f(y); for (var x = x0; x <= x1; x += 12) d += " L" + f(x) + " " + f(y + Math.sin(x * 0.09 + t * 3) * 1.6); return '<path d="' + d + '" stroke="' + (col || "#eef6f8") + '" stroke-width="2.2" fill="none" opacity=".85"/>'; }
function water(x0, x1, top, bot, t) { if (bot <= top) return ""; return R(x0, top, x1 - x0, bot - top, WATER, 0) + '<rect x="' + f(x0) + '" y="' + f(top) + '" width="' + f(x1 - x0) + '" height="' + f(bot - top) + '" fill="url(#hatch)" opacity=".6"/>' + wavesP(x0, x1, top + 2, t); }
function mountains(t) {
  var far = shape("M300 430 L420 300 L520 340 L640 220 L760 270 L900 170 L1040 250 L1160 200 L1300 300 L1420 260 L1560 430 Z", HILL2, false, 1.6);
  var near = shape("M560 430 L660 250 L740 300 L860 150 L960 230 L1060 190 L1180 330 L1300 430 Z", HILL, true, 2);
  var trees = ""; for (var i = 0; i < 9; i++) { var x = 640 + i * 70, y = 330 + hash(i) * 70; trees += '<path d="M' + f(x) + ' ' + f(y) + ' l-9 20 h18 Z" fill="#7d8f4a" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return far + near + trees;
}
// o.lv: مستوى المية في كل أوضة، o.g: فتحة كل بوابة (0 مقفولة، 1 مفتوحة) من 0 لـ8، o.ships: [[x, y, s]]، o.culv: {to: "C1", k}
function canal(t, o) {
  o = o || {}; var s = paper() + mountains(t), i, g = o.g || [];
  // الأرض
  var d = "M-4000 2000 L-4000 960";
  for (i = 0; i < CP.length; i++) d += " L" + f(Math.max(-4000, CP[i].x0)) + " " + CP[i].b + " L" + f(Math.min(6000, CP[i].x1)) + " " + CP[i].b;
  d += " L6000 2000 Z";
  s += shape(d, EARTH, false, 2.4) + '<path d="' + d + '" fill="url(#hatch)" opacity=".7"/>';
  // خلفية الأوض (الحيطة اللي ورا)
  for (i = 1; i < CP.length - 1; i++) { var c = CP[i]; if (c.lv != null) continue; var top = Math.min(WTOP[i - 1], WTOP[i]); s += R(c.x0, top, c.x1 - c.x0, c.b - top, CONCL, 1.6) + line(c.x0, top + 30, c.x1, top + 30, GREY, 1, ' opacity=".5"'); }
  // الأنابيب (الكالفرت)
  if (o.culv) s += culvert(t, o.culv);
  // المية
  for (i = 0; i < CP.length; i++) s += water(CP[i].x0, CP[i].x1, lvOf(o, CP[i].n), CP[i].b, t);
  // البوابات
  for (i = 0; i < 9; i++) {
    var x0 = CP[i].x1, x1 = CP[i + 1].x0, k = clamp(g[i] || 0), bt = Math.max(CP[i].b, CP[i + 1].b), top = WTOP[i];
    if (k > 0.5) s += water(x0 - 1, x1 + 1, Math.max(lvOf(o, CP[i].n), lvOf(o, CP[i + 1].n)), Math.min(CP[i].b, CP[i + 1].b), t);
    s += op(1 - 0.8 * k, R(x0, top, x1 - x0, Math.min(CP[i].b, CP[i + 1].b) - top, GATE, 2) + '<rect x="' + f(x0) + '" y="' + f(top) + '" width="' + f(x1 - x0) + '" height="' + f(Math.min(CP[i].b, CP[i + 1].b) - top) + '" fill="url(#hatchW)"/>');
    if (k > 0) s += R(x0, top, x1 - x0, Math.min(CP[i].b, CP[i + 1].b) - top, "none", 1.6, 0, ' stroke-dasharray="6 5"');
    s += R(x0 - 10, top - 14, x1 - x0 + 20, 14, CONC, 2, 2);
  }
  (o.ships || []).forEach(function (q) { s += ship(q[0], q[1], q[2] || 1, t, q[3]); });
  return s;
}
function shipY(o, n) { return lvOf(o, n); }
// أنبوبة جوه الأرض من البحيرة لحد الأوض، والمية بتجري فيها لحد الأوضة o.to
function culvert(t, c) {
  var Y = FL + 42, P = [[740, 595], [740, Y], [30, Y]], s = tube(P, 26, "#9aa3a8") + tube(P, 16, WATERD);
  var ports = { C1: 116, C2: 332, C3: 548 }, s2 = "";
  for (var n in ports) s2 += R(ports[n] - 10, FL - 4, 20, Y - FL - 4, WATERD, 2) ;
  s += s2;
  if (c.k > 0) {
    var px = ports[c.to] || 116, Q = [[740, 600], [740, Y], [px, Y], [px, FL - 4]];
    s += op(c.k, flow(Q, t, 14, "#e9f5f9", 0.55, 5));
    for (var j = 0; j < 4; j++) { var p = ((t * 1.2 + j / 4) % 1); s += op(c.k * (1 - p), circle(px + (j - 1.5) * 18, FL - 10 - p * 90, 5 + p * 4, "#e9f5f9", false, 1.2)); }
  }
  return s;
}
// ══ سفينة حاويات من الجنب (وشها لليمين)، y = خط المية ══
function ship(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2 + x * 0.01) * 1.4, g = "";
  g += R(-78, -86, 26, 72, MILK, 2, 2) + R(-74, -78, 18, 7, "#9fb3c2", 1.2) + R(-74, -64, 18, 7, "#9fb3c2", 1.2) + R(-70, -104, 14, 20, HULLR, 2, 2);
  for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) { if (r === 2 && (c === 0 || c === 5)) continue; g += R(-44 + c * 21, -28 - r * 14, 20, 14, BOXC[(r * 7 + c * 3) % 6], 1.4); }
  g += shape("M-88 -14 L84 -14 L100 -30 L108 -30 L94 10 Q90 24 70 24 L-76 24 Q-88 24 -88 10 Z", HULL, false, 2.2);
  g += shape("M-88 6 L95 6 L94 10 Q90 24 70 24 L-76 24 Q-88 24 -88 10 Z", HULLR, false, 1.8);
  g += circle(64, -4, 3, MILK, false, 1);
  return G(x, y + b, s, g);
}
// ══ خريطة الأمريكتين ══
var AMR = [[70,230],[150,190],[260,172],[380,168],[470,186],[560,212],[600,255],[565,300],[525,322],[505,368],[472,402],[442,425],[415,470],[392,505],[372,540],[388,575],[405,598],[422,612],[448,624],[492,636],[540,656],[580,688],[602,730],[592,782],[562,832],[532,882],[502,932],[482,982],[466,1008],[455,982],[445,922],[430,862],[415,802],[402,742],[396,690],[400,652],[392,638],[372,622],[352,598],[336,568],[322,540],[300,515],[250,472],[200,420],[168,360],[128,300],[88,268]];
function mapAm(t, o) {
  o = o || {};
  var s = R(-600, -600, 1840, 2400, OCEAN, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 7; i++) { var y = 120 + i * 140; s += wavesP(-300 + ((t * 20 + i * 60) % 120), 940, y, t + i, "#d9e8ee"); }
  var d = smooth(AMR.concat([AMR[0]])) + " Z";
  s += '<path d="' + d + '" fill="' + LAND + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + d + '" fill="url(#hatch)"/>';
  return s;
}
var ROUTE_LONG = [[540,335],[590,420],[618,560],[630,700],[622,800],[590,900],[540,990],[480,1035],[436,1005],[405,900],[372,780],[345,670],[318,590],[270,520],[200,450],[140,380],[112,312]];
var ROUTE_SHORT = [[540,335],[488,430],[448,540],[420,606],[400,632],[360,612],[300,560],[220,470],[150,380],[112,312]];
function dashPath(P, k, col, w) { var d = poly(P), len = 0; for (var i = 1; i < P.length; i++) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="' + (w || 5) + '" fill="none" stroke-linecap="round" stroke-dasharray="' + f(len * clamp(k)) + ' ' + f(len) + '"/>'; }
function boatTop(x, y, a, s, col) { return G(x, y, s || 1, shape("M-14 -6 L10 -6 L18 0 L10 6 L-14 6 Z", col || HULLR, false, 1.6) + R(-8, -4, 12, 8, ORANGE, 1), a); }
function heading(P, p) { var a = along(P, Math.max(0, p - 0.01)), b2 = along(P, Math.min(1, p + 0.01)); return Math.atan2(b2[1] - a[1], b2[0] - a[0]) * 180 / Math.PI; }
function dotCity(x, y, name, k, right) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, circle(0, 0, 8, INK, false, 0) + circle(0, 0, 4, MILK, false, 0) + T(name, right ? 14 : -14, 8, 22, INK, 800, right ? "end" : "start")); }
// ══ أدوات صغيرة ══
function clock(x, y, r, t, k, txt) { k = pop(k); if (k <= 0) return ""; var a = t * 240, g = circle(0, 0, r, MILK, false, 3); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * r * 0.78, Math.sin(q) * r * 0.78, Math.cos(q) * r * 0.9, Math.sin(q) * r * 0.9, INK, 2); } g += '<g transform="rotate(' + f(a) + ')">' + line(0, 0, 0, -r * 0.72, ORANGE, 4) + '</g><g transform="rotate(' + f(a / 12) + ')">' + line(0, 0, 0, -r * 0.48, INK, 5) + '</g>' + circle(0, 0, 4, INK, false, 0); if (txt) g += nb(txt, 0, r + 38, 1, 20); return G(x, y, k, g); }
function building(x, yB, w, n, fh) { var s = R(x, yB - n * fh, w, n * fh, "#d9b08a", 2.2) + '<rect x="' + f(x) + '" y="' + f(yB - n * fh) + '" width="' + f(w) + '" height="' + f(n * fh) + '" fill="url(#hatch)"/>'; for (var i = 0; i < n; i++) { s += line(x, yB - i * fh, x + w, yB - i * fh, INK, 1.2); for (var j = 0; j < 3; j++) s += R(x + 8 + j * (w - 16) / 3, yB - (i + 1) * fh + fh * 0.25, (w - 16) / 3 - 8, fh * 0.45, "#9fb3c2", 1.2); } return s; }
function ruler(x, y1, y2, txt, k, col) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y2, k); return op(k, line(x, y1, x, ym, col || ORANGE, 4) + line(x - 14, y1, x + 14, y1, col || ORANGE, 4) + line(x - 14, ym, x + 14, ym, col || ORANGE, 4)) + (k > 0.9 ? nb(txt, x, (y1 + y2) / 2, (k - 0.9) * 10, 22) : ""); }
function pump(x, y, s) { return G(x, y, s || 1, R(-40, -30, 80, 60, "#7d8790", 2.4, 8) + circle(0, 0, 20, "#b9c0c6", false, 2) + '<path d="M0 -14 L12 6 L-12 6 Z" fill="' + INK + '"/>' + R(40, -10, 30, 20, "#9aa3a8", 2) + R(-60, 30, 120, 12, GREY, 2)); }
function bathtub(t, k) {
  var lv = lerp(30, -10, clamp(k)), g = R(-150, -150, 300, 300, "#f3ece0", 0);
  g += water(-90, 90, lv, 60, t) + shape("M-100 -40 L-100 50 Q-100 80 -70 80 L70 80 Q100 80 100 50 L100 -40", "none", false, 4);
  g += R(-110, -48, 220, 12, MILK, 2.4, 6) + R(60, -110, 12, 64, "#b9c0c6", 2) + R(30, -116, 54, 12, "#b9c0c6", 2, 4);
  for (var i = 0; i < 4; i++) { var p = (t * 1.6 + i / 4) % 1; g += circle(72, -96 + p * (lv + 96), 4, WATER, false, 1); }
  g += G(-20, lv, 0.36, shape("M-60 -10 L60 -10 L70 -24 L80 -24 L66 14 L-60 14 Z", HULLR, false, 3) + R(-30, -40, 40, 30, ORANGE, 3) + R(-60, -34, 20, 24, MILK, 3), Math.sin(t * 3) * 4);
  return g;
}
function damInset(t, k) {
  var g = R(-150, -150, 300, 300, "#eae3cf", 0) + shape("M-150 40 L-60 40 L-40 -10 L150 -10 L150 150 L-150 150 Z", EARTH, true, 2);
  var lv = lerp(30, -50, clamp(k));
  g += water(-150, -40, lv, 40, t) + shape("M-40 -90 L-10 -90 L20 40 L-50 40 Z", CONC, true, 2.4) + water(20, 150, 10, 40, t);
  g += T("سد", -25, -100, 26, INK, 800) + T("نهر شاجريس", 80, 90, 18, INK, 700);
  return g;
}
// ══ منظر من فوق: الأوضة والمركب والبغال ══
function topView(t, u) {
  var s = paper() + R(-200, -200, 1040, 1500, CONCL, 0) + '<rect x="-200" y="-200" width="1040" height="1500" fill="url(#hatch)" opacity=".5"/>';
  s += R(170, -200, 300, 1500, WATER, 2.4) + '<rect x="170" y="-200" width="300" height="1500" fill="url(#hatch)" opacity=".6"/>';
  for (var i = 0; i < 8; i++) s += wavesP(176, 464, -100 + ((i * 160 + t * 30) % 1300), t + i);
  // القضبان
  [100, 540].forEach(function (x) { s += line(x - 16, -200, x - 16, 1300, INK, 3) + line(x + 16, -200, x + 16, 1300, INK, 3); for (var y = -200; y < 1300; y += 30) s += line(x - 22, y + ((t * 40) % 30), x + 22, y + ((t * 40) % 30), GREY, 3); });
  // المركب من فوق (رايح لفوق)
  var sy = 560 - u * 30, sh = '<path d="M-124 330 L-124 -250 Q-124 -380 0 -440 Q124 -380 124 -250 L124 330 Z" fill="' + HULL + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var r = 0; r < 10; r++) for (var c = 0; c < 4; c++) sh += R(-100 + c * 50, -250 + r * 48, 48, 46, BOXC[(r * 5 + c * 2) % 6], 1.4);
  sh += R(-110, 240, 220, 70, MILK, 2.4, 4) + R(-20, 250, 40, 40, HULLR, 2);
  s += G(320, sy, 0.62, sh);
  // البغال والحبال
  [[100, 300, 1], [100, 760, 1], [540, 300, -1], [540, 760, -1]].forEach(function (m, j) {
    var my = m[1] - u * 30, hx = 320 + m[2] * -70, hy = sy + (m[1] - 530) * 0.62;
    s += '<path d="M' + f(m[0]) + ' ' + f(my) + ' Q' + f((m[0] + hx) / 2) + ' ' + f((my + hy) / 2 + 12) + ' ' + f(hx) + ' ' + f(hy) + '" stroke="#7a5a2a" stroke-width="4" fill="none"/>';
    s += G(m[0], my, 1, R(-30, -60, 60, 120, "#5a7d4f", 2.6, 8) + '<rect x="-30" y="-60" width="60" height="120" fill="url(#hatch)"/>' + R(-22, -50, 44, 30, "#9fb3c2", 1.6, 4) + R(-22, 22, 44, 26, "#9fb3c2", 1.6, 4) + circle(0, 0, 8, "#f2c26a", false, 1.6));
  });
  return s;
}
// ══ قطاع من قدام: عرض الأوضة والمركب جواها ══
function frontSec(t) {
  var s = paper() + shape("M-300 1300 L-300 300 L120 300 L120 880 L520 880 L520 300 L940 300 L940 1300 Z", EARTH, true, 2.4);
  s += R(80, 300, 40, 580, CONC, 2.4) + R(520, 300, 40, 580, CONC, 2.4) + R(80, 880, 480, 40, CONC, 2.4);
  s += water(120, 520, 470, 880, t);
  var b = Math.sin(t * 2) * 1.5, g = shape("M126 450 L514 450 L514 780 Q514 840 460 840 L180 840 Q126 840 126 780 Z", HULL, false, 2.6) + shape("M126 600 L514 600 L514 780 Q514 840 460 840 L180 840 Q126 840 126 780 Z", HULLR, false, 2);
  for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) g += R(136 + c * 46.5, 410 - r * 40, 46.5, 40, BOXC[(r * 3 + c * 5) % 6], 1.4);
  s += '<g transform="translate(0 ' + f(b) + ')">' + g + '</g>';
  return s;
}
// ══ الهويسات الجديدة وأحواض حوش المية (قطاع من قدام) ══
function basins(t, u, d) {
  var s = paper() + shape("M-300 1300 L-300 330 L940 330 L940 1300 Z", EARTH, true, 2.4), k = ease((u - 1.0) / (d - 1.6));
  var ch = [380, 600], lvC = lerp(420, 820, k);
  s += R(ch[0] - 20, 330, ch[1] - ch[0] + 40, 560, CONC, 2.4) + R(ch[0], 330, ch[1] - ch[0], 540, CONCL, 1.6) + water(ch[0], ch[1], lvC, 870, t);
  var B = [[40, 300, 460, 560], [40, 300, 600, 700], [40, 300, 740, 840]];
  B.forEach(function (q, i) {
    var kk = clamp(k * 3 - i), lv = lerp(q[3], q[2] + 12, kk);
    s += R(q[0] - 10, q[2] - 10, q[1] - q[0] + 20, q[3] - q[2] + 20, CONC, 2.4) + R(q[0], q[2], q[1] - q[0], q[3] - q[2], CONCL, 1.4) + water(q[0], q[1], lv, q[3], t);
    var py = q[2] + 40; s += R(q[1] + 10, py - 12, ch[0] - q[1] - 20, 24, "#9aa3a8", 2) + (kk > 0 && kk < 1 ? flow([[ch[0] - 10, py], [q[1] + 10, py]], t, 5, "#e9f5f9", 0.9, 5) : "");
    s += callout(ar(i + 1), q[0] + 30, q[2] + 30, 1);
  });
  s += ship(490, lvC, 0.95, t);
  return s;
}
// ══ برزخ بنما من فوق ══
var CANALP = [[470, 150], [440, 260], [380, 360], [330, 440], [300, 520], [300, 620], [320, 720], [360, 820], [390, 920]];
function isthmus(t, u) {
  var s = R(-600, -600, 1840, 2400, OCEAN, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>';
  var land = "M-600 180 C-200 140 200 220 640 120 L1240 100 L1240 900 C900 960 600 880 300 980 C0 1040 -300 900 -600 960 Z";
  s += '<path d="' + land + '" fill="' + LAND + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + land + '" fill="url(#hatch)"/>';
  s += '<path d="M240 420 C200 360 300 300 380 340 C460 380 470 460 420 520 C360 590 280 560 260 500 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<path d="' + smooth(CANALP) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + smooth(CANALP) + '" stroke="' + WATER + '" stroke-width="14" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 6; i++) { var p = (t * 0.05 + i / 6) % 1, q = along(CANALP, p); s += boatTop(q[0], q[1], heading(CANALP, p), 1.1, BOXC[i % 6]); }
  for (i = 0; i < 4; i++) { var p2 = (t * 0.04 + i / 4) % 1, q2 = along(CANALP, 1 - p2); s += boatTop(q2[0], q2[1], heading(CANALP, 1 - p2) + 180, 1.1, BOXC[(i + 3) % 6]); }
  s += T("الأطلنطي", 520, 70, 30, BLUE, 800) + T("الهادي", 300, 1010, 30, BLUE, 800);
  return s;
}
// ══ التاريخ: الحفر بالإيد ══
function digger(x, y, s, t, ph) { var a = Math.sin(t * 4 + ph) * 18, g = '<path d="M0 -40 L-10 0 M0 -40 L10 0" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' + R(-10, -86, 20, 48, "#8a7a5a", 2, 6) + circle(0, -100, 13, "#c9a27c", false, 2) + R(-17, -116, 34, 8, "#6a5a3a", 1.6, 3); g += '<g transform="rotate(' + f(a) + ' 0 -74)"><path d="M0 -74 L36 -30" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M36 -30 l18 6 l-6 14 l-18 -6 Z" fill="' + GREY + '" stroke="' + INK + '" stroke-width="1.6"/></g>'; return G(x, y, s, g); }
function mosquito(x, y, t, i) { var bx = x + Math.sin(t * 2 + i) * 30, by = y + Math.cos(t * 2.6 + i * 2) * 20, w = Math.abs(Math.sin(t * 40 + i)) * 10; return '<g transform="translate(' + f(bx) + ' ' + f(by) + ')"><ellipse rx="12" ry="4" fill="' + INK + '"/><ellipse cx="-2" cy="-6" rx="8" ry="' + f(2 + w * 0.4) + '" fill="#fff" opacity=".7" stroke="' + INK + '" stroke-width="1"/><path d="M10 0 l12 4 M-6 3 l-6 10 M0 3 l0 12 M6 3 l6 10" stroke="' + INK + '" stroke-width="1.4"/></g>'; }
function flagFR(x, y, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, line(0, 0, 0, -160, INK, 5) + R(0, -160, 40, 70, "#3f5f9a", 2) + R(40, -160, 40, 70, MILK, 2) + R(80, -160, 40, 70, "#c4533c", 2)); }
// ══ راجل بمايوه مقلّم قديم ══
function swimMan(x, y, s, t) {
  var g = "";
  g += '<path d="M-14 -130 L-18 -10 M14 -130 L18 -10" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-14 -130 L-18 -10 M14 -130 L18 -10" stroke="' + SKIN + '" stroke-width="16" stroke-linecap="round"/>';
  g += clipD("M-36 -280 L36 -280 L38 -120 L-38 -120 Z", R(-40, -290, 80, 180, MILK, 0) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R(-40, -284 + i * 22, 80, 11, "#3f5f9a", 0); }).join("")) + shape("M-36 -280 L36 -280 L38 -120 L-38 -120 Z", "none", false, 2.4);
  var a = Math.sin(t * 3) * 8;
  g += '<path d="M-36 -270 L-62 ' + f(-190 + a) + ' M36 -270 L62 ' + f(-190 - a) + '" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M-36 -270 L-62 ' + f(-190 + a) + ' M36 -270 L62 ' + f(-190 - a) + '" stroke="' + SKIN + '" stroke-width="14" stroke-linecap="round"/>';
  g += R(-10, -300, 20, 24, SKIN, 2) + circle(0, -330, 34, SKIN, false, 2.4) + '<path d="M-34 -338 C-30 -378 30 -378 34 -338 C20 -352 -20 -352 -34 -338 Z" fill="#6a4a2a" stroke="' + INK + '" stroke-width="1.8"/>';
  g += circle(-12, -332, 3.4, INK, false, 0) + circle(12, -332, 3.4, INK, false, 0) + '<path d="M-10 -314 q10 8 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}
function swimmer(x, y, t) { var a = t * 5, g = ""; g += '<path d="M-60 6 Q-30 -4 0 2" stroke="' + SKIN + '" stroke-width="14" stroke-linecap="round" fill="none"/>'; g += '<g transform="rotate(' + f((a * 57) % 360) + ' 4 -2)"><path d="M4 -2 L4 -44" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/><path d="M4 -2 L4 -44" stroke="' + SKIN + '" stroke-width="10" stroke-linecap="round"/></g>'; g += circle(20, -6, 13, SKIN, false, 2) + '<path d="M8 -12 C10 -24 32 -24 33 -10" fill="#6a4a2a" stroke="' + INK + '" stroke-width="1.6"/>'; for (var i = 0; i < 3; i++) { var p = (t * 2 + i / 3) % 1; g += circle(-40 - p * 40, -4 - Math.sin(p * 3.14) * 16, 4 * (1 - p) + 1, "#e9f5f9", false, 1); } return G(x, y, 1, g); }
function coin(x, y, k, t) { k = pop(k); if (k <= 0) return ""; var sx = Math.abs(Math.cos(t * 2)); return G(x, y, k, '<g transform="scale(' + f(0.3 + 0.7 * sx) + ' 1)">' + circle(0, 0, 70, "#e0b64a", false, 3.4) + circle(0, 0, 56, "#ecc960", false, 2) + T("36¢", 0, 18, 46, INK, 900) + '</g>'); }
function scaleBig(x, y, t, k) { var a = lerp(-80, 40, ease(k)) + Math.sin(t * 6) * 2; return R(x - 160, y, 320, 40, GREY, 2.6, 6) + R(x - 30, y + 40, 60, 90, GREY, 2.4) + circle(x, y + 210, 90, MILK, false, 3) + T("كجم", x, y + 270, 22, INK, 700) + '<g transform="rotate(' + f(a) + ' ' + f(x) + ' ' + f(y + 210) + ')">' + line(x, y + 210, x, y + 140, ORANGE, 5) + '</g>' + circle(x, y + 210, 7, INK, false, 0); }

// ══════════ المشاهد ══════════
var SS = 0.85;   // حجم المركب جوه القطاع
function ph(u, d, a, b) { return ease((u / d - a) / (b - a)); }
function seg2(k, a, b) { return lerp(a, b, k); }
function big(text, x, y, k, sz, col) { return tag(text, x, y, k, col || INK, sz || 70); }

shot(0, camMove([930, 560, 0.28], [860, 400, 0.6]), function (u, d, t) {
  var o = { ships: [[860, 420, SS], [-260, 800, SS], [2080, 800, SS]] };
  var s = canal(t, o);
  s += op(ease((u - 0.6) / 0.6), dashPath([[-150, 780], [-20, 760], [100, 690], [330, 560], [560, 440], [760, 420]], ease((u - 0.6) / 1.6), ORANGE, 9) + dashPath([[960, 420], [1180, 440], [1400, 560], [1620, 680], [1860, 780], [2000, 790]], ease((u - 1.8) / 1.6), ORANGE, 9));
  s += G(860, 200, 2.0, qMark(0, 0, (u - 2.6) / 0.4, t));
  return s;
});
shot(1, camMove([330, 560, 1.0], [370, 600, 1.1]), function (u, d, t) {
  var s = mapAm(t) + ring(405, 622, 40, t, ease((u - 0.2) / 0.8));
  s += tag("بنما", 300, 690, (u - 0.3) / 0.4, ORANGE, 30);
  s += T("أمريكا الشمالية", 330, 320, 30, INK, 800) .replace("<text", '<text opacity="' + f(clamp((u - 1.6) / 0.5)) + '"');
  s += T("أمريكا الجنوبية", 505, 800, 26, INK, 800).replace("<text", '<text opacity="' + f(clamp((u - 2.6) / 0.5)) + '"');
  s += tag("المحيط الأطلنطي", 540, 600, (u - 3.8) / 0.4, BLUE, 22);
  s += tag("المحيط الهادي", 190, 720, (u - 4.8) / 0.4, BLUE, 22);
  return s;
});
shot(2, camMove([360, 600, 1.0], [370, 620, 0.92]), function (u, d, t) {
  var k = ease((u - 0.6) / (d - 1.0)), q = along(ROUTE_LONG, k);
  var s = mapAm(t) + dotCity(540, 335, "نيويورك", (u - 0.2) / 0.4, true) + dotCity(112, 312, "سان فرانسيسكو", (u - 1.0) / 0.4, true);
  s += dashPath(ROUTE_LONG, k, ORANGE, 6) + boatTop(q[0], q[1], heading(ROUTE_LONG, k), 1.4);
  s += tag("لفة طويلة!", 470, 960, (u - 3.2) / 0.4, ORANGE, 24);
  return s;
});
shot(3, camMove([360, 560, 1.0], [400, 580, 1.15]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.8), q = along(ROUTE_SHORT, k);
  var s = mapAm(t) + op(0.35, dashPath(ROUTE_LONG, 1, GREY, 5)) + dotCity(540, 335, "نيويورك", 1, true) + dotCity(112, 312, "سان فرانسيسكو", 1, true);
  s += dashPath(ROUTE_SHORT, k, OLIVE, 7) + boatTop(q[0], q[1], heading(ROUTE_SHORT, k), 1.4);
  s += nb("٨٠ كم", 300, 690, (u - 0.9) / 0.4, 22);
  s += tag("وفّرت ١٣٬٠٠٠ كم", 470, 900, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
shot(4, camMove([920, 620, 0.29], [900, 560, 0.33]), function (u, d, t) {
  var s = canal(t, { ships: [[-300 + u * 25, 800, SS]] });
  s += label(860, 200, 860, -260, "جبال", OLIVE, ease((u - 1.6) / 0.7), 110);
  s += label(860, 470, 860, 1300, "بحيرة", BLUE, ease((u - 2.9) / 0.7), 110);
  s += big("الأطلنطي", -250, 1150, (u - 0.2) / 0.4, 54, BLUE) + big("الهادي", 2150, 1150, (u - 0.4) / 0.4, 54, BLUE);
  s += op(ease((u - 1.0) / 0.5), arrow(-120, 760, -120, 440, ORANGE, 14, ease((u - 1.0) / 0.8)));
  return s;
});
shot(5, camMove([0, 650, 1.05], [0, 620, 1.15]), function (u, d, t) {
  var s = canal(t, { ships: [[-150, 800, SS]] });
  s += op(ease(u / 0.4), arrow(-150, 690, -150, 430, ORANGE, 8, ease(u / 0.9)));
  s += qMark(80, 330, (u - 0.2) / 0.4, t);
  return s;
});
shot(6, camMove([60, 690, 1.0], [116, 700, 1.3]), function (u, d, t) {
  var s = canal(t, { ships: [[-190, 800, SS]] });
  s += ring(116, 740, 130, t, ease((u - 0.5) / 0.9));
  s += label(116, 720, 116, 420, "الهويس", BLUE, ease((u - 0.6) / 0.7), 30);
  s += label(8, 700, -60, 480, "بوابة", OLIVE, ease((u - 2.9) / 0.6), 26) + label(224, 700, 245, 470, "بوابة", OLIVE, ease((u - 3.3) / 0.6), 26);
  return s;
});
shot(7, camMove([40, 700, 1.15], [116, 700, 1.25]), function (u, d, t) {
  var x = lerp(-190, 116, ease(u / 1.7)), g0 = 1 - ease((u - 1.8) / 0.7);
  var s = canal(t, { g: [g0], ships: [[x, 800, SS]] });
  s += op(ease((u - 1.8) / 0.3), arrow(-60, 560, 0, 600, ORANGE, 6, ease((u - 1.8) / 0.5)));
  return s;
});
shot(8, camMove([380, 760, 0.95], [360, 780, 1.0]), function (u, d, t) {
  var k = ease(u / 0.8), lv = lerp(800, 790, ease(u / d));
  var s = canal(t, { lv: { C1: lv }, culv: { to: "C1", k: k }, ships: [[116, lv, SS]] });
  s += label(700, 450, 560, 300, "البحيرة", BLUE, ease((u - 0.8) / 0.6), 26);
  s += label(420, FL + 42, 420, 1150, "أنابيب ضخمة", OLIVE, ease((u - 2.2) / 0.6), 28);
  return s;
});
shot(9, camMove([116, 700, 1.25], [116, 640, 1.3]), function (u, d, t) {
  var lv = lerp(790, 673, ease(u / (d - 0.4)));
  var s = canal(t, { lv: { C1: lv }, culv: { to: "C1", k: 1 }, ships: [[116, lv, SS]] });
  s += clock(-40, 360, 50, t, (u - 0.6) / 0.4, "١٠ دقايق");
  s += inset(225, 360, 100, G(0, 0, 0.66, bathtub(t, (u - 2.8) / 1.8)), (u - 2.6) / 0.4);
  s += op(ease((u - 1) / 0.5), arrow(200, 780, 200, 640, ORANGE, 6, ease((u - 1) / 1)));
  return s;
});
shot(10, camMove([200, 680, 1.1], [300, 650, 1.1]), function (u, d, t) {
  var g1 = ease((u - 0.4) / 1.0), x = lerp(116, 332, ease((u - 1.6) / 2.6));
  var s = canal(t, { lv: { C1: 673 }, g: [0, g1], ships: [[x, 673, SS]] });
  s += ring(224, 600, 70, t, ease((u - 0.2) / 0.6) * (1 - ease((u - 1.6) / 0.4)));
  return s;
});
shot(11, camMove([320, 600, 0.68], [320, 570, 0.68]), function (u, d, t) {
  var p = u / d, lv2 = lerp(673, 547, ease(p / 0.25)), g2 = ease((p - 0.25) / 0.07), lv3 = lerp(547, 420, ease((p - 0.45) / 0.25)), g3 = ease((p - 0.7) / 0.07);
  var x = p < 0.45 ? lerp(332, 548, ease((p - 0.32) / 0.13)) : lerp(548, 760, ease((p - 0.77) / 0.18));
  var y = x < 440 ? lv2 : x < 656 ? lv3 : 420;
  var s = canal(t, { lv: { C1: 673, C2: lv2, C3: lv3 }, g: [0, 1 - ease(p / 0.1), g2, g3], culv: { to: p < 0.45 ? "C2" : "C3", k: 1 }, ships: [[x, y, SS]] });
  s += [0, 1, 2].map(function (i) { return callout(ar(i + 1), 116 + i * 216, 480 - i * 30, (u - 0.2 - i * 1.4) / 0.3); }).join("");
  s += R(-300, 800, 290, 200, EARTH, 2.4) + op(ease((u - 3.6) / 0.6), building(-140, 800, 84, 8, 47.5));
  s += ruler(-35, 800, 420, "٢٦ م", (u - 2.2) / 1.6);
  return s;
});
shot(12, camMove([850, 480, 1.0], [900, 480, 1.05]), function (u, d, t) {
  var x = lerp(720, 1000, u / d);
  var s = canal(t, { ships: [[x, 420, SS]], lv: { C3: 420 } });
  s += label(980, 540, 980, 760, "بحيرة جاتون", BLUE, ease((u - 0.8) / 0.6), 30);
  s += inset(770, 240, 120, damInset(t, (u - 2.4) / 1.6), (u - 2.2) / 0.4);
  return s;
});
shot(13, camMove([1150, 620, 0.62], [1700, 640, 0.62]), function (u, d, t) {
  var p = u / d, pm = lerp(420, 560, ease(p / 0.2)), m1 = lerp(560, 680, ease((p - 0.53) / 0.15)), m2 = lerp(680, 800, ease((p - 0.8) / 0.12));
  var g5 = ease((p - 0.2) / 0.06) * (1 - ease((p - 0.4) / 0.04)), g6 = ease((p - 0.38) / 0.04) * (1 - ease((p - 0.5) / 0.03)), g7 = ease((p - 0.68) / 0.04) * (1 - ease((p - 0.79) / 0.02)), g8 = ease((p - 0.92) / 0.03);
  var x = p < 0.26 ? 1180 : p < 0.5 ? lerp(1180, 1396, ease((p - 0.26) / 0.12)) + lerp(0, 216, ease((p - 0.4) / 0.1)) : p < 0.72 ? 1612 : p < 0.94 ? lerp(1612, 1828, ease((p - 0.72) / 0.08)) : lerp(1828, 2060, ease((p - 0.94) / 0.06));
  var y = x < 1288 ? pm : x < 1504 ? 560 : x < 1720 ? m1 : x < 1936 ? m2 : 800;
  var s = canal(t, { lv: { PM: pm, M1: m1, M2: m2 }, g: [0, 0, 0, 0, 0, g5, g6, g7, g8], ships: [[x, y, SS]] });
  s += op(ease((u - 0.2) / 0.4), arrow(1180, 300, 1180, 380, ORANGE, 8, 1)) + op(ease((p - 0.55) / 0.05), arrow(1612, 420, 1612, 500, ORANGE, 8, 1)) + op(ease((p - 0.8) / 0.05), arrow(1828, 540, 1828, 620, ORANGE, 8, 1));
  s += big("المحيط الهادي", 2080, 1060, (p - 0.9) / 0.05, 40, BLUE);
  return s;
});
shot(14, camMove([380, 700, 0.9], [400, 720, 0.95]), function (u, d, t) {
  var lv = lerp(673, 600, ease(u / d));
  var s = canal(t, { lv: { C1: 800, C2: lv }, culv: { to: "C2", k: 1 }, ships: [[332, lv, SS]] });
  s += pump(160, 330, 1.2) + crossMark(160, 330, 1.6, (u - 1.0) / 0.4);
  s += [0, 1, 2].map(function (i) { var p = (t * 0.8 + i / 3) % 1; return op(Math.sin(p * 3.14), arrow(790, 620 + p * 200, 790, 680 + p * 200, ORANGE, 7, 1)); }).join("");
  s += tag("الجاذبية بس", 520, 300, (u - 3.0) / 0.4, OLIVE, 30);
  return s;
});
shot(15, camMove([1880, 760, 1.1], [1900, 780, 1.15]), function (u, d, t) {
  var lv = lerp(680, 800, ease(u / d)), P = [[1828, FL - 4], [1828, FL + 42], [2060, FL + 42], [2060, 940]];
  var s = canal(t, { lv: { M2: lv, M1: 560 } });
  s += tube(P, 26, "#9aa3a8") + tube(P, 16, WATERD) + flow(P, t, 10, "#e9f5f9", 0.6, 5);
  for (var i = 0; i < 5; i++) { var q = (t * 0.9 + i / 5) % 1; s += op(1 - q, dropS(2060 + (i - 2) * 30, 900 - q * 60, 0.5 + q * 0.4, WATER)); }
  s += tag("٢٠٠ مليون لتر", 1890, 420, (u - 2.4) / 0.4, ORANGE, 30);
  s += label(1828, 760, 1820, 560, "مية حلوة", BLUE, ease((u - 3.4) / 0.5), 24);
  return s;
});
shot(16, camMove([320, 540, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var s = topView(t, u);
  s += label(100, 300 - u * 30, 200, 110, "البغال", OLIVE, ease((u - 2.8) / 0.6), 30);
  s += label(320, 600, 320, 900, "مركب", BLUE, ease((u - 0.3) / 0.6), 26);
  s += tag("حبال", 215, 560, (u - 4.4) / 0.4, ORANGE, 24);
  return s;
});
shot(17, camMove([320, 560, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = frontSec(t), k = ease((u - 0.3) / 0.8);
  s += op(k, arrow(320, 965, 120, 965, ORANGE, 5, 1) + arrow(320, 965, 520, 965, ORANGE, 5, 1)) + nb("٣٣ متر", 320, 1010, (u - 0.8) / 0.4, 20);
  var zi = '<g transform="scale(3) translate(-126 -700)">' + R(80, 600, 40, 300, CONC, 2.4) + water(120, 140, 600, 800, t) + R(126, 600, 30, 200, HULLR, 2) + '</g>';
  s += inset(440, 220, 120, zi + arrow(-20, 0, -40, 0, INK, 3, 1), (u - 2.6) / 0.4) + nb("نص متر!", 440, 370, (u - 3.0) / 0.4, 20);
  s += ring(126, 700, 30, t, ease((u - 2.4) / 0.5));
  return s;
});
shot(18, camMove([320, 600, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = basins(t, u, d);
  s += tag("٢٠١٦", 320, 200, (u - 0.3) / 0.4, BLUE, 32);
  s += label(170, 650, 170, 960, "أحواض", OLIVE, ease((u - 2.6) / 0.6), 28);
  s += tag("٦٠٪ بترجع تاني", 420, 290, (u - 4.6) / 0.4, OLIVE, 26);
  return s;
});
shot(19, camMove([340, 560, 1.0], [340, 540, 1.05]), function (u, d, t) {
  var s = isthmus(t, u);
  s += clock(520, 560, 56, t, (u - 0.5) / 0.4, "من ٨ لـ١٠ ساعات");
  s += tag("١٤٬٠٠٠ مركب في السنة", 330, 870, (u - 3.0) / 0.4, ORANGE, 24);
  return s;
});
shot(20, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, SEPIA, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".5"/>';
  s += shape("M-300 1300 L-300 640 L140 640 L220 820 L420 820 L500 640 L940 640 L940 1300 Z", "#c9ad7e", true, 2.4);
  s += digger(120, 640, 1, t, 0) + digger(260, 820, 1, t, 1.3) + digger(380, 820, 1, t, 2.1) + digger(540, 640, 1, t, 0.7);
  s += tag("١٩١٤", 320, 220, (u - 0.4) / 0.4, BLUE, 40);
  s += flagFR(70, 520, (u - 2.0) / 0.4) + crossMark(130, 400, 1.2, (u - 2.8) / 0.4);
  for (var i = 0; i < 7; i++) s += op(ease((u - 3.4) / 0.6), mosquito(200 + hash(i) * 380, 380 + hash(i + 5) * 240, t, i));
  s += tag("+٢٠٬٠٠٠ عامل", 400, 960, (u - 4.6) / 0.4, ORANGE, 28);
  return s;
});
shot(21, camMove([116, 760, 1.4], [116, 740, 1.5]), function (u, d, t) {
  var lv = 720, s = canal(t, { lv: { C1: lv } });
  s += swimmer(lerp(40, 190, u / d), lv + 4, t);
  s += label(lerp(60, 210, u / d), lv - 10, 50, 610, "ريتشارد هاليبرتون", INK, ease((u - 1.8) / 0.6), 20);
  s += tag("١٩٢٨", 116, 470, (u - 5.2) / 0.4, BLUE, 30);
  s += tag("عوم!", 50, 900, (u - 4.2) / 0.4, ORANGE, 24);
  return s;
});
shot(22, camMove([320, 560, 1.0], [330, 540, 1.06]), function (u, d, t) {
  var s = paper() + scaleBig(260, 700, t, u / 1.6) + swimMan(260, 700, 0.95, t);
  s += tag("بوزنه", 160, 260, (u - 0.8) / 0.4, OLIVE, 26);
  s += coin(500, 300, (u - 2.8) / 0.4, t) + nb("٣٦ سنت بس", 500, 440, (u - 3.4) / 0.4, 22);
  return s;
});
