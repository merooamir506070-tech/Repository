// ══ رسومات فيديو «أوعى تتبول وإنت واقف» ══ من غير أي منظر مكشوف: الراجل لابس دايمًا، والخيط بييجي من بره الكادر
function cue(i, word) { var l = LN[i], w = l.text.split(" "); for (var k = 0; k < w.length; k++) if (w[k].indexOf(word) === 0) return l.w[k] - l.start; throw new Error("cue " + i + " " + word); }
function nk(u, i, w, d) { return (u - cue(i, w) + 0.1) / (d || 0.35); }
FY = 930; var MS = 2.6;
var WALLC = "#e9e1cc", TILEC = "#dfe8e6", FLOORT = "#d9cdb3", CERA = "#f7f6f1", CERAD = "#d3d3cb", WATER = "#8fc3dc", WATERL = "#d3eaf3", PEE = "#e9c83f", PEED = "#a88a1c", OKG = "#6b8f3c", BODYC = "#f2d6c2", BLADW = "#e8a9a0", PROST = "#c98a5a", MUSC = "#c4532c", MUSCR = "#e3a48f", BONEC = "#f1e9d4", NIGHT = "#1d2a48";
// اسم جزء: نقطة وخط، والكلام متوسّط عند (lx, ly)
function lb(px, py, lx, ly, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var z = sz * 1.45, up = ly < py; return line(px, py, lerp(px, lx, k), lerp(py, ly + (up ? 10 : -z * 0.85), k), INK, 2) + circle(px, py, 5, col, false, 1.4) + op((k - 0.5) * 2, '<g stroke="#f8f2e4" stroke-width="7" stroke-linejoin="round" paint-order="stroke">' + T(text, lx, ly, z, col, 800) + '</g>'); }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function nightVeil(k) { return op(k, '<rect x="-600" y="-600" width="1840" height="2300" fill="' + NIGHT + '" opacity=".42"/>'); }

// ── الراجل من الجنب ──
function legIK(P, A, A2) {
  var o = {}; for (var k in P) o[k] = P[k];
  function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, al = Math.acos(clamp((LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d))) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; }
  var a = one(A), b = one(A2 || [A[0] - 4, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o;
}
var HIPW = FY - 130, HIPS = FY - 250;
var PSIT = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 16 - HIPW) / MS]);
var PPEE = { tr: -90, th1: 90, sh1: 90, th2: 84, sh2: 92, ua1: 92, fa1: 62, ua2: 84, fa2: 58, hd: 16 };
function man(x, y, P, o) { o = o || {}; o.who = o.who || "zizo"; return person(x, y, o.s || MS, P, o); }

