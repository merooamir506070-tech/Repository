// ══════════════ فيديو «أوعى تسيب الأكل المطبوخ بره التلاجة طول الليل» ══════════════
// العالم 640×1045 والنص (320, 522). رسمتين مشتركتين: المطبخ بالليل (kitchen) والميكروسكوب (micro).
var NIGHTW = "#c9cfdc", NIGHTL = "#b7bed0", DAYW = "#efe3c6", MARB = "#e9e6df", CAB = "#b98a54", CABD = "#8a6a3e", FRIDGE = "#f4f6f6", POTC = "#b9bec4";
var RICE = "#fbf7ea", RED = "#d9483e", GRN = "#3f9a4f", TOX = "#7bbf3a", BACT = "#9a6fb5", BACTD = "#6f4a8a", FIRE = "#f08a2e", WATERD = "#8fc0dc";
var FLY = 900, CTOP = 640, ZX = 150;

// ══ الحلة ══ (x, y) = نص قاعدتها. o.steam: بخار 0..1، o.open: الغطا مرفوع، o.fire: نار تحتها، o.boil
function pot(x, y, s, t, o) {
  o = o || {}; var g = "";
  if (o.fire) for (var i = 0; i < 7; i++) { var h = (34 + 12 * Math.sin(t * 11 + i * 1.9)) * o.fire; g += shape("M" + f(-90 + i * 30) + " 26 q-14 -" + f(h * 0.6) + " 0 -" + f(h) + " q14 " + f(h * 0.45) + " 0 " + f(h), i % 2 ? FIRE : "#f2c14e", false, 1.4); }
  g += R(-120, -150, 22, 20, POTC, 2.4, 6) + R(98, -150, 22, 20, POTC, 2.4, 6);
  g += R(-100, -170, 200, 170, POTC, 3, 10) + '<rect x="-100" y="-170" width="200" height="170" rx="10" fill="url(#hatch)"/>' + line(-90, -130, -90, -20, "#fff", 4, ' opacity=".5"');
  if (o.open) { g += E(0, -170, 100, 18, RICE, 2.4); for (var r = 0; r < 14; r++) g += E(-80 + hash(r) * 160, -172 + (hash(r + 3) - 0.5) * 16, 7, 3, "#fff", 0.8); }
  if (o.boil) for (var b = 0; b < 8; b++) { var p = wrap(t * 1.4 + b / 8, 0, 1); g += op(1 - p, circle(-80 + hash(b) * 160, -170 - p * 30, 5 + 5 * p, "#fff", false, 1.2)); }
  var ly = o.open ? -30 : 0;
  g += G(o.open ? 60 : 0, ly, 1, '<path d="M-108 -172 Q0 -214 108 -172 Z" fill="' + POTC + '" stroke="' + INK + '" stroke-width="3"/>' + R(-16, -214, 32, 16, INK, 0, 6), o.open ? 18 : 0);
  if (o.steam) for (var k = 0; k < 4; k++) { var q = wrap(t * 0.35 + k / 4, 0, 1); g += op(o.steam * Math.sin(q * Math.PI) * 0.8, '<path d="M' + f(-45 + k * 30) + ' ' + f(-200 - q * 150) + ' q14 -22 0 -44 q-14 -22 0 -44" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
// طبق رز
function plate(x, y, s, t, o) {
  o = o || {}; var g = E(0, 0, 120, 34, BONE, 2.6) + E(0, -4, 84, 20, "#ece2cc", 1.6) + shape("M-70 -8 Q0 -70 70 -8 Z", o.fried ? "#e2b860" : RICE, true, 2.4);
  for (var i = 0; i < 18; i++) g += E(-56 + hash(i) * 112, -14 - hash(i + 4) * 34, 6, 3, o.fried ? "#f4d98a" : "#fff", 0.8, ' transform="rotate(' + f(hash(i + 9) * 180) + ' ' + f(-56 + hash(i) * 112) + ' ' + f(-14 - hash(i + 4) * 34) + ')"');
  if (o.fried) for (var j = 0; j < 8; j++) g += circle(-50 + hash(j + 20) * 100, -16 - hash(j + 30) * 26, 5, j % 2 ? "#6fae4a" : "#e0683a", false, 1);
  if (o.steam) for (var k = 0; k < 3; k++) { var q = wrap(t * 0.4 + k / 3, 0, 1); g += op(o.steam * Math.sin(q * Math.PI) * 0.8, '<path d="M' + f(-30 + k * 30) + ' ' + f(-60 - q * 110) + ' q12 -18 0 -36 q-12 -18 0 -36" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'); }
  return G(x, y, s, g);
}
// بكتيرة (عصاية) مرسومة حوالين 0,0
function bact(x, y, s, rot, t, col) {
  var w = Math.sin((t || 0) * 8 + x) * 6, g = '<path d="M-38 0 q-14 ' + f(w) + ' -30 0 M38 0 q14 ' + f(-w) + ' 30 0" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  g += R(-38, -14, 76, 28, col || BACT, 2.4, 14) + R(-26, -6, 30, 6, "#fff", 0, 3, ' opacity=".35"') + circle(10, 2, 4, BACTD, false, 0);
  return G(x, y, s, g, rot || 0);
}
// بوغ: البكتيرة جوه قشرة. open 0..1 القشرة بتتفتح
function spore(x, y, s, t, open) {
  open = open || 0; var g = "";
  g += op(1 - open * 0.6, E(-open * 30, 0, 58, 36, "#d9c48c", 3, ' stroke-dasharray="' + (open > 0 ? "60 8" : "0") + '"') + E(-open * 30, 0, 48, 27, "#c9b077", 0) + '<ellipse cx="' + f(-open * 30) + '" cy="0" rx="58" ry="36" fill="url(#hatch)"/>');
  g += op(open > 0.05 ? 1 : 0.9, bact(open * 50, 0, 0.75, 0, t));
  return G(x, y, s, g);
}
// سحابة سم خضرا
function toxin(x, y, s, t, k) {
  if (k <= 0) return ""; var b = 1 + 0.06 * Math.sin(t * 4 + x);
  return op(k, G(x, y, s * b, shape("M-40 16 C-64 16 -64 -16 -40 -16 C-36 -40 0 -46 10 -26 C24 -44 56 -36 52 -10 C70 -6 66 18 46 18 Z", TOX, false, 2.2) + circle(-12, -4, 4, INK, false, 0) + circle(14, -4, 4, INK, false, 0) + '<path d="M-10 8 q12 -6 24 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'));
}
// ساعة حيطة. h = الساعة (عشري)
function clockW(x, y, s, h, k) {
  if (k != null && k <= 0) return ""; var g = circle(0, 0, 60, "#fbf8ee", false, 3) + circle(0, 0, 4, INK, false, 0);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += line(Math.sin(a) * 50, -Math.cos(a) * 50, Math.sin(a) * 56, -Math.cos(a) * 56, INK, i % 3 ? 2 : 4); }
  var ah = h / 12 * 6.283, am = (h % 1) * 6.283;
  g += line(0, 0, Math.sin(ah) * 30, -Math.cos(ah) * 30, INK, 6) + line(0, 0, Math.sin(am) * 46, -Math.cos(am) * 46, ORANGE, 3.4);
  return G(x, y, (s || 1) * (k == null ? 1 : pop(k)), g);
}
// ترمومتر كبير من ٠ لـ١٠٠. v = الدرجة. band: شريط منطقة الخطر 0..1
function thermo(x, y, h, v, t, band, marks) {
  var top = y - h, yv = function (c) { return y - 40 - (h - 60) * c / 100; }, s = "";
  s += R(x - 34, top - 20, 68, h + 30, "#fbf8ee", 3, 34) + circle(x, y, 42, RED, false, 3);
  if (band) s += op(band * (0.7 + 0.3 * Math.sin(t * 5)), R(x - 30, yv(60), 60, yv(5) - yv(60), "#f3b0a0", 0, 4));
  s += R(x - 12, yv(clamp(v / 100) * 100), 24, y - yv(clamp(v / 100) * 100), RED, 2, 10);
  for (var c = 0; c <= 100; c += 10) s += line(x + 18, yv(c), x + 30, yv(c), INK, 2);
  if (marks) marks.forEach(function (m) { s += line(x - 36, yv(m[0]), x - 64, yv(m[0]), INK, 2.4) + T(m[1], x - 70, yv(m[0]) + 9, 26, m[2] || INK, 900, "end"); });
  return s;
}
function yT(y, h, c) { return y - 40 - (h - 60) * c / 100; }
// شمس صغيرة وقمر
function moon(x, y, s) { return G(x, y, s, shape("M10 -40 A42 42 0 1 0 10 40 A32 32 0 1 1 10 -40 Z", "#f2d77e", false, 2.4)); }

// ══ المطبخ ══ o.day: النهار، o.clock: الساعة، o.door: باب التلاجة 0..1، o.potX، o.pot: خيارات الحلة، o.noPot
function kitchen(t, o) {
  o = o || {}; var day = o.day || 0, s = '<rect x="-600" y="-600" width="1840" height="1600" fill="' + (day ? DAYW : NIGHTW) + '"/>';
  for (var i = -10; i < 20; i++) s += line(i * 70, -600, i * 70, CTOP - 150, day ? "#e2d4b2" : NIGHTL, 1.4);
  // الشباك
  s += R(40, 160, 170, 200, day ? "#bfe0f0" : "#2e3a5c", 3, 4) + (day ? sunS(150, 230, 34, t) : moon(150, 230, 0.8) + op(0.6 + 0.4 * Math.sin(t * 3), circle(80, 200, 3, "#fff", false, 0) + circle(190, 320, 2.5, "#fff", false, 0))) + line(125, 160, 125, 360, INK, 3) + line(40, 260, 210, 260, INK, 3);
  // ساعة الحيطة
  s += clockW(320, 210, 0.9, o.clock == null ? 11 : o.clock);
  // الرخامة والدواليب
  s += R(-200, CTOP, 680, 26, MARB, 3, 4) + '<rect x="-200" y="' + (CTOP + 26) + '" width="680" height="' + (FLY - CTOP - 26) + '" fill="' + CAB + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var c = 0; c < 4; c++) s += R(-170 + c * 160, CTOP + 50, 140, 200, "#c99a64", 2.4, 4) + R(-110 + c * 160, CTOP + 140, 20, 6, INK, 0, 3);
  s += '<rect x="-600" y="' + FLY + '" width="1840" height="600" fill="' + (day ? "#cdbb98" : "#9aa0b2") + '"/>' + line(-600, FLY, 1240, FLY, INK, 3);
  // البوتاجاز (شعلة على الرخامة شمال)
  s += R(10, CTOP - 12, 180, 14, "#3b3f46", 2, 4);
  // التلاجة يمين
  var dr = o.door || 0;
  s += R(470, 330, 170, 570, FRIDGE, 3, 12) + line(470, 520, 640, 520, INK, 2.4);
  if (dr > 0) { s += R(474, 524, 162, 372, "#fff6c8", 0) + op(dr, R(474, 524, 162, 372, "#fff3b0", 0, 0, ' opacity=".6"')); for (var sh = 0; sh < 3; sh++) s += line(478, 620 + sh * 90, 632, 620 + sh * 90, GREY, 3); }
  s += R(478, 420, 10, 70, GREY, 2, 4) + (dr > 0 ? G(470, 520, 1, shape("M0 0 L" + f(-150 * dr) + " " + f(-20 * dr) + " L" + f(-150 * dr) + " " + f(400 + 20 * dr) + " L0 380 Z", FRIDGE, true, 3)) : R(478, 560, 10, 90, GREY, 2, 4));
  if (o.boxes) s += o.boxes;
  if (!o.noPot) s += pot(o.potX == null ? 300 : o.potX, CTOP, 0.85, t, o.pot || { steam: 0.3 });
  if (!day) s += '<rect x="-600" y="-600" width="1840" height="1700" fill="#1c2340" opacity=".18"/>';
  return s;
}
function box(x, y, s, col) { return G(x, y, s, R(-50, -46, 100, 46, "#eef6f8", 2.6, 6) + R(-54, -56, 108, 14, col || "#6fa6d6", 2.4, 5) + '<rect x="-50" y="-30" width="100" height="30" fill="' + RICE + '" opacity=".8"/>'); }

// ══ الميكروسكوب: دايرة كبيرة فيها حبات رز ونقط مية ══
function micro(t, o) {
  o = o || {}; var s = paper(), inner = '<rect x="-300" y="-300" width="600" height="600" fill="' + (o.bg || "#eef3e6") + '"/>';
  for (var i = 0; i < 6; i++) inner += G(-170 + (i % 3) * 170, -130 + Math.floor(i / 3) * 250, 1, E(0, 0, 70, 30, RICE, 2.4) + '<ellipse rx="70" ry="30" fill="url(#hatch)"/>', hash(i) * 60 - 30);
  for (var w = 0; w < 5; w++) inner += circle(-200 + hash(w + 7) * 400, -200 + hash(w + 2) * 400, 14 + hash(w) * 10, "#cfe6f2", false, 1.6);
  inner += o.inner || "";
  s += '<circle cx="320" cy="520" r="290" fill="' + INK + '"/>' + G(320, 520, 1, clipD("M-270 0 A270 270 0 1 0 270 0 A270 270 0 1 0 -270 0 Z", inner)) + '<circle cx="320" cy="520" r="270" fill="none" stroke="#5a5650" stroke-width="10"/>';
  return s;
}
// بكتيريا بتعوم جوه الميكروسكوب (n عدد)
function swim(t, n, k, col) { var s = ""; for (var i = 0; i < n; i++) { var a = t * 0.4 + i * 2.1, x = Math.sin(a + i) * 190 * hash(i + 1), y = Math.cos(a * 0.8 + i * 1.3) * 190 * hash(i + 5); s += op(clamp(k * n - i), bact(x, y, 0.8, a * 40, t, col)); } return s; }
// إيد على البطن ودواير دوخة
function dizzy(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var a = t * 3 + i * 2.1; s += op(k, star(x + Math.cos(a) * 50, y + Math.sin(a) * 16, 12, "#f2c14e")); } return s; }

