// لو ضربت رصاصة في أنبوبة على شكل U راجعة عليك… مشهد لكل سطر (0 لـ20)، بستايل السكتش.
// العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522). كل الشرح على رسمة واحدة: مسدس على حامل، أنبوبة U، ومانيكان اختبار.
var STILL = {};
var STEEL = "#a3a8ad", STEELD = "#6e737a", BORE = "#efe7d3", COPPER = "#c98a4a", HOT = "#e0522a", GUN = "#3b3f46", WOODC = "#a9773f", SEPIA = "#e6d3ad", DUMMY = "#e9c46a", FLOOR = "#e3d6bb";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function hatchR(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>'; }
function qMark(x, y, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900)); }
function mix(a, b, k) { k = clamp(k); var p = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, o = "#"; for (var i = 0; i < 3; i++) o += ("0" + Math.round(lerp(p(a, i), p(b, i), k)).toString(16)).slice(-2); return o; }
function count(v, k) { return ar(Math.round(v * clamp(k))); }

// ── الأنبوبة: رجل تحت (يمين)، لفة نص دايرة، رجل فوق (شمال) راجعة على المانيكان ──
var X0 = 190, XB = 430, YL = 640, YU = 400, CX = 430, CY = 520, RR = 120, LEG = XB - X0, ARC = Math.PI * RR, TOT = LEG * 2 + ARC;
var CL = "M" + X0 + " " + YL + " H" + XB + " A" + RR + " " + RR + " 0 0 0 " + XB + " " + YU + " H" + X0;
// نقطة على خط نص الأنبوبة: s من 0 (بُق تحت) لـTOT (بُق فوق). off = بُعد عن النص لبرّه اللفة
function P(s, off) {
  off = off || 0;
  if (s <= LEG) return [X0 + s, YL, 0];
  if (s <= LEG + ARC) { var th = Math.PI / 2 - (s - LEG) / RR, r = RR + off; return [CX + Math.cos(th) * r, CY + Math.sin(th) * r, Math.atan2(-Math.cos(th), Math.sin(th)) * 57.3]; }
  return [XB - (s - LEG - ARC), YU, 180];
}
function tube(o) {
  o = o || {}; var d = o.d || CL, s = "";
  s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="66" fill="none"/>';
  s += '<path d="' + d + '" stroke="' + STEEL + '" stroke-width="60" fill="none"/>';
  s += '<path d="' + d + '" stroke="url(#hatch)" stroke-width="60" fill="none"/>';
  s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="30" fill="none"/>';
  s += '<path d="' + d + '" stroke="' + (o.bore || BORE) + '" stroke-width="26" fill="none"/>';
  if (o.trail) s += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity=".75" pathLength="1000" stroke-dasharray="' + f(o.trail * 1000) + ' 2000"/>';
  if (o.heat) s += '<path d="M' + XB + ' ' + (YL + 13) + ' A' + (RR + 13) + ' ' + (RR + 13) + ' 0 0 0 ' + XB + ' ' + (YU - 13) + '" stroke="' + HOT + '" stroke-width="4" fill="none" opacity="' + f(o.heat) + '" pathLength="1000" stroke-dasharray="' + f(o.heatLen * 1000) + ' 2000"/>';
  if (!o.d) s += line(X0, YL - 33, X0, YL + 33, INK, 3) + line(X0, YU - 33, X0, YU + 33, INK, 3);
  return s;
}
// الرصاصة: (x,y) واتجاهها ang بالدرجات. df = تشوه (0..1)، heat = سخونية (0..1)
function bullet(x, y, ang, o) {
  o = o || {}; var df = o.df || 0, heat = o.heat || 0, col = mix(COPPER, HOT, heat);
  var g = heat > 0 ? '<circle r="' + f(22 + heat * 10) + '" fill="url(#glowO)" opacity="' + f(heat) + '"/>' : "";
  var body = shape("M-15 -7 H0 C8 -7 15 -4 17 0 C15 4 8 7 0 7 H-15 Z", col, false, 1.4) + line(-6, -6.5, -6, 6.5, INK, 1, ' opacity=".5"') + '<path d="M-12 -4 H4" stroke="#fff" stroke-width="1.6" opacity=".45"/>';
  g += '<g transform="translate(' + f(-df * 4) + ' 0) scale(' + f(1 - 0.38 * df) + ' ' + f(1 + 0.42 * df) + ') skewY(' + f(df * 8) + ')">' + body + '</g>';
  return G(x, y, o.s || 1, g, ang);
}
function bulletAt(s, o) { o = o || {}; var p = P(s, o.off); return bullet(p[0], p[1], p[2] + (o.spin || 0), o); }
// خطوط سرعة ورا الرصاصة
function speedLines(s, t, n, len) { var out = "", p = P(s), a = p[2] / 57.3; for (var i = 0; i < (n || 4); i++) { var o = (i - 1.5) * 4, L0 = (len || 40) * (0.6 + hash(i + Math.floor(t * 12)) * 0.6), bx = p[0] - Math.cos(a) * 20 - Math.sin(a) * o, by = p[1] - Math.sin(a) * 20 + Math.cos(a) * o; out += line(bx, by, bx - Math.cos(a) * L0, by - Math.sin(a) * L0, INK, 1.4, ' opacity=".55"'); } return out; }
function sparks(x, y, t, amt, dir) { var s = ""; for (var k = 0; k < 9; k++) { var fr = Math.floor(t * 24), a = (dir || 0) / 57.3 + (hash(k + fr * 13) - 0.5) * 2.2, L0 = (10 + hash(k * 3 + fr) * 30) * amt; s += line(x, y, x + Math.cos(a) * L0, y + Math.sin(a) * L0, k % 3 ? "#f0a23a" : "#ffd36a", 2.2); } return s; }
// مسدس جانبي، البُق عند (mx,my) ومتوجه يمين
function pistol(mx, my, s, flash) {
  var g = R(-118, -24, 118, 22, GUN, 2, 3) + R(-110, -2, 96, 13, "#2f333a", 2, 2);
  for (var i = 0; i < 6; i++) g += line(-108 + i * 5, -20, -108 + i * 5, -6, "#8a8f96", 1.2);
  g += shape("M-110 9 L-80 9 L-70 74 L-104 78 Z", "#5a4a3c", true, 2) + '<path d="M-72 11 q2 22 24 12" stroke="' + INK + '" stroke-width="3" fill="none"/>' + line(-64, 11, -62, 24, INK, 3);
  if (flash > 0) { var fl = ""; for (var k = 0; k < 10; k++) { var a = (k / 10) * 6.283, r0 = k % 2 ? 14 : 34; fl += (k ? " L" : "M") + f(6 + Math.cos(a) * r0 * 0.9 + 18) + " " + f(-13 + Math.sin(a) * r0 * 0.6); } g += '<path d="' + fl + ' Z" fill="#ffd36a" stroke="' + ORANGE + '" stroke-width="2" opacity="' + f(flash) + '"/>'; }
  return G(mx, my + 13 * s, s, g);
}
// حامل المسدس (منجلة على عمود)
function stand(x, yTop, yG) { return R(x - 6, yTop, 12, yG - yTop, STEELD, 2) + R(x - 34, yG - 10, 68, 10, "#5c5f66", 2, 2) + R(x - 26, yTop - 8, 52, 16, "#7b6f5f", 2, 3) + hatchR(x - 26, yTop - 8, 52, 16); }
// زيزو (الراجل من فيديو الـATM: بروفايل، قميص أزرق، بنطلون كحلي، شعر غامق قصير) واقف وباصص يمين، رجليه عند (x, yG).
// الاسم dummy متساب زي ما هو عشان كل المشاهد بتناديه. o.flinch من 0 لـ1: بيرفع دراعه يحمي وشه
function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); } return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
function dummy(x, yG, sc, t, o) {
  o = o || {}; var fl = clamp(o.flinch || 0), br = Math.sin(t * 1.8) * 1.5, SH = "#4f7aa0", TR = "#3d4a5c", s = "";
  s += '<ellipse cx="0" cy="4" rx="70" ry="9" fill="' + INK + '" opacity=".15"/>';
  s += shape("M-2 -290 L30 -290 L28 -22 L4 -22 Z", shade(TR, -0.25)) + shape("M-6 -24 Q-14 -6 -26 -2 L24 -2 L26 -24 Z", "#2b2b2b");
  s += '<path d="M14 ' + f(-500 + br) + ' Q34 -420 22 -340" fill="none" stroke="' + shade(SH, -0.3) + '" stroke-width="26" stroke-linecap="round"/>' + circle(22, -332, 12, shade(SKIN, -0.15), false, 1.6);
  s += shape("M-26 -290 L6 -290 L2 -22 L-24 -22 Z", TR, true) + shape("M-30 -24 Q-44 -6 -58 -2 L6 -2 L4 -24 Z", INK);
  s += shape("M-34 " + f(-512 + br) + " Q4 " + f(-530 + br) + " 36 " + f(-506 + br) + " Q48 -420 32 -282 L-30 -282 Q-44 -400 -34 " + f(-512 + br) + " Z", SH, true);
  s += R(-36, -296, 70, 16, "#2b2b2b", 1.6, 3);
  var tilt = 4 - fl * 14;
  s += R(-10, -548 + br, 22, 40, SKIN, 1.8, 4);
  s += '<g transform="translate(0 ' + f(-552 + br) + ') rotate(' + f(-tilt) + ')">';
  s += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  s += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  var blink = (t * 0.7) % 3 < 0.08 || fl > 0.5;
  s += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + (blink ? '<path d="M-12 -20 h8" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' : '<circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/>') + '<path d="' + (o.scared ? 'M-18 -36 Q-10 -46 0 -40' : 'M-16 -32 Q-8 -36 0 -31') + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + (o.scared ? '<circle cx="-8" cy="-20" r="5.5" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-9" cy="-20" r="2.4" fill="' + INK + '"/>' : '') + (fl > 0.3 ? '<ellipse cx="-14" cy="11" rx="4" ry="5" fill="' + INK + '"/>' : '<path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>');
  s += '</g>';
  // الدراع اللي قدام: نازل جنبه، ولما يتخض بيترفع قدام وشه
  var hx = lerp(-10, -58, fl), hy = lerp(-318, -600, fl), cx = lerp(-22, -70, fl), cy = lerp(-420, -470, fl), path = 'M-6 ' + f(-500 + br) + ' Q' + f(cx) + ' ' + f(cy) + ' ' + f(hx) + ' ' + f(hy + 8);
  s += '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="' + path + '" fill="none" stroke="' + SH + '" stroke-width="26" stroke-linecap="round"/>' + circle(hx, hy, 12, SKIN, false, 1.6);
  if (o.scared) {   // خايف: بيترعش ومايل لورا وعرقان
    for (var k = 0; k < 3; k++) { var ph = (t * 0.9 + k / 3) % 1; s += op(1 - ph, '<path d="M' + f(30 + k * 14) + ' ' + f(-600 + k * 22 + ph * 50) + ' q-6 10 0 14 q6 -4 0 -14 Z" fill="#9fc7e0" stroke="' + INK + '" stroke-width="1.4"/>'); }
    for (var q = 0; q < 3; q++) s += '<path d="M' + f(-70 - q * 4) + ' ' + f(-640 + q * 24) + ' l-16 -6" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>';
    s = '<g transform="rotate(' + f(6 + Math.sin(t * 38) * 0.8) + ')">' + s + '</g>';
  }
  sc = (sc || 1) * 0.74;
  return '<g transform="translate(' + f(x + (o.scared ? Math.sin(t * 45) * 1.6 : 0)) + ' ' + f(yG) + ') scale(' + f(-sc) + ' ' + f(sc) + ')">' + s + '</g>';
}
function floorS(y) { return '<rect x="-600" y="' + y + '" width="1840" height="900" fill="' + FLOOR + '"/><rect x="-600" y="' + y + '" width="1840" height="900" fill="url(#soilDots)" opacity=".5"/>' + line(-600, y, 1240, y, INK, 3); }
// المشهد الكامل: الأرض، المانيكان، المسدس على الحامل، والأنبوبة
var GY = 830;
function lab(t, o) {
  o = o || {}; var s = paper() + floorS(GY);
  s += dummy(40, GY, 0.98, t, o);
  s += stand(140, YL + 46, GY) + pistol(X0 - 6, YL, 0.62, o.flash || 0);
  s += tube(o);
  return s;
}
// عداد سرعة: v من 0 لـvmax
function gauge(x, y, r, v, vmax, unit) {
  var s = '<path d="M' + f(x - r) + ' ' + f(y) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i <= 8; i++) { var a = Math.PI - i / 8 * Math.PI; s += line(x + Math.cos(a) * r * 0.82, y - Math.sin(a) * r * 0.82, x + Math.cos(a) * r * 0.96, y - Math.sin(a) * r * 0.96, INK, i % 2 ? 1.5 : 3); }
  s += '<path d="M' + f(x + r * 0.55) + ' ' + f(y - r * 0.6) + ' A' + f(r * 0.82) + ' ' + f(r * 0.82) + ' 0 0 1 ' + f(x + r * 0.82) + ' ' + f(y) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>';
  var a2 = Math.PI - clamp(v / vmax) * Math.PI;
  s += line(x, y, x + Math.cos(a2) * r * 0.78, y - Math.sin(a2) * r * 0.78, ORANGE, 5) + circle(x, y, 8, INK, false, 0);
  return s + T(ar(Math.round(v)) + (unit ? " " + unit : ""), x, y + 40, 30, INK, 800);
}
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function bar(x, y, w, h, k, col) { return R(x, y, w, h, BONE, 2, 6) + (k > 0.002 ? R(x, y, w * clamp(k), h, col, 2, 6) + hatchR(x, y, w * clamp(k), h) : ""); }
// شظية حديد
function shard(x, y, s, rot, seed) { var d = "M" + f(-14 - hash(seed) * 8) + " -6 L" + f(4 + hash(seed + 1) * 10) + " " + f(-10 - hash(seed + 2) * 6) + " L" + f(16 + hash(seed + 3) * 6) + " 4 L" + f(-4) + " " + f(10 + hash(seed + 4) * 6) + " Z"; return G(x, y, s, shape(d, STEEL, true, 1.8), rot); }
// بندقية (جانبي) البُق عند (mx,my)
function rifle(mx, my, s, bend) {
  var g = shape("M-330 -6 L-250 -16 L-250 14 L-330 34 Z", WOODC, true, 2) + R(-252, -18, 150, 30, GUN, 2, 3) + shape("M-190 12 Q-186 60 -164 92 L-140 84 Q-160 54 -160 12 Z", GUN, false, 2);
  g += shape("M-250 12 L-236 12 L-230 54 L-252 56 Z", WOODC, true, 2) + R(-104, -10, 70, 14, WOODC, 2, 3) + R(-34, -6, 34, 8, GUN, 2, 1);
  if (bend) { var r0 = 60, a = bend / 57.3; g += '<path d="M0 -2 A' + r0 + ' ' + r0 + ' 0 0 1 ' + f(Math.sin(a) * r0) + ' ' + f(-2 + r0 - Math.cos(a) * r0) + '" stroke="' + INK + '" stroke-width="16" fill="none"/><path d="M0 -2 A' + r0 + ' ' + r0 + ' 0 0 1 ' + f(Math.sin(a) * r0) + ' ' + f(-2 + r0 - Math.cos(a) * r0) + '" stroke="' + STEELD + '" stroke-width="11" fill="none"/>'; }
  return G(mx, my, s, g);
}
function helmet(x, y, s) { return G(x, y, s, shape("M-90 20 C-92 -60 -40 -96 10 -94 C62 -92 92 -50 90 6 L110 26 L110 40 L60 40 L58 22 L-70 22 L-90 40 L-110 40 Z", "#6b6f5a", true, 2.6) + line(-70, 22, 58, 22, INK, 2)); }
// مسار ماسورة معووجة (مقطع): من (x,y) أفقي len بعدين لفة بزاوية ang بنص قطر r، بعدين len2
function bentPath(x, y, len, r, ang, len2) { var a = ang / 57.3, ex = x + len + Math.sin(a) * r, ey = y - (r - Math.cos(a) * r); return { d: "M" + f(x) + " " + f(y) + " H" + f(x + len) + " A" + r + " " + r + " 0 0 0 " + f(ex) + " " + f(ey) + " L" + f(ex + Math.cos(a) * len2) + " " + f(ey - Math.sin(a) * len2), ex: ex + Math.cos(a) * len2, ey: ey - Math.sin(a) * len2, bx: x + len, by: y }; }