// ── الراجل من ضهره (y = الأرض) ──
function manBack(x, y, s, t) {
  var g = "", b = Math.sin(t * 2) * 1.5;
  [[-1], [1]].forEach(function (q) { var m = q[0];
    g += shape("M" + 4 * m + " -210 L" + 50 * m + " -214 C" + 54 * m + " -140 " + 46 * m + " -60 " + 44 * m + " -14 L" + 14 * m + " -14 C" + 12 * m + " -80 " + 8 * m + " -140 " + 4 * m + " -186 Z", PANTS, true, 2.6);
    g += shape("M" + 10 * m + " -16 C" + 8 * m + " 2 " + 14 * m + " 8 " + 30 * m + " 8 C" + 48 * m + " 8 " + 50 * m + " 0 " + 46 * m + " -16 Z", "#2b2a2a", false, 2.2); });
  g += P_("M0 -186 L0 -214", INK, 2) + P_("M-34 -196 h20 v14 h-20 Z M14 -196 h20 v14 h-20 Z", "#2c3644", 1.6);
  var u = "";
  [[-1], [1]].forEach(function (q) { var m = q[0], d = "M" + 56 * m + " -372 C" + 82 * m + " -330 " + 84 * m + " -290 " + 74 * m + " -262 C" + 66 * m + " -244 " + 52 * m + " -236 " + 40 * m + " -232"; u += P_(d, INK, 31) + P_(d, "#44698c", 26); });
  u += shape("M-52 -212 C-54 -270 -62 -320 -64 -368 C-60 -392 -34 -398 -14 -402 L14 -402 C34 -398 60 -392 64 -368 C62 -320 54 -270 52 -212 Z", SHIRT, true, 2.6) + R(-52, -222, 104, 13, "#3a2a20", 2, 2) + P_("M-30 -366 C-12 -356 12 -356 30 -366 M0 -350 V-236", "#35546f", 2);
  u += R(-13, -422, 26, 26, SKINB, 2, 4) + P_("M-20 -400 Q0 -390 20 -400", "#35546f", 7) + circle(-37, -452, 8, SKINB, false, 2) + circle(37, -452, 8, SKINB, false, 2);
  u += shape("M-34 -436 C-42 -478 -28 -504 0 -504 C28 -504 42 -478 34 -436 C24 -418 -24 -418 -34 -436 Z", HAIRC, true, 2.4) + P_("M-14 -492 Q-22 -470 -18 -446 M6 -494 Q10 -470 6 -440 M22 -484 Q26 -466 22 -446", "#57493d", 2);
  return G(x, y, s, g + G(0, b, 1, u));
}
// ── القاعدة من قدام (y = الأرض) ──
function toiletF(x, y, s) {
  return G(x, y, s, R(-74, -330, 148, 140, CERA, 2.6, 10) + R(-82, -344, 164, 18, CERA, 2.4, 6) + R(-14, -354, 28, 11, "#b9bcc0", 2, 4) + shape("M-66 -130 C-70 -230 -40 -252 0 -252 C40 -252 70 -230 66 -130 Z", "#fbfaf5", true, 2.4) + shape("M-46 0 L46 0 C44 -40 66 -70 72 -118 L-72 -118 C-66 -70 -44 -40 -46 0 Z", CERA, false, 2.6) + E(0, -122, 76, 26, "#f1efe7", 2.6) + E(0, -122, 52, 15, "#c9ccc6", 2) + E(0, -118, 40, 9, WATER, 0));
}

// ── الحمام من الجنب ──  o: win (شباك)، night (0..1)، towel
function bath(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0), n = o.night || 0;
  for (var y = FY - 468; y < FY; y += 52) for (var x = -600; x < 1240; x += 52) s += R(x, y, 52, 52, ((x / 52 | 0) + ((y - FY) / 52 | 0)) % 5 ? TILEC : "#cfdedb", 0.8);
  s += R(-600, FY - 482, 1840, 16, "#7fa39c", 2);
  if (o.win !== 0) { s += R(400, 210, 160, 150, n ? "#24345a" : "#cfe3ea", 2.8, 4); if (n) s += circle(452, 262, 22, "#f4e9b8", false, 0) + circle(462, 256, 19, "#24345a", false, 0) + [[520, 240], [536, 300], [430, 330], [500, 330]].map(function (q, i) { return op(0.5 + 0.5 * Math.sin(t * 3 + i * 2), circle(q[0], q[1], 3, "#fff", false, 0)); }).join(""); else s += op(0.8, E(450 + 14 * Math.sin(t * 0.6), 270, 34, 14, "#fff", 0)); s += line(480, 210, 480, 360, INK, 2.4) + line(400, 285, 560, 285, INK, 2.4) + R(390, 360, 180, 14, CERAD, 2.2, 3); }
  s += R(-600, FY, 1840, 800, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  for (var i = -10; i < 26; i++) s += line(i * 80, FY, i * 80 - 60, FY + 200, INK, 1, ' opacity=".22"');
  return s;
}
function toiletW(x, y) {   // من الجنب، وشها لليمين
  var s = R(x - 126, y - 300, 72, 160, CERA, 2.6, 8) + R(x - 134, y - 314, 88, 18, CERA, 2.4, 6) + R(x - 108, y - 324, 28, 11, "#b9bcc0", 2, 3);
  s += shape("M" + f(x - 60) + " " + f(y) + " L" + f(x + 34) + " " + f(y) + " C" + f(x + 36) + " " + f(y - 40) + " " + f(x + 80) + " " + f(y - 60) + " " + f(x + 84) + " " + f(y - 104) + " L" + f(x - 72) + " " + f(y - 104) + " C" + f(x - 70) + " " + f(y - 70) + " " + f(x - 52) + " " + f(y - 40) + " " + f(x - 60) + " " + f(y) + " Z", CERA, false, 2.6);
  s += P_("M" + f(x - 40) + " " + f(y - 20) + " C" + f(x - 30) + " " + f(y - 60) + " " + f(x + 40) + " " + f(y - 70) + " " + f(x + 60) + " " + f(y - 94), CERAD, 3);
  return s + R(x - 78, y - 118, 170, 14, "#fbfaf5", 2.4, 7) + R(x - 84, y - 126, 22, 10, "#b9bcc0", 1.6, 3);
}
function lidUp(x, y) { return G(x - 66, y - 118, 1, R(-10, -128, 14, 130, "#fbfaf5", 2.4, 6), -7); }

