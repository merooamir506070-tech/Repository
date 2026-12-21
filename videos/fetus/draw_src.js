// الرحم أثناء الحمل: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي لست حامل momSec()، الوش ناحية اليمين، والرحم بيكبر جواها بـ g (0 قبل الحمل ← 1 الأسبوع ٣٦).

// ══════════════ ألوان ══════════════
var MUS = "#d98a86", MUSD = "#b9625e", LINE = "#f2b8b0", AMN = "#d9eef3", PLAC = "#a8484a", FET = "#f3c9ae", FETD = "#dba489", SECT = "#f6dccb", SECTD = "#eec5ae";
var BLAD = "#f3dc8c", STOMC = "#e7a98f", GUT = "#eab79a", GUTD = "#c98f72", LUNG = "#f0b8b8", HEARTC = "#c94a48", RECT = "#c99a7a", PLUG = "#e9d77a", BUG = "#6f9f5a";
var HIJ_ = "#9b86b8", HIJD_ = "#7d6a99", CARDG = "#ad6068", CARDGD = "#8f4a52", TOPC = "#cf7f86", JEANS = "#cbb38c", JEANSD = "#ab9370";

// مكان الست في العالم: العانة عند (BX, BY)
var BX = 300, BY = 760, BS = 1.0;
function wp(x, y) { return [BX + x * BS, BY + y * BS]; }

// ── هندسة الرحم: g من 0 لـ1 ──
function UG(g) { var ry = lerp(40, 200, g), rx = lerp(30, 150, g); return { rx: rx, ry: ry, a: lerp(28, 6, g), ox: -22, oy: 12 }; }
// شكل الكمترى: الأصل عند العنق، والقاع لفوق
function pearD(rx, ry, wc) { return "M" + f(-wc) + " 0 C" + f(-wc) + " " + f(-ry * 0.3) + " " + f(-rx) + " " + f(-ry * 0.5) + " " + f(-rx) + " " + f(-ry * 1.05) + " C" + f(-rx) + " " + f(-ry * 1.75) + " " + f(-rx * 0.55) + " " + f(-ry * 2) + " 0 " + f(-ry * 2) + " C" + f(rx * 0.55) + " " + f(-ry * 2) + " " + f(rx) + " " + f(-ry * 1.75) + " " + f(rx) + " " + f(-ry * 1.05) + " C" + f(rx) + " " + f(-ry * 0.5) + " " + f(wc) + " " + f(-ry * 0.3) + " " + f(wc) + " 0 Z"; }
// نقطة من إحداثيات الرحم للجسم
function uPt(U, x, y) { var a = U.a * Math.PI / 180; return [U.ox + x * Math.cos(a) - y * Math.sin(a), U.oy + x * Math.sin(a) + y * Math.cos(a)]; }
function inUterus(U, px, py, m) { var a = -U.a * Math.PI / 180, dx = px - U.ox, dy = py - U.oy, x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a), ex = x / (U.rx + m), ey = (y + U.ry * 1.05) / (U.ry * 1.0 + m); return ex * ex + ey * ey < 1; }
// أبعد نقطة قدام في الرحم (عشان البطن تتكوّر عليها)
function uFront(U) { var best = [-999, 0]; for (var i = 0; i < 24; i++) { var th = i / 24 * 6.283, p = uPt(U, Math.cos(th) * U.rx, -U.ry * 1.05 + Math.sin(th) * U.ry); if (p[0] > best[0]) best = p; } return best; }

