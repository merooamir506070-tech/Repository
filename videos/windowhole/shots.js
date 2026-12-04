// خرم شباك الطيارة: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور من 2 لـ17 كلها على رسمة واحدة: قطاع الشباك (sec) بالتلات ألواح، والكاميرا بتتنقل بينهم.
var STILL = {};
var SKY1 = "#bcd3e2", SKY2 = "#e3edf2", CABIN = "#f3e2c3", WALL = "#e9e1cf", GLASSC = "#a9c3d3", PANE_IN = "#e9eef0", PANE_MID = "#b9d3e0", PANE_OUT = "#8fb4ca", AIRIN = "#c4532c", AIROUT = "#46698a", FROST = "#f4f8fa";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function calPage(x, y, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, R(-74, -80, 148, 160, BONE, 2.4, 6) + R(-74, -80, 148, 40, ORANGE, 2.4, 6) + '<circle cx="-36" cy="-80" r="6" fill="' + INK + '"/><circle cx="36" cy="-80" r="6" fill="' + INK + '"/>' + T(txt, 0, 44, 46, INK, 900)); }
function shake(t, a) { return [Math.sin(t * 61) * a, Math.cos(t * 47) * a]; }

// ── سما بسحاب ماشي ──
function cloud(x, y, s) { return G(x, y, s, '<path d="M-60 20 Q-70 -6 -40 -10 Q-34 -40 -2 -34 Q20 -56 44 -30 Q74 -30 68 0 Q80 20 56 22 Z" fill="#fbfaf5" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>'); }
function skyBg(t, sp) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SKY2 + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".35"/>', o = (t * (sp || 40)) % 1400;
  for (var i = 0; i < 9; i++) { var cx = -400 + ((hash(i) * 1400 - o) % 1400 + 1400) % 1400, cy = -100 + hash(i + 5) * 1200; s += cloud(cx, cy, 0.8 + hash(i + 2) * 0.9); }
  return s;
}
// ── الطيارة من جنب (باصة يمين) ──
// o.sq = شبابيك مربعة، o.col لون الديل، o.n عدد الشبابيك
function plane(x, y, s, ang, o) {
  o = o || {}; var g = "";
  g += shape("M-230 -10 Q-232 -34 -200 -38 L150 -40 Q215 -38 240 -12 Q246 0 230 8 L-200 14 Q-232 14 -230 -10 Z", BONE, false, 2.6);
  g += shape("M-200 -36 L-232 -120 L-196 -120 L-140 -40 Z", o.col || BLUE, true, 2.4) + shape("M-40 0 L40 0 L-30 70 L-74 70 Z", "#cfd4d8", true, 2.4);
  var n = o.n || 9;
  for (var i = 0; i < n; i++) { var wx = -140 + i * 288 / (n - 1); g += o.sq ? R(wx - 8, -26, 16, 16, GLASSC, 1.4, 1) : '<ellipse cx="' + f(wx) + '" cy="-18" rx="6" ry="8" fill="' + GLASSC + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  g += shape("M200 -28 Q220 -26 232 -14 L196 -14 Z", GLASSC, false, 1.6) + line(-226, -2, 238, -2, o.col || BLUE, 4);
  g += R(-10, 16, 64, 18, "#9aa0a6", 2, 9);   // موتور تحت الجناح
  return G(x, y, s, g, ang);
}
// ── الشباك من جوه الكابينة ──
// o: hole (لمعة الخرم)، frost (0..1 تلج)، shut (0..1 الستارة)
function windowFront(x, y, s, t, o) {
  o = o || {}; var g = "", id = "wf" + (++CLIPN);
  g += R(-170, -230, 340, 460, WALL, 2.6, 40) + '<rect x="-170" y="-230" width="340" height="460" rx="40" fill="url(#hatch)" opacity=".6"/>';
  g += '<rect x="-110" y="-160" width="220" height="320" rx="100" fill="#d8cfbb" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<clipPath id="' + id + '"><rect x="-90" y="-140" width="180" height="280" rx="88"/></clipPath>';
  var sky = '<rect x="-100" y="-150" width="200" height="300" fill="' + SKY1 + '"/>', oc = (t * 70) % 420;
  for (var i = 0; i < 4; i++) sky += cloud(((hash(i) * 420 - oc) % 420 + 420) % 420 - 210, -100 + i * 70, 0.55 + hash(i + 3) * 0.3);
  sky += '<rect x="-100" y="40" width="200" height="120" fill="#e9eef0" opacity=".55"/>';   // سحاب تحت
  if (o.frost) { sky += '<rect x="-100" y="-150" width="200" height="300" fill="' + FROST + '" opacity="' + f(0.85 * clamp(o.frost)) + '"/>'; for (var k = 0; k < 14; k++) sky += op(o.frost, G(-80 + hash(k) * 160, -120 + hash(k + 4) * 240, 0.6 + hash(k + 8) * 0.8, '<path d="M-10 0 H10 M0 -10 V10 M-7 -7 L7 7 M7 -7 L-7 7" stroke="#9fb8cc" stroke-width="2" stroke-linecap="round"/>')); }
  g += '<g clip-path="url(#' + id + ')">' + sky + (o.shut ? '<rect x="-100" y="-150" width="200" height="' + f(300 * clamp(o.shut)) + '" fill="#d8cfbb" stroke="' + INK + '" stroke-width="2"/>' : "") + '</g>';
  g += '<rect x="-90" y="-140" width="180" height="280" rx="88" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M-60 -100 Q-70 -40 -62 10" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>';   // لمعة الإزاز
  // الخرم: تحت في النص
  var hp = o.hole ? 0.6 + 0.4 * Math.sin(t * 6) : 0;
  if (hp) g += '<circle cx="0" cy="108" r="' + f(14 + 6 * hp) + '" fill="url(#glowO)" opacity=".8"/>';
  g += '<circle cx="0" cy="108" r="3.6" fill="' + INK + '"/>';
  return G(x, y, s, g);
}

// ── رسمة القطاع (السطور 2–17): الكابينة شمال، وبره يمين، والتلات ألواح ──
var XI = 190, XM = 330, XO = 462, YT = 250, YB = 800, HOLE = 740;   // أماكن الألواح، وفوق وتحت، ومكان الخرم
// o: show [0..1 لكل لوح]، hi (أنهي لوح متعلّم: 1 2 3)، gapAir (هوا بين اللوحين: 0 فاضي، 1 زي الكابينة)، push (أسهم على الخارجي)، pushMid (أسهم على اللي في النص)، crack، frost، drops، flow
function sec(t, o) {
  o = o || {}; var sh = o.show || [1, 1, 1], s = paper();
  // بره: سما خفيفة، والكابينة: لون دافي
  s += '<rect x="' + (XO + 14) + '" y="-600" width="1400" height="2200" fill="' + SKY1 + '" opacity=".55"/>';
  s += '<rect x="-600" y="-600" width="' + (600 + XI) + '" height="2200" fill="' + CABIN + '" opacity=".7"/>';
  s += '<rect x="' + XI + '" y="' + YT + '" width="' + (XO - XI) + '" height="' + (YB - YT) + '" fill="' + CABIN + '" opacity=".35"/>';
  // الهوا: كتير جوه، قليل بره
  s += dots(t, -200, 120, 380, 820, 60, AIRIN, 14) + dots(t, XI + 10, YT + 20, XM - XI - 24, YB - YT - 40, 16, AIRIN, 6);
  var ga = o.gapAir == null ? 1 : o.gapAir, ng = Math.round(16 * ga);
  if (ng) s += dots(t + 3, XM + 14, YT + 20, XO - XM - 30, YB - YT - 40, ng, AIRIN, 6);
  s += dots(t, XO + 30, 120, 500, 820, 9, AIROUT, 28);
  if (o.flow) {   // هوا بيعدّي من الخرم
    for (var k = 0; k < 5; k++) { var ph = (t * 0.9 + k / 5) % 1, px = lerp(XM - 40, XM + 70, ph), py = HOLE + Math.sin(ph * 6 + k) * 10 - ph * lerp(0, 120, hash(k)); s += op(clamp(o.flow) * (1 - Math.abs(ph - 0.5) * 1.2), circle(px, py, 6, AIRIN, false, 1.2)); }
  }
  if (o.drops) {  // رطوبة بتخرج من الخرم
    for (var j = 0; j < 6; j++) { var q = (t * 0.6 + j / 6) % 1, dx = lerp(XM - 60, XM + 60, q), dy = HOLE - 20 + Math.sin(q * 5 + j) * 14; s += op(clamp(o.drops) * Math.sin(q * 3.14), G(dx, dy, 1.8, '<path d="M0 -12 Q8 0 0 6 Q-8 0 0 -12 Z" fill="#5f9cc4" stroke="' + INK + '" stroke-width="1.2"/>')); }
  }
  // جسم الطيارة فوق وتحت
  s += shape("M-600 " + (YT - 70) + " H" + (XO + 60) + " V" + YT + " H-600 Z", "#cfd4d8", true, 2.6) + shape("M-600 " + YB + " H" + (XO + 60) + " V" + (YB + 70) + " H-600 Z", "#cfd4d8", true, 2.6);
  // الألواح
  var hl = function (n, x, w) { return o.hi === n ? '<rect x="' + f(x - w / 2 - 12) + '" y="' + (YT - 6) + '" width="' + f(w + 24) + '" height="' + (YB - YT + 12) + '" rx="10" fill="url(#glowO)" opacity="' + f(0.55 + 0.25 * Math.sin(t * 5)) + '"/>' : ""; };
  var dx3 = o.crackShake ? shake(t, 3)[0] : 0;
  if (sh[0] > 0) s += op(sh[0], hl(1, XI, 8) + R(XI - 4, YT, 8, YB - YT, PANE_IN, 2) + (o.scratch ? scratches(XI, t, o.scratch) : ""));
  if (sh[1] > 0) {
    var mg = o.midGlow ? '<rect x="' + (XM - 20) + '" y="' + YT + '" width="40" height="' + (YB - YT) + '" fill="url(#glowO)" opacity="' + f(o.midGlow * (0.5 + 0.3 * Math.sin(t * 6))) + '"/>' : "";
    s += op(sh[1], hl(2, XM, 16) + mg + R(XM - 8, YT, 16, HOLE - 7 - YT, PANE_MID, 2) + R(XM - 8, HOLE + 7, 16, YB - HOLE - 7, PANE_MID, 2) + '<rect x="' + (XM - 8) + '" y="' + YT + '" width="16" height="' + (HOLE - 7 - YT) + '" fill="url(#hatch)"/><rect x="' + (XM - 8) + '" y="' + (HOLE + 7) + '" width="16" height="' + (YB - HOLE - 7) + '" fill="url(#hatch)"/>');
  }
  if (sh[2] > 0) {
    s += op(sh[2], G(dx3, 0, 1, hl(3, XO, 26) + R(XO - 13, YT, 26, YB - YT, PANE_OUT, 2.4) + '<rect x="' + (XO - 13) + '" y="' + YT + '" width="26" height="' + (YB - YT) + '" fill="url(#hatch)"/>'));
    if (o.crack) s += crackPath(XO + dx3, 470, o.crack);
  }
  if (o.frost) s += op(o.frost, '<rect x="' + (XO - 13) + '" y="' + YT + '" width="26" height="' + (YB - YT) + '" fill="' + FROST + '" stroke="' + INK + '" stroke-width="2"/>' + frostSide(XM + 8, t, o.frost));
  if (o.push) s += pushArrows(XO - 13, t, o.push);
  if (o.pushMid) s += pushArrows(XM - 8, t, o.pushMid);
  return s;
}
function pushArrows(x, t, k) {   // أسهم برتقالي بتزق اللوح لبره (يمين)
  var s = "", a = clamp(k), wob = 6 * Math.sin(t * 7);
  for (var i = 0; i < 6; i++) { var y = YT + 50 + i * 88; s += arrow(x - 110 + wob, y, x - 6 + wob * 0.3, y, ORANGE, 5, a); }
  return s;
}
function crackPath(x, y, k) { k = clamp(k); if (k <= 0) return ""; var d = "M" + x + " " + y + " l-6 30 l10 26 l-8 34 l7 30 M" + x + " " + y + " l6 -32 l-9 -24 l8 -36 M" + (x - 2) + " " + (y + 60) + " l-12 18"; return '<path d="' + d + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="400" stroke-dashoffset="' + f(400 * (1 - k)) + '" stroke-linejoin="round"/>'; }
function scratches(x, t, k) { var s = ""; for (var i = 0; i < 4; i++) { var y = 380 + i * 70; s += op(clamp(k * 3 - i * 0.5), line(x - 30, y, x + 30, y + 20, "#9a9384", 2)); } return s; }
function frostSide(x, t, k) { var s = ""; for (var i = 0; i < 10; i++) s += op(k, G(x + 20 + hash(i) * 90, YT + 40 + hash(i + 3) * (YB - YT - 80), 0.8 + hash(i + 6) * 0.6, '<path d="M-10 0 H10 M0 -10 V10 M-7 -7 L7 7 M7 -7 L-7 7" stroke="#6f93ab" stroke-width="2.4" stroke-linecap="round"/>')); return s; }
// ميزان بيشيل وزن
function weight(x, y, k, t) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, shape("M-60 0 L-44 -90 L44 -90 L60 0 Z", "#5d6168", true, 2.6) + '<path d="M-20 -90 Q0 -130 20 -90" stroke="' + INK + '" stroke-width="8" fill="none"/>' + T("٤٠٠", 0, -34, 34, "#fff", 900) + T("كيلو", 0, -6, 18, "#fff", 700), Math.sin(t * 3) * 3); }
// عداد الارتفاع: عمود بعلامات من ٠ لـ١٢ كيلو
function altimeter(x, y, h, km, k) {
  if (k <= 0) return ""; var s = R(x - 18, y - h, 36, h, BONE, 2.4, 8);
  for (var i = 0; i <= 12; i++) { var yy = y - i / 12 * h; s += line(x - 18, yy, x - (i % 3 ? 6 : 0), yy, INK, 2); if (i % 3 === 0) s += T(ar(i), x - 34, yy + 7, 20, INK, 700); }
  var yk = y - km / 12 * h; s += R(x - 14, yk, 28, y - yk - 4, ORANGE, 0, 4) + arrow(x + 60, yk, x + 22, yk, ORANGE, 4, 1);
  return op(k, s);
}
// كابينة مقطوعة (دايرة جسم الطيارة من قدام) فيها ناس وهوا
function fuselageCut(x, y, r, t, dense) {
  var id = "fc" + (++CLIPN), s = circle(x, y, r + 14, "#cfd4d8", true, 2.6) + '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath>';
  var inn = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + CABIN + '"/>' + dots(t, x - r, y - r, 2 * r, 2 * r, dense, AIRIN, 12);
  inn += R(x - r, y + r * 0.35, 2 * r, r, "#b9ad95", 2);
  for (var i = -1; i <= 1; i++) inn += seat(x + i * r * 0.55, y + r * 0.35, t, i);
  s += '<g clip-path="url(#' + id + ')">' + inn + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return s;
}
function seat(x, y, t, i) { return R(x - 26, y - 70, 52, 70, BLUE, 2, 8) + circle(x, y - 92 + Math.sin(t * 2 + i) * 2, 18, SKIN, false, 2) + '<path d="M' + (x - 18) + ' ' + (y - 98) + ' Q' + x + ' ' + (y - 120) + ' ' + (x + 18) + ' ' + (y - 98) + '" fill="#2b2b2b" stroke="' + INK + '" stroke-width="1.4"/>'; }
function thermo(x, y, k, t) { if (k <= 0) return ""; var lv = lerp(0.85, 0.12, ease(k)); return R(x - 16, y - 200, 32, 200, BONE, 2.4, 16) + circle(x, y + 10, 28, BLUE, false, 2.4) + R(x - 8, y - 190 * lv, 16, 190 * lv, BLUE, 0, 6) + line(x + 16, y - 100, x + 30, y - 100, INK, 2) + T("٠", x + 44, y - 94, 22, INK, 700); }
// لوح فيه فتحة (مربعة أو مدوّرة)، و stress بيبيّن الضغط عند الزوايا
function skinPanel(x, y, w, h, rr, t, o) {
  o = o || {}; var s = R(x - w / 2, y - h / 2, w, h, "#cfd4d8", 2.6, 6) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + w + '" height="' + h + '" fill="url(#hatch)"/>';
  for (var i = 0; i < 6; i++) s += circle(x - w / 2 + 16, y - h / 2 + 24 + i * (h - 48) / 5, 3, "#8a8f96", false, 1) + circle(x + w / 2 - 16, y - h / 2 + 24 + i * (h - 48) / 5, 3, "#8a8f96", false, 1);
  s += R(x - 70, y - 90, 140, 180, GLASSC, 2.6, rr);
  if (o.stress) { var cs = rr < 20 ? [[-70, -90], [70, -90], [-70, 90], [70, 90]] : []; for (var j = 0; j < cs.length; j++) s += '<circle cx="' + f(x + cs[j][0]) + '" cy="' + f(y + cs[j][1]) + '" r="' + f(26 + 8 * Math.sin(t * 7 + j)) + '" fill="url(#glowO)" opacity="' + f(clamp(o.stress)) + '"/>'; }
  if (o.flowLines) {   // خطوط الضغط بتلف حوالين الفتحة
    for (var q = 0; q < 4; q++) { var off = 110 + q * 22; s += op(o.flowLines, '<rect x="' + f(x - off * 0.75) + '" y="' + f(y - off) + '" width="' + f(off * 1.5) + '" height="' + f(off * 2) + '" rx="' + f(rr < 20 ? 4 : off * 0.7) + '" fill="none" stroke="' + (rr < 20 ? ORANGE : OLIVE) + '" stroke-width="2" stroke-dasharray="8 8" stroke-dashoffset="' + f(-t * 30) + '" opacity=".7"/>'); }
  }
  if (o.crack) s += '<path d="M' + (x + 70) + ' ' + (y - 90) + ' l18 -16 l10 -24 l22 -10 l8 -26" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-dasharray="200" stroke-dashoffset="' + f(200 * (1 - clamp(o.crack))) + '"/>';
  return s;
}

