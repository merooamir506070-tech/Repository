
// ══════════════ فيديو «ليه الطفل بيصحى كتير بالليل؟» ══════════════
// رسومات مشتركة: nightRoom() أوضة النوم بالليل، stomach() قطاع المعدة، headSec() قطاع الدماغ بالساعة، hypno() رسم دورات النوم.
var NAVY = "#2f3d5c", NIGHT = "#3b4a6b", MOONC = "#f4e3a1", MELA = "#7fa7d6", BLANK = "#c9b6d9", BLANKD = "#a996bf", BEDW = "#8a5a34";
function moon(x, y, r, t) { return G(x, y, 1, circle(0, 0, r, MOONC, false, 2.4) + circle(r * 0.45, -r * 0.25, r * 0.85, NIGHT, false, 0), Math.sin(t * 0.8) * 4); }
function starsN(x, y, w, h, t, n) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = 0.5 + 0.5 * Math.sin(t * 3 + i * 2.1); s += op(0.4 + 0.6 * p, star(x + hash(i) * w, y + hash(i + 9) * h, 5 + 4 * p, "#f6e7a8")); } return s; }
// أوضة بالليل: شباك فيه قمر، ساعة حيطة، ضلمة خفيفة. dayK > 0 بيخليها نهار
function nightRoom(t, o) {
  o = o || {}; var day = o.day, s = paper() + R(-600, FL2, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL2 + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL2, 1240, FL2, INK, 3);
  var wx = o.wx == null ? 430 : o.wx;
  s += R(wx, 230, 160, 200, day ? "#dfeef5" : NIGHT, 2.6, 4) + (day ? sunS(wx + 110, 290, 26, t) : moon(wx + 50, 290, 26, t) + starsN(wx + 20, 240, 130, 170, t, 5)) + line(wx + 80, 230, wx + 80, 430, INK, 2) + line(wx, 330, wx + 160, 330, INK, 2) + R(wx - 10, 430, 180, 14, WOOD, 2);
  if (o.clock !== false) s += clockC(o.cx || 120, o.cy || 300, 56, o.frac == null ? 0.25 : o.frac, t, BLUE);
  return s;
}
function shade(k) { return k <= 0 ? "" : '<rect x="-600" y="-600" width="1840" height="2300" fill="#1e2a48" opacity="' + f(0.16 * clamp(k)) + '"/>'; }
// بيبي نايم على ضهره جوه السرير
function cribBaby(x, y, s, t, o) { o = o || {}; return crib(x, y, s, t) + baby(x + 40 * s, y - 52 * s, 0.85 * s, o.P || BACK, t, o); }
// كريزة
function cherry(x, y, r, t) { return G(x, y, 1, '<path d="M0 ' + f(-r) + ' C' + f(r * 0.2) + ' ' + f(-r * 2.2) + ' ' + f(r * 1.2) + ' ' + f(-r * 2.6) + ' ' + f(r * 1.6) + ' ' + f(-r * 2.8) + '" stroke="#5e7a3a" stroke-width="5" fill="none" stroke-linecap="round"/>' + shape("M" + f(r * 1.5) + " " + f(-r * 2.8) + " C" + f(r * 2.6) + " " + f(-r * 3.4) + " " + f(r * 3.2) + " " + f(-r * 2.6) + " " + f(r * 2.4) + " " + f(-r * 2.2) + " Z", OLIVE, false, 2) + circle(0, 0, r, "#b8323a", true, 2.6) + '<path d="M' + f(-r * 0.5) + ' ' + f(-r * 0.3) + ' a' + f(r * 0.5) + ' ' + f(r * 0.5) + ' 0 0 1 ' + f(r * 0.35) + ' ' + f(-r * 0.35) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>', Math.sin(t * 2) * 4); }
// معلقة شاي صغيرة (حوالي ٥ مل)
function spoon(x, y, s, t, fill) { return G(x, y, s, R(-150, -8, 150, 16, "#c9ccd0", 2.4, 8) + E(40, 0, 50, 30, "#dfe2e5", 2.6) + (fill ? E(40, 0, 40 * fill, 22 * fill, MILK, 1.6) : ""), -8 + Math.sin(t * 2) * 2); }
// ساعة صغيرة فيها قوس بيتملى (من a لـb جزء من 12 ساعة)
function arcClock(x, y, r, a, b, t, col) {
  var s = circle(x, y, r, "#f8f2e4", false, 3), i;
  for (i = 0; i < 12; i++) { var q = i / 12 * 6.283; s += line(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8, x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92, INK, 3); }
  if (b > a + 0.001) { var a0 = a * 6.283 - 1.5708, a1 = b * 6.283 - 1.5708; s += '<path d="M' + x + ' ' + y + ' L' + f(x + Math.cos(a0) * r * 0.9) + ' ' + f(y + Math.sin(a0) * r * 0.9) + ' A' + f(r * 0.9) + ' ' + f(r * 0.9) + ' 0 ' + (b - a > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r * 0.9) + ' ' + f(y + Math.sin(a1) * r * 0.9) + ' Z" fill="' + (col || ORANGE) + '" opacity=".45"/>'; }
  var h = b * 6.283 - 1.5708;
  return s + line(x, y, x + Math.cos(h) * r * 0.75, y + Math.sin(h) * r * 0.75, INK, 6) + line(x, y, x + Math.cos(t * 2) * r * 0.85, y + Math.sin(t * 2) * r * 0.85, ORANGE, 2.4) + circle(x, y, 8, INK, false, 0);
}
// ── قطاع الدماغ من الجنب، الوش لليمين. o.baby: راس بيبي، o.clock: سرعة لف الساعة (0 واقفة)، o.mela: نقط ميلاتونين، o.stop: الساعة بتترعش ──
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "", bb = o.baby;
  var skull = bb ? "M-150 -30 C-170 -200 -40 -270 70 -230 C170 -190 190 -80 160 0 L176 40 C186 54 176 64 164 66 L170 100 C160 112 140 112 130 118 L128 150 C110 176 60 176 30 160 L0 210 L-70 210 L-60 120 C-120 90 -150 40 -150 -30 Z" : "M-140 -40 C-150 -210 -30 -260 70 -230 C160 -200 180 -110 164 -30 L196 30 C204 44 192 52 178 52 L182 92 C176 102 166 106 160 110 L164 136 C150 160 100 168 60 158 L40 230 L-60 230 L-50 110 C-110 80 -140 30 -140 -40 Z";
  g += shape(skull, SKINB, false, 3);
  if (!bb) g += '<path d="M-150 -60 C-160 -200 -40 -280 80 -240 C150 -220 180 -150 170 -100 C150 -140 100 -170 40 -160 C-20 -150 -60 -100 -90 -20 C-110 40 -100 120 -90 200 L-130 200 C-170 120 -160 40 -150 -60 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  else g += '<path d="M-110 -170 C-60 -240 40 -250 100 -210 C40 -220 -20 -210 -70 -170 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.8"/>';
  // المخ
  var br = bb ? "M-120 -40 C-130 -170 -20 -220 70 -190 C140 -165 150 -90 130 -40 C110 0 60 10 20 0 C-20 30 -90 30 -120 -40 Z" : "M-110 -50 C-120 -180 -20 -220 70 -195 C140 -172 150 -100 130 -50 C110 -10 60 0 20 -10 C-20 20 -90 20 -110 -50 Z";
  g += shape(br, "#f2c9c2", false, 2.4);
  for (var i = 0; i < 5; i++) g += '<path d="M' + f(-90 + i * 40) + ' ' + f(-150 + (i % 2) * 20) + ' q20 30 0 60 q-20 30 0 60" stroke="#d99a92" stroke-width="2.4" fill="none"/>';
  // المخيخ وجذع المخ
  g += E(-70, 30, 42, 26, "#e8b3ab", 2.2) + shape("M-10 0 C0 40 -10 90 -20 140 L10 140 C20 90 30 40 30 0 Z", "#e8b3ab", false, 2.2);
  // العين والبوق
  g += bb ? '<path d="M110 -40 q14 10 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : E(130, -60, 5, 6, INK, 0) + line(120, -76, 144, -78, HAIRS, 3);
  // الساعة جوه الدماغ (مكان الساعة البيولوجية)
  var ck = o.clock || 0, jit = o.stop ? Math.sin(t * 30) * 2 : 0, cx = 20 + jit, cy = -40;
  g += circle(cx, cy, 34, "#f8f2e4", false, 2.6) + line(cx, cy, cx, cy - 24, INK, 4) + line(cx, cy, cx + Math.cos(t * ck * 3 - 1.57) * 26, cy + Math.sin(t * ck * 3 - 1.57) * 26, ck ? ORANGE : GREY, 3) + circle(cx, cy, 5, INK, false, 0);
  if (o.glow) g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(56 + 6 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
  // الغدة الصنوبرية بتفرز الميلاتونين
  var px = -30, py = -10;
  g += circle(px, py, 11, "#c79ad1", false, 2);
  var m = o.mela || 0;
  for (var j = 0; j < 10 && m > 0; j++) { var p = (t * 0.45 + j / 10) % 1, a = j * 2.4; g += op(m * (1 - p), circle(px + Math.cos(a) * p * 140, py + Math.sin(a) * p * 110 + p * 40, 7, MELA, false, 1.4)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// ── جنين متكوّر جوه الرحم. rock هزة، kick رفسة ──
function womb(x, y, r, t, o) {
  o = o || {}; var rock = o.rock || 0, kick = o.kick || 0, g = "";
  g += circle(0, 0, r, "#f0b9a8", false, 3) + circle(0, 0, r * 0.88, "#f8e3d6", false, 1.6);
  var a = Math.sin(t * 2.2) * 14 * rock;
  var fe = E(-10, 18, 46, 54, SKINB, 2.4) + circle(30, -44, 36, SKINB, false, 2.4) + '<path d="M44 -50 q8 6 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + (o.awake ? circle(52, -52, 4, INK, false, 0) : "");
  var kk = kick ? Math.max(0, Math.sin(t * 7)) * kick : 0;
  fe += tube([[-30, 50], [-60, 40 + kk * 10], [-40 - kk * 40, 0 - kk * 30]], 18, SKINB) + tube([[10, 30], [40, 20], [36, -6]], 14, SKINB);
  g += G(0, 0, r / 110, fe, a);
  if (kick) g += op(kk, '<path d="M' + f(-r * 0.85) + ' ' + f(-r * 0.3) + ' l-20 -12 M' + f(-r * 0.9) + ' ' + f(-r * 0.1) + ' l-24 0 M' + f(-r * 0.85) + ' ' + f(r * 0.1) + ' l-20 12" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>');
  return G(x, y, 1, g);
}
// ── رسم دورات النوم: موجة عمق النوم على 6 ساعات. per طول الدورة بالدقايق. k بيرسمها من الشمال لليمين ──
function hypno(x, y, w, h, per, k, t, col, o) {
  o = o || {}; var s = "", P = [], N = 160, mins = 360;
  for (var i = 0; i <= N; i++) { var m = i / N * mins, ph = (m % per) / per, dep = Math.sin(ph * Math.PI); dep = Math.pow(dep, 0.7); P.push([x + w - i / N * w, y + dep * h]); }   // الوقت ماشي من اليمين للشمال
  s += line(x - 6, y, x + w + 6, y, INK, 1.6, ' stroke-dasharray="5 6" opacity=".5"');
  var n = Math.max(2, Math.round(clamp(k) * N)), sub = P.slice(0, n + 1);
  s += '<path d="' + poly(sub) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="' + poly(sub) + '" stroke="' + col + '" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  // نقط الصحيان في آخر كل دورة
  if (o.wake) for (var c = per; c < mins; c += per) { if (c / mins > k) break; var wx = x + w - c / mins * w, p = 0.6 + 0.4 * Math.sin(t * 6 + c); s += circle(wx, y, 9 + 4 * p * o.wake, o.wakeCol || ORANGE, false, 2) + (o.wake > 0.5 ? op(o.wake * p, circle(wx, y, 20, "none", false, 1.6)) : ""); }
  return s;
}
function hypnoCard(y, title, col, t) { return card(50, y - 60, 540, 220) + T(title, 320, y - 80, 32, col, 900); }
// خريطة كندا تقريبية
function mapCanada(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, shape("M-210 -40 L-190 -90 L-150 -100 L-120 -130 L-70 -110 L-40 -140 L0 -120 L30 -150 L60 -120 L100 -130 L120 -100 L160 -110 L200 -70 L210 -30 L180 0 L150 10 L120 40 L80 30 L40 40 L10 60 L-20 40 L-200 40 Z", "#e2cfa6", true, 2.6) + R(-200, 40, 220, 10, "none", 0) + line(-200, 40, 20, 40, INK, 3, ' stroke-dasharray="8 6"') + '<path d="M-10 -40 l8 -14 l8 14 l14 -6 l-6 14 l10 8 l-30 0 l10 -8 l-6 -14 Z" fill="#c4323a" stroke="' + INK + '" stroke-width="1.6"/>'); }
function pie(x, y, r, frac, col, t) { var a1 = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3); if (frac > 0.005) s += '<path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + ' Z" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + ' Z" fill="url(#hatch)"/>'; return s; }
// سنة طالعة في اللثة (قطاع)
function toothSec(k, t) { var up = lerp(60, 0, clamp(k)); return R(-110, -10, 220, 120, "#e79f8c", 2.6, 30) + '<path d="M-110 -10 Q0 -40 110 -10" stroke="' + INK + '" stroke-width="2.6" fill="#f0b9a8"/>' + G(0, up, 1, shape("M-34 -40 C-34 -70 34 -70 34 -40 L30 40 L16 70 L8 40 L-8 40 L-16 70 L-30 40 Z", BONE, false, 2.6)) + op(clamp(k) * (0.5 + 0.5 * Math.sin(t * 6)), '<path d="M-60 -50 l-16 -16 M60 -50 l16 -16 M0 -80 l0 -20" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>'); }
// باب أوضة (o: فتحة 0..1)
function door(x, y, k) { return R(x, y - 300, 140, 300, "#5a4632", 2.6, 2) + shape("M" + x + " " + (y - 300) + " L" + f(x + 140 - 100 * k) + " " + f(y - 300 - 20 * k) + " L" + f(x + 140 - 100 * k) + " " + f(y + 20 * k) + " L" + x + " " + y + " Z", WOOD, true, 2.6) + circle(x + 120 - 86 * k, y - 150, 6, "#e8c66a", false, 1.6); }
// الست نايمة في السرير (mama3 متلففة، والبطانية فوقها)
function momBed(x, y, s, t, o) {
  o = o || {}; var turn = o.turn || 0, g = "";
  g += R(-300, -40, 600, 60, BEDW, 2.6, 6) + R(-310, -140, 26, 180, BEDW, 2.6, 4) + R(-284, -70, 568, 34, "#f4efe0", 2.2, 10) + pillow(-220, -96, 140, 50, 0, "#f4efe0");
  g += G(150, -100, 1, '<g transform="rotate(' + f(-90 + turn * 4) + ')">' + mama(0, 0, 0.7, t, { stand: 1, sleep: 1, hand: [40, -250] }) + '</g>');
  g += shape("M-160 -130 C-60 " + f(-170 + turn * 6) + " 160 -160 290 -110 L290 -50 L-170 -50 Z", BLANK, true, 2.6) + '<path d="M-120 -110 C-20 -140 140 -130 260 -100" stroke="' + BLANKD + '" stroke-width="2.4" fill="none"/>';
  if (o.belly) g += o.belly;
  return G(x, y, s, g);
}

// ══════════════ المشاهد ══════════════
var SX = 290, SY = 600;
// 0: الساعة ٣ الفجر، البيبي بيعيّط في السرير، والأم واقفة تعبانة
shot(0, camMove([320, 620, 1.12], [320, 610, 1.0]), function (u, d, t) {
  var s = nightRoom(t, { frac: 0.25 }) + cribBaby(225, FL2, 1.0, t, { cry: 1 }) + cry(140, FL2 - 120, 1, t);
  s += mama(500, FL2, 1.25, t, { stand: 1, worry: 1, hand: [40, -250] }) + tag("٣ الفجر", 120, 400, (u - 0.4) / 0.4, BLUE, 28) + shade(1);
  return s;
});
// 1: بيعاند ولا فيه حاجة جوّاه؟
shot(1, camMove([320, 660, 1.1], [320, 640, 1.2]), function (u, d, t) {
  var s = nightRoom(t, { frac: 0.27 }) + cribBaby(320, FL2, 1.3, t, { cry: 1, xray: ease((u - 1.4) / 0.6) * 0.8 }) + cry(210, FL2 - 140, 1 - ease((u - 1.4) / 0.6), t);
  s += tag("بيعاند؟", 200, 420, (u - 0.3) / 0.4, ORANGE, 32) + crossMark(200, 420, 0.7, ease((u - 1.2) / 0.4));
  s += op(ease((u - 1.6) / 0.5), gearS(270, FL2 - 112, 22, t, 1.5, ORANGE) + gearS(304, FL2 - 96, 16, t, -2, BLUE));
  s += qMark(450, 380, (u - 1.8) / 0.4, t, 0.8) + shade(1);
  return s;
});
// 2: أول سبب… معدته
shot(2, camMove([320, 580, 1.05], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + baby(400, 900, 1.6, BACK, t, { cry: 1, xray: 0.6 });
  s += op(ease((u - 0.2) / 0.4), '<circle cx="330" cy="840" r="' + f(60 + 8 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>' + line(330, 820, 330, 640, INK, 2, ' stroke-dasharray="6 6"'));
  s += inset(330, 470, 170, stomach(-10, 40, 0.48, t, { milk: 0.3 }), (u - 0.2) / 0.4);
  s += tag("السبب الأول", 320, 220, u / 0.4, ORANGE, 34) + label(300, 520, 520, 700, "المعدة", OLIVE, ease((u - 0.5) / 0.5), 30);
  return s;
});
// 3: معدة المولود قد حباية الكريز
shot(3, camMove([320, 580, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = paper() + card(40, 320, 560, 470) + stomach(190, 600, 0.45, t, { milk: 0.4 });
  s += op(ease((u - 1.2) / 0.4), T("=", 340, 620, 90, ORANGE, 900)) + (u > 1.5 ? cherry(470, 640, pop((u - 1.5) / 0.4) * 70, t) : "");
  s += tag("أول يوم", 320, 270, (u - 0.5) / 0.4, BLUE, 30) + nb("قد حباية الكريز", 320, 880, (u - 2.0) / 0.4, 26);
  return s;
});
// 4: بتشيل ٥–٧ مل بس: المعدة بتتملى من المعلقة
shot(4, camMove([320, 580, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 2.0), s = paper() + stomach(SX, SY + 60, 0.8, t, { milk: lerp(0.05, 0.75, k), top: esoFlow(t, 5, 0.7, 1, 0) });
  s += spoon(470, 330, 0.9, t, 1 - k * 0.8) + nb("٥ – ٧ مل", 330, 900, (u - 0.8) / 0.4, 30) + tag("معلقة صغيرة", 470, 230, (u - 1.6) / 0.4, OLIVE, 26);
  return s;
});
// 5: لبن الأم بيتهضم في ساعة ونص لساعتين
shot(5, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.6)), s = paper() + stomach(240, SY + 80, 0.72, t, { milk: lerp(0.7, 0.08, k) });
  s += arrows(t, 380, 780, 470, 880, 3, OLIVE, 30) + arcClock(470, 330, 100, 0, lerp(0, 2 / 12, k), t, ORANGE);
  s += nb("١:٣٠ – ٢ ساعة", 470, 490, (u - 1.6) / 0.4, 24) + tag("بيتهضم بسرعة", 230, 250, (u - 0.6) / 0.4, OLIVE, 26);
  return s;
});
// 6: المعدة فضيت، والبيبي جعان بيعيّط، ٨–١٢ رضعة في اليوم
shot(6, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = paper() + stomach(170, 420, 0.45, t, { milk: 0.03 }) + op(0.5 + 0.5 * Math.sin(t * 8), T("قرررر", 170, 260, 28, ORANGE, 900));
  s += baby(450, 560, 0.95, BACK, t, { cry: 1 }) + cry(330, 470, 1, t);
  var n = counter(u, 1.2, d - 0.4, 8, 12);
  for (var i = 0; i < 12; i++) { var k = pop((u - 1.0 - i * 0.12) / 0.3); if (k > 0) s += bottle(90 + (i % 6) * 92, 760 + Math.floor(i / 6) * 150, 0.3 * k, t, i < n ? 0.7 : 0.05, {}); }
  s += nb(ar(n) + " رضعة في اليوم", 320, 1000, (u - 1.2) / 0.4, 24);
  return s;
});
// 7: تاني سبب… الساعة اللي جوّه دماغه لسه ما اشتغلتش
shot(7, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + headSec(300, 580, 1.35, t, { baby: 1, clock: 0, stop: u > 1.0, glow: ease((u - 1.0) / 0.5) * 0.7 });
  s += tag("السبب التاني", 200, 220, u / 0.4, ORANGE, 30) + label(327, 526, 180, 930, "الساعة البيولوجية", BLUE, ease((u - 0.8) / 0.5), 28);
  s += crossMark(520, 300, 0.6, ease((u - 1.8) / 0.4)) + op(ease((u - 1.8) / 0.4), T("واقفة", 520, 410, 34, ORANGE, 900));
  return s;
});
// 8: جسمك إنتي بيفرز الميلاتونين بالليل
shot(8, camMove([320, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = paper() + R(440, 200, 160, 180, NIGHT, 2.6, 6) + moon(500, 270, 30, t) + starsN(450, 210, 140, 150, t, 4);
  s += headSec(270, 600, 1.3, t, { clock: 1, mela: ease((u - 0.6) / 0.6) });
  s += label(231, 587, 230, 960, "الميلاتونين", BLUE, ease((u - 1.0) / 0.5), 30) + zzz(470, 470, t, ease((u - 1.8) / 0.4), BLUE);
  return s;
});
// 9: الطفل بيبدأ يظبط الهرمون ده على ٣ شهور
shot(9, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), on = clamp((k - 0.95) / 0.05);
  var s = paper() + headSec(300, 520, 1.05, t, { baby: 1, clock: on, mela: on, stop: on < 1 && k > 0.2, glow: on * 0.6 });
  s += R(80, 860, 480, 16, "#ece2cc", 2.2, 8) + R(560 - 480 * k, 860, 480 * k, 16, OLIVE, 2.2, 8);
  for (var m = 0; m <= 3; m++) s += circle(560 - m * 160, 868, 12, m <= k * 3 + 0.01 ? OLIVE : "#f8f2e4", false, 2.2) + T(ar(m), 560 - m * 160, 920, 26, INK, 800);
  s += T("شهور", 320, 980, 26, GREY, 800) + tag("٣ شهور", 80, 790, (u - 2.4) / 0.4, ORANGE, 28) + check(500, 260, (u - 2.8) / 0.4);
  return s;
});
// 10: وهو في بطنك، حركتك طول النهار بتهزّه وتنيّمه
shot(10, camMove([320, 600, 1.0], [360, 560, 1.12]), function (u, d, t) {
  var walk = Math.sin(t * 4) * 6;
  var s = nightRoom(t, { day: 1, clock: false }) + G(0, walk * 0.3, 1, mama(300, FL2, 1.45, t, { stand: 1, smile: 1, hand: [40, -250] }));
  s += op(ease((u - 0.3) / 0.4), line(330, 560, 470, 520, INK, 2, ' stroke-dasharray="6 6"')) + inset(470, 470, 120, womb(0, 0, 100, t, { rock: 1 }) + zzz(40, -50, t, 1, BLUE), (u - 0.3) / 0.4);
  s += tag("النهار", 140, 240, (u - 0.8) / 0.4, ORANGE, 30) + arrows(t, 180, 900, 420, 900, 3, OLIVE, 10);
  return s;
});
// 11: بالليل لما تريّحي هو يصحى ويلعب… وبيتولد بنفس العادة
shot(11, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var sw = 3.2, s;
  if (u < sw) {
    s = nightRoom(t, { clock: false, wx: 60 }) + momBed(330, FL2 - 10, 0.95, t, {}) + zzz(150, 640, t, 1, BLUE);
    s += op(ease((u - 0.4) / 0.4), line(330, 790, 440, 430, INK, 2, ' stroke-dasharray="6 6"')) + inset(440, 380, 120, womb(0, 0, 100, t, { kick: 1, awake: 1 }), (u - 0.4) / 0.4) + tag("الليل", 470, 220, (u - 0.6) / 0.4, BLUE, 30);
  } else {
    s = nightRoom(t, { frac: 0.2 }) + cribBaby(300, FL2, 1.3, t, { smile: 1 }) + op(0.6 + 0.4 * Math.sin(t * 5), star(330, 640, 14) + star(420, 610, 10)) + tag("نفس العادة!", 320, 480, (u - sw - 0.2) / 0.4, ORANGE, 30);
  }
  return s + shade(1);
});
// 12: تالت سبب… نومه مختلف عن نومك
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + tag("السبب التالت", 420, 230, u / 0.4, ORANGE, 30);
  s += hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, ease((u - 0.4) / 1.6), t, ORANGE);
  s += hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, ease((u - 0.8) / 1.6), t, BLUE);
  s += moon(110, 230, 30, t);
  return s;
});
// 13: دورة نومك ٩٠ دقيقة
shot(13, camMove([320, 520, 1.0], [320, 470, 1.25]), function (u, d, t) {
  var s = paper() + hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, 1, t, ORANGE);
  s += op(0.35, hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, 1, t, BLUE));
  var x1 = 560, x0 = 560 - 480 * 90 / 360, k = ease((u - 0.4) / 0.8);
  s += op(k, '<path d="M' + x1 + ' 560 L' + f(lerp(x1, x0, k)) + ' 560" stroke="' + ORANGE + '" stroke-width="4"/>' + line(x1, 545, x1, 575, ORANGE, 4) + line(lerp(x1, x0, k), 545, lerp(x1, x0, k), 575, ORANGE, 4));
  s += nb("٩٠ دقيقة", 440, 600, (u - 1.0) / 0.4, 22);
  return s;
});
// 14: دورة البيبي ٥٠ دقيقة بس
shot(14, camMove([320, 780, 1.25], [320, 720, 1.1]), function (u, d, t) {
  var s = paper() + op(0.35, hypnoCard(420, "نومك", ORANGE, t) + hypno(80, 400, 480, 110, 90, 1, t, ORANGE));
  s += hypnoCard(740, "نوم البيبي", BLUE, t) + hypno(80, 720, 480, 110, 50, 1, t, BLUE);
  var x1 = 560, x0 = 560 - 480 * 50 / 360, k = ease((u - 0.3) / 0.8);
  s += op(k, '<path d="M' + x1 + ' 880 L' + f(lerp(x1, x0, k)) + ' 880" stroke="' + BLUE + '" stroke-width="4"/>' + line(x1, 865, x1, 895, BLUE, 4) + line(lerp(x1, x0, k), 865, lerp(x1, x0, k), 895, BLUE, 4));
  s += nb("٥٠ دقيقة بس", 400, 940, (u - 0.9) / 0.4, 22);
  return s;
});
// 15: نص نومه نوم خفيف نشيط: عينه بتتحرك وبيبتسم وبيتنفض
shot(15, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var tw = u > 3.4 ? Math.max(0, Math.sin(t * 9)) : 0;
  var P = Object.assign({}, BACK, { haF: [BACK.haF[0] + tw * 14, BACK.haF[1] - tw * 26], ftF: [BACK.ftF[0] + tw * 10, BACK.ftF[1] - tw * 18] });
  var s = paper() + E(330, 790, 290, 50, "#f4efe0", 2.4) + pillow(130, 760, 170, 60, 0, "#f4efe0") + baby(420, 800, 1.7, P, t, { sleep: 1, smile: u > 2.2 });
  var hx = 420 - 160 * 1.7, hy = 800 - 42 * 1.7;
  s += op(ease((u - 0.8) / 0.4), '<path d="M' + f(hx - 30) + ' ' + f(hy - 90) + ' l-14 -16 M' + f(hx) + ' ' + f(hy - 100) + ' l0 -20 M' + f(hx + 30) + ' ' + f(hy - 90) + ' l14 -16" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>') + op(ease((u - 0.8) / 0.4), inset(170, 400, 100, G(0, 0, 1.9, babyHead({ sleep: 1, smile: u > 2.2 }, t)) + E(36 + Math.sin(t * 7) * 8, -16, 12, 6, SKINS, 1.2), 1));
  s += op(tw, '<path d="M' + f(420 + BACK.haF[0] * 1.7) + ' ' + f(800 + BACK.haF[1] * 1.7 - 60) + ' l-12 -14 M' + f(420 + BACK.haF[0] * 1.7 + 30) + ' ' + f(800 + BACK.haF[1] * 1.7 - 60) + ' l12 -14" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>');
  s += pie(470, 380, 80, ease((u - 0.2) / 0.8) * 0.5, BLUE, t) + nb("٥٠٪ نوم نشط", 330, 950, (u - 0.6) / 0.4, 22) + label(170, 400, 170, 560, "عينه بتتحرك", OLIVE, ease((u - 1.2) / 0.5), 22);
  return s;
});
// 16: في آخر كل دورة صحوة صغيرة… ولو ما لقاش الحضن يعيّط
shot(16, camMove([320, 560, 1.0], [320, 600, 1.03]), function (u, d, t) {
  var sw = 2.4, s;
  if (u < sw) {
    s = paper() + hypnoCard(560, "نوم البيبي", BLUE, t) + hypno(80, 540, 480, 110, 50, 1, t, BLUE, { wake: ease((u - 0.3) / 0.5) });
    s += tag("صحوة صغيرة", 320, 340, (u - 0.8) / 0.4, ORANGE, 28);
  } else {
    var v = u - sw, gone = ease(v / 0.8);
    s = nightRoom(t, { frac: 0.3 }) + cribBaby(300, FL2, 1.3, t, { cry: v > 0.9, sleep: v <= 0.9 }) + cry(190, FL2 - 140, ease((v - 0.9) / 0.3), t);
    s += op(1 - gone, '<path d="M180 760 C200 700 420 700 440 760" stroke="' + BLOUSE + '" stroke-width="30" fill="none" stroke-linecap="round" opacity=".8"/>') + op(gone, '<path d="M180 760 C200 700 420 700 440 760" stroke="' + INK + '" stroke-width="3" fill="none" stroke-dasharray="8 8"/>') + tag("فين الحضن؟", 320, 470, (v - 0.6) / 0.4, ORANGE, 28) + shade(1);
  }
  return s;
});
// 17: وإنتي كمان بتصحي كذا مرة بس مش بتفتكري
shot(17, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var turn = Math.sin(t * 1.6);
  var s = nightRoom(t, { clock: false, wx: 60 }) + momBed(330, FL2 - 10, 0.95, t, { turn: turn }) + zzz(150, 640, t, 1, BLUE);
  s += card(60, 190, 520, 220) + hypno(90, 250, 460, 100, 90, 1, t, ORANGE, { wake: ease((u - 0.8) / 0.5) });
  s += tag("مش بتفتكري", 320, 480, (u - 2.8) / 0.4, OLIVE, 26) + shade(1);
  return s;
});
// 18: الصحيان الكتير ممكن يكون حماية: مخه صاحي لنَفَسه
shot(18, camMove([320, 640, 1.1], [320, 620, 1.2]), function (u, d, t) {
  var br = 0.5 + 0.5 * Math.sin(t * 2.6);
  var s = nightRoom(t, { frac: 0.35 }) + cribBaby(320, FL2, 1.3, t, { sleep: 1 });
  s += op(ease((u - 0.6) / 0.5), '<circle cx="330" cy="' + (FL2 - 110) + '" r="' + f(70 + 20 * br) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - br * 0.6) + '"/>' + '<circle cx="190" cy="' + (FL2 - 130) + '" r="' + f(40 + 6 * br) + '" fill="url(#glowO)"/>');
  s += G(450, 380, pop((u - 1.4) / 0.5), shape("M0 -90 L70 -60 C70 10 40 60 0 90 C-40 60 -70 10 -70 -60 Z", OLIVE, true, 3) + '<path d="M-26 0 L-6 22 L28 -20" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  s += tag("ممكن", 200, 300, (u - 1.8) / 0.4, GREY, 26) + label(330, FL2 - 110, 520, 620, "نَفَسه", BLUE, ease((u - 2.6) / 0.5), 26) + shade(0.8);
  return s;
});
// 19: السنان على ٦ شهور، والخوف من بُعدك على ٨ شهور
shot(19, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var sw = 2.6, s;
  if (u < sw) {
    s = paper() + G(320, 520, 1.6, toothSec(ease((u - 0.3) / 1.4), t)) + tag("السنان", 320, 260, (u - 0.6) / 0.4, ORANGE, 30) + nb("٦ شهور", 320, 820, (u - 1.0) / 0.4, 26);
  } else {
    var v = u - sw, k = ease(v / 1.2);
    s = nightRoom(t, { clock: false }) + door(60, FL2, 0.9) + G(lerp(330, 130, k), 0, 1, mama(0, FL2, 1.2, t, { stand: 1, hand: [40, -250] })) ;
    s += baby(430, FL2, 1.1, SIT, t, { cry: v > 0.8 }) + tube([[440, FL2 - 150], [400, FL2 - 180], [360, FL2 - 200]], 18, ONES) + cry(500, FL2 - 210, ease((v - 0.8) / 0.3), t);
    s += tag("الخوف من بُعدك", 320, 260, (v - 0.2) / 0.4, ORANGE, 28) + nb("٨ شهور", 320, 1000, (v - 0.6) / 0.4, 24);
  }
  return s;
});
// 20: دراسة كندا: ٣٨٪ من أطفال ٦ شهور مش بيناموا ٦ ساعات ورا بعض
shot(20, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper() + mapCanada(320, 330, 1.2, (u - 0.2) / 0.5) + tag("دراسة", 120, 190, (u - 0.6) / 0.4, BLUE, 26);
  var k = ease((u - 2.0) / 1.4);
  s += pie(200, 720, 130, k * 0.38, ORANGE, t) + op(ease((u - 2.0) / 0.4), T(ar(Math.round(k * 38)) + "٪", 200, 900, 50, ORANGE, 900));
  s += G(460, 700, pop((u - 3.6) / 0.4), card(-120, -120, 240, 240) + arcClock(0, -10, 80, 0, 0.5, t, BLUE) + T("< ٦ ساعات", 0, 104, 26, INK, 900));
  s += nb("أطفال ٦ شهور", 320, 1000, (u - 1.4) / 0.4, 22);
  return s;
});
// 21: «نام الليل كله» في الأبحاث = ٥ ساعات بس!
shot(21, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var k = ease((u - 1.2) / 1.6);
  var s = nightRoom(t, { clock: false, frac: 0 }) + mama(470, FL2, 1.2, t, { stand: 1, hold: 1, bsleep: 1, smile: u > 3.2, hand: [90, -380] });
  s += G(220, 420, 1, card(-170, -170, 340, 340) + arcClock(0, 0, 130, 0, k * 5 / 12, t, OLIVE)) + bubble("نام الليل كله", 220, 180, (u - 0.2) / 0.4, 26);
  s += nb("٥ ساعات بس!", 220, 700, (u - 2.8) / 0.4, 28) + shade(0.6);
  return s;
});
