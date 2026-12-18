
// ══════════════════════════════════════════════════════════════════
// الموبايل تحت المخدة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: أوضة النوم room() (من فيديو الشاحن) للسطور 0 و15 و18 و20،
// وقطاع المخدة pillowSec() للسطور 5–6، ومقطع البطارية cell() للسطور 7–13.
// ══════════════════════════════════════════════════════════════════
var COTTON = "#f4efe2", FOAM = "#e8d79c", FOAMD = "#c9b46a", PILC = "#f1ead8", BURN = "#3a2a20", BLUEL = "#5aa0e6";
// مخدة بسيطة من الجنب
function pillowS(x, y, w, h, col) {
  var d = "M" + f(-w / 2) + " 0 C" + f(-w / 2) + " " + f(-h * 0.75) + " " + f(-w * 0.3) + " " + f(-h / 2) + " 0 " + f(-h / 2) + " C" + f(w * 0.3) + " " + f(-h / 2) + " " + f(w / 2) + " " + f(-h * 0.75) + " " + f(w / 2) + " 0 C" + f(w / 2) + " " + f(h * 0.75) + " " + f(w * 0.3) + " " + f(h / 2) + " 0 " + f(h / 2) + " C" + f(-w * 0.3) + " " + f(h / 2) + " " + f(-w / 2) + " " + f(h * 0.75) + " " + f(-w / 2) + " 0 Z";
  return G(x, y, 1, shape(d, col || PILC, true, 2.6) + line(-w * 0.3, 0, w * 0.3, 0, INK, 1.4, ' opacity=".3"'));
}
// ══ قطاع المخدة (رسمة واحدة للسطور 5–6) ══
// o: {heat (0..1)، trap (الحرارة بترجع)، fill (حشو قطن وإسفنج يظهر)، open (الموبايل في الهوا من غير مخدة)}
var PSX = 320, PSY = 600, PW = 560, PHH = 340;
function pillowPath() { var w = PW, h = PHH; return "M" + f(PSX - w / 2) + " " + PSY + " C" + f(PSX - w / 2) + " " + f(PSY - h * 0.75) + " " + f(PSX - w * 0.3) + " " + f(PSY - h / 2) + " " + PSX + " " + f(PSY - h / 2) + " C" + f(PSX + w * 0.3) + " " + f(PSY - h / 2) + " " + f(PSX + w / 2) + " " + f(PSY - h * 0.75) + " " + f(PSX + w / 2) + " " + PSY + " C" + f(PSX + w / 2) + " " + f(PSY + h * 0.75) + " " + f(PSX + w * 0.3) + " " + f(PSY + h / 2) + " " + PSX + " " + f(PSY + h / 2) + " C" + f(PSX - w * 0.3) + " " + f(PSY + h / 2) + " " + f(PSX - w / 2) + " " + f(PSY + h * 0.75) + " " + f(PSX - w / 2) + " " + PSY + " Z"; }
function pillowSec(t, o) {
  o = o || {}; var s = paper(), d = pillowPath(), heat = o.heat || 0, fill = o.fill == null ? 1 : o.fill;
  s += '<path d="' + d + '" fill="' + COTTON + '" stroke="' + INK + '" stroke-width="3"/>';
  var inner = "";
  // ألياف القطن: خطوط متموجة
  for (var i = 0; i < 22; i++) { var y = PSY - 150 + i * 14, x0 = PSX - 260 + hash(i) * 40, dd = "M" + f(x0) + " " + f(y); for (var k = 1; k < 12; k++) dd += " Q" + f(x0 + k * 44 - 22) + " " + f(y + (k % 2 ? -8 : 8) + Math.sin(t * 1.2 + i + k) * 2) + " " + f(x0 + k * 44) + " " + f(y); inner += op(fill * 0.55, '<path d="' + dd + '" stroke="#cbbf9e" stroke-width="2" fill="none"/>'); }
  // خلايا الإسفنج (بفقاعات هوا محبوسة)
  for (var j = 0; j < 26; j++) { var cx = PSX - 230 + hash(j + 3) * 460, cy = PSY - 120 + hash(j + 7) * 240; if (Math.abs(cy - PSY) < 30 && Math.abs(cx - PSX) < 130) continue; inner += op(fill, circle(cx, cy, 12 + hash(j + 11) * 10, FOAM, false, 1.6) + circle(cx - 4, cy - 4, 3, "#fff", false, 0)); }
  if (heat > 0) inner += '<ellipse cx="' + PSX + '" cy="' + PSY + '" rx="' + f(120 + 140 * heat) + '" ry="' + f(50 + 70 * heat) + '" fill="url(#glowO)" opacity="' + f(0.5 + 0.5 * heat) + '"/>';
  // الحرارة بترجع من جوه المخدة
  if (o.trap) for (var a = 0; a < 8; a++) {
    var ang = a / 8 * 6.283, p = (t * 0.7 + a * 0.13) % 1, rmax = 0.82, r = p < 0.5 ? p / 0.5 * rmax : (1 - p) / 0.5 * rmax;
    var x = PSX + Math.cos(ang) * (110 + 140 * r), y = PSY + Math.sin(ang) * (30 + 110 * r);
    inner += op(o.trap, circle(x, y, 9, p < 0.5 ? ORANGE : "#e8743f", false, 1.4));
    if (p > 0.45 && p < 0.6) inner += op(o.trap, T("✕", PSX + Math.cos(ang) * 255, PSY + Math.sin(ang) * 145, 22, ORANGE, 900));
  }
  s += clipD(d, inner);
  // الموبايل في النص (من الجنب)
  s += R(PSX - 110, PSY - 12, 220, 24, "#2c2c30", 2.4, 8) + R(PSX - 102, PSY - 14, 204, 5, "#5a6a80", 0, 2);
  s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return s;
}
// جرس إشعار
function bell(x, y, s, t, k) { return pbub(x, y, k, G(0, 0, s || 1, shape("M-20 10 C-20 -18 -12 -30 0 -30 C12 -30 20 -18 20 10 L26 18 L-26 18 Z", "#f2c14e", false, 2.4) + circle(0, 24, 6, "#f2c14e", false, 2) + circle(18, -24, 9, ORANGE, false, 1.8), Math.sin(t * 12) * 14)); }
// مخ بسيط من الجنب
function brainS(x, y, s, glow) { var g = ""; if (glow > 0) g += '<ellipse cx="0" cy="0" rx="90" ry="70" fill="url(#glowO)" opacity="' + f(glow) + '"/>'; g += shape("M-60 10 C-70 -30 -40 -56 -6 -54 C30 -60 64 -36 62 0 C64 26 40 40 16 36 C0 48 -30 46 -40 34 C-56 34 -62 24 -60 10 Z", "#eba7a6", true, 2.4); g += '<path d="M-40 -20 q14 -12 26 0 q12 12 26 -2 M-44 10 q16 -10 30 2 q14 10 30 -4 M-10 -44 q-4 20 8 30" stroke="' + INK + '" stroke-width="2" fill="none" opacity=".6"/>'; return G(x, y, s || 1, g); }
// الموبايل وشاشته فيها أيقونات وضع الطيران وعدم الإزعاج
function phoneModes(x, y, s, t, a, b) {
  var g = R(-72, -142, 144, 284, "#2c2c30", 2.6, 20) + R(-62, -126, 124, 252, SCREEN, 1.6, 8) + R(-16, -136, 32, 5, "#555", 0, 2);
  var row = function (yy, on, icon) { return R(-52, yy - 26, 104, 52, on ? "#3b6fd0" : "#3a4048", 1.4, 14) + icon + R(10, yy - 11, 34, 22, on ? GLOWG : "#666", 1.2, 11) + circle(on ? 33 : 21, yy, 9, "#fff", false, 1.2); };
  var plane = G(-28, -50, 0.55, '<path d="M-24 0 L24 0 M0 -4 L-12 -22 L-6 -22 L10 -4 M0 4 L-12 22 L-6 22 L10 4 M-24 0 L-30 -8 L-26 -8 L-20 -2 M-24 0 L-30 8 L-26 8 L-20 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  var moon = G(-28, 40, 1, '<path d="M4 -14 A14 14 0 1 0 12 10 A11 11 0 1 1 4 -14 Z" fill="#fff"/>');
  g += row(-50, a, plane) + row(40, b, moon);
  return G(x, y, s, g);
}
// zzz نوم
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
// موبايل سايح
function melted(x, y, s, t) {
  var g = '<path d="M-90 -30 C-80 -60 60 -70 90 -40 C110 -20 100 10 80 16 C70 40 76 70 60 74 C50 76 48 40 30 22 C0 30 -40 26 -60 20 C-64 44 -70 60 -82 58 C-94 54 -84 30 -92 6 C-100 -4 -98 -18 -90 -30 Z" fill="#262427" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M-60 -36 C-20 -50 40 -50 70 -34" stroke="#4a4650" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 -14 C-10 -20 30 -22 56 -10" stroke="#6b3a2a" stroke-width="3" fill="none" opacity=".8"/>';
  return G(x, y, s, g);
}

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: بتحط الموبايل تحت المخدة وإنت نايم؟ أوعى… كارثة!
shot(0, camMove([300, 620, 1.15], [170, 630, 1.75]), function (u, d, t) {
  var h = ease((u - 1.2) / 1.6), fl = ease((u - (d - 1.4)) / 0.5);
  return room(t, { phone: "under", hot: h }) + flame(150, 600, 0.8, t, fl * 0.9) + tag("كارثة!", 170, 480, (u - (d - 1.2)) / 0.4, ORANGE, 30);
});
// 1: ليه حاجة صغيرة كده تبقى خطر؟
shot(1, camMove([320, 540, 1.0], [320, 530, 1.1]), function (u, d, t) {
  return paper() + pillowS(320, 700, 460, 200) + phoneFace(320, 560, 0.7, t, { pct: 60 }) + qMark(320, 300, (u - 0.3) / 0.5, t, 1) + flame(470, 560, 0.6, t, ease((u - 1.0) / 0.5));
});
// 2: الموبايل وهو بيشحن بيسخن، وده طبيعي
shot(2, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var v = lerp(0.25, 0.5, ease((u - 0.3) / 1.2));
  return paper() + phoneFace(240, 540, 1.3, t, { pct: 72, bolt: 1, plug: 1, hot: 0.45 }) + heatWaves(240, 300, 160, t, ease((u - 0.3) / 0.6), 3) +
    thermo(480, 640, 0.9, v, 0.3) + check(480, 330, (u - (d - 1.0)) / 0.4) + tag("طبيعي", 480, 820, (u - (d - 0.9)) / 0.4, OLIVE, 28);
});
// 3: الكهربا داخلة البطارية، وجزء منها بيتحول لحرارة
shot(3, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var C = [[60, 980], [100, 900], [150, 800], [180, 720]], s = paper() + cableD(C) + flowDots(C, t, 5, FIREY, 0.8);
  s += phoneFace(180, 560, 0.95, t, { pct: 75, bolt: 1, hot: 0.3 * ease((u - 1.6) / 0.8) });
  var k1 = ease((u - 0.4) / 0.8), k2 = ease((u - 1.6) / 0.8);
  s += arrow(290, 520, 470, 380, OLIVE, 7, k1) + arrow(290, 560, 470, 700, ORANGE, 7, k2);
  s += pbub(520, 330, (u - 0.9) / 0.4, packS(0, 0, 0.55, 0, t)) + op(k1, T("البطارية", 520, 440, 28, OLIVE, 900));
  s += pbub(520, 760, (u - 2.0) / 0.4, '<ellipse rx="70" ry="50" fill="url(#glowO)"/>' + flame(0, 20, 0.7, t, 1)) + op(k2, T("حرارة", 520, 860, 30, ORANGE, 900));
  return s;
});
// 4: بيتخلص من الحرارة في الهوا اللي حواليه
shot(4, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var s = paper() + R(90, 760, 460, 18, WOODL, 2.4, 4) + R(110, 778, 14, 200, WOOD, 2, 2) + R(516, 778, 14, 200, WOOD, 2, 2);
  s += phoneFace(320, 600, 1.0, t, { pct: 80, hot: 0.4 * (1 - ease((u - 0.6) / 1.6)) });
  s += heatWaves(320, 410, 260, t, 1, 4) + arrows(t, 420, 600, 600, 600, 3, ORANGE, 80) + arrows(t, 220, 600, 40, 600, 3, ORANGE, 80);
  for (var i = 0; i < 8; i++) { var p = (t * 0.25 + i / 8) % 1; s += op(Math.sin(p * Math.PI) * 0.7, circle(80 + hash(i) * 480, 900 - p * 760, 6, "#bcd8e8", false, 1.2)); }
  return s + tag("الهوا", 320, 240, (u - 0.8) / 0.4, BLUE, 30);
});
// 5: المخدة قطن وإسفنج، عازل حراري
shot(5, camMove([320, 600, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.8);
  return pillowSec(t, { fill: k, heat: 0.25 }) + label(160, 520, 120, 330, "قطن", GREY, ease((u - 0.8) / 0.6)) + label(470, 660, 520, 870, "إسفنج", FOAMD, ease((u - 1.4) / 0.6)) +
    nb("عازل حراري", 320, 230, (u - 2.2) / 0.4, 26);
});
// 6: الحرارة بتتحبس جوه
shot(6, camMove([320, 600, 1.12], [320, 600, 1.3]), function (u, d, t) {
  var h = ease((u - 0.3) / 2.4);
  return pillowSec(t, { heat: 0.3 + 0.7 * h, trap: ease((u - 0.2) / 0.5) }) + G(545, 860, 0.4, thermo(0, 0, 1, 0.4 + 0.55 * h, h));
});
// 7: طبقتين موجبة وسالبة
shot(7, camMove([320, 560, 0.95], [320, 560, 1.02]), function (u, d, t) {
  return cellBg(t, {}) + label(450, 340, 560, 170, "موجب +", ORANGE, ease((u - 1.0) / 0.6)) + label(450, 760, 560, 920, "سالب −", BLUE, ease((u - 1.9) / 0.6));
});
// 8: بينهم غشا أرفع من شعرة راسك
shot(8, camMove([320, 560, 1.02], [280, 545, 1.15]), function (u, d, t) {
  return cellBg(t, {}) + label(150, 539, 40, 940, "غشا", OLIVE, ease((u - 0.3) / 0.6)) +
    inset(450, 380, 130, R(-130, -60, 260, 34, "#8a6a4a", 2, 16) + T("شعرة", 0, -76, 26, INK, 800) + R(-130, 24, 260, 4, SEPC, 1.4, 1) + T("الغشا", 0, 62, 26, OLIVE, 800), (u - 1.4) / 0.5);
});
// 9: الحرارة زادت، الغشا بيسيح ويتخرم
shot(9, camMove([320, 560, 1.0], [300, 540, 1.35]), function (u, d, t) {
  var m = ease((u - 0.8) / 1.6);
  return cellBg(t, { heat: lerp(0.3, 0.75, ease(u / 1.0)), melt: m }) + nb("بيسيح", 300, 440, (u - 1.4) / 0.4, 24);
});
// 10: الطبقتين يلمسوا بعض: ماس
shot(10, camMove([300, 540, 1.4], [300, 545, 1.7]), function (u, d, t) {
  var s = ease((u - 0.4) / 1.4);
  return cellBg(t, { heat: 0.75, melt: 1, short: s }) + nb("ماس!", 300, 400, (u - 1.9) / 0.4, 26);
});
// 11: الدايرة: حرارة ← ماس ← حرارة، وبتسرع
shot(11, camMove([320, 530, 1.05], [320, 530, 1.12]), function (u, d, t) {
  var sp = 0.4 + u * 0.35, a = (u * sp) * 360, h = Math.min(1, 0.75 + u * 0.06);
  var loop = '<circle r="150" fill="none" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 12" opacity=".5"/>' +
    '<g transform="rotate(' + f(a) + ')">' + arrow(-150, 0, -130, -75, ORANGE, 6, 1) + arrow(150, 0, 130, 75, ORANGE, 6, 1) + '</g>' +
    G(0, -150, 1, circle(0, 0, 62, ORANGE, false, 3) + T("حرارة", 0, 10, 30, "#fff", 900)) + G(0, 150, 1, circle(0, 0, 62, FIREY, false, 3) + T("ماس", 0, 10, 30, INK, 900));
  return cellBg(t, { heat: h, melt: 1, short: 1 }) + '<rect x="-400" y="-300" width="1500" height="1700" fill="' + PAPER + '" opacity=".72"/>' + pbub(320, 540, (u - 0.2) / 0.5, loop);
});
// 12: thermal runaway: الحرارة بتجري لوحدها
shot(12, camMove([320, 540, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var v = Math.min(1, 0.55 + u * 0.12);
  return cellBg(t, { heat: 1, melt: 1, short: 1 }) + nb("thermal runaway", 320, 960, (u - 0.2) / 0.5, 24);
});
// 13: البطارية تنفخ، وتطلّع دخان، وتولّع
shot(13, camMove([320, 500, 1.0], [320, 480, 0.9]), function (u, d, t) {
  var sw = ease((u - 0.2) / 1.2), fi = ease((u - 1.8) / 0.8);
  return cellBg(t, { heat: 1, melt: 1, short: 1, swell: sw, fire: fi });
});
// 14: التعليمات: ما تحطش الموبايل تحت المخدة وهو بيشحن
shot(14, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + pbub(320, 420, (u - 0.1) / 0.5, card(-230, -230, 460, 400, "#fbf8f0") + T("تعليمات الأمان", 0, -170, 34, INK, 900) + line(-190, -140, 190, -140, INK, 2) +
    R(-190, -110, 380, 14, "#e4ddcc", 0, 7) + R(-190, -80, 300, 14, "#e4ddcc", 0, 7) +
    T("ما تحطش الموبايل تحت", 0, -14, 30, ORANGE, 900) + T("المخدة وهو بيشحن", 0, 30, 30, ORANGE, 900) +
    '<path d="M-170 48 L' + f(-170 + 340 * ease((u - 2.6) / 0.8)) + ' 48" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>' +
    R(-190, 80, 340, 14, "#e4ddcc", 0, 7) + R(-190, 110, 260, 14, "#e4ddcc", 0, 7));
  s += tag("أبل", 190, 170, (u - 0.6) / 0.4, INK, 26) + tag("سامسونج", 450, 170, (u - 1.2) / 0.4, BLUE, 26);
  s += noSign(320, 800, (u - (d - 2.4)) / 0.5, t, pillowS(0, 20, 170, 80) + G(0, -26, 1, R(-50, -6, 100, 12, "#2c2c30", 2, 4)) + cableD([[50, -20], [90, 30], [110, 80]]));
  return s;
});
// 15: الإشعارات والنور بيصحّوا مخك
shot(15, camMove([260, 620, 1.35], [220, 600, 1.55]), function (u, d, t) {
  var fl = (Math.floor(t * 1.6) % 3 === 0) ? 1 : 0, s = room(t, { cable: false });
  s += op(fl, '<ellipse cx="' + PH[0] + '" cy="' + (PH[1] - 20) + '" rx="120" ry="70" fill="url(#glowW)"/>');
  s += bell(300, 540, 0.9, t, (u - 0.4) / 0.4) + bell(240, 500, 0.7, t + 1, (u - 0.9) / 0.4);
  s += inset(150, 440, 85, brainS(0, 0, 1, 0.6 + 0.4 * fl), (u - 1.8) / 0.5);
  return s;
});
// 16: النور الأزرق بيقلل الميلاتونين
shot(16, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.2), s = paper();
  s += '<ellipse cx="200" cy="520" rx="200" ry="260" fill="' + BLUEL + '" opacity="' + f(0.18 + 0.05 * Math.sin(t * 4)) + '"/>';
  s += phoneFace(200, 520, 1.0, t, { scr: "#3d7fd0" }) + arrows(t, 290, 520, 390, 520, 3, BLUEL, 120);
  s += R(440, 300, 110, 460, "#f8f2e4", 2.6, 20) + R(452, 312 + 436 * k * 0.8, 86, 436 * (1 - k * 0.8), "#8a7fc4", 2, 14) + '<rect x="452" y="' + f(312 + 436 * k * 0.8) + '" width="86" height="' + f(436 * (1 - k * 0.8)) + '" fill="url(#hatch)"/>';
  s += G(495, 250, 1.4, '<path d="M4 -14 A14 14 0 1 0 12 10 A11 11 0 1 1 4 -14 Z" fill="#f2c14e" stroke="' + INK + '" stroke-width="1.6"/>') + T("ميلاتونين", 495, 820, 28, "#6a5fa4", 900) + op(k, arrow(600, 400, 600, 680, ORANGE, 5, k));
  return s;
});
// 17: الإشعاع؟ يُحتمل… بس مفيش دليل أكيد
shot(17, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + phoneFace(320, 600, 0.9, t, { pct: 50 });
  for (var i = 0; i < 4; i++) { var p = (t * 0.5 + i / 4) % 1; s += op((1 - p) * 0.8, '<circle cx="320" cy="600" r="' + f(140 + p * 200) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 10"/>'); }
  s += qMark(320, 270, (u - 0.2) / 0.4, t, 0.8);
  s += tag("يُحتمل", 170, 880, (u - 2.0) / 0.4, ORANGE, 30) + tag("مفيش دليل أكيد", 430, 960, (u - (d - 2.8)) / 0.4, BLUE, 28);
  return s;
});
// 18: حط الموبايل على ترابيزة بعيد عن راسك
shot(18, camMove([330, 620, 1.05], [520, 640, 1.05]), function (u, d, t) {
  var mv = ease((u - 0.8) / 2.0);
  return room(t, { move: mv }) + check(715, 600, (u - (d - 1.0)) / 0.4, 0.8);
});
// 19: وضع الطيران أو عدم الإزعاج
shot(19, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  return paper() + phoneModes(320, 540, 1.6, t, u > 0.8, u > 1.6) + op(ease((u - 0.8) / 0.3), T("وضع الطيران", 320, 280, 30, BLUE, 900)) + op(ease((u - 1.6) / 0.3), T("عدم الإزعاج", 320, 840, 30, BLUE, 900)) + zzz(470, 400, t, ease((u - 1.8) / 0.4));
});
// 20: ٢٠١٤، بنت ١٣ سنة في تكساس صحيت على ريحة حريق
shot(20, camMove([300, 620, 1.1], [170, 620, 1.5]), function (u, d, t) {
  var sm = ease((u - 2.6) / 1.0);
  return room(t, { phone: "under", girl: 1, hot: 0.7 }) + smoke(150, 600, t, sm, 6) + tag("٢٠١٤", 120, 380, (u - 0.2) / 0.4, BLUE, 30) + tag("تكساس", 330, 380, (u - 1.2) / 0.4, OLIVE, 28) + nb("١٣ سنة", 230, 460, (u - 1.8) / 0.4, 20);
});
// 21: الموبايل ساح والمخدة اتحرقت
shot(21, camMove([320, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + pillowS(320, 620, 520, 260);
  s += '<ellipse cx="320" cy="600" rx="' + f(80 + 60 * ease((u - 0.2) / 1.2)) + '" ry="' + f(40 + 30 * ease((u - 0.2) / 1.2)) + '" fill="' + BURN + '" stroke="#6b4a2a" stroke-width="6" opacity=".9"/>';
  s += melted(320, 590, 1.0, t) + smoke(320, 560, t, 0.8, 5);
  return s + label(250, 590, 120, 380, "ساح", ORANGE, ease((u - 0.8) / 0.6)) + label(430, 650, 520, 860, "اتحرقت", ORANGE, ease((u - 1.8) / 0.6));
});
// 22: مشهد المتابعة: لايك وتابعنا
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