// ── الجنين ملفوف، الراس لتحت: مرسوم في مربع من -1 لـ1 ──
function fetus(t, o) {
  o = o || {}; var k = 0.03 * Math.sin(t * 2), g = "";
  g += '<path d="M0.35 0.15 C0.7 0.1 0.95 -0.35 0.85 -0.62" stroke="' + INK + '" stroke-width="0.09" fill="none"/><path d="M0.35 0.15 C0.7 0.1 0.95 -0.35 0.85 -0.62" stroke="#e9c27a" stroke-width="0.05" fill="none"/>';
  g += '<path d="M-0.42 0.3 C-0.6 -0.1 -0.5 -0.62 -0.1 -0.78 C0.3 -0.92 0.6 -0.6 0.5 -0.25 C0.42 0.05 0.3 0.25 0.1 0.38 Z" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.04"/>';
  g += '<path d="M0.1 -0.62 C0.45 -0.72 0.58 -0.5 0.5 -0.35 C0.38 -0.2 0.1 -0.3 0.02 -0.42" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.035"/>';   // رجل مطوية
  g += '<path d="M0.2 -0.05 C0.35 0.1 0.3 0.3 0.15 0.42" stroke="' + INK + '" stroke-width="0.11" fill="none" stroke-linecap="round"/><path d="M0.2 -0.05 C0.35 0.1 0.3 0.3 0.15 0.42" stroke="' + FET + '" stroke-width="0.065" fill="none" stroke-linecap="round"/>';   // دراع
  g += '<circle cx="0" cy="' + f(0.6 + k) + '" r="0.4" fill="' + FET + '" stroke="' + INK + '" stroke-width="0.04"/>';
  g += '<circle cx="0.2" cy="' + f(0.62 + k) + '" r="0.035" fill="' + INK + '"/><path d="M0.3 ' + f(0.78 + k) + ' q0.06 0.02 0.1 -0.03" stroke="' + INK + '" stroke-width="0.025" fill="none"/>';
  g += '<path d="M-0.2 ' + f(0.45 + k) + ' q0.08 -0.08 0.16 0" stroke="' + FETD + '" stroke-width="0.03" fill="none"/>';
  return g;
}

// ── الرحم نفسه بإحداثياته (العنق عند 0,0) ──
// o: g، t، sq (انقباض)، plug (سدادة)، fet (الجنين)، lining (تخن البطانة 0..1)، hot (توهج)
function uterus(o) {
  var g = o.g, t = o.t || 0, U = UG(g), sq = o.sq || 0, pul = 1 + 0.012 * Math.sin(t * 2.4) - 0.05 * sq, rx = U.rx * pul, ry = U.ry * pul, wc = lerp(14, 28, g), s = "";
  var D = pearD(rx, ry, wc);
  s += '<path d="' + D + '" fill="' + (sq > 0.3 ? MUSD : MUS) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="' + D + '" fill="url(#hatch)" opacity=".25"/>';
  for (var i = 0; i < 5; i++) { var kk = 0.55 + i * 0.09; s += '<path d="M' + f(-rx * kk) + ' ' + f(-ry * 1.05) + ' Q0 ' + f(-ry * (1.05 + kk * 0.95)) + ' ' + f(rx * kk) + ' ' + f(-ry * 1.05) + '" stroke="' + MUSD + '" stroke-width="1.4" fill="none" opacity=".45"/>'; }
  var li = o.lining == null ? clamp(g * 4) : o.lining, kin = lerp(0.62, 0.9, clamp(g * 1.6)), kc = lerp(0.2, 0.86, clamp(g * 1.6));
  var LD = '<g transform="translate(0 ' + f(-ry * 1.05 * (1 - kin) - 6) + ') scale(' + f(kin) + ')"><path d="' + pearD(rx, ry, wc * 0.5) + '" fill="' + LINE + '" stroke="' + MUSD + '" stroke-width="2"/></g>';
  if (li > 0.02 || g > 0.02) s += LD;
  if (g > 0.06) {
    var CD = pearD(rx * kc, ry * kc, 3), ty = -ry * 1.05 * (1 - kc) - 10;
    var inner = '<path d="' + CD + '" fill="' + AMN + '" stroke="' + INK + '" stroke-width="1.6"/>';
    // المشيمة على الجدار اللي ورا فوق
    inner += op(clamp((g - 0.15) / 0.2), '<path d="M' + f(-rx * kc * 0.95) + ' ' + f(-ry * kc * 1.2) + ' C' + f(-rx * kc * 1.02) + ' ' + f(-ry * kc * 1.8) + ' ' + f(-rx * kc * 0.4) + ' ' + f(-ry * kc * 2.02) + ' ' + f(-rx * kc * 0.05) + ' ' + f(-ry * kc * 1.98) + ' L' + f(-rx * kc * 0.15) + ' ' + f(-ry * kc * 1.78) + ' C' + f(-rx * kc * 0.5) + ' ' + f(-ry * kc * 1.75) + ' ' + f(-rx * kc * 0.78) + ' ' + f(-ry * kc * 1.55) + ' ' + f(-rx * kc * 0.78) + ' ' + f(-ry * kc * 1.25) + ' Z" fill="' + PLAC + '" stroke="' + INK + '" stroke-width="1.8"/>');
    if (o.fet !== false && g > 0.12) { var fs = ry * kc * 0.62 * clamp((g - 0.05) / 0.35 + 0.35); inner += op(clamp((g - 0.12) / 0.15), G(rx * kc * 0.05, -ry * kc * 1.08, fs, fetus(t))); }
    s += '<g transform="translate(0 ' + f(ty) + ')">' + inner + '</g>';
  } else s += '<path d="M0 ' + f(-6) + ' L0 ' + f(-ry * 1.6) + '" stroke="' + MUSD + '" stroke-width="2.4"/>';   // تجويف مقفول زي شق
  // العنق والسدادة
  s += R(-wc, -4, wc * 2, 14, MUS, 2.2, 4);
  if (o.plug) s += op(o.plug, E(0, -6, wc * 0.55, 10 + 4 * o.plug, PLUG, 2) + '<path d="M' + f(-wc * 0.3) + ' -8 q' + f(wc * 0.3) + ' -6 ' + f(wc * 0.6) + ' 0" stroke="#c4b25a" stroke-width="2" fill="none"/>');
  if (o.hot) s += op(o.hot * (0.5 + 0.3 * Math.sin(t * 6)), '<path d="' + D + '" fill="none" stroke="' + ORANGE + '" stroke-width="8"/>');
  return s;
}