// ════════════════ المشاهد ════════════════
// 0: لو ضربت رصاصة في أنبوبة U راجعة عليك… هتموتك؟
shot(0, camMove([320, 560, 0.95], [300, 500, 1.06]), function (u, d, t) {
  var k = ease((u - 1.0) / 2.4), sB = lerp(0, TOT - 70, k), s = lab(t, { flash: clamp(1 - (u - 1.0) / 0.25) * (u > 1 ? 1 : 0), trail: k > 0 ? sB / TOT : 0 });
  if (u > 1) s += bulletAt(sB) + (k < 1 ? speedLines(sB, t, 3, 30) : "");
  s += label(X0 + 150, YU - 34, X0 + 200, 250, "U", BLUE, ease((u - 0.4) / 0.6), 30);
  return s + ring(40, GY - 421, 60, t, ease((u - 3.6) / 0.6)) + qMark(300, 230, (u - 4.2) / 0.4);
});
// 1: طب الرصاصة هتعمل إيه جوه اللفة؟
shot(1, camMove([450, 520, 1.5], [460, 520, 1.7]), function (u, d, t) {
  var s = lab(t), sB = LEG + ARC * 0.5 + Math.sin(t * 2) * 6;
  s += op(0.45, bulletAt(sB)) + ring(CX + RR, CY, 44, t, ease(u / 0.6));
  return s + qMark(520, 330, (u - 0.5) / 0.4);
});
// 2: بتطلع بسرعة ٣٦٠ متر في الثانية
shot(2, camMove([230, 620, 1.6], [300, 600, 1.45]), function (u, d, t) {
  var s = lab(t, { flash: u < 0.35 ? 1 - u / 0.35 : (u % 1.2 < 0.12 ? 0.7 : 0) }), ph = (u * 1.0) % 1.2 / 1.2, sB = lerp(0, LEG + 40, ph);
  s += bulletAt(sB) + speedLines(sB, t, 4, 46);
  s += numBox(count(360, (u - 0.6) / 1.6) + " م/ث", 330, 540, (u - 0.5) / 0.4, 20);
  return s;
});
// 3: ووزنها ٨ جرام بس (ميزان في دايرة تكبير)
shot(3, camMove([320, 540, 1.2], [320, 540, 1.28]), function (u, d, t) {
  var s = lab(t), kk = ease((u - 0.2) / 0.9);
  var inner = R(-150, -150, 300, 300, PAPER, 0) + R(-120, 40, 240, 30, "#cfc6b2", 2.4, 6) + R(-100, 70, 200, 50, "#7b6f5f", 2.4, 6) + R(-50, 80, 100, 30, "#2e3a2e", 2, 4) + T(count(8, kk) + " جم", 0, 105, 26, "#9fe07a", 800) + bullet(0, 22 - (1 - kk) * 60, 0, { s: 3.2 });
  return s + inset(320, 540, 150, inner, (u - 0.05) / 0.4);
});
// 4: عايزة تكمل مستقيم، بس الحيطة بتجبرها تلف
shot(4, camMove([380, 600, 1.35], [440, 540, 1.3]), function (u, d, t) {
  var s = lab(t), sB = u < 3 ? lerp(140, LEG, ease(u / 1.5)) : lerp(LEG, LEG + ARC * 0.75, ease((u - 3) / 2.2));
  var g = ease((u - 1.5) / 1.0);
  s += '<path d="M' + XB + ' ' + YL + ' H' + f(XB + 57 + 140 * g) + '" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="10 8" fill="none"/>';
  if (g > 0 && u < 3.4) s += op(0.4 * (1 - clamp((u - 3) / 0.4)), bullet(XB + 50 * g, YL, 0));
  s += crossMark(XB + 57, YL, 0.5, (u - 2.6) / 0.4);
  if (u > 3) s += arrow(CX + RR + 60, CY + 70, CX + RR + 60, CY - 70, ORANGE, 5, ease((u - 3.2) / 0.8));
  return s + bulletAt(sB) + (u > 3 ? speedLines(sB, t, 3, 24) : "");
});
// 5: بتلزق في الحيطة الخارجية بقوة رهيبة
shot(5, camMove([520, 520, 1.6], [530, 520, 1.75]), function (u, d, t) {
  var s = lab(t), sB = LEG + ARC * 0.5 + (u - 1) * 14, off = 6 * ease(u / 0.5), p = P(sB, off), s2 = "";
  for (var k = 0; k < 4; k++) { var ph = (t * 1.6 + k / 4) % 1; s2 += op(1 - ph, '<path d="M' + f(p[0] + 18 + ph * 26) + ' ' + f(p[1] - 30 - ph * 14) + ' Q' + f(p[0] + 26 + ph * 30) + ' ' + f(p[1]) + ' ' + f(p[0] + 18 + ph * 26) + ' ' + f(p[1] + 30 + ph * 14) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'); }
  s += bulletAt(sB, { off: off }) + s2;
  return s + label(CX + RR + 28, CY - 60, CX + RR - 20, CY - 190, "الحيطة الخارجية", OLIVE, ease((u - 0.4) / 0.7), 13);
});
// 6: لو نص القطر ١٠ سنتي… بتضغط بقوة طن
shot(6, camMove([460, 500, 1.4], [470, 490, 1.5]), function (u, d, t) {
  var s = lab(t), sB = LEG + ARC * 0.5, p = P(sB, 6), rk = ease((u - 0.3) / 0.8);
  s += line(CX, CY, CX + RR * rk, CY, BLUE, 3, ' stroke-dasharray="7 6"') + circle(CX, CY, 6, BLUE, false, 1.4);
  s += numBox("١٠ سم", CX + 60, CY + 50, (u - 0.9) / 0.4, 14);
  s += bulletAt(sB, { off: 6 });
  var wk = ease((u - 2.2) / 0.7), wy = lerp(CY - 320, CY - 60, wk);
  s += arrow(p[0] + 10, p[1], p[0] + 80, p[1], ORANGE, 6, ease((u - 1.8) / 0.5));
  if (wk > 0) s += G(CX + 30, wy, 1, shape("M-40 -30 L40 -30 L52 40 L-52 40 Z", "#5c5f66", true, 2.6) + R(-14, -48, 28, 20, "none", 4, 8) + T("١ طن", 0, 22, 24, "#fff", 800)) + (wk >= 1 ? sparks(CX + 30, CY - 20, t, 0.4, 90) : "");
  return s;
});
// 7: الضغط بيتحول لاحتكاك بياكل من سرعتها
shot(7, camMove([420, 520, 1.3], [430, 520, 1.38]), function (u, d, t) {
  var k = ease(u / d), sB = LEG + ARC * lerp(0.05, 0.85, k), s = lab(t, { heat: 0.8, heatLen: lerp(0.05, 0.85, k) }), p = P(sB, 6);
  s += bulletAt(sB, { off: 6 }) + sparks(p[0] + Math.cos((p[2] - 90) / 57.3) * 10, p[1] + Math.sin((p[2] - 90) / 57.3) * 10, t, 1, p[2] + 180);
  return s + gauge(320, 540, 66, lerp(360, 200, k), 400, "");
});
// 8: رصاص طري، بيسخن ويتفرد ويتشوه
shot(8, camMove([470, 520, 1.45], [480, 520, 1.52]), function (u, d, t) {
  var s = lab(t, { heat: 0.8, heatLen: 0.5 }), df = ease((u - 1.2) / 2.2), ht = ease((u - 0.4) / 1.6), inner = R(-170, -170, 340, 340, BORE, 0) + R(-170, 34, 340, 40, STEEL, 2.4) + hatchR(-170, 34, 340, 40);
  for (var k = 0; k < 3; k++) { var ph = (t * 0.8 + k / 3) % 1; inner += op((1 - ph) * ht, '<path d="M' + f(-40 + k * 40) + ' ' + f(-50 - ph * 60) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="' + HOT + '" stroke-width="3" fill="none"/>'); }
  inner += bullet(Math.sin(t * 3) * 6, 8, 0, { s: 4.4, df: df, heat: ht });
  s += inset(475, 500, 160, inner, u / 0.35);
  return s + label(475, 560, 450, 720, "رصاص طري", OLIVE, ease((u - 0.6) / 0.6), 16);
});
// 9: بتخرج من اللفة بربع سرعتها
shot(9, camMove([400, 470, 1.25], [300, 420, 1.35]), function (u, d, t) {
  var k = ease(u / (d * 0.9)), sB = lerp(LEG + ARC * 0.85, LEG + ARC + 170, k), s = lab(t, { heat: 0.6, heatLen: 1, trail: 0 });
  s += bulletAt(sB, { df: 0.6, heat: 0.4 * (1 - k) });
  s += gauge(320, 540, 66, lerp(200, 90, k), 400, "");
  return s + numBox("¼", 470, 300, (u - 1.6) / 0.4, 26);
});
// 10: طاقتها بتقل لأقل من عُشر اللي كانت فيه
shot(10, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = op(0.35, lab(t)) + card(70, 340, 500, 330), k = ease((u - 0.6) / 1.6);
  s += T("الطاقة", 320, 395, 30, INK, 800);
  s += T("قبل اللفة", 510, 452, 22, GREY, 700, "end") + bar(110, 465, 420, 44, 1, ORANGE);
  s += T("بعد اللفة", 510, 562, 22, GREY, 700, "end") + bar(110, 575, 420, 44, lerp(1, 0.08, k), BLUE);
  return s + numBox("أقل من ١٠٪", 330, 650, (u - 2.2) / 0.4, 16);
});
// 11: طب كده أمان؟ لأ.
shot(11, camMove([120, 450, 1.45], [110, 440, 1.55]), function (u, d, t) {
  var s = lab(t);
  return s + pill("أمان؟", 200, 270, false, 24) + crossMark(40, GY - 421, 1.6, (u - 0.55) / 0.3);
});
// 12: عُشر الطاقة أقوى من مسدس خرز بعشر مرات، ويخترق الجلد
shot(12, camMove([320, 520, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + card(50, 170, 540, 300), k1 = ease((u - 0.3) / 0.8), k2 = ease((u - 0.9) / 1.2);
  s += circle(495, 255, 12, "#f2c26a", false, 2) + T("خرزة", 540, 300, 26, INK, 800, "middle") + bar(90, 238, 380, 36, 0.09 * k1, ORANGE);
  s += bullet(500, 360, 180, { s: 1.6, df: 0.6 }) + T("الرصاصة", 525, 405, 26, INK, 800) + bar(90, 342, 380, 36, 0.9 * k2, ORANGE);
  s += numBox("×١٠", 300, 450, (u - 2.2) / 0.4, 18);
  // مقطع في الجلد
  var y0 = 560, pk = ease((u - 3.4) / 1.2);
  s += R(40, y0, 560, 26, "#e8b4a0", 2.2) + R(40, y0 + 26, 560, 70, "#d98f7a", 2.2) + hatchR(40, y0 + 26, 560, 70) + R(40, y0 + 96, 560, 90, "#f0d68a", 2.2);
  s += label(560, y0 + 13, 520, y0 - 40, "الجلد", ORANGE, ease((u - 3.2) / 0.6), 16);
  var by = lerp(y0 - 120, y0 + 80, pk);
  if (u > 3.2) s += line(320, y0 - 140, 320, Math.min(by, y0 + 60), INK, 1.5, ' stroke-dasharray="5 6"') + bullet(320, by, 90, { s: 1.4, df: 0.6 }) + (pk > 0.5 ? sparks(320, y0, t, 0.5, -90) : "");
  return s;
});
// 13: بتطلع مشوهة وبتتقلب، محدش يعرف هتروح فين
shot(13, camMove([170, 430, 1.35], [140, 430, 1.3]), function (u, d, t) {
  var s = lab(t, { flinch: 0.75 * ease(u / 0.5), scared: ease(u / 0.3) > 0 ? 1 : 0 }), k = ease(u / d), bx = lerp(X0 + 10, 90, k), by = YU + Math.sin(u * 3) * 30 * k;
  for (var i = 0; i < 5; i++) { var a = (-40 + i * 20) / 57.3; s += op(ease((u - 0.8 - i * 0.15) / 0.4), '<path d="M' + X0 + ' ' + YU + ' L' + f(X0 - Math.cos(a) * 300) + ' ' + f(YU + Math.sin(a) * 300) + '" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="8 8" opacity=".7"/>'); }
  s += bullet(bx, by, 180 + u * 420, { df: 0.7 });
  return s + qMark(260, 230, (u - 2) / 0.4);
});
// 14: الأنبوبة نفسها ممكن تتفتح وتطلع شظايا
shot(14, camMove([400, 520, 1.25], [380, 520, 1.0]), function (u, d, t) {
  var bt = 1.9, s = paper() + floorS(GY) + dummy(40, GY, 0.98, t, { flinch: ease((u - bt) / 0.4) }) + stand(140, YL + 46, GY) + pistol(X0 - 6, YL, 0.62, 0);
  if (u < bt) {
    s += tube({}); var ck = ease(u / bt);
    for (var c = 0; c < 6; c++) { var a = (-70 + c * 28) / 57.3, x1 = CX + Math.cos(a) * (RR + 30), y1 = CY + Math.sin(a) * (RR + 30), L0 = 34 * ck; s += '<path d="M' + f(x1) + ' ' + f(y1) + ' l' + f(-Math.cos(a) * L0 * 0.5 + 6) + ' ' + f(-Math.sin(a) * L0 * 0.5) + ' l' + f(-Math.cos(a) * L0 * 0.5 - 6) + ' ' + f(-Math.sin(a) * L0 * 0.5 + 4) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'; }
  } else {
    s += tube({ d: "M" + X0 + " " + YL + " H" + (XB - 10) }) + tube({ d: "M" + (XB - 10) + " " + YU + " H" + X0 });
    var e = u - bt; s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + f(60 + e * 260) + '" fill="url(#glowW)" opacity="' + f(clamp(1 - e / 0.8)) + '"/>';
    for (var i = 0; i < 14; i++) { var a2 = -100 + i * 15 + hash(i) * 8, rr = RR + e * (240 + hash(i + 5) * 260), xx = CX + Math.cos(a2 / 57.3) * rr - (i % 4 === 0 ? e * 140 : 0), yy = CY + Math.sin(a2 / 57.3) * rr + e * e * 60; s += shard(xx, yy, 1 + hash(i + 2) * 0.8, e * 300 * (hash(i) - 0.5) + a2, i); }
    s += dots(t, CX - 120, CY - 140, 260, 280, 18, "#8c867b", 30);
  }
  return s;
});
// 15: ممكن الرصاصة ماتوصلكش، بس الأنبوبة تعورك جامد
shot(15, camMove([220, 560, 1.15], [170, 540, 1.25]), function (u, d, t) {
  var s = paper() + floorS(GY) + stand(140, YL + 46, GY) + pistol(X0 - 6, YL, 0.62, 0) + tube({ d: "M" + X0 + " " + YL + " H" + (XB - 10) }) + tube({ d: "M" + (XB - 10) + " " + YU + " H" + X0 });
  s += dummy(40, GY, 0.98, t, { flinch: 0.6 + Math.sin(t * 8) * 0.05 });
  var bk = ease(u / 1.0); s += bullet(lerp(X0, 270, bk), lerp(YU, GY - 6, bk), lerp(180, 175, bk), { df: 0.7 });
  s += crossMark(270, GY - 50, 0.5, (u - 1.0) / 0.3);
  for (var i = 0; i < 4; i++) { var k = clamp((u - 0.6 - i * 0.3) / 0.6), sx = lerp(430, 70 + i * 8, ease(k)), sy = lerp(300 + i * 90, GY - 420 + i * 70, ease(k)); if (k > 0) s += shard(sx, sy, 1.2, t * 200 + i * 70, i) + (k < 1 ? line(sx + 20, sy, sx + 60, sy + (i - 1.5) * 8, INK, 1.4, ' opacity=".5"') : ""); }
  return s + ring(40, GY - 330, 120, t, ease((u - 2.0) / 0.6));
});
// 16: الألمان في الحرب العالمية التانية عملوا ماسورة معووجة بجد
shot(16, camMove([320, 520, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += op(ease(u / 0.6), helmet(320, 330, 1.3)) + T("١٩٣٩ – ١٩٤٥", 320, 250, 40, INK, 900);
  s += op(ease((u - 1.0) / 0.6), rifle(470, 620, 1.0, 0));
  s += op(ease((u - 2.4) / 0.6), rifle(470, 620, 1.0, 30 * ease((u - 2.4) / 0.8)));
  s += ring(510, 640, 58, t, ease((u - 3.0) / 0.6));
  for (var i = 0; i < 3; i++) { var xx = (hash(i + Math.floor(t * 8)) * 640); s += line(xx, 0, xx, 1045, INK, 1, ' opacity=".12"'); }
  return s;
});
// 17: اسمها Krummlauf، بتلف الرصاصة ٣٠ درجة عشان يضرب من ورا الحيطة (جندي واقف ورا حيطة، منظر جانبي)
// جندي من الجنب باصص يمين، رجليه عند (x, yG)، وإيديه ماسكين البندقية فوق راسه عند hy
function soldier(x, yG, t, hy) {
  var UNI = "#6b6f5a", b = Math.sin(t * 2) * 1.2, g = "";
  g += R(-16, -150, 15, 128, UNI, 2, 4) + R(2, -150, 15, 128, UNI, 2, 4) + R(-18, -30, 19, 30, "#2f2a26", 2, 3) + R(1, -30, 19, 30, "#2f2a26", 2, 3) + R(-20, -4, 26, 6, INK, 0, 2) + R(1, -4, 30, 6, INK, 0, 2);
  g += shape("M-26 -300 C-32 -250 -30 -190 -24 -146 H26 C30 -190 32 -250 26 -300 C10 -308 -10 -308 -26 -300 Z", UNI, true, 2.2) + R(-26, -186, 52, 9, "#3b3324", 1.6, 2) + R(-4, -186, 10, 9, "#b8a46a", 1.2, 1);
  for (var k = 0; k < 4; k++) g += circle(18, -290 + k * 26, 2.2, "#b8a46a", false, 0.8);
  g += R(-7, -318, 14, 18, SKIN, 1.6) + circle(0, -340 + b, 20, SKIN, false, 1.8) + circle(10, -344 + b, 2, INK, false, 0) + line(16, -334 + b, 20, -332 + b, INK, 1.4);
  g += G(0, -350 + b, 0.3, shape("M-90 20 C-92 -60 -40 -96 10 -94 C62 -92 92 -50 90 6 L110 26 L110 40 L60 40 L58 22 L-70 22 L-90 40 L-110 40 Z", UNI, true, 6) + line(-70, 22, 58, 22, INK, 5));
  var ay = hy - yG;
  [[-14, -36], [14, 44]].forEach(function (a) { var d = "M" + a[0] + " -292 Q" + f(a[0] + a[1] * 0.3) + " " + f((-292 + ay) / 2 - 10) + " " + f(a[1]) + " " + f(ay + 8); g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + UNI + '" stroke-width="12" fill="none" stroke-linecap="round"/>' + circle(a[1], ay + 8, 7, SKIN, false, 1.6); });
  return G(x, yG, 1, g);
}
function brickWall(x, y, w, h) { var s = R(x, y, w, h, "#c8a98a", 2.6); for (var r = 0; y + r * 28 < y + h - 4; r++) { s += line(x, y + r * 28, x + w, y + r * 28, INK, 1.4, ' opacity=".55"'); for (var c = (r % 2 ? 18 : 0); c < w; c += 36) s += line(x + c, y + r * 28, x + c, Math.min(y + h, y + r * 28 + 28), INK, 1.4, ' opacity=".55"'); } return s + hatchR(x, y, w, h); }
function target(x, y, t) { var s = R(x - 4, y, 8, 820 - y, "#7a6a50", 2); for (var i = 3; i >= 1; i--) s += circle(x, y, i * 16, i % 2 ? BONE : ORANGE, false, 2); return s; }
// جندي من فوق (منظر علوي) باصص يمين: كتاف، خوذة، ودراعين ماسكين البندقية عند y = ry
function soldierTop(x, y, t, ry) {
  var UNI = "#6b6f5a", br = Math.sin(t * 2) * 1, s = '<ellipse cx="' + f(x + 6) + '" cy="' + f(y + 8) + '" rx="40" ry="58" fill="' + INK + '" opacity=".15"/>';
  s += '<ellipse cx="' + f(x - 22) + '" cy="' + f(y) + '" rx="20" ry="30" fill="#5c5a48" stroke="' + INK + '" stroke-width="2"/>';   // شنطة على ضهره
  s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(26 + br) + '" ry="48" fill="' + UNI + '" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="26" ry="48" fill="url(#hatch)"/>';
  [[y - 38, x + 52], [y + 38, x + 96]].forEach(function (a) { var d = "M" + f(x + 4) + " " + f(a[0]) + " Q" + f(x + 30) + " " + f(lerp(a[0], ry, 0.3)) + " " + f(a[1]) + " " + f(ry + 6); s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + UNI + '" stroke-width="13" fill="none" stroke-linecap="round"/>' + circle(a[1], ry + 6, 7, SKIN, false, 1.6); });
  s += circle(x + 4, y, 27, UNI, true, 2.4) + circle(x + 4, y, 19, shade(UNI, -0.18), false, 1.4) + '<path d="M' + f(x + 25) + ' ' + f(y - 14) + ' Q' + f(x + 36) + ' ' + f(y) + ' ' + f(x + 25) + ' ' + f(y + 14) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  return s;
}
function rifleTop(x0, x1, y) { return R(x0, y - 7, 60, 14, WOODC, 2, 4) + hatchR(x0, y - 7, 60, 14) + R(x0 + 60, y - 6, 100, 12, GUN, 2, 2) + R(x0 + 160, y - 6, 50, 12, WOODC, 2, 3) + R(x0 + 210, y - 3, x1 - x0 - 210, 6, GUN, 1.6, 1); }
function targetTop(x, y) { var s = ""; for (var i = 3; i >= 1; i--) s += circle(x, y, i * 18, i % 2 ? BONE : ORANGE, false, 2.2); return s; }
// 17: الجندي واقف ورا الحيطة (منظر من فوق)، والماسورة بتلف من جنب الحيطة ٣٠ درجة لحد الهدف
shot(17, camMove([330, 540, 1.0], [335, 520, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  var ry = 565, xb = 380, r0 = 70, a = 30 / 57.3, bp = bentPath(xb - 10, ry, 10, r0, 30, 40), ex = bp.ex, ey = bp.ey, tx = 570, ty = ey - Math.tan(a) * (tx - ex);
  s += brickWall(-300, 496, 700, 44) + T("حيطة", 120, 527, 22, INK, 800);
  s += targetTop(tx, ty);
  // خط نظر الهدف للجندي: الحيطة سادّاه
  s += op(ease((u - 0.3) / 0.5), line(tx, ty, 412, 494, GREY, 2, ' stroke-dasharray="4 7"') + crossMark(404, 496, 0.35, (u - 0.6) / 0.3));
  s += rifleTop(120, xb, ry) + '<path d="' + bp.d + '" stroke="' + INK + '" stroke-width="10" fill="none"/><path d="' + bp.d + '" stroke="' + STEELD + '" stroke-width="6" fill="none"/>';
  s += soldierTop(150, 600, t, ry);
  s += line(xb, ry, xb + 300, ry, BLUE, 3, ' stroke-dasharray="9 8"');
  var ak = ease((u - 2.2) / 0.8); if (ak > 0) s += '<path d="M' + f(xb + 170) + ' ' + f(ry) + ' A170 170 0 0 0 ' + f(xb + 170 * Math.cos(a * ak)) + ' ' + f(ry - 170 * Math.sin(a * ak)) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>' + numBox("٣٠ درجة", xb + 150, ry + 70, (u - 2.8) / 0.4, 16);
  if (u > 1.0) { var k = ((u - 1.0) % 1.6) / 1.6, dd = k * (tx - ex) / Math.cos(a); s += line(ex, ey, ex + Math.cos(a) * dd, ey - Math.sin(a) * dd, ORANGE, 2, ' stroke-dasharray="6 6"') + bullet(ex + Math.cos(a) * dd, ey - Math.sin(a) * dd, -30, { s: 1.1 }) + (k < 0.12 ? sparks(ex, ey, t, 0.5, -30) : ""); }
  return s + op(ease((u - 0.4) / 0.5), pill("Krummlauf", 320, 330, true, 30) + pill("منظر من فوق", 170, 740, false, 18));
});
// 18: الماسورة بتبوظ بعد حوالي ٣٠٠ طلقة من الاحتكاك (مقطع فيها)
shot(18, camMove([300, 540, 1.1], [320, 520, 1.2]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  var bp = bentPath(-40, 640, 260, 260, 30, 200), k = ease(u / (d * 0.85)), n = Math.round(300 * k);
  s += tube({ d: bp.d, bore: mix(BORE, "#d8c29a", k) });
  var sc = Math.floor(k * 14); for (var i = 0; i < sc; i++) { var a = (i / 14) * 0.52, x = 220 + Math.sin(a) * 273, y = 640 - 260 + Math.cos(a) * 273 - 0; s += line(x - 6, y - 2, x + 6, y + 3, INK, 1.6); }
  if (k > 0.8) s += '<path d="M' + f(300) + ' ' + f(660) + ' l10 18 l-8 10 l12 22" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>';
  var ph = (t * 2.5) % 1, L1 = 260 + 260 * 0.52 + 200, dd = ph * L1, bx, by, ba;
  if (dd < 260) { bx = -40 + dd; by = 640; ba = 0; } else if (dd < 260 + 135) { var a2 = (dd - 260) / 260; bx = 220 + Math.sin(a2) * 260; by = 640 - (260 - Math.cos(a2) * 260); ba = -a2 * 57.3; } else { var r2 = dd - 395; bx = bp.ex - Math.cos(0.52) * (200 - r2); by = bp.ey + Math.sin(0.52) * (200 - r2); ba = -30; }
  s += bullet(bx, by, ba);
  return s + numBox(ar(n) + " طلقة", 320, 300, (u - 0.2) / 0.4, 20);
});
// 19: لفة ٩٠ درجة: الرصاصة بتتكسر حتت
shot(19, camMove([300, 560, 1.05], [330, 540, 1.15]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  var r0 = 110, x0 = -60, xb = 300, y0 = 720, d0 = "M" + x0 + " " + y0 + " H" + xb + " A" + r0 + " " + r0 + " 0 0 0 " + (xb + r0) + " " + (y0 - r0) + " V200";
  s += tube({ d: d0 }) + numBox("٩٠ درجة", 220, 560, (u - 0.3) / 0.4, 18);
  var k = clamp((u - 0.8) / 1.4), cornerT = 0.6;
  if (k < cornerT) s += bullet(lerp(x0, xb + 40, k / cornerT), y0, 0);
  else {
    var e = (k - cornerT) / (1 - cornerT), cx2 = xb + 60, cy2 = y0 - 30;
    for (var i = 0; i < 5; i++) { var a = (-40 - i * 14) / 57.3, dd = e * (180 + i * 30); s += G(cx2 + Math.cos(a) * dd * 0.4, cy2 + Math.sin(a) * dd, 1, shape("M-7 -5 L6 -7 L8 4 L-5 7 Z", COPPER, false, 1.4), e * 400 + i * 60); }
    s += sparks(cx2, cy2, t, 1 - e * 0.5, -90);
  }
  return s;
});
// 20: فتخيل بقى لفة ١٨٠ درجة!
shot(20, camMove([360, 540, 1.1], [320, 520, 0.96]), function (u, d, t) {
  var s = lab(t, { trail: ease(u / 1.4) }), k = ease((u - 0.3) / 1.2);
  s += '<path d="M' + XB + ' ' + (YL + 70) + ' A' + (RR + 70) + ' ' + (RR + 70) + ' 0 0 0 ' + XB + ' ' + (YU - 70) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none" pathLength="1000" stroke-dasharray="' + f(k * 1000) + ' 2000"/>';
  return s + numBox("١٨٠ درجة", CX - 10, CY - 220, (u - 0.9) / 0.4, 24) + bulletAt(LEG + ARC * 0.5);
});