// ── قطاع القاعدة من الجنب (محلي: الأرض y=0، الحرف y=-220) ──
var RIMY = -220, WY = -128;
function toiletSec(x, y, s, t, o) {
  o = o || {}; var g = "", CAV = "M-78 -214 C-74 -160 -58 -112 -30 -84 C-6 -62 40 -62 66 -90 C100 -124 144 -166 152 -214 Z";
  g += shape("M-164 0 L74 0 C78 -60 168 -110 178 -220 L-164 -220 Z", "#fbfaf4", false, 3) + '<path d="M-164 0 L74 0 C78 -60 168 -110 178 -220 L-164 -220 Z" fill="url(#hatch)"/>';
  var TR = [[4, -74], [-34, -48], [-74, -62], [-92, -112], [-116, -118], [-130, -70], [-132, 10]];
  g += tube(TR, 26, "#e8ecea") + P_(smooth(TR.slice(0, 4)), WATER, 22);
  g += shape(CAV, "#e6ebe8", false, 2.6);
  var wv = "M-90 " + WY + " " + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return "Q" + f(-70 + i * 40) + " " + f(WY + (i % 2 ? 4 : -4) * Math.sin(t * 6 + (o.calm ? 0 : i))) + " " + f(-50 + i * 40) + " " + WY; }).join(" ") + " L200 0 L-90 0 Z";
  g += clipD(CAV, '<path d="' + wv + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.6"/>' + P_("M-30 -104 h40 M30 -96 h30", "#fff", 2.4, ' opacity=".7"'));
  g += shape(CAV, "none", false, 2.6) + R(-90, -236, 34, 18, "#fff", 2.6, 8) + R(146, -236, 40, 18, "#fff", 2.6, 8) + R(-104, -372, 20, 146, "#fff", 2.6, 8);
  return G(x, y, s, g);
}
// خيط: P نقط المسار، cut = لحد فين متماسك (0..1)، بعده نقط ماشية
function stream(P, t, cut, k, r) {
  k = k == null ? 1 : k; r = r || 8; var A = [], i, n = 26, s = ""; for (i = 0; i <= n; i++) A.push(along(P, Math.min(cut, k) * i / n)); 
  var w = r * 1.5; s += P_(poly(A), INK, w + 3.4) + P_(poly(A), PEE, w) + P_(poly(A), "#fff3b0", w * 0.3, ' stroke-dasharray="22 34" stroke-dashoffset="' + f(-t * 260) + '"');
  if (k > cut) for (i = 0; i < 9; i++) { var p = cut + ((t * 1.5 + i / 9) % 1) * (1 - cut); if (p > k) continue; var q = along(P, p), j = (hash(i * 3) - 0.5) * 26 * (p - cut); s += E(q[0] + j, q[1], r * (0.72 + 0.35 * hash(i)), r * (0.85 + 0.4 * hash(i)), PEE, 1.8); }
  return s;
}
// رش: نقط بتتنطط من نقطة الخبطة
function splash(x, y, t, n, k, pw, r, up) {
  if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var p = (t * (0.9 + 0.5 * hash(i)) + hash(i + 40)) % 1, a = -Math.PI / 2 + (hash(i * 7 + 3) - 0.5) * 2.3, v = pw * (0.6 + 0.8 * hash(i * 5)); s += op(k * (p > 0.85 ? (1 - p) / 0.15 : 1), circle(x + Math.cos(a) * v * p, y + Math.sin(a) * v * (up || 1.5) * p + v * 1.7 * p * p, (r || 5) * (0.5 + 0.7 * hash(i * 11)), PEE, false, 1.3)); }
  return s;
}
function dotsAt(L_, k, t, r) { var s = ""; L_.forEach(function (q, i) { var kk = clamp(k * L_.length - i); if (kk > 0) s += circle(q[0], q[1], (r || 5) * (0.6 + 0.6 * hash(i + 9)) * kk * (1 + 0.12 * Math.sin(t * 5 + i)), PEE, false, 1.4); }); return s; }
function vRuler(x, y1, y2, col, k) { k = clamp(k); if (k <= 0) return ""; var ye = lerp(y1, y2, k), s = line(x, y1, x, ye, col, 7) + line(x - 18, y1, x + 18, y1, col, 6) + line(x - 18, ye, x + 18, ye, col, 6); return s; }
function warn(x, y, s, t) { return G(x, y, s * (1 + 0.05 * Math.sin(t * 6)), '<path d="M0 -62 L62 46 L-62 46 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/><path d="M0 -62 L62 46 L-62 46 Z" fill="#f2c14e" stroke="#f2c14e" stroke-width="8" stroke-linejoin="round"/>' + R(-7, -34, 14, 46, INK, 0, 6) + circle(0, 28, 8, INK, false, 0)); }
function magni(x, y, r, inner, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, P_("M" + f(-r * 0.72) + " " + f(r * 0.72) + " L" + f(-r * 1.1) + " " + f(r * 1.45), INK, 26) + P_("M" + f(-r * 0.74) + " " + f(r * 0.74) + " L" + f(-r * 1.1) + " " + f(r * 1.45), "#9a6a3e", 19) + inset(0, 0, r, inner) + circle(0, 0, r, "none", false, 10) + '<circle r="' + r + '" fill="none" stroke="#c9ccd0" stroke-width="5"/>'); }

