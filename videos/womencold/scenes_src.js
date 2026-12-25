// ليه الست بتحس بالبرد أكتر: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
var XR = { W: { x: 320, y: 250, s: 1.4 } };
function xbg(col) { return paper() + (col ? '<rect x="-600" y="-600" width="1840" height="2300" fill="' + col + '" opacity=".35"/>' : ""); }
function wind(t, k, x0, x1, y0, h, n) { var s = ""; for (var i = 0; i < n; i++) { var p = wrap(t * 0.55 + hash(i), 0, 1), y = y0 + hash(i + 3) * h, X = lerp(x0, x1, p), d = x1 > x0 ? 1 : -1; s += op(k * Math.sin(p * Math.PI), P_("M" + f(X) + " " + f(y) + " q" + 26 * d + " -14 " + 52 * d + " 0 q" + 26 * d + " 14 " + 52 * d + " 0", COLDD, 5)); } return s; }
// الاتنين في السرير. w/m: وش كل واحد
function inBed(t, o) {
  var s = roomBed(t, o);
  s += fig(BMX, BNY, BSC, "M", t, Object.assign({ bare: 1, face: { lid: 1, mood: "smile" } }, o.m || {}));
  if (o.kick != null) s += o.kick < 1 ? G(lerp(0, -40, o.kick), 0, 1, quilt(BMX + 4, lerp(470, 850, o.kick), 236, TEAL, "#2c6a66", t, {})) : quilt(BMX - 36, 850, 236, TEAL, "#2c6a66", t, {});
  s += fig(BW, BNY, BSC, "W", t, Object.assign({ face: { mood: "cold", gx: -0.6 }, shiver: 1 }, o.w || {}));
  return s;
}
// 0: هي بتترعش والتلج زاحف على البطانية، وهو نايم مرتاح
shot(0, camMove([330, 540, 1.0], [365, 500, 1.13]), function (u, d, t) {
  var b = cue(0, "بالبرد") - 0.2, s = inBed(t, { kick: 0.42 });
  s += quilt(BW, 452, 240, BLOUSE, BLOUSED, t, { frost: ease((u - b) / 1.6) * 0.85, edge: "#f6dcd8" }) + bedEnd() + breath(BW + 26, 372, t, 1);
  s += wind(t, 0.9, 430, 640, 200, 180, 5).split(COLDD).join("#bcdcf0") + snow(t, 340, 170, 280, 260, 9, "#dcefff", ease((u - b) / 0.6));
  return s + heatW(BMX, 290, t, ease((u - cue(0, "الراجل،") + 0.2) / 0.4), 3, "#ff9a5a", 34) + zzz(100, 270, t, ease((u - cue(0, "النوم؟") + 0.3) / 0.4), "#cfe0ff");
});
// 1: بطانيتين عليها، وهو رامي الغطا
shot(1, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(1, "متكلفتة"), k1 = ease((u - a + 0.2) / 0.45), k2 = ease((u - a - 0.35) / 0.45), c = ease((u - cue(1, "رامي") + 0.15) / 0.5);
  var s = inBed(t, { kick: c, m: { arms: c > 0.5 ? [[[104, 70], [88, -40]], ARM0.M] : null, face: { lid: 1, mood: c > 0.5 ? "smile" : "calm" } }, w: { face: { mood: k2 > 0.9 ? "calm" : "cold", gx: -0.8, lid: 0.15 }, shiver: 1 - k2 * 0.6 } });
  s += quilt(BW, 470, 230, BLOUSE, BLOUSED, t, { edge: "#f6dcd8" });
  if (k1 > 0) s += G(0, lerp(620, 0, k1), 1, quilt(BW + 2, 446, 244, "#d9a43a", "#a97a1e", t, { edge: "#f7e3b4" }));
  if (k2 > 0) s += G(0, lerp(620, 0, k2), 1, quilt(BW + 4, 422, 262, "#7d6a99", "#5b4a78", t, { edge: "#ddd2ea" }));
  s += bedEnd() + heatW(BMX, 560, t, c, 4, "#ff9a5a", 40);
  return s + pbub(BW + 98, 330, (u - a - 0.6) / 0.35, circle(0, 0, 40, "#f8f2e4", false, 3) + T("×٢", 0, 13, 38, ORANGE, 900));
});
// 2: مين فيهم صح؟
shot(2, camPush(320, 522, 1.0, 1.08), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="920" height="2300" fill="#f3c08e" opacity=".75"/><rect x="320" y="-600" width="920" height="2300" fill="#b9d8ea" opacity=".85"/>' + line(320, -600, 320, 1700, INK, 4);
  s += snow(t, 340, 0, 300, 1045, 14, "#fff", 1) + heatW(70, 330, t, 1, 2, HOT, 40) + heatW(270, 260, t + 1, 1, 2, HOT, 40);
  s += fig(170, 480, 1.16, "M", t, { face: { mood: "calm", gx: 0.9 }, bare: 1 }) + fig(478, 480, 1.2, "W", t, { arms: HUG, armF: 1, shiver: 1, face: { mood: "cold", gx: -0.9 } });
  return s + thermo(320, 330, 1.15, 0.5 + 0.38 * Math.sin(t * 4.2), t, mix(COLDD, "#d8432e", 0.5 + 0.5 * Math.sin(t * 4.2))) + qMark(320, 640, nk(u, 2, "الحقيقة؟"), t, 1.1);
});
// 3: الاتنين، وكل جسم بطريقته
shot(3, camPush(320, 530, 1.0, 1.02), function (u, d, t) {
  var c = cue(3, "كل") - 0.1, k = ease((u - c) / 0.7), s = xbg(), y = 290;
  s += E(168, 905, 110, 22, "#d6c8a6", 0.1) + E(476, 905, 110, 22, "#d6c8a6", 0.1);
  s += op(1 - k, fig(168, y, 1.16, "M", t, { face: { mood: "smile", gx: 0.6 }, bare: 1 }) + fig(476, y, 1.16, "W", t, { face: { mood: "calm", gx: -0.6 } })) + op(k, fig(168, y, 1.16, "M", t, { xray: 1, glow: 0.8, heat: { core: 0.95, hand: 0.75, foot: 0.7 }, face: { mood: "smile" } }) + fig(476, y, 1.16, "W", t, { xray: 1, glow: 0.6, heat: { core: 0.95, hand: 0.12, foot: 0.08 }, face: { mood: "calm" } }));
  s += check(168, 70, (u - 0.1) / 0.35) + check(476, 70, (u - 0.3) / 0.35);
  return s + tag("جسمه", 168, 975, nk(u, 3, "جسم"), ORANGE, 36) + tag("جسمها", 476, 975, (u - cue(3, "جسم") - 0.15) / 0.35, BLUE, 36);
});
// 4: العضلات دفاية
shot(4, camMove([320, 540, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var h = cue(4, "دفاية") - 0.15, k = ease((u - h) / 0.4), s = xbg() + fig(220, 250, 1.4, "M", t, { xray: 1, mus: ease((u - 0.3) / 0.5), ves: 0, glow: 0.9 * k, heat: { core: 0.8, hand: 0.7, foot: 0.7 }, face: { mood: "calm" } });
  s += heatW(220, 60, t, k, 4, HOT, 60) + heatW(60, 470, t, k, 2, HOT, 34) + heatW(384, 470, t + 0.6, k, 2, HOT, 34);
  s += label(262, 330, 470, 250, "العضلات", ORANGE, ease((u - cue(4, "العضلات،") + 0.1) / 0.5), 26);
  if (u > h) s += P_("M330 640 C390 620 420 640 450 660", ORANGE, 5, ' stroke-dasharray="4 13" stroke-dashoffset="' + f(-t * 40) + '"') + G(520, 700, pop((u - h) / 0.35), heater(0, 0, 0.98, t, k));
  return s + T("٢٤ ساعة", 520, 830, 34, ORANGE, 900).replace("<text", '<text opacity="' + f(ease((u - cue(4, "طول") + 0.1) / 0.3)) + '"');
});
// 5: عضلاته أكتر، حتى وهو نايم
shot(5, camPush(320, 560, 1.0, 1.05), function (u, d, t) {
  var m = cue(5, "عضلات"), h = cue(5, "حرارة"), z = cue(5, "نايم."), s = roomBed(t, {}), hk = ease((u - h + 0.4) / 0.7);
  s += fig(BMX, BNY, BSC, "M", t, { xray: 1, mus: 1, ves: 0, glow: 0.9 * hk, heat: { core: 0.95, hand: 0.8, foot: 0.75 }, face: { lid: 1, mood: "smile" } }) + fig(BW, BNY, BSC, "W", t, { xray: 1, mus: 0.75, ves: 0, glow: 0.4 * hk, heat: { core: 0.72, hand: 0.45, foot: 0.4 }, face: { lid: 1, mood: "calm" } });
  s += heatW(BMX, 470, t, hk, 5, "#ffb06a", 44) + heatW(BMX, 700, t + 0.5, hk, 5, "#ffb06a", 40) + heatW(BW, 560, t, hk * 0.8, 2, "#ffb06a", 40);
  s += bedEnd() + T("حرارته", 176, 965, 30, INK, 900) + T("حرارتها", 464, 965, 30, INK, 900) + hbar(66, 1010, 220, 0.12 + 0.8 * hk, HOT, "", t) + hbar(354, 1010, 220, 0.12 + 0.46 * hk, WARM, "", t);
  s += tag("عضلات أكتر", BMX, 228, (u - m) / 0.35, ORANGE, 32);
  return s + zzz(300, 330, t, ease((u - z + 0.3) / 0.3), "#cfe0ff");
});
// 6: الدم
shot(6, camPush(320, 522, 1.0, 1.08), function (u, d, t) { return paper() + vessel(320, 540, 1300, 360, 1, t, { n: 24, sp: 230, wall: 40 }) + tag("الدم", 320, 210, nk(u, 6, "الدم."), "#a8332c", 60); });
// 7: الجو برد، والجسم بيحمي القلب والمخ
function bodyW7(t, o) { return fig(320, 262, 1.42, "W", t, Object.assign({ xray: 1, brain: 1 }, o)); }
shot(7, camMove([320, 540, 1.0], [320, 420, 1.08]), function (u, d, t) {
  var c = ease((u - 0.1) / 0.6), hk = cue(7, "القلب") - 0.1, s = xbg("#b9d8ea") + bodyW7(t, { shiver: c, shield: ease((u - hk) / 0.5), heat: { core: 0.9, hand: lerp(0.7, 0.45, c), foot: lerp(0.7, 0.45, c) }, face: { mood: "cold" } });
  s += wind(t, c, -20, 170, 160, 760, 7) + wind(t + 0.4, c, 660, 470, 160, 760, 7) + snow(t, 0, 0, 640, 1045, 14, "#8fbcd8", c);
  return s + label(330, 350, 490, 430, "القلب", "#a8332c", ease((u - hk) / 0.5), 27) + label(352, 132, 490, 100, "المخ", "#a8332c", ease((u - cue(7, "والمخ") + 0.1) / 0.5), 27);
});
// 8: العروق بتضيق والدم بيرجع لجوه
shot(8, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var a = cue(8, "فبيضيّق"), k = ease((u - a - 0.2) / 1.1), g = ease((u - cue(8, "الدافي") + 0.2) / 0.6), s = xbg("#b9d8ea") + fig(250, 262, 1.4, "W", t, { xray: 1, ves: lerp(9, 2.4, k), reach: 1 - k, glow: 0.3 + 0.7 * g, heat: { core: 0.92, hand: lerp(0.6, 0.12, k), foot: lerp(0.6, 0.08, k) }, face: { mood: "calm" } });
  [[132, 540], [368, 540], [214, 930], [286, 930]].forEach(function (p, i) { var y = lerp(p[1], i < 2 ? 420 : 690, ease(wrap(t * 0.8, 0, 1))); s += op(k * (1 - g * 0.5), arrow(p[0] + (i < 2 ? (i ? 44 : -44) : (i === 2 ? -52 : 52)), y + 40, p[0] + (i < 2 ? (i ? 38 : -38) : (i === 2 ? -52 : 52)), y - 30, "#a8332c", 7)); });
  s += P_("M372 560 L446 640", INK, 3, ' stroke-dasharray="4 10"') + inset(496, 720, 104, (u - 0.1) / 0.3, vessel(0, 0, 260, 150, lerp(1, 0.28, k), t, { n: 9, sp: lerp(130, 40, k), wall: lerp(22, 40, k) }), BLUE);
  return s + T(k > 0.5 ? "ضيّق" : "واسع", 496, 872, 38, k > 0.5 ? BLUE : ORANGE, 900);
});
// 9: عند الست أقوى
shot(9, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(9, "أقوى") - 0.3, k = ease((u - 0.2) / 2.2), c = ease((u - cue(9, "فأطرافها") + 0.2) / 0.7), s = xbg("#b9d8ea");
  s += fig(170, 270, 1.16, "M", t, { xray: 1, glow: 0.6, ves: lerp(8, 5.4, k), reach: 1 - 0.3 * k, heat: { core: 0.92, hand: lerp(0.7, 0.5, k), foot: lerp(0.7, 0.45, k) }, face: { mood: "calm" } }) + fig(474, 270, 1.16, "W", t, { xray: 1, glow: 0.8, ves: lerp(8, 2.2, k), reach: 1 - k, shiver: c, heat: { core: 0.92, hand: lerp(0.65, 0, k), foot: lerp(0.65, 0, k) }, face: { mood: "cold" } });
  [[377, 508], [571, 508], [438, 852], [510, 852]].forEach(function (p, i) { s += pbub(p[0], p[1], (u - cue(9, "فأطرافها") - i * 0.12) / 0.3, circle(0, 0, 30, "#eaf4fa", false, 0) + flake(0, 0, 25, COLDD, t + i)); });
  return s + tag("أقوى", 474, 955, (u - a) / 0.35, BLUE, 40) + tag("أخف", 170, 955, (u - a - 0.2) / 0.35, ORANGE, 40);
});
// 10: الهرمونات
shot(10, camPush(320, 522, 1.0, 1.08), function (u, d, t) { return paper() + vessel(320, 560, 1300, 360, 1, t, { n: 24, sp: 170, wall: 40, horm: u > 0.3 }) + tag("الهرمونات", 320, 220, nk(u, 10, "الهرمونات."), OLIVE, 56); });
// 11: بعد التبويض الحرارة بتزيد (رسم بياني من اليمين للشمال)
shot(11, camMove([320, 540, 1.0], [325, 530, 1.03]), function (u, d, t) {
  var a = cue(11, "التبويض،"), h = cue(11, "بتزيد"), p = clamp(u / (h + 0.7)), X = function (q) { return lerp(62, 470, q); }, Y = function (q) { return 640 - 170 * ease((q - 0.5) / 0.12) + 5 * Math.sin(q * 47) + 4 * Math.sin(q * 90 + 1); }, s = paper() + card(50, 250, 550, 560), P = [];
  s += '<rect x="266" y="270" width="204" height="470" fill="#f3c08e" opacity="' + f(0.6 * ease((u - a) / 0.5)) + '"/>';
  for (var i = 0; i <= 14; i++) s += line(X(i / 14), 740, X(i / 14), 752, INK, 2.4); s += line(60, 740, 480, 740, INK, 3.4) + line(62, 280, 62, 740, INK, 3.4) + T("أيام الشهر", 266, 792, 30, INK, 800) + T("حرارة الجسم", 165, 320, 28, INK, 800);
  for (i = 0; i <= 80; i++) if (i / 80 <= p) P.push([X(i / 80), Y(i / 80)]);
  if (P.length > 1) { s += P_(poly(P), INK, 11) + P_(poly(P), ORANGE, 7); var e = P[P.length - 1]; s += circle(e[0], e[1], 14 + 2 * Math.sin(t * 6), HOT, false, 3); }
  s += line(X(0.5), 270, X(0.5), 740, OLIVE, 4, ' stroke-dasharray="10 10" opacity="' + f(ease((u - a) / 0.3)) + '"') + pbub(X(0.5), 215, (u - a) / 0.35, circle(0, 0, 44, "#f7d9b0", true, 3) + circle(0, 0, 17, "#e8a05a", false, 2.4)) + T("التبويض", X(0.5) + 120, 226, 34, OLIVE, 900).replace("<text", '<text opacity="' + f(ease((u - a) / 0.3)) + '"');
  s += op(ease((u - h) / 0.4), arrow(400, 600, 400, 520 - 8 * Math.sin(t * 5), ORANGE, 9)) + thermo(540, 640, 1.1, lerp(0.5, 0.86, ease((u - h) / 0.8)), t, "#d8432e");
  return s + tag("+ تلت لنص درجة", 330, 900, nk(u, 11, "تلت"), ORANGE, 46);
});
// 12: أدفى من جوه، فالجو العادي يحسه أبرد
shot(12, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var a = cue(12, "ممكن") - 0.1, k = ease((u - a) / 0.6), s = paper() + '<rect x="-600" y="-600" width="1840" height="2300" fill="#b9d8ea" opacity="' + f(0.85 * k) + '"/>' + E(320, 990, 190, 30, "#cdbf9e", 0.1);
  s += '<ellipse cx="320" cy="560" rx="' + f(270 + 10 * Math.sin(t * 4)) + '" ry="430" fill="url(#glowO)" opacity="' + f(0.9 - 0.3 * k) + '"/>';
  s += fig(320, 280, 1.4, "W", t, { arms: k > 0.4 ? HUG : null, armF: k > 0.4, shiver: k, face: { mood: k > 0.4 ? "cold" : "calm" } });
  s += pbub(112, 130, (u - cue(12, "أدفى") + 0.1) / 0.3, card(-88, -62, 176, 124, "#f8d9b0") + T("جسمها", 24, 12, 32, ORANGE, 900) + thermo(-56, 24, 0.4, 0.88, t, "#d8432e"));
  s += wind(t, k, -30, 150, 200, 700, 7) + wind(t + 0.5, k, 670, 490, 200, 700, 7) + snow(t, 0, 0, 640, 1045, 14, "#fff", k);
  return s + pbub(530, 130, (u - cue(12, "الجو") + 0.1) / 0.35, card(-88, -62, 176, 124) + T("الأوضة", 0, -18, 28, INK, 800) + T("٢٤°", 6, 38, 52, OLIVE, 900));
});
// 13: ليه وقت النوم؟
shot(13, camMove([340, 480, 1.2], [320, 540, 1.0]), function (u, d, t) {
  var s = inBed(t, { clock: 1, kick: 0.45, w: { shiver: 0.7, face: { mood: "cold", gx: 0, lid: 0.1 } } }) + quilt(BW, 440, 252, "#7d6a99", "#5b4a78", t, { edge: "#ddd2ea", frost: 0.35 }) + bedEnd() + zzz(100, 270, t, 1, "#cfe0ff");
  return s + '<circle cx="430" cy="100" r="90" fill="url(#glowW)" opacity=".5"/>' + qMark(322, 640, nk(u, 13, "أكتر"), t, 1.25);
});
// 14: الحركة بتقل والدفاية بتوطى
shot(14, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(14, "حركتك"), b = cue(14, "وجسمك"), m = 1 - ease((u - a) / 0.8), k = ease((u - b) / 1.2), w = Math.sin(t * 7) * m, s = paper() + R(-600, -600, 1840, 2300, NW, 0) + windowN(400, 40, 190, 170, t);
  s += R(40, 170, 330, 1000, "#e9e4d6", 3.2, 26) + shape("M70 330 C54 280 62 220 84 206 C140 190 270 190 326 206 C348 220 356 280 340 330 C280 346 130 346 70 330 Z", "#f7f2e6", true, 3);
  s += fig(205, 320, 1.26, "M", t, { xray: 1, mus: 0.9, ves: 0, glow: 0.9 - 0.7 * k, arms: [[[96, 104], [102 + 26 * w, 202 - 30 * Math.abs(w)]], [[96, 104], [102 - 20 * w, 202 - 26 * Math.abs(w)]]], heat: { core: lerp(0.95, 0.68, k), hand: 0.65, foot: 0.6 }, face: { lid: ease((u - cue(14, "بتنام،") + 0.2) / 0.4), mood: "calm" } });
  [[60, 560], [350, 560]].forEach(function (p, i) { s += op(m, P_("M" + p[0] + " " + p[1] + " q" + (i ? 18 : -18) + " 24 0 48 M" + (p[0] + (i ? 18 : -18)) + " " + (p[1] - 6) + " q" + (i ? 22 : -22) + " 30 0 60", "#ffd98a", 5)); });
  s += heater(500, 520, 0.92, t, lerp(1, 0.22, k)) + heatW(500, 420, t, 1 - k, 3, "#ff9a5a", 40) + R(402, 660, 196, 44, "#f8f2e4", 3, 22) + '<rect x="' + f(406 + 188 * (1 - lerp(0.92, 0.35, k))) + '" y="664" width="' + f(188 * lerp(0.92, 0.35, k)) + '" height="36" rx="18" fill="' + mix(HOT, COLDD, k * 0.7) + '"/>' + T("إنتاج الحرارة", 500, 748, 30, "#f8f2e4", 900);
  return s + zzz(300, 230, t, ease((u - a) / 0.5), "#cfe0ff");
});
// 15: الجسم محتاج يبرد من جوه
shot(15, camPush(320, 530, 1.0, 1.04), function (u, d, t) {
  var b = cue(15, "يبرد") - 0.1, k = ease((u - b) / 1), s = xbg("#8f9bc0") + fig(250, 262, 1.4, "W", t, { xray: 1, ves: 6, glow: 1 - 0.75 * k, heat: { core: lerp(1, 0.66, k), hand: 0.45, foot: 0.4 }, face: { lid: ease((u - cue(15, "تنام،") + 0.2) / 0.4), mood: "calm" } });
  s += thermo(520, 560, 1.5, lerp(0.85, 0.6, k), t, mix("#d8432e", WARM, k)) + op(k, arrow(588, 330, 588, 330 + 70 + 10 * Math.sin(t * 5), BLUE, 9));
  return s + zzz(330, 120, t, ease((u - cue(15, "تنام،")) / 0.4), "#46527a") + tag("تبريد بسيط", 490, 730, (u - b) / 0.35, BLUE, 34);
});
// 16: العروق بتوسع والحرارة بتخرج من الكفوف والقدمين
shot(16, camPush(320, 550, 1.0, 1.05), function (u, d, t) {
  var a = cue(16, "فبيوسّع"), k = ease((u - a - 0.2) / 1), h = ease((u - cue(16, "ويخرّج") + 0.1) / 0.5), s = xbg("#8f9bc0") + fig(250, 262, 1.4, "W", t, { xray: 1, ves: lerp(2.6, 10, k), reach: k, fs: 1.3, glow: 0.7 - 0.4 * h, heat: { core: lerp(0.95, 0.7, h), hand: lerp(0.2, 1, k), foot: lerp(0.15, 1, k) }, face: { lid: 1, mood: "smile" } });
  [[132, 545], [368, 545], [212, 980], [288, 980]].forEach(function (p, i) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(62 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(h) + '"/>'; var dx = i % 2 ? 1 : -1; for (var j = 0; j < 3; j++) { var q = wrap(t * 0.7 + j / 3, 0, 1), an = (i < 2 ? -0.5 + j * 0.5 : -0.2 + j * 0.45); s += op(h * Math.sin(q * 3.14), arrow(p[0] + dx * Math.cos(an) * (24 + q * 30), p[1] + Math.sin(an) * (24 + q * 30), p[0] + dx * Math.cos(an) * (56 + q * 40), p[1] + Math.sin(an) * (56 + q * 40), HOT, 6)); } });
  s += inset(496, 720, 104, (u - 0.1) / 0.3, vessel(0, 0, 260, 150, lerp(0.28, 1, k), t, { n: 9, sp: lerp(40, 160, k), wall: lerp(40, 20, k) }), ORANGE);
  return s + T(k > 0.5 ? "واسع" : "ضيّق", 496, 872, 38, k > 0.5 ? ORANGE : BLUE, 900);
});
// 17/18: الرجلين من عند آخر السرير
function feetSc(t, o) {
  var s = paper() + R(-600, -600, 1840, 2300, NW, 0) + windowN(60, 50, 200, 180, t) + R(-600, 960, 1840, 700, NF, 0);
  s += shape("M-20 760 C-10 520 120 450 320 450 C520 450 650 520 660 760 L680 900 H-40 Z", "#7d6a99", true, 3.4) + P_("M120 520 q-30 120 -30 240 M520 520 q30 120 30 240 M320 455 V600", "#5b4a78", 3.4);
  s += '<ellipse cx="320" cy="690" rx="250" ry="170" fill="url(#glowO)" opacity="' + f(0.8 * o.k) + '"/>';
  s += sole(218, 700, 1.22, -1, t, o) + sole(422, 700, 1.22, 1, t, o);
  s += shape("M-40 830 C60 800 160 846 320 834 C480 846 580 800 680 830 L690 960 H-50 Z", "#e9e4d6", true, 3.2) + R(-60, 905, 760, 300, "#8c6a4a", 3.4, 10) + '<rect x="-60" y="905" width="760" height="300" fill="url(#hatch)"/>' + R(-20, 930, 680, 74, "#a07a54", 2.4, 6);
  return s + inset(480, 230, 138, 1, '<rect x="-150" y="-150" width="300" height="300" fill="#f7f2e6"/><path d="M-120 -40 q20 60 0 120 M120 -40 q-20 60 0 120" stroke="#d3c9b0" stroke-width="4" fill="none"/>' + fig(0, 88, 1.42, "W", t, { legs0: 1, face: o.face, shiver: o.sh }), o.k > 0.5 ? ORANGE : BLUE);
}
shot(17, camMove([320, 560, 1.12], [330, 522, 1.0]), function (u, d, t) {
  var c = cue(17, "مقفولة،"), k = ease((u - c + 0.4) / 0.6), s = feetSc(t, { k: 0, sh: 1, ves: lerp(9, 2.2, k), face: { mood: "cold", lid: 0, gx: Math.sin(t * 2) } });
  s += snow(t, 60, 420, 520, 400, 12, "#eaf5fc", 1);
  return s + pbub(150, 330, nk(u, 17, "يتأخر."), digital(0, 0, 1.35, "٣:٤٠"));
});
shot(18, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var a = cue(18, "شراب"), so = ease((u - a) / 0.9), k = ease((u - a - 0.6) / 0.7), z = ease((u - cue(18, "تنام") + 0.2) / 0.5);
  var s = feetSc(t, { k: k, sock: so, sh: 1 - k, ves: u < a ? 2.2 : null, face: { mood: k > 0.5 ? "smile" : "cold", lid: z } });
  s += heatW(218, 520, t, k, 3, "#ffb06a", 40) + heatW(422, 520, t + 0.4, k, 3, "#ffb06a", 40);
  return s + zzz(540, 130, t, z, "#cfe0ff");
});
// 19: خناقة البطانية، وبعدين كل واحد بطانية
shot(19, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(19, "بطانية") - 0.15, k = ease((u - a) / 0.5), x = cue(19, "خناقة") - 0.1, pull = Math.sin(t * 7) * 34 * (1 - k), an = k < 0.5, s = roomBed(t, {}), GR = function (q) { return an ? [[[90, 92], [q - pull, 84]], [[90, 92], [q + pull, 84]]] : null; };
  s += fig(BMX, BNY, BSC, "M", t, { arms: GR(74), bare: 1, face: { mood: an ? "annoy" : "smile", lid: an ? 0 : ease((u - a - 0.6) / 0.4), gx: 0.9 } }) + fig(BW, BNY, BSC, "W", t, { arms: GR(58), face: { mood: an ? "annoy" : "smile", lid: an ? 0 : ease((u - a - 0.7) / 0.4), gx: -0.9 } });
  if (an) s += quilt(320 + pull, 476, 420, TEAL, "#2c6a66", t, {}); else s += G(0, lerp(120, 0, k), 1, quilt(BMX, 476, 240, TEAL, "#2c6a66", t, {}) + quilt(BW, 452, 240, BLOUSE, BLOUSED, t, { edge: "#f6dcd8" }));
  if (an) s += [BMX - 72, BMX + 72, BW - 57, BW + 57].map(function (x) { return circle(x + pull, 488, 16, SKINB, false, 2.6) + P_('M' + f(x + pull - 5) + ' 492 v8 M' + f(x + pull + 3) + ' 492 v9', INK, 1.6); }).join('');
  s += bedEnd();
  if (u > x) s += pbub(320, 700, (u - x) / 0.35, circle(8, 9, 128, INK, false, 0) + circle(0, 0, 128, "#f8f2e4", false, 3.4) + G(0, 0, 1, shape("M-70 -34 C-30 -14 30 -14 70 -34 L78 40 C30 24 -30 24 -78 40 Z", TEAL, true, 3) + circle(-78, 2, 20, SKINB, false, 3) + circle(78, 2, 20, SKINB, false, 3) + P_("M-104 -46 l-14 -14 M104 -46 l14 -14 M0 -44 v-22", ORANGE, 6), Math.sin(t * 9) * 5) + crossMark(0, 4, 2, (u - x - 0.25) / 0.3));
  return s;
});
// 20: لو البرد زيادة ومعاه تعب: تحليل
shot(20, camMove([320, 540, 1.0], [320, 500, 1.05]), function (u, d, t) {
  var b = cue(20, "تعب") - 0.2, l = cue(20, "تحليل") - 0.2, k = ease((u - l + 0.5) / 0.6), an = cue(20, "أنيميا") - 0.1, th = cue(20, "وغدة.") - 0.1, s = floorBg(t);
  s += G(lerp(320, 478, k), 330, lerp(1.32, 1.06, k), fig(0, 0, 1, "W", t, { arms: HUG, armF: 1, shiver: 1, skin: "#ecd2c0", face: { mood: "tired", lid: 0.45 } }));
  s += op(ease((u - b) / 0.3) * (1 - k), P_("M250 150 q14 -18 28 0 t28 0 t28 0 t28 0", GREY, 6) + T("تعب مستمر", 320, 110, 42, ORANGE, 900));
  if (k > 0) s += G(lerp(-200, 158, k), 330, 1.12, fig(0, 0, 1, "D", t, { arms: [ARM0.M, [[96, 96], [112, 40]]], face: { mood: "calm", gx: 0.8 } }) + G(118, 34, 1, R(-11, -70, 22, 92, "#eef4f4", 2.6, 11) + R(-8, -34, 16, 53, "#b8332c", 0, 8) + R(-14, -80, 28, 14, "#7d6a99", 2.4, 4), 8 * Math.sin(t * 3)));
  s += pbub(320, 800, (u - l) / 0.35, card(-250, -120, 500, 240) + line(0, -96, 0, 96, GREY, 3)
    + op(ease((u - an) / 0.3), T("أنيميا", 125, 84, 40, ORANGE, 900) + [[80, -40], [126, -58], [170, -34], [104, 2], [152, 8]].map(function (p, i) { return G(p[0], p[1] + Math.sin(t * 3 + i) * 4, 1, E(0, 0, 25, 18, "#eba79a", 2.8) + E(0, 0, 11, 7, "#f6d3c9", 0.1)); }).join(""))
    + op(ease((u - th) / 0.3), T("الغدة", -125, 84, 40, ORANGE, 900) + G(-125, -26, 1 + 0.05 * Math.sin(t * 5), R(-15, -66, 30, 110, "#e9dcc4", 2.6, 6) + P_("M-15 -48 h30 M-15 -32 h30 M-15 28 h30", INK, 2) + shape("M-8 -4 C-14 -40 -58 -56 -62 -14 C-64 26 -30 42 -8 12 Q0 6 8 12 C30 42 64 26 62 -14 C58 -56 14 -40 8 -4 Q0 2 -8 -4 Z", "#c9655a", true, 3))));
  return s;
});
// 21: إيدها أبرد من إيده بدرجة ونص
shot(21, camPush(320, 530, 1.0, 1.05), function (u, d, t) {
  var a = cue(21, "أبرد") - 0.2, k = ease((u - a) / 0.8), df = cue(21, "بحوالي"), n = function (v) { return ar(v.toFixed(1)).replace(".", "٫") + "°"; }, s = paper();
  s += R(-600, -600, 920, 2300, "#f3c08e", 0) + R(320, -600, 920, 2300, mix("#ead9c0", "#b9d8ea", k), 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".35"/>' + line(320, -600, 320, 1700, INK, 4);
  s += '<circle cx="170" cy="440" r="170" fill="url(#glowO)" opacity=".7"/>' + palm(180, 470, 1.32, -1, "#f0a878", SHIRT) + palm(462, 470, 1.18, 1, mix("#f2c7a6", "#8dbbd9", k), BLOUSE);
  s += heatW(170, 230, t, 1, 3, HOT, 50) + snow(t, 345, 130, 280, 500, 9, "#fff", k);
  s += G(180, 90, 1, card(-90, -46, 180, 92) + T("إيده", 0, 15, 44, ORANGE, 900)) + G(462, 90, 1, card(-90, -46, 180, 92) + T("إيدها", 0, 15, 44, BLUE, 900));
  s += numBox(n(32.2), 170, 740, (u - 0.5) / 0.35, 38) + numBox(n(lerp(32.2, 30.7, k)), 470, 740, (u - 0.7) / 0.35, 38);
  return s + tag("الفرق: درجة ونص", 320, 900, (u - df) / 0.35, BLUE, 44);
});
// 22: بس جسمها من جوه أدفى
shot(22, camMove([320, 560, 1.0], [320, 400, 1.32]), function (u, d, t) {
  var k = ease((u - cue(22, "من") + 0.1) / 0.5), w = nk(u, 22, "أدفى"), s = xbg("#f3c08e") + '<ellipse cx="320" cy="400" rx="330" ry="420" fill="url(#glowO)" opacity="' + f(0.8 * k) + '"/>' + fig(320, 262, 1.42, "W", t, { xray: 1, ves: 3, reach: 0.15, glow: k, heat: { core: lerp(0.75, 1, k), hand: 0, foot: 0 }, face: { mood: w > 0 ? "smile" : "calm" } });
  s += sparkle(320, 350, t, ease(w), 6, 170);
  return s + heatW(320, 350, t, k, 5, "#ffd0a0", 26) + tag("أدفى!", 320, 640, w, ORANGE, 52);
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