// ════════════════ المشاهد ════════════════
// 0: الأكل على الرخامة بالليل وزيزو بيطفي النور ويمشي
shot(0, camMove([320, 560, 1.0], [300, 560, 1.12]), function (u, d, t) {
  var s = kitchen(t, { clock: 23 + u * 0.08 }), k = ease((u - 1.4) / 1.6);
  s += zizo(lerp(ZX + 40, -140, k), FLY, 0.8, t, { hand: [60, -300] });
  s += tag("طول الليل", 320, 330, (u - 1.0) / 0.4, BLUE, 26) + tag("أوعى!", 300, 440, (u - 2.6) / 0.4, RED, 40);
  return s;
});
// 1: النار بتموّت الميكروبات… يبقى المشكلة فين؟
shot(1, camMove([300, 600, 1.2], [300, 560, 1.0]), function (u, d, t) {
  var s = kitchen(t, { potX: 100, pot: { fire: 1, steam: 1 } });
  for (var i = 0; i < 4; i++) { var k = ease((u - 0.3 - i * 0.2) / 0.5); s += op(1 - k * 0.7, bact(40 + i * 40, 440 - i * 20, 0.6, i * 30, t)) + crossMark(40 + i * 40, 440 - i * 20, 0.3, (u - 0.5 - i * 0.2) / 0.3); }
  s += qMark(470, 300, (u - 1.6) / 0.4, t);
  return s;
});
// 2: الأكل بيبرد شوية بشوية: البخار بيقل والساعة بتجري
shot(2, camMove([320, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var p = clamp(u / d), s = kitchen(t, { clock: 21 + p * 2, pot: { steam: 1 - p } });
  s += op(1, card(470 - 300, 380, 120, 80) + T(ar(Math.round(lerp(95, 62, p))) + "°", 470 - 240, 434, 34, RED, 900));
  s += arrow(230, 360, 230, 460, BLUE, 5, ease((u - 0.8) / 1.2)) + tag("بيبرد", 300, 330, (u - 1.6) / 0.4, BLUE, 26);
  return s;
});
// 3: تحت ستين درجة: منطقة الخطر
shot(3, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var v = lerp(80, 50, ease((u - 0.3) / 2.0)), s = paper() + thermo(320, 900, 700, v, t, ease((u - 2.0) / 0.5), [[60, "60°", RED]]);
  s += pot(140, 900, 0.6, t, { steam: 0.4 });
  s += tag("منطقة الخطر", 320, 140, (u - 3.0) / 0.4, RED, 30) + sparkle(320, yT(900, 700, 30), t, ease((u - 2.2) / 0.4), 4, 80);
  return s;
});
// 4: من خمسة لستين… ودي حرارة المطبخ بالليل
shot(4, camMove([320, 520, 1.05], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + thermo(320, 900, 700, 25 + Math.sin(t) * 0.5, t, 1, [[60, "60°", RED], [5, "5°", BLUE]]);
  s += numBox("5° – 60°", 320, 120, (u - 0.4) / 0.4, 30);
  s += op(ease((u - 2.0) / 0.4), line(360, yT(900, 700, 25), 450, yT(900, 700, 25), INK, 3) + moon(520, yT(900, 700, 25) - 70, 0.7)) + tag("المطبخ بالليل", 510, yT(900, 700, 25) + 10, (u - 2.2) / 0.4, BLUE, 22);
  return s;
});
// 5: البكتيريا لاقية أكل وميّة ودفا
shot(5, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = micro(t, { inner: swim(t, 6, 1) + op(0.25 + 0.1 * Math.sin(t * 3), '<rect x="-300" y="-300" width="600" height="600" fill="#f2a65a"/>') });
  s += tag("أكل", 140, 180, (u - 0.8) / 0.4, OLIVE, 26) + tag("ميّة", 320, 140, (u - 1.4) / 0.4, BLUE, 26) + tag("دفا", 500, 180, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
// 6: البكتيرة بتبقى اتنين كل عشرين دقيقة
shot(6, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.4), s = paper();
  if (k < 0.98) s += bact(320, 480, 2.2 + k * 0.4, 0, t);
  s += op(k, bact(320 - 150 * k, 480, 2.0, 0, t) + bact(320 + 150 * k, 480, 2.0, 0, t));
  s += clockW(320, 780, 1.1, 0.333 * ease((u - 0.4) / 2.2)) + numBox("20 دقيقة", 320, 920, (u - 1.8) / 0.4, 28);
  return s;
});
// 7: في تمن ساعات… أكتر من ستاشر مليون
shot(7, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var p = ease((u - 0.3) / 4.4), n = Math.floor(p * 24), s = paper();
  var show = Math.min(120, Math.pow(2, Math.min(n, 7)));
  for (var i = 0; i < show; i++) s += bact(80 + (i % 10) * 54, 250 + Math.floor(i / 10) * 44, 0.42, hash(i) * 180, t);
  s += card(150, 820, 340, 110) + T(fmt(Math.pow(2, n)), 320, 893, 44, ORANGE, 900);
  s += clockW(110, 140, 0.8, p * 8) + tag("تمن ساعات", 330, 140, (u - 0.2) / 0.4, BLUE, 26);
  return s;
});
function fmt(n) { return ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
// 8: الصبح: أسخّنه والبكتيريا تموت
shot(8, camMove([300, 560, 1.0], [240, 540, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = kitchen(t, { day: 1, clock: 8, potX: lerp(300, 100, k), pot: { fire: ease((u - 1.4) / 0.4), steam: 0.6 } });
  s += zizo(ZX + 160, FLY, 0.8, t, { hand: [-60, -320], smile: 1 });
  s += tag("أسخّنه", 380, 340, (u - 1.6) / 0.4, ORANGE, 30);
  return s;
});
// 9: المفاجأة: البكتيريا وهي بتتكاثر بتطلّع سموم
shot(9, camMove([320, 520, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var inner = swim(t, 5, 1), tk = ease((u - 1.2) / 1.6);
  for (var i = 0; i < 5; i++) { var a = t * 0.4 + i * 2.1, x = Math.sin(a + i) * 190 * hash(i + 1), y = Math.cos(a * 0.8 + i * 1.3) * 190 * hash(i + 5); inner += toxin(x + 30, y - 40, 0.7 * tk, t, tk); }
  var s = micro(t, { inner: inner }) + tag("المفاجأة!", 320, 140, (u - 0.2) / 0.4, ORANGE, 30) + label(380, 470, 520, 880, "سموم", GRN, ease((u - 2.0) / 0.5), 28);
  return s;
});
// 10: السموم مش بتتأثر بالتسخين حتى لو غلّيت الأكل
shot(10, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + R(160, 820, 320, 30, "#3b3f46", 2.4, 6) + pot(320, 820, 1.4, t, { fire: 1, boil: 1, open: 1, steam: 1 });
  for (var i = 0; i < 4; i++) s += toxin(220 + i * 66, 560 + Math.sin(t * 2 + i) * 14, 0.6, t, 1);
  s += numBox("100°", 520, 300, (u - 0.6) / 0.4, 30) + check(140, 300, (u - 2.0) / 0.4) + tag("السم لسه موجود", 320, 160, (u - 2.2) / 0.4, GRN, 24);
  return s;
});
// 11: البكتيريا ممكن تموت… بس السم يفضل في الطبق
shot(11, camMove([320, 560, 1.0], [320, 600, 1.15]), function (u, d, t) {
  var s = paper() + plate(320, 720, 2.0, t, { steam: 0.6 });
  for (var i = 0; i < 3; i++) { var x = 220 + i * 100, y = 560 - (i % 2) * 40, kk = ease((u - 0.4) / 0.6); s += op(1 - kk * 0.6, bact(x, y, 0.8, i * 30, t, kk > 0.5 ? GREY : BACT)) + crossMark(x, y, 0.3, (u - 0.6 - i * 0.15) / 0.3); }
  s += toxin(250, 640, 0.9, t, ease((u - 1.6) / 0.4)) + toxin(400, 650, 0.8, t, ease((u - 1.8) / 0.4)) + tag("السم يفضل", 320, 360, (u - 2.0) / 0.4, RED, 30);
  return s;
});
// 12: Bacillus cereus بيحب الرز والمكرونة
shot(12, camMove([320, 520, 1.15], [320, 520, 1.0]), function (u, d, t) {
  var s = micro(t, { inner: swim(t, 5, ease(u / 0.8)) });
  s += tag("Bacillus cereus", 320, 140, (u - 0.6) / 0.4, BACTD, 30);
  s += pbub(130, 900, (u - 1.8) / 0.4, card(-80, -60, 160, 120) + G(0, 30, 0.5, plate(0, 0, 1, t))) + pbub(510, 900, (u - 2.2) / 0.4, card(-80, -60, 160, 120) + '<path d="M-50 10 q12 -40 24 0 q12 -40 24 0 q12 -40 24 0 q12 -40 24 0" stroke="#e2b860" stroke-width="8" fill="none"/>' + '<path d="M-50 30 q12 -40 24 0 q12 -40 24 0 q12 -40 24 0 q12 -40 24 0" stroke="#d9a84a" stroke-width="8" fill="none"/>');
  return s;
});
// 13: بيعمل قشرة زي الدرع فيستحمل الطبخ
shot(13, camMove([320, 520, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.0), s = paper();
  s += k < 0.5 ? bact(320, 500, 2.6, 0, t) : spore(320, 500, 2.4, t, 0);
  var fk = ease((u - 1.8) / 0.5);
  for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283, h = (40 + 14 * Math.sin(t * 9 + i)) * fk; s += G(320 + Math.cos(a) * 210, 500 + Math.sin(a) * 150, 1, shape("M-12 0 q-8 -" + f(h * 0.6) + " 0 -" + f(h) + " q8 " + f(h * 0.4) + " 0 " + f(h), FIRE, false, 1.4), a * 57.3 + 90); }
  s += label(360, 420, 500, 230, "قشرة", OLIVE, ease((u - 1.0) / 0.5), 28) + tag("عايش!", 320, 860, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 14: الرز بيبرد على الرخامة: البوغ يصحى ويطلّع سمّه
shot(14, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var op1 = ease((u - 0.9) / 1.0), s = paper() + plate(320, 900, 1.2, t, { steam: 1 - ease(u / 1.2) });
  s += spore(320, 480, 2.4, t, op1) + toxin(470, 380, 1.1, t, ease((u - 2.2) / 0.5));
  s += thermo(90, 800, 380, lerp(60, 28, ease(u / 2)), t, 1) + tag("يصحى", 320, 220, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});
// 15: حلل اللحمة والشوربة الكبيرة بتبرد من برا بس من جوه لأ
shot(15, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var p = ease((u - 0.4) / 4.0), s = paper(), x = 320, y = 820;
  s += R(110, y - 420, 420, 420, POTC, 3, 14) + R(110, y - 420, 420, 420, "url(#hatch)", 0, 14);
  var core = lerp(190, 90, p);
  s += R(128, y - 404, 384, 388, "#9cc6e6", 2, 8) + '<ellipse cx="' + x + '" cy="' + (y - 210) + '" rx="' + f(core * 1.1) + '" ry="' + f(core) + '" fill="#e8835a" opacity=".9"/>' + '<ellipse cx="' + x + '" cy="' + (y - 210) + '" rx="' + f(core * 0.6) + '" ry="' + f(core * 0.55) + '" fill="#d9483e" opacity=".8"/>';
  for (var i = 0; i < 6; i++) s += bact(x + Math.cos(t * 0.6 + i) * core * 0.5, y - 210 + Math.sin(t * 0.7 + i * 2) * core * 0.4, 0.55, i * 40, t);
  s += label(140, y - 360, 120, 230, "برا بارد", BLUE, ease((u - 1.0) / 0.5), 24) + label(x, y - 210, 470, 220, "جوه دافي", RED, ease((u - 2.0) / 0.5), 24);
  s += clockW(320, 930, 0.7, 1 + p * 4);
  return s;
});
// 16: الريحة والطعم ممكن يبقوا طبيعيين
shot(16, camMove([300, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = kitchen(t, { day: 1, clock: 8, noPot: 1 }) + plate(380, CTOP - 4, 0.9, t, { steam: 0.5 });
  s += zizo(ZX + 30, FLY, 0.8, t, { hand: [70, -330], smile: 1, lean: 8 });
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.6 + i / 3, 0, 1); s += op(1 - q, '<path d="M' + f(360 - q * 120) + ' ' + f(560 - q * 60) + ' q10 -14 20 0 q10 14 20 0" stroke="' + OLIVE + '" stroke-width="4" fill="none"/>'); }
  s += check(400, 300, (u - 1.0) / 0.4) + tag("طبيعي؟!", 400, 420, (u - 2.2) / 0.4, RED, 28) + toxin(380, 540, 0.5, t, ease((u - 2.4) / 0.4));
  return s;
});
// 17: ترجيع ومغص وإسهال بعد ساعة بس
shot(17, camMove([300, 560, 1.0], [260, 560, 1.15]), function (u, d, t) {
  var s = kitchen(t, { day: 1, clock: 9, noPot: 1 }) + plate(380, CTOP - 4, 0.9, t);
  s += zizo(ZX + 30 + Math.sin(t * 20) * 2, FLY, 0.8, t, { hand: [24, -340], lean: 10 }) + dizzy(ZX + 34, 450, t, ease((u - 0.4) / 0.4));
  s += wordChip("ترجيع", 420, 260, (u - 0.6) / 0.4, "#f8e0d8") + wordChip("مغص", 420, 340, (u - 1.0) / 0.4, "#f8e0d8") + wordChip("إسهال", 420, 420, (u - 1.4) / 0.4, "#f8e0d8");
  s += numBox("ساعة واحدة", 320, 1000, (u - 3.0) / 0.4, 26);
  return s;
});
// 18: الحل: التلاجة في خلال ساعتين
shot(18, camMove([360, 560, 1.0], [400, 560, 1.06]), function (u, d, t) {
  var dr = ease((u - 0.6) / 0.6) - ease((u - 3.2) / 0.5), mv = ease((u - 1.4) / 1.4);
  var s = kitchen(t, { clock: 19 + 2 * ease(u / 3), door: dr, noPot: 1 });
  s += pot(lerp(300, 555, mv), lerp(CTOP, 700, mv), lerp(0.85, 0.55, mv), t, { steam: 0.3 * (1 - mv) });
  s += zizo(ZX + 60 + 120 * mv, FLY, 0.8, t, { hand: [120, -330] });
  s += numBox("ساعتين بالكتير", 320, 120, (u - 1.0) / 0.4, 28);
  return s;
});
// 19: لو الجو فوق ٣٢ درجة: ساعة واحدة بس
shot(19, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f6e2b8"/>' + sunS(470, 260, 90, t) + thermo(170, 900, 640, lerp(20, 36, ease((u - 0.2) / 1.6)), t, 0, [[32, "32°", RED]]);
  s += clockW(450, 640, 1.6, 1 * ease((u - 1.8) / 1.0)) + numBox("ساعة واحدة", 450, 900, (u - 2.4) / 0.4, 28);
  return s;
});
// 20: قسّم الحلة الكبيرة في علب صغيرة
shot(20, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4), s = paper();
  s += op(1 - k, pot(320, 640, 1.4, t, { open: 1, steam: 0.6 }));
  for (var i = 0; i < 3; i++) { var x = lerp(320, 140 + i * 180, k); s += op(k, box(x, 640 + Math.sin(t * 2 + i) * 2, 1.3, ["#6fa6d6", "#e08a5a", "#7fb07a"][i])); for (var j = 0; j < 2; j++) { var q = wrap(t * 0.9 + j / 2 + i * 0.3, 0, 1); s += op(k * Math.sin(q * Math.PI), '<path d="M' + f(x - 10 + j * 20) + ' ' + f(560 - q * 160) + ' q10 -18 0 -36 q-10 -18 0 -36" stroke="#fff" stroke-width="6" fill="none"/>'); } }
  s += tag("أسرع", 320, 300, (u - 2.2) / 0.4, OLIVE, 32) + arrows(t, 320, 470, 320, 360, 3, BLUE, 400);
  return s;
});
// 21: حطه وهو دافي: التلاجة معمولة لكده
shot(21, camMove([420, 560, 1.0], [470, 600, 1.15]), function (u, d, t) {
  var bx = "", k = ease((u - 0.3) / 1.4);
  for (var i = 0; i < 3; i++) bx += box(lerp(300 + i * 30, 510 + i * 50, k), lerp(CTOP, 610 + (i % 2) * 90, k), 0.55, ["#6fa6d6", "#e08a5a", "#7fb07a"][i]);
  var s = kitchen(t, { clock: 21, door: 1 - ease((u - 2.4) / 0.5), noPot: 1, boxes: bx });
  s += crossMark(300, 420, 0.5, (u - 0.2) / 0.3) + tag("دافي؟ عادي", 300, 330, (u - 0.6) / 0.4, OLIVE, 26) + check(550, 260, (u - 2.8) / 0.4);
  return s;
});
// 22: سخّنه لحد ما يطلع بخار من كل حتة
shot(22, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper(), on = 1;
  s += R(60, 360, 520, 360, "#e8e4da", 3, 18) + R(90, 400, 340, 280, "#2b2d33", 2.6, 10) + R(450, 400, 100, 280, "#d6d0c2", 2.4, 8);
  for (var b = 0; b < 6; b++) s += circle(475 + (b % 2) * 50, 450 + Math.floor(b / 2) * 50, 12, "#fbf8ee", false, 2);
  s += R(96, 406, 328, 268, "#f2d77e", 0, 8, ' opacity="' + f(0.35 + 0.1 * Math.sin(t * 4)) + '"');
  s += G(260, 640, 1, G(0, 0, 1, plate(0, 0, 1.1, t, { steam: ease((u - 0.8) / 1.0) }), Math.sin(t * 2) * 4));
  for (var i = 0; i < 6; i++) { var q = wrap(t * 0.4 + i / 6, 0, 1); s += op(ease((u - 1.2) / 0.6) * Math.sin(q * Math.PI), '<path d="M' + f(100 + i * 70) + ' ' + f(340 - q * 160) + ' q14 -22 0 -44 q-14 -22 0 -44" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>'); }
  s += numBox("75°+", 320, 860, (u - 2.0) / 0.4, 32) + tag("بخار من كل حتة", 320, 150, (u - 1.6) / 0.4, ORANGE, 26);
  return s;
});
// 23: «متلازمة الرز المقلي»
shot(23, camMove([320, 600, 1.15], [320, 540, 1.0]), function (u, d, t) {
  var s = paper() + plate(320, 640, 2.2, t, { fried: 1, steam: 0.6 });
  s += G(320, 280, 1, pbub(0, 0, (u - 2.6) / 0.5, card(-250, -70, 500, 140, "#fbf2d8") + T("متلازمة الرز المقلي", 0, 16, 40, ORANGE, 900)));
  s += sparkle(320, 280, t, ease((u - 3.0) / 0.4), 6, 240) + T("Fried Rice Syndrome", 320, 860, 30, GREY, 800);
  return s;
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، واللايك، والإيد بتدوس «متابعة»
function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap0 = 2.0, pr = u > tap0, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap0 - 0.8)) / 0.7) - ease((u - (tap0 + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap0 - 0.1 && u < tap0 + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap0) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