// ── قطاع الحوض من الجنب (القدام يمين): مثانة وبروستاتا ومجرى وعضلات ──
// o: fill (0..1)، big (تضخم 0..1)، flow (0..1)، relax (0..1)، lab:{bl,pr,ur,mu}
var BODYP = "M-210 -300 L-190 -300 C-206 -190 -214 -80 -180 30 C-160 110 -110 170 -50 214 L30 220 C90 214 140 196 176 168 C204 140 216 90 218 20 L212 -300 Z";
function pelM(x, y, s, t, o) {
  o = o || {}; var fl = o.fill == null ? 0.7 : o.fill, big = o.big || 0, rx = o.relax || 0, g = shape(BODYP, BODYC, false, 3) + '<path d="' + BODYP + '" fill="url(#hatch)" opacity=".35"/>', inn = "";
  // عمود فقري وعجز
  [[-158, -270], [-160, -214], [-158, -158]].forEach(function (q) { inn += R(q[0] - 24, q[1] - 22, 50, 44, BONEC, 2.2, 9); });
  inn += shape("M-184 -128 C-150 -140 -128 -128 -126 -110 C-128 -50 -112 0 -78 44 C-66 62 -82 70 -96 58 C-150 10 -178 -50 -184 -128 Z", BONEC, true, 2.4);
  // مستقيم
  var RC = [[-70, -300], [-96, -190], [-100, -90], [-74, 0], [-46, 70], [-56, 130], [-84, 190]]; inn += tube(RC, 38, "#dca093") + P_(smooth(RC), "#f0cbbf", 14);
  // عضمة العانة
  inn += G(156, 66, 1, E(0, 0, 27, 46, BONEC, 2.6) + '<ellipse rx="27" ry="46" fill="url(#hatch)"/>', -24);
  // المجرى
  var bw = 34 + 14 * big, bh = 30 + 16 * big, py = 78, UR = [[34, 34], [34, 80], [38, 122], [56, 156], [96, 162], [134, 150], [180, 160]], uw = lerp(13, 3.5, big);
  inn += P_(smooth(UR.slice(2)), INK, 25) + P_(smooth(UR.slice(2)), "#efc3b6", 21) + P_(smooth(UR.slice(2)), "#fbeee6", 11);
  // عضلات قاع الحوض
  var sg = 16 * rx, MU = "M-84 74 C-50 " + f(118 + sg) + " -14 " + f(122 + sg) + " 14 " + f(124 + sg) + " M58 " + f(124 + sg) + " C92 " + f(124 + sg) + " 124 " + f(112 + sg * 0.6) + " 140 98", mw = 19 - 5 * rx;
  if (o.lab && o.lab.mu) inn += op(0.5 + 0.3 * Math.sin(t * 5), P_(MU, "#ffb27a", mw + 18));
  inn += P_(MU, INK, mw + 4) + P_(MU, rx > 0.5 ? MUSCR : MUSC, mw) + P_(MU, "#fff", 1.6, ' stroke-dasharray="3 9" opacity=".7"');
  // المثانة: بتكبر وتصغر، قاعها ثابت عند 38
  var h = lerp(66, 178, fl), w = lerp(56, 88, Math.sqrt(fl)), cx = 34, tb = 42, wob = 2 * Math.sin(t * 2.2), bd = function (e) { return "M" + f(cx) + " " + f(tb - e) + " C" + f(cx - w * 0.7 + e) + " " + f(tb - 12 - e) + " " + f(cx - w + e) + " " + f(tb - h * 0.35) + " " + f(cx - w + e) + " " + f(tb - h * 0.6) + " C" + f(cx - w + e) + " " + f(tb - h - wob + e) + " " + f(cx + w - e) + " " + f(tb - h - wob + e) + " " + f(cx + w - e) + " " + f(tb - h * 0.6) + " C" + f(cx + w - e) + " " + f(tb - h * 0.35) + " " + f(cx + w * 0.7 - e) + " " + f(tb - 12 - e) + " " + f(cx) + " " + f(tb - e) + " Z"; };
  inn += shape(bd(0), BLADW, true, 2.8) + shape(bd(11), "#fbe9df", false, 1.6);
  var top = tb - 11 - (h - 24) * clamp(0.18 + fl); inn += clipD(bd(11), '<path d="M-90 ' + f(top) + ' Q-20 ' + f(top - 6 * Math.sin(t * 4)) + ' 34 ' + f(top) + ' T160 ' + f(top) + ' V80 H-90 Z" fill="' + PEE + '" stroke="' + PEED + '" stroke-width="2"/>');
  // البروستاتا
  inn += E(cx, py, bw, bh, PROST, 2.8) + '<ellipse cx="' + cx + '" cy="' + py + '" rx="' + f(bw) + '" ry="' + f(bh) + '" fill="url(#hatch)" opacity=".8"/>' + P_("M34 40 V126", INK, uw + 3) + P_("M34 40 V126", "#fbeee6", uw);
  if (o.flow) { var PF = UR, fr = o.flow; inn += P_(smooth(PF), PEE, Math.max(2.4, uw * 0.7) * fr) + P_(smooth(PF), "#fff6c0", 2.2 * fr, ' stroke-dasharray="8 16" stroke-dashoffset="' + f(-t * 120) + '"'); }
  g += clipD(BODYP, inn) + shape(BODYP, "none", false, 3);
  if (o.flow) for (var i = 0; i < 4; i++) { var p = (t * 1.6 + i / 4) % 1; g += op((1 - p) * o.flow, E(180 + p * 10, 172 + p * 90, 6, 8, PEE, 1.4)); }
  var L_ = o.lab || {};
  if (L_.bl) g += lb(60, -40, 60, -200, "المثانة", BLUE, L_.bl, 25); if (L_.pr) g += lb(cx - bw * 0.6, py + 8, -90, 276, "البروستاتا", OLIVE, L_.pr, 25);
  if (L_.ur) g += lb(96, 162, 130, 276, "مجرى البول", PEED, L_.ur, 24); if (L_.mu) g += lb(-30, 118 + sg, 50, 290, "عضلات الحوض", MUSC, L_.mu, 25);
  return G(x, y, s, g);
}
function balloon(x, y, k, t) { var r = lerp(30, 92, k); return G(x, y, 1, P_("M0 0 q10 30 -4 56 q-10 24 6 50", INK, 2.6) + E(0, -r * 1.12, r, r * 1.15, "#d9695a", 2.8) + '<ellipse cx="0" cy="' + f(-r * 1.12) + '" rx="' + f(r) + '" ry="' + f(r * 1.15) + '" fill="url(#hatch)" opacity=".5"/>' + E(-r * 0.38, -r * 1.5, r * 0.14, r * 0.3, "#fff", 0, ' opacity=".7"') + shape("M-9 8 L0 -6 L9 8 Z", "#b8483e", false, 2), Math.sin(t * 1.5) * 4); }
// مثانة لوحدها ببواقي (للمقارنة)
function bladOnly(x, y, s, t, lv) { var d = "M0 90 C-54 74 -96 30 -96 -26 C-96 -100 96 -100 96 -26 C96 30 54 74 0 90 Z", d2 = "M0 74 C-46 60 -80 24 -80 -24 C-80 -82 80 -82 80 -24 C80 24 46 60 0 74 Z", y0 = lerp(74, -70, lv); return G(x, y, s, R(-13, 80, 26, 44, "#efc3b6", 2.4, 6) + shape(d, BLADW, true, 3) + shape(d2, "#fbe9df", false, 2) + clipD(d2, '<path d="M-90 ' + f(y0) + ' Q-40 ' + f(y0 - 7 * Math.sin(t * 4)) + ' 0 ' + f(y0) + ' T90 ' + f(y0) + ' V100 H-90 Z" fill="' + PEE + '" stroke="' + PEED + '" stroke-width="2.4"/>')); }
// ── حوض غسيل، سرير، جهاز ضغط ──
function sink(x, y) { return shape("M" + f(x - 26) + " " + y + " L" + f(x - 18) + " " + f(y - 170) + " L" + f(x + 24) + " " + f(y - 170) + " L" + f(x + 32) + " " + y + " Z", CERA, true, 2.6) + shape("M" + f(x - 92) + " " + f(y - 226) + " L" + f(x + 84) + " " + f(y - 226) + " C" + f(x + 80) + " " + f(y - 180) + " " + f(x + 40) + " " + f(y - 164) + " " + f(x) + " " + f(y - 164) + " C" + f(x - 50) + " " + f(y - 164) + " " + f(x - 86) + " " + f(y - 186) + " " + f(x - 92) + " " + f(y - 226) + " Z", CERA, false, 2.8) + R(x - 100, y - 238, 192, 15, "#fff", 2.6, 7) + P_("M" + f(x + 62) + " " + f(y - 238) + " v-44 q0 -20 -24 -20 h-18 v14", INK, 15) + P_("M" + f(x + 62) + " " + f(y - 238) + " v-44 q0 -20 -24 -20 h-18 v14", "#b9bcc0", 10); }
function bed(x, y) { return R(x - 300, y - 250, 26, 250, "#8a5a36", 2.6, 8) + R(x - 280, y - 86, 470, 40, "#a8703f", 2.6, 6) + R(x - 262, y - 48, 20, 48, "#8a5a36", 2.4) + R(x + 156, y - 48, 20, 48, "#8a5a36", 2.4) + R(x - 280, y - 132, 470, 50, "#f3efe4", 2.6, 16) + R(x - 268, y - 172, 120, 48, "#fff", 2.6, 20) + shape("M" + f(x - 130) + " " + f(y - 140) + " C" + f(x - 60) + " " + f(y - 168) + " " + f(x + 10) + " " + f(y - 150) + " " + f(x + 50) + " " + f(y - 138) + " L" + f(x + 50) + " " + f(y - 84) + " L" + f(x - 130) + " " + f(y - 84) + " Z", "#7d9ab5", true, 2.4); }
function gaugeP(x, y, k, t) { var a = lerp(200, 340, k) * Math.PI / 180, s = card(-112, -112, 224, 206, "#f8f2e4"), arc = function (a0, a1, c) { var p = [], i; for (i = 0; i <= 10; i++) { var b = lerp(a0, a1, i / 10) * Math.PI / 180; p.push([Math.cos(b) * 80, 14 + Math.sin(b) * 80]); } return P_(poly(p), c, 18, ' style="stroke-linecap:butt"'); }; s += arc(190, 245, "#c0392b") + arc(245, 295, "#e2b23c") + arc(295, 350, OKG) + line(0, 14, Math.cos(a) * 66, 14 + Math.sin(a) * 66, INK, 7) + circle(0, 14, 11, INK, false, 0) + T("ضغط الدم", 0, 68, 29, INK, 800); return G(x, y, 1, s); }
function starsHead(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 5; i++) { var a = t * 3 + i / 5 * 6.283; s += star(x + Math.cos(a) * 62, y + Math.sin(a) * 18, 13, "#f2c14e", t * 90); } return op(k, s); }
// ── ألمانيا ──
var GER = "M-20 -200 L8 -196 L20 -172 L48 -168 L62 -182 L104 -170 L122 -140 L126 -90 L138 -50 L146 -6 L120 6 L70 26 L58 40 L82 84 L108 112 L88 132 L92 164 L40 170 L0 176 L-34 160 L-78 166 L-84 124 L-66 88 L-112 74 L-122 44 L-134 16 L-126 -26 L-138 -44 L-108 -70 L-112 -116 L-92 -138 L-54 -132 L-40 -150 L-38 -186 Z";
function germany(x, y, s, t) { var w = 3 * Math.sin(t * 2); return G(x, y, s, G(7, 8, 1, '<path d="' + GER + '" fill="' + INK + '"/>') + clipD(GER, R(-200, -220, 400, 145, "#33302e", 0) + R(-200, -78 + w, 400, 125, "#b8483e", 0) + R(-200, 44 + w, 400, 200, "#dcae3c", 0) + '<rect x="-200" y="-220" width="400" height="440" fill="url(#hatchW)"/>') + '<path d="' + GER + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>'); }
function icoStand(col) { return circle(0, -96, 15, col, false, 0) + P_("M0 -74 V-34 M0 -34 L-10 4 M0 -34 L10 4 M0 -68 L20 -46", col, 13); }
function icoSit(col) { return circle(-6, -84, 15, col, false, 0) + P_("M-6 -62 V-24 H26 V6 M-4 -54 L22 -42", col, 13) + P_("M-34 -56 V-22 M-34 -18 H0 L-8 6 H-26 Z", col, 6); }
function signDE(x, y, s, t) { var g = line(-60, -190, 0, -236, INK, 3) + line(60, -190, 0, -236, INK, 3) + circle(0, -238, 7, "#b9bcc0", false, 2) + card(-170, -190, 340, 400, "#fbfaf4") + R(-156, -176, 312, 62, "#46698a", 2, 8) + T("Bitte hinsetzen", 0, -134, 34, "#fff", 800) + G(-80, 40, 1.1, icoStand("#8a8070")) + crossMark(-80, -8, 1.9, 1) + G(84, 40, 1.1, icoSit(OKG)) + T("اقعد من فضلك", 0, 150, 42, INK, 900) + line(-120, 176, 120, 176, OKG, 5); return G(x, y, s, g, Math.sin(t * 1.4) * 2); }