// ── الست من الجنب (قطاع) ──
// o: g، t، xr (0 لابسة ← 1 قطاع)، hand (إيدها على البطن)، push (يفرض الزق)، bladSq، stomUp، lig (الرباط مشدود)، blood (سرعة الدم)، sq، plug، breath، oxy، dim (تبهيت الأعضاء غير المهمة)
function momBody(o) {
  var g = o.g || 0, t = o.t || 0, U = UG(g), fr = uFront(U), Bx = Math.max(56, fr[0] + 20), Bcy = Math.min(-60, fr[1]), push = o.push == null ? clamp((g - 0.4) / 0.6) : o.push;
  // البطن: من العانة لحد تحت الضلوع
  var body = "M-62 -632 C-64 -592 -90 -566 -115 -556 C-138 -540 -142 -460 -138 -400 C-134 -320 -110 -262 -106 -200 C-104 -140 -150 -82 -160 -10 C-166 50 -146 110 -130 180 L-118 460 L62 460 L64 120 C68 60 58 22 52 2"
    + " C" + f(52 + (Bx - 52) * 0.35) + " -14 " + f(Bx) + " " + f(Bcy + 90) + " " + f(Bx) + " " + f(Bcy)
    + " C" + f(Bx) + " " + f(Math.min(Bcy - 70, -300)) + " 76 " + f(Math.min(-330, Bcy - 40)) + " 62 -356"
    + " C70 -384 94 -414 90 -452 C86 -512 42 -546 20 -562 C6 -574 0 -588 -4 -632 Z";
  return { d: body, Bx: Bx, Bcy: Bcy, U: U, push: push };
}
function navelPt(o, B) { var k = clamp(1 - Math.abs(-230 - B.Bcy) / 240); return [lerp(57, B.Bx - 4, k * k * (3 - 2 * k)), -230]; }
function momSec(x, y, s, o) {
  o = o || {}; var g = o.g || 0, t = o.t || 0, B = momBody(o), U = B.U, push = B.push, xr = o.xr == null ? 1 : o.xr, dim = o.dim || 0, out = "";
  // الرجلين (بنطلون جينز واسع)
  out += shape("M-130 170 L-140 470 L-10 470 L0 200 Z", JEANSD, false, 2.6) + shape("M-118 150 L-100 470 L70 470 L64 120 Z", JEANS, false, 2.6);
  // الدراع اللي ورا (باهت)
  out += op(0.5, limb3([[-96, -540], [-118, -380], [-104, -240]], CARDGD, 34));
  // الجسم: جلد + قطاع
  out += '<path d="' + B.d + '" fill="' + SECT + '" stroke="' + INK + '" stroke-width="3"/>';
  var org = "";
  // العمود الفقري
  var SP = [[-104, -600], [-112, -480], [-106, -360], [-90, -250], [-92, -150], [-112, -70], [-136, 0], [-142, 50]];
  for (var i = 0; i < 26; i++) { var p = along(SP, i / 26), q = along(SP, (i + 0.5) / 26), a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; org += G(p[0], p[1], 1, R(-9, -15, 18, 30, i > 20 ? "#e6dcc4" : BONE, 1.6, 5), a - 90); }
  // الضلوع
  for (var r = 0; r < 5; r++) { var sy = -570 + r * 42; org += '<path d="M-100 ' + sy + ' C-40 ' + f(sy + 10) + ' 30 ' + f(sy + 40) + ' 64 ' + f(sy + 74) + '" stroke="' + INK + '" stroke-width="7.5" fill="none" opacity=".75"/><path d="M-100 ' + sy + ' C-40 ' + f(sy + 10) + ' 30 ' + f(sy + 40) + ' 64 ' + f(sy + 74) + '" stroke="' + BONE + '" stroke-width="4.5" fill="none"/>'; }
  // الحجاب الحاجز والرئة والقلب
  var dy = lerp(-430, -470, push) - (o.breath ? 0 : 0), lb = '<path d="M-118 -585 C-60 -600 20 -590 50 -560 C70 -520 64 -440 56 -380 C30 ' + f(dy - 10) + ' -40 ' + f(dy - 14) + ' -112 -372 Z" fill="' + LUNG + '" stroke="' + INK + '" stroke-width="2"/>';
  org += lb + '<path d="M-118 -585 C-60 -600 20 -590 50 -560 C70 -520 64 -440 56 -380 C30 ' + f(dy - 10) + ' -40 ' + f(dy - 14) + ' -112 -372 Z" fill="url(#hatch)" opacity=".2"/>';
  if (o.breath) for (var b = 0; b < 4; b++) org += op(0.5, '<path d="M-90 ' + f(-560 + b * 40) + ' q40 ' + f(8 * Math.sin(t * 6 + b)) + ' 90 0" stroke="#d99090" stroke-width="3" fill="none"/>');
  var hb = 1 + 0.06 * Math.max(0, Math.sin(t * 7));
  org += G(10, dy - 50, hb, shape("M0 34 C-40 10 -42 -26 -18 -30 C-6 -32 0 -24 0 -18 C0 -24 8 -34 22 -30 C44 -22 38 12 0 34 Z", HEARTC, false, 2.2));
  org += '<path d="M-116 -372 C-40 ' + f(dy - 14) + ' 30 ' + f(dy - 10) + ' 62 -362" stroke="' + (o.diaHot ? ORANGE : "#b5655a") + '" stroke-width="' + (o.diaHot ? 9 : 6) + '" fill="none"/>';
  // المعدة والمريء
  var sx = lerp(4, -6, push), syy = lerp(-312, -350, push) + (o.stomUp || 0) * -20, ss = lerp(1, 0.78, push);
  org += tube([[-20, -600], [-26, -480], [sx - 18, syy - 40 * ss]], 12, "#e2a08a");
  org += G(sx, syy, ss, shape("M-30 -40 C-70 -40 -78 0 -60 26 C-40 52 30 56 62 30 C78 16 70 -6 52 -6 C30 -6 16 6 0 -6 C-10 -14 -6 -40 -30 -40 Z", STOMC, true, 2.4));
  if (o.burn) { for (var fl = 0; fl < 3; fl++) { var fp = (t * 1.6 + fl / 3) % 1; org += op(o.burn * (1 - fp), G(-24 + fl * 6, syy - 60 - fp * 120, 0.6 + 0.4 * (1 - fp), shape("M0 -30 C12 -14 16 0 10 12 C6 20 -6 20 -10 12 C-16 0 -10 -14 0 -30 Z", "#f08a3a", false, 1.6))); } }
  // المصارين: لفات، اللي جوه الرحم بتتزق لورا ولفوق
  for (var gi = 0; gi < 34; gi++) {
    var gx = -95 + (gi % 6) * 28 + (Math.floor(gi / 6) % 2) * 14, gy = -270 + Math.floor(gi / 6) * 40, rr = 15;
    if (gy < syy + 40 && gx > -60) continue;
    if (inUterus(U, gx, gy, 14) || (gy > -60 && gx > -20)) { var pk = gi * 0.37 % 1; gx = -90 + hash(gi) * 26 - push * 8; gy = lerp(-330, -120, pk) - push * 30; rr = 11; if (inUterus(U, gx, gy, 8)) continue; }
    org += '<circle cx="' + f(gx + 2 * Math.sin(t + gi)) + '" cy="' + f(gy) + '" r="' + (rr - 2) + '" fill="' + GUT + '" stroke="' + GUTD + '" stroke-width="1.8" opacity=".8"/><path d="M' + f(gx - rr * 0.5) + ' ' + f(gy) + ' q' + f(rr * 0.5) + ' ' + f(-rr * 0.6) + ' ' + f(rr) + ' 0" stroke="' + GUTD + '" stroke-width="1.6" fill="none"/>';
  }
  // المستقيم والمهبل
  org += tube([[-118, -70], [-122, -10], [-100, 40], [-86, 80]], 16, RECT);
  var cv = uPt(U, 0, 10); org += tube([cv, [-14, 46], [-4, 80]], 11, "#e9a6a0");
  // عضمة العانة
  org += G(42, -6, 1, E(0, 0, 13, 30, BONE, 2.4), -18);
  // المثانة
  var bs = clamp((g - 0.03) / 0.5) * 0.7 + (o.bladSq || 0) * 0.3, bry = lerp(28, 11, bs);
  org += E(lerp(12, 20, bs), lerp(-34, -14, bs), lerp(28, 40, bs), bry, BLAD, 2.4) + (o.bladHot ? op(0.5 + 0.3 * Math.sin(t * 6), '<ellipse cx="' + f(lerp(12, 20, bs)) + '" cy="' + f(lerp(-34, -14, bs)) + '" rx="' + f(lerp(28, 40, bs) + 8) + '" ry="' + f(bry + 8) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>') : "");
  // الأوعية: شريان رايح للرحم
  var ua = uPt(U, -U.rx * 0.9, -U.ry * 0.7), VP = [[-104, -200], [-80, -120], [-60, -70], ua];
  org += tube(VP, 7 + (o.blood || 0) * 3, "#c44a44");
  if (o.blood) org += flow(VP, t, 6, "#f4d0c8", 0.3 + o.blood * 1.2, 3.5);
  // الأربطة المستديرة: من جنب الرحم لتحت قدام
  var lg = uPt(U, U.rx * 0.75, -U.ry * 1.4), lgEnd = [58, -40], tense = o.lig || 0;
  org += '<path d="M' + f(lg[0]) + ' ' + f(lg[1]) + ' Q' + f((lg[0] + 58) / 2 + 20 - tense * 18) + ' ' + f((lg[1] - 40) / 2) + ' ' + lgEnd[0] + ' ' + lgEnd[1] + '" stroke="' + INK + '" stroke-width="' + f(9 - tense * 3) + '" fill="none" opacity="' + (g > 0.1 ? 0.9 : 0.4) + '"/><path d="M' + f(lg[0]) + ' ' + f(lg[1]) + ' Q' + f((lg[0] + 58) / 2 + 20 - tense * 18) + ' ' + f((lg[1] - 40) / 2) + ' ' + lgEnd[0] + ' ' + lgEnd[1] + '" stroke="' + (tense > 0.3 ? "#e0605a" : "#e9b0a0") + '" stroke-width="' + f(5.5 - tense * 2) + '" fill="none" opacity="' + (g > 0.1 ? 1 : 0.4) + '"/>';
  // الرحم
  org += '<g transform="translate(' + f(U.ox) + ' ' + f(U.oy) + ') rotate(' + f(U.a) + ')">' + uterus({ g: g, t: t, sq: o.sq, plug: o.plug, fet: o.fet, lining: o.lining, hot: o.hot }) + '</g>';
  if (o.lig) org += op(tense * (0.5 + 0.5 * Math.sin(t * 9)), G(60, -60, 1, '<path d="M-10 -26 L4 -6 L-6 -2 L10 22" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linejoin="round"/>'));
  out += clipD(B.d, op(1 - dim * 0.5, org) + '<path d="M-200 70 C-120 90 -40 96 70 72 L80 480 L-200 480 Z" fill="' + JEANS + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 110 L-40 470" stroke="' + JEANSD + '" stroke-width="3"/>');
  // الهدوم فوق (لما xr أقل من 1)
  if (xr < 1) {
    var cl = '<path d="' + B.d + '" fill="' + TOPC + '"/>' + '<path d="M-140 -560 L-150 120 L-90 120 L-60 -560 Z" fill="' + CARDG + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="' + B.d + '" fill="url(#hatch)" opacity=".15"/>' + '<path d="M-200 70 C-120 90 -40 96 70 72 L80 480 L-200 480 Z" fill="' + JEANS + '" stroke="' + INK + '" stroke-width="2.6"/>';
    out += op(1 - xr, clipD(B.d, cl) + '<path d="' + B.d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
  }
  // السُرّة
  var nv = navelPt(o, B); out += '<path d="M' + f(nv[0] + 2) + ' ' + f(nv[1] - 7) + ' q-8 7 0 14" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  // الراس بالحجاب
  out += headHair(o);
  // الدراع اللي قدام
  if (o.hand) { var hx = B.Bx - 6, hy = B.Bcy - 30; out += op(o.hand, limb3([[-70, -548], [-58, -390], [hx - 40, hy + 10]], CARDG, 32) + E(hx - 30, hy + 8, 22, 16, SKINB, 2.4)); }
  if (o.oxy) { var OP = [[-10, -700], [-30, -620], [-60, -500], [-70, -360], [-40, -220], uPt(U, 0, -U.ry)]; out += op(o.oxy, flow(OP, t, 7, "#9fc7e6", 0.5, 7, 1, BLUE)) + op(o.oxy * (0.4 + 0.3 * Math.sin(t * 5)), circle(-14, -705, 14, "#9fc7e6", false, 2)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + out + '</g>';
}
function headH(o) {
  var t = o.t || 0, s = "";
  s += '<path d="M-118 -560 C-128 -620 -120 -700 -80 -746 C-40 -786 30 -780 52 -730 C60 -700 54 -660 40 -630 C30 -600 30 -585 30 -570 C0 -560 -60 -552 -118 -560 Z" fill="' + HIJ_ + '" stroke="' + INK + '" stroke-width="2.8"/>';
  s += '<path d="M-118 -560 C-128 -620 -120 -700 -80 -746" stroke="' + HIJD_ + '" stroke-width="6" fill="none"/>';
  // الوش
  s += '<path d="M8 -746 C40 -744 52 -716 50 -700 L62 -680 C64 -674 58 -672 52 -672 C54 -660 50 -652 44 -650 C40 -640 32 -630 14 -630 C0 -640 -6 -680 8 -746 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var bl = (t % 3.2) < 0.12 ? 0.2 : 1;
  s += '<ellipse cx="34" cy="-704" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/><path d="M26 -716 q8 -4 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  s += '<path d="M40 -652 q5 2 8 -1" stroke="#b5524f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + circle(24, -682, 8, "#f0a08e", false, 0);
  s += '<path d="M8 -746 C-10 -730 -12 -660 14 -630" stroke="' + HIJD_ + '" stroke-width="3" fill="none"/>' + circle(-6, -640, 4, "#e8c25a", false, 1.4);
  if (o.breath) for (var i = 0; i < 3; i++) { var p = (t * 1.5 + i / 3) % 1; s += op(o.breath * (1 - p), '<path d="M' + f(66 + p * 50) + ' ' + f(-660 - 10 + i * 8) + ' q12 -8 24 0" stroke="' + BLUE + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); }
  return s;
}

// ══════════════ رسومات تانية ══════════════
function pear(x, y, s, t) { return G(x, y, s, shape("M0 -70 C18 -70 22 -40 30 -20 C50 10 56 50 30 70 C10 84 -10 84 -30 70 C-56 50 -50 10 -30 -20 C-22 -40 -18 -70 0 -70 Z", "#c9cf6a", true, 2.6) + '<path d="M0 -70 q4 -16 12 -24" stroke="' + WOODC + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + shape("M8 -84 C24 -96 40 -90 44 -82 C30 -76 18 -76 8 -84 Z", "#7ea24a", false, 1.8), Math.sin(t * 2) * 4); }
var WOODC = "#8a5a32";
function spoon(x, y, s, rot, fill) { return G(x, y, s, R(-5, 0, 10, 90, "#c9ccd0", 2, 4) + E(0, -14, 18, 24, "#dfe2e6", 2.4) + (fill ? E(0, -14, 12, 16, "#cfe6f0", 0) : ""), rot); }
function microbe(x, y, s, t, i) { return G(x, y, s, circle(0, 0, 12, BUG, false, 2) + '<path d="M-12 0 l-8 -4 M12 0 l8 4 M0 -12 l3 -8 M0 12 l-3 8" stroke="' + INK + '" stroke-width="2"/>' + circle(-3, -3, 2.5, "#e6f2d8", false, 0), (t * 60 + i * 50) % 360); }
function bottleCork(x, y, s, k) { return G(x, y, s, shape("M-30 -10 C-30 -40 -14 -46 -12 -70 L-12 -96 L12 -96 L12 -70 C14 -46 30 -40 30 -10 L30 90 Q30 100 20 100 L-20 100 Q-30 100 -30 90 Z", "#cfe3e2", false, 2.6) + R(-12, lerp(-130, -108, k), 24, 30, "#c99a62", 2.4, 4)); }
// خلية عضلية مغزلية
function cell(x, y, len, k) { var w = 40; return '<path d="M' + f(x - len / 2) + ' ' + f(y) + ' C' + f(x - len / 4) + ' ' + f(y - w) + ' ' + f(x + len / 4) + ' ' + f(y - w) + ' ' + f(x + len / 2) + ' ' + f(y) + ' C' + f(x + len / 4) + ' ' + f(y + w) + ' ' + f(x - len / 4) + ' ' + f(y + w) + ' ' + f(x - len / 2) + ' ' + f(y) + ' Z" fill="' + MUS + '" stroke="' + INK + '" stroke-width="2.6"/>' + E(x, y, 12, 7, MUSD, 1.6); }
function scaleW(x, y, s, val, t) { return G(x, y, s, R(-120, 0, 240, 60, "#e8e2d4", 3, 14) + R(-150, -14, 300, 20, "#cfc6b4", 2.6, 6) + circle(0, 30, 22, "#fff", false, 2) + '<path d="M0 30 L' + f(Math.cos(-1.57 + val * 2.6) * 16) + ' ' + f(30 + Math.sin(-1.57 + val * 2.6) * 16) + '" stroke="' + RED_ + '" stroke-width="3"/>'); }
var RED_ = "#d0453c";
function jug(x, y, s, lvl, t) { var top = lerp(150, -110, clamp(lvl)); return G(x, y, s, clipD("M-90 -120 L90 -120 L100 150 Q100 170 80 170 L-80 170 Q-100 170 -100 150 Z", R(-120, top, 240, 330, "#bfe0ea", 0) + '<path d="M-120 ' + f(top) + ' q30 ' + f(6 * Math.sin(t * 4)) + ' 60 0 t60 0 t60 0 t60 0" stroke="#7fb7d9" stroke-width="3" fill="none"/>') + '<path d="M-90 -120 L90 -120 L100 150 Q100 170 80 170 L-80 170 Q-100 170 -100 150 Z" fill="none" stroke="' + INK + '" stroke-width="3.2"/>' + R(-40, -150, 80, 30, "#5b8ab0", 2.6, 6) + '<path d="M90 -60 C150 -60 150 60 96 60" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M90 -60 C150 -60 150 60 96 60" stroke="#e6f2f6" stroke-width="8" fill="none"/>'); }
// البيبي الصغير ملفوف في بطانية (للرضاعة)
function bundle(x, y, s, t) { return G(x, y, s, shape("M-70 -20 C-70 -50 40 -56 60 -30 C76 -10 70 30 40 40 C0 54 -70 30 -70 -20 Z", "#f3dc8c", true, 2.6) + circle(56, -30, 26, FET, false, 2.4) + '<path d="M66 -34 q4 3 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>', Math.sin(t * 1.5) * 2); }
// بورتريه ست (للمتبرعة والأم)
function portrait(x, y, s, o) {
  o = o || {}; var t = o.t || 0, hc = o.hij || HIJ_, g = "";
  g += shape("M-110 150 C-110 60 -60 40 0 40 C60 40 110 60 110 150 Z", o.dress || CARDG, true, 2.8);
  g += '<path d="M-78 40 C-100 -40 -90 -130 0 -136 C90 -130 100 -40 78 40 C40 58 -40 58 -78 40 Z" fill="' + hc + '" stroke="' + INK + '" stroke-width="2.8"/>';
  g += E(0, -40, 52, 64, SKINB, 2.4);
  var bl = (t % 3.4) < 0.12 ? 0.2 : 1;
  g += '<ellipse cx="-20" cy="-48" rx="4" ry="' + f(5 * bl) + '" fill="' + INK + '"/><ellipse cx="20" cy="-48" rx="4" ry="' + f(5 * bl) + '" fill="' + INK + '"/>';
  g += '<path d="M-18 -4 Q0 10 18 -4" stroke="#b5524f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(-32, -20, 8, "#f0a08e", false, 0) + circle(32, -20, 8, "#f0a08e", false, 0);
  if (o.old) g += '<path d="M-40 -62 q20 -10 40 0 q20 -10 40 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + circle(-20, -48, 14, "none", false, 2.2) + circle(20, -48, 14, "none", false, 2.2) + line(-6, -48, 6, -48, INK, 2.2) + '<path d="M-30 -84 q30 -14 60 0" stroke="#d8d4cc" stroke-width="8" fill="none"/>' + '<path d="M-40 6 q-6 6 -4 14 M40 6 q6 6 4 14" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>';
  return G(x, y, s, g);
}
function sweden(x, y, s) { return G(x, y, s, shape("M-10 -150 L20 -170 L40 -130 L30 -90 L50 -40 L30 10 L40 60 L10 120 L-20 150 L-40 110 L-30 60 L-50 20 L-40 -40 L-20 -90 Z", "#e6dcc4", true, 2.6)); }
function flagSE(x, y, s, t) { var w = 4 * Math.sin(t * 4); return G(x, y, s, R(-4, -10, 8, 200, WOODC, 2, 2) + '<path d="M4 -10 Q50 ' + f(-18 + w) + ' 104 -10 L104 60 Q50 ' + f(52 + w) + ' 4 60 Z" fill="#3b6fb0" stroke="' + INK + '" stroke-width="2.4"/>' + R(34, -14, 16, 78, "#f2c94c", 0) + R(4, 17, 100, 16, "#f2c94c", 0)); }
function weekNb(n, x, y, k) { return nb("الأسبوع " + ar(n), x, y, k, 24); }


// الست رقم ٢: شعر طويل مفرود بني غامق نازل على ضهرها، وغُرة على جنب، وخصلة قدام الودن، وحلق لولي
var HR2 = "#2b1d16", HR2L = "#4a3226";
function headHair(o) {
  var t = o.t || 0, s = "", sw = Math.sin(t * 1.4) * 3, bl = (t % 3.2) < 0.12 ? 0.15 : 1;
  // الشعر اللي ورا (نازل لنص الضهر، ورا الرقبة)
  s += '<path d="M-4 -780 C-64 -792 -108 -748 -106 -690 C-104 -620 ' + f(-112 + sw) + ' -540 ' + f(-114 + sw) + ' -468 C' + f(-98 + sw) + ' -458 -72 -458 -58 -468 C-62 -540 -58 -610 -40 -650 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 4; i++) s += '<path d="M' + (-92 + i * 9) + ' -700 C' + (-96 + i * 9) + ' -630 ' + f(-100 + i * 10 + sw) + ' -550 ' + f(-100 + i * 10 + sw) + ' -480" stroke="' + HR2L + '" stroke-width="2" fill="none"/>';
  // الرقبة
  s += shape("M-40 -668 C-42 -650 -46 -632 -48 -620 L-4 -620 C-2 -634 0 -646 4 -654 Z", SKINB, false, 2.2) + '<path d="M-30 -640 q10 6 24 0" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // الراس والوش في شكل واحد (بروفايل لليمين)
  s += '<path d="M-2 -772 C24 -768 40 -748 42 -724 C43 -714 44 -708 50 -698 L58 -684 C60 -680 56 -676 50 -676 C52 -671 51 -667 48 -665 C52 -661 51 -657 47 -655 C47 -647 41 -640 32 -638 C14 -636 -2 -646 -14 -660 C-40 -652 -72 -668 -80 -700 C-90 -742 -50 -776 -2 -772 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // العين والحاجب والخد والبق
  if (o.sleep) s += '<path d="M24 -706 Q31 -700 38 -706" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M26 -702 l-3 4 M31 -700 l0 5 M36 -702 l3 4" stroke="' + INK + '" stroke-width="1.4"/>';
  else s += '<path d="M24 -708 Q31 -713 37 -707" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + '<ellipse cx="31" cy="-705" rx="3.4" ry="' + f(4.2 * bl) + '" fill="' + INK + '"/>';
  s += '<path d="M20 -721 q10 -6 20 -1" stroke="' + HR2 + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  s += circle(18, -680, 8, "#f0a08e", false, 0) + '<path d="M43 -660 q4 2 6 -1" stroke="#b5524f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + '<path d="M50 -686 q-4 3 -8 2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>';
  // الودن والحلق
  s += E(-22, -700, 8, 12, SKINB, 2) + '<path d="M-24 -706 q4 4 0 10" stroke="' + SKINS + '" stroke-width="1.6" fill="none"/>' + circle(-22, -685, 3.6, "#f6f1e6", false, 1.4);
  // فوق الراس (الشعر) + غرة على جنب + خصلة قدام الودن
  s += '<path d="M28 -752 C10 -792 -72 -792 -94 -722 C-100 -694 -88 -672 -74 -664 C-66 -690 -48 -706 -34 -712 C-24 -732 -8 -744 8 -746 C18 -747 24 -749 28 -752 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-14 -772 C18 -776 44 -760 44 -734 C34 -748 14 -752 -4 -748 Z" fill="' + HR2 + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M-10 -742 C-14 -712 -12 -690 -8 -668" stroke="' + HR2 + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return s;
}
