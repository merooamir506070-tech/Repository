// ══ المشاهد (نفس ترتيب script.txt) ══
var CX = 226, CS = 1.04, RD = "#d8392f", BL2 = "#2f6f9f", HX2 = CX, HY2 = GY - 400 * 1.04;
function mid(u, a, b) { return clamp((u - a) / (b - a)); }
// 0: الجمل ماشي والكاميرا بتقرب على السنام
shotH(0, function (u, d) { var k = ease(u / d); return [lerp(320, 250, k), lerp(540, 470, k), lerp(1, 1.32, k)]; }, function (u, d, t) {
  return desert(t, { scroll: 150 }) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { walk: 5.5 });
}, function (u, d, t) { return qMark(330, 170, nk(u, 0, "جوه"), t, 1.25); });
// 1: خزان مية وهمي جوه السنام، وبعدين غلط
shotH(1, camMove([250, 500, 1.3], [240, 480, 1.5]), function (u, d, t) {
  var x = cue(1, "مفيهوش"), i, P = [], lv = lerp(-440, -330, ease((u - x) / 0.9)); for (i = -7; i < 8; i++) P.push([i * 18, lv + 5 * Math.sin(t * 5 + i)]);
  var W = '<rect x="-140" y="-500" width="290" height="200" fill="#eef6fa"/><path d="' + pl(P) + ' V-290 H-126 Z" fill="#4f9fd2"/>' + [0, 1, 2, 3, 4].map(function (i) { return circle(-60 + i * 30, wrap(-320 - t * 40 - i * 30, -430, -325), 5, "#cfeafa", false, 1.4); }).join("");
  var S = desert(t) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { cut: ease((u - 0.3) / 0.6), inner: W });
  S += op(1 - mid(u, x, x + 0.3), G(CX - 92, GY - 392, 1, R(-44, -9, 50, 18, "#c3cdd3", 3.6, 5) + R(-52, -9, 18, 34, "#c3cdd3", 3.6, 5) + R(-34, -28, 26, 9, RD, 3, 4) + line(-21, -19, -21, -9, INK, 5) + dropS(-43, 46 + (t * 90) % 70, 0.5, "#4f9fd2")));
  return S;
}, function (u, d, t) { return noX(310, 440, 150, (u - cue(1, "مفيهوش")) / 0.3) + tag("مية؟", 320, 160, nk(u, 1, "مية…") * (u < cue(1, "مفيهوش") ? 1 : 0), BL2, 52) + tag("مفيش مية!", 320, 160, nk(u, 1, "مفيهوش"), RD, 52); });
// 2: زيزو محتار والجمل وراه
shotH(2, camMove([320, 522, 1.0], [325, 510, 1.07]), function (u, d, t) {
  return desert(t, { sx: 90, sy: 130 }) + shadow(390, GY - 78, 190) + cam(360, GY - 80, 0.86, t, { chew: 1 }) + manT(150, 740, 0.66, t, { notag: 1, mood: u > cue(2, "الجمل") ? "oh" : "calm", look: [12, -12] });
}, function (u, d, t) { var m = nk(u, 2, "مية…"); return pbub(330, 190, m, circle(0, 0, 74, "#fffdf6", false, 4) + dropS(0, 6, 1.35, "#4f9fd2")) + noX(330, 190, 74, m - 0.9) + qMark(520, 215, nk(u, 2, "شايل"), t, 1.25); });
// 3: السنام بيتفتح: دهون
shotH(3, function (u, d) { var k = ease((u - 0.2) / 1.5); return [lerp(300, CX, k), lerp(520, HY2 + 30, k), lerp(1.05, 2.05, k)]; }, function (u, d, t) {
  return desert(t) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { cut: ease((u - cue(3, "جوه") + 0.1) / 0.9), gold: mid(u, cue(3, "كتلة"), cue(3, "كتلة") + 0.4) });
}, function (u, d, t) { return tag("دهون!", 320, 190, nk(u, 3, "الدهون"), "#9a6a10", 64); });
// 4: كتلة الدهون على الميزان
shotH(4, camMove([320, 522, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var q = cue(4, "يعدّي"), k = ease((u - 0.2) / (q + 0.9)), dr = lerp(-360, 0, Math.min(1, Math.pow(clamp(u / 0.45), 2))), a = lerp(-2.2, 0.85, k) + 0.04 * Math.sin(t * 9), S = plainW("#f0dfb6") + '<circle cx="320" cy="520" r="430" fill="#f9efd4"/>' + shadow(320, 905, 240), i;
  S += shape("M150 640 H490 L530 900 H110 Z", "#4f7f86", true, 5) + R(90, 606, 460, 38, "#9fb6ba", 5, 12) + circle(320, 768, 104, "#fffdf6", false, 5);
  for (i = 0; i < 11; i++) { var b = -2.2 + i * 0.44; S += line(320 + Math.sin(b) * 80, 768 - Math.cos(b) * 80, 320 + Math.sin(b) * 96, 768 - Math.cos(b) * 96, i > 6 ? RD : INK, 6); }
  S += line(320, 768, 320 + Math.sin(a) * 78, 768 - Math.cos(a) * 78, RD, 9) + circle(320, 768, 12, INK, false, 0);
  return S + G(320, 606 + dr, 2.05, G(0, 320, 1, clipD(hmp(1), '<rect x="-140" y="-500" width="300" height="200" fill="' + FAT + '"/>' + lobes(-124, -478, 130, -316, t)) + '<path d="' + hmp(1) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'));
}, function (u, d, t) { return tag("+" + ar(25) + " كيلو", 320, 160, nk(u, 4, "خمسة"), RD, 62); });
// 5: مفيش عضم، والعمود الفقري مستقيم تحته
shotH(5, function (u, d) { var k = ease((u - cue(5, "والعمود") + 0.3) / 0.9); return [lerp(CX, 300, k), lerp(HY2 + 30, 560, k), lerp(1.85, 1.16, k)]; }, function (u, d, t) {
  var v = cue(5, "والعمود"); return desert(t) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { cut: 1, spine: mid(u, v - 0.3, v + 0.1), glow: mid(u, v, v + 0.3) });
}, function (u, d, t) { var v = cue(5, "والعمود") - 0.25; return (u < v ? tag("ولا عضمة!", 320, 190, nk(u, 5, "ولا"), RD, 58) + pbub(320, 480, nk(u, 5, "ولا"), circle(0, 0, 100, "#fffdf6", false, 4) + bone2(0, 0, 0.46, -28)) + noX(320, 480, 100, (u - cue(5, "عضمة") + 0.05) / 0.25) : tag("العمود الفقري", 320, 170, (u - v - 0.3) / 0.3, "#9a6a10", 52)); });
// 6: السنام مخزن أكل
shotH(6, camMove([CX, HY2 + 20, 2.0], [CX, HY2 + 26, 2.25]), function (u, d, t) {
  var k = ease((u - cue(6, "مخزن") + 0.35) / 0.5), I = '<rect x="-140" y="-500" width="300" height="220" fill="#7b5128"/><rect x="-140" y="-500" width="300" height="220" fill="url(#hatch)"/>', i;
  var sack = function (x, y, c) { return G(x, y, 1, shape("M-13 0 C-18 -14 -12 -24 -6 -26 L-9 -33 H9 L6 -26 C12 -24 18 -14 13 0 Z", c, true, 2.2) + line(-7, -26, 7, -26, "#7a4a1e", 2.6)); }, jar = function (x, y, c) { return R(x - 9, y - 24, 18, 24, c, 2.2, 4) + R(x - 10, y - 29, 20, 6, "#a8633c", 2, 2); }, date = function (x, y) { return E(x, y - 6, 8, 5.5, "#7a3b1c", 1.8) + E(x + 11, y - 6, 8, 5.5, "#8d4a24", 1.8) + E(x + 5, y - 14, 8, 5.5, "#7a3b1c", 1.8); };
  I += sack(-22, -420, "#e3c48a") + jar(8, -420, "#f3b53a") + sack(34, -420, "#cfae74") + R(-140, -420, 290, 6, "#c98f4e", 2) + date(-66, -378) + jar(-34, -378, "#86a848") + sack(-6, -378, "#e3c48a") + jar(24, -378, "#e9873a") + date(46, -378) + sack(78, -378, "#cfae74") + R(-140, -378, 290, 6, "#c98f4e", 2) + [-84, -56, -28, 2, 32, 62, 90].map(function (x, j) { return j % 2 ? jar(x, -336, "#f3b53a") : sack(x, -336, "#e3c48a"); }).join("") + R(-140, -336, 290, 20, "#c98f4e", 2);
  if (k < 1) I += R(-140 - 130 * k, -500, 139, 220, "#b07a40", 3) + R(1 + 130 * k, -500, 149, 220, "#b07a40", 3) + circle(-12 - 130 * k, -390, 4, "#ffd23f") + circle(14 + 130 * k, -390, 4, "#ffd23f");
  return desert(t) + cam(CX, GY, CS, t, { cut: 1, inner: I });
}, function (u, d, t) { return tag("مخزن أكل", 320, 190, nk(u, 6, "مخزن"), "#9a5a1e", 60); });
// 7: الدهون بتنزل طاقة للجسم
shotH(7, camMove([320, 530, 1.02], [300, 530, 1.14]), function (u, d, t) {
  var k = mid(u, cue(7, "يبدأ"), cue(7, "يبدأ") + 0.4), S = desert(t, { hot: 1, sx: 540, sy: 130 }) + dryBush(560, GY + 40, 1.1) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { h: lerp(1, 0.8, u / d), cut: 1, gold: k });
  var q = function (P) { return P.map(function (p) { return [CX + p[0] * CS, GY + p[1] * CS]; }); };
  if (k > 0) S += op(k, [[[0, -380], [60, -330], [118, -290], [190, -262], [240, -290], [264, -350], [290, -425]], [[20, -370], [80, -320], [112, -250], [116, -140], [112, -30]], [[-30, -370], [-90, -330], [-122, -260], [-140, -150], [-128, -30]], [[0, -360], [10, -300], [30, -240]]].map(function (P) { return P_(smooth(q(P)), "#ffcf3a", 15, ' opacity=".4"') + flow(q(P), t, 6, "#ffcf3a", 0.55, 9); }).join(""));
  return S;
}, function (u, d, t) { return tag("مفيش أكل", 320, 170, nk(u, 7, "الأكل") * (u < cue(7, "جسمه") ? 1 : 0), RD, 50) + tag("طاقة", 320, 170, nk(u, 7, "طاقة"), "#9a6a10", 64); });
// 8: السنام بيصغر ويميل
shotH(8, function (u, d) { var k = ease(u / 1.4); return [lerp(300, CX + 10, k), lerp(530, 500, k), lerp(1.1, 1.6, k)]; }, function (u, d, t) {
  var a = cue(8, "يصغر"), b = cue(8, "يميل"), h = lerp(0.8, 0.22, ease((u - 0.3) / (b - 0.2))), L = ease((u - b + 0.25) / 0.6);
  return desert(t, { hot: 1 }) + dryBush(560, GY + 40, 1.1) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { h: h, lean: L > 0.01 ? L : 0, thin: 0.5 * ease(u / d), sleepy: u > b });
}, function (u, d, t) { var b = cue(8, "يميل") - 0.25; return u < b ? tag("بيصغر", 320, 180, nk(u, 8, "يصغر"), RD, 56) + op(mid(u, cue(8, "يصغر"), cue(8, "يصغر") + 0.2), arrY("M300 260 V" + f(330 + 10 * Math.sin(t * 7)) + " M276 " + f(306 + 10 * Math.sin(t * 7)) + " L300 " + f(332 + 10 * Math.sin(t * 7)) + " L324 " + f(306 + 10 * Math.sin(t * 7)))) : tag("بيميل على جنب", 320, 180, (u - b - 0.1) / 0.3, RD, 50); });
// 9: بياكل والسنام يتملي
shotH(9, camMove([300, 560, 1.1], [320, 530, 1.02]), function (u, d, t) {
  var a = cue(9, "السنام"), k = ease((u - a + 0.1) / 1.2), L = 1 - ease((u - a + 0.3) / 0.5), e = 1 - ease((u - cue(9, "ويقف") + 0.1) / 0.5);
  return desert(t) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { h: lerp(0.22, 1, k), lean: L > 0.01 ? L : 0, thin: 0.5 * (1 - k), eat: e, chew: 1 }) + bush(600, GY + 16, 1.15, lerp(1, 0.6, u / d), t);
}, function (u, d, t) { var v = Math.sin(t * 7) * 10; return tag("اتملى تاني!", 300, 250, nk(u, 9, "يتملي"), OLIVE, 54) + op(mid(u, cue(9, "يتملي"), cue(9, "يتملي") + 0.2), arrY("M90 " + f(470 + v) + " V" + f(360 + v) + " M62 " + f(390 + v) + " L90 " + f(358 + v) + " L118 " + f(390 + v), "#a9c862")); });
// 10: فوق ولا موزعة؟
shotH(10, camMove([320, 522, 1.0], [320, 522, 1.04]), function (u, d, t) {
  var b = cue(10, "مش"), S = plainW("#dfe9d6") + '<rect x="-400" y="540" width="1440" height="900" fill="#f3dcc0"/>' + P_("M-400 540 H1040", INK, 5);
  S += shadow(290, 502, 170) + cam(270, 500, 0.8, t, { cut: 1, gold: mid(u, cue(10, "متجمعة"), cue(10, "متجمعة") + 0.3) });
  return S + op(mid(u, b - 0.15, b + 0.15), shadow(290, 1012, 170) + cam(270, 1010, 0.8, t, { h: 0, coat: pop((u - b) / 0.5) }));
}, function (u, d, t) { return tag("فوق", 548, 420, nk(u, 10, "فوق،"), OLIVE, 42) + tag("في كل الجسم؟", 190, 612, nk(u, 10, "متوزعة"), RD, 38) + qMark(90, 130, (u - 0.1) / 0.3, t, 0.95); });
// 11: زيزو بجاكيت تقيل في الحر
shotH(11, camMove([320, 522, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var j = ease((u - cue(11, "زي") + 0.25) / 0.45), F = mid(u, 0.2, 0.6), J = "M-96 250 C-210 282 -330 320 -380 480 L-410 1200 H410 L380 480 C330 320 210 282 96 250 C60 300 -60 300 -96 250 Z", S = desert(t, { hot: 1, sx: 520, sy: 130 }), i;
  var q = shape(J, "#a8433c", true, 5) + clipD(J, [0, 1, 2, 3, 4, 5, 6].map(function (i) { return P_("M-430 " + (360 + i * 66) + " Q-200 " + (400 + i * 66) + " 0 " + (360 + i * 66) + " Q200 " + (400 + i * 66) + " 430 " + (360 + i * 66), "#7a2a26", 8); }).join("")) + line(0, 300, 0, 1200, "#e9d9a8", 12) + shape("M-104 262 C-112 200 -98 170 -84 160 C-40 210 40 210 84 160 C98 170 112 200 104 262 C60 318 -60 318 -104 262 Z", "#8c342f", true, 5);
  var fat = op(1 - j, [-1, 1].map(function (z) { return P_("M" + z * 120 + " 320 C" + z * 250 + " 350 " + z * 290 + " 430 " + z * 310 + " 900", FAT, 46, ' opacity=".9"') + P_("M" + z * 120 + " 320 C" + z * 250 + " 350 " + z * 290 + " 430 " + z * 310 + " 900", FATD, 26, ' stroke-dasharray="2 24"'); }).join(""));
  S += manT(320, 560, 0.92, t, { notag: 1, mood: "worry", look: [0, 4], over: op(F, fat) + (j > 0 ? G(0, lerp(900, 0, j), 1, q) : "") });
  S += glowC(320, 850, 300 + 14 * Math.sin(t * 6), "gR", 0.45 * F);
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.55 + i / 6, 0, 1); S += op(F * Math.sin(p * 3.14), dropS(320 + [-128, 132, -104, 110, -150, 156][i], 430 + p * 210, 0.5, "#6fb6de")); }
  return S;
}, function (u, d, t) { return tag("بتحبس الحرارة", 250, 170, nk(u, 11, "بتحبس") * (u < cue(11, "زي") - 0.1 ? 1 : 0), RD, 46) + tag("زي الجاكيت!", 230, 170, nk(u, 11, "جاكيت"), RD, 50); });
// 12: الحرارة بتخرج من باقي الجسم
shotH(12, camMove([290, 530, 1.14], [320, 540, 1.0]), function (u, d, t) {
  var k = mid(u, cue(12, "يطرد") - 0.3, cue(12, "يطرد") + 0.2), q = function (x, y, r, i) { return heatW(CX + x * CS, GY + y * CS, r, 70, t * 0.8 + i * 0.23); };
  return desert(t) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { cut: 1, gold: 1 - k }) + op(k, q(-165, -270, 190, 0) + q(-60, -215, 105, 1) + q(40, -205, 82, 2) + q(165, -215, 28, 3) + q(250, -270, 18, 4) + q(-150, -120, 176, 5) + q(125, -110, 8, 6) + q(235, -350, 205, 7));
}, function (u, d, t) { return tag("متجمعة هنا", 250, 250, nk(u, 12, "واحدة،") * (u < cue(12, "باقي") + 0.2 ? 1 : 0), "#9a6a10", 48) + tag("الحرارة بتخرج", 290, 250, nk(u, 12, "يطرد"), RD, 50); });
// 13: العطش
shotH(13, camMove([320, 530, 1.0], [340, 560, 1.14]), function (u, d, t) {
  var S = desert(t, { hot: 1, sx: 120, sy: 150 }), i; for (i = 0; i < 7; i++) S += P_("M" + (i * 100 - 20) + " " + (GY + 50 + (i % 3) * 30) + " l30 16 l-10 26 l34 20 M" + (i * 100 + 10) + " " + (GY + 66 + (i % 3) * 30) + " l34 -10", "#a87c40", 4.4);
  return S + shadow(230, GY + 2, 210) + cam(200, GY, 0.98, t, { eat: 0.9 + 0.05 * Math.sin(t * 2), thin: 0.3 }) + trough(452, GY + 8, 170, 84, 0, t);
}, function (u, d, t) { return pbub(490, 250, nk(u, 13, "والمية…"), circle(0, 0, 84, "#fffdf6", false, 4) + dropS(0, 8, 1.5, "#4f9fd2")) + qMark(330, 200, nk(u, 13, "إزاي"), t, 1.1); });
// 14: حرارة جسمه بتعلى ست درجات
shotH(14, camMove([320, 530, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var a = cue(14, "تعلى"), k = ease((u - a + 0.1) / 1.2), S = desert(t, { hot: 1, sx: 560, sy: 120 }) + shadow(390, GY + 2, 200) + cam(370, GY, 0.84, t, {}) + glowC(385, GY - 250, 220 + 10 * Math.sin(t * 5), "gR", 0.6 * k);
  return S + thermR(92, 560, k, t);
}, function (u, d, t) { var w = nk(u, 14, "يعرق"); return tag("+" + ar(counter(u, cue(14, "تعلى"), cue(14, "درجات،"), 0, 6)) + " درجات", 320, 180, nk(u, 14, "تعلى"), RD, 58) + pbub(500, 320, w, circle(0, 0, 66, "#fffdf6", false, 4) + dropS(0, 6, 1.1, "#6fb6de")) + noX(500, 320, 66, w - 0.8); });
// 15: بيخسر ربع وزنه ويفضل عايش
shotH(15, camMove([320, 530, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var q = cue(15, "ربع"), k = ease((u - q + 0.1) / 0.8), S = desert(t, { hot: 1, sx: 565, sy: 85 }) + shadow(390, GY + 2, 200) + cam(370, GY, 0.84, t, { thin: k, h: lerp(1, 0.8, k) }), i;
  for (i = 0; i < 4; i++) { var y = 700 - i * 118; S += i === 3 ? R(50, y, 112, 112, "none", 4, 10, ' stroke-dasharray="12 9"') + op(1 - k, G(0, 0, 1, R(50, y - 60 * k, 112, 112, RD, 4.5, 10))) : R(50, y, 112, 112, "#d99a4a", 4.5, 10) + R(50, y, 112, 112, "url(#hatch)", 0, 10); }
  return S;
}, function (u, d, t) { var v = nk(u, 15, "عايش"); return tag("خسر ربع وزنه", 300, 235, nk(u, 15, "ربع"), RD, 50) + pbub(420, 350, v, G(0, 0, 1.7 * (1 + 0.1 * Math.sin(t * 8)), heart(0, 0, 1, RD))); });
// 16: مية لتر في عشر دقايق
shotH(16, camMove([320, 540, 1.0], [340, 560, 1.08]), function (u, d, t) {
  var k = ease((u - cue(16, "يشرب") + 0.2) / 2.2), S = desert(t, { nosun: 1 }) + shadow(230, GY + 2, 210) + cam(200, GY, 0.98, t, { eat: 0.9 + 0.03 * Math.sin(t * 9), chew: 1 }) + trough(440, GY + 8, 184, 84, lerp(1, 0.12, k), t);
  var P = [[524, 760], [510, 700], [455, 640], [400, 600], [320, 590], [260, 600]]; if (u > cue(16, "يشرب") - 0.2) S += P_(smooth(P), "#7cc4ec", 15, ' opacity=".5"') + flow(P, t, 7, "#4f9fd2", 0.7, 9);
  return S;
}, function (u, d, t) { var a = cue(16, "يشرب"), m = nk(u, 16, "عشر"); return tag(ar(counter(u, a, cue(16, "لتر") + 0.2, 0, 100)) + " لتر", 200, 180, nk(u, 16, "يشرب"), BL2, 64) + pbub(500, 210, m, wallClock(0, 0, 88, t, 3) + tag("١٠ دقايق", 0, 130, 1, RD, 38)); });
// 17: كرات الدم البيضاوية
shotH(17, camMove([320, 522, 1.0], [320, 530, 1.1]), function (u, d, t) {
  var b = ease((u - cue(17, "وبتتنفخ") + 0.1) / 1.1), S = plainW("#e9a596"), i; S += '<rect x="-400" y="230" width="1440" height="640" fill="#8f2026"/><rect x="-400" y="262" width="1440" height="576" fill="#b93a38"/>' + P_("M-400 230 H1040 M-400 870 H1040", INK, 6) + P_("M-400 262 H1040 M-400 838 H1040", "#6f141b", 5);
  for (i = 0; i < 9; i++) S += P_("M" + (i * 90 - 40) + " 120 q30 20 60 0 M" + (i * 90 - 10) + " 960 q30 20 60 0", "#c97a6a", 5);
  for (i = 0; i < 12; i++) { var p = wrap(hash(i + 20) * 900 + t * 150, -100, 760), y = 320 + (i * 173) % 470; S += op(b * 0.95, dropS(p, y, 0.52, "#6fc0ea")); }
  for (i = 0; i < 7; i++) S += oval(wrap(i * 128 + t * 74, -120, 776), 350 + [0, 190, 380, 90, 300, 410, 200][i], lerp(66, 90, b) + 2 * Math.sin(t * 4 + i), 8 * Math.sin(t + i * 2), b);
  return S;
}, function (u, d, t) { var v = cue(17, "وبتتنفخ") - 0.1; return tag("بيضاوية", 320, 130, nk(u, 17, "بيضاوية،") * (u < v ? 1 : 0), RD, 54) + tag("بتتنفخ بالمية", 320, 130, (u - v) / 0.3, BL2, 50) + check(160, 940, nk(u, 17, "تنفجر")) + tag("مش بتنفجر", 370, 940, nk(u, 17, "تنفجر"), OLIVE, 46); });
// 18: الجمل الصغير مع أمه
shotH(18, function (u, d) { var k = ease((u - cue(18, "الصغير") + 0.2) / 1.1); return [lerp(320, 372, k), lerp(530, 650, k), lerp(1.0, 1.5, k)]; }, function (u, d, t) {
  return desert(t) + shadow(190, GY - 38, 190) + cam(165, GY - 40, 0.94, t, { chew: 1 }) + shadow(405, GY + 72, 130) + cam(390, GY + 70, 0.58, t, { h: 0.04, calf: 1, walk: 4 });
}, function (u, d, t) { var s = nk(u, 18, "سنام"); return tag("من غير سنام", 320, 960, s * (u < cue(18, "لأنه") ? 1 : 0), RD, 52) + tag("لسه مخزنش دهون", 320, 960, nk(u, 18, "لأنه"), "#9a6a10", 46) + op(clamp(s), arrY("M345 " + f(505 + 9 * Math.sin(t * 7)) + " V" + f(595 + 9 * Math.sin(t * 7)) + " M319 " + f(567 + 9 * Math.sin(t * 7)) + " L345 " + f(597 + 9 * Math.sin(t * 7)) + " L371 " + f(567 + 9 * Math.sin(t * 7)))); });
// 19: الصحرا بتتقلب تلج
shotH(19, camMove([320, 530, 1.1], [320, 530, 1.0]), function (u, d, t) {
  var k = ease((u - cue(19, "أصلًا") + 0.2) / 0.8), X = lerp(-20, 700, k), A = desert(t, { scroll: 90 }) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { walk: 5 });
  if (k <= 0) return A; return A + clipD("M-400 -400 H" + f(X) + " V1500 H-400 Z", arctic(t, { scroll: 90 }) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { walk: 5, fur: 1 }) + snow(t, 46)) + (k < 1 ? line(X, -400, X, 1500, "#fff", 12) : "");
}, function (u, d, t) { return tag("المفاجأة!", 320, 180, nk(u, 19, "المفاجأة…") * (u < cue(19, "أصلًا") ? 1 : 0), ORANGE, 58) + tag("مش من الصحرا!", 320, 180, nk(u, 19, "من"), BL2, 52); });
// 20: عضم الجمل العملاق في القطب الشمالي
shotH(20, camMove([320, 530, 1.0], [320, 560, 1.07]), function (u, d, t) {
  var g = cue(20, "جمل") - 0.1, k = ease((u - g) / 0.8), S = arctic(t, {});
  S += op(0.5 * k, G(0, lerp(60, 0, k), 1, cam(190, GY - 46, 1.13, t, { sil: "#4d6d8c" }))) + op(mid(u, g + 0.7, g + 1.1), cam(200, GY - 46, 0.85, t, {}));
  S += shape("M-60 " + (GY + 20) + " C120 " + (GY - 30) + " 180 " + (GY + 20) + " 210 " + (GY + 60) + " C260 " + (GY + 130) + " 470 " + (GY + 130) + " 520 " + (GY + 56) + " C560 " + (GY + 10) + " 620 " + (GY - 10) + " 720 " + (GY + 10) + " V1300 H-60 Z", "#8a6b4a", true, 5) + P_("M-60 " + (GY + 12) + " C120 " + (GY - 38) + " 180 " + (GY + 12) + " 212 " + (GY + 50) + " M518 " + (GY + 46) + " C560 " + (GY) + " 620 " + (GY - 18) + " 720 " + (GY + 2), "#fbfdff", 22);
  return S + bone2(366, GY + lerp(160, 104, ease((u - cue(20, "عضم") + 0.2) / 0.5)), 0.82, -6) + snow(t, 30);
}, function (u, d, t) { var p = nk(u, 20, "القطب"), m = cue(20, "عمره"); return (u < cue(20, "جمل") ? pbub(320, 400, p, circle(0, 0, 150, "#4f93c4", false, 5) + clipD("M-150 0 a150 150 0 1 0 300 0 a150 150 0 1 0 -300 0 Z", shape("M-150 -20 C-110 -70 -60 -60 -50 -20 C-30 20 -70 60 -60 110 L-150 120 Z", "#86a65a", false, 3) + shape("M40 -50 C90 -70 130 -40 150 -20 V90 C110 100 90 60 60 50 C40 30 20 -10 40 -50 Z", "#86a65a", false, 3) + shape("M-120 -160 H120 L104 -92 C70 -70 40 -96 10 -78 C-30 -60 -70 -96 -104 -92 Z", "#fbfdff", false, 3)) + G(-20, -98, 1.15 + 0.08 * Math.sin(t * 7), shape("M0 0 C-10 -22 -26 -30 -26 -50 A26 26 0 0 1 26 -50 C26 -30 10 -22 0 0 Z", RD, false, 3.4) + circle(0, -50, 10, "#fff", false, 2.4))) + tag("القطب الشمالي", 320, 120, p, BL2, 46) : u < m ? tag("جمل عملاق!", 320, 120, nk(u, 20, "عملاق،"), BL2, 56) : tag("+" + ar(3) + " مليون سنة", 320, 120, (u - m - 0.1) / 0.3, RD, 54)); });
// 21: الشتا الطويل
shotH(21, camMove([320, 530, 1.0], [280, 500, 1.2]), function (u, d, t) {
  return arctic(t, { night: 1, scroll: 80 }) + shadow(250, GY + 2, 230) + '<radialGradient id="cvY"><stop offset="0" stop-color="#ffd94a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd94a" stop-opacity="0"/></radialGradient>' + glowC(CX, GY - 410, 190 + 12 * Math.sin(t * 5), "cvY", mid(u, cue(21, "السنام"), cue(21, "السنام") + 0.4)) + cam(CX, GY, CS, t, { walk: 4, fur: 1, cut: mid(u, cue(21, "السنام"), cue(21, "السنام") + 0.5) || 0, gold: 1 }) + snow(t, 70);
}, function (u, d, t) { return tag("يمكن؟", 320, 170, nk(u, 21, "يمكن") * (u < cue(21, "يعدّي") ? 1 : 0), ORANGE, 52) + tag("شتا طويل", 320, 170, nk(u, 21, "الشتا"), BL2, 56); });
// 22: نص صحرا ونص تلج
shotH(22, camMove([300, 510, 1.14], [320, 530, 1.0]), function (u, d, t) {
  var k = ease((u - cue(22, "ممكن") + 0.3) / 0.9), X = lerp(-60, 290, k), a = desert(t, { scroll: 90 }) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { walk: 5, cut: 1 }), cl = "M-400 -400 H" + f(X + 60) + " L" + f(X - 60) + " 1500 H-400 Z";
  return a + (k > 0 ? clipD(cl, arctic(t, { scroll: 90 }) + shadow(250, GY + 2, 230) + cam(CX, GY, CS, t, { walk: 5, fur: 1, cut: 1 }) + snow(t, 44)) + line(X + 50, -240, X - 50, 1340, "#fff", 12) : "");
}, function (u, d, t) { return tag("صحرا", 490, 250, nk(u, 22, "الصحرا"), "#9a5a1e", 50) + tag("تلج", 150, 250, nk(u, 22, "التلج!"), BL2, 54); });