// ═════════ المشاهد ═════════
// ── السطر 0: شباك الطيارة من جوه، والخرم بيلمع ──
shot(0, camMove([320, 520, 1.0], [320, 600, 1.7]), function (u, d, t) {
  return skyBg(t, 10) + '<rect x="-600" y="-600" width="1840" height="2200" fill="' + WALL + '"/>' + windowFront(320, 520, 1.25, t, { hole: u > 0.8 }) + ring(320, 655, 34, t, ease((u - 1.0) / 0.6)) + qMark(470, 360, (u - 1.6) / 0.4, t);
});
// ── السطر 1: الطيارة فوق السحاب، مقفولة خالص؟ ──
shot(1, camMove([320, 540, 1.3], [320, 520, 1.05]), function (u, d, t) {
  var s = skyBg(t, 60) + plane(320, 520 + 8 * Math.sin(t * 1.5), 1.1, -3);
  s += G(320, 360, pop((u - 0.6) / 0.4), R(-26, -10, 52, 42, ORANGE, 2.4, 6) + '<path d="M-16 -10 V-26 a16 16 0 0 1 32 0 V-10" stroke="' + INK + '" stroke-width="6" fill="none"/>');
  return s + qMark(470, 330, (u - 1.4) / 0.4, t);
});
// ── السطر 2: التلات ألواح بيظهروا ورا بعض ──
shot(2, camMove([330, 520, 0.95], [330, 530, 1.0]), function (u, d, t) {
  var k = [ease((u - 0.3) / 0.5), ease((u - 1.1) / 0.5), ease((u - 1.9) / 0.5)];
  return sec(t, { show: k }) + callout("١", XI, 210, (u - 0.3) / 0.3) + callout("٢", XM, 210, (u - 1.1) / 0.3) + callout("٣", XO, 210, (u - 1.9) / 0.3)
    + T("جوه", 80, 140, 30, ORANGE, 800) + T("بره", 580, 140, 30, BLUE, 800);
});
// ── السطر 3: اللوح الداخلي: بلاستيك رفيع ضد الخدوش ──
shot(3, camMove([300, 520, 1.25], [230, 520, 1.45]), function (u, d, t) {
  var hx = lerp(40, XI - 30, ease((u - 1.6) / 0.8)) + Math.sin(t * 8) * (u > 2.4 ? 4 : 0);
  var hand = G(hx, 470, 1, shape("M-120 -20 L0 -20 Q20 -20 20 0 Q20 20 0 20 L-120 20 Z", SKIN, false, 2.2) + R(-10, -26, 32, 16, SKIN, 2, 8));
  return sec(t, { hi: 1, scratch: ease((u - 2.4) / 0.8) }) + hand + label(XI, 600, 175, 700, "بلاستيك رفيع", OLIVE, ease((u - 0.6) / 0.8));
});
// ── السطر 4: اللوح اللي في النص، وفيه الخرم ──
shot(4, camMove([300, 560, 1.3], [330, 660, 1.75]), function (u, d, t) {
  return sec(t, { hi: 2 }) + ring(XM, HOLE, 30, t, ease((u - 1.2) / 0.5)) + label(XM, HOLE, 200, 600, "الخرم", ORANGE, ease((u - 1.4) / 0.7));
});
// ── السطر 5: اللوح الخارجي: البطل الحقيقي ──
shot(5, camMove([400, 540, 1.3], [440, 520, 1.45]), function (u, d, t) {
  var star = G(XO, 200, pop((u - 1.2) / 0.4), '<path d="M0 -30 L9 -9 L31 -9 L13 5 L20 27 L0 14 L-20 27 L-13 5 L-31 -9 L-9 -9 Z" fill="#f2c26a" stroke="' + INK + '" stroke-width="2.2"/>', Math.sin(t * 3) * 10);
  return sec(t, { hi: 3 }) + star + label(XO, 380, 580, 330, "اللوح الخارجي", OLIVE, ease((u - 0.3) / 0.8));
});
// ── السطر 6: الطيارة بتطلع لحد أحداشر كيلو ──
shot(6, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease(u / (d * 0.8)), km = 11 * k, py = lerp(900, 420, k);
  var s = skyBg(t, 30) + '<rect x="-600" y="' + f(1000 + k * 500) + '" width="1840" height="900" fill="#c9d3a0" stroke="' + INK + '" stroke-width="2.6"/>';
  s += plane(290, py, 0.75, -14 * (1 - k * 0.7));
  return s + altimeter(560, 880, 620, km, 1) + numBox(ar(Math.round(km)) + " كم", 470, 160, (u - 0.2) / 0.3, 22);
});
// ── السطر 7: الهوا بره: ربع الضغط ──
shot(7, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = skyBg(t, 20);
  s += card(60, 240, 240, 420) + T("على الأرض", 180, 290, 26, INK, 800) + dots(t, 80, 320, 200, 320, 44, AIROUT, 20);
  s += op(ease((u - 1.0) / 0.5), card(340, 240, 240, 420) + T("فوق", 460, 290, 26, INK, 800) + dots(t, 360, 320, 200, 320, 11, AIROUT, 20));
  return s + numBox("¼", 460, 760, (u - 1.8) / 0.3, 30) + arrow(330, 450, 360, 450, INK, 3, ease((u - 1.2) / 0.4));
});
// ── السطر 8: جوه الكابينة بيضغطوا الهوا ──
shot(8, camMove([320, 540, 1.05], [320, 520, 1.15]), function (u, d, t) {
  var s = skyBg(t, 20) + fuselageCut(320, 520, 230, t, Math.round(lerp(14, 70, ease((u - 0.5) / 1.5))));
  s += G(120, 230, pop((u - 0.6) / 0.4), R(-34, -24, 68, 48, "#9aa0a6", 2.4, 8) + gearS(0, 0, 16, t, 1.2, "#6e737a", 8));   // كومبريسور صغير بيضخ هوا
  s += arrows(t, 150, 260, 230, 330, 4, AIRIN, 40);
  return s + label(320, 420, 520, 210, "هوا مضغوط", ORANGE, ease((u - 1.4) / 0.7));
});
// ── السطر 9: الهوا بيزق الشباك لبره بقوة ٤٠٠ كيلو ──
shot(9, camMove([380, 540, 1.0], [400, 520, 1.1]), function (u, d, t) {
  return sec(t, { push: ease((u - 0.4) / 0.8) }) + weight(560, 470, (u - 2.4) / 0.4, t) + label(XO, 760, 560, 935, "بيزق لبره", ORANGE, ease((u - 1.0) / 0.7));
});
// ── السطر 10: هنا ييجي دور الخرم ──
shot(10, camMove([330, 620, 1.3], [330, HOLE, 2.6]), function (u, d, t) {
  return sec(t, {}) + ring(XM, HOLE, 22, t, ease((u - 0.4) / 0.5)) + '<circle cx="' + XM + '" cy="' + HOLE + '" r="' + f(18 + 8 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity=".7"/>';
});
// ── السطر 11: الهوا بيعدّي من الخرم فيبقى نفس الضغط ──
shot(11, camMove([360, 640, 1.6], [380, 540, 1.05]), function (u, d, t) {
  var ga = ease((u - 0.6) / 1.6);
  return sec(t, { gapAir: lerp(0.2, 1, ga), flow: 1 }) + label(XM + 60, 420, 580, 230, "نفس الضغط", BLUE, ease((u - 2.0) / 0.7)) + tag("=", (XI + XM) / 2 + 60, 160, (u - 2.4) / 0.3, BLUE, 40);
});
// ── السطر 12: اللوح اللي في النص مرتاح، والحمل كله على الخارجي ──
shot(12, camMove([380, 540, 1.05], [400, 530, 1.1]), function (u, d, t) {
  return sec(t, { push: ease((u - 1.6) / 0.6) }) + check(XM, 170, (u - 0.6) / 0.3, 0.8) + label(XM, 520, 230, 140, "مرتاح", OLIVE, ease((u - 0.8) / 0.6)) + label(XO, 780, 560, 935, "شايل الحمل", ORANGE, ease((u - 2.4) / 0.6));
});
// ── السطر 13: اللوح الخارجي اتشرخ ──
STILL[13] = 0;
shot(13, camMove([430, 500, 1.3], [450, 480, 1.6]), function (u, d, t) {
  var c = ease((u - 1.6) / 0.6);
  return sec(t, { push: 1, crack: c, crackShake: u > 1.6 && u < 2.4 }) + (u > 1.6 ? tag("طق!", 560, 300, (u - 1.6) / 0.3, ORANGE) : "");
});
// ── السطر 14: اللوح اللي في النص بيستلم الشغل لحد ما الطيارة تنزل ──
shot(14, camMove([400, 530, 1.1], [360, 560, 1.0]), function (u, d, t) {
  var m = ease((u - 0.4) / 0.8), k = ease((u - 2.4) / 2.2);
  var s = sec(t, { push: 1 - m, pushMid: m, crack: 1, midGlow: m, gapAir: lerp(1, 0.3, m) });
  s += G(470, 150, 1, card(-120, -70, 240, 140) + '<g transform="translate(0 0)">' + plane(lerp(-60, 50, k), lerp(-30, 40, k), 0.32, 8 * (1 - k)) + '</g>' + line(-110, 48, 110, 48, INK, 2.4));
  return s + label(XM, 780, 300, 935, "بيستلم الشغل", OLIVE, ease((u - 1.0) / 0.7));
});
// ── السطر 15: لوح احتياطي مستني دوره ──
shot(15, camMove([330, 540, 1.2], [330, 520, 1.35]), function (u, d, t) {
  var a = t * 2;
  var clock = G(XM + 160, 260, pop((u - 0.8) / 0.4), circle(0, 0, 46, BONE, false, 2.6) + line(0, 0, Math.cos(a) * 32, Math.sin(a) * 32, INK, 3) + line(0, 0, Math.cos(a / 12) * 20, Math.sin(a / 12) * 20, INK, 4) + circle(0, 0, 4, INK, false, 0));
  return sec(t, { hi: 2 }) + clock + tag("احتياطي", XM - 100, 860, (u - 0.3) / 0.4, OLIVE, 32);
});
// ── السطر 16: الخرم بيطلّع الرطوبة ──
shot(16, camMove([330, 620, 1.3], [330, 690, 1.8]), function (u, d, t) {
  return sec(t, { drops: ease((u - 1.4) / 0.6) }) + label(XM + 40, HOLE - 30, 520, 560, "رطوبة", BLUE, ease((u - 2.0) / 0.6));
});
// ── السطر 17: بره -٥٥ درجة، ومن غير الخرم الشباك يتلج ──
shot(17, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var fr = ease((u - 3.6) / 1.6);
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + WALL + '"/>' + windowFront(170, 600, 0.8, t, { hole: true }) + windowFront(470, 600, 0.8, t, { frost: fr });
  s += T("بالخرم", 170, 820, 28, OLIVE, 800) + op(ease((u - 3.2) / 0.4), T("من غيره", 470, 820, 28, ORANGE, 800));
  s += G(320, 330, 1, thermo(0, 0, ease((u - 0.4) / 1.4), t)) + numBox("-٥٥°", 320, 400, (u - 1.6) / 0.3, 22);
  return s + check(170, 910, (u - 4.6) / 0.3, 0.8) + crossMark(470, 910, 0.8, (u - 5.0) / 0.3);
});
// ── السطر 18: عمرك ما هتلاقي شباك طيارة مربع ──
shot(18, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 1.8) / 0.8), rr = lerp(4, 70, k);
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + WALL + '"/>' + skinPanel(320, 520, 360, 520, rr, t, {});
  return s + (u < 1.9 ? crossMark(320, 520, 1.4, (u - 0.8) / 0.3) : check(320, 830, (u - 2.6) / 0.3));
});
// ── السطر 19: طيارة Comet بشبابيك مربعة في الخمسينات ──
shot(19, camMove([300, 560, 1.15], [340, 540, 1.3]), function (u, d, t) {
  var s = skyBg(t, 50) + plane(300, 560 + 8 * Math.sin(t * 1.4), 1.05, -2, { sq: true, col: "#8a6a4a", n: 8 });
  s += calPage(480, 260, "١٩٥٠", (u - 0.3) / 0.4) + T("الخمسينات", 480, 380, 26, BLUE, 800);
  return s + tag("Comet", 250, 760, (u - 2.0) / 0.4, OLIVE, 34) + ring(180, 541, 26, t, ease((u - 3.2) / 0.5));
});
// ── السطر 20: الضغط اتجمّع عند زوايا الفتحة وشرخ جسم الطيارة ──
STILL[20] = 0;
shot(20, camMove([320, 520, 1.0], [370, 440, 1.5]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + WALL + '"/>' + skinPanel(320, 520, 360, 520, 4, t, { flowLines: ease((u - 2.0) / 0.8), stress: ease((u - 3.6) / 0.6), crack: ease((u - 5.6) / 1.2) });
  return s + calPage(140, 180, "١٩٥٤", (u - 0.2) / 0.4) + label(390, 430, 560, 240, "الزاوية", ORANGE, ease((u - 4.2) / 0.6)) + (u > 5.6 ? tag("شرخ!", 470, 760, (u - 5.6) / 0.3, ORANGE) : "");
});
// ── السطر 21: من ساعتها كل الشبابيك مدوّرة ──
shot(21, camMove([320, 540, 1.4], [320, 520, 1.0]), function (u, d, t) {
  var s = skyBg(t, 50) + plane(320, 420 + 6 * Math.sin(t * 1.5), 1.1, -2) + skinPanel(320, 800, 300, 260, 70, t, { flowLines: 1 });
  return s + check(500, 660, (u - 1.2) / 0.3, 0.9);
});
